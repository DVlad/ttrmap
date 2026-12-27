"""UTMB, secțiunea 27: Trient – Catogne. Ce e la fel la toate e în utmb.py.
Linia comună greșea în trei locuri, văzute în film; aici se înlocuiesc doar bucățile acelea (punctele sunt în metrii scenei, după poza swisstopo și relieful de 0,8 m):
- SAT: harta cobora de la Trient pe ulița de jos, cu un ocol pe la hotel. În film se trece pe strada de sus, pe lângă biserica roz, și se coboară pe o potecă prin fânaț la drumul de lângă râu. (Filmul mai face, între secundele 7430 și 7500, un dus-întors pe asfalt până la o parcare: nu e pus.)
- DIG: de la pod la Le Peuty harta mergea prin mijlocul fânețelor. În film se merge pe drumul de pietriș de pe malul râului, cu apa în stânga.
- CAPAT: secțiunea se termină în curtea stânelor de la Catogne, unde filmul nu intră (trece la vreo 40 m de ele); dincolo de capăt linia merge drept, printre case, nu înapoi pe unde a venit.
Altimetrul din film se potrivește cu relieful până la vreo 1950 m; pe balcon și sus arată cu 4–6 m mai mult."""
import math
import utmb
_mij=utmb.mijlocul('27');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
utmb.mijlocul=lambda nr:_mij
SAT=[(959.5,-877.5),(951,-881),(942,-885),(934,-888),(930.5,-891.5),(930,-896),(929,-902),(925,-907),(917,-912.5),(911.5,-916.5),(909,-921),(906.5,-926.5),(900,-931),(890,-933),(876,-932),(866,-928),(860,-919)]
DIG=[(859,-466),(862,-459),(867,-445),(873.5,-422),(878,-400),(881,-375),(883,-340),(885.5,-300),(888.5,-265),(891.5,-225),(894,-190),(896,-150),(898.5,-125),(901.5,-75),(904.5,-25),(906.5,0),(910,40),(912.5,75),(915,110),(916.5,150),(917,180),(914,187),(905,190.5),(890,191),(877,192.5),(868,197),(864.5,206),(864.7,218)]
CAPAT=[(-1003,968),(-1030,966),(-1075,962)]
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    q=veche(nr,*a,**k);K=111320*math.cos(math.radians(_mij[1]));L=5855
    for de,la,p in((1,478,SAT),(958,1762,DIG)):q=[v for v in q if v[1]<de]+[([_mij[0]+x/K,_mij[1]-z/111320],de+(la-de)*(i+.5)/len(p)) for i,(x,z) in enumerate(p)]+[v for v in q if v[1]>la]
    return [v for v in q if v[1]<=L+1]+[([_mij[0]+x/K,_mij[1]-z/111320],L+10*(i+1)) for i,(x,z) in enumerate(CAPAT)]
utmb.bucata_liniei=bucata_liniei
POD=(601,621) # între capete drumul merge drept, nu coboară în albie
import comun as c
np=c.np;_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne (ca la secțiunea 25)."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def apa(x,z,X,Z,cauta=7):
    """Râul tras în firul văii: fiecare punct alunecă de-a curmezișul, cel mult `cauta` metri, până la locul cel mai de jos; în afară de pod, stă la cel puțin 7 m de mijlocul drumului."""
    tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.);h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1);h=np.stack([c.gaussian_filter1d(q,1.2) for q in h])+.02*np.abs(k)
    o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x=x+o*tz/n;z=z-o*tx/n;q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;pod=(s>POD[0]-4)&(s<POD[1]+4);w=c.gaussian_filter1d(np.where((q<7)&~pod,7-q,0),1.)
    for j in np.nonzero((w>.1)&~pod)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=w[j]*u/m;z[j]+=w[j]*v/m
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-.5
def scrie(nume,**k):r=k['rau'];k['rau']=apa(r[0],r[1],k['X'],k['Z']);c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
def cota(s,y):
    a,b=POD;i=(s>a)&(s<b);y=np.where(i,np.interp(s,[a,b],np.interp([a,b],s,y)+.2),y)
    return y
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("27",neted=5,cota=cota,golul=2150,rau=("Trient",600))
