"""Date pentru plimbarea 3D de la Refugiul Șaua Bătrâna (s = 0) la Refugiul Șaua Strunga, pe banda roșie. Ce e la fel la toate traseele e în comun.py."""
from comun import *
P=np.vstack([linie(9,(25.40979,45.42181)),linie(130,(25.41237,45.41931))[1:]])
# în video se merge drept la refugiu, care stă la vreo 40 m sub linia de pe hartă
REF=np.array([(25.4089-LON0)*KX,-(45.39029-LAT0)*KY]);P=np.vstack([P[:int(np.argmax(P[:,1]>1655))],REF+[6,-34],REF+[-8.5,-9],REF+[-9.5,3]])
d=dist(P);i=np.r_[True,np.diff(d)>1e-6];P,d=P[i],d[i]
e=(P[0]-P[1])/d[1];f=(P[-1]-P[-2])/(d[-1]-d[-2]);P=np.vstack([P[0]+e*30,P,P[-1]+f*24]);d=dist(P)-30;L=d[-1]-24
s=np.arange(-20,d[-1]-1,2.);X=gaussian_filter1d(PchipInterpolator(d,P[:,0])(s),2.4);Z=gaussian_filter1d(PchipInterpolator(d,P[:,1])(s),2.4);h=H(X,Z)
# poteca taie versantul: linia și relieful de 30 m nu se potrivesc la metru, așa că netezesc gropile și cocoașele scurte
y=gaussian_filter1d(h,9)
print('lungime',round(L,1),'refugiul de la capăt',REF.round(1),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round());print(' '.join(f'{int(a)}:{b:.0f}' for a,b in zip(s[::20],y[::20])))
# din poza de la 30 august: ce e verde închis sus în gol e jnepeniș, ce e alb e calcar la zi
SX,SZ,SL,SM=-800,-2100,1500,4100;poza=sat(SX,SZ,SL,SM,SL//5,SM//5).astype(float);lum=poza.mean(-1)
def din(a):return lambda x,z:map_coordinates(a,[(z-SZ)/5-.5,(x-SX)/5-.5],order=1,mode='nearest')
lumina,rosu=din(lum),din(poza[...,0]);rng=np.random.default_rng(5)
def jnepeni(x,z):return (lumina(x,z)+rng.normal(0,3,x.shape)<44)&(H(x,z,1)>1790)
def piatra(x,z):return ((lumina(x,z)-118)/75)*(rosu(x,z)>105)
print('lumina',np.percentile(lum,[1,5,10,25,50,75,90,95,99]).round())
scrie('batrana-strunga',s0=20,X=X,Z=Z,y=y,rau=None,near=(-950,-2250,121,301),coroane=(-700,-2000,120,395),cx=0,poza=(480,1200),golul=1790,jnepeni=jnepeni,piatra=piatra)
