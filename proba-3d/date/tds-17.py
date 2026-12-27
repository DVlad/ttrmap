"""TDS, secțiunea 17: Pas d'Outray – Plan du Mont. Ce e la fel la toate e în utmb.py.
Linia comună merge pe drumul din film; la al doilea cot de sub Pas d'Outray harta se ducea și se întorcea de cinci ori pe aceiași 8 m, iar aici bucata e trasă o singură dată (linia iese cu vreo 80 m mai scurtă). Capetele au rămas pe loc.
Altitudinea scrisă pe film rămâne în urmă cu 30–45 de secunde: potrivirea film ↔ metru e după coturi, răscruci și ieșirea din pădure."""
import json,math,os,subprocess
import utmb
_mij=utmb.mijlocul('tds-17');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
def _noua():
    q=utmb.bucata_liniei('tds-17');a,b=utmb.SECTIUNI['tds-17'][1:3];xz=lambda p:((p[0]-_mij[0])*111320*math.cos(math.radians(_mij[1])),-(p[1]-_mij[1])*111320)
    # din dus-întorsuri rămân doar vârful cotului și coborârea
    sus=[i for i,(p,_) in enumerate(q) if math.dist(xz(p),(769,294))<1.5];jos=[i for i,(p,_) in enumerate(q) if math.dist(xz(p),(769,302))<1.5]
    q=q[:sus[0]+1]+q[jos[-1]:];d=[q[0][1]]
    for (p,_),(r,_) in zip(q,q[1:]):d.append(d[-1]+math.hypot((r[0]-p[0])*utmb.KX0,(r[1]-p[1])*utmb.KY0))
    taiat=q[-1][1]-d[-1];return [(p,x) for (p,_),x in zip(q,d)],b-a-taiat
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-17']);_l[2]=_l[1]+_lung;utmb.SECTIUNI['tds-17']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
def coroane_lidar():
    """Harta comună a coroanelor nu vede aninii și pădurea rară de aici; cea bună e LiDAR HD de la IGN (înălțimea măsurată, 1,7 m pe punct). Vezi tds-08.py. Ce e sub 6 m sunt anini și smirdar: aceia sunt tufe, în rețetă, nu molizi."""
    from rasterio.warp import transform_bounds;import rasterio
    f=c.W+'mnh2.npz'
    if not os.path.exists(f):
        cere=lambda u:subprocess.run(['curl','-s','-m','90',u],capture_output=True).stdout;pas=1.7;b=transform_bounds('EPSG:4326','EPSG:3857',6.5855,45.7235,6.6215,45.7405);x0,y1=b[0],b[3];n,m=int((b[2]-b[0])/pas),int((b[3]-b[1])/pas);r=[]
        for j in range(0,m,1000):
            l=[]
            for i in range(0,n,1000):
                w,h=min(1000,n-i),min(1000,m-j);l.append(np.frombuffer(cere(f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.WGS84G&STYLES=&FORMAT=image/x-bil;bits=32&CRS=EPSG:3857&BBOX={x0+i*pas},{y1-(j+h)*pas},{x0+(i+w)*pas},{y1-j*pas}&WIDTH={w}&HEIGHT={h}'),'<f4').reshape(h,w))
            r.append(np.hstack(l))
        a=np.nan_to_num(np.vstack(r)).clip(0,60);T=rasterio.Affine(pas,0,x0,0,-pas,y1);np.savez(f,a=a.round().astype('u1'),t=np.array(T)[:6])
    z=np.load(f);c.ca=np.where(z['a']<6,0,z['a']);c.ct=~rasterio.Affine(*z['t'])
coroane_lidar()
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu iarba uscată; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
# cabana cu acoperiș roșu și hambarul de sub drum, după poza aeriană: [x, z, lungime, lățime, rotire, etaje, fel]
CASE=[(-682,414,12,9,25,1,0),(-806,326,16,15,20,2,0)]
def scrie(nume,**k):k['case']=list(k.get('case') or [])+CASE;c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-17",neted=6)
