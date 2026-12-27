"""UTMB, secțiunea 08: La Balme – Croix du Bonhomme. Ce e la fel la toate e în utmb.py.
Linia comună e bună peste tot, afară de începutul urcușului (metrii 55–400): acolo filmul merge pe muchia morenei, cu valea lui Bon Nant drept în stânga, iar linia o lua prin vâlceaua din dreapta muchiei.
MUCHIA e trasă după relieful fin (la vreo 6 m de creasta morenei, spre vale) și după film. Capetele secțiunii au rămas pe loc."""
import math
import utmb
_mij=utmb.mijlocul('08');ORIGINE=_mij;SATELIT=utmb.SATELIT;_KX=111320.*math.cos(math.radians(_mij[1]))
# [x, z] în metrii scenei
MUCHIA=[(-166,-1896),(-178,-1886),(-191,-1876),(-205,-1870),(-217,-1864),(-229,-1858),(-241,-1851),(-261,-1837),(-281,-1818),(-301,-1798),(-318,-1777),(-334,-1755),(-348,-1742),(-360,-1729),(-373,-1717),(-380,-1703)]
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    q=veche(nr,*a,**k);n=len(MUCHIA)
    return [v for v in q if v[1]<=55]+[([_mij[0]+x/_KX,_mij[1]-z/111320.],55+345*(i+.5)/n) for i,(x,z) in enumerate(MUCHIA)]+[v for v in q if v[1]>=400]
utmb.bucata_liniei=bucata_liniei;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np;_scrie=c.scrie
# Câtă piatră e la zi: poza din august e uscată și ia drept grohotiș și iarba veștejită. Lângă potecă o potrivesc după film: [metrul, cât rămâne la stânga mersului, cât la dreapta]
PIATRA=[(0,0,0),(2560,.05,.05),(2700,.35,.35),(2745,1,1),(2850,1,.8),(2880,.35,.15),(3040,.5,.15),(3080,.9,.3),(3200,.45,.1),(3300,.05,.05),(3440,.35,.1),(3480,.8,.2),(3590,.5,.15),(3610,.1,.1),(3660,.1,.1),(3700,.6,.3),(3760,.35,.15),(3860,.3,.3),(3885,1,.9),(4080,.85,.6),(4120,.45,.4),(4200,.75,.5),(4400,.5,.45),(4470,.85,.75),(4560,.6,.4),(4600,.9,.4),(4640,.5,.35),(4700,.8,.6),(4860,.45,.35),(5000,.6,.45),(5080,.6,.5),(5110,.2,.15),(5170,.6,.5),(5225,.9,1),(5270,.35,.3),(5330,.2,.15),(5520,.3,.1),(5700,.1,.05)]
def scrie(nume,**k):
    X,Z,pi=k['X'],k['Z'],k.get('piatra');s=np.arange(len(X))*2.-k['s0'];kt=c.cKDTree(np.c_[X,Z]);t=np.array(PIATRA);tx,tz=np.gradient(X),np.gradient(Z)
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);st=((x.ravel()-X[i])*tz[i]-(z.ravel()-Z[i])*tx[i])>0;m=np.where(st,np.interp(s[i],t[:,0],t[:,1]),np.interp(s[i],t[:,0],t[:,2]))
        w=np.clip((d-35)/45,0,1);return pi(x,z)*(m*(1-w)+.75*w).reshape(x.shape)
    k['piatra']=piatra
    if k.get('rau'): # mai sus de grohotiș apa vine pe vâlceaua din stânga, nu peste potecă, cum o are harta
        rx,rz,ry=k['rau'];i=~((rx<-95)&(rz>60));k['rau']=(rx[i],rz[i],ry[i])
    _scrie(nume,**k)
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("08",neted=6,rau=("Le Bon Nant",2818))
