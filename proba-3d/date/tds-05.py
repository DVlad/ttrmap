"""TDS, secțiunea 5: Lacul Verney – Petit-Saint-Bernard. Ce e la fel la toate e în utmb.py.
Linia comună merge pe alt drum decât filmul în trei locuri; bucățile sunt retrase după altitudinea scrisă pe film (cu 4 m peste relief), conturul munților din zare, relieful fin, OpenStreetMap și poza aeriană IGN (doar în Franța, de la lac încolo).
PAJISTE: după podul de la Arpettes filmul nu merge spre est, pe malul râului, ci pe drumul din dreapta, din a cărui cotitură iese peste pajiștea cu măcriș și urcă drept prin iarbă, pe sub stâncă, până în poteca veche (trasă din ochi, ±15 m), apoi pe poteca de sus.
BUZA: pe buza văii prin care iese apa din lac, până la podețul de scânduri de la capătul lacului, nu pe mijlocul platoului. CASE: în șa, pe la vest de casele mari, printre lac și drum, și pe la est de balta din pajiște.
Capetele secțiunii au rămas pe loc. La capăt filmul ocolește clădirea din șa doar pe la vest; linia comună îi dă ocol și se termină la sud-est de ea, la vreo 25 m de drumul din film."""
import math
import utmb
_mij=utmb.mijlocul('tds-05');ORIGINE=_mij;SATELIT=utmb.SATELIT;_KX=111320.*math.cos(math.radians(_mij[1]))
# [x, z] în metrii scenei
PAJISTE=[(-38,-1147),(-50,-1150),(-62,-1146),(-80,-1135),(-96,-1127),(-108,-1121),(-114,-1107),(-112,-1082),(-105,-1052),(-99,-1032),(-88,-1015),(-75,-1000),(-63,-985),(-56,-970),(-55,-954),(-60,-935),(-69,-905),(-77,-882),(-82,-862),(-85,-840),(-88,-820),(-91,-803),(-87,-792),(-81,-780),(-83,-770),(-96,-763),(-110,-766),(-123,-770),(-132,-767),(-133,-760),(-126,-750),(-117,-736),(-115,-722),(-114,-708),(-104,-688),(-93,-668),(-82,-647),(-74,-638),(-62,-620),(-48,-604),(-33,-588),(-12,-579),(-1,-574),(20,-566),(38,-557),(45,-548),(58,-530),(70,-512)]
BUZA=[(76,-500),(83,-482),(92,-458),(103,-436),(113,-422),(118,-410),(120,-395),(119,-370),(117,-345),(115,-320),(105,-300),(96,-272),(85,-240),(78,-210),(71,-182),(62,-168),(50,-160),(30,-164),(5,-166),(-20,-162)]
CASE=[(269.2,752.7),(260.9,773.6),(249,785),(235.8,792.3),(226.9,803.6),(218.5,819.5),(216,833),(212,848),(205,859),(194,867.5),(182.8,881.3),(171.2,895.4),(160.3,911.3),(152,926),(144,946.8),(138.5,967.6),(139,979),(136.5,994),(127,1012),(104.4,1042.7),(90.7,1057.4),(71,1086.6),(52.3,1113.7),(45,1136)]
_veche=utmb.bucata_liniei;_a=utmb.SECTIUNI['tds-05'][1]
def _noua():
    q=_veche('tds-05');xz=lambda p:((p[0]-_mij[0])*_KX,-(p[1]-_mij[1])*111320.);d=lambda p,t:math.dist(xz(p),t);la=lambda t:min(range(len(q)),key=lambda i:d(q[i][0],t))
    j=lambda T:[(_mij[0]+x/_KX,_mij[1]-z/111320.) for x,z in T];P=[tuple(p) for p,_ in q]
    i0=la(PAJISTE[0]);i1=la(BUZA[-1]);i2=la((273,740));i3=la((45,1141));N=P[:i0]+j(PAJISTE+BUZA)+P[i1+1:i2+1]+j(CASE)+P[i3+1:]
    capat=next(p for p,x in q if x>=3970);e=[q[0][1]]
    for p,r in zip(N,N[1:]):e.append(e[-1]+math.hypot((r[0]-p[0])*utmb.KX0,(r[1]-p[1])*utmb.KY0))
    return list(zip(N,e)),e[N.index(tuple(capat))]
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-05']);_l[2]=_a+_lung;utmb.SECTIUNI['tds-05']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
def cota(s,y): # podul de la început merge drept, nu coboară în albie
    i=(s>0)&(s<26);return np.where(i,np.interp(s,[0,26],np.interp([0,26],s,y)),y)
# Lacurile, în metrii scenei. Al lui Verney: unde relieful e neted ca apa sau poza din satelit e întunecată; cele trei din șa: elipse după poza aeriană [x, z, jumătatea lungimii, a lățimii, încotro e lungimea (grade, 0 = est, 90 = sud)]
VERNEY=(-300,-140,560,660,2089.6)
BALTI=[(266.3,700.6,8.5,5.5,110),(205,835.4,16.5,7.6,112),(124.5,988,18,5.6,113)]
_H=c.H;_m=None
def lac():
    global _m
    if _m is None:
        from scipy.ndimage import label,gaussian_filter
        x0,z0,lx,lz,niv=VERNEY;x,z=np.meshgrid(np.arange(x0,x0+lx,4.)+2,np.arange(z0,z0+lz,4.)+2);p=c.sat(x0,z0,lx,lz,lx//4,lz//4);m=(np.abs(_H(x,z,1)-niv)<.6)|((p[...,1]<48)&(p[...,0]<40));m[:10]=False;l,_=label(m);_m=(l==l[85,75]).astype(float)
    return _m
def fund(x,z,h):
    """Relieful, cu fundul lacurilor sub apă, ca malul să iasă din ea."""
    x0,z0,lx,lz,niv=VERNEY;m=c.map_coordinates(lac(),[(z-z0)/4-.5,(x-x0)/4-.5],order=1,mode='constant');h=np.where(m>.5,np.minimum(h,niv-5*(m-.5)*2),h)
    for (u,v,a,b,r),n in zip(BALTI,NIVEL):r=math.radians(r);dx,dz=x-u,z-v;q=np.hypot((dx*math.cos(r)+dz*math.sin(r))/a,(-dx*math.sin(r)+dz*math.cos(r))/b);h=np.where(q<1.25,np.minimum(h,n+.25-1.2*np.clip((1.25-q)/.35,0,1)),h)
    return h
def H(x,z,o=3):x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));return fund(x,z,_H(x,z,o))
def _nivel(u,v,a,b,r):t=np.arange(0,6.3,.3);r=math.radians(r);p,q=a*np.cos(t),b*np.sin(t);return float(np.percentile(_H(u+p*math.cos(r)-q*math.sin(r),v+p*math.sin(r)+q*math.cos(r),1),15))
NIVEL=[_nivel(*q) for q in BALTI]
def apa(P,jos,cauta,X,Z,liber):
    """O apă din 6 în 6 m, trasă în firul văii (ca la utmb-19); `liber` = [de la, până la] metrii unde are voie să taie poteca."""
    P=np.array(P,float);d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x+=o*tz/n;z-=o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;pod=(s>liber[0])&(s<liber[1]);w=c.gaussian_filter1d(np.where((q<7)&~pod,7-q,0),1.2)*1.3
    for j in np.nonzero((w>.1)&~pod)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=w[j]*u/m;z[j]+=w[j]*v/m
    j=q.argmin();print('  apa trece la metrul',int(s[j]),'la',round(float(q[j]),1),'m; capete',round(x[0]),round(z[0]),round(x[-1]),round(z[-1]));return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
_ape=[np.array([((6.6+u/utmb.KX0-_mij[0])*c.KX,-(45.68+v/utmb.KY0-_mij[1])*c.KY) for u,v in zip(q[4][::2],q[4][1::2])]) for q in utmb.citeste('osm-4')['w']]
def din_harta(x,z,raza):
    """Apa din hartă care trece prin [x, z], numai cât e la cel mult `raza` metri de el, de sus în jos."""
    w=min(_ape,key=lambda q:min(np.hypot(np.interp(t,c.dist(q),q[:,0])-x,np.interp(t,c.dist(q),q[:,1])-z).min() for t in [np.arange(0,c.dist(q)[-1]+1,4.)]) if len(q)>1 else 1e9);d=c.dist(w);t=np.arange(0,d[-1],5.);p=np.c_[np.interp(t,d,w[:,0]),np.interp(t,d,w[:,1])];p=p[np.hypot(p[:,0]-x,p[:,1]-z)<raza]
    h=_H(p[[0,-1],0],p[[0,-1],1]);return p if h[0]>h[1] else p[::-1]
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
# câtă stâncă la zi rămâne lângă potecă din ce arată poza: [metrul, cât]
PIATRA=[(-40,0),(1920,0),(1940,.6),(1990,.35),(2060,.7),(2200,.7),(2250,.2),(2300,0),(3560,0)]
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];kt=c.cKDTree(np.c_[X,Z]);t=np.array(PIATRA);pi=k['piatra']
    # râul de la pod, torentul care iese din lac, pârâul care se trece prin vad, firul de apă de pe poteca de sus
    i=(600+40)//2;iz=[(X[i]+(X[i+6]-X[i-6])/math.hypot(X[i+6]-X[i-6],Z[i+6]-Z[i-6])*0+u*(Z[i+6]-Z[i-6])/math.hypot(X[i+6]-X[i-6],Z[i+6]-Z[i-6]),Z[i]-u*(X[i+6]-X[i-6])/math.hypot(X[i+6]-X[i-6],Z[i+6]-Z[i-6])) for u in(-38,0,38)]
    r=[apa(din_harta(-26,-1166,330),.6,4,X,Z,(-2,30)),apa([(81,-150)]+[tuple(v) for v in din_harta(150,-430,560) if v[1]<-185],.5,4,X,Z,(9e3,9e4)),apa(din_harta(-155,540,230),.35,5,X,Z,(2250,2310)),apa(iz,.12,0,X,Z,(590,615))]
    lx,lz=VERNEY[:2];r=[tuple(v[c.map_coordinates(lac(),[(q[1]-lz)/4-.5,(q[0]-lx)/4-.5],order=1,mode='constant')<.6] for v in q) for q in r] # în lac nu mai curge
    kt=c.cKDTree(np.c_[k['X'],k['Z']]) # apa nu trece niciodată deasupra potecii pe care o taie
    def jos(x,z,y):q,i=kt.query(np.c_[x,z]);p=(q<4.6)&(np.abs(y-k['y'][i])<2.5);y=np.where(p,np.minimum(y,k['y'][i]-.2),y);return x,z,c.iso(y)
    r=[jos(*q) for q in r]
    k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3))
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);w=np.clip((d-40)/60,0,1);return pi(x,z)*(np.interp(i*2.-40,t[:,0],t[:,1])*(1-w)+.6*w).reshape(x.shape)
    k['piatra']=piatra;k['taie']=lambda x,z,y:fund(x,z,y+c.E0)-c.E0;c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie;c.H=H
if globals().get('HARTA') or __name__=='__main__':
    utmb.sectiune("tds-05",neted=6,cota=cota)
    if not globals().get('HARTA'):utmb.fara_sfarsit('tds-05',3496) # secțiunea 6 pleacă de aici; mai departe linia se întorcea
