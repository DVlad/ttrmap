"""UTMB, secțiunea 14: Arête du Mont Favre – Maison Vieille. Ce e la fel la toate e în utmb.py.
Linia comună e bună peste tot, afară de Maison Vieille: ea ocolea casa pe la sud-est, iar în film casa rămâne la dreapta mersului, cu curtea de pietriș în stânga. CASA e ocolul din film, tras după curtea albă din poza din satelit. Capetele secțiunii au rămas pe loc."""
import math
import utmb
_mij=utmb.mijlocul('14');ORIGINE=_mij;SATELIT=utmb.SATELIT;_KX=111320.*math.cos(math.radians(_mij[1]))
# [x, z] în metrii scenei
CASA=[(1505,-1084),(1509,-1096),(1511,-1110),(1512,-1125),(1515,-1139),(1523,-1150),(1536,-1156),(1552,-1156)]
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    q=veche(nr,*a,**k);n=len(CASA)
    return [v for v in q if v[1]<=4394]+[([_mij[0]+x/_KX,_mij[1]-z/111320.],4394+118*(i+.5)/n) for i,(x,z) in enumerate(CASA)]+[v for v in q if v[1]>=4512]
utmb.bucata_liniei=bucata_liniei;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np;_scrie=c.scrie
# Câtă piatră e la zi: poza din august ia drept stâncă și iarba uscată, și pârtiile. Lângă potecă o potrivesc după film: [metrul, cât rămâne la stânga mersului, cât la dreapta, cât mai departe de 80 m]
PIATRA=[(0,.35,.45,.75),(95,.35,.3,.75),(120,.1,.15,.75),(385,.1,.15,.75),(410,.95,1,.8),(465,.9,.9,.8),(490,.15,.35,.8),(580,.35,.8,.8),(640,.5,.7,.8),(750,.4,.6,.8),(775,.08,.12,.8),(1075,.08,.12,.8),(1100,.35,.35,.8),(1195,.35,.35,.8),(1230,.04,.06,.8),(1440,.04,.08,.8),(1478,1,1,.8),(1484,1,0,.3),(1512,1,0,.3),(1520,1,1,.8),(1575,1,1,.8),(1610,.1,.2,.7),(1780,.08,.25,.6),(1830,0,0,.5),(2300,0,0,.2),(2630,.1,.1,0),(2660,.35,.35,0),(2990,.35,.35,0),(3040,.05,.05,0),(3170,0,0,0),(4700,0,0,0)]
def scrie(nume,**k):
    X,Z,pi=k['X'],k['Z'],k['piatra'];s=np.arange(len(X))*2.-k['s0'];kt=c.cKDTree(np.c_[X,Z]);t=np.array(PIATRA);tx,tz=np.gradient(X),np.gradient(Z)
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);st=((x.ravel()-X[i])*tz[i]-(z.ravel()-Z[i])*tx[i])>0;q=lambda n:np.interp(s[i],t[:,0],t[:,n]);m=np.where(st,q(1),q(2))
        w=np.clip((d-35)/45,0,1);return pi(x,z)*(m*(1-w)+q(3)*w).reshape(x.shape)
    k['piatra']=piatra;_scrie(nume,**k)
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("14",neted=6,golul=2290,far=(12000,361),pozaF=960)
