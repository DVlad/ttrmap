"""TDS, secțiunea 7: Cantine Sainte-Barbe – Saint-Germain. Ce e la fel la toate e în utmb.py.
Linia comună e pe drumul din film peste tot, dar pe alocuri taie colțurile cu 3–10 m; bucățile de mai jos sunt retrase după drumul văzut pe poza aeriană IGN (ce e sub copaci: din ochi, ±3 m).
COT: cotul printre stâncile de la metrul 2600. PADURE: vechiul drum de sub lizieră, cu cele două serpentine, apoi cotul de la adăpătoare. SAT: pe la nord-vest de casa mare, nu prin ea.
Altitudinea scrisă pe film rămâne în urmă: 0 s la început, vreo 15 s la metrul 1200, 30–45 s în pădure și în sat; de aceea ancorele vin din repere (răscruci, serpentine, stânci, case), nu din altitudine.
Capetele au rămas pe loc."""
import math
import utmb
_mij=utmb.mijlocul('tds-07');ORIGINE=_mij;SATELIT=utmb.SATELIT;_KX=111320.*math.cos(math.radians(_mij[1]))
# [x, z] în metrii scenei
COT=[(-192.8,176.3),(-199.5,179.8),(-202.7,184.4),(-198.7,191.3),(-195.2,198.5),(-196.5,207.9),(-206,211.9),(-219.4,213.8),(-230,209.8),(-239.4,205.2),(-254,201.2),(-267.4,199)]
PADURE=[(-1557,796),(-1566,801),(-1572.5,805),(-1577.9,811),(-1581.5,820),(-1585.2,828),(-1589.4,836.5),(-1593.5,847.5),(-1596.3,862),(-1597,877),(-1600.8,892.4),(-1604,902.8),(-1606.7,912),(-1611.7,932),(-1616.5,945.6),(-1619.4,957),(-1621.5,970),(-1627,981),(-1633.2,989),(-1639.5,1002),(-1645.7,1023),(-1652,1039.6),(-1656,1049),(-1655.4,1057.5),(-1651,1061.5),(-1644.7,1057.5),(-1637.4,1049),(-1627,1039.8),(-1614.4,1034.3),(-1604,1031.4),(-1597.7,1032.3),(-1594,1036.8),(-1594.4,1044),(-1598,1051.3),(-1605,1059.4),(-1613.4,1068),(-1622.3,1077.5),(-1626.6,1089),(-1630,1100),(-1635.3,1110.5),(-1641,1121),(-1645,1134),(-1646.3,1145),(-1646.6,1160),(-1646.4,1180),(-1645.2,1196),(-1642.6,1202.8),(-1636.5,1207),(-1628,1208),(-1615,1202.5),(-1600,1192.7),(-1592,1187.3),(-1583.6,1184.6),(-1567,1185.6),(-1556.5,1187.2),(-1550.5,1191.5),(-1545.5,1196),(-1539,1196.6),(-1529.3,1192),(-1517.5,1182.8),(-1511.5,1178.6),(-1507.8,1179),(-1506.4,1184),(-1506.3,1191),(-1507,1202),(-1509,1212.5),(-1511.4,1221.5),(-1513.6,1229.5),(-1518.4,1237.4),(-1526.5,1243.6),(-1535.5,1251),(-1543,1259.5),(-1547.8,1267.5),(-1549.3,1276)]
_veche=utmb.bucata_liniei;_a=utmb.SECTIUNI['tds-07'][1]
def _noua():
    q=_veche('tds-07');xz=lambda p:((p[0]-_mij[0])*_KX,-(p[1]-_mij[1])*111320.);la=lambda t,de=0:min(range(de,len(q)),key=lambda i:math.dist(xz(q[i][0]),t))
    j=lambda T:[(_mij[0]+x/_KX,_mij[1]-z/111320.) for x,z in T];P=[tuple(p) for p,_ in q]
    cap=next(i for i,(p,x) in enumerate(q) if x>=5030);i0=next(i for i,(p,x) in enumerate(q) if x>2552);i1=next(i for i,(p,x) in enumerate(q) if x>2674);i2=next(i for i,(p,x) in enumerate(q) if x>4204);i3=next(i for i,(p,x) in enumerate(q) if x>5030)
    N=P[:i0]+j(COT)+P[i1:i2]+j(PADURE)+P[i3:];e=[q[0][1]]
    for p,r in zip(N,N[1:]):e.append(e[-1]+math.hypot((r[0]-p[0])*utmb.KX0,(r[1]-p[1])*utmb.KY0))
    return list(zip(N,e)),e[N.index(P[cap])]-(q[cap][1]-5030)
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-07']);_l[2]=_a+_lung;utmb.SECTIUNI['tds-07']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((132-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.18*k)+7*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
# câtă stâncă la zi rămâne lângă drum din ce arată poza: [metrul, cât]; restul îl pune rețeta
PIATRA=[(-40,.1),(690,.15),(1150,.2),(1175,1),(1225,1),(1245,.15),(2240,.1),(2280,.6),(2410,.6),(2440,.05),(5070,0)]
def scrie(nume,**k):
    kt=c.cKDTree(np.c_[k['X'],k['Z']]);t=np.array(PIATRA);pi=k['piatra']
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);w=np.clip((d-35)/50,0,1);return pi(x,z)*(np.interp(i*2.-40,t[:,0],t[:,1])*(1-w)+.75*w).reshape(x.shape)
    k['piatra']=piatra;c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-07",neted=6)
