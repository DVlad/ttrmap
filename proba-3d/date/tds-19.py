"""TDS, secțiunea 19: Beaufort – Hauteluce. Ce e la fel la toate e în utmb.py.
Linia comună greșea în Beaufort: după primul sens giratoriu o lua pe strada parcării, mergea apoi pe Avenue des Sports și, sus la Domelin, făcea un ocol de ~330 m pe străzi, cu întoarcere în același loc.
Filmul merge pe șoseaua mare (partea dreaptă), pe Rue des Champs, pe la nord de terenurile de tenis, pe marginea pajiștii și drept în sus prin pădure până la Route de Domelin (potrivit cu harta și poza IGN).
Filmul intră în Beaufort pe Route du Confluent, peste podul Doronului, nu pe Avenue du Capitaine Bulle: primii ~70 m ai liniei nu sunt în film, rămân ca să se lege cu secțiunea 18."""
import math,os
import utmb
_mij=utmb.mijlocul('tds-19');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
# puncte de pe harta IGN: [longitudine, latitudine]
STRADA=[[6.57401,45.71878],[6.57392,45.71877],[6.57382,45.71883],[6.57372,45.71893],[6.57353,45.71905],[6.57340,45.71921],[6.57328,45.71937],[6.57316,45.71946],[6.57297,45.71958],[6.57264,45.71975],[6.57247,45.71982],[6.57236,45.71991],[6.57227,45.72007],[6.57218,45.72020],[6.57203,45.72031],[6.57182,45.72042],[6.57155,45.72049],[6.57123,45.72053],[6.57085,45.72053],[6.57042,45.72052],[6.57010,45.72048],[6.56994,45.72041],[6.56978,45.72039],[6.56962,45.72048],[6.56952,45.72060]]
_veche=utmb.bucata_liniei;_a=utmb.SECTIUNI['tds-19'][1]
def _noua():
    v=[(tuple(p),x) for p,x in _veche('tds-19')];q=[u for u in v if u[1]<59];p0,d=q[-1]
    # 810–1170: ocolul pe străzi; poteca urcă drept
    for p in [tuple(p) for p in STRADA]+[p for p,x in v if 575<x<893 or x>1225]:
        d+=math.hypot((p[0]-p0[0])*utmb.KX0,(p[1]-p0[1])*utmb.KY0);p0=p;q.append((p,d))
    # capătul rămâne pe loc
    e=v[-1][1]-(utmb.SECTIUNI['tds-19'][2]-_a);return q,d-e
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-19']);_l[2]=_a+_lung;utmb.SECTIUNI['tds-19']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
# podurile merg drept, nu coboară în albie
PODURI=[(1674,1692),(4512,4522)]
def cota(s,y):
    for a,b in PODURI:
        i=(s>a)&(s<b);y=np.where(i,np.interp(s,(a,b),np.interp((a,b),s,y)),y)
    return y
CADRU=(6.553,45.707,6.597,45.763)
def coroane_lidar():
    """Înălțimea copacilor din LiDAR HD (IGN), fără case și fără firele electrice (BD TOPO); vezi tds-08.py."""
    import json,subprocess;from rasterio.warp import transform_bounds;from rasterio.features import rasterize;import rasterio
    f=c.W+'mnh2.npz'
    if not os.path.exists(f):
        cere=lambda u:subprocess.run(['curl','-s','-m','90',u],capture_output=True).stdout;pas=1.7;b=transform_bounds('EPSG:4326','EPSG:3857',*CADRU);x0,y1=b[0],b[3];n,m=int((b[2]-b[0])/pas),int((b[3]-b[1])/pas);r=[]
        for j in range(0,m,1000):
            l=[]
            for i in range(0,n,1000):
                w,h=min(1000,n-i),min(1000,m-j);l.append(np.frombuffer(cere(f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.WGS84G&STYLES=&FORMAT=image/x-bil;bits=32&CRS=EPSG:3857&BBOX={x0+i*pas},{y1-(j+h)*pas},{x0+(i+w)*pas},{y1-j*pas}&WIDTH={w}&HEIGHT={h}'),'<f4').reshape(h,w))
            r.append(np.hstack(l))
        a=np.nan_to_num(np.vstack(r)).clip(0,60);T=rasterio.Affine(pas,0,x0,0,-pas,y1);k=','.join(map(str,CADRU));wfs=lambda s:[rasterio.warp.transform_geom('EPSG:4326','EPSG:3857',q['geometry']) for q in json.loads(cere(f'https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:{s}&OUTPUTFORMAT=application/json&SRSNAME=EPSG:4326&COUNT=9000&BBOX={k},CRS:84'))['features']]
        case=c.maximum_filter(rasterize(wfs('batiment'),a.shape,transform=T,all_touched=True),3);a[case>0]=0
        fire=c.maximum_filter(rasterize(wfs('ligne_electrique'),a.shape,transform=T,all_touched=True),25);a[(fire>0)&(a>30)]=0;np.savez(f,a=a.round().astype('u1'),t=np.array(T)[:6])
    z=np.load(f);c.ca=z['a'];c.ct=~rasterio.Affine(*z['t'])
coroane_lidar()
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu fânețele uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.14*k)+3*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    kt=c.cKDTree(np.c_[k['X'],k['Z']]);C=c.C;c.C=lambda x,z:np.where(kt.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))<2.6,0,C(x,z)) # pe potecă nu cresc copaci
    c.sat=verde;_scrie(nume,**k);c.sat,c.C=_sat,C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':
    utmb.sectiune("tds-19",neted=6,cota=cota,rau=("Ruisseau du Dorinet",1700))
    if not globals().get('HARTA'):utmb.fara_inceput('tds-19',76) # sensul giratoriu; ce era înainte nu e în film
