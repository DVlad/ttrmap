"""Ce e la fel la toate plimbările 3D: relieful, copacii, pozele din satelit și scrisul fișierului. Scena: x est, z sud (m) față de ORIGINE, y = altitudine - E0.
python3 <traseu>.py W  citește din W: pachete/ (din pachete.zip), dem.npz și chm.npz (decupaje din rastere: a = valorile, t = transformarea afină), apa.json (râul din harta aplicației, în metrii scenei) și scrie <traseu>.json lângă el."""
import json,math,base64,io,os,sys,numpy as np,rasterio
from rasterio.warp import transform as wt
from scipy.ndimage import map_coordinates,gaussian_filter1d,maximum_filter
from scipy.interpolate import PchipInterpolator
from scipy.spatial import cKDTree
from PIL import Image
# originea scenei: cotele și metrii stau pe 16 biți (±3,2 km), deci un traseu din altă parte a muntelui își are originea lui: ORIGINE=(lon,lat), scrisă înainte de `from comun import *`
LON0,LAT0=getattr(sys.modules['__main__'],'ORIGINE',None) or {'batrana-strunga':(25.4125,45.406),'belvedere-polite':(25.4062,45.446),'scara-tiganesti':(25.435,45.462),'jepii-mari':(25.505,45.394)}.get(os.path.basename(sys.argv[0])[:-3],(25.4878,45.4089));KY=111320.;KX=KY*math.cos(math.radians(LAT0));E0=1900
W=sys.argv[1]+'/'
z=np.load(W+'dem.npz');dem=z['a'].astype(float);ti=~rasterio.Affine(*z['t'])
def H(x,zz,o=3):
    lon=LON0+x/KX;lat=LAT0-zz/KY;c,r=ti*(lon,lat);return map_coordinates(dem,[r-.5,c-.5],order=o,mode='nearest')
HG=H # unde e fin.npz (relief_fin.py), cota vine de acolo; HG = tot ce e mai rar de 10 m, netezit
if os.path.exists(W+'fin.npz'):
    f_=np.load(W+'fin.npz');fin_=f_['a'].astype(float);fn_=gaussian_filter1d(gaussian_filter1d(fin_,1.9,axis=0),1.9,axis=1);Hd=H
    def din_fin(a):
        def h(x,zz,o=3):
            x,zz=np.broadcast_arrays(np.asarray(x,float),np.asarray(zz,float));N_=int(f_['N']);n_=int(f_['n']);c=((LON0+x/KX+180)/360*N_-int(f_['x']))*n_-.5;r=((1-np.arcsinh(np.tan(np.radians(LAT0-zz/KY)))/math.pi)/2*N_-int(f_['y']))*n_-.5
            i=(c>=0)&(r>=0)&(c<=a.shape[1]-1)&(r<=a.shape[0]-1);v=map_coordinates(a,[r,c],order=1,mode='nearest');return v if i.all() else np.where(i,v,Hd(x,zz,1))
        return h
    H=din_fin(fin_);HG=din_fin(fn_)
dist=lambda P:np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
def linie(puncte,de_la=None,masiv='bucegi'):
    """Linia marcată din harta aplicației, din pachetul unui masiv, care are atâtea puncte (și începe lângă `de_la`, dacă sunt mai multe), în metrii scenei."""
    l,=[l['c'] for l in json.load(open(W+f'pachete/{masiv}-marcaje.json'))['linii'] if len(l['c'])==puncte and (not de_la or math.dist(l['c'][0],de_la)<1e-4)]
    return np.array([[(a-LON0)*KX,-(b-LAT0)*KY] for a,b in l])
def iso(v):
    """Cea mai apropiată cotă care doar coboară (regresie izotonică)."""
    b=[]
    for x in v:
        b.append([x,1])
        while len(b)>1 and b[-2][0]<b[-1][0]:
            q=b.pop();b[-1]=[(b[-1][0]*b[-1][1]+q[0]*q[1])/(b[-1][1]+q[1]),b[-1][1]+q[1]]
    return np.concatenate([[a]*n for a,n in b])
def grid(g):x,zz=np.meshgrid(*g);return H(x,zz)-E0
NP=15
chm=np.load(W+'chm.npz');ca=chm['a'];ct=~rasterio.Affine(*chm['t'])
def C(xx,zz):
    a,b=wt('EPSG:4326','EPSG:3857',(LON0+xx.ravel()/KX).tolist(),(LAT0-zz.ravel()/KY).tolist())
    c,r=ct*(np.array(a),np.array(b));r=np.clip(r.astype(int),0,ca.shape[0]-1);c=np.clip(c.astype(int),0,ca.shape[1]-1);return ca[r,c].reshape(xx.shape)
u=getattr(sys.modules['__main__'],'SATELIT',None) or '/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/35/T/LL/2025/8/S2B_35TLL_20250830_0_L2A/TCI.tif'
def sat(x0,z0,lx,lz,n,m):
    xx,zz=np.meshgrid(x0+(np.arange(n)+.5)/n*lx,z0+(np.arange(m)+.5)/m*lz)
    with rasterio.open(u) as R:
        a,b=wt('EPSG:4326',R.crs,(LON0+xx.ravel()/KX).tolist(),(LAT0-zz.ravel()/KY).tolist());cc,rr=(~R.transform)*(np.array(a),np.array(b))
        c0,r0=int(cc.min())-2,int(rr.min())-2;w=rasterio.windows.Window(c0,r0,int(cc.max())-c0+4,int(rr.max())-r0+4);im=R.read(window=w).astype(float)
    return np.stack([map_coordinates(b_,[rr-r0-.5,cc-c0-.5],order=1).reshape(m,n) for b_ in im],-1).clip(0,255).astype('u1')
def jpg(a,q=80):
    f=io.BytesIO();Image.fromarray(a).save(f,'JPEG',quality=q);return base64.b64encode(f.getvalue()).decode()
def retea(h,p,q):
    """Grila citită cu treceri rotunde, exact ca `retea` din teren.ts."""
    i=np.clip(np.floor(p).astype(int),1,h.shape[1]-3);j=np.clip(np.floor(q).astype(int),1,h.shape[0]-3);f=np.clip(p-i,0,1);k=np.clip(q-j,0,1);w=lambda a,b,d,e,t:b+.5*t*(d-a+t*(2*a-5*b+4*d-e+t*(3*(b-d)+e-a)));r=lambda m:w(*[h[j+m,i+n] for n in(-1,0,1,2)],f)
    return w(r(-1),r(0),r(1),r(2),k)
def strans(a,m):
    """O grilă de cote scrisă mai scurt: fiecare punct ca diferență față de vecini, întâi octeții mici, apoi cei mari (de două ori mai puțin de descărcat)."""
    v=np.round(a*m).astype('<i4');d=np.diff(np.diff(v,axis=0,prepend=0),axis=1,prepend=0);u=(d&0xffff).astype('<u2');return b64(np.r_[(u&255).astype('u1').ravel(),(u>>8).astype('u1').ravel()])
b64=lambda a:base64.b64encode(a.tobytes()).decode();b16=lambda a,m:b64(np.round(a*m).astype('<i2'))
def scrie(nume,s0,X,Z,y,rau,near,coroane,cx,poza,golul=None,jnepeni=None,piatra=None,taie=None,lung=False,far=(6000,201),vopsit=None,pozaF=768,case=None):
    """near = (x0, z0, nx, nz), relieful fin; coroane = (x0, z0, nx, nz), pe celule de 10 m; cx = mijlocul munților de departe; poza = mărimea pozei apropiate; golul = altitudinea de la care harta coroanelor nu mai are arbori, ci stânci luate drept arbori; jnepeni(x, z) = unde sunt tufe, iar piatra(x, z) = câtă stâncă albă e la zi (0–1), amândouă citite din satelit; taie(x, z, y) = relieful fin, corectat unde se știe că e mai abrupt; lung = traseu de peste 6 km de la un capăt la altul (32 de biți, relieful fin din 20 în 20 m); far = (jumătatea laturii, câte puncte) la munții de departe; vopsit(x, z) = unde poza apropiată se face cenușie, ca grohotișul, fiindcă din satelit nu se vede (0–1); pozaF = câți pixeli are poza munților de departe; case = casele din OpenStreetMap: [x, z, lungime, lățime, rotire în grade, etaje, felul]."""
    NP=20 if lung else 15;b32=lambda a,m:b64(np.round(a*m).astype('<i4'));loc=b32 if lung else b16;R,nf=far;NX0,NZ0,nx,nz=near;CX0,CZ0,cn,cm=coroane
    cu_fin=H is not HG;near=HG(*np.meshgrid(NX0+np.arange(nx)*NP,NZ0+np.arange(nz)*NP))-E0 if cu_fin else grid((NX0+np.arange(nx)*NP,NZ0+np.arange(nz)*NP))
    if taie:near=taie(*np.meshgrid(NX0+np.arange(nx)*NP,NZ0+np.arange(nz)*NP),near)
    g=np.linspace(-R,R,nf);far=grid((g+cx,g))
    # arborii: coroanele mai înalte de 3 m din harta de 1 m; lângă potecă unul câte unul, mai departe doar cât de înaltă și deasă e pădurea
    xx,zz=np.meshgrid(CX0+1+2.*np.arange(cn*5),CZ0+1+2.*np.arange(cm*5));c=C(xx,zz)
    for h in case or []: # acoperișurile nu sunt arbori
        i=(np.abs(xx[0]-h[0])<h[2]/2+h[3]/2+3).nonzero()[0];j=(np.abs(zz[:,0]-h[1])<h[2]/2+h[3]/2+3).nonzero()[0]
        if len(i) and len(j):
            q=np.ix_(j,i);r_=math.radians(h[4]);dx,dz=xx[q]-h[0],zz[q]-h[1];c[q]=np.where((np.abs(dx*math.cos(r_)-dz*math.sin(r_))<h[2]/2+2)&(np.abs(dx*math.sin(r_)+dz*math.cos(r_))<h[3]/2+2),0,c[q])
    if golul:c=np.where(H(xx,zz,1)>golul,0,c)
    tufe=jnepeni(xx,zz) if jnepeni else np.zeros(c.shape,bool)
    bl=c.reshape(cm,5,cn,5).transpose(0,2,1,3).reshape(cm,cn,25);inalt=np.percentile(bl,85,axis=2);des=(bl>=3).mean(2);cor=np.where(des>.12,np.round(inalt.clip(0,30)/2)*16+np.round(des*15),0).astype('u1')
    td=tufe.reshape(cm,5,cn,5).mean((1,3));cor=np.where((td>.12)&(cor==0),16+np.round(td*15),cor).astype('u1')
    kt=cKDTree(np.c_[X,Z]);pk=(c>=3)&(c==maximum_filter(c,3));rr,kk=np.nonzero(pk);dd,_=kt.query(np.c_[xx[0,kk],zz[rr,0]]);o=np.nonzero(dd<34)[0];rng=np.random.default_rng(3);o=o[np.argsort(-c[rr[o],kk[o]]+rng.random(len(o))*.5)];pus=[]
    occ=np.zeros(c.shape,bool)
    for q in o:
        a,b=rr[q],kk[q]
        if occ[a,b]:continue
        pus.append((xx[0,b]+rng.uniform(-1,1),zz[a,0]+rng.uniform(-1,1),c[a,b]));occ[max(0,a-1):a+2,max(0,b-1):b+2]=1
    rr,kk=np.nonzero(tufe);o=rng.permutation(len(rr)) if len(rr) else [];o=[q for q in o if kt.query((xx[0,kk[q]],zz[rr[q],0]))[0]<34];occ=np.zeros(c.shape,bool)
    for q in o: # tufele de lângă potecă, la vreo 3 m una de alta
        a,b=rr[q],kk[q]
        if occ[a,b]:continue
        pus.append((xx[0,b]+rng.uniform(-1,1),zz[a,0]+rng.uniform(-1,1),2.));occ[max(0,a-1):a+2,max(0,b-1):b+2]=1
    pus=np.array(pus);print('copaci lângă potecă',len(pus),'celule cu pădure',(cor>0).sum())
    sf=sat(cx-R,-R,2*R,2*R,pozaF,pozaF);sn=sat(NX0,NZ0,(nx-1)*NP,(nz-1)*NP,*poza)
    if vopsit:X_,Z_=np.meshgrid(NX0+(np.arange(poza[0])+.5)/poza[0]*(nx-1)*NP,NZ0+(np.arange(poza[1])+.5)/poza[1]*(nz-1)*NP);k=vopsit(X_,Z_)[...,None];sn=(sn*(1-k)+np.array([132,130,118])*k*(.9+.2*rng.random(k.shape))).clip(0,255).astype('u1')
    out=dict(origine=[LON0,LAT0],e0=E0,s0=s0,poteca=loc(np.c_[X,Z,(y-E0)],10),rau=loc(np.c_[rau[0],rau[1],rau[2]-E0],10) if rau else '',near=dict(x0=NX0,z0=NZ0,pas=NP,nx=nx,nz=nz,d=b16(near,10)),far=dict(half=R,n=nf,cx=cx,d=b16(far,4)),
      copaci=loc(pus,10),coroane=dict(x0=CX0,z0=CZ0,pas=10,nx=cn,nz=cm,d=b64(cor)),satF=jpg(sf),satN=jpg(sn,85))
    if piatra:X_,Z_=np.meshgrid(CX0+5+10.*np.arange(cn),CZ0+5+10.*np.arange(cm));out['piatra']=b64(np.round(piatra(X_,Z_).clip(0,1)*255).astype('u1'))
    if lung:out['lung']=True
    if case:out['case']=[[round(v,1) for v in h] for h in case]
    if cu_fin: # fâșia fină de lângă potecă, la 5 m pe punct: cât lipsește din relieful de 15 m, pe pătrate de 100 m
        fx,fz=np.arange(0,(nx-1)*NP,5.),np.arange(0,(nz-1)*NP,5.);kt=cKDTree(np.c_[X,Z][::3]);FX,FZ=np.meshgrid(NX0+fx,NZ0+fz);dd,_=kt.query(np.c_[FX.ravel(),FZ.ravel()],distance_upper_bound=115);dd=dd.reshape(FX.shape);B=20;mz,mx=-(-len(fz)//B),-(-len(fx)//B)
        v=np.zeros((mz*B,mx*B));i=dd<110;hf=H(FX[i],FZ[i],1)-E0;hn=retea(np.round(near*10)/10,(FX[i]-NX0)/NP,(FZ[i]-NZ0)/NP);v[:len(fz),:len(fx)][i]=(hf-hn)*(1-np.clip((dd[i]-80)/30,0,1))
        bl=v.reshape(mz,B,mx,B).transpose(0,2,1,3);are=np.abs(bl).max((2,3))>.05;out['fin']=dict(x0=NX0,z0=NZ0,pas=5,nx=mx*B,nz=mz*B,bloc=B,harta=b64(are.astype('u1')),d=strans(bl[are].reshape(-1,B),10));out['near']['d']=strans(near,10);out['far']['d']=strans(far,4);out['strans']=True
    json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),nume+'.json'),'w'));print({k:len(v if isinstance(v,str) else str(v))//1000 for k,v in out.items()})
