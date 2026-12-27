"""UTMB, secțiunea 17: Rifugio Bertone – Rifugio Bonatti. Ce e la fel la toate e în utmb.py.
Linia comună e cea din film de la un capăt la altul (altitudinile scrise pe imagine se potrivesc la 3 m), afară de ultimii 40 m: la Bonatti ea trece prin mijlocul refugiului.
Capătul rămâne pe loc, ca să se lege cu secțiunea 18; casa e pusă din rețetă la stânga potecii, ca în film.
Curg trei ape, scrise una după alta (`rauRupt` în rețetă le desparte): pârâiașul de la treptele de lemn, Torrente d'Arminaz, cu puntea de metal, și izvorul din pădurea de după Alpe Sécheron (în film, nu pe hartă)."""
import math
import utmb
_mij=utmb.mijlocul('17');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
import comun as c
np=c.np
PUNTEA=(5333,5347);VADURI=[(4452,4468),(6706,6726)] # [de la, până la]: aici apa taie poteca
def cota(s,y):
    a,b=PUNTEA;i=(s>a)&(s<b);k=np.interp([a,b],s,y);return np.where(i,np.interp(s,[a,b],k),y)
def apa(P,jos,cauta,X,Z):
    """O apă din 6 în 6 m, trasă în firul văii: fiecare punct alunecă de-a curmezișul, cel mult `cauta` metri, până la locul cel mai de jos."""
    P=np.array(P,float);d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x+=o*tz/n;z-=o*tx/n
    # pe lângă potecă apa nu intră în ea, afară de punte și de vaduri
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;pod=np.any([(s>a-4)&(s<b+4) for a,b in [PUNTEA]+VADURI],0);w=c.gaussian_filter1d(np.where((q<7)&~pod,7-q,0),1.2)*1.3
    for j in np.nonzero((w>.1)&~pod)[0]:tx_,tz_=X[i[j]+1]-X[i[j]-1],Z[i[j]+1]-Z[i[j]-1];m=math.hypot(tx_,tz_);g=1 if (x[j]-X[i[j]])*tz_-(z[j]-Z[i[j]])*tx_>0 else -1;x[j]+=g*w[j]*tz_/m;z[j]-=g*w[j]*tx_/m
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
def de_pe_harta(la,X,Z,raza):
    """Apa din OpenStreetMap care trece cel mai aproape de metrul `la`, cât e la mai puțin de `raza` de el."""
    p=np.array([X[(la+40)//2],Z[(la+40)//2]]);best=None
    for fel,nume,sec,tunel,pp in utmb.citeste('osm-2')['w']:
        w=np.array([((6.6+u/utmb.KX0-_mij[0])*c.KX,-(45.68+v/utmb.KY0-_mij[1])*c.KY) for u,v in zip(pp[::2],pp[1::2])])
        if len(w)<2 or c.dist(w)[-1]<200:continue
        t=np.arange(0,c.dist(w)[-1],3.);w=np.c_[np.interp(t,c.dist(w),w[:,0]),np.interp(t,c.dist(w),w[:,1])];d=np.hypot(*(w-p).T)
        if best is None or d.min()<best[0]:best=(d.min(),w[d<raza])
    return best[1]
_scrie=c.scrie
# Câtă piatră e la zi: poza din august ia drept stâncă și iarba uscată. Lângă potecă o potrivesc după film: [metrul, cât rămâne lângă potecă, cât mai departe de 80 m]
PIATRA=[(-40,.35,.3),(60,.2,.2),(140,.1,.1),(160,0,.05),(1100,0,.1),(3340,0,.2),(3365,.7,.4),(3390,.6,.4),(3400,0,.2),(4440,.1,.2),(5270,.3,.3),(5310,.5,.5),(5345,.5,.4),(5375,.05,.2),(6030,0,.2),(6060,.25,.2),(6100,.25,.2),(6130,0,.2),(6900,.08,.2),(7160,.15,.2),(7300,.25,.2),(7470,.1,.2)]
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];pi=k['piatra'];kt=c.cKDTree(np.c_[X,Z]);t=np.array(PIATRA)
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);s=i*2.-40;w=np.clip((d-35)/45,0,1);return pi(x,z)*(np.interp(s,t[:,0],t[:,1])*(1-w)+np.interp(s,t[:,0],t[:,2])*w).reshape(x.shape)
    k['piatra']=piatra;j=(6716+40)//2;tx,tz=X[j+1]-X[j-1],Z[j+1]-Z[j-1];m=math.hypot(tx,tz);izvor=[(X[j]-d*tz/m,Z[j]+d*tx/m) for d in range(42,-61,-6)] # de sus (dreapta) în jos
    r=[apa(de_pe_harta(4460,X,Z,150),.25,4,X,Z),apa(de_pe_harta(5340,X,Z,330),1.1,6,X,Z),apa(izvor,.2,3,X,Z)];k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[len(q[0]) for q in r])
    _scrie(nume,**k)
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("17",neted=6,cota=cota)
