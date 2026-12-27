"""UTMB, secțiunea 05: Bionnay – Les Contamines. Ce e la fel la toate e în utmb.py.
Linia comună (linie-1.json) nu e peste tot drumul din film. Trei bucăți sunt trase de mână, după relieful fin, coroane și film: JOS (drumul de câmp pe la șură, nu malul apei),
FANETE (pe sub căsuțe, fără cotul din hartă) și TRASA. Între metrii 2985 și 5660 ai liniei comune (linie-1.json) filmul merge pe alt drum decât șoseaua: rămâne pe malul stâng, prin cătune și fânețe,
trece Bon Nant pe podul de jos și urcă pe poteca de pe malul drept până în parcarea din Les Contamines. Restul e linia comună.
La sfârșit nu mai urcă pe Chemin du P'Tou: merge pe strada mare (STRADA) până în dreptul bisericii, unde începe utmb-06 (5738 m, față de 5887 pe linia comună)."""
import math
import utmb
from utmb import sectiune
# [x, z] în metrii scenei, față de mijlocul secțiunii
JOS=[(-88,-2150),(-77,-2122),(-64,-2085),(-56,-2052),(-50,-2020),(-40,-1980),(-22,-1932),(2,-1888),(28,-1860),(58,-1846),(90,-1830),(117,-1809),(143,-1780),(172,-1747),(204,-1716),(238,-1688),(262,-1662),(281,-1632),(294,-1602),(311,-1572),(334,-1540),(350,-1508)]
FANETE=[(208,-622),(208,-592),(205,-562),(200,-530),(196,-495),(191,-465),(183,-440),(172,-412)]
TRASA=[(127,2),(122,10),(108,17),(92,29),(80,43),(72,57),(67,68),(65,78),(63,90),(61,105),(57,125),(51,145),(46,165),(42,185),(37,205),(32,225),(25,250),(16,275),(6,300),(-2,325),(-7,350),(-8,375),(-7,398),(-5,416),(-8,440),
(-16,470),(-26,505),(-31,540),(-37,565),(-48,585),(-62,599),(-75,606),(-87,611),(-95,616),(-97,624),(-91,630),(-82,633),(-70,638),(-58,647),(-49,658),(-45,672),(-46,690),(-50,710),(-54,730),(-55,750),(-52,775),(-42,860),(-35,905),(-25,965),(-18,1030),(-13,1070),(-8,1090),(-5,1103),(-2,1114),(1,1130),(6,1160),
(15,1190),(29,1222),(43,1245),(55,1259),(65,1267),(75,1273),(81,1283),(78,1296),(69,1315),(62,1335),(58,1360),(56,1385),(48,1408),(39,1430),(34,1455),(33,1480),(33,1510),(37,1540),(46,1566),(53,1590),(50,1610),(43,1630),(39,1660),(43,1690),(50,1715),(56,1738),(49,1760),(33,1781),(17,1804),(1,1828),(-12,1850),(-19,1875),(-18,1900),
(-9,1930),(2,1958),(6,1990),(9,2020),(16,2050),(24,2080),(21,2110),(23,2140),(29,2170),(27,2195),(23,2215),(20,2235),(18,2260),(23,2285),(26,2310),(28,2335),(29,2360),(29,2385),(31,2405),(35,2422),(44,2438),(54,2454),(61,2464),(68,2468),(77,2472),(88,2476),(96,2484)]
# strada mare, din dreptul parcării până la biserică, unde începe utmb-06 (POARTA e s = 0 al ei); după POARTA sunt puncte din linia ei, ca drumul să meargă la fel mai departe
STRADA=[(107.4,2530),(112.5,2545),(118,2558.5),(123.9,2572.4),(126.7,2580.4),(130.1,2589.8),(133.6,2599.2)];POARTA=(6.727463,45.820966);DINCOLO=[(138.4,2616.4),(139.6,2625.4),(140.3,2637.3),(140.6,2649.3),(140.8,2661.4),(140.5,2673.4)]
_linia,_mijloc=utmb.linia,utmb.mijlocul('05');KX=111320.*math.cos(math.radians(_mijloc[1]));KY=111320.
def linia(parte):
    L,d=_linia(parte);a=utmb.SECTIUNI['04'][2] # începutul secțiunii pe linia comună
    N=[];m0=-1e9
    for m1,m2,T in((513,1343,JOS),(2292,2532,FANETE),(2972,5668,TRASA)):N+=[p for p,m in zip(L,d) if m0<=m-a<m1]+[(_mijloc[0]+x/KX,_mijloc[1]-z/KY) for x,z in T];m0=m2
    lonlat=lambda T:[(_mijloc[0]+x/KX,_mijloc[1]-z/KY) for x,z in T]
    N+=[p for p,m in zip(L,d) if m0<m-a<m0+100 and (_mijloc[1]-p[1])*KY<2524]+lonlat(STRADA)+[POARTA]+lonlat(DINCOLO)
    e=[0.]
    for p,q in zip(N,N[1:]):e.append(e[-1]+math.hypot((q[0]-p[0])*utmb.KX0,(q[1]-p[1])*utmb.KY0))
    return N,e
b1=linia(1)[1][-1-len(DINCOLO)] # secțiunea se termină în POARTA
utmb.linia=linia;utmb.mijlocul=lambda nr:_mijloc;utmb.SECTIUNI['05']=(1,24600,b1,'Bionnay','Les Contamines')
SATELIT=utmb.SATELIT.replace('S2A_32TLR_20250808_1','S2B_32TLR_20250811_0') # poza comună are un nor chiar peste valea asta
PODURI=[(3018,3030),(3605,3619),(4115,4133),(4297,4321)] # [de la, până la]: între capete drumul merge drept, nu coboară în albie
def cota(s,y):
    import numpy as np
    for a,b in PODURI:
        i=(s>a)&(s<b);k=np.interp([a,b],s,y);y=np.where(i,np.interp(s,[a,b],k),y)
    return y
if __name__=='__main__':sectiune("05",cota=cota,neted=6,rau=("Le Bon Nant",3400))
