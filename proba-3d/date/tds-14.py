"""TDS, secțiunea 14: Col de la Sauce – La Gittaz. Ce e la fel la toate e în utmb.py.
Linia comună e cea din film până în lunca de la La Gittaz (serpentinele, vadul, brâul tăiat în peretele defileului se văd în poza aeriană IGN și se potrivesc cu altitudinile din film). De la metrul 4170 tăia drept prin pajiște și peste râu: CAPAT e poteca din poza aeriană, cu puntea de peste râu, drumul de pietriș, parcarea și urcușul printre case, ca la sfârșitul primului film și începutul celui de-al doilea.
Punctul de la s = 0 și capătul sunt cele comune; capătul comun e la vreo 17 m la sud de poteca adevărată.
Curg cinci ape, scrise una după alta (`rauRupt` în rețetă le desparte): torentul Gittaz până în defileu și de acolo în jos, Ruisseau des Cavets și cei doi torenți care coboară de sub Roches Merles."""
import math
import utmb
_mij=utmb.mijlocul('tds-14');ORIGINE=_mij;SATELIT=utmb.SATELIT
_poza=lambda lon,lat,dlon,dlat,w,h,q:[(lon+x/w*dlon,lat-y/h*dlat) for x,y in q]
# după poza aeriană: lunca, apoi râul, drumul și casele
CAPAT=_poza(6.6735,45.7225,.0115,.006,1338,1000,[(800,322),(740,290),(690,262),(640,246),(560,228),(500,232)])+_poza(6.673,45.7255,.006,.005,1118,1335,[(800,1168),(715,1140),(660,1130),(550,1138),(440,1152),(372,1148),(346,1122),(318,1054),(298,1043),(262,1020),(246,1000),(248,960),(255,925),(253,872),(238,845),(222,815),(224,785),(236,764),(258,750),(275,738),(281,715),(283,688),(294,670),(322,662),(368,652),(412,643)])
_veche=utmb.bucata_liniei;_a=utmb.SECTIUNI['tds-14'][1]
def _noua():
    v=_veche('tds-14');L=utmb.SECTIUNI['tds-14'][2]-_a;k=[p for p,_ in v];m=[x for _,x in v];cap=(float(utmb_np.interp(L,m,[p[0] for p in k])),float(utmb_np.interp(L,m,[p[1] for p in k])))
    q=[(tuple(p),x) for p,x in v if x<4165];d=q[-1][1];p0=q[-1][0]
    def pune(p):
        nonlocal d,p0;d+=math.hypot((p[0]-p0[0])*utmb.KX0,(p[1]-p0[1])*utmb.KY0);p0=p;q.append((tuple(p),d))
    for p in CAPAT+[cap]:pune(p)
    l=d
    for p,x in v:
        if x>L+3:pune(p)
    return q,l
import numpy as utmb_np
_linia,_L=_noua();_l=list(utmb.SECTIUNI['tds-14']);print('linia comună',_l[2]-_l[1],'m, acum',round(_L,1));_l[2]=_l[1]+_L;utmb.SECTIUNI['tds-14']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
geo=lambda q:np.array([((a-_mij[0])*c.KX,-(b-_mij[1])*c.KY) for a,b in q])
def ape(nume,lon,lat):
    """Apa din hartă cu numele dat, care începe lângă [lon, lat]."""
    r=[(q[1],[(6.6+u/utmb.KX0,45.68+v/utmb.KY0) for u,v in zip(q[4][::2],q[4][1::2])]) for q in utmb.citeste('osm-4')['w']];return min((q for n,q in r if n==nume),key=lambda q:math.hypot((q[0][0]-lon)*utmb.KX0,(q[0][1]-lat)*utmb.KY0))
G='Torrent de la Gittaz'
MARE=[p for p in ape('',6.70726,45.71547)]+ape('',6.70156,45.7214)+[p for p in ape(G,6.70166,45.72341) if p[0]<6.699 and p[0]>6.6932]+_poza(6.682,45.725,.0145,.0045,2000,888,[(1535,360),(1480,352),(1420,348),(1340,350),(1280,340),(1220,320)])+[p for p in ape(G,6.69085,45.72334) if p[0]<6.6905]+ape(G,6.67866,45.72266)+[p for p in ape(G,6.67548,45.72165) if p[0]<6.675]
VADURI=[(1630,1680),(2160,2200),(2750,2800),(3930,4090),(4620,4660)] # unde are voie apa să taie poteca
def apa(P,jos,cauta,X,Z):
    """O apă din 6 în 6 m, trasă în firul văii (ca la secțiunea 3)."""
    P=geo(P);P=P[np.r_[True,np.hypot(*np.diff(P,axis=0).T)>1]];d=c.dist(P);t=np.arange(0,d[-1],6.);x=c.gaussian_filter1d(np.interp(t,d,P[:,0]),1.5);z=c.gaussian_filter1d(np.interp(t,d,P[:,1]),1.5);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x=x+o*tz/n;z=z-o*tx/n
    kt=c.cKDTree(np.c_[X,Z]);q,i=kt.query(np.c_[x,z]);s=i*2.-40;vad=np.any([(s>a)&(s<b) for a,b in VADURI],0);w=c.gaussian_filter1d(np.where((q<7)&~vad,7-q,0),1.2)*1.3
    for j in np.nonzero((w>.1)&~vad)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=w[j]*u/m;z[j]+=w[j]*v/m
    q,i=kt.query(np.c_[x,z]);r=(q<520);j=np.nonzero(np.diff((q<4).astype(int))==1)[0];print('  apa taie poteca la',[int(i[a+1]*2-40) for a in j])
    x,z=x[r],z[r];return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
def cota(s,y):
    """Pe puntea de scânduri drumul merge drept, puțin peste apă."""
    i=(s>4632)&(s<4648);return np.where(i,np.interp(s,[4632,4648],np.interp([4632,4648],s,y)+.25),y)
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pajiștile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.2*k)+2*k,g*(1+.22*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];r=[apa([p for p in MARE if p[0]>6.6850],.7,9,X,Z),apa([p for p in MARE if p[0]<6.6843],.6,9,X,Z),apa(ape('Ruisseau des Cavets',6.70122,45.72931),.4,6,X,Z),apa(ape('',6.69054,45.7153),.4,6,X,Z),apa(ape('',6.69085,45.71811),.3,5,X,Z)]
    k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[(len(q[0]),q[2][[0,-1]].round()) for q in r])
    kt=c.cKDTree(np.c_[X,Z]);C=c.C;c.C=lambda x,z:np.where(kt.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))<2.6,0,C(x,z))
    for i,h in enumerate(k['case']):d,j=kt.query(h[:2]);print('  casa',i,[round(v,1) for v in h],'la metrul',int(j*2-40),round(float(d)),'m')
    pi=k['piatra'];pt=c.cKDTree(np.c_[X,Z])
    def piatra(x,z):
        """Lângă potecă piatra o pune rețeta; pereții defileului, prea abrupți ca să țină iarbă, sunt stâncă goală, deși în poză sunt în umbră."""
        x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));q,i=pt.query(np.c_[x.ravel(),z.ravel()]);q=q.reshape(x.shape);s=(i*2.-40).reshape(x.shape);h=lambda a,b:c.H(x+a,z+b,1);panta=np.hypot(h(7,0)-h(-7,0),h(0,7)-h(0,-7))/14
        return np.maximum(pi(x,z)*np.clip((q-14)/30,0,1),np.clip((panta-.85)/.3,0,1)*np.where((s>2400)&(s<3330),1,.6)*np.where((s>3000)&(s<3234),1,np.clip((q-6)/6,0,1)))
    k['piatra']=piatra;c.sat=verde;_scrie(nume,**k);c.sat,c.C=_sat,C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-14",neted=5,cota=cota)
