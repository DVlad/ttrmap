"""Date pentru plimbarea 3D pe Jepii Mici: poteca, cota ei și râul din Valea Jepilor. Ce e la fel la toate traseele e în comun.py."""
from comun import *
P=linie(227)
S0=1306;d=dist(P)
la=lambda s:np.array([np.interp(s+S0,d,P[:,0]),np.interp(s+S0,d,P[:,1])])
# Serpentina de la secunda 705-735 din video lipsește din OSM (linia merge drept): o pun la loc, în versant.
A,B=la(770),la(812);e=(B-A)/np.hypot(*(B-A));n=np.array([-e[1],e[0]]) # n: spre vale (sud)
serp=[A+e*3+n*1,A+e*5+n*4,A+e*2+n*7,A-e*8+n*9.5,A-e*19+n*12,A-e*24+n*14.5,A-e*23+n*18,A-e*14+n*18.5,A+e*4+n*16,A+e*20+n*11,A+e*34+n*4]
P=np.vstack([P[d<770+S0],[A],serp,[B],P[d>812+S0]]);d=dist(P)
CAPAT=d[-1]-S0;S=np.arange(S0-60,S0+CAPAT-1,2.)
X=PchipInterpolator(d,P[:,0])(S);Z=PchipInterpolator(d,P[:,1])(S)
X=gaussian_filter1d(X,1.2);Z=gaussian_filter1d(Z,1.2);h=H(X,Z);s=S-S0
# cota potecii: descrescătoare (izotonică), apoi netezită
y=h.copy();y[30:]=iso(h[30:]);y=gaussian_filter1d(y,9)
# unde relieful de 30 m nu vede râpa sau treptele, cota o iau din harta curbelor și din video: [metrul, altitudinea - E0]
for PINI in ([(752,None),(768,-164.2),(778,-167.5),(808,-173),(840,-177.5),(872,None)],[(1040,None),(1100,-245),(1147,-254.2),(1180,-257),(1215,-259.5),(1245,-269),(1273,-283),(1310,None)],[(880,None),(920,-203),(975,-216),(1040,None)],[(1780,None),(1820,-480),(1870,-502),(1930,-518),(2010,None)]):
    PINI=[(a,y[(a+60)//2] if b is None else E0+b) for a,b in PINI];q=(s>=PINI[0][0])&(s<=PINI[-1][0]);y[q]=PchipInterpolator(*zip(*PINI))(s[q])
y=np.r_[y[:30],np.minimum.accumulate(gaussian_filter1d(y,2)[30:])]
print('dem vs poteca',np.abs(y-h).max().round(1),'lungime',round(CAPAT),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round())
# râul: din amonte de prima trecere până la capăt, mereu mai jos decât poteca
r=[o[4] for o in json.load(open(W+'apa.json')) if o[3]=='Valea Jepilor'];seg=[np.array(q) for q in r];lan=seg.pop(int(np.argmin([q[:,0].min() for q in seg])))
while seg:
    k=int(np.argmin([min(np.hypot(*(q[0]-lan[-1])),np.hypot(*(q[-1]-lan[-1]))) for q in seg]));q=seg.pop(k)
    if np.hypot(*(q[-1]-lan[-1]))<np.hypot(*(q[0]-lan[-1])):q=q[::-1]
    if np.hypot(*(q[0]-lan[-1]))<60:lan=np.vstack([lan,q[1:]])
lan=lan[np.r_[True,np.hypot(*np.diff(lan,axis=0).T)>.5]];dr=dist(lan);R=np.arange(0,dr[-1],4.)
rx=gaussian_filter1d(PchipInterpolator(dr,lan[:,0])(R),2);rz=gaussian_filter1d(PchipInterpolator(dr,lan[:,1])(R),2)
o=rx<3200;rx,rz,R=rx[o],rz[o],R[o] # atât încape pe 16 biți, în decimetri
# lângă serpentină și până la prima trecere râul stă la cel puțin 15 m sub potecă (pe hartă linia lui e trasă din topor)
q=(s>690)&(s<1105);tinta=rz.copy()
for i in np.nonzero((rx>X[q].min()-20)&(rx<X[q].max()+10))[0]:
    j=q&(np.abs(X-rx[i])<14);tinta[i]=max(rz[i],Z[j].max()+15) if j.any() else rz[i]
rz=rz+gaussian_filter1d(tinta-rz,3)
ry=iso(H(rx,rz))
# la cele trei treceri râul e cu puțin sub potecă; între ele păstrează căderea din relief
tr=[]
for a,b in ((1125,1170),(1255,1295),(2145,2190)):
    j=np.nonzero((s>=a)&(s<=b))[0];e2=np.hypot(X[j][:,None]-rx,Z[j][:,None]-rz);k,i=np.unravel_index(e2.argmin(),e2.shape);tr.append((i,y[j[k]]-.4,int(s[j[k]]),round(float(e2.min()),1)))
ti2=[tr[0][0]-60]+[q[0] for q in tr]+[tr[2][0]+60];ry+=np.interp(np.arange(len(R)),ti2,[0]+[q[1]-ry[q[0]] for q in tr]+[0])
for i in range(len(R)):
    if min(abs(i-q[0]) for q in tr)<3:continue
    e2=np.hypot(X-rx[i],Z-rz[i]);j=int(np.argmin(e2))
    langa=any(a<s[j]<b for a,b in ((1050,1172),(1258,1300),(2070,2260))) # lângă treceri râul e aproape la nivelul potecii, altfel curge într-o râpă
    if e2[j]<(40 if langa else 80): ry[i]=min(ry[i],y[j]-.4-(min(3,.15*max(0,e2[j]-2)) if langa else min(26,.5*max(0,e2[j]-2))))
ry=np.minimum.accumulate(gaussian_filter1d(ry,1.5));i0=tr[0][0];ry[:i0+1]=np.maximum(ry[:i0+1],tr[0][1]+.25*(i0-np.arange(i0+1)))
print('trecerile (metrul, depărtarea):',[q[2:] for q in tr],[round(ry[q[0]]-q[1],1) for q in tr])
e2=np.array([np.hypot(X-a,Z-b).min() for a,b in zip(rx,rz)]);print('unde râul e sub 4 m de potecă:',sorted({int(s[np.hypot(X-rx[i],Z-rz[i]).argmin()]) for i in np.nonzero(e2<4)[0]}))
scrie('jepii-mici',s0=60,X=X,Z=Z,y=y,rau=(rx,rz,ry),near=(-1005,-750,289,121),coroane=(-900,-620,402,152),cx=1500,poza=(864,360))
