"""Date pentru plimbarea 3D de la crucea roșie de sub Șaua Polițe (s = 0, stâlpul cu săgeata „Șimon”), pe Muchia Noaghia, până la șaua cu drum de deasupra Șimonului. Ce e la fel la toate traseele e în comun.py.
Pe harta aplicației, crucea albastră dintre Polițe și drumul forestier (primii 1.850 m ai liniei) nu trece pe unde merge omul din video. Bucata aceea e trasată de mine, pe ce se vede deodată
în video (pe ce parte e muntele, poienile, drumul), în harta coroanelor și în satelit; e bună la câteva zeci de metri. De la șaua cu drum în jos e linia de pe hartă."""
ORIGINE=(25.3825,45.4659)
from comun import *
import comun
from scipy.ndimage import gaussian_filter
sus=[(1442,1508),(1413,1469),(1385,1428),(1320,1412),(1250,1405),(1180,1405),(1110,1410),(1050,1418),(1000,1425),(930,1410),(905,1365),(865,1320),(820,1285),(778,1266),(759,1240),(757,1212),(765,1170),(765,1130),(740,1085),(690,1055),(620,1010),(575,970),(545,925),
     (540,880),(515,830),(498,785),(495,720),(480,692),(440,690),(385,692),(345,699),(310,698),(284,679),(240,641),(195,510),(140,450),(125,375),(60,305)]
harta=linie(134,(25.39459,45.45738));dh=dist(harta);jos=np.vstack([PchipInterpolator(dh,harta[:,k])(np.arange(1850,dh[-1]+.1,6)) for k in (0,1)]).T
P=np.vstack([sus,jos]);f=(P[-1]-P[-2])/np.hypot(*(P[-1]-P[-2]));P=np.vstack([P,P[-1]+f*26]);d=dist(P);S0=d[2];d=d-S0;L=d[-1]-26
s=np.arange(-60,d[-1]-1,2.);X=gaussian_filter1d(PchipInterpolator(d,P[:,0])(s),3);Z=gaussian_filter1d(PchipInterpolator(d,P[:,1])(s),3)
o=np.clip((s-20)/40,0,1)*np.clip((1560-s)/40,0,1);nx,nz=np.gradient(X),np.gradient(Z);l=np.hypot(nx,nz);w=o*(1.7*np.sin(s/9.1)+1.2*np.sin(s/4.3+1)+2.2*np.sin(s/23+2)) # printre copaci poteca nu merge drept
X=gaussian_filter1d(X-nz/l*w,1.6);Z=gaussian_filter1d(Z+nx/l*w,1.6)
# relieful de 30 m vede coroanele: scad cam jumătate din înălțimea pădurii
CX0,CZ0,CN,CM=-1500,-1500,350,345
xx,zz=np.meshgrid(CX0+5+10.*np.arange(CN),CZ0+5+10.*np.arange(CM));cor=gaussian_filter(np.mean([C(xx+a,zz+b).astype(float) for a in (-3,0,3) for b in (-3,0,3)],0),1.6)
def coroane(x,z):
    e=np.minimum.reduce([x-CX0,CX0+CN*10-x,z-CZ0,CZ0+CM*10-z]);return .5*map_coordinates(cor,[(z-CZ0)/10-.5,(x-CX0)/10-.5],order=1,mode='nearest')*np.clip((e-40)/200,0,1)
h=H(X,Z)-coroane(X,Z);y=gaussian_filter1d(h,12);y1=gaussian_filter1d(h,24);k=np.clip((s-1600)/60,0,1)*np.clip((2200-s)/60,0,1);y=y*(1-k)+y1*k # drumul coboară fără trepte
# de la șaua cu drum în jos coboară tot timpul
i=np.nonzero(s>=2150)[0];g=h.copy();g[i]=.75*iso(gaussian_filter1d(h,4)[i])+.25*h[i];y2=gaussian_filter1d(g,9);k=np.clip((s-2130)/60,0,1);y=y*(1-k)+y2*k
print('lungime',round(L,1),'S0',round(S0,1),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round(),'abatere',np.abs(y-h).max().round(1))
print(' '.join(f'{int(a)}:{b:.0f}/{c:.0f}' for a,b,c in zip(s[::25],y[::25],h[::25])));print('marginile',X.min().round(),X.max().round(),Z.min().round(),Z.max().round())
# harta coroanelor e mai veche decât filmul: unde se văd doborâtura, poienițele cu trunchiuri frânte și coasta cu molizi rari, las doar o parte din arbori: [de la, până la, până la câți metri de potecă, cât rămâne]
kt=cKDTree(np.c_[X,Z]);plin=C
def C(x,z):
    c=plin(x,z);dd,k=kt.query(np.c_[x.ravel(),z.ravel()],distance_upper_bound=60);ok=np.isfinite(dd);m=s[np.where(ok,k,0)];a,b=np.floor(x.ravel()/6).astype(np.int64),np.floor(z.ravel()/6).astype(np.int64);sorti=((a*73856093)^(b*19349663))%1000/1000.;gata=np.zeros(dd.shape,bool)
    for de,la,raza,cat in RARIT:gata|=ok&(m>de)&(m<la)&(dd<raza*(.75+.5*sorti))&(sorti>cat)
    return np.where(gata.reshape(c.shape),0,c)
comun.C=C;RARIT=((486,562,45,.18),(692,742,30,.1),(918,992,30,.4),(1404,1530,45,.26),(1530,1628,50,.12),(1628,1766,14,.5),(1970,2130,22,.4))
comun.u='/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/35/T/LL/2024/4/S2A_35TLL_20240409_0_L2A/TCI.tif' # aprilie, ca în film: iarbă uscată, fagi goi
# unde filmul arată versantul mai abrupt sau pe altă parte decât relieful de 30 m: [de la, până la, muntele la stânga (1) sau la dreapta (-1), cât urcă și cât coboară la metru]
VERSANTI=((596,692,-1,.36,.38),(690,748,-1,.52,.42),(1060,1116,-1,.36,.42),(1204,1268,-1,.32,.32),(1410,1532,-1,.24,.24),(1890,2112,-1,.34,.4),(2570,2770,-1,.5,.56),(3230,3520,-1,.38,.55))
def taie(x,z,q):
    q=q-coroane(x,z)
    for a,b,parte,ps,pj in VERSANTI:
        i=np.nonzero((s>=a-20)&(s<=b+20))[0];dx,dz=x[...,None]-X[i],z[...,None]-Z[i];e=np.hypot(dx,dz);k=e.argmin(-1);d_=e.min(-1);t=i[k];tx,tz=np.gradient(X)[t],np.gradient(Z)[t];l=np.hypot(tx,tz)
        stg=(np.take_along_axis(dx,k[...,None],-1)[...,0]*tz-np.take_along_axis(dz,k[...,None],-1)[...,0]*tx)/l/np.maximum(d_,1e-6)*parte # +1 = drept spre munte
        cat=np.clip((s[t]-a+20)/30,0,1)*np.clip((b+20-s[t])/30,0,1)*np.clip((np.abs(stg)-.25)/.4,0,1)*np.clip((95-d_)/45,0,1);y0=y[t]-E0;plan=np.where(stg>0,np.maximum(q,y0+ps*np.minimum(d_,45)),np.minimum(q,y0-pj*np.minimum(d_,55)-.3*np.maximum(d_-55,0)))
        q=q+(plan-q)*cat
    return q
scrie('noaghia-simon',s0=60,X=X,Z=Z,y=y,rau=None,near=(-1530,-1530,241,240),coroane=(CX0,CZ0,CN,CM),cx=0,poza=(1100,1096),taie=taie)
