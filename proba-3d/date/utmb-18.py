"""UTMB, secțiunea 18: Rifugio Bonatti – Arnouvaz. Ce e la fel la toate e în utmb.py.
Linia comună e bună peste tot: altitudinile scrise pe film, citite din 10 în 10 secunde, se potrivesc cu relieful la 1–3 m, iar pâraiele, cotul de la Arnouva di mezzo și casele de la Malatra cad unde le arată filmul.
Curg șapte ape, scrise una după alta în același câmp (`rauRupt` în rețetă le dă lățimea): pârâiașul de după refugiu, torentul Malatra (cu podul), cele patru pâraie tăiate de balcon și Dora di Ferret, la capăt."""
import math
import utmb
_mij=utmb.mijlocul('18');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt';KX=111320.*math.cos(math.radians(_mij[1]))
POD=(384,404) # [de la, până la]: între capete drumul merge drept, nu coboară în albie
# [x, z] în metrii scenei, după harta apelor, mutate în firul văii de `apa`; „trece” = metrul unde apa taie poteca
APE=[([(-722,1452),(-728,1432),(-734,1416),(-748,1385),(-752,1364),(-773,1311),(-801,1274),(-825,1248)],.25),
 ([(-581,1475),(-590,1450),(-585,1420),(-605,1395),(-625,1370),(-655,1345),(-685,1311),(-700,1290),(-740,1262),(-790,1228),(-815,1225),(-850,1185),(-880,1150)],.8),
 ([(190,245),(101,199),(-32,156),(-84,126),(-139,105),(-197,71),(-299,11)],.35),
 ([(300,115),(153,75),(90,25),(34,-14),(-28,-75),(-120,-125),(-230,-190)],.45),
 ([(890,-470),(840,-515),(805,-545),(780,-566),(768,-600),(768,-640),(748,-690)],.3),
 ([(935,-575),(915,-601),(880,-618),(852,-630),(817,-667),(746,-703),(693,-767),(608,-849)],.5),
 ([(980,-1475),(875,-1522),(760,-1490),(690,-1455),(620,-1412),(560,-1385),(480,-1390),(400,-1385),(308,-1329)],.6)]
import comun as c
np=c.np
def cota(s,y):
    a,b=POD;i=(s>a)&(s<b);k=np.interp([a,b],s,y);return np.where(i,np.interp(s,[a,b],k+.25),y)
def apa(P,jos,X,Z,cauta=7):
    """O apă din 6 în 6 m, trasă în firul văii: fiecare punct alunecă de-a curmezișul, cel mult `cauta` metri, până la locul cel mai de jos."""
    P=np.array(P,float);d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x=x+o*tz/n;z=z-o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);j=q.argmin();print('  apa trece la metrul',int(i[j]*2-40),'la',round(q[j],1),'m')
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.2))-jos
_scrie=c.scrie
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];r=[apa(P,j,X,Z) for P,j in APE];k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3))
    # poza din august ia drept stâncă iarba uscată și curțile: lângă potecă stânca e doar unde o arată filmul
    pi=k['piatra'];kt=c.cKDTree(np.c_[X,Z]);S=[-40,392,398,408,470,500,1270,1300,1330,1370,3160,3172,3196,3206,3276,3300,3312,5400];V=[.05,.1,.6,.6,.5,.08,.08,.5,.5,.05,.05,.6,.6,.08,.08,.6,.08,0]
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);w=np.clip((d-40)/60,0,1);return pi(x,z)*(np.interp(i*2.-40,S,V)*(1-w)+.7*w).reshape(x.shape)
    # parcarea de la Arnouvaz e goală în film: molizii din harta coroanelor (de pe marginea ei) nu cresc pe pietriș
    C=c.C;P=c.cKDTree(np.c_[X,Z][(5240+40)//2:]);c.C=lambda x,z:np.where(P.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))<14,0,C(x,z))
    k['piatra']=piatra;_scrie(nume,**k);c.C=C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("18",neted=5,cota=cota,golul=2200,far=(12000,361),pozaF=960)
