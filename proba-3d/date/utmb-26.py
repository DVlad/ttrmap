"""UTMB, secțiunea 26: La Giète – Trient. Ce e la fel la toate e în utmb.py, în afară de patru bucăți de linie, refăcute după film, relieful fin și poza swisstopo din 2023 (altitudinea din film e cu 3 m peste relief de la Forclaz în jos, cu 9–12 m la La Giète):
 – pasarela de fier de pe canalul Trient ocolește stânca pe dinafară, pe la 1528 m (linia comună trecea peste ea, la 1539);
 – după podul de peste șosea, scara coboară spre sud și drumul se întoarce pe sub pod;
 – poteca lasă drumul de pietriș după vreo 60 m și coboară cu o cotitură scurtă până la drumul de pădure de dedesubt;
 – la Trient poteca trece pe sub șosea, prin tunelul de piatră, și urcă pe la marginea livezii, nu pe șosea.
Capătul e cel comun, pe strada mare, sub casele înșirate; după el linia merge mai departe spre biserică, ca în film."""
import math
import utmb
_mij=utmb.mijlocul('26');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
KX=111320.*math.cos(math.radians(_mij[1]));KY=111320.
# bucățile refăcute, [x, z] în metrii scenei: de la punctul liniei comune cel mai apropiat de primul până la cel mai apropiat de ultimul
TRASE=[
 # podul, scara, drumul de pietriș
 [(-1097.5,315.6),(-1104,315.6),(-1112.6,315.4),(-1114.4,317.2),(-1115.3,321),(-1115,324.6),(-1112.6,325.4),(-1111.2,322),(-1111,317),(-1111.4,309),(-1113.5,303)],
 # poteca dintre cele două drumuri
 [(-1130,256),(-1132.2,250.5),(-1134.4,250.2),(-1137,254),(-1139.6,260),(-1142,266),(-1144.2,269.3),(-1147,268),(-1149,263),(-1151.4,257),(-1153.8,253.6),(-1155.6,255.5),(-1156.6,262)],
 # tunelul și marginea livezii
 [(-1384.3,-163.3),(-1392,-166),(-1397,-166),(-1401,-162.8),(-1409.4,-155.7),(-1412.4,-151.5),(-1413,-144),(-1413.6,-135),(-1417,-126.5),(-1423,-119.5),(-1431,-114),(-1439.5,-106.5),(-1446,-98.5),(-1447.6,-90.5),(-1444.5,-84),(-1439.3,-78.8)],
 # strada întoarce în ac de păr și iese pe strada mare
 [(-1428,-67.5),(-1420.5,-58.5),(-1415.5,-53),(-1411.6,-49.2),(-1410,-46.9),(-1410.8,-46),(-1413,-48.2),(-1417.1,-51.4),(-1424,-55.4),(-1433.1,-60.8)],
]
DUPA=[(-1440.5,-65.2),(-1447.3,-69.5),(-1459.7,-75),(-1470,-74),(-1477,-66),(-1478.4,-52)] # dincolo de capăt: strada mare, apoi printre biserică și casa de piatră
_bucata=utmb.bucata_liniei
def bucata_liniei(nr,inainte=60,dupa=60):
    if nr!='26':return _bucata(nr,inainte,dupa)
    xz=lambda p:((p[0]-_mij[0])*KX,-(p[1]-_mij[1])*KY);B=utmb.SECTIUNI['26'][2]-utmb.SECTIUNI['26'][1]
    L=[(xz(p),m) for p,m in _bucata(nr,inainte,0)]
    L=[q for q in L if q[1]<=B+.5]
    for T in TRASE:
        # linia comună trece de două ori pe lângă aceleași locuri: capetele se caută în ordine
        P=des(L);i=min(range(len(P)),key=lambda k:math.dist(P[k][0],T[0]));j=min(range(i,len(P)),key=lambda k:math.dist(P[k][0],T[-1]));j=len(P) if T is TRASE[-1] else j;L=P[:i]+[(q,None) for q in T]+P[j+1:]
    P=pasarela([q for q,_ in L]);e=[0.]
    for p,q in zip(P,P[1:]):e.append(e[-1]+math.dist(p,q))
    k0=min(range(len(P)),key=lambda k:math.dist(P[k],xz(_zero)));cap=e[-1];o=e[k0];capat.L=cap-o
    for q in DUPA:P.append(q);e.append(e[-1]+math.dist(P[-2],q))
    # metrul comun al capătului rămâne cel din SECTIUNI: `sectiune` îl caută pe el
    return [((_mij[0]+x/KX,_mij[1]-z/KY),(d-o)*B/(cap-o)) for (x,z),d in zip(P,e)]
class capat:L=0
def des(L):
    """Linia cu un punct la fiecare 2 m, ca să se poată tăia oriunde."""
    o=[]
    for (p,m),(q,n) in zip(L,L[1:]):
        k=max(1,int(math.dist(p,q)/2));o+=[((p[0]+(q[0]-p[0])*i/k,p[1]+(q[1]-p[1])*i/k),None if m is None or n is None else m+(n-m)*i/k) for i in range(k)]
    return o+[L[-1]]
PASARELA=[(-1060.5,-15),(-1063.3,-8),(-1064.8,0),(-1065,8),(-1065.4,16),(-1065.2,24),(-1064.8,30),(-1062,36),(-1058,41),(-1053,46),(-1050.6,50)] # urmează cota 1528 pe fața stâncii
def pasarela(P):
    i=min(range(len(P)),key=lambda k:math.dist(P[k],PASARELA[0]));j=min(range(i,len(P)),key=lambda k:math.dist(P[k],PASARELA[-1]));return P[:i]+PASARELA+P[j+1:]
_zero=min(_bucata('26'),key=lambda q:abs(q[1]))[0]
utmb.bucata_liniei=bucata_liniei;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
# cota potecii unde nu o dă relieful: [metrul, altitudinea]; între ele merge drept. Pasarela, podul cu scara lui, tunelul de sub șosea
COTE=[[(3112,1527.9),(3186,1528)],[(3584,1473),(3590,1472.6),(3612,1471.4),(3622,1466),(3630,1465.7)],[(4478,1284),(4488,1284.6),(4513,1285.2),(4540,1289.2)],[(4618,1296),(4634,1299),(4700,1299.2)]]
def cota(s,y):
    y=y.copy()
    for l in COTE:
        a,b=l[0][0],l[-1][0];t,h=zip(*l);k=np.clip(np.minimum(s-a,b-s)/6+.0,0,1);i=(s>=a)&(s<=b);y=np.where(i,y*(1-k)+np.interp(s,t,h)*k,y)
    return y
# case care nu sunt pe hartă, din poza swisstopo: [x, z, lungime, lățime, rotire, etaje, felul]
NOI=[(-1428.3,-89.2,25,11,59.6,4,0),(-1410.2,-88.8,23,11,-37.8,4,0),(-983.4,-286.8,27,10,36.9,2,0),(-978.2,-265.2,18,12,32,1,0),(-1021.4,-291.4,8,11,0,1,0),(-1453.5,-49,15,12,-30,3,0),(-1405.8,-33.6,25,12,-51,3,0)]
def case_in_plus(case):
    """Casele din spatele capătului, pe care `sectiune` le lasă pe dinafară (biserica, casa de piatră, casa albă), și cele care lipsesc de pe hartă."""
    o=[]
    for bx,by,l,w,r,et,fel,nume in utmb.citeste('osm-3')['b']:
        x,z=(6.6+bx/utmb.KX0-c.LON0)*c.KX,-(45.68+by/utmb.KY0-c.LAT0)*c.KY
        if math.dist((x,z),(-1440,-60))>150 or any(math.dist((x,z),q[:2])<6 for q in case):continue
        o.append((x,z,24,11.5,246,3,4) if fel==4 else (x,z,l/2,w/2,r,et,fel)) # biserica: turnul e la capătul dinspre sud, ca în film
    o+=NOI
    for i,q in enumerate(o):print('  casa în plus',len(case)+i,[round(float(v),1) for v in q])
    return o
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];kt=c.cKDTree(np.c_[X,Z]);t=np.arange(len(X))*2-40.
    # pe potecă și la un pas de ea nu crește nimic; nici pe podul de peste șosea și în fața tunelului
    C=c.C
    def coroane(x,z):
        d,i=kt.query(np.c_[np.ravel(x),np.ravel(z)]);u=t[i];r=np.where((u>3585)&(u<3640),7.,np.where((u>3108)&(u<3186),np.where(np.ravel(x)<X[i],15.,4.),np.where((u>4490)&(u<4640),4.5,2.6)));return np.where(d.reshape(np.shape(x))<r.reshape(np.shape(x)),0,C(x,z))
    k['case']+=case_in_plus(k['case'])
    c.C=coroane;c.sat=verde;_scrie(nume,**k);c.sat,c.C=_sat,C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("26",neted=5,cota=cota)
