"""TDS, secțiunea 13: Cormet de Roselend – Col de la Sauce. Ce e la fel la toate e în utmb.py.
Linia comună tăia de-a dreptul peste pajiște de la șosea până la metrul 435 (în hartă lipsea legătura): START e drumul din film, pus pe poza aeriană IGN.
Punctul de la s = 0 și capătul sunt cele comune."""
import math
import utmb
_mij=utmb.mijlocul('tds-13');ORIGINE=_mij;SATELIT=utmb.SATELIT
def _px(x,y):return [6.6895+x/1211*.0065,45.6965-y/1655*.0062] # din pixelii pozei IGN
# după film: din capătul comun se trece șoseaua, se urcă pe malul de deasupra mașinilor parcate, pe o potecă slabă, de-a lungul ei, și se coboară în drum abia dincolo de parcare
START=[_px(*p) for p in [(264,1400),(230,1366),(202,1342),(188,1318),(202,1290),(234,1256),(268,1224),(305,1188),(345,1155),(376,1112),(388,1065),(400,1022),(420,975)]]+[[6.691744,45.693128],[6.691781,45.693353],[6.691915,45.693597],[6.692184,45.693765],[6.692506,45.69399],[6.692828,45.69429],[6.692989,45.69444],[6.693375,45.694664],[6.6936,45.69479]]
_veche=utmb.bucata_liniei;_a=utmb.SECTIUNI['tds-13'][1]
def _noua():
    v=_veche('tds-13');q=[(tuple(p),x) for p,x in v if x<0];(p,x),(p1,x1)=q[-1],v[len(q)];q.append((tuple(u-(w-u)*x/(x1-x) for u,w in zip(p,p1)),0.));d=0.;p0=q[-1][0]
    for p in START+[list(p) for p,x in v if x>462]:d+=math.hypot((p[0]-p0[0])*utmb.KX0,(p[1]-p0[1])*utmb.KY0);p0=p;q.append((tuple(p),d))
    return q,d-v[-1][1]
_linia,_plus=_noua();_l=list(utmb.SECTIUNI['tds-13']);_l[2]+=_plus;utmb.SECTIUNI['tds-13']=tuple(_l);print('linia e mai lungă cu',round(_plus,1))
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pajiștile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.2*k)+2*k,g*(1+.22*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    """Parcarea, șoseaua și drumul de pietriș sunt albe în poză: acolo nu e stâncă la zi."""
    veche=k['piatra'];drum=c.cKDTree(np.c_[k['X'],k['Z']][:560])
    k['piatra']=lambda x,z:veche(x,z)*np.clip((drum.query(np.stack([x,z],-1))[0]-22)/14,0,1)*np.clip((np.hypot(x+215,z-1040)-150)/40,0,1)
    c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
def cota(s,y):return y-1*np.exp(-((s-1685)/4.5)**2) # trecerea pârâului Dou: poteca coboară în albie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-13",neted=6,cota=cota,rau=("Ruisseau du Dou",1686))
