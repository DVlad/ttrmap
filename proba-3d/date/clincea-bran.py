"""Date pentru plimbarea 3D din Șaua Țigănești (s = 0, în dreptul refugiului), pe Culmea Clincea, până la baza pârtiei Bran-Zănoaga. Ce e la fel la toate traseele e în comun.py.
Linia e banda roșie de pe hartă până la marginea pârtiei; de la stația de sus a teleschiului omul din video coboară drept, pe drumul de lângă stâlpi, nu pe ocolul de pe hartă: bucata aceea e trasă după satelit."""
ORIGINE=(25.4110,45.4752)
from comun import *
import comun
from scipy.ndimage import gaussian_filter
T=[l['c'] for l in json.load(open(W+'pachete/bucegi-marcaje.json'))['linii']];loc_=lambda a,b:((a-LON0)*KX,-(b-LAT0)*KY)
harta=[]
for a,b in (((25.43174,45.44979),(25.41047,45.47857)),((25.41047,45.47857),(25.4093,45.47201)),((25.38595,45.48896),(25.4093,45.47201)),((25.38488,45.48763),(25.3859,45.48895))):
    c,=[l for l in T if math.dist(l[0],a)<1e-4 and math.dist(l[-1],b)<1e-4];c=c[::-1] if harta and math.dist(c[0],harta[-1])>math.dist(c[-1],harta[-1]) else c;harta+=c
harta=np.array([loc_(a,b) for a,b in harta]);harta=harta[np.r_[True,np.diff(dist(harta))>.5]];dh=dist(harta);R0=1600 # de la capătul liniei, sub Scara, până în dreptul refugiului
px=lambda x,y:loc_(25.384+x/1120*.0115,45.4905-y/1388*.010) # din poza mărită a pârtiei
PARTIE=[px(*q) for q in ((851,1090),(838,1058),(822,1030),(800,1003),(770,972),(735,932),(700,891),(670,853),(640,816),(600,768),(560,720),(530,684),(503,650),(480,616),(462,588),(444,560),(430,540))]
i=np.arange(R0-40,7850,5.);P=np.vstack([np.c_[PchipInterpolator(dh,harta[:,0])(i),PchipInterpolator(dh,harta[:,1])(i)],PARTIE]);d=dist(P)-40;L=d[-1]-24
s=np.arange(-36,d[-1]-1,2.);X=gaussian_filter1d(PchipInterpolator(d,P[:,0])(s),1.8);Z=gaussian_filter1d(PchipInterpolator(d,P[:,1])(s),1.8)
# printre copaci poteca nu merge drept
o=np.clip((s-1840)/60,0,1)*np.clip((5400-s)/60,0,1);nx,nz=np.gradient(X),np.gradient(Z);l=np.hypot(nx,nz);w=o*(.8*np.sin(s/9.1)+.7*np.sin(s/4.3+1)+.9*np.sin(s/23+2));X=gaussian_filter1d(X-nz/l*w,1.6);Z=gaussian_filter1d(Z+nx/l*w,1.6)
# relieful de 30 m vede coroanele, nu pământul: scad jumătate din înălțimea pădurii din jur
NEAR=(-2280,-1900,297,238);CX0,CZ0,CN,CM=-2200,-1800,430,330
e_,n_=np.meshgrid(CX0+5+10.*np.arange(CN),CZ0+5+10.*np.arange(CM));cor=np.mean([C(e_+a,n_+b).astype(float) for a in (-3,0,3) for b in (-3,0,3)],0);cor=gaussian_filter(np.where(H(e_,n_,1)>1890,0,cor),1.6)
def coroane(x,z):
    e=np.minimum.reduce([x-CX0,CX0+CN*10-x,z-CZ0,CZ0+CM*10-z]);return .5*map_coordinates(cor,[(z-CZ0)/10-.5,(x-CX0)/10-.5],order=1,mode='nearest')*np.clip((e-40)/200,0,1)
h=H(X,Z)-coroane(X,Z);kk=lambda a,b,q=60:np.clip((s-a)/q,0,1)*np.clip((b-s)/q,0,1)
# pe creastă doar netezire; pe coborârile lungi coboară tot timpul; urcușul mic de pe la 4.850–5.180 rămâne
y=gaussian_filter1d(h,9)
for a,b in ((130,1020),(1760,4840),(5170,int(s[-1])+80)):
    j=(s>=a-30)&(s<=b+30);q=h.copy();q[j]=.8*iso(gaussian_filter1d(h,4)[j])+.2*h[j];k=kk(a-30,b+30) if b<s[-1] else np.clip((s-a+30)/60,0,1);y=y*(1-k)+gaussian_filter1d(q,8)*k
y=gaussian_filter1d(y,3)
print('lungime',round(L,1),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round(),'abatere',np.abs(y-h).max().round(1))
for n,a,b in (('refugiul',25.43399,45.46232),('săgeata 1',25.41047,45.47857),('săgeata 2',25.4093,45.47201)):u,v=loc_(a,b);k=np.hypot(X-u,Z-v).argmin();print(n,s[k],round(u,1),round(v,1),end=' | ')
print();print(' '.join(f'{int(a)}:{b:.0f}/{c:.0f}' for a,b,c in zip(s[18::50],y[18::50],h[18::50])));print('marginile',X.min().round(),X.max().round(),Z.min().round(),Z.max().round())
# din poza de la 30 august: ce e verde închis sus în gol e jneapăn sau ienupăr, ce e alb e calcar la zi
SX,SZ,SL,SM=-300,-1300,2700,3000;pz=sat(SX,SZ,SL,SM,SL//5,SM//5).astype(float)
def din(a):return lambda x,z:map_coordinates(a,[(z-SZ)/5-.5,(x-SX)/5-.5],order=1,mode='nearest')
lumina,minim=din(pz.mean(-1)),din(pz.min(-1));rng=np.random.default_rng(5);kp=cKDTree(np.c_[X,Z])
def langa(x,z,l,r0,r1):
    d,i=kp.query(np.stack([x,z],-1));v=np.zeros(x.shape)
    for a,b in l:v=np.where((s[i]>a)&(s[i]<b),np.maximum(v,np.clip((r1-d)/(r1-r0),0,1)),v)
    return v
sus=lambda x,z:np.clip((H(x,z,1)-1800)/40,0,1)*np.clip((x-SX)/60,0,1)
# unde în video, chiar lângă potecă, e doar iarbă
FARA=[(-40,330),(980,1240),(1300,1420),(1560,1760)]
def jnepeni(x,z):return (langa(x,z,FARA,9,12)<.5)&(lumina(x,z)+rng.normal(0,3,x.shape)<43)&(sus(x,z)>.5)
def piatra(x,z):return .85*((minim(x,z)-66)/60)*sus(x,z)*(1-langa(x,z,[(-40,330),(1330,1800)],40,70))
def taie(x,z,q):return q-coroane(x,z)
C_=comun.C
def fara(x,z): # pe pârtie, stâlpii și firele teleschiului nu sunt arbori
    c=C_(x,z);dd,k=kp.query(np.c_[x.ravel(),z.ravel()],distance_upper_bound=16);ok=np.isfinite(dd);ok&=s[np.where(ok,k,0)]>6250;return np.where(ok.reshape(c.shape),0,c)
comun.C=fara
LODGE=[px(375,462),px(345,446),px(312,440)]
scrie('clincea-bran',s0=36,X=X,Z=Z,y=y,rau=None,near=NEAR,coroane=(CX0,CZ0,CN,CM),cx=0,poza=(1400,1120),golul=1890,jnepeni=jnepeni,piatra=piatra,taie=taie,far=(12000,267),case=[[*LODGE[0],18,11,-20,2,0],[*LODGE[1],22,9,-20,1,0],[*LODGE[2],12,8,-20,1,0]])
