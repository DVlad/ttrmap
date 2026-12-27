"""UTMB, secțiunea 15: Maison Vieille – Courmayeur. Ce e la fel la toate e în utmb.py, în afară de linie, de la platforma de la Plan Chécrouit încolo:
- PLATFORMA: pe la stația de telegondolă linia comună sărea de pe un drum pe altul; aici merge drept, pe drumul din film.
- COADA: linia comună ocolea prin pajiștea de sub pădure și se termina în parcarea centrului sportiv. Filmul coboară pe aleea asfaltată prin pajiște, trece prin satul vechi Dolonne, pe sub stația telegondolei,
  pe la centrul sportiv, peste podul de pe Dora Baltea, urcă pe sub șoseaua mare și se oprește în piața bisericii din Courmayeur. Bucata asta nu era în datele hărții: e trasă după relieful de 1,7 m (se văd drumurile,
  terasele, malurile), poza din satelit, direcția munților din film și altitudinile și kilometrii scriși pe imagine. La câțiva metri de adevăr pe drumurile mari, la vreo 20–30 m prin satul vechi și prin centru.
Casele din Dolonne și din Courmayeur (în afară de cele câteva din OpenStreetMap) sunt puse din ochi: rândul de la drum din rețetă, după film, iar restul semănate pe unde poza din satelit arată acoperișuri și curți."""
import math
import numpy as np
import utmb
COTITURA=[[6.936885,45.793435],[6.93697,45.79346],[6.93705,45.79338],[6.93702,45.79325],[6.93692,45.79308],[6.93686,45.79293],[6.93690,45.79281]] # la casele de la cotitură cele două brațe ale liniei comune se suprapuneau
PLATFORMA=[[6.94447,45.79146],[6.94505,45.79143],[6.94575,45.79142],[6.94640,45.79148],[6.94705,45.79157],[6.94755,45.79165]]
COADA=[[6.95893,45.78903],[6.95902,45.78896],[6.95915,45.78901],[6.9595,45.78942],[6.95998,45.78982],[6.9606,45.79023],[6.9612,45.79055],[6.9620,45.79092],[6.96255,45.79115],[6.9630,45.79122],[6.9633,45.7911],
[6.9636,45.79078],[6.96395,45.7906],[6.96435,45.79058],[6.96462,45.7907],[6.96472,45.79095],[6.96468,45.79125],[6.96455,45.7916],[6.9644,45.79195],[6.96415,45.79225],[6.9638,45.79258],[6.9635,45.7929],[6.96325,45.7932],[6.96318,45.79345],[6.96322,45.7938],[6.9634,45.7942],[6.9636,45.7946],[6.96378,45.79488],[6.964,45.79503],
[6.96435,45.79502],[6.96465,45.79497],[6.96488,45.7948],[6.96495,45.7945],[6.96502,45.7941],[6.96518,45.79375],[6.96522,45.7934],[6.96515,45.79315],[6.96515,45.7929],[6.9653,45.79278],[6.96555,45.79285],[6.9657,45.79278],[6.9657,45.7925],[6.96562,45.7922],[6.96568,45.79205],[6.9659,45.79208],
[6.9663,45.7923],[6.9668,45.7926],[6.9673,45.79283],[6.9676,45.79288],[6.9680,45.79275],[6.9684,45.79248],[6.96875,45.79215],[6.9690,45.79185],[6.96918,45.7915],[6.96935,45.7912],[6.9695,45.7909],[6.9698,45.79075],[6.9702,45.7909],[6.9706,45.7912],[6.971,45.79148],[6.9714,45.79175],[6.9718,45.79203],[6.97215,45.7923],[6.97238,45.7925],[6.97245,45.79268],[6.97232,45.79288],[6.9722,45.793]]
DORA=[[6.9670,45.7962],[6.9667,45.7952],[6.9666,45.7948],[6.9671,45.7942],[6.96725,45.7937],[6.96725,45.7932],[6.96725,45.7928],[6.96745,45.7924],[6.96725,45.7920],[6.9672,45.7916],[6.96728,45.7912],[6.9675,45.7908],[6.9677,45.7904],[6.9678,45.7900],[6.9677,45.7895],[6.9674,45.7890],[6.9675,45.7882]]
veche=utmb.bucata_liniei
def pe_metri():
    q=veche('15');q=[v for v in q if v[1]<520]+[(p,None) for p in COTITURA]+[v for v in q if 612<v[1]<1645]+[(p,None) for p in PLATFORMA]+[v for v in q if 1905<v[1]<3390]+[(p,None) for p in COADA];o=[q[0]];m=q[0][1]
    for (a,_),(b,_) in zip(q,q[1:]):m+=math.hypot((b[0]-a[0])*utmb.KX0,(b[1]-a[1])*utmb.KY0);o.append((b,m))
    return o
Q=pe_metri();LUNG=Q[-1][1]
utmb.SECTIUNI['15']=(1,0,LUNG,*utmb.SECTIUNI['15'][3:]);utmb.bucata_liniei=lambda nr,inainte=60,dupa=60:[v for v in Q if v[1]>=-inainte]
def la(lon,lat):return (lon-6.6)*utmb.KX0,(lat-45.68)*utmb.KY0
carte=utmb.citeste
def citeste(n):
    o=carte(n)
    if n=='osm-1':
        o['b'].append([*la(6.97247,45.79297),54,26,-65,3,4,0]) # biserica din piață (laturile sunt în jumătăți de metru)
        o['w'].append(('river','Dora Baltea',0,0,[v for p in DORA for v in la(*p)]))
    return o
utmb.citeste=citeste
ORIGINE=utmb.mijlocul('15');SATELIT=utmb.SATELIT
import comun as c
xz=lambda lon,lat:((lon-c.LON0)*c.KX,-(lat-c.LAT0)*c.KY)
def umple(lon,lat,raza,cota):
    """O groapă din relief (o clădire scoasă de institut) umplută până la `cota`."""
    a=c.fin_;N,n=int(c.f_['N']),int(c.f_['n']);k=(lon+180)/360*N-int(c.f_['x']);r=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*N-int(c.f_['y']);m=40075017*math.cos(math.radians(lat))/N/n
    i,j=np.mgrid[:a.shape[0],:a.shape[1]];d=np.hypot(i-r*n,j-k*n)*m;a[:]=np.where((d<raza)&(a<cota),cota,a)
umple(6.96398,45.7925,24,1201)
c.fn_[:]=c.gaussian_filter1d(c.gaussian_filter1d(c.fin_,1.9,axis=0),1.9,axis=1)
def cota(s,y):
    y=y.copy();g=c.gaussian_filter1d(y,7);k=np.clip((s-3400)/40,0,1);y=y*(1-k)+g*k # drumurile din sat n-au trepte
    for a,b in((4972,5142),(5297,5482)):i=(s>a)&(s<b);y[i]=np.interp(s[i],[a,b],np.interp([a,b],s,y)) # podul peste Dora; urcușul pe sub șoseaua mare
    a,b=np.interp([5662,5724],s,y);p=(b-a-.9)/25;i=(s>5662)&(s<5724);y[i]=np.interp(s[i],[5662,5678,5687,5697,5705,5710,5718,5724],a+np.cumsum([0,.3,9*p,.25,8*p,.15,8*p,.2]));print('scările bisericii urcă',round(b-a,1)) # trei rânduri de trepte, cu odihne între ele
    return y
P=np.array([xz(*p) for p,_ in Q]);pas=np.arange(0,LUNG,4.);mm=np.array([m for _,m in Q]);T=c.cKDTree(np.c_[np.interp(pas,mm,P[:,0]),np.interp(pas,mm,P[:,1])])
def semanate():
    """Case pe unde poza din satelit nu e verde, în Dolonne și în Courmayeur, dincolo de rândul de la drum."""
    rng=np.random.default_rng(15);x0,z0=xz(6.9626,45.7966);x1,z1=xz(6.9742,45.7884);w,h=int((x1-x0)/4),int((z1-z0)/4);S=c.sat(x0,z0,x1-x0,z1-z0,w,h).astype(float);D=c.cKDTree(np.array([xz(*p) for p in np.array([np.linspace(a,b,12) for a,b in zip(np.array(DORA)[:-1],np.array(DORA)[1:])]).reshape(-1,2)]));o=[]
    for gz in np.arange(z0+10,z1-10,21):
        for gx in np.arange(x0+10,x1-10,21):
            x,z=gx+rng.uniform(-4,4),gz+rng.uniform(-4,4);d=T.query((x,z))[0]
            if not 23<d<270 or math.hypot(x-P[-1,0],z-P[-1,1])<62 or D.query((x,z))[0]<62 or rng.random()<.12:continue
            r,g,b=S[min(h-1,int((z-z0)/4)),min(w-1,int((x-x0)/4))]
            if g>r*1.04+3 or r+g+b<150:continue
            e=c.H(np.array([x-7,x+7,x,x]),np.array([z,z,z-7,z+7]),1)
            if np.ptp(e)>4.5 or c.C(np.array([x-3,x,x+3]),np.array([z,z,z])).max()>=4:continue
            if any(math.hypot(x-q[0],z-q[1])<17 for q in o):continue
            o.append((x,z,rng.uniform(11,17),rng.uniform(9,12.5),float(rng.choice([68,72,-20,-16]))+rng.uniform(-6,6),int(rng.choice([2,3,3,4])),0))
    f=[xz(6.96428,45.79436),xz(6.96438,45.79363)];return [q for q in o if all(math.hypot(q[0]-a,q[1]-b)>62 for a,b in f)] # nici pe clădirile sportive
coroane=c.C;T2=c.cKDTree(np.asarray(T.data)[pas>3400])
def fara_drum(x,z):
    """Coroanele fără ramurile de deasupra drumului, prin sat și prin oraș."""
    v=coroane(x,z);return np.where(T2.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(v.shape)<7,0,v)
c.C=fara_drum
scrie=c.scrie
def cu_oras(nume,**k):
    t=semanate();print('case de pe hartă',len(k['case']),'semănate',len(t));k['case']=k['case']+t
    # ce e deschis la culoare sus, în poza din satelit, sunt pârtiile, nu stânca; jos, lângă Dora, e prundișul ei
    R=c.cKDTree(np.array([xz(*p) for p in np.array([np.linspace(a,b,12) for a,b in zip(np.array(DORA)[:-1],np.array(DORA)[1:])]).reshape(-1,2)]))
    def piatra(x,z):
        s=np.shape(x);d=R.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(s);return np.clip((45-d)/15,0,1)*(c.H(x,z,1)<1172)
    k['piatra']=piatra;scrie(nume,**k)
c.scrie=cu_oras
utmb.sectiune("15",cota=cota,rau=("Dora Baltea",None))
