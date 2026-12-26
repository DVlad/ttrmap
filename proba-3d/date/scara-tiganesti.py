"""Date pentru plimbarea 3D de pe Vârful Scara (s = 0) la Refugiul Țigănești, pe banda roșie, prin Hornul Țigănești. Ce e la fel la toate traseele e în comun.py."""
from comun import *
P=linie(147,(25.43174,45.44979))
# refugiul stă la vreo 15 m în stânga liniei de pe hartă; ușa lui se uită spre răsărit
REF=np.array([(25.43399-LON0)*KX,-(45.46232-LAT0)*KY]);P=np.vstack([P[:int(np.argmax(P[:,1]<0))],REF+[11,24],REF+[8,10],REF+[5.5,-1]])
d=dist(P);i=np.r_[True,np.diff(d)>1e-6];P,d=P[i],d[i]
e=(P[0]-P[1])/d[1];f=(P[-1]-P[-2])/(d[-1]-d[-2]);P=np.vstack([P[0]+e*30,P,P[-1]+f*24]);d=dist(P)-30;L=d[-1]-24
s=np.arange(-20,d[-1]-1,2.);X=gaussian_filter1d(PchipInterpolator(d,P[:,0])(s),2.4);Z=gaussian_filter1d(PchipInterpolator(d,P[:,1])(s),2.4);h=H(X,Z)
y=gaussian_filter1d(h,8)
print('lungime',round(L,1),'refugiul',REF.round(1),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round());print(' '.join(f'{int(a)}:{b:.0f}' for a,b in zip(s[::10],y[::10])))
# stânca albă din poza de la 30 august; ce e negru acolo e umbra pereților, nu jnepeniș
SX,SZ,SL,SM=-800,-600,1500,2500;poza=sat(SX,SZ,SL,SM,SL//5,SM//5).astype(float);lum=poza.mean(-1)
def din(a):return lambda x,z:map_coordinates(a,[(z-SZ)/5-.5,(x-SX)/5-.5],order=1,mode='nearest')
lumina,rosu=din(lum),din(poza[...,0])
def piatra(x,z):return ((lumina(x,z)-108)/75)*(rosu(x,z)>98)
print('lumina',np.percentile(lum,[1,5,10,25,50,75,90,95,99]).round())
scrie('scara-tiganesti',s0=20,X=X,Z=Z,y=y,rau=None,near=(-1050,-700,137,185),coroane=(-700,-450,125,215),cx=0,poza=(550,740),golul=1790,piatra=piatra)
