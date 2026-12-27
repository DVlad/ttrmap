"""UTMB, secțiunea 21: La Peule – La Fouly. Ce e la fel la toate e în utmb.py, în afară de linie:
- MAL: linia din linie-2.json trecea puntea peste Dranse, prin satul Ferret, și se întorcea pe malul celălalt; în film (14710–15000) poteca lasă puntea în dreapta, coboară pe malul stâng,
  trece torentul Merdenson pe o punte lungă de lemn, merge pe coastă și coboară cu o întoarcere strânsă pe drumul de pietriș. Trasă din poza swisstopo (2020) și din relief, potrivită cu altitudinile de pe film (cu vreo 4 m mai mari).
- La căsuța Pramplo (2410) linia trecea prin zid; e trasă cu 2–3 m mai la vale, ca în poză.
- Capătul a rămas pe loc, pe ulița Petite Combe; în film se merge pe strada mare, paralelă, cu 30 m mai spre vest.
Curg două ape, scrise una după alta (`rauRupt` în rețetă le desparte): Dranse de Ferret și torentul Merdenson."""
import math
import utmb
ORIGINE=utmb.mijlocul('21');SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
MAL=[(-45,30),(-51,18),(-57,2),(-62,-15),(-65,-32),(-73,-49),(-95,-61),(-114,-75),(-128,-92),(-140,-112),(-152,-133),(-167,-149),(-188,-172),(-195,-184),(-211,-195),(-222,-207),(-238,-218),(-250,-226),(-263,-232),(-284,-237),
(-292,-250),(-297,-270),(-298,-291),(-292,-311),(-290,-345),(-297,-372),(-311,-391),(-326,-411),(-338,-427),(-343,-433),(-341,-434),(-330,-428),(-307,-420),(-280,-409),(-262,-401),(-253,-398),(-247,-399),(-238,-406),(-231,-415),(-227,-425),(-229,-438),(-236,-452)]
utmb.mijlocul=lambda nr:ORIGINE
_linia=utmb.linia;A,B=utmb.SECTIUNI['21'][1:3];_KX=111320.*math.cos(math.radians(ORIGINE[1]))
_xz=lambda p:((p[0]-ORIGINE[0])*_KX,-(p[1]-ORIGINE[1])*111320.)
def linia(parte):
    L,d=_linia(parte);geo=lambda x,z:(ORIGINE[0]+x/_KX,ORIGINE[1]-z/111320.)
    N=[p for p,m in zip(L,d) if m-A<2400]+[geo(-574.2,524.6),geo(-580.8,517),geo(-586,520.6)]+[p for p,m in zip(L,d) if 2430<m-A<3481]+[geo(*q) for q in MAL]+[p for p,m in zip(L,d) if m-A>4297];e=[0.]
    for p,q in zip(N,N[1:]):e.append(e[-1]+math.hypot((q[0]-p[0])*utmb.KX0,(q[1]-p[1])*utmb.KY0))
    linia.capat=e[-1]-(d[-1]-B);return N,e
linia(2);utmb.linia=linia;utmb.SECTIUNI['21']=(2,A,linia.capat,'La Peule','La Fouly')
import comun as c
np=c.np
PODURI=[] # [de la, până la], din capetele podurilor de pe poză; între ele drumul merge drept, nu coboară în albie
def cota(s,y):
    X,Z=cota.xz;m=lambda x,z:s[np.hypot(X-x,Z-z).argmin()]
    PODURI[:]=[(m(-262,-231.5),m(-285,-237.5)),(m(-615,-1101),m(-603,-1115))]
    print('poduri',PODURI)
    for a,b in PODURI:i=(s>a)&(s<b);y=np.where(i,np.interp(s,[a,b],np.interp([a,b],s,y)+.35),y)
    return y
def apa(P,jos,cauta,X,Z,liber):
    """O apă din 6 în 6 m, trasă în firul văii (ca la secțiunea 19); `liber` = metrii unde are voie să taie poteca."""
    d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x+=o*tz/n;z-=o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;pod=(s>liber[0]-4)&(s<liber[1]+4);w=c.gaussian_filter1d(np.where((q<9)&~pod,9-q,0),1.2)*1.3
    for j in np.nonzero((w>.1)&~pod)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=w[j]*u/m;z[j]+=w[j]*v/m
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
_ape=[np.array([_xz((6.6+u/utmb.KX0,45.68+v/utmb.KY0)) for u,v in zip(q[4][::2],q[4][1::2])]) for q in utmb.citeste('osm-2')['w'] if q[0]=='stream']
_i=min(_ape,key=lambda q:np.hypot(q[:,0]+45,q[:,1]+20).min());_ape.append(np.vstack([_i,next(q for q in _ape if q is not _i and math.dist(q[0],_i[-1])<3)[1:]])) # Dranse e ruptă în două pe hartă
def din_harta(w,cadru):
    """O apă din hartă, tăiată la cadru, de sus în jos."""
    d=c.dist(w);t=np.arange(0,d[-1],5.);p=np.c_[np.interp(t,d,w[:,0]),np.interp(t,d,w[:,1])];x0,z0,x1,z1=cadru;p=p[(p[:,0]>x0)&(p[:,0]<x1)&(p[:,1]>z0)&(p[:,1]<z1)]
    h=c.H(p[[0,-1],0],p[[0,-1],1],1);return p if h[0]>h[1] else p[::-1]
_scrie,_sat,_C=c.scrie,c.sat,c.C
def verde(*a): # iarba uscată din poza din august se înverzește, ca la secțiunea 20
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    q=np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1);return q.clip(0,255).astype('u1')
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];r=[apa(din_harta(_ape[-1],(-700,-2150,420,560)),.8,7,X,Z,PODURI[1]),apa(din_harta(min(_ape,key=lambda q:np.hypot(q[:,0]+250,q[:,1]+290).min()),(-520,-411,-160,330)),.7,5,X,Z,PODURI[0])]
    k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[(len(q[0]),q[0][[0,-1]].round(),q[1][[0,-1]].round(),q[2][[0,-1]].round()) for q in r])
    # pietrișul din albii: ce e deschis la culoare în poză, lângă cele două ape (`prundis` în rețetă îl face pietriș, nu stâncă)
    x0,z0=X.min()-450,Z.min()-450;n,m=int((X.max()+450-x0)/8),int((Z.max()+450-z0)/8);pz=_sat(x0,z0,n*8,m*8,n,m).astype(float);ap=c.cKDTree(np.c_[k['rau'][0],k['rau'][1]]);pi=k['piatra']
    def piatra(x,z):
        x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));f=lambda j:c.map_coordinates(pz[...,j],[(z-z0)/8-.5,(x-x0)/8-.5],order=1,mode='nearest');R,G=f(0),f(1)
        return np.maximum(pi(x,z)*np.clip((np.hypot(x-640,z-1860)-55)/30,.2,1),np.clip((R-G+22)/20,0,1)*np.clip((R-85)/45,0,1)*np.clip((55-ap.query(np.c_[x.ravel(),z.ravel()])[0].reshape(x.shape))/15,0,1)*(c.H(x,z,1)<1752))
    k['piatra']=piatra # la cotul de la La Peule e pământ bătut de vite, nu grohotiș
    # de o parte și de alta a potecii, sus, ce e mai scund de 6,5 m sunt arini, pe care îi pune rețeta (`tufe`), nu molizi
    kt=c.cKDTree(np.c_[X,Z][:len(X)*48//100:4])
    def coroane(x,z):h=_C(x,z);return np.where((h<6.5)&(kt.query(np.c_[x.ravel(),z.ravel()],distance_upper_bound=36)[0].reshape(x.shape)<36)|((x<-470)&(z>390)&(z<640)),0,h) # pe pajiștea de la Pramplo harta coroanelor are copaci care nu sunt
    c.sat,c.C=verde,coroane;_scrie(nume,**k);c.sat,c.C=_sat,_C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':
    q=[_xz(p) for p,_ in utmb.bucata_liniei('21')];P=np.array(q);d0=np.array([m for _,m in utmb.bucata_liniei('21')]);s_=np.arange(-40,linia.capat-A+40,2.);cota.xz=(np.interp(s_,d0,P[:,0]),np.interp(s_,d0,P[:,1]))
    def cota_(s,y):
        n=len(s);cota.xz=tuple(np.interp(s,np.linspace(s[0],s[-1],len(s_)),v) for v in cota.xz);return cota(s,y)
    utmb.sectiune("21",neted=7,cota=cota_)
