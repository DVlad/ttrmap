"""UTMB, secțiunea 13: Rifugio Elisabetta – Arête du Mont Favre. Ce e la fel la toate e în utmb.py.
Linia comună trece pe la sud de lacul Combal, pe țărm; în film (secundele 32212–32260) drumul e pe digul de la nord, cu lacul în dreapta și ochiurile de apă în stânga: DIGUL, tras după relieful fin, unde se vede bine.
Curg trei ape, scrise una după alta în același câmp (`rauRupt` în rețetă le desparte): pârâul de sub Mont Favre, torentul de sub refugiu și Dora di Veny. Podurile sunt unde linia taie apele, cu 40 m mai devreme decât spuneau metrii din schiță.
Munții de departe sunt citiți din 67 în 67 m, cu muchiile ridicate spre punctul cel mai înalt din jur, ca acele să rămână ascuțite."""
import math
import utmb
_mij=utmb.mijlocul('13');ORIGINE=_mij;SATELIT=utmb.SATELIT;KX=111320.*math.cos(math.radians(_mij[1]));KY=111320.
DIGUL=[(52,-318),(56.5,-336),(63,-354),(73.5,-371),(88,-385),(106,-396),(126.6,-399),(146,-400),(166,-399.5),(186,-401.5)] # [x, z] în metrii scenei: înlocuiește metrii 2628–2826 ai liniei comune
SUS_=[(1204,-294),(1208,-288.5),(1213,-287),(1218,-287.5),(1223,-291)]
PUNTEA=[(-1830,588.5),(-1822,592.5),(-1814,596)] # puntea peste torent e dreaptă; linia comună face acolo un cot
_linia=utmb.linia;_a,_b=utmb.SECTIUNI['13'][1:3];_c=_linia(1)
def linia(parte):
    L,d=_c;X=lambda T:[(_mij[0]+x/KX,_mij[1]-z/KY) for x,z in T];N=[p for p,m in zip(L,d) if m-_a<424]+X(PUNTEA)+[p for p,m in zip(L,d) if 462<m-_a<2628]+X(DIGUL)+[p for p,m in zip(L,d) if 2826<m-_a<4160]+X(SUS_)+[p for p,m in zip(L,d) if m-_a>4198];e=[0.]
    for p,q in zip(N,N[1:]):e.append(e[-1]+math.hypot((q[0]-p[0])*utmb.KX0,(q[1]-p[1])*utmb.KY0))
    return N,e
utmb.linia=linia;_b=round(_b+linia(1)[1][-1]-_c[1][-1],1);utmb.mijlocul=lambda nr:_mij;utmb.SECTIUNI['13']=(1,_a,_b,'Rifugio Elisabetta','Arête du Mont Favre') # capătul rămâne în același loc
PODURI=[(437,449),(4173,4184)] # [de la, până la]: între capete drumul merge drept, nu coboară în albie
PARAU=[(1500,190),(1466,170),(1440,100),(1434,60),(1440,25),(1425,-5),(1405,-22),(1365,-40),(1352,-50),(1333,-82),(1341,-110),(1331,-142),(1312,-162),(1293,-173),(1265,-215),(1256,-242),(1228,-270),(1213,-287),(1207,-305),(1200,-325),(1192,-350),(1186,-376),(1172,-400),(1140,-440)]
TORENT=[(-1960,790),(-1920,730),(-1883,680),(-1856,650),(-1838,618),(-1822,592),(-1800,576),(-1775,548),(-1745,512),(-1715,478),(-1665,448)]
DORA=[(300,-566),(335,-562),(375,-564),(420,-572),(470,-592),(520,-610),(570,-632),(640,-655),(700,-672),(760,-690)]
CURAT=[(-2070,370,75,0),(-1205,300,26,.1),(100,-385,125,0),(2010,-215,65,.1),(2060,-215,60,.1),(-880,85,190,.12)] # [x, z, raza, cât rămâne]
LACURI=[(90,-364,24,20,54.85),(130,-378,48,19,54.85),(20,-322,28,14,54.4),(40,-374,20,28,54.4),(112,-430,32,10,54.35),(204,-452,28,9,54.35),(264,-494,24,8,54.35)] # [x, z, raza est–vest, raza nord–sud, cota apei în scenă], ca `lacuri` din rețetă: poza de relief are apa plată, așa că fundul se sapă aici
import comun as c
np=c.np
def cota(s,y):
    for a,b in PODURI:
        i=(s>a)&(s<b);k=np.interp([a,b],s,y);y=np.where(i,np.interp(s,[a,b],k),y)
    return y+.25*np.clip((s-2640)/25,0,1)*np.clip((2830-s)/25,0,1) # digul lacului, abia peste apă
def apa(P,jos,cauta,X,Z):
    """O apă din 6 în 6 m, trasă în firul văii: fiecare punct alunecă de-a curmezișul, cel mult `cauta` metri, până la locul cel mai de jos."""
    P=np.array(P,float);d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x+=o*tz/n;z-=o*tx/n
    # pe lângă potecă apa nu intră în ea: rămâne la vreo 6–7 m, afară de poduri
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;pod=np.any([(s>a-4)&(s<b+4) for a,b in PODURI],0);w=c.gaussian_filter1d(np.where((q<7)&~pod,7-q,0),1.2)*1.3;u=np.maximum(q,.3)
    for j in np.nonzero((w>.1)&~pod)[0]:tx_,tz_=X[i[j]+1]-X[i[j]-1],Z[i[j]+1]-Z[i[j]-1];m=math.hypot(tx_,tz_);x[j]-=w[j]*tz_/m;z[j]+=w[j]*tx_/m
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
def ascutit(g):
    """Munții de departe: între cota locului și cel mai înalt punct din jur, cu atât mai aproape de el cu cât e mai sus."""
    x,z=np.meshgrid(*g);h=c.H(x,z)
    if len(g[0])<300:return h-c.E0
    m=np.max([c.H(x+a,z+b,1) for a in(-28,0,28) for b in(-28,0,28)],0);k=np.clip((h-2700)/500,0,1)*.8;return h+(m-h)*k-c.E0
def la_podet(x,z,y):
    """În film torentul trece pe sub un podeț scurt, drept de-a curmezișul potecii: deasupra lui vine din dreapta, dedesubt curge la câțiva metri în stânga ei."""
    for a,b,u,v in((1213.1,-286.2,1215.7,-287.6),(1208.7,-289.7,1213,-294.2),(1206,-295.6,1209.4,-299.6),(1204.4,-301.8,1206.4,-304.6)):
        i=np.hypot(x-a,z-b).argmin();x[i],z[i]=u,v
    return x,z,y
_scrie=c.scrie
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];r=[apa(PARAU,.7,5,X,Z),apa(TORENT,.9,5,X,Z),apa(DORA,.5,6,X,Z)];r[1]=la_podet(*r[1]);k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[len(q[0]) for q in r])
    # poza din august ia drept stâncă pietrișul terasei, al digului și al muchiei: acolo sunt doar pietre mici, puse din rețetă
    pi=k['piatra'];k['piatra']=lambda x,z:pi(x,z)*np.prod([np.clip((np.hypot(x-a,z-b)-r*.7)/(r*.3),q,1) for a,b,r,q in CURAT],0)
    kt=c.cKDTree(np.c_[X,Z])
    def sapat(h):
        def g(x,z,o=3):
            v=h(x,z,o);x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float))
            if x.max()<-20 or x.min()>300:return v
            d=kt.query(np.c_[x.ravel(),z.ravel()])[0].reshape(x.shape)
            for a,b,p,q,y in LACURI:e=np.hypot((x-a)/p,(z-b)/q);k=np.clip((1.02-e)*5,0,1)*np.clip((d-2.6)/2.2,0,1);v=v+k*np.minimum(0,y+c.E0-.55-v)
            return v
        return g
    c.H=sapat(c.H);c.HG=sapat(c.HG)
    c.grid=ascutit;_scrie(nume,**k)
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':L=utmb.sectiune("13",neted=6,cota=cota,far=(12000,361),pozaF=1100)
