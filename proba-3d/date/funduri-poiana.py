"""Date pentru plimbarea 3D de la ramificația din Șaua Funduri (s = 0), pe la Refugiul Funduri, la răscrucea dintre Poiana Funduri și Poiana Grind. Ce e la fel la toate traseele e în comun.py.
dem.npz e decupat cu 23 km în jur: din poieni se văd Iezerul la apus și Bucegii la răsărit."""
ORIGINE=(25.2073,45.4988)
from comun import *
import comun
from scipy.ndimage import gaussian_filter,zoom
# pe hartă: crucea roșie de la ramificație la refugiu și mai departe, apoi triunghiul albastru cu punct roșu, la vale
a=linie(15,(25.19582,45.49714),'craiului')[::-1];b=linie(95,(25.21929,45.50054),'craiului')[::-1]
k=np.hypot(*(b-a[-1]).T).argmin();P=np.vstack([a,b[k+1:]]);P=P[np.r_[True,np.diff(dist(P))>.5]]
# înainte de ramificație se vine pe creastă, dinspre nord-est, pe punctul roșu
P=np.vstack([P[0]+[17,-23],P[0]+[4,-9],P]);S0=dist(P)[2];f=(P[-1]-P[-2])/np.hypot(*(P[-1]-P[-2]));P=np.vstack([P,P[-1]+f*24]);d=dist(P)-S0;L=d[-1]-24
# la cotul de la stâlpul cu săgeată harta lipește cele două brațe; le depărtez cu 2–3 m, cât se văd în video
P=np.c_[PchipInterpolator(d,P[:,0])(np.arange(-24,d[-1],1.)),PchipInterpolator(d,P[:,1])(np.arange(-24,d[-1],1.))];q=np.arange(-24,d[-1],1.);T=np.gradient(P,axis=0);T/=np.hypot(*T.T)[:,None]
o=1.6*np.exp(-((q-219)/9)**2)*(q<231)-3*np.exp(-((q-246)/11)**2)*(q>=231);P=P+gaussian_filter1d(o,1.5)[:,None]*np.c_[-T[:,1],T[:,0]];d=np.r_[q[:-1],d[-1]]
s=np.arange(-24,d[-1]-1,2.);X=gaussian_filter1d(PchipInterpolator(d,P[:,0])(s),1.6);Z=gaussian_filter1d(PchipInterpolator(d,P[:,1])(s),1.6)
# relieful de 30 m vede coroanele, nu pământul: scad jumătate din înălțimea pădurii din jur
CS=gaussian_filter(comun.ca.astype('f4'),11)
def C2(x,z,a=CS):
    u,v=wt('EPSG:4326','EPSG:3857',(LON0+x.ravel()/KX).tolist(),(LAT0-z.ravel()/KY).tolist());c,r=ct*(np.array(u),np.array(v));return map_coordinates(a,[r-.5,c-.5],order=1,mode='nearest').reshape(x.shape)
def sol(x,z):return H(x,z)-.5*C2(x,z)
h=sol(X,Z);w=np.clip((s-2230)/60,0,1);y=gaussian_filter1d(gaussian_filter1d(iso(h),5)*(.8-.6*w)+gaussian_filter1d(h,9)*(.2+.6*w),6)
REF=np.array([(25.19613-LON0)*KX,-(45.49809-LAT0)*KY])
print('lungime',round(L,1),'refugiul',REF.round(1),'la s',s[np.hypot(X-REF[0],Z-REF[1]).argmin()],'sol vs poteca',np.abs(y-h).max().round(1),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round())
print(' '.join(f'{int(a)}:{b:.0f}/{c:.0f}' for a,b,c in zip(s[::20],y[::20],h[::20])));print('marginile',X.min().round(),X.max().round(),Z.min().round(),Z.max().round())
# din poza de la 30 august: ce e verde închis sus, în poieni, e molid sau ienupăr, ce e alb e calcar la zi. Harta coroanelor nu vede molizii izolați de aici, așa că îi pun după poză
SX,SZ,SL,SM=-1700,-1000,2100,2000;poza=sat(SX,SZ,SL,SM,SL//5,SM//5).astype(float);lum=poza.mean(-1);rng=np.random.default_rng(7)
def din(a):return lambda x,z:map_coordinates(a,[(z-SZ)/5-.5,(x-SX)/5-.5],order=1,mode='nearest')
lumina,rosu=din(lum),din(poza[...,0])
def sus(x,z):return np.clip((180-x)/60,0,1)*np.clip((H(x,z,1)-1500)/30,0,1) # de la intrarea în pădure în sus
gx,gz=np.meshgrid(np.arange(SX+5,390,4.),np.arange(SZ+5,SZ+SM-5,4.));gx=gx+rng.uniform(-1.6,1.6,gx.shape);gz=gz+rng.uniform(-1.6,1.6,gz.shape)
lu=lumina(gx,gz);deja=C2(gx,gz,gaussian_filter((comun.ca>=3).astype('f4'),6))>.12
sansa=np.interp(lu,[17,21,25,30,38,50,60],[.62,.36,.15,.055,.02,.006,0])*sus(gx,gz)*~deja;ales=rng.random(gx.shape)<sansa
inal=np.interp(H(gx,gz,1),[1500,1700,1900,2050],[12,9.5,7,4])*rng.uniform(.55,1.35,gx.shape);u,v=wt('EPSG:4326','EPSG:3857',(LON0+gx[ales]/KX).tolist(),(LAT0-gz[ales]/KY).tolist());c,r=ct*(np.array(u),np.array(v));ca2=comun.ca.copy()
for i,j,q in zip(r.astype(int),c.astype(int),inal[ales]):ca2[i-1:i+2,j-1:j+2]=np.maximum(ca2[i-1:i+2,j-1:j+2],round(max(4,q)))
# locul din jurul refugiului e liber: copacii de acolo îi ascund ușa
i=(s>=112)&(s<=140);u,v=np.meshgrid(np.arange(-895,-855,1.),np.arange(55,115,1.));gol=np.minimum(np.hypot(u-REF[0],v-REF[1])-9,np.hypot(u[...,None]-X[i],v[...,None]-Z[i]).min(-1)-6)<0
e_,n_=wt('EPSG:4326','EPSG:3857',(LON0+u[gol]/KX).tolist(),(LAT0-v[gol]/KY).tolist());c,r=ct*(np.array(e_),np.array(n_));ca2[r.astype(int),c.astype(int)]=0
# în locuri deschise molizii au crengi până jos: nu stau chiar pe marginea potecii
i=(s<1636)|((s>2094)&(s<2190))|((s>2484)&(s<2576))|(s>2664);pt=cKDTree(np.c_[X[i],Z[i]]);v_,u_=np.nonzero(ca2>=3);e_,n_=~ct*(u_+.5,v_+.5);lo_,la_=wt('EPSG:3857','EPSG:4326',e_.tolist(),n_.tolist());dd=pt.query(np.c_[(np.array(lo_)-LON0)*KX,-(np.array(la_)-LAT0)*KY],distance_upper_bound=9)[0];o=dd<1.5+.2*ca2[v_,u_];ca2[v_[o],u_[o]]=0
comun.ca=ca2;print('molizi puși din poză',ales.sum())
def pete(x,r,prag):q=gaussian_filter(rng.random(x.shape),r);return (q-q.mean())/q.std()>prag
# fața dinspre apus a crestei cade spre Valea Urzicii: în video e calcar gol, cu petice de jneapăn; poza de 10 m le amestecă
def fata(x,z):return np.clip(((H(x+15,z,1)-H(x-15,z,1))/30-.26)/.24,0,1)*np.clip((-845-x)/40,0,1)*np.clip((H(x,z,1)-1640)/60,0,1)
def jnepeni(x,z):return np.where(fata(x,z)>.4,pete(x,3,.55)&(lumina(x,z)<75),(lumina(x,z)+rng.normal(0,5,x.shape)<27)&(sus(x,z)>.5)&pete(x,2,.9)&(x<20))
def piatra(x,z):return np.maximum(((lumina(x,z)-52)/42)*(rosu(x,z)>52)*(sus(x,z)>.3),fata(x,z)*np.clip(.5+(lumina(x,z)-30)/70,.42,.95))
def taie(x,z,q):return q-.5*C2(x,z)

scrie('funduri-poiana',s0=24,X=X,Z=Z,y=y,rau=None,near=(-1650,-930,221,125),coroane=(-1550,-850,310,170),cx=3500,poza=(1320,744),jnepeni=jnepeni,piatra=piatra,taie=taie,far=(17500,351),pozaF=1024)
