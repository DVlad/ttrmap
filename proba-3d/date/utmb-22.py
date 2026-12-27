"""UTMB, secțiunea 22: La Fouly – Praz-de-Fort. Ce e la fel la toate e în utmb.py, în afară de linie: cea din linie-2.json merge pe șoseaua de pe malul drept, prin Prayon și Branche,
iar în film drumul coboară din La Fouly peste barajul de la l'A Neuve și rămâne tot timpul pe malul stâng: drumul de pădure, fânețele, malul prundișului, poteca de pe versant (cu râpa de șist), creasta morenei de la Saleinaz, apoi satul Saleinaz.
TRASA e scoasă din relieful de 0,8 m și din poza swisstopo (2020), potrivită cu filmul (altitudinile de pe film sunt cu 3–6 m mai mari). Începutul (până pe strada mare), Saleinaz și Praz-de-Fort sunt linia comună."""
import math
import utmb
# [x, z] în metrii scenei, față de mijlocul secțiunii
TRASA=[
(-1024,2856),(-1025,2835),(-1028,2813),(-1034,2801),(-1046,2803),(-1060,2806),(-1074,2803),(-1086,2796),(-1097,2787),(-1110,2780),(-1125,2777),(-1137,2775),(-1147,2772),(-1156,2771),(-1204,2766),(-1217,2768),(-1226,2757),
(-1236,2738),(-1246,2716),(-1256,2697),(-1266,2677),(-1271,2660),(-1262,2645),(-1250,2630),(-1245,2611),(-1245,2572),(-1248,2540),(-1248,2511),(-1246,2480),(-1250,2439),(-1246,2400),(-1242,2361),(-1247,2317),(-1239,2285),
(-1228,2258),(-1210,2244),(-1203,2217),(-1193,2200),(-1200,2172),(-1206,2133),(-1208,2107),(-1217,2092),(-1225,2080),(-1228,2064),(-1220,2050),(-1221,2005),(-1216,1981),(-1203,1937),(-1191,1881),(-1178,1856),(-1144,1832),
(-1128,1828),(-1103,1806),(-1084,1781),(-1062,1756),(-1050,1747),(-1034,1744),(-1009,1716),(-994,1681),(-975,1644),(-969,1616),(-953,1594),(-946,1559),(-934,1525),(-925,1494),(-912,1462),(-909,1419),(-902,1400),(-888,1390),
(-877,1370),(-852,1345),(-833,1325),(-813,1305),(-799,1285),(-791,1260),(-784,1235),(-777,1210),(-770,1197),(-757,1190),(-749,1178),(-749,1162),(-759,1152),(-761,1120),(-752,1085),(-729,1059),(-708,1015),(-701,979),(-708,950),
(-719,915),(-712,885),(-700,865),(-688,832),(-683,779),(-671,750),(-653,726),(-629,691),(-603,650),(-576,609),(-544,585),(-518,556),(-506,538),(-500,509),(-501,468),(-506,426),(-485,403),(-471,368),(-444,326),(-434,279),
(-420,262),(-403,246),(-380,238),(-351,220),(-321,196),(-293,177),(-271,171),(-255,155),(-245,137),(-239,115),(-233,95),(-228,75),(-230,50),(-237,0),(-243,-40),(-238,-75),(-247,-130),(-258,-175),(-262,-200),(-270,-250),
(-268,-300),(-258,-350),(-255,-390),(-258,-425),(-266,-452),(-277,-470),(-280,-485),(-277,-502),(-274,-522),(-270,-542),(-262,-557),(-250,-569),(-234,-580),(-227,-589),(-220,-607),(-219,-622),(-215,-637),(-210,-646),(-202,-657),
(-200,-670),(-193,-682),(-190,-697),(-184,-722),(-183,-747),(-187,-765),(-189,-785),(-187,-830),(-190,-870),(-190,-905),(-187,-935),(-178,-950),(-172,-975),(-166,-1000),(-159,-1013),(-159,-1024),(-166,-1038),(-177,-1051),
(-178,-1059),(-161,-1068),(-152,-1068),(-136,-1073),(-126,-1086),(-114,-1096),(-117,-1082),(-118,-1070),(-109,-1081),(-103,-1084),(-103,-1074),(-96,-1082),(-93,-1098),(-78,-1106),(-71,-1110),(-66,-1124),(-54,-1140),(-34,-1147),
(-20,-1156),(-19,-1176),(-20,-1184),(-13,-1198),(-13,-1211),(-6,-1231),(-8,-1253),(-1,-1271),(-3,-1280),(6,-1291),(10,-1302),(18,-1320),(23,-1345),(27,-1370),(26,-1395),(22,-1415),(17,-1435),(16,-1455),(20,-1470),(28,-1485),
(31,-1505),(38,-1525),(49,-1553),(61,-1561),(66,-1575),(70,-1598),(71,-1616),(85,-1636),(88,-1660),(98,-1681),(111,-1698),(127,-1713),(138,-1734),(141,-1754),(133,-1769),(129,-1791),(123,-1804),(111,-1819),(105,-1839),(105,-1869),
(107,-1898),(107,-1939),(102,-1978),(94,-2001),(88,-2020),(82,-2042),(79,-2057),(86,-2065),(105,-2064),(150,-2057),(190,-2053),(225,-2049),(253,-2046),(275,-2037),(300,-2027),(325,-2017),(350,-2009),(375,-2003),(398,-1996),
(414,-1986),(435,-1977),(455,-1971),(480,-1967),(505,-1972),(533,-1978),(560,-1983),(590,-1990),(619,-1996),(669,-2013),(684,-2029),(701,-2042),(736,-2066),(778,-2086),(804,-2101),(830,-2118),(858,-2143),(886,-2164),(905,-2177),
(930,-2193),(952,-2210),(966,-2220),(973,-2227),(969,-2232),(950,-2242),(938,-2250),
]
_linia,_mijloc=utmb.linia,utmb.mijlocul('22');KX=111320.*math.cos(math.radians(_mijloc[1]));KY=111320.
A,B=utmb.SECTIUNI['22'][1:3]
def linia(parte):
    L,d=_linia(parte);xz=lambda p:((p[0]-_mijloc[0])*KX,-(p[1]-_mijloc[1])*KY);ap=lambda q:min(range(len(L)),key=lambda i:math.dist(xz(L[i]),q)+(0 if A-100<d[i]<B+100 else 1e6))
    i,j=ap(TRASA[0]),ap(TRASA[-1]);N=L[:i]+[(_mijloc[0]+x/KX,_mijloc[1]-z/KY) for x,z in TRASA]+L[j+1:];e=[0.]
    for p,q in zip(N,N[1:]):e.append(e[-1]+math.hypot((q[0]-p[0])*utmb.KX0,(q[1]-p[1])*utmb.KY0))
    linia.capat=e[-1]-(d[-1]-B);return N,e
linia(2)
utmb.linia=linia;utmb.mijlocul=lambda nr:_mijloc;utmb.SECTIUNI['22']=(2,A,linia.capat,'La Fouly','Praz-de-Fort')
import numpy as np
SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt';ORIGINE=_mijloc
import comun as c
# între capete drumul merge drept, pe pod, nu coboară în albie (barajul, podul de la A Neuve, podul de lângă conul de grohotiș, podul de la Saleinaz)
PODURI=[(492,550),(1266,1286),(3946,3966),(7549,7569)]
def cota(s,y):
    for a,b in PODURI:k=np.interp([a,b],s,y);y=np.where((s>a)&(s<b),np.interp(s,[a,b],k),y)
    return c.gaussian_filter1d(y,4)
_mij=_mijloc;_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza din satelit e din august, cu fânețe uscate; filmul e din iulie: iarba cafenie se înverzește, prundișul rămâne alb."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def de_pe_harta(nume):
    """Bucățile cu numele ăsta din OpenStreetMap, legate cap la cap în sensul curgerii."""
    W=[np.array([((6.6+u/utmb.KX0-_mij[0])*c.KX,-(45.68+v/utmb.KY0-_mij[1])*c.KY) for u,v in zip(pp[::2],pp[1::2])]) for fel,n,sec,tunel,pp in utmb.citeste('osm-2')['w'] if n==nume]
    W=[w for w in W if len(w)>1 and np.hypot(*(w-[0,0]).T).min()<3600];w=max(W,key=c.dist_tot);R=[v for v in W if v is not w]
    while True:
        u=[(i,v) for i,v in enumerate(R) if math.dist(v[0],w[-1])<15 or math.dist(v[-1],w[0])<15]
        if not u:return w
        i,v=u[0];R.pop(i);w=np.vstack([w,v[1:]]) if math.dist(v[0],w[-1])<15 else np.vstack([v,w[1:]])
c.dist_tot=lambda w:c.dist(w)[-1]
ANEUVE=[(-1330,2235),(-1305,2205),(-1270,2160),(-1235,2110),(-1218,2083),(-1200,2064)] # pârâul de la A Neuve, după poză
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];kt=c.cKDTree(np.c_[X,Z])
    def apa(w,jos,neted):
        w=np.array(w,float);t=np.arange(0,c.dist(w)[-1],6.);x,z=np.interp(t,c.dist(w),w[:,0]),np.interp(t,c.dist(w),w[:,1]);x,z=c.gaussian_filter1d(x,1.2),c.gaussian_filter1d(z,1.2)
        # apa stă în firul văii: din fiecare loc se caută cel mai jos punct de-a curmezișul
        tx,tz=np.gradient(x),np.gradient(z);m=np.hypot(tx,tz);o=np.arange(-14,15,2.);h=np.array([c.H(x+q*tz/m,z-q*tx/m,1)+.02*abs(q) for q in o]);q=c.gaussian_filter1d(o[h.argmin(0)],2.5);x,z=x+q*tz/m,z-q*tx/m
        d,i=kt.query(np.c_[x,z]);a=d<430;x,z=x[a],z[a];return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),neted))-jos
    r=[apa(de_pe_harta('Dranse de Ferret'),.5,2),apa(de_pe_harta('Reuse de Saleinaz'),.4,2),apa(ANEUVE,.3,1.5)];k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[(len(q[0]),q[0][0].round(),q[1][0].round(),q[1][-1].round()) for q in r])
    # pe potecă și chiar lângă ea pietrele se pun în rețetă, după film (motorul face din `piatra` blocuri mari)
    # prundișul: tot ce e alb în poză în lungul apelor; lângă case și drumuri albul e asfalt sau acoperiș
    rt=c.cKDTree(np.c_[k['rau'][0],k['rau'][1]]);x0,z0,nx,nz=k['coroane'];L,M_=nx*10,nz*10;pz=_sat(x0,z0,L,M_,L//8,M_//8).astype(float);lum=pz.mean(2);cen=np.abs(pz[...,0]-pz[...,2])
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);q=[(z-z0)/8-.5,(x-x0)/8-.5];l=c.map_coordinates(lum,q,order=1,mode='nearest');h=c.H(x,z,1);d=rt.query(np.c_[x.ravel(),z.ravel()])[0].reshape(x.shape)
        sat_=(z<-2300)|(z>2640);p=np.clip((kt.query(np.c_[x.ravel(),z.ravel()])[0].reshape(x.shape)-7)/16,0,1);rapa=.1+.9*np.clip((np.hypot(x+178,z+1056)-45)/40,0,1);return np.clip((l-PRAG)/35,0,1)*rapa*(.25+.75*p)*np.where(sat_,np.clip((16-d)/6,0,1),1)*np.where(h<1750,np.clip((110-d)/30,0,1),1)
    k['piatra']=piatra;c.sat=verde;_scrie(nume,**k);c.sat=_sat
PRAG=78
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("22",neted=.6,cota=cota)
