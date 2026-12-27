"""UTMB, secțiunea 19: Arnouvaz – Grand Col Ferret. Ce e la fel la toate e în utmb.py.
Linia comună se potrivește cu filmul, în afară de două locuri:
- ELENA: linia ocolea pe la ușa refugiului Elena; în film (9740–10010) drumul taie drept prin pajiștea cu măcriș, cu refugiul la vreo 100 m în stânga, și iese în drumul lat la prima cotitură. Poteca e trasă din direcția soarelui, viteza și altitudinile scrise pe film (se potrivesc la ±4 m cu relieful);
- PLECARE: la Arnouvaz linia mergea 40 m înapoi pe drumul pe care venise; înainte de metrul 0 e acum dreaptă.
Capetele au rămas pe loc.
Curg două ape, scrise una după alta în același câmp (`rauRupt` în rețetă le desparte): râul de la Arnouvaz și torentul de sub puntea de fier, până sus, în canionul de șist."""
import math
import utmb
ORIGINE=utmb.mijlocul('19');SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
ELENA=[(-70,-268),(-52,-289),(-33,-311),(-14,-332),(5,-352),(23,-372),(43,-393),(63,-412),(84,-433),(105,-452),(123,-470),(136,-484),(147,-496),(156,-505)]
utmb.mijlocul=lambda nr:ORIGINE
_L,_d=utmb.linia(2);_a,_b=utmb.SECTIUNI['19'][1:3];_KX=111320.*math.cos(math.radians(ORIGINE[1]))
geo=lambda x,z:(ORIGINE[0]+x/_KX,ORIGINE[1]-z/111320.)
_xz=lambda p:((p[0]-ORIGINE[0])*_KX,-(p[1]-ORIGINE[1])*111320.)
def linia(parte):
    i=next(i for i,m in enumerate(_d) if m>_a);k=(_a-_d[i-1])/(_d[i]-_d[i-1]);z0=[u+(v-u)*k for u,v in zip(_L[i-1],_L[i])];p0=_xz(z0);N=[geo(p0[0]-45,p0[1]+34),geo(p0[0]-20,p0[1]+15),z0]+[p for p,m in zip(_L,_d) if 0<m-_a<1796]+[geo(*q) for q in ELENA]+[p for p,m in zip(_L,_d) if m-_a>2288];e=[0.]
    for p,q in zip(N,N[1:]):e.append(e[-1]+math.hypot((q[0]-p[0])*utmb.KX0,(q[1]-p[1])*utmb.KY0))
    return N,e
utmb.linia=linia;_n=linia(2)[1];utmb.SECTIUNI['19']=(2,_n[2],round(_n[-1]-(_d[-1]-_b),1),'Arnouvaz','Grand Col Ferret')
PODURI=[(1645,1657)] # între capete drumul merge drept, nu coboară în albie
import comun as c
np=c.np
def cota(s,y):
    for a,b in PODURI:i=(s>a)&(s<b);y=np.where(i,np.interp(s,[a,b],np.interp([a,b],s,y)+.35),y)
    return y
def apa(P,jos,cauta,X,Z,liber):
    """O apă din 6 în 6 m, trasă în firul văii (ca la secțiunea 13); `liber` = [de la, până la] metrii unde are voie să taie poteca."""
    P=np.array(P,float);d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x+=o*tz/n;z-=o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;pod=(s>liber[0])&(s<liber[1]);w=c.gaussian_filter1d(np.where((q<7)&~pod,7-q,0),1.2)*1.3
    for j in np.nonzero((w>.1)&~pod)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=w[j]*u/m;z[j]+=w[j]*v/m
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
_ape=[np.array([_xz((6.6+u/utmb.KX0,45.68+v/utmb.KY0)) for u,v in zip(q[4][::2],q[4][1::2])]) for q in utmb.citeste('osm-2')['w']]
def din_harta(x,z,raza):
    """Apa din hartă care trece prin [x, z], numai cât e la cel mult `raza` metri de el, de sus în jos."""
    w=min(_ape,key=lambda q:np.hypot(q[:,0]-x,q[:,1]-z).min());d=c.dist(w);t=np.arange(0,d[-1],5.);p=np.c_[np.interp(t,d,w[:,0]),np.interp(t,d,w[:,1])];p=p[np.hypot(p[:,0]-x,p[:,1]-z)<raza]
    h=c.H(p[[0,-1],0],p[[0,-1],1]);return p if h[0]>h[1] else p[::-1]
def sist_negru(x,z):
    """Coastele de șist gol ale canionului de peste torent și ale râpei din stânga umărului (10500–11530 în film): unde relieful e abrupt; pe muchii rămân dungi de iarbă."""
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));h=lambda a,b:c.H(x+a,z+b,1);gx,gz=(h(8,0)-h(-8,0))/16,(h(0,8)-h(0,-8))/16
    scobit=np.clip((h(14,0)+h(-14,0)-2*h(0,0))/3,-1,1) # + = pe fundul unui șanț, − = pe muchie
    canion=np.clip((x-300)/60,0,1)*np.clip((1250-x)/150,0,1)*np.clip((z+290)/15,0,1)*np.clip((130-z)/60,0,1)*(gz>.1)
    rapa=np.clip((x-620)/20,0,1)*np.clip((880-x)/8,0,1)*np.clip((z+830)/15,0,1)*np.clip((-615-z)/12,0,1)
    return np.clip((np.hypot(gx,gz)-.62+.16*scobit)/.16,0,1)*np.maximum(canion,rapa)
_scrie=c.scrie
def scrie(nume,**k):
    # poza din august ia iarba arsă de pe terasă și de sub Elena drept piatră; în film e pajiște: lângă potecă, sub canion, piatra o pune doar rețeta
    pi=k['piatra'];jos=c.cKDTree(np.c_[k['X'],k['Z']][np.arange(len(k['X']))*2-40<2650]);k['piatra']=lambda x,z:np.maximum(pi(x,z)*np.clip((jos.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))-170)/90,0,1),sist_negru(x,z))
    X,Z=k['X'],k['Z'];r=[apa(din_harta(-870,908,430),.5,4,X,Z,(118,172)),apa(din_harta(-104,-146,800),.7,5,X,Z,(1642,1660))]
    k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[(len(q[0]),q[0][[0,-1]].round(),q[1][[0,-1]].round()) for q in r]);_scrie(nume,**k)
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("19",neted=6,cota=cota)
