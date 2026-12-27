"""TDS, secțiunea 11: Fort de la Platte – Passeur de Pralognan. Ce e la fel la toate e în utmb.py."""
import utmb
ORIGINE=utmb.mijlocul('tds-11');SATELIT=utmb.SATELIT
import comun as c
np=c.np;_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu iarba uscată; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    pi=k['piatra'];k['piatra']=lambda x,z:np.clip(pi(x,z)-.3,0,1)
    c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-11",neted=5)
