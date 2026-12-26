"""Date pentru plimbarea 3D pe Brâna Mare a Caraimanului: de la Crucea Eroilor (s = 0) la Cabana Caraiman, unde începe Jepii Mici. Ce e la fel la toate traseele e în comun.py."""
from comun import *
# pe hartă: punct roșu de la joncțiunea de lângă cabană la Cruce, luat invers, apoi cruce albastră până la cabană
sus,jos=linie(62,(25.48619,45.40856))[::-1],linie(227);dj=dist(jos);k=int(np.hypot(*(jos-sus[-1]).T).argmin())
P=np.vstack([sus,jos[(np.arange(len(jos))>k)&(dj<1306+44)]]);cap=dist(sus)[-1]+1306-dj[k] # cap = metrul la care ești la cabană
e=(P[0]-P[1])/np.hypot(*(P[0]-P[1]));P=np.vstack([P[0]+e*30,P]);d=dist(P)-30
s=np.arange(-20,d[-1]-1,2.);X=PchipInterpolator(d,P[:,0])(s);Z=PchipInterpolator(d,P[:,1])(s)
X=gaussian_filter1d(X,1.6);Z=gaussian_filter1d(Z,1.6);h=H(X,Z)
# Linia de pe hartă urcă și coboară cu 50 m peste relieful de 30 m, fiindcă brâul e îngust și taie versantul. În video merge aproape la
# nivel, apoi coboară lin: cota o iau descrescătoare și netezită pe vreo 130 m. La cabană rămâne cea de pe Jepii Mici.
y=gaussian_filter1d(iso(h),32);q=np.clip((s-(cap-90))/60,0,1);q=q*q*(3-2*q);y=y*(1-q)+gaussian_filter1d(h,9)*q
y=gaussian_filter1d(y+12*np.exp(-(np.maximum(s,0)/75)**2),4) # Crucea stă pe un dâmb pe care relieful de 30 m îl taie
print('cabana la',round(cap,1),'poteca până la',s[-1],'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round());print(' '.join(f'{int(a)}:{b:.0f}/{c:.0f}' for a,b,c in zip(s[::20],y[::20],h[::20])))
scrie('brana-mare',s0=20,X=X,Z=Z,y=y,rau=None,near=(-705,-1500,137,137),coroane=(-560,-1300,170,180),cx=300,poza=(824,824),golul=2040)
