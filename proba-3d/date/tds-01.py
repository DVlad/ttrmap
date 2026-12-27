"""TDS, secțiunea 1: Rifugio Elisabetta – Col des Chavannes. Ce e la fel la toate e în utmb.py.
Linia comună se potrivește cu filmul (toate cotiturile, la ±5 m altitudine), în afară de primii metri:
- PLECARE: linia venea de pe malul refugiului și trecea puntea; în film (10060–10095) drumul urcă pe malul de sud-est al torentului, pe poteca pe care coboară secțiunea utmb-13, și lasă puntea în dreapta. Punctul de la s = 0 a rămas pe loc.
Curg patru ape, scrise una după alta în același câmp (`rauRupt` în rețetă le desparte): pârâul lat de la metrul 172, torentul de sub punte, pârâul cu cascadă de la metrul 782 și Dora, pe malul căreia se merge.
Iarba uscată din poza de august se înverzește, ca în film (iulie)."""
import math
import utmb
ORIGINE=utmb.mijlocul('tds-01');SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
PLECARE=[(-61,424,-868),(-48,413,-861),(-41,405.8,-851.5),(-35,400.5,-848.6),(-26,392,-847.6),(-17,383.8,-846.8),(-9,379.5,-843)] # [metrul, x, z] în metrii scenei
utmb.mijlocul=lambda nr:ORIGINE
_KX=111320.*math.cos(math.radians(ORIGINE[1]));_veche=utmb.bucata_liniei
utmb.bucata_liniei=lambda nr,*a,**k:[([ORIGINE[0]+x/_KX,ORIGINE[1]-z/111320.],float(m)) for m,x,z in PLECARE]+[v for v in _veche(nr,*a,**k) if v[1]>=0]
import comun as c
np=c.np;_scrie,_sat=c.scrie,c.sat
def verde(*a):
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    q=np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1);v=np.clip((q[...,1]-q[...,0]-4)/14,0,1)[...,None];return (q*(1+v*np.array([-.04,.09,-.05]))).clip(0,255).astype('u1')
# apele, în metrii scenei, de sus în jos
PARAU1=[(392,-640),(368,-650),(345,-664),(326,-676),(312,-690),(298,-706),(284,-722),(262,-742)]
TORENT=[(362,-838),(373,-853),(397,-866),(422,-892),(450,-930),(482,-968),(534,-995),(552,-1034)]
PARAU2=[(221,24),(196,-27),(171,-56),(132,-102),(93,-140),(72,-153),(41,-161),(0,-176),(-34,-202),(-62,-230),(-84,-250)]
DORA=[(-684,290),(-655,282),(-629,259),(-569,225),(-526,192),(-479,131),(-415,120),(-379,67),(-354,60),(-331,43),(-308,9),(-274,-26),(-248,-67),(-235,-92),(-205,-110),(-172,-138),(-140,-164),(-112,-190),(-99,-203),(-90,-218),(-80,-246),(-66,-270),(-44,-292),(-23,-326),(-14,-346),(0,-366),(12,-414),(30,-446),(55,-475),(70,-518),(113,-569),(190,-641),(266,-712),(325,-782)]
VADURI=[(160,186),(774,790)] # metrii unde o apă are voie să taie poteca
def apa(P,jos,cauta,X,Z,loc=7):
    """O apă din 6 în 6 m, trasă în firul văii (ca la secțiunea 13); `loc` = cât de aproape de potecă poate veni, afară de vaduri."""
    P=np.array(P,float);d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x+=o*tz/n;z-=o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;vad=np.any([(s>a)&(s<b) for a,b in VADURI],0);loc=np.where((s>790)&(s<822),min(loc,6.5),loc);w=c.gaussian_filter1d(np.where((q<loc)&~vad,loc-q,0),1.2)*1.3
    for j in np.nonzero((w>.1)&~vad)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=w[j]*u/m;z[j]+=w[j]*v/m
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];r=[apa(PARAU1,.3,5,X,Z),apa(TORENT,.9,6,X,Z),apa(PARAU2,.45,5,X,Z),apa(DORA,.5,6,X,Z,7.4)]
    k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[len(q[0]) for q in r])
    # Poza din august ia drept piatră iarba arsă de pe versant; în film e verde crud până la grohotișul de la metrul 2640: acolo, lângă potecă, piatra o pune doar rețeta. Albia râului rămâne.
    pi=k['piatra'];s=np.arange(len(X))*2-40;j=c.cKDTree(np.c_[X,Z][s<2630])
    pz=_sat(-800,-1100,1500,1500,250,250).astype(float);px=lambda b,x,z:c.map_coordinates(pz[...,b],[(z+1100)/6-.5,(x+800)/6-.5],order=1,mode='nearest');rau=c.cKDTree(np.c_[r[3][0],r[3][1]])
    def prundis(x,z): # albia largă a Dorei: ce e cenușiu, nu verde, la cel mult 90 m de firul apei
        R,G,B=(px(b,x,z) for b in range(3));d=rau.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x));return np.clip((B-58)/30,0,1)*np.clip((95-d)/25,0,1)
    def piatra(x,z):q=j.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x));return np.where(c.H(x,z,1)<2174,np.maximum(prundis(x,z)*np.clip((q-4)/4,0,1),pi(x,z)*np.clip((q-60)/60,0,1)),pi(x,z)*np.clip((q-60)/60,0,1))
    k['piatra']=piatra;c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-01",neted=6,far=(12000,301))
