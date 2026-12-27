"""UTMB, secțiunea 25: Plan de l'Au – La Giète. Ce e la fel la toate e în utmb.py.
Linia comună e cea din film (cele opt cotituri de la 3098 la 3488, pâraiele, stâna Bovine și șaua cad unde le arată filmul), afară de ultimii 110 m: filmul trece pe lângă La Giète și coboară mai departe de la metrul 6418,
iar linia se întoarce până la casele de la La Giète. Capătul a rămas pe loc, ca să se lege cu secțiunea 26.
Altimetrul din film urcă încet față de relief: +0 m la Plan de l'Au, +3 la cotituri, +9 la Bovine, +12 în șa.
Curg trei ape, scrise una după alta (`rauRupt` în rețetă le desparte): cele două pâraie de sub Bovine și izvorul din pășune."""
import math
import utmb
_mij=utmb.mijlocul('25');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
import comun as c
np=c.np
# [metrul lângă care trece apa din OpenStreetMap, cât de sus și de jos de potecă o desenăm, cât e sub teren]
APE=[(2040,190,.3),(2386,230,.5),(4966,170,.2)]
def de_pe_harta(la,X,Z,raza):
    p=np.array([X[(la+40)//2],Z[(la+40)//2]]);best=None
    for fel,nume,sec,tunel,pp in utmb.citeste('osm-3')['w']:
        w=np.array([((6.6+u/utmb.KX0-_mij[0])*c.KX,-(45.68+v/utmb.KY0-_mij[1])*c.KY) for u,v in zip(pp[::2],pp[1::2])])
        if len(w)<2 or c.dist(w)[-1]<200:continue
        t=np.arange(0,c.dist(w)[-1],3.);w=np.c_[np.interp(t,c.dist(w),w[:,0]),np.interp(t,c.dist(w),w[:,1])];d=np.hypot(*(w-p).T)
        if best is None or d.min()<best[0]:best=(d.min(),w[d<raza])
    return best[1]
def apa(P,jos,X,Z,cauta=6):
    """O apă din 6 în 6 m, trasă în firul văii: fiecare punct alunecă de-a curmezișul, cel mult `cauta` metri, până la locul cel mai de jos."""
    d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x=x+o*tz/n;z=z-o*tx/n
    if c.H(x[:1],z[:1])<c.H(x[-1:],z[-1:]):x,z=x[::-1],z[::-1]
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);j=q.argmin();print('  apa trece la metrul',int(i[j]*2-40),'la',round(q[j],1),'m, locul',x[j].round(),z[j].round())
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.2))-jos
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
# grajdul lung de la Plan de l'Au, la fel ca la capătul secțiunii 24 (pe hartă e scurt și pus în drum)
GRAJD=((7.0794068-_mij[0])*c.KX,-(46.0500643-_mij[1])*c.KY,34,10,150,1,5)
# câtă stâncă la zi rămâne lângă potecă din ce arată poza: [metrul, cât]
PIATRA=[(-40,0),(2010,0),(2030,.5),(2050,.5),(2070,.1),(2250,.15),(2340,.3),(2400,.4),(2420,0),(4950,0),(4962,.3),(4972,.3),(4985,0),(6560,0)]
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];r=[apa(de_pe_harta(la,X,Z,raza),jos,X,Z) for la,raza,jos in APE];k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3))
    pi=k['piatra'];kt=c.cKDTree(np.c_[X,Z]);t=np.array(PIATRA)
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);w=np.clip((d-40)/60,0,1);return pi(x,z)*(np.interp(i*2.-40,t[:,0],t[:,1])*(1-w)+.6*w).reshape(x.shape)
    k['case'][0]=GRAJD
    # pe potecă și la un pas de ea nu crește nimic: harta coroanelor e mutată pe alocuri cu 2–3 m
    C=c.C;c.C=lambda x,z:np.where(kt.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))<3,0,C(x,z))
    k['piatra']=piatra;c.sat=verde;_scrie(nume,**k);c.sat,c.C=_sat,C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("25",neted=6,golul=2250,far=(12000,361),pozaF=960)
