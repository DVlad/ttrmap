"""TDS, secțiunea 21: Lacul Girotte – Tête de Roselette. Ce e la fel la toate e în utmb.py.
Linia comună, corectată după film și poza aeriană IGN în trei locuri: trece pe la casa păstorului (nu pe lângă ea), nu mai intră în dus-întorsul de la metrul ~5480 și nu mai face bucla mică de la ~6540."""
import math
import utmb
_mij=utmb.mijlocul('tds-21');ORIGINE=_mij;SATELIT=utmb.SATELIT
_bucata=utmb.bucata_liniei
# [de la, până la, punctele dintre ele], în metrii liniei comune
LOCURI=[(697,853,[(6.650592,45.765333),(6.650861,45.765284),(6.651182,45.765281),(6.651504,45.765277),(6.651655,45.765228),(6.651826,45.765153),(6.652014,45.765041),(6.652170,45.764914),(6.652159,45.764854),(6.652068,45.764742),(6.652014,45.764667),(6.651933,45.764581),(6.651826,45.764473),(6.651767,45.764405)]),(5427,5543,[]),(6521,6559,[])]
def bucata_liniei(nr,**k):
    q=_bucata(nr,**k)
    if nr!='tds-21':return q
    r=[];m=0
    for a,b,p in LOCURI:r+=[v for v in q if m<=v[1]<=a or (m==0 and v[1]<=a)]+[(v,None) for v in p];m=b
    r+=[v for v in q if v[1]>=m];o=[];d=r[0][1];u=None
    for p,_ in r:
        if u:d+=math.hypot((p[0]-u[0])*utmb.KX0,(p[1]-u[1])*utmb.KY0)
        o.append((p,d));u=p
    global LUNG;LUNG=o[-1][1]-q[-1][1];a,b=utmb.SECTIUNI[nr][1:3];f=(b-a)/(b-a+LUNG) # `sectiune` măsoară până la capătul liniei comune
    return [(p,x*f if 0<x<b-a+LUNG else x if x<=0 else x-LUNG) for p,x in o]
utmb.bucata_liniei=bucata_liniei
import comun as c
np=c.np
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.2*k)+2*k,g*(1+.22*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    x,z,y=k['rau'];k['rau']=(x,z,y+.85) # vad puțin adânc, ca în film
    c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
# harta coroanelor ia drept arbori stâncile și povârnișul: de la spinare încolo filmul nu are niciun brad lângă potecă, iar pe culme nici bolovani
_P=np.array([((p[0]-_mij[0])*c.KX,-(p[1]-_mij[1])*c.KY) for p,x in utmb.bucata_liniei('tds-21') if x>2260]);_kt=c.cKDTree(_P);_C=c.C
def C(xx,zz):return np.where((_kt.query(np.c_[np.ravel(xx),np.ravel(zz)],distance_upper_bound=60)[0].reshape(np.shape(xx))<26)|((np.asarray(xx)>1300)&(np.asarray(zz)<-560)),0,_C(xx,zz))
c.C=C
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-21",neted=5,rau=("Ruisseau d'Entre-Roches",3322))
