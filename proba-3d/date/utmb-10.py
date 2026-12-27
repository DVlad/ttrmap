"""UTMB, secțiunea 10: Les Chapieux – Les Mottets. Ce e la fel la toate e în utmb.py.
Linia comună (linie-1.json) merge pe șosea, pe malul de vest, până la La Ville des Glaciers. În film șoseaua se lasă la vreo 1,8 km: urmează o potecă prin iarbă, puntea peste
Torrent des Glaciers și poteca de pe malul de est, până la podul de la La Ville des Glaciers. La ieșirea din sat (metrii 290–520 ai liniei comune) linia face un ocol pe o potecă și se întoarce; în film se merge drept, pe șosea (DREPT). MALUL e trasă după altitudinile și kilometrii scriși pe film, din 20 în 20 s, pe relieful fin
(drumul cel mai potrivit, la 1–4 m pe înălțime), cu puntea, ravenele și drumul de căruțe din capăt puse unde se văd. Pe orizontală poate greși cu 10–20 m. Capetele sunt aceleași."""
import math
import utmb
from utmb import sectiune
# [x, z] în metrii scenei, față de mijlocul secțiunii: înlocuiește linia comună între metrii 1822 și 4992
DREPT=[(-1586,2084),(-1576,2074),(-1566,2064)]
MALUL=[(-635,1218),(-618,1196),(-594,1172),(-565,1154),(-535,1139),(-509,1117),(-483,1095),(-464,1066),(-444,1038),(-424,1010),(-407,979),(-386,952),(-363,927),(-340,902),(-314,880),(-295,866),(-281,863),(-266,877),
(-256,874),(-244,861),(-224,847),(-198,837),(-180,823),(-160,811),(-142,793),(-121,781),(-107,767),(-94,750),(-81,731),(-67,713),(-55,694),(-43,675),(-29,659),(-23,638),(-14,616),(-13,592),
(-8,571),(3,552),(17,535),(29,515),(37,492),(43,468),(47,444),(49,420),(54,398),(63,378),(72,356),(79,332),(85,308),(91,285),(101,265),(118,252),(136,238),(152,222),
(164,202),(178,184),(194,168),(207,149),(219,129),(230,108),(244,90),(258,72),(275,57),(294,44),(312,31),(324,12),(337,-6),(355,-19),(377,-29),(396,-42),(411,-59),(424,-78),
(436,-98),(446,-120),(457,-141),(470,-160),(485,-177),(502,-190),(522,-196),(545,-200),(566,-208),(584,-222),(600,-238),(617,-252),(638,-259),(662,-263),(683,-271),(702,-284),(718,-300),(729,-321),
(739,-343),(751,-363),(765,-381),(784,-394),(806,-404),(829,-413),(848,-426),(861,-445),(874,-464),(891,-477),(910,-486),(920,-502),(917,-522),(907,-541),(896,-561),(889,-584),(886,-608),(887,-632),
(890,-655),(900,-675),(914,-692),(931,-707),(948,-722),(964,-738),(977,-757),(985,-780),(988,-804),(987,-828),(983,-855),(977,-885),(969,-912),(958,-940),(948,-965),(944,-1000),(946,-1040),(953,-1080),
(959,-1120),(963,-1150),(968,-1180)]
_linia,_mijloc=utmb.linia,utmb.mijlocul('10');KX=111320.*math.cos(math.radians(_mijloc[1]));KY=111320.
_a=utmb.SECTIUNI['10'][1];_b=utmb.SECTIUNI['10'][2]
def linia(parte):
    L,d=_linia(parte);X=lambda T:[(_mijloc[0]+x/KX,_mijloc[1]-z/KY) for x,z in T];N=[p for p,m in zip(L,d) if m-_a<292]+X(DREPT)+[p for p,m in zip(L,d) if 520<m-_a<1822]+X(MALUL)+[p for p,m in zip(L,d) if m-_a>4992];e=[0.]
    for p,q in zip(N,N[1:]):e.append(e[-1]+math.hypot((q[0]-p[0])*utmb.KX0,(q[1]-p[1])*utmb.KY0))
    return N,e
utmb.linia=linia;_b=round(_b+linia(1)[1][-1]-_linia(1)[1][-1],1) # capătul rămâne în același loc
utmb.mijlocul=lambda nr:_mijloc;utmb.SECTIUNI['10']=(1,_a,_b,'Les Chapieux','Les Mottets')
PODURI=[(154,167)] # [de la, până la]: între capete drumul merge drept, nu coboară în albie
def cota(s,y):
    import numpy as np
    for a,b in PODURI:
        i=(s>a)&(s<b);k=np.interp([a,b],s,y);y=np.where(i,np.interp(s,[a,b],k),y)
    return y
def pietris(x,z):
    """Ce e alb în poza din satelit: lângă apă, albia largă de pietriș (rețeta o știe după cotă, `prundis`); sus, peste 1.750 m, calcarul la zi."""
    import numpy as np,comun as c
    X0,Z0,X1,Z1=x.min()-30,z.min()-30,x.max()+30,z.max()+30;n,m=int((X1-X0)/8),int((Z1-Z0)/8);p=c.sat(X0,Z0,X1-X0,Z1-Z0,n,m).astype(float)
    r,g=(c.map_coordinates(p[...,k],[(z-Z0)/8-.5,(x-X0)/8-.5],order=1,mode='nearest') for k in(0,1));alb=np.clip((r-g+6)/22,0,1)*np.clip((r-62)/50,0,1)
    d=c.cKDTree(np.array(APA_XZ())).query(np.c_[x.ravel(),z.ravel()])[0].reshape(x.shape);h=c.H(x,z,1);jos=np.clip((r-g+14)/22,0,1)*np.clip((r-58)/35,0,1)*np.clip((75-d)/15,0,1)
    return np.where(h>1750,alb,jos)
def APA_XZ():
    import numpy as np,comun as c
    r=[]
    for fel,nume,sec,tunel,pp in utmb.citeste('osm-1')['w']:
        if nume!='Torrent des Glaciers':continue
        w=np.array([((6.6+u/utmb.KX0-c.LON0)*c.KX,-(45.68+v/utmb.KY0-c.LAT0)*c.KY) for u,v in zip(pp[::2],pp[1::2])]);d=c.dist(w);s=np.arange(0,d[-1],5.);r+=list(zip(np.interp(s,d,w[:,0]),np.interp(s,d,w[:,1])))
    return r
if __name__=='__main__':sectiune("10",cota=cota,neted=6,rau=("Torrent des Glaciers",782),piatra=pietris)
