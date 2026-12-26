"""Date pentru plimbarea 3D pe Jepii Mici. Scena: x est, z sud (m) față de ORIGINE, y = altitudine - E0.
Citește și scrie în W: pachete/ (din pachete.zip), dem.npz și chm.npz (decupaje din rastere: a = valorile, t = transformarea afină), apa.json (râul din harta aplicației, în metrii scenei)."""
import json,math,base64,io,sys,numpy as np,rasterio
from rasterio.warp import transform as wt
from scipy.ndimage import map_coordinates,gaussian_filter1d,maximum_filter
from scipy.interpolate import PchipInterpolator
from PIL import Image
LON0,LAT0=25.4878,45.4089;KY=111320.;KX=KY*math.cos(math.radians(LAT0));E0=1900
W=sys.argv[1]+'/'
z=np.load(W+'dem.npz');dem=z['a'].astype(float);ti=~rasterio.Affine(*z['t'])
def H(x,zz,o=3):
    lon=LON0+x/KX;lat=LAT0-zz/KY;c,r=ti*(lon,lat);return map_coordinates(dem,[r-.5,c-.5],order=o,mode='nearest')
l=[l for l in json.load(open(W+'pachete/bucegi-marcaje.json'))['linii'] if len(l['c'])==227][0]['c']
P=np.array([[(a-LON0)*KX,-(b-LAT0)*KY] for a,b in l])
dist=lambda P:np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
S0=1306;d=dist(P)
la=lambda s:np.array([np.interp(s+S0,d,P[:,0]),np.interp(s+S0,d,P[:,1])])
# Serpentina de la secunda 705-735 din video lipsește din OSM (linia merge drept): o pun la loc, în versant.
A,B=la(770),la(812);e=(B-A)/np.hypot(*(B-A));n=np.array([-e[1],e[0]]) # n: spre vale (sud)
serp=[A+e*3+n*1,A+e*5+n*4,A+e*2+n*7,A-e*8+n*9.5,A-e*19+n*12,A-e*24+n*14.5,A-e*23+n*18,A-e*14+n*18.5,A+e*4+n*16,A+e*20+n*11,A+e*34+n*4]
P=np.vstack([P[d<770+S0],[A],serp,[B],P[d>812+S0]]);d=dist(P)
CAPAT=d[-1]-S0;S=np.arange(S0-60,S0+CAPAT-1,2.)
X=PchipInterpolator(d,P[:,0])(S);Z=PchipInterpolator(d,P[:,1])(S)
X=gaussian_filter1d(X,1.2);Z=gaussian_filter1d(Z,1.2);h=H(X,Z);s=S-S0
# cota potecii: descrescătoare (izotonică), apoi netezită
def iso(v):
    b=[]
    for x in v:
        b.append([x,1])
        while len(b)>1 and b[-2][0]<b[-1][0]:
            q=b.pop();b[-1]=[(b[-1][0]*b[-1][1]+q[0]*q[1])/(b[-1][1]+q[1]),b[-1][1]+q[1]]
    return np.concatenate([[a]*n for a,n in b])
y=h.copy();y[30:]=iso(h[30:]);y=gaussian_filter1d(y,9)
# unde relieful de 30 m nu vede râpa sau treptele, cota o iau din harta curbelor și din video: [metrul, altitudinea - E0]
for PINI in ([(752,None),(768,-164.2),(778,-167.5),(808,-173),(840,-177.5),(872,None)],[(1040,None),(1100,-245),(1147,-254.2),(1180,-257),(1215,-259.5),(1245,-269),(1273,-283),(1310,None)],[(880,None),(920,-203),(975,-216),(1040,None)],[(1780,None),(1820,-480),(1870,-502),(1930,-518),(2010,None)]):
    PINI=[(a,y[(a+60)//2] if b is None else E0+b) for a,b in PINI];q=(s>=PINI[0][0])&(s<=PINI[-1][0]);y[q]=PchipInterpolator(*zip(*PINI))(s[q])
y=np.r_[y[:30],np.minimum.accumulate(gaussian_filter1d(y,2)[30:])]
print('dem vs poteca',np.abs(y-h).max().round(1),'lungime',round(CAPAT),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round())
# râul: din amonte de prima trecere până la capăt, mereu mai jos decât poteca
r=[o[4] for o in json.load(open(W+'apa.json')) if o[3]=='Valea Jepilor'];seg=[np.array(q) for q in r];lan=seg.pop(int(np.argmin([q[:,0].min() for q in seg])))
while seg:
    k=int(np.argmin([min(np.hypot(*(q[0]-lan[-1])),np.hypot(*(q[-1]-lan[-1]))) for q in seg]));q=seg.pop(k)
    if np.hypot(*(q[-1]-lan[-1]))<np.hypot(*(q[0]-lan[-1])):q=q[::-1]
    if np.hypot(*(q[0]-lan[-1]))<60:lan=np.vstack([lan,q[1:]])
lan=lan[np.r_[True,np.hypot(*np.diff(lan,axis=0).T)>.5]];dr=dist(lan);R=np.arange(0,dr[-1],4.)
rx=gaussian_filter1d(PchipInterpolator(dr,lan[:,0])(R),2);rz=gaussian_filter1d(PchipInterpolator(dr,lan[:,1])(R),2)
o=rx<3200;rx,rz,R=rx[o],rz[o],R[o] # atât încape pe 16 biți, în decimetri
# lângă serpentină și până la prima trecere râul stă la cel puțin 15 m sub potecă (pe hartă linia lui e trasă din topor)
q=(s>690)&(s<1105);tinta=rz.copy()
for i in np.nonzero((rx>X[q].min()-20)&(rx<X[q].max()+10))[0]:
    j=q&(np.abs(X-rx[i])<14);tinta[i]=max(rz[i],Z[j].max()+15) if j.any() else rz[i]
rz=rz+gaussian_filter1d(tinta-rz,3)
ry=iso(H(rx,rz))
# la cele trei treceri râul e cu puțin sub potecă; între ele păstrează căderea din relief
tr=[]
for a,b in ((1125,1170),(1255,1295),(2145,2190)):
    j=np.nonzero((s>=a)&(s<=b))[0];e2=np.hypot(X[j][:,None]-rx,Z[j][:,None]-rz);k,i=np.unravel_index(e2.argmin(),e2.shape);tr.append((i,y[j[k]]-.4,int(s[j[k]]),round(float(e2.min()),1)))
ti2=[tr[0][0]-60]+[q[0] for q in tr]+[tr[2][0]+60];ry+=np.interp(np.arange(len(R)),ti2,[0]+[q[1]-ry[q[0]] for q in tr]+[0])
for i in range(len(R)):
    if min(abs(i-q[0]) for q in tr)<3:continue
    e2=np.hypot(X-rx[i],Z-rz[i]);j=int(np.argmin(e2))
    langa=any(a<s[j]<b for a,b in ((1050,1172),(1258,1300),(2070,2260))) # lângă treceri râul e aproape la nivelul potecii, altfel curge într-o râpă
    if e2[j]<(40 if langa else 80): ry[i]=min(ry[i],y[j]-.4-(min(3,.15*max(0,e2[j]-2)) if langa else min(26,.5*max(0,e2[j]-2))))
ry=np.minimum.accumulate(gaussian_filter1d(ry,1.5));i0=tr[0][0];ry[:i0+1]=np.maximum(ry[:i0+1],tr[0][1]+.25*(i0-np.arange(i0+1)))
print('trecerile (metrul, depărtarea):',[q[2:] for q in tr],[round(ry[q[0]]-q[1],1) for q in tr])
e2=np.array([np.hypot(X-a,Z-b).min() for a,b in zip(rx,rz)]);print('unde râul e sub 4 m de potecă:',sorted({int(s[np.hypot(X-rx[i],Z-rz[i]).argmin()]) for i in np.nonzero(e2<4)[0]}))
def grid(g):x,zz=np.meshgrid(*g);return H(x,zz)-E0
NP=15;nx,nz=289,121;NX0,NZ0=-1005,-750
near=grid((NX0+np.arange(nx)*NP,NZ0+np.arange(nz)*NP));g=np.linspace(-6000,6000,201);far=grid((g+1500,g))
# arborii: coroanele mai înalte de 3 m din harta de 1 m; lângă potecă unul câte unul, mai departe doar cât de înaltă și deasă e pădurea
chm=np.load(W+'chm.npz');ca=chm['a'];ct=~rasterio.Affine(*chm['t'])
def C(xx,zz):
    a,b=wt('EPSG:4326','EPSG:3857',(LON0+xx.ravel()/KX).tolist(),(LAT0-zz.ravel()/KY).tolist())
    c,r=ct*(np.array(a),np.array(b));r=np.clip(r.astype(int),0,ca.shape[0]-1);c=np.clip(c.astype(int),0,ca.shape[1]-1);return ca[r,c].reshape(xx.shape)
CX0,CZ0,cn,cm=-900,-620,402,152 # celule de 10 m
xx,zz=np.meshgrid(CX0+1+2.*np.arange(cn*5),CZ0+1+2.*np.arange(cm*5));c=C(xx,zz)
bl=c.reshape(cm,5,cn,5).transpose(0,2,1,3).reshape(cm,cn,25);inalt=np.percentile(bl,85,axis=2);des=(bl>=3).mean(2);cor=np.where(des>.12,np.round(inalt.clip(0,30)/2)*16+np.round(des*15),0).astype('u1')
from scipy.spatial import cKDTree
kt=cKDTree(np.c_[X,Z]);pk=(c>=3)&(c==maximum_filter(c,3));rr,kk=np.nonzero(pk);dd,_=kt.query(np.c_[xx[0,kk],zz[rr,0]]);o=np.nonzero(dd<34)[0];rng=np.random.default_rng(3);o=o[np.argsort(-c[rr[o],kk[o]]+rng.random(len(o))*.5)];pus=[]
occ=np.zeros(c.shape,bool)
for q in o:
    a,b=rr[q],kk[q]
    if occ[a,b]:continue
    pus.append((xx[0,b]+rng.uniform(-1,1),zz[a,0]+rng.uniform(-1,1),c[a,b]));occ[max(0,a-1):a+2,max(0,b-1):b+2]=1
pus=np.array(pus);print('copaci lângă potecă',len(pus),'celule cu pădure',(cor>0).sum())
u='/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/35/T/LL/2025/8/S2B_35TLL_20250830_0_L2A/TCI.tif'
def sat(x0,z0,lx,lz,n,m):
    xx,zz=np.meshgrid(x0+(np.arange(n)+.5)/n*lx,z0+(np.arange(m)+.5)/m*lz)
    with rasterio.open(u) as R:
        a,b=wt('EPSG:4326',R.crs,(LON0+xx.ravel()/KX).tolist(),(LAT0-zz.ravel()/KY).tolist());cc,rr=(~R.transform)*(np.array(a),np.array(b))
        c0,r0=int(cc.min())-2,int(rr.min())-2;w=rasterio.windows.Window(c0,r0,int(cc.max())-c0+4,int(rr.max())-r0+4);im=R.read(window=w).astype(float)
    return np.stack([map_coordinates(b_,[rr-r0-.5,cc-c0-.5],order=1).reshape(m,n) for b_ in im],-1).clip(0,255).astype('u1')
sf=sat(-4500,-6000,12000,12000,768,768);sn=sat(NX0,NZ0,(nx-1)*NP,(nz-1)*NP,864,360)
def jpg(a,q=80):
    f=io.BytesIO();Image.fromarray(a).save(f,'JPEG',quality=q);return base64.b64encode(f.getvalue()).decode()
b64=lambda a:base64.b64encode(a.tobytes()).decode();b16=lambda a,m:b64(np.round(a*m).astype('<i2'))
out=dict(origine=[LON0,LAT0],e0=E0,s0=60,poteca=b16(np.c_[X,Z,(y-E0)],10),rau=b16(np.c_[rx,rz,ry-E0],10),near=dict(x0=NX0,z0=NZ0,pas=NP,nx=nx,nz=nz,d=b16(near,10)),far=dict(half=6000,n=201,cx=1500,d=b16(far,4)),
  copaci=b16(pus,10),coroane=dict(x0=CX0,z0=CZ0,pas=10,nx=cn,nz=cm,d=b64(cor)),satF=jpg(sf),satN=jpg(sn,85))
json.dump(out,open(W+'date.json','w'));print({k:len(v if isinstance(v,str) else str(v))//1000 for k,v in out.items()})
