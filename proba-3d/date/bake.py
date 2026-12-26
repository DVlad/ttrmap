"""Date pentru proba 3D Jepii Mici. Scena: x est, z sud (m) față de ORIGINE, y = altitudine - E0."""
import json,math,base64,io,numpy as np,rasterio
from rasterio.warp import transform as wt
from scipy.ndimage import map_coordinates,gaussian_filter,gaussian_filter1d
from PIL import Image
LON0,LAT0=25.4878,45.4089;KY=111320.;KX=KY*math.cos(math.radians(LAT0));E0=1900
W='/tmp/w/'
z=np.load(W+'dem.npz');dem=z['a'].astype(float);t=rasterio.Affine(*z['t']);ti=~t
def H(x,zz,o=3):
    lon=LON0+x/KX;lat=LAT0-zz/KY;c,r=ti*(lon,lat);return map_coordinates(dem,[r-.5,c-.5],order=o,mode='nearest')
l=[l for l in json.load(open(W+'pachete/bucegi-marcaje.json'))['linii'] if len(l['c'])==227][0]['c']
P=np.array([[(a-LON0)*KX,-(b-LAT0)*KY] for a,b in l]);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
S0=1306;S=np.arange(S0-60,S0+560,2.)
from scipy.interpolate import PchipInterpolator
X=PchipInterpolator(d,P[:,0])(S);Z=PchipInterpolator(d,P[:,1])(S)
X=gaussian_filter1d(X,1.2);Z=gaussian_filter1d(Z,1.2)
h=H(X,Z)
# cota potecii: descrescătoare (izotonică), apoi netezită
def iso(v):
    b=[]
    for x in v:
        b.append([x,1])
        while len(b)>1 and b[-2][0]<b[-1][0]:
            q=b.pop();b[-1]=[(b[-1][0]*b[-1][1]+q[0]*q[1])/(b[-1][1]+q[1]),b[-1][1]+q[1]]
    return np.concatenate([[a]*n for a,n in b])
i0=30
y=h.copy();y[i0:]=iso(h[i0:]);y=gaussian_filter1d(y,9)
print('dem vs poteca',np.abs(y-h).max().round(1),'len',S[-1]-S[0]);print(np.c_[S-S0,X,Z,h,y][::15].round(1))
# relief mijlociu si departe
def grid(half,n,cx=0,cz=0):
    g=np.linspace(-half,half,n);xx,zz=np.meshgrid(g+cx,g+cz);return H(xx,zz)-E0
near=grid(900,121);far=grid(6000,201,1500,0)
chm=np.load(W+'chm.npz');ca=chm['a'];ct=~rasterio.Affine(*chm['t'])
def C(xx,zz):
    a,b=wt('EPSG:4326','EPSG:3857',(LON0+xx.ravel()/KX).tolist(),(LAT0-zz.ravel()/KY).tolist())
    c,r=ct*(np.array(a),np.array(b));r=np.clip(r.astype(int),0,ca.shape[0]-1);c=np.clip(c.astype(int),0,ca.shape[1]-1);return ca[r,c].reshape(xx.shape)
g=np.arange(-600,600,2.);xx,zz=np.meshgrid(g,g);c=C(xx,zz)
from scipy.ndimage import maximum_filter
pk=(c>=3)&(c==maximum_filter(c,3));rng=np.random.default_rng(3)
r,k=np.nonzero(pk);o=np.argsort(-c[r,k]+rng.random(len(r))*.5);occ=np.zeros((600,600),bool);tr=[]
for q in o:
    a,b=r[q],k[q]
    if occ[a,b]:continue
    tr.append((g[b]+rng.uniform(-1,1),g[a]+rng.uniform(-1,1),c[a,b]));R=2 if abs(g[b])<200 and abs(g[a])<200 else 3
    occ[max(0,a-R+1):a+R,max(0,b-R+1):b+R]=1
tr=np.array(tr);print('copaci',len(tr),np.percentile(tr[:,2],[5,50,95]))
# imagine Sentinel-2 pe 12 km (departe) si 1.6 km
u='/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/35/T/LL/2025/8/S2B_35TLL_20250830_0_L2A/TCI.tif'
def sat(cx,cz,half,n):
    q=(np.arange(n)+.5)/n*2*half-half;xx,zz=np.meshgrid(q+cx,q+cz)
    with rasterio.open(u) as R:
        a,b=wt('EPSG:4326',R.crs,(LON0+xx.ravel()/KX).tolist(),(LAT0-zz.ravel()/KY).tolist());cc,rr=(~R.transform)*(np.array(a),np.array(b))
        c0,r0=int(cc.min())-2,int(rr.min())-2;w=rasterio.windows.Window(c0,r0,int(cc.max())-c0+4,int(rr.max())-r0+4);im=R.read(window=w).astype(float)
    return np.stack([map_coordinates(b_,[rr-r0-.5,cc-c0-.5],order=1).reshape(n,n) for b_ in im],-1).clip(0,255).astype('u1')
sf=sat(1500,0,6000,768);sn=sat(0,0,900,192)
Image.fromarray(sf).save(W+'sf.png');Image.fromarray(sn).resize((512,512)).save(W+'sn.png')
def jpg(a,q=80):
    f=io.BytesIO();Image.fromarray(a).save(f,'JPEG',quality=q);return base64.b64encode(f.getvalue()).decode()
b16=lambda a,m:base64.b64encode(np.round(a*m).astype('<i2').tobytes()).decode()
out=dict(origine=[LON0,LAT0],e0=E0,s0=60,poteca=b16(np.c_[X,Z,(y-E0)],10),near=dict(half=900,n=121,d=b16(near,10)),far=dict(half=6000,n=201,cx=1500,d=b16(far,4)),copaci=b16(tr,10),satF=jpg(sf),satN=jpg(sn,88))
json.dump(out,open(W+'date.json','w'));import os;print(os.path.getsize(W+'date.json'),{k:len(v if isinstance(v,str) else str(v)) for k,v in out.items()})
