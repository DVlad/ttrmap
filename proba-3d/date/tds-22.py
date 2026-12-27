"""TDS, secțiunea 22: Tête de Roselette – Notre-Dame de la Gorge. Ce e la fel la toate e în utmb.py.
Linia comună greșea la sfârșit: din marginea pădurii (metrul 5700) o lua pe malul lui Bon Nant. Filmul merge pe drumul de pietriș prin pajiște, până în fața bisericii (potrivit cu poza IGN).
Capătul s-a mutat ~40 m, exact în capătul lui utmb-06; dincolo de el linia merge pe drumul lui. Filmul face de aici un ocol de 40 m până la fântâna de la pod."""
import math,os
import utmb
_mij=utmb.mijlocul('tds-22');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
# puncte de pe poza IGN: [longitudine, latitudine]
PAJISTE=[(6.71+x*6.504e-6,45.793-y*4.533e-6) for x,y in [(697,460),(715,430),(737,385),(752,355),(770,330),(795,305),(818,285),(832,262),(838,240),(837,219),(861,195),(880,163),(893,120),(905,80)]] # al 10-lea = capătul lui utmb-06
_veche=utmb.bucata_liniei;_a=utmb.SECTIUNI['tds-22'][1]
def _noua():
    v=[(tuple(p),x) for p,x in _veche('tds-22')];q=[u for u in v if u[1]<5709];p0,d=q[-1];cap=0
    for i,p in enumerate(PAJISTE):
        d+=math.hypot((p[0]-p0[0])*utmb.KX0,(p[1]-p0[1])*utmb.KY0);p0=p;q.append((p,d));cap=d if i==9 else cap
    return q,cap
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-22']);_l[2]=_a+_lung;utmb.SECTIUNI['tds-22']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
def coroane_lidar():
    """LiDAR HD de la IGN (înălțimea măsurată a copacilor), fără case și fără cablurile telescaunelor (BD TOPO), ca la tds-20."""
    import json,subprocess;from rasterio.warp import transform_bounds,transform_geom;from rasterio.features import rasterize;import rasterio
    f=c.W+'mnh2.npz';B=(6.674,45.770,6.725,45.799)
    if not os.path.exists(f):
        cere=lambda u:subprocess.run(['curl','-s','-m','25',u],capture_output=True).stdout;pas=1.7*1.43;b=transform_bounds('EPSG:4326','EPSG:3857',*B);x0,y1=b[0],b[3];n,m=int((b[2]-b[0])/pas),int((b[3]-b[1])/pas)
        from concurrent.futures import ThreadPoolExecutor
        def bucata(q):
            i,j=q;w,h=min(500,n-i),min(500,m-j);u=f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.WGS84G&STYLES=&FORMAT=image/x-bil;bits=32&CRS=EPSG:3857&BBOX={x0+i*pas},{y1-(j+h)*pas},{x0+(i+w)*pas},{y1-j*pas}&WIDTH={w}&HEIGHT={h}'
            for _ in range(4):
                o=cere(u)
                if len(o)==w*h*4:return np.frombuffer(o,'<f4').reshape(h,w)
            print('  lipsește o bucată LiDAR',i,j);return np.zeros((h,w),'f4')
        with ThreadPoolExecutor(6) as p:r=[np.hstack(list(p.map(bucata,[(i,j) for i in range(0,n,500)]))) for j in range(0,m,500)]
        a=np.nan_to_num(np.vstack(r)).clip(0,60);T=rasterio.Affine(pas,0,x0,0,-pas,y1);bb=','.join(map(str,B))
        wfs=lambda s:[transform_geom('EPSG:4326','EPSG:3857',q['geometry']) for q in json.loads(cere(f'https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:{s}&OUTPUTFORMAT=application/json&SRSNAME=EPSG:4326&COUNT=9000&BBOX={bb},CRS:84'))['features']]
        for s,d in (('batiment',3),('transport_par_cable',9),('ligne_electrique',9)):
            g=wfs(s)
            if g:a[c.maximum_filter(rasterize(g,a.shape,transform=T,all_touched=True),d)>0]=0
        np.savez(f,a=a.round().astype('u1'),t=np.array(T)[:6])
    z=np.load(f);c.ca=z['a'];c.ct=~rasterio.Affine(*z['t'])
coroane_lidar()
def cota(s,y):return y-1.6*np.exp(-((s-5370)/7)**2) # la vad poteca coboară până în albie, nu trece ca pe un dig
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.2*k)+2*k,g*(1+.22*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    kt=c.cKDTree(np.c_[k['X'],k['Z']]);C=c.C;c.C=lambda x,z:np.where(kt.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))<2.4,0,C(x,z)) # pe potecă nu cresc copaci
    
    # Nant de l'Arête, torentul trecut prin vad: bucata de lângă potecă, de sus în jos
    q=max((np.array([((6.6+u/utmb.KX0-_mij[0])*c.KX,-(45.68+v/utmb.KY0-_mij[1])*c.KY) for u,v in zip(w[4][::2],w[4][1::2])]) for w in utmb.citeste('osm-4')['w'] if w[1]=="Nant de l'Arête"),key=len);d=c.dist(q);t=np.arange(0,d[-1],5.);x,z=np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])
    s=np.arange(len(k['X']))*2.-40;i=np.hypot(x-np.interp(5370,s,k['X']),z-np.interp(5370,s,k['Z']))<130;x,z=x[i],z[i]
    if c.H(x[:1],z[:1])[0]<c.H(x[-1:],z[-1:])[0]:x,z=x[::-1],z[::-1]
    y=c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-.3;dd,j=kt.query(np.c_[x,z]);y=np.where(dd<9,k['y'][j]-.3,y);y=c.iso(y);print('  torentul',len(x),y[[0,-1]]);k['rau']=tuple(np.concatenate([a,b]) for a,b in zip((x,z,y),k['rau']))
    pt=k.get('piatra')
    if pt:k['piatra']=lambda x,z:pt(x,z)*(kt.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))>70) # lângă drum e pietriș, nu stâncă la zi
    c.sat=verde;_scrie(nume,**k);c.sat,c.C=_sat,C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-22",neted=6,cota=cota,rau=("Le Bon Nant",5806))
