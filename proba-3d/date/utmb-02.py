"""UTMB, secțiunea 02: Les Houches – Col de Voza. Ce e la fel la toate e în utmb.py.
Linia din OpenStreetMap se desparte de film în trei locuri; acolo e trasă din nou, pe drumurile care se văd în relieful de 1 m, după film:
parcarea și pasajul de sub șosea, cu serpentinele de deasupra; satul Les Chavants, pe drum, nu pe poteca din pădure; colțul de la Col de Voza, unde filmul o ia
la dreapta, spre Le Délevret, și nu mai merge până la gară. Punctele sunt în metrii scenei."""
import math
import numpy as np
from scipy.ndimage import gaussian_filter1d
import utmb as u
LON,LAT=u.mijlocul('02');KX,KY=111320*math.cos(math.radians(LAT)),111320.;_,A,B,*_r=u.SECTIUNI['02'];ORIG=[((p[0]-LON)*KX,-(p[1]-LAT)*KY,m) for p,m in u.bucata_liniei('02')]
o=lambda a,b:[(x,z) for x,z,m in ORIG if a<=m<=b]
PARCARE=[(796,-648),(781,-649),(771,-638),(772,-618),(777,-602),(770,-591),(755,-590),(735,-591),(712,-595),(690,-600),(668,-609),(653,-625),(642,-640),(631,-645),(621,-640),(613,-626),(607,-609),(602,-594),(592,-577),(570,-556),(545,-534),(533,-515),(529,-496),(522,-482),(511,-479),(501,-486),(495,-502),(494,-525),(494,-550),(490,-564),(480,-569),(471,-566),(469,-552),(467,-540),(457,-532),(446,-537),(434,-554),(424,-573),(413,-587),(396,-592),(383,-592),(383,-583),(394,-570),(398,-556),(393,-544),(385,-552),(376,-565),(358,-568),(340,-568),(326,-576),(312,-583),(301,-582)]
SAT=[(168,-565),(150,-557),(125,-553),(100,-566),(80,-567),(62,-559),(50,-562),(48,-580),(46,-600),(42,-622),(34,-645),(20,-657),(-8,-665),(-40,-674),(-66,-678),(-78,-673),(-74,-660),(-62,-642),(-48,-620),(-38,-602),(-37,-590),(-48,-588),(-60,-589),(-72,-589),(-90,-598),(-104,-606),(-108,-603),(-101,-597),(-101,-586),(-104,-570),(-104,-555),(-107,-542),(-108,-525),(-113,-514),(-128,-513),(-147,-519),(-162,-524),(-171,-516),(-170,-500),(-165,-482),(-162,-464),(-167,-444),(-176,-425),(-189,-409),(-206,-401),(-224,-403),(-240,-410),(-251,-424),(-264,-441),(-284,-453)]
COL=[(-1484,727),(-1497,713),(-1513,692),(-1526,668),(-1533,650),(-1541,625),(-1546,600)]
def neteda(P,sigma=2.2):
    P=np.array([p for i,p in enumerate(P) if not i or math.dist(p,P[i-1])>.6],float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];t=np.arange(0,d[-1],1.);return np.c_[gaussian_filter1d(np.interp(t,d,P[:,0]),sigma,mode='nearest'),gaussian_filter1d(np.interp(t,d,P[:,1]),sigma,mode='nearest')]
P=neteda(o(-60,772)+PARCARE+o(1662,1834)+SAT+o(2752,5342)+COL);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
la=lambda x,z:float(d[np.hypot(P[:,0]-x,P[:,1]-z).argmin()])
i0=min(ORIG,key=lambda q:abs(q[2]));d-=la(i0[0],i0[1]);LUNG=la(-1484,725)
K=[(name,round(la(x,z))) for name,x,z in (('podul',830,-637),('casa albă',781,-649),('rampa',777,-602),('drumeag',621,-640),('pasaj de la',608,-611),('pasaj până la',601,-592),('cot',515,-479),('casa galbenă',492,-560),('pietriș',470,-560),('serpentina 1',457,-532),('serpentina 2',385,-590),('serpentina 3',393,-544),('pajiște',301,-582),('casa 113',184,-576),('pârâul',93,-567),('cot',52,-562),('răscruce',-78,-673),('poteca din drum',-38,-592),('drumul',-70,-589),('cotul aleii',-108,-604),('poteca la drum',-107,-543),('cotul satului',-113,-514),('parcare',-170,-440),('teleschi',-245,-415),('2752 vechi',-290,-454))]
if __name__!='__main__' or not getattr(__import__('__main__'),'HARTA',None):print('repere:',K,'lungime',round(LUNG,1))
u.SECTIUNI['02']=(1,A,A+LUNG,*_r);u.mijlocul=lambda nr:(LON,LAT)
u.bucata_liniei=lambda nr,inainte=60,dupa=60:[([LON+x/KX,LAT-z/KY],float(m)) for (x,z),m in zip(P,d) if -inainte<=m<=LUNG+dupa]
T0,T1=[k for n,k in K if n.startswith('pasaj')]
def cota(s,y):
    """Prin pasaj drumul urcă drept: deasupra e șoseaua, pe care relieful o are, iar golul de sub ea nu. Peste poduri merge drept: relieful are doar albia."""
    for a,b in ((T0-10,T1+12),(236,274),(716,784),(1914,1952)):y=np.where((s>a)&(s<b),np.interp(s,[a,b],np.interp([a,b],s,y)),y)
    return gaussian_filter1d(y,1.5)
u.sectiune("02",neted=5,cota=cota)
