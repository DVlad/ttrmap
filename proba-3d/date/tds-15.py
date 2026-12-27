"""TDS, secțiunea 15: La Gittaz – Col de la Gittaz. Ce e la fel la toate e în utmb.py.
Linia comună se potrivește cu poza aeriană IGN (drumul de pământ din vale, serpentinele, poteca de sub creastă) și, la ±9 m, cu altitudinile citite din film din 2 în 2 minute.
Poza din satelit e din august, cu iarba uscată; filmul e din iulie: ce e cafeniu se înverzește, piatra rămâne."""
import utmb
ORIGINE=utmb.mijlocul('tds-15');SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
import comun as c
np=c.np;_scrie,_sat=c.scrie,c.sat
def verde(*a):
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    q=np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1);return q.clip(0,255).astype('u1')
def scrie(nume,**k):
    c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
_H=c.H;_brut=[]
def H(*a): # primul relief citit de `sectiune` e cel de sub linie
    h=_H(*a);_brut.append(h) if not _brut else None;return h
c.H=H
def cota(s,y): # poteca chiar coboară în cele două fire de apă, nu trece pe deasupra lor
    h=c.gaussian_filter1d(_brut[0],1.5)
    for m,l in((3348,26),(3558,26)):k=np.clip((l-np.abs(s-m))/10,0,1);y=y*(1-k)+h*k
    return y
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-15",neted=6,cota=cota,rau=("",3560))
