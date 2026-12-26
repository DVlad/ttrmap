"""Date pentru plimbarea 3D pe Jepii Mari (Drumul Urlătorilor): de la Cantonul Jepi (s = 0) la Bușteni, pe triunghiul albastru. Ce e la fel la toate traseele e în comun.py."""
from comun import *
# pe hartă: triunghiul albastru de la Babele la drumul spre Cascada Urlătoarea, luat de la canton în jos, apoi bucata comună până la Bușteni
sus=linie(228)[::-1];jos=linie(18,(25.51905,45.40303));dj=dist(sus);CANTON=800
P=np.vstack([sus,jos[1:]]);i=np.r_[True,dist(P)[1:]-dist(P)[:-1]>.5];P=P[i];d=dist(P)-CANTON;L=d[-1]
f=(P[-1]-P[-2])/(d[-1]-d[-2]);P=np.vstack([P,P[-1]+f*24]);d=np.r_[d,L+24]
s=np.arange(-60,d[-1]-1,2.);X=gaussian_filter1d(PchipInterpolator(d,P[:,0])(s),1.4);Z=gaussian_filter1d(PchipInterpolator(d,P[:,1])(s),1.4);h=H(X,Z)
# cota: coboară aproape tot timpul; relieful de 30 m vede vârfurile copacilor și taie colțurile, așa că ce urcă scurt pe el e mai mult greșeala lui
y=gaussian_filter1d(.8*gaussian_filter1d(iso(h),5)+.2*gaussian_filter1d(h,11),6)
print('lungime',round(L,1),'drumul comun de la',round(dj[-1]-CANTON,1),'dem vs poteca',np.abs(y-h).max().round(1),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round())
print(' '.join(f'{int(a)}:{b:.0f}/{c:.0f}' for a,b,c in zip(s[::20],y[::20],h[::20])));print('marginile',X.min().round(),X.max().round(),Z.min().round(),Z.max().round())
# jnepenii: în poza de la 30 august ce e verde închis sus, la canton, e jnepeniș
SX,SZ,SL,SM=-1000,200,1100,1100;lum=sat(SX,SZ,SL,SM,SL//5,SM//5).astype(float).mean(-1);rng=np.random.default_rng(5)
def jnepeni(x,z):return (map_coordinates(lum,[(z-SZ)/5-.5,(x-SX)/5-.5],order=1,mode='nearest')+rng.normal(0,4,x.shape)<52)&(H(x,z,1)>1858)
print('lumina',np.percentile(lum,[1,5,10,25,50,75,90,95,99]).round())
# în video, sub zona cu cabluri versantul cade drept, fără trepte; relieful de 30 m îl face pe alocuri treaptă: [de la, până la, cât cade la metru, până la câți metri]
def taie(x,z,q):
    for a,b,panta,lung in ((548,728,1.02,55),(838,946,.95,60)):
        i=np.nonzero((s>=a-30)&(s<=b+30))[0];dx,dz=x[...,None]-X[i],z[...,None]-Z[i];e=np.hypot(dx,dz);k=e.argmin(-1);d_=e.min(-1);t=i[k]
        tx,tz=np.gradient(X)[t],np.gradient(Z)[t];l=np.hypot(tx,tz);vale=(-np.take_along_axis(dx,k[...,None],-1)[...,0]*tz+np.take_along_axis(dz,k[...,None],-1)[...,0]*tx)/l/np.maximum(d_,1e-6) # +1 = drept în dreapta mersului
        cat=np.clip((s[t]-a+30)/30,0,1)*np.clip((b+30-s[t])/30,0,1)*np.clip((vale-.3)/.4,0,1)*(d_>6)*np.clip((lung+45-d_)/45,0,1);jos=y[t]-E0-panta*np.minimum(d_,lung)-.45*np.maximum(d_-lung,0);q=np.where(jos<q,q+(jos-q)*cat,q)
    return q
scrie('jepii-mari',s0=60,X=X,Z=Z,y=y,rau=None,near=(-1005,-1800,171,201),coroane=(-900,-1610,219,260),cx=300,poza=(824,968),golul=1885,jnepeni=jnepeni,taie=taie)
