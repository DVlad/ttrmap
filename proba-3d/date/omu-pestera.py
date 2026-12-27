"""Date pentru plimbarea 3D de la Vârful Omu (s = 0) la Telecabina Peștera, pe Culmea Doamnele. Ce e la fel la toate traseele e în comun.py."""
ORIGINE=(25.446,45.418)
from comun import *
# în video se merge pe creastă, nu peste tot pe marcaj: peste Bucura Dumbravă și Găvanele, pe Vârful Doamnele și pe muchia culmii, până unde intră în punctul roșu.
# Bucățile de pe creastă sunt din potecile hărții (OpenStreetMap); cele fără potecă sunt trase pe muchia din relief, după video.
PR=linie(115)[::-1]  # punctul roșu, de la Șaua Doamnele în jos, până la drumul din Valea Ialomiței
SUS=np.array([(808,-3030),(795,-3017),(782,-3004),(768,-2990),(753,-2969),(725,-2943),(709,-2925),(703,-2911),(697,-2891),(684,-2878),(672,-2853),(653,-2819),(643,-2800),(628,-2775),(612,-2750),(598,-2735),(589,-2714),(575,-2700),(562,-2684),(557,-2662),(541,-2640),(529,-2624),(517,-2608),(500,-2590),(484,-2571),(474,-2557),
 # creasta de la Găvanele la vest, pe lângă buza dinspre Valea Gaura
 (452,-2542),(428,-2533),(402,-2525),(375,-2514),(350,-2504),(325,-2497),(300,-2486),(280,-2473),(262,-2461),
 # banda roșie, pe sub stâncile albe, până pe creastă
 (225,-2443),(184,-2422),(150,-2400),(119,-2380),(95,-2361),(66,-2352),(16,-2361),(-16,-2367),(-39,-2373),(-62,-2375),(-109,-2372),(-135,-2364),(-157,-2350),(-180,-2336),(-219,-2317),(-255,-2280),(-291,-2244),(-330,-2208),(-365,-2174),(-388,-2154),(-396,-2168),(-394,-2195),(-391,-2224),
 # de pe Vârful Doamnele la sud, pe muchie, cu marginea abruptă la stânga
 (-399,-2205),(-411,-2170),(-416,-2130),(-420,-2080),(-424,-2020),(-428,-1960),(-436,-1900),(-446,-1840),(-456,-1780),(-464,-1720),(-474,-1660),(-486,-1600),(-498,-1540),(-512,-1480),(-532,-1420),(-556,-1360),(-582,-1300),(-606,-1245),(-634,-1190),(-664,-1140),(-690,-1095)],float)
i0=int(np.argmax(PR[:,1]>-1062));i1=int(np.argmax(PR[:,1]>1160))
JOS=np.array([(-288,1146),(-289,1154),(-286,1160.5),(-280.5,1166.5),(-275.5,1172),(-271,1178),(-267,1190),(-264.5,1205),(-265,1222),(-266,1246),(-272,1270),(-283,1296),(-294,1318),(-298,1345),(-300,1390),(-302,1440),(-303,1490),(-300,1530),(-301,1557),(-307,1580),(-313,1605),(-310,1660),(-306,1713),(-299,1737),(-301,1750),(-314,1770),(-328,1791),(-341,1799),(-350,1812),(-352,1830),(-348,1841),(-336,1846),(-324,1860),(-313,1872),(-312,1935),(-314,2001),(-306,2030),(-298,2061),(-305,2093),(-306,2126),(-312,2140),(-311,2171),(-320,2200),(-315,2216),(-309,2237),(-297,2262),(-290,2284),(-294,2300),(-300,2316)],float)
P=np.vstack([SUS,PR[i0:i1],JOS]);d=dist(P);L=d[-1]
f0=P[0]+(P[0]-P[1])/d[1]*24;P=np.vstack([f0,P,P[-1]+(P[-1]-P[-2])/(d[-1]-d[-2])*20]);d=np.r_[-24,d,L+20]
s=np.arange(-20,d[-1]-1,2.);X=gaussian_filter1d(PchipInterpolator(d,P[:,0])(s),1.6);Z=gaussian_filter1d(PchipInterpolator(d,P[:,1])(s),1.6);h=H(X,Z)
# cota: pe creastă doar netezire; de la capătul platoului în jos coboară aproape tot timpul, iar relieful de 30 m taie colțurile și vede vârfurile copacilor
la=lambda x,z:float(s[np.argmin(np.hypot(X-x,Z-z))]);PL,PU,DR=la(-812,215),la(-284,1158),la(-313,1872)
neted=gaussian_filter1d(h,7);c=gaussian_filter1d(.8*gaussian_filter1d(iso(h),5)+.2*gaussian_filter1d(h,9),5)
k=np.clip((s-PL+30)/60,0,1);y=neted*(1-k)+c*k;y=gaussian_filter1d(y,2)+4.2*np.exp(-(np.maximum(s,0)/34)**2)  # la cabană relieful de 30 m taie marginea platoului
print('lungime',round(L,1),'platoul până la',PL,'puntea',PU,'pădurea de la',DR,'dem vs poteca',np.abs(y-h).max().round(1),'panta max',np.degrees(np.arctan(np.abs(np.gradient(y,2)))).max().round())
for n,x,z in (('Bucura Dumbravă',648,-2808),('Găvanele',484,-2571),('banda roșie',262,-2461),('stâncile albe',66,-2352),('pe creastă',-388,-2154),('Doamnele',-391,-2224),('intră în punctul roșu',-700,-1062),('hornul 1',-802,-405),('hornul 2',-797,-290),('hornul 3',-800,-180),('hornul 4',-803,-60),('hornul 5',-805,15),('serpentina',-725,363),('colțul',-706,490),('capătul piciorului',-490,905),('cotitura',-315,700),('balta 1',-292,1325),('balta 2',-300,1745),('construcția',-309,2237)):print(n,la(x,z),end=' | ')
print();print(' '.join(f'{int(a)}:{b:.0f}/{c:.0f}' for a,b,c in zip(s[::40],y[::40],h[::40])));print('marginile',X.min().round(),X.max().round(),Z.min().round(),Z.max().round())

# Ialomița, sub punte: firul din OpenStreetMap, mutat cu câțiva metri ca să treacă drept pe sub ea
RP=np.array([(-190,1002),(-197,1017),(-206,1040),(-216,1058),(-232,1078),(-247,1100),(-259,1128),(-269,1152),(-280.5,1167),(-293,1184),(-306,1206),(-322,1230),(-352,1252),(-392,1270),(-442,1289),(-466,1311)],float);rd=dist(RP);rt=np.arange(0,rd[-1],4.)
rx=gaussian_filter1d(PchipInterpolator(rd,RP[:,0])(rt),1);rz=gaussian_filter1d(PchipInterpolator(rd,RP[:,1])(rt),1);pp=int(np.argmin(np.hypot(X+280.5,Z-1167)));rk=int(np.argmin(np.hypot(rx+280.5,rz-1167)))
ry=gaussian_filter1d(iso(H(rx,rz)-1.5),3);ry=ry-(ry[rk]-(y[pp]-2.3))*np.exp(-((rt-rt[rk])/70)**2);ry=gaussian_filter1d(iso(ry),1.5);print('puntea: s',s[pp],'cota potecii',y[pp-8:pp+9:2].round(1),'apa',ry[rk-6:rk+7:2].round(1),'relief',H(X[pp-8:pp+9:4],Z[pp-8:pp+9:4]).round(1))
# din poza de la 30 august: ce e verde închis sus în gol e jnepeniș (fără umbra pereților dinspre nord), ce e alb-cenușiu e stâncă la zi
SX,SZ,SL,SM=-1500,-3700,2800,6800;pz=sat(SX,SZ,SL,SM,SL//5,SM//5).astype(float)
def din(a):return lambda x,z:map_coordinates(a,[(z-SZ)/5-.5,(x-SX)/5-.5],order=1,mode='nearest')
lumina,minim=din(pz.mean(-1)),din(pz.min(-1));rng=np.random.default_rng(5)
kp=cKDTree(np.c_[X,Z])
def langa(x,z,l,r0,r1):
    d,i=kp.query(np.stack([x,z],-1));v=np.zeros(x.shape)
    for a,b in l:v=np.where((s[i]>a)&(s[i]<b),np.maximum(v,np.clip((r1-d)/(r1-r0),0,1)),v)
    return v
# unde în video, chiar lângă potecă, sunt pereți sau iarbă, nu tufe
FARA_TUFE=[(3540,4170),(4452,4520),(4552,4615),(4640,4700)]
def jnepeni(x,z):return (langa(x,z,FARA_TUFE,14,15)<.5)&(lumina(x,z)+rng.normal(0,3,x.shape)<44)&(H(x,z,1)>1750)&(z>-950)
# unde în video, lângă potecă, e doar iarbă: [de la, până la metrul]
FARA=[(-20,60),(1096,1600)]
def piatra(x,z):return .8*((minim(x,z)-70)/70)*np.clip((H(x,z,1)-1690)/40,0,1)*(1-langa(x,z,FARA,50,75))
def taie(x,z,h):
    # colțul cu perete: relieful de 30 m umple râpa din dreapta potecii, care în video cade abrupt
    # hornurile din stânga (39:35-43:20) se deschid spre vale; relieful de 30 m le astupă
    for zc,g in ((-405,10),(-290,15),(-180,14),(-62,14),(8,12)):h=h-g*np.exp(-((x+746)/22)**2-((z-zc)/15)**2)
    # și aproape că nu vede colțul întunecat de pe creastă, de deasupra benzii roșii (11:48)
    h=h+13*np.exp(-((x-209)/23)**2-((z+2465)/20)**2)
    return h-13*np.exp(-((x+745)/26)**2-((z-447)/30)**2)-9*np.exp(-((x+752)/28)**2-((z-487)/30)**2)
scrie('omu-pestera',s0=20,X=X,Z=Z,y=y,rau=(rx,rz,ry),near=(-1500,-3700,141,341),coroane=(-1350,-3560,266,640),cx=0,poza=(1024,1536),golul=1800,jnepeni=jnepeni,piatra=piatra,taie=taie,lung=True,far=(12000,267))
