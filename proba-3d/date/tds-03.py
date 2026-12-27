"""TDS, secțiunea 3: Alpe Berrio Blanc – Arpettes. Ce e la fel la toate e în utmb.py.
Linia comună e cea din film de la un capăt la altul (aici doar se îndreaptă pe cele două poduri): drumul de pietriș de pe versantul stâng al văii Chavannes, ieșirea din drum după ruina de la metrul 4190, cele patru cotituri din pajiște și puntea de scânduri. Verificată cu relieful de 5 m (drumul se vede săpat în el), cu văile torenților, grajdul lung, ruina și altitudinile scrise pe film.
Curg trei ape, scrise una după alta (`rauRupt` în rețetă le desparte): Torrente di Chavannes (bucata de sus lipsește din hartă și e trasă pe fundul văii, după poză), torentul care vine din sud, peste care e podul de la capăt, și pârâul care cade pe versant până la drum, la metrul 600.
Poza din satelit e din august, cu iarba uscată; filmul e din iulie, cu verde crud: iarba cafenie se înverzește, iar piatra rămâne."""
import math
import utmb
_mij=utmb.mijlocul('tds-03');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
import comun as c
np=c.np
PODURI=[(4692,4706),(4761,4776)] # [de la, până la]: aici drumul merge drept, nu coboară în albie
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    """Pe poduri linia e dreaptă: scoate punctele dintre capete (metrul 0 și cel de la capăt rămân pe loc)."""
    q=veche(nr,*a,**k);L=np.array([p for p,_ in q]);m=np.array([x for _,x in q]);la=lambda x:[float(np.interp(x,m,L[:,0])),float(np.interp(x,m,L[:,1]))]
    for x0,x1 in((4687,4711),(4760,4779)):q=[v for v in q if v[1]<x0]+[(la(x0),float(x0)),(la(x1),float(x1))]+[v for v in q if v[1]>x1]
    return q
utmb.bucata_liniei=bucata_liniei
def cota(s,y):
    for a,b in PODURI:i=(s>a)&(s<b);y=np.where(i,np.interp(s,[a,b],np.interp([a,b],s,y)+.25),y)
    return y
_ape=[np.array([((6.6+u/utmb.KX0-_mij[0])*c.KX,-(45.68+v/utmb.KY0-_mij[1])*c.KY) for u,v in zip(q[4][::2],q[4][1::2])]) for q in utmb.citeste('osm-4')['w']]
def din_harta(x,z):
    """Apa din hartă care începe în [x, z]."""
    return min(_ape,key=lambda q:np.hypot(*(q[0]-(x,z))))
SUS_DE_HARTA=[(-1420,-1435),(-1200,-1425),(-1000,-1350),(-850,-1290),(-700,-1195),(-560,-1060),(-450,-930),(-350,-790)]
def apa(P,jos,cauta,X,Z,liber):
    """O apă din 6 în 6 m, trasă în firul văii (ca la utmb-19); `liber` = metrii unde are voie să taie poteca."""
    P=np.array(P,float);P=P[np.r_[True,np.hypot(*np.diff(P,axis=0).T)>1]];d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);x=c.gaussian_filter1d(x,2);z=c.gaussian_filter1d(z,2);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x=x+o*tz/n;z=z-o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);s=i*2.-40;pod=(s>liber[0])&(s<liber[1]);w=c.gaussian_filter1d(np.where((q<7)&~pod,7-q,0),1.2)*1.3
    for j in np.nonzero((w>.1)&~pod)[0]:u,v=x[j]-X[i[j]],z[j]-Z[i[j]];m=max(math.hypot(u,v),.3);x[j]+=w[j]*u/m;z[j]+=w[j]*v/m
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((140-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    r,g,b=r*(1-.12*k)+4*k,g*(1+.13*k)+5*k,b*(1-.12*k);m=(r+g+b)/3;v=np.clip((g-r-12)/40,0,1)*.3;return np.stack([r+(m-r)*v,g+(m-g)*v,b+(m-b)*v],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];kt=c.cKDTree(np.c_[X,Z]);pi=k['piatra']
    sus=din_harta(209,-1066);C=np.vstack([SUS_DE_HARTA]+[din_harta(*q) for q in((-275,-670),(112,-212),(346,641),(778,1495),(1198,1603))]);T=din_harta(781,2376);T=T[T[:,1]<2030]
    P=din_harta(-564,-1919);d,i=kt.query(P);P=P[:d.argmin()+1];P=np.vstack([P[:-1],P[-1]+(P[-2]-P[-1])/np.hypot(*(P[-2]-P[-1]))*6])
    r=[apa(C,.5,9,X,Z,(4684,4712)),apa(T,.5,5,X,Z,(4756,4782)),apa(P,.02,4,X,Z,(0,0))];k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('ape',[(len(q[0]),q[0][[0,-1]].round(),q[1][[0,-1]].round(),q[2][[0,-1]].round()) for q in r])
    rx,rz=r[0][0],r[0][1];kr=c.cKDTree(np.c_[rx,rz]);poza=_sat(-2300,-2300,4600,4600,575,575).astype(float).min(-1)
    def piatra(x,z):
        """Lângă drum piatra o pune rețeta; pe versantul lui, poza ia drept stâncă iarba arsă. Peste râu rămân stâncile și conurile de grohotiș, plus pereții negri, unde relieful e abrupt. Pe firul râului: prundișul alb din poză."""
        x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));q,i=kt.query(np.c_[x.ravel(),z.ravel()]);i=np.clip(i,1,len(X)-2);st=(((x.ravel()-X[i])*(Z[i+1]-Z[i-1])-(z.ravel()-Z[i])*(X[i+1]-X[i-1]))>0).reshape(x.shape);q=q.reshape(x.shape)
        h=lambda a,b:c.H(x+a,z+b,1);panta=np.hypot(h(8,0)-h(-8,0),h(0,8)-h(0,-8))/16;scobit=np.clip((h(14,0)+h(-14,0)+h(0,14)+h(0,-14)-4*h(0,0))/5,-1,1) # + = pe fundul unui jgheab
        dr=kr.query(np.c_[x.ravel(),z.ravel()])[0].reshape(x.shape);alb=c.map_coordinates(poza,[(z+2300)/8-.5,(x+2300)/8-.5],order=1,mode='nearest')
        lunca=np.where(z<200,26,13);prund=np.clip((lunca-dr)/9,0,1)*np.clip((alb-62)/26,.25,1)*np.clip((q-10)/8,0,1)
        perete=np.clip((panta-.74+.14*scobit)/.2,0,1)*np.where(st,.55*np.clip((q-110)/90,0,1),np.clip((q-90)/60,0,1))
        return np.maximum.reduce([pi(x,z)*np.where(st,.4*np.clip((q-90)/120,0,1),np.clip((q-45)/60,0,1))*np.clip((dr-25)/30,0,1),perete,prund])
    def poze(x0,z0,lx,lz,n,m):
        """Poza înverzită, cu prundișul deschis la culoare de o parte și de alta a râului, lat în lunca de sus."""
        p=verde(x0,z0,lx,lz,n,m).astype(float);xx,zz=np.meshgrid(x0+(np.arange(n)+.5)/n*lx,z0+(np.arange(m)+.5)/m*lz)
        if lx>9000:return p.astype('u1')
        dr,i=kr.query(np.c_[xx.ravel(),zz.ravel()],distance_upper_bound=60);dr=dr.reshape(xx.shape);w=np.interp(zz,[-1300,-300,300,700],[17,20,12,7])*(1+.35*np.sin(xx/37)*np.cos(zz/29));k=(np.clip((w-dr)/5,0,1)*.8)[...,None]
        return (p*(1-k)+np.array([168,166,158])*k).clip(0,255).astype('u1')
    k['piatra']=piatra;c.sat=poze;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-03",neted=6,cota=cota,far=(12000,281))
