"""TDS, secțiunea 12: Passeur de Pralognan – Cormet de Roselend. Ce e la fel la toate e în utmb.py.
Linia comună se corectează în trei locuri:
- PASSEUR: bucla de sub șa rotunjită după film (cele două coturi spre stânga rămân); punctul de la s = 0 rămâne pe loc;
- DRUMUL: de la vadul de sub Dent d'Arpire până la Cormet linia era trasă din ochi, pe lângă drumul de pietriș (și cu un dus-întors); aici e chiar drumul din poza aeriană IGN;
- CORMET: în film se lasă drumul la cotul de deasupra parcării și se intră în ea pe o potecă; punctul de la capăt e cel comun."""
import math
import utmb
_mij=utmb.mijlocul('tds-12');ORIGINE=_mij;SATELIT=utmb.SATELIT
def _px(z,lon,lat):
    """din pixelii pozei IGN (ign.py, treapta z, colțul din stânga sus la lon, lat) în [lon, lat]"""
    n=2**z*256;x0=(lon+180)/360*n;y0=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
    return lambda x,y:((x0+x)/n*360-180,math.degrees(math.atan(math.sinh(math.pi*(1-2*(y0+y)/n)))))
_a17=_px(17,6.6885,45.6915);_a18=_px(18,6.6865,45.6945);_a19=_px(19,6.7095,45.6708)
SUS=[_a19(*p) for p in [(986,1034),(959,1003),(946,971),(957,912),(930,924),(904,934),(916,886),(957,822),(973,732),(954,722),(959,700),(949,655),(949,562),(927,527),(884,500),(834,499),(806,528),(774,551),(746,550),(716,535),(682,527),(655,552),(618,577),(589,590),(552,573)]]
DRUM=[_a17(*p) for p in [(1257,1590),(1247,1535),(1249,1480),(1262,1435),(1283,1392),(1301,1350),(1335,1295),(1375,1235),(1405,1165),(1427,1110),(1434,1050),(1437,980),(1426,920),(1422,850),(1412,800),(1397,745),(1398,712),(1413,688),(1421,640),(1419,605),(1402,582),(1376,560),(1360,535),(1351,512),(1322,495),(1290,490),(1253,490),(1235,470),(1222,447),(1235,405),(1234,370),(1222,302),(1227,240),(1216,228),(1170,222),(1100,220),(1040,232),(1000,241),(950,246),(900,235),(845,214),(800,198),(765,190),(710,176),(660,172),(600,179),(552,183)]]
CORMET=[_a18(x*1.1185,y*1.1185) for x,y in [(1262,1062),(1240,1087),(1210,1104),(1180,1110),(1148,1108),(1100,1084),(1040,1050),(1005,1027),(975,1010),(930,1018),(870,1030),(840,1026),(800,1009),(745,982),(690,966),(663,953),(648,930),(640,898),(618,882),(600,865),(603,845),(620,822),(645,806),(690,800),(720,803)]]
_L,_d=utmb.linia(4);_a,_b=utmb.SECTIUNI['tds-12'][1:3]
def _noua():
    q=[(tuple(p),m-_a) for p,m in zip(_L,_d) if -60<=m-_a<-4];g=lambda m:next((tuple(u+(v-u)*(m-_d[i])/(_d[i+1]-_d[i]) for u,v in zip(_L[i],_L[i+1]))) for i in range(len(_d)-1) if _d[i]<=m<=_d[i+1])
    zero=g(_a);q.append((zero,0.));d=0.;p0=zero;cap=g(_b);k=None
    for p in SUS[1:]+[tuple(p) for p,m in zip(_L,_d) if 235<m-_a<1880]+VAD+DRUM+CORMET+[cap,None]+[tuple(p) for p,m in zip(_L,_d) if 0<m-_b<=60]+[g(_b+58)]:
        if p is None:k=d;continue
        e=math.hypot((p[0]-p0[0])*utmb.KX0,(p[1]-p0[1])*utmb.KY0)
        if e<.5:continue
        d+=e;p0=p;q.append((p,d))
    return q,k
VAD=[tuple(p) for p,m in zip(_L,_d) if 1880<m-_a<1950]
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-12']);_l[2]=_l[1]+_lung;utmb.SECTIUNI['tds-12']=tuple(_l);print('lungimea',round(_lung,1))
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pajiștile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    v=np.clip((g-r+4)/14,0,1)*np.clip((150-(r+g+b)/3)/40,0,1);r,g,b=r*(1-.05*v),g*(1+.14*v)+3*v,b*(1-.12*v)
    return np.stack([r*(1-.2*k)+2*k,g*(1+.22*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def _ape(raza=(330,190)):
    """Cele două ape trecute prin vad, de sus în jos: Ruisseau de la Neuva (două bucăți pe hartă, legate) și pârâul de dinaintea lui, cât curg la cel mult `raza` metri de vad."""
    w=[(q[1],np.array([((6.6+u/utmb.KX0-c.LON0)*c.KX,-(45.68+v/utmb.KY0-c.LAT0)*c.KY) for u,v in zip(q[4][::2],q[4][1::2])])) for q in utmb.citeste('osm-4')['w']]
    la=lambda p,x,z:np.hypot(p[:,0]-x,p[:,1]-z).min()
    N=[p for n,p in w if n=='Ruisseau de la Neuva' and la(p,20,85)<60];jos=min(N,key=lambda p:la(p,38,64));sus=[p for p in N if p is not jos];mic=min([p for n,p in w if len(p)>20 and n==''],key=lambda p:la(p,84,92))
    if sus:s_=sus[0] if c.H(sus[0][:1,0],sus[0][:1,1])[0]>c.H(sus[0][-1:,0],sus[0][-1:,1])[0] else sus[0][::-1];k=int(np.hypot(jos[:,0]-s_[-1,0],jos[:,1]-s_[-1,1]).argmin());jos=np.vstack([s_,jos[k+1:]])
    r=[]
    for p,(x0,z0),R,sub in((jos,(38,64),raza[0],.9),(mic,(77,90),raza[1],.45)):
        d=c.dist(p);u=np.arange(0,d[-1],5.);p=np.c_[np.interp(u,d,p[:,0]),np.interp(u,d,p[:,1])];p=p[np.hypot(p[:,0]-x0,p[:,1]-z0)<R]
        if c.H(p[:1,0],p[:1,1])[0]<c.H(p[-1:,0],p[-1:,1])[0]:p=p[::-1]
        r.append((p[:,0],p[:,1],c.iso(c.gaussian_filter1d(c.H(p[:,0],p[:,1],1),1.5))-sub))
    return r
def scrie(nume,**k):
    # poza ia drumul alb, parcarea și iarba uscată drept stâncă; în film e pajiște: lângă drum și peste tot dincolo de cotul mare, stâncile le pune doar rețeta
    pi=k['piatra'];s=np.arange(len(k['X']))*2-40;arb=[(c.cKDTree(np.c_[k['X'],k['Z']][(s>a)&(s<b)]),r) for a,b,r in((1955,3000,14),(2950,9999,230))]
    def piatra(x,z):
        x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));v=pi(x,z)
        for kt,r in arb:v=v*np.clip((kt.query(np.c_[x.ravel(),z.ravel()])[0].reshape(x.shape)-r)/12,0,1)
        return v
    k['piatra']=piatra;r=_ape();print('ape',[(len(q[0]),q[0][[0,-1]].round(),q[1][[0,-1]].round()) for q in r]);k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3))
    c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-12",neted=4)
