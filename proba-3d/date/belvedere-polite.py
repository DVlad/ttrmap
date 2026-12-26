"""Date pentru plimbarea 3D de la belvederea din Valea Gaura (s = 0) la Șaua Polițe, pe sub vârful Lancia. Ce e la fel la toate traseele e în comun.py.
Poteca nu e pe hartă: are doar marcaj neoficial. O trasez pe curba de nivel, între capetele știute, și o verific pe ce se vede și în video, și în harta coroanelor:
văiuga cu tufe (140), colțul de pe muchie (380), poienița de sub pârâul uscat (520), valea cu grohotiș (850), pădurea aproape plată (900–1050)."""
from comun import *
import comun
from scipy.ndimage import gaussian_filter
lin=gaussian_filter(comun.dem,1.1) # relieful vede vârfurile copacilor; pentru trasat îl netezesc
def L(x,zz):
    c,r=ti*(LON0+x/KX,LAT0-zz/KY);return float(map_coordinates(lin,[[r-.5],[c-.5]],order=3)[0])
met=lambda lon,lat:np.array([(lon-LON0)*KX,-(lat-LAT0)*KY])
p,sa=met(25.4089,45.4418),met(25.40330,45.44985);y0=L(*p);P=[p];m=0
while np.hypot(*(p-sa))>95:
    g=np.array([L(p[0]+4,p[1])-L(p[0]-4,p[1]),L(p[0],p[1]+4)-L(p[0],p[1]-4)])/8;a=np.hypot(*g)+1e-6;n=g/a
    # muntele e la dreapta mersului; cota cerută coboară întâi spre muchie, apoi aproape la nivel
    d=np.array([n[1],-n[0]])+n*.12*np.clip((np.interp(m,[0,150,420,800,1150],[y0,y0-18,1652,1640,1620])-L(*p))/a,-6,6);p=p+2*d/np.hypot(*d);m+=2;P.append(p)
P=np.array(P)[::12];e=(sa-P[-1])/np.hypot(*(sa-P[-1]));P=np.vstack([P[:-1],P[-1],P[-1]+e*45+[3,0],sa,sa+[-6,-34]])
# belvederea e un colț de iarbă și stâncă ieșit din versant, spre sud-est de potecă
P=np.vstack([P[0]+[34,9],P[0]+[16,7],P[0]+[0,2],P[1:]]);d=dist(P)-dist(P)[1];S_END=d[-1]-24
s=np.arange(-18,d[-1]-1,2.);X=PchipInterpolator(d,P[:,0])(s);Z=PchipInterpolator(d,P[:,1])(s)
o=np.clip((s-40)/40,0,1)*np.clip((S_END-60-s)/40,0,1);nx,nz=np.gradient(X),np.gradient(Z);l=np.hypot(nx,nz);w=o*(1.5*np.sin(s/8.3)+1.1*np.sin(s/3.9+1)) # cârlionți mici, printre copaci
X=gaussian_filter1d(X-nz/l*w,1.6);Z=gaussian_filter1d(Z+nx/l*w,1.6);h=H(X,Z);y=gaussian_filter1d(h,13)
print('lungime',round(S_END,1),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round());print(' '.join(f'{int(a)}:{b:.0f}/{c:.0f}' for a,b,c in zip(s[::20],y[::20],h[::20])))
print('șaua',sa.round(1),'marginile',X.min().round(),X.max().round(),Z.min().round(),Z.max().round())
scrie('belvedere-polite',s0=18,X=X,Z=Z,y=y,rau=None,near=(-900,-1125,137,137),coroane=(-700,-900,130,165),cx=300,poza=(824,824),golul=1870)
