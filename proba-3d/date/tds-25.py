"""TDS, secțiunea 25: Col de Tricot – Bellevue. Ce e la fel la toate e în utmb.py.
Linia comună se potrivește cu poza aeriană IGN și cu altitudinea scrisă pe film (abatere de cel mult 8 m) de la un capăt la altul: și ocolul pe la umărul de deasupra văii, și cotul din Combe de Tricot. Singura bucată retrasă e puntea suspendată de la Bionnassay, dreaptă între cele două maluri."""
import os
import utmb
_mij=utmb.mijlocul('tds-25');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
PUNTE=(2508,2546) # capetele punții: malurile se văd în relieful fin
_veche=utmb.bucata_liniei
def _noua():
    v=[(tuple(p),x) for p,x in _veche('tds-25')];la=lambda m:next(tuple(a[0][i]+(b[0][i]-a[0][i])*(m-a[1])/(b[1]-a[1]) for i in(0,1)) for a,b in zip(v,v[1:]) if a[1]<=m<=b[1])
    a,b=PUNTE;p,q=la(a),la(b);return [u for u in v if u[1]<a]+[(tuple(p[i]+(q[i]-p[i])*k/8 for i in(0,1)),a+(b-a)*k/8) for k in range(9)]+[u for u in v if u[1]>b]
_linia=_noua();utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
def coroane_lidar():
    """Harta comună a coroanelor nu vede pădurea rară și tufișurile de aici (0–3 m unde sunt copaci de 10 m); cea bună e LiDAR HD de la IGN (înălțimea măsurată, 1,7 m pe punct), fără case și fără firele de înaltă tensiune (BD TOPO)."""
    import json,subprocess;from rasterio.warp import transform_bounds;from rasterio.features import rasterize;import rasterio
    f=c.W+'mnh2.npz'
    if not os.path.exists(f):
        cere=lambda u:subprocess.run(['curl','-s','-m','90',u],capture_output=True).stdout;pas=1.7;b=transform_bounds('EPSG:4326','EPSG:3857',6.7635,45.8445,6.794,45.8785);x0,y1=b[0],b[3];n,m=int((b[2]-b[0])/pas),int((b[3]-b[1])/pas);r=[]
        for j in range(0,m,1000):
            l=[]
            for i in range(0,n,1000):
                w,h=min(1000,n-i),min(1000,m-j);l.append(np.frombuffer(cere(f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.WGS84G&STYLES=&FORMAT=image/x-bil;bits=32&CRS=EPSG:3857&BBOX={x0+i*pas},{y1-(j+h)*pas},{x0+(i+w)*pas},{y1-j*pas}&WIDTH={w}&HEIGHT={h}'),'<f4').reshape(h,w))
            r.append(np.hstack(l))
        a=np.nan_to_num(np.vstack(r)).clip(0,60);T=rasterio.Affine(pas,0,x0,0,-pas,y1);wfs=lambda s:[rasterio.warp.transform_geom('EPSG:4326','EPSG:3857',q['geometry']) for q in json.loads(cere(f'https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:{s}&OUTPUTFORMAT=application/json&SRSNAME=EPSG:4326&COUNT=9000&BBOX=6.7635,45.8445,6.794,45.8785,CRS:84'))['features']]
        case=c.maximum_filter(rasterize(wfs('batiment'),a.shape,transform=T,all_touched=True),3);fire=c.maximum_filter(rasterize(wfs('ligne_electrique'),a.shape,transform=T,all_touched=True),25)
        a[case>0]=0;a[(fire>0)&(a>17)]=0;np.savez(f,a=a.round().astype('u1'),t=np.array(T)[:6])
    z=np.load(f);c.ca=z['a'];c.ct=~rasterio.Affine(*z['t'])

coroane_lidar()
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.2*k)+2*k,g*(1+.22*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    # stânca la zi din poză, și sub 1750 m: lespezile de sub punte și morena din jurul lacului; pe pajiști, lângă potecă, aproape deloc
    X,Z=k['X'],k['Z'];x0,z0,n,m=k['coroane'];kt=c.cKDTree(np.c_[X,Z]);pz=_sat(x0,z0,n*10,m*10,n*10//8,m*10//8).astype(float);din=lambda i,x,z:c.map_coordinates(pz[...,i],[(z-z0)/8-.5,(x-x0)/8-.5],order=1,mode='nearest')
    def piatra(x,z):
        x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));r,g=din(0,x,z),din(1,x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);s=(i*2.-40).reshape(x.shape);d=d.reshape(x.shape);w=np.clip((d-25)/40,0,1);aproape=np.where((s>2500)&(s<2560),1,.1)
        q=np.clip((r-g+6)/22,0,1)*np.clip((r-62)/50,0,1)*(c.H(x,z,1)>1600)*(aproape*(1-w)+w)
        # malurile torentului și fața de lespezi din avalul punții, în umbră în poză
        dr=kr.query(np.c_[x.ravel(),z.ravel()])[0].reshape(x.shape);return np.maximum(q,np.maximum(np.clip((11-dr)/4,0,1)*.9,np.clip((1.15-np.hypot((x-318)/21,(z+172)/52))/.2,0,1)))
    kr=c.cKDTree(np.c_[k['rau'][0],k['rau'][1]]);k['piatra']=piatra;c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
# puntea și malurile ei: [metrul, altitudinea]; între ele cota merge drept
COTA=[(2468,1710.6),(2480,1706.8),(2490,1703.4),(2498,1701.4),(2508,1700),(2546,1700),(2556,1702.6),(2566,1705)]
def cota(s,y):
    t=np.array(COTA);k=np.clip(np.minimum(s-t[0,0]+10,t[-1,0]+10-s)/10,0,1);return y*(1-k)+np.interp(s,t[:,0],t[:,1])*k
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-25",neted=6,cota=cota,rau=("",2526))
