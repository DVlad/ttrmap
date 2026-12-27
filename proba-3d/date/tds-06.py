"""TDS, secțiunea 6: Petit-Saint-Bernard – Cantine Sainte-Barbe. Ce e la fel la toate e în utmb.py.
Linia comună e pe alt drum decât filmul în câteva locuri; bucățile sunt retrase după film, altitudinea scrisă pe el, poza aeriană IGN și relieful fin.
SA: în șa linia făcea un ocol întreg în jurul casei mari, apoi mergea pe lângă șosea. Filmul coboară pe la vest de case, ia drumul cu două făgașe spre vest, îl lasă după vreo 65 m și coboară prin iarbă până la drumul roman.
POPAS: pe lângă vechiul ospiciu, prin parcare și pe malul lacului, fără colț. ASFALT: pe marginea din dreapta a șoselei. VAD: spre pod drept prin pășune, pe drumul vechi, nu pe la răscrucea din sud (linia e mai scurtă cu vreo 80 m).
Capetele secțiunii au rămas pe loc; cel de la început (lângă șosea) e la vreo 22 m de drumul din film."""
import math
import utmb
_mij=utmb.mijlocul('tds-06');ORIGINE=_mij;SATELIT=utmb.SATELIT;_KX=111320.*math.cos(math.radians(_mij[1]))
# [x, z] în metrii scenei
SA=[(1040,-1083),(1002,-1054),(992,-1059),(984,-1061),(978.5,-1056),(974,-1047),(969,-1038),(962,-1031),(952,-1022.5),(940,-1013.5),(925,-1004.5),(912,-998.5),(903,-995),(896.5,-989.5),(893,-981),(892,-966),(895,-949),(900,-931),(905,-915),(906.5,-900),(904,-888),(897,-878),(887,-862),(877,-846),(865,-828),(850,-806),(838,-789)]
POPAS=[(482,-248),(474.5,-235.5),(465.5,-222.5),(453,-213.5),(438,-209.5),(429,-210),(421,-214),(415,-216.5),(409,-213),(405,-205),(400,-198),(391,-190),(380,-182.5),(367,-173.5)]
ASFALT=[(204,-4),(205,7),(204.5,18),(199.5,29),(193.5,39),(188,47),(181,53),(174.5,60)]
VAD=[(48,399),(40,409),(31,417),(19,420),(0,420),(-20,420),(-36,421),(-46,421),(-56,419.4),(-66,419)]
_veche=utmb.bucata_liniei;_a=utmb.SECTIUNI['tds-06'][1]
def _noua():
    q=_veche('tds-06');xz=lambda p:((p[0]-_mij[0])*_KX,-(p[1]-_mij[1])*111320.);d=lambda p,t:math.dist(xz(p),t)
    j=lambda T:[(_mij[0]+x/_KX,_mij[1]-z/111320.) for x,z in T];P=[tuple(p) for p,_ in q];N=j(SA);i=0
    # de la capătul unei bucăți retrase încolo: primul punct vechi de dincolo de ea
    def dupa(t):i=min(range(len(P)),key=lambda k:d(P[k],t));u=xz(P[i]);v=xz(P[i+1]);return i+1 if (u[0]-t[0])*(v[0]-u[0])+(u[1]-t[1])*(v[1]-u[1])<4 else i
    inainte=lambda t:dupa(t)-1
    for T in(POPAS,ASFALT,VAD):N+=P[dupa(xz(N[-1])):inainte(T[0])]+j(T)
    N+=P[dupa(VAD[-1]):]
    capat=next(p for p,x in q if x>=3400);z=j(SA)[1];e=[0.]
    for p,r in zip(N,N[1:]):e.append(e[-1]+math.hypot((r[0]-p[0])*utmb.KX0,(r[1]-p[1])*utmb.KY0))
    o=e[1];e=[v-o for v in e];return list(zip(N,e)),e[N.index(tuple(capat))]
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-06']);_l[2]=_a+_lung;utmb.SECTIUNI['tds-06']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
POD=(2030,2057)
def cota(s,y): # podul de peste torent merge drept, nu coboară în albie
    a,b=POD;return np.where((s>a)&(s<b),np.interp(s,[a,b],np.interp([a,b],s,y)),y)
# Apele stătătoare: lacul de la ospiciu (unde relieful e neted, sub cota lui) și bălțile, elipse după poza aeriană [x, z, jumătatea lungimii, a lățimii, încotro e lungimea (grade, 0 = est, 90 = sud), cota]
LAC=(396,-322,80,112,2150.72)
BALTI=[(797,-707,11,6.5,10,2159.05),(913.5,-934,2.6,1.7,30,2179.35),(417.5,-207.5,6,2.4,125,2150.95)]
_H=c.H;_m=None
def lac():
    global _m
    if _m is None:
        from scipy.ndimage import label,binary_closing
        x0,z0,lx,lz,niv=LAC;x,z=np.meshgrid(np.arange(x0,x0+lx,2.)+1,np.arange(z0,z0+lz,2.)+1);m=binary_closing(_H(x,z,1)<niv,iterations=2);l,_=label(m);_m=(l==l[int((-240-z0)/2),int((442-x0)/2)]).astype(float)
    return _m
def fund(x,z,h):
    """Relieful, cu fundul apelor sub nivelul lor, ca malul să iasă din ele."""
    x0,z0,lx,lz,niv=LAC;m=c.map_coordinates(lac(),[(z-z0)/2-.5,(x-x0)/2-.5],order=1,mode='constant');h=np.where(m>.3,np.minimum(h,niv+.12-1.3*np.clip((m-.3)/.7,0,1)),h)
    for u,v,a,b,r,n in BALTI:r=math.radians(r);dx,dz=x-u,z-v;q=np.hypot((dx*math.cos(r)+dz*math.sin(r))/a,(-dx*math.sin(r)+dz*math.cos(r))/b);h=np.where(q<1.25,np.minimum(h,n+.2-.9*np.clip((1.25-q)/.35,0,1)),h)
    return h
def H(x,z,o=3):x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));return fund(x,z,_H(x,z,o))
def apa(P,jos,cauta,X,Z,liber,loc=7.,taie=0):
    """O apă din 6 în 6 m, trasă în firul văii (ca la tds-05); `liber` = [de la, până la] metrii unde are voie să taie poteca; `loc` = cât de departe rămâne de potecă în rest; `taie` = trece pe sub drum: lipsește la mai puțin de atâția metri de el."""
    P=np.array(P,float);d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x+=o*tz/n;z-=o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;pod=(s>liber[0])&(s<liber[1]);w=c.gaussian_filter1d(np.where((q<loc)&~pod,loc-q,0),1.2)*1.3
    for j in np.nonzero((w>.1)&~pod)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=w[j]*u/m;z[j]+=w[j]*v/m
    j=q.argmin();print('  apa trece la metrul',int(s[j]),'la',round(float(q[j]),1),'m; capete',round(x[0]),round(z[0]),round(x[-1]),round(z[-1]));return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
_ape=[np.array([((6.6+u/utmb.KX0-_mij[0])*c.KX,-(45.68+v/utmb.KY0-_mij[1])*c.KY) for u,v in zip(q[4][::2],q[4][1::2])]) for q in utmb.citeste('osm-4')['w']]
def din_harta(x,z,raza):
    """Apa din hartă care trece prin [x, z], numai cât e la cel mult `raza` metri de el, de sus în jos."""
    w=min(_ape,key=lambda q:min(np.hypot(np.interp(t,c.dist(q),q[:,0])-x,np.interp(t,c.dist(q),q[:,1])-z).min() for t in [np.arange(0,c.dist(q)[-1]+1,4.)]) if len(q)>1 else 1e9);d=c.dist(w);t=np.arange(0,d[-1],5.);p=np.c_[np.interp(t,d,w[:,0]),np.interp(t,d,w[:,1])];p=p[np.hypot(p[:,0]-x,p[:,1]-z)<raza]
    h=_H(p[[0,-1],0],p[[0,-1],1]);return p if h[0]>h[1] else p[::-1]
# torentul din fundul văii, după poza aeriană: până la pod și de la pod în jos
TORENT=[(255,-300),(258,-250),(265,-215),(259,-180),(263,-150),(262,-128),(255,-110),(243,-85),(222,-62),(218,-40),(207,-17),(196,0),(190,22),(183,42),(165,50),(150,55),(144,68),(140,90),(133,105),(139,125),(138,140),(130,160),(125,185),(110,200),(105,225),(90,245),(60,262),(48,280),(40,295),(20,315),(13,345),(-5,352),(-25,372),(-50,385),(-85,391),(-98,402),(-106,419),(-111,432),(-118,450)]
TORENT_JOS=[(-118,450),(-115,470),(-104,500),(-108,525),(-117,550),(-118,580),(-135,600),(-150,635),(-165,670),(-180,685),(-200,700),(-215,715),(-240,740),(-258,755),(-280,780),(-310,790),(-335,805),(-360,805),(-378,825),(-385,850),(-405,880),(-432,905),(-460,925),(-480,935),(-485,960),(-500,985),(-530,990),(-565,1000),(-590,1030),(-615,1050),(-640,1085),(-690,1130)]
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
# câtă stâncă la zi rămâne lângă potecă din ce arată poza: [metrul, cât]
PIATRA=[(-40,0),(1200,0),(1260,.15),(1600,.15),(1650,.3),(1880,.3),(1920,0),(3300,0)]
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];kt=c.cKDTree(np.c_[X,Z]);t=np.array(PIATRA);pi=k['piatra']
    def curmezis(s,a,b,pas=8.): # un fir de apă de-a curmezișul drumului, de la `a` metri la stânga până la `b` la dreapta
        i=(s+40)//2;u,v=X[i+4]-X[i-4],Z[i+4]-Z[i-4];n=math.hypot(u,v);return [(X[i]+q*v/n,Z[i]-q*u/n) for q in np.arange(a,-b-.1,-pas)]
    r=[apa(din_harta(597,-432,330),.18,4,X,Z,(770,815)),apa(TORENT,.45,4,X,Z,(2025,2062),4.2),apa(TORENT_JOS,.5,4,X,Z,(9e3,9e4)),apa(din_harta(-103,370,330),.4,4,X,Z,(9e3,9e4)),apa(din_harta(171,140,150),.12,3,X,Z,(1570,1612)),apa(curmezis(1880,44,36),.12,1,X,Z,(1860,1900)),apa(din_harta(-778,1012,190),.25,4,X,Z,(2960,3030))]
    o=[]
    for j,q in enumerate(r):
        x0,z0=LAC[:2];w=c.map_coordinates(lac(),[(q[1]-z0)/2-.5,(q[0]-x0)/2-.5],order=1,mode='constant')<.4 # în lac nu mai curge
        if j==6: # pe sub drum, printr-un tub: rămâne doar partea de sus
            i=kt.query(np.c_[q[0],q[1]])[0].argmin();w&=np.arange(len(w))<i-0
        o.append(tuple(v[w] for v in q))
    print('  ape:',[len(q[0]) for q in o]);k['rau']=tuple(np.concatenate([q[i] for q in o]) for i in range(3))
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);w=np.clip((d-40)/60,0,1);return pi(x,z)*(np.interp(i*2.-40,t[:,0],t[:,1])*(1-w)+.6*w).reshape(x.shape)
    k['piatra']=piatra;k['taie']=lambda x,z,y:fund(x,z,y+c.E0)-c.E0;c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie;c.H=H
if globals().get('HARTA') or __name__=='__main__':
    utmb.sectiune("tds-06",neted=6,cota=cota)
    if not globals().get('HARTA'):utmb.fara_inceput('tds-06',20) # linia venea din capătul secțiunii 5 și se întorcea
