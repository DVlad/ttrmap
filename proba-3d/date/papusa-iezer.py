"""Date pentru plimbarea 3D pe culmea Păpușa – Bătrâna – Vf. Roșu – Iezer: de la Vf. Păpușa (s = 0) la Vf. Iezerul Mare, pe banda roșie. Ce e la fel la toate traseele e în comun.py."""
ORIGINE=(25.0065,45.4865)
from comun import *
from scipy.spatial import cKDTree
# al doilea vârf din dreapta Iezerului: grila de 90 m a munților de departe îi retează piramida (43:32)
c,r=np.meshgrid(np.arange(dem.shape[1])+.5,np.arange(dem.shape[0])+.5);lo,la=(~ti)*(c,r);m=np.hypot((lo-LON0)*KX+4866,-(la-LAT0)*KY-3254);dem+=10*np.exp(-(m/55)**2)-7*np.exp(-((m-125)/45)**2)
Q=linie(286,masiv='iezer')[::-1];q=dist(Q);ia=lambda a,b:Q[(q>=a)&(q<=b)]
# în video se merge și pe unde banda roșie ocolește pe dedesubt: de pe Vf. Păpușa drept la potecă, pe creasta cu lespezi de după Spintecătura Păpușii, peste piscul dinaintea Bătrânei și pe Vf. Bătrâna; bucățile astea sunt trase pe firul crestei. Între Vf. Roșu și Iezer se lasă poteca de pe versant și se urcă pe muchie: la 44:42 Iezerul se ascunde după cocoașă, la 44:55 apare iar, la 45:02 și la 45:18–45:50 se văd amândouă părțile
P=np.vstack([[(4252,-2064),(4205,-2050),(4150,-2042),(4100,-2050),(4066,-2072)],ia(362,890),[(3800,-2112),(3735,-2114),(3670,-2106),(3600,-2104),(3530,-2100),(3450,-2085)],ia(1385,4470),
  [(690,-1185),(600,-1165),(500,-1120),(400,-1040),(300,-960),(200,-938),(100,-960),(0,-1000),(-87,-1015),(-160,-1035),(-225,-1085),(-275,-1160),(-325,-1250),(-385,-1330),(-440,-1345),(-520,-1320),(-610,-1265)],ia(6340,11505),
  [(-4226,1768),(-4206,1788),(-4186,1806),(-4171,1828),(-4163,1848),(-4167,1869),(-4174,1889),(-4175,1911),(-4167,1931),(-4158,1951),(-4152,1971),(-4149,1990),(-4146,2010),(-4141,2030),(-4133,2052),(-4122,2074),(-4111,2096),(-4104,2118),(-4097,2140),(-4078,2175)]])
d=dist(P);i=np.r_[True,np.diff(d)>1];P,d=P[i],dist(P[i])
e=(P[0]-P[1])/d[1];f=(P[-1]-P[-2])/(d[-1]-d[-2]);L=d[-1];P=np.vstack([P[0]+e*30,P,P[-1]+f*30]);d=dist(P)-30
s=np.arange(-20,L+20,2.);X=gaussian_filter1d(PchipInterpolator(d,P[:,0])(s),3);Z=gaussian_filter1d(PchipInterpolator(d,P[:,1])(s),3);h=H(X,Z);y=gaussian_filter1d(h,9);tr=lambda a,b,v:(lambda k:k*k*(3-2*k))(np.clip((v-a)/(b-a),0,1));y=y+4*tr(11440,11550,s) # relieful de 30 m retează vârful: Iezerul Mare are 2.462 m, nu 2.458
print('lungime',round(L,1),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round())
for n,lo,la in (('Vf. Păpușa',25.06095,45.50507),('Vf. Bătrâna',25.00178,45.4984),('Vf. Roșu',24.95234,45.4759),('Vf. Iezerul Mare',24.95428,45.46701)):
    a=np.hypot(X-(lo-LON0)*KX,Z+(la-LAT0)*KY);k=a.argmin();print(n,'la metrul',int(s[k]),'și',a[k].round(),'m de linie, cota',y[k].round())
print(' '.join(f'{int(a)}:{b:.0f}' for a,b in zip(s[10::50],y[10::50])))
# din poza de la 30 august: ce e alb e grohotiș și lespezi de șist la zi
SX,SZ,SL,SM=-5000,-2800,10000,5700;poza=sat(SX,SZ,SL,SM,SL//5,SM//5).astype(float);lum=poza.mean(-1)
def din(a):return lambda x,z:map_coordinates(a,[(z-SZ)/5-.5,(x-SX)/5-.5],order=1,mode='nearest')
lumina,rosu,albastru=din(lum),din(poza[...,0]),din(poza[...,2])
# fața dinspre miazănoapte a pintenului de după Spintecătura Păpușii stă în umbră în poză, dar în video e plină de grohotiș de la jumătate în jos (4:45–5:05)
def pinten(x,z):
    j=np.interp(x,[3400,3560,3700,3790,3850],[-2172,-2146,-2136,-2126,-2116])-26*np.maximum(0,np.sin(x*.11+1.7*np.sin(x*.043)))**1.5;return np.clip((j-z)/16,0,1)*np.clip((x-3380)/60,0,1)*np.clip((3830+(z+2150)*.3-x)/14,0,1)*np.clip((z+2330)/40,0,1)
# pe Vf. Roșu și în căldarea de sub el, lespezile stau printre smocuri de iarbă: în poză ies cenușii, nu albe (36:50, 42:36)
def rosul(x,z):return np.clip((-3450-x)/150,0,1)*np.clip((z-450)/150,0,1)*np.clip((2700-z)/150,0,1)
# lângă potecă, unde filmul arată iarbă cu lespezi răzlețe, nu grohotiș: coborârea spre Spintecătura Păpușii (4:20–5:10), Vf. Roșu (40:30), versantul (44:00), muchia și urcușul pe Iezer (45:30–46:00): [de la, până la, cât rămâne, până la câți metri de linie]
RAR=[(512,735,.05,26),(10440,10580,.45,34),(10780,10835,.2,16),(10870,11110,.3,20),(11325,11368,.1,14),(11380,11480,.45,16)]
def rarit(x,z):
    k=np.ones(np.shape(x));q=np.c_[np.ravel(x),np.ravel(z)]
    for a,b,f,r in RAR:
        i=(s>=a)&(s<=b);m=cKDTree(np.c_[X[i],Z[i]]).query(q,distance_upper_bound=r)[0].reshape(np.shape(x));k=k*(1-(1-f)*np.clip((r-np.minimum(m,r))/(r*.45),0,1))
    return k
# muchia dintre Vf. Roșu și Iezerul Mare: peste cocoașă, prin șa și sus pe piramidă. Relieful de 30 m o face spinare rotundă, în film e muchie, cu versanți drepți din ea (43:26–46:20)
M=np.array([(-4215,1712),(-4178,1760),(-4169,1805),(-4160,1850),(-4164,1900),(-4159,1945),(-4147,1980),(-4130,2015),(-4118,2055),(-4100,2085),(-4092,2120),(-4085,2165)],float);mk=dist(M);MZ=np.arange(0,mk[-1],2.);MX,MZ=np.interp(MZ,mk,M[:,0]),np.interp(MZ,mk,M[:,1]);arb=cKDTree(np.c_[MX,MZ])
def deMuchie(x,z):
    d,i=arb.query(np.c_[np.ravel(x),np.ravel(z)]);d,i=d.reshape(np.shape(x)),i.reshape(np.shape(x));return d,MZ[i],x>MX[i]
def taie(x,z,y):
    d,mz,est=deMuchie(x,z);k=tr(1712,1790,mz)*tr(2330,2200,z);jos=np.where(est,4+7*tr(1860,1900,mz)*tr(2010,1960,mz),6)
    return y-k*jos*tr(6,46,d)*np.where(est,tr(150,70,d),tr(260,120,d))
# versantul dinspre apus al muchiei e pajiște cu pietre răzlețe, nu grohotiș (43:44–44:16)
def pajiste(x,z):d,mz,est=deMuchie(x,z);return 1-.8*~est*tr(1700,1780,mz)*tr(230,130,d)
def piatra(x,z):
    l,r,a=lumina(x,z),rosu(x,z),albastru(x,z);k=rosul(x,z);return np.maximum(((l-100+14*k)/(70-12*k))*(a>(.62-.05*k)*r)*rarit(x,z)*pajiste(x,z),.85*pinten(x,z))
print('lumina lângă potecă',np.percentile(lumina(X,Z),[5,25,50,75,95]).round(),'albastru/roșu',np.percentile(albastru(X,Z)/rosu(X,Z),[5,50,95]).round(2),'piatră pe potecă la',' '.join(str(int(a)) for a in s[::10][piatra(X,Z)[::10]>.25]))

scrie('papusa-iezer',s0=20,X=X,Z=Z,y=y,rau=None,near=(-4960,-2900,498,291),coroane=(-4700,-2600,940,510),cx=0,poza=(1800,1050),golul=1790,piatra=piatra,taie=taie,lung=True,far=(12000,267),vopsit=lambda x,z:.8*pinten(x,z))
