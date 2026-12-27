"""UTMB, secțiunea 29: Vallorcine – Col des Montets. Ce e la fel la toate e în utmb.py.
Linia comună mergea altfel decât filmul: după Vallorcine rămânea la vest de calea ferată, iar de la Le Buet urca pe versantul de apus. În film: podul acoperit de lemn, aleea pe malul stâng al râului,
poteca dintre râu și zidul căii ferate, pasajul pe sub ea, apoi tot pe partea de răsărit (poiana, tabăra, Les Mayens, capela, drumul vechi) până în parcarea de la Col des Montets.
Linia e trasă după poza de la IGN, în metrii scenei; capetele au rămas pe loc. De la s = 0 la 65 filmul nu trece (el vine pe Route du Tacul și se întoarce spre pod)."""
import math
import utmb
LON,LAT=ORIGINE=utmb.mijlocul('29');SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
utmb.mijlocul=lambda nr:(LON,LAT) # originea scenei rămâne pe loc
INAINTE=[(611,-1622),(600,-1630),(588,-1639)]
LINIE=[(576.6,-1647.1),(566,-1653.5),(562,-1660),(565,-1668.5),(574,-1677),(585,-1686),(597,-1697),(607,-1707),(614,-1720),(619,-1735),(621,-1744),(620.5,-1749.5),(618,-1751.6),(616,-1752.1),(609,-1754),(601,-1756.2),(599,-1756.7),(596.5,-1756.5),(595.7,-1753),(595.5,-1738),(591,-1727),(586,-1719),(583,-1709),(574,-1696),(560,-1680),(546,-1665),(530,-1648),(512,-1631),(501,-1622),(499,-1616),(505,-1606),(513,-1595),
(521,-1584),(526,-1574),(522,-1560),(511,-1542),(501,-1524),(502,-1510),(503,-1495),(493,-1471),(475,-1447),(440,-1403),(396,-1353),(380,-1333),(350,-1296),(320,-1257),(296,-1226),(278,-1202),(262,-1187),(247,-1172),(232,-1160),(214,-1148),(190,-1127),(171,-1099),(160,-1075),(156,-1058),(154.5,-1043),(153.5,-1028),(155,-1018),(154,-1006),(151.5,-996),(148.5,-986),(151,-980),(158,-981.5),(164,-986),(169,-997),(173,-1010),(177,-1022),(184,-1027),(193,-1023),(200,-1012),(203,-997),(203,-985),(200,-965),(196,-930),(190,-908),(181,-893),(170,-872),(155,-848),(153,-830),(152,-810),(146,-790),(137,-770),(129,-748),(125,-728),(119,-715),(110,-702),(100,-694),(88,-685),(74,-677),(60,-671),(40,-660),(20,-648),(0,-638),
(-10,-634),(-25,-632),(-38,-629),(-47,-620),(-55,-606),(-65,-592),(-75,-578),(-83,-569),(-86,-562),(-88,-552),(-97,-535),(-118,-505),(-138,-475),(-150,-455),(-165,-425),(-190,-380),(-210,-345),(-235,-305),(-249,-287),(-258,-270),(-270,-245),(-275,-225),(-285,-205),(-290,-190),(-293,-170),(-297,-150),(-297,-135),(-303,-122),(-320,-105),(-335,-82),(-345,-65),(-352,-52),(-361,-39),(-365,-30),(-371,-5),(-374,20),(-372,45),(-368,70),(-367,95),(-369,120),(-372,150),(-377,180),(-384,210),(-384,235),(-381,262),(-372,280),(-345,320),(-325,350),(-308,380),(-297,395),
(-289,430),(-290,470),(-284,497),(-262,525),(-250,560),(-235,595),(-218,635),(-208,646),(-185,658),(-165,675),(-150,692),(-135,705),(-120,725),(-110,745),(-109,765),(-111,790),(-107,805),(-98,825),(-95,850),(-98,872),(-110,893),(-114,915),(-114,940),(-111,985),(-101,1007),(-98,1050),(-93,1075),(-96,1098),(-103,1113),(-113,1125),(-120,1150),(-127,1180),(-133,1200),(-143,1222),(-157,1245),(-172,1268),(-177,1282),(-177,1315),(-184,1330),(-186,1350),(-184,1372),(-178,1390),(-170,1403),(-150,1419),(-120,1436),(-101,1447),(-89,1462),(-85,1480),(-89,1500),(-98,1520),(-108,1545),(-118,1570),(-130,1590),(-142,1605),(-150,1616),(-155,1625),(-159.6,1634.6)]
DUPA=[(-157,1649),(-162,1665),(-168,1685)]
K_=111320*math.cos(math.radians(LAT))
def bucata_liniei(nr,*a,**k):
    P=INAINTE+LINIE+DUPA;d=[0.]
    for p,q in zip(P,P[1:]):d.append(d[-1]+math.dist(p,q))
    i,j=len(INAINTE),len(INAINTE)+len(LINIE)-1;f=(utmb.SECTIUNI['29'][2]-utmb.SECTIUNI['29'][1])/(d[j]-d[i]);return [([LON+x/K_,LAT-z/111320],(m-d[i])*f) for (x,z),m in zip(P,d)]
utmb.bucata_liniei=bucata_liniei
import comun as c
np=c.np
# [metrul, cota]: între puncte cota merge drept (podurile, pasajul pe sub calea ferată, urcușul de după el, punțile)
def drept(s,y,q,ridica=0):
    a,b=q[0][0],q[-1][0];i=(s>=a)&(s<=b);return np.where(i,np.interp(s,[u for u,_ in q],[v if v else np.interp(u,s,y)+ridica for u,v in q]),y)
PODURI=[(135,153),(328,357)]
def cota(s,y):
    for a,b in PODURI:y=drept(s,y,[(a,0),(b,0)],.2)
    y=drept(s,y,[(1100,0),(1112,1279.6),(1125,1280.8),(1134,1283.2),(1144,1286.7),(1155,1290.5),(1167,1294.4),(1178,0)])
    y=drept(s,y,[(1760,0),(1770,1304.1),(1790,1304.3),(1802,0)]);y=drept(s,y,[(2366,0),(2375,1339.9),(2389,1340.2),(2400,0)]);return y
# Pârâul Eau Noire de sus de Les Montets: tras după poza IGN, de la izvoare în jos
PARAU=[(-215,1222),(-195,1215),(-175,1200),(-162,1185),(-158,1170),(-143,1158),(-142,1135),(-125,1118),(-110,1108),(-105,1095),(-104,1075),(-112,1050),(-120,1030),(-122,1000),(-125,960),(-135,935),(-150,905),(-153,880),(-155,845),(-148,820),(-136,800),(-130,780),(-135,745),(-143,730),(-160,712),(-168,697),(-187,682),(-205,668),(-213,652),(-226,628),(-245,590),(-262,555),(-273,533),(-292,500),(-296,470),(-303,445),(-318,425),(-335,408),(-365,392),
(-392,362),(-410,320),(-425,280),(-430,250),(-425,225),(-415,200),(-405,180),(-410,140),(-395,100),(-392,60),(-390,20),(-385,0),(-374,-20),(-362,-34),(-345,-58),(-330,-80),(-315,-98),(-303,-112),(-290,-130),(-285,-150),(-278,-170),(-262,-185),(-245,-205),(-228,-240),(-222,-255),(-205,-290),(-195,-305),(-185,-330),(-178,-355),(-182,-380),(-170,-400),(-160,-420),(-148,-435),(-130,-452),(-105,-490),(-90,-520),(-83,-540),(-88,-558),(-97,-572),(-110,-595),(-130,-640),(-155,-690),(-168,-730)]
TRECERI=[(130,157),(325,360),(1772,1790),(2376,2388)] # doar aici are voie apa pe sub drum
def apa(P,jos,cauta,liber,X,Z):
    """O apă din 6 în 6 m, trasă în firul văii, ținută la `liber` metri de drum în afară de poduri."""
    d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x=x+o*tz/n;z=z-o*tx/n
    T=c.cKDTree(np.c_[X,Z]);PX,PZ=np.gradient(X),np.gradient(Z)
    if c.H(x[:1],z[:1])<c.H(x[-1:],z[-1:]):x,z=x[::-1],z[::-1]
    for _ in range(3): # apa rămâne pe partea pe care e, cu mal între ea și drum
        q,i=T.query(np.c_[x,z]);s=i*2.-40;pod=np.any([(s>a)&(s<b) for a,b in TRECERI],0);n=np.hypot(PX[i],PZ[i]);lat=(x-X[i])*PZ[i]/n-(z-Z[i])*PX[i]/n
        lat=np.where((s>2966)&(s<3166),-np.abs(lat),lat);w=np.where((q<liber)&~pod,np.where(lat<0,-liber,liber),np.nan);k=~np.isnan(w);x[k]=X[i[k]]+w[k]*(PZ[i]/n)[k];z[k]=Z[i[k]]-w[k]*(PX[i]/n)[k];x=c.gaussian_filter1d(x,.8);z=c.gaussian_filter1d(z,.8)
    q,i=T.query(np.c_[x,z]);l=q<460;y=np.minimum(c.gaussian_filter1d(c.H(x,z,1),1.5)-jos,np.where(q<14,Y[0][i]-.75,1e9));y=np.minimum.accumulate(y);return x[l],z[l],y[l]
Y=[None]
_sat,_scrie=c.sat,c.scrie
def verde(*a):
    """Poza e din august, cu fânețele uscate; filmul e din iulie, cu verde crud (ca la secțiunea 23)."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+26)/20,0,1)*np.clip((140-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.14*k)+4*k,g*(1+.22*k)+8*k,b*(1-.18*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];Y[0]=k['y'];xz=lambda u,v:((6.6+u/utmb.KX0-LON)*c.KX,-(45.68+v/utmb.KY0-LAT)*c.KY);T=c.cKDTree(np.c_[X,Z])
    R=min((np.array([xz(u,v) for u,v in zip(q[4][::2],q[4][1::2])]) for q in utmb.citeste('osm-3')['w'] if q[0]=='river' and q[1]=="L'Eau Noire"),key=lambda w:T.query(w)[0].min())
    r=[apa(R,.9,5,8,X,Z),apa(np.array(PARAU,float),.35,4,4.2,X,Z)];k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[(len(q[0]),q[0][[0,-1]].round(),q[1][[0,-1]].round(),q[2][[0,-1]].round()) for q in r])
    # pe drum și la un pas de el nu crește nimic: harta coroanelor e mutată pe alocuri cu 2–3 m
    C=c.C;c.C=lambda x,z:np.where(T.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))<2.6,0,C(x,z))
    for i,h in enumerate(k['case']):
        d,j=T.query((h[0],h[1]))
        if d<75:tx,tz=X[j+1]-X[j-1],Z[j+1]-Z[j-1];n=math.hypot(tx,tz);print('  casa',i,'s',j*2-40,'lat',round((h[0]-X[j])*tz/n-(h[1]-Z[j])*tx/n),'dim',round(h[2]),round(h[3]),'xz',round(h[0]),round(h[1]))
    # clădirile mari sunt pe hartă câte un dreptunghi pentru un șir întreg: le despărțim după poza IGN (x, z, lungime, lățime, rotire, etaje, felul)
    K=k['case'];gasit=lambda x,z:min(range(len(K)),key=lambda i:math.hypot(K[i][0]-x,K[i][1]-z))
    K[gasit(566,-1750)]=(565,-1769,18,14,50,3,1);K[gasit(521,-1680)]=(510,-1690,28,18,50,4,1);K[[i for i,h in enumerate(K) if h[2]>100 or h[3]>100][0]]=(643,-1710,30,32,50,4,1)
    K+=[(695,-1772,30,34,50,4,1),(668,-1741,30,34,50,4,1),(532,-1680,26,15,50,4,1),(558,-1753,16,16,50,3,1),(565,-1736,22,9,-40,2,1),(122,-702,7,7,40,1,1),(-373,95,10,9,0,2,1),(-377,162,9,7,85,1,1)]
    for i,h in enumerate(K[-8:]):print('  pusă',len(K)-8+i,h)
    c.sat=verde;_scrie(nume,**k);c.sat,c.C=_sat,C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("29",neted=5,cota=cota)
