"""UTMB, secțiunea 23: Praz-de-Fort – Champex-Lac. Ce e la fel la toate e în utmb.py.
Linia comună greșea în două locuri, văzute în film; aici se înlocuiesc doar bucățile acelea:
- TALUZ: înainte de Issert drumul face un ocol prin fânaț, dar filmul merge drept, pe poteca de la baza taluzului, pe lângă zidul de piatră seacă;
- STANCA: de la popasul cu zid de piatră harta cobora pe drumul forestier. În film poteca urcă în serpentine, trece pe după stânca mare cu mese și panou (altitudinea 1.411 pe film), apoi coboară lin și iese la șosea.
Punctele sunt în metrii scenei, trase după relieful de 0,8 m (Mapterhorn, z = 16), în care poteca și serpentinele se văd, și potrivite cu filmul: altitudinile, partea pe care e muntele la fiecare serpentină.
Curg două ape, una după alta în același câmp (`rauRupt` în rețetă le desparte): Dranse de Ferret, pe sub podurile de la Praz-de-Fort și Issert, și pârâul de sub puntea din pădure."""
import math
import utmb
LON,LAT=ORIGINE=(7.1231,46.0074);SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
utmb.mijlocul=lambda nr:(LON,LAT) # originea scenei rămâne pe loc
TALUZ=[(399,806),(396,790),(392,768),(384,742),(372,718),(360,697),(349,678),(340,662)]
STANCA=[(-229,-1288),(-236,-1279),(-243,-1267),(-252,-1251),(-266,-1241),(-284,-1228),(-299,-1217),(-311,-1209),(-328,-1206.5),(-345,-1204),(-356,-1204),(-359,-1206.5),(-354,-1210),(-344,-1212.5),(-342,-1215),(-346,-1216),(-362,-1214),(-378,-1213.5),(-381.5,-1215.5),(-376,-1220),(-366,-1226),(-355,-1230),(-353.5,-1232.5),(-358,-1234),(-374,-1236.5),(-392,-1239.5),(-396,-1243),(-394,-1249),(-387,-1254.5),(-377,-1258),(-374,-1262),(-377,-1268),(-385,-1270),(-387,-1272.5),(-381,-1277),(-371,-1281),(-365,-1289),(-360,-1300),(-354,-1313),(-346,-1328),(-339,-1342),(-333,-1360),(-326,-1385),(-323,-1408),(-317,-1429),(-317,-1443),(-321,-1455),(-327,-1463),(-336,-1462),(-341,-1465),(-337,-1476),(-327,-1490),(-318,-1503),(-311,-1518),(-304,-1537),(-300,-1555),(-299.5,-1575),(-298,-1589),(-291,-1600),(-279,-1609),(-274,-1622),(-271,-1637),(-260,-1651),(-246,-1662),(-238,-1674),(-234,-1686),(-231,-1700)]
# [de la, până la (metri în linia comună), ce se pune în loc]
BUCATI=[(1448,1722,TALUZ),(4511,4990,STANCA)]
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    q=veche(nr,*a,**k);K=111320*math.cos(math.radians(LAT))
    for de,la,p in BUCATI:q=[v for v in q if v[1]<de]+[([LON+x/K,LAT-z/111320],de+(la-de)*(i+.5)/len(p)) for i,(x,z) in enumerate(p)]+[v for v in q if v[1]>la]
    L=q[-1][1];return q+[(p,L+m) for p,m in veche('24') if 3<m<60] # dincolo de capăt filmul se oprește: linia merge mai departe pe începutul secțiunii 24, prin parcarea plată, nu drept, pe coastă
utmb.bucata_liniei=bucata_liniei
PODURI=[(56,84),(1786,1806),(3268,3288)] # între capete drumul merge drept, nu coboară în albie
import comun as c
np=c.np
def cota(s,y):
    for a,b in PODURI:i=(s>a)&(s<b);y=np.where(i,np.interp(s,[a,b],np.interp([a,b],s,y)+.3),y)
    return y
def apa(P,jos,cauta,X,Z):
    """O apă din 6 în 6 m, trasă în firul văii (ca la secțiunea 19); numai la poduri are voie să taie drumul."""
    d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x+=o*tz/n;z-=o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;pod=np.any([(s>a)&(s<b) for a,b in PODURI],0);w=c.gaussian_filter1d(np.where((q<8)&~pod,8-q,0),1.2)*1.3
    for j in np.nonzero((w>.1)&~pod)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=w[j]*u/m;z[j]+=w[j]*v/m
    y=c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos;l=q<460;return x[l],z[l],y[l]
_xz=lambda u,v:((6.6+u/utmb.KX0-LON)*c.KX,-(45.68+v/utmb.KY0-LAT)*c.KY)
_ape=[(q[1],np.array([_xz(u,v) for u,v in zip(q[4][::2],q[4][1::2])])) for q in utmb.citeste('osm-2')['w']]
def lega(l):
    """Bucățile din hartă ale unei ape, una după alta, de sus în jos."""
    h=lambda q:c.H(q[[0,-1],0],q[[0,-1],1]);l=[q if h(q)[0]>h(q)[1] else q[::-1] for q in l];return np.vstack(sorted(l,key=lambda q:-h(q)[0]))
_sat=c.sat
def verde(*a):
    """Poza e din august, cu fânețele uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra și casele rămân (ca la secțiunea 20)."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+26)/20,0,1)*np.clip((140-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.14*k)+4*k,g*(1+.22*k)+8*k,b*(1-.18*k)],-1).clip(0,255).astype('u1')
_scrie=c.scrie
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];T=c.cKDTree(np.c_[X,Z]);D=lega([q for n,q in _ape if n=='Dranse de Ferret' and T.query(q)[0].min()<90 and c.dist(q)[-1]>100]);i=int((3278+40)/2)
    P=lega([min((q for n,q in _ape if n==''),key=lambda q:np.hypot(q[:,0]-X[i],q[:,1]-Z[i]).min())])
    r=[apa(D,1.,5,X,Z),apa(P,.5,4,X,Z)];k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[(len(q[0]),q[0][[0,-1]].round(),q[1][[0,-1]].round(),q[2][[0,-1]].round()) for q in r]);c.sat=verde;_scrie(nume,**k);c.sat=_sat
_sectiune,_C=c.scrie,c.C
POIANA=(4203,4386,1.,42.) # [de la, până la, din dreapta potecii, până la]: poiana cu vedere, unde harta coroanelor are arbori rari, iar filmul doar pajiște
def scrie_cu_poiana(nume,**k):
    X,Z=k['X'],k['Z'];a,b,d0,d1=POIANA;i=slice(int((a+40)/2),int((b+40)/2));T=c.cKDTree(np.c_[X[i],Z[i]]);tx,tz=np.gradient(X)[i],np.gradient(Z)[i];n=np.hypot(tx,tz)
    def C(x,z):
        q=_C(x,z);l=np.ones(q.shape,bool);d,j=T.query(np.c_[np.ravel(x),np.ravel(z)]);dr=((-tz/n)[j]*(np.ravel(x)-X[i][j])+(tx/n)[j]*(np.ravel(z)-Z[i][j]));l=~((d<d1)&(dr>d0)&(dr>.7*d)).reshape(q.shape);return q*l
    c.C=C;_sectiune(nume,**k);c.C=_C
c.scrie=scrie_cu_poiana
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("23",neted=5,cota=cota)
