"""TDS, secțiunea 2: Col des Chavannes – Alpe Berrio Blanc. Ce e la fel la toate e în utmb.py.
Linia comună se potrivește cu filmul (cotiturile din pajiște, drumul de jos care se vede în relieful fin, altitudinea la +6…+14 m), în afară de două locuri:
- DRUM: la 35–100 m linia făcea un dus-întors de 30 m pe creastă; în film se merge drept, pe drumul vechi de sub șa;
- COTITURA: de la capătul drumului poteca o ia înapoi vreo 35 m, nu 18 (film: 12606–12630), apoi se întoarce spre est.
Capetele au rămas pe loc.
Curg trei ape, scrise una după alta (`rauRupt` în rețetă le desparte): pârâul de la metrul 1582 până la drum, Torrente di Chavannes (pe hartă doar până la jumătate; mai departe e trasă pe fundul văii, din relief) și același pârâu de sub drum în jos. Pârâul trece pe sub drum: acolo drumul rămâne plin. Pietrișul din albia râului e vopsit peste poza din satelit (`vopsit`), că din poză nu se vede.
Poza din satelit e din august, cu iarba uscată; filmul e din iulie, cu verde crud: iarba cafenie din poză se înverzește, iar piatra rămâne cum e."""
import math
import utmb
ORIGINE=utmb.mijlocul('tds-02');SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
NOU=[(-1605.6,-408.5),(-1585.8,-418.),(-1562.7,-425.1),(-1539.3,-430.8),(-1535.,-430.6),(-1536.,-427.),(-1548.,-419.5),(-1562.,-411.5),(-1565.,-408.5),(-1562.,-407.),(-1545.,-409.5),(-1520.6,-412.9),(-1504.5,-413.6)]
utmb.mijlocul=lambda nr:ORIGINE
_L,_d=utmb.linia(4);_a,_b=utmb.SECTIUNI['tds-02'][1:3];_KX=111320.*math.cos(math.radians(ORIGINE[1]))
geo=lambda x,z:(ORIGINE[0]+x/_KX,ORIGINE[1]-z/111320.)
def linia(parte):
    N=[p for p,m in zip(_L,_d) if m-_a<30]+[geo(*q) for q in NOU]+[p for p,m in zip(_L,_d) if m-_a>244];e=[0.]
    for p,q in zip(N,N[1:]):e.append(e[-1]+math.hypot((q[0]-p[0])*utmb.KX0,(q[1]-p[1])*utmb.KY0))
    return N,e
utmb.linia=linia;utmb.SECTIUNI['tds-02']=(4,_a,round(linia(4)[1][-1]-(_d[-1]-_b),1),'Col des Chavannes','Alpe Berrio Blanc')
import comun as c
np=c.np;_scrie,_sat=c.scrie,c.sat
def verde(*a):
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    q=np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1);return q.clip(0,255).astype('u1')
_xz=lambda p:((p[0]-ORIGINE[0])*c.KX,-(p[1]-ORIGINE[1])*c.KY)
def apa(P,jos,cauta,X,Z,departe=6.):
    """O apă din 6 în 6 m, trasă în firul văii (ca la utmb-19), la cel puțin `departe` metri de potecă."""
    P=np.array(P,float);d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    if cauta:h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x+=o*tz/n;z-=o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z])
    for j in np.nonzero(q<departe)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=(departe-m)*u/m;z[j]+=(departe-m)*v/m
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
RAUL=[(-923,44),(-820,75),(-700,95),(-560,110),(-400,125),(-240,140),(-100,140),(50,132),(125,140),(200,153),(275,183),(350,195),(425,216),(500,225),(575,250),(650,257),(725,274),(800,302),(875,348),(950,426),(1025,453),(1100,477),(1175,543),(1250,575),(1325,601),(1400,622),(1475,647),(1550,674),(1625,680),(1700,735),(1775,790),(1850,816),(1925,842),(2000,878)]
def la(X,Z,s,l):
    """Punctul de la metrul s, la l metri în stânga mersului."""
    j=(s+40)//2;tx,tz=X[j+1]-X[j-1],Z[j+1]-Z[j-1];m=math.hypot(tx,tz);return X[j]+l*tz/m,Z[j]-l*tx/m
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];r=[apa([(-792,-420),(-790,-330),(-789,-270),(-788,-200),(-782,-160),la(X,Z,1580,9),la(X,Z,1580,3.2)],.5,0,X,Z,2.9),apa(RAUL,.7,9,X,Z),apa([la(X,Z,1583,-3.2),la(X,Z,1584,-10),(-752,-90),(-745,-50),(-734,-29),(-700,20),(-650,58),(-590,70),(-540,95)],.5,0,X,Z,2.9)]
    k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[len(q[0]) for q in r])
    kr=c.cKDTree(np.c_[r[1][0],r[1][1]])
    k['vopsit']=lambda x,z:(lambda d:np.clip((11+4*np.sin(x/37)+3*np.sin(x/13+2)-d)/4,0,1)*.85)(kr.query(np.c_[x.ravel(),z.ravel()])[0].reshape(x.shape))*(x>-650)
    c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune('tds-02')
