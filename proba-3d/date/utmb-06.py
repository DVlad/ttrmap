"""UTMB, secțiunea 06: Les Contamines – Notre-Dame de la Gorge. Ce e la fel la toate e în utmb.py.
Linia comună (linie-1.json) merge pe poteca de pe malul lui Bon Nant; filmul nu. În film se merge pe strada mare prin fața bisericii, peste Nant d'Armancette, apoi pe drumul care urcă prin cătunele de la marginea pădurii,
coboară la parcarea de la capătul satului, ia șoseaua, trece prin parcul de schi fond și pe lângă lacul de agrement și ajunge pe malul stâng abia la podul de la lac. SUS ține până acolo, JOS e sfârșitul, pe drumul drept până la biserică,
iar între ele e linia comună. Trase de mână după relieful fin, satelit, case și film. s = 0 s-a mutat pe stradă, în dreptul bisericii din Les Contamines; capătul e cel vechi."""
import math
import utmb
from utmb import sectiune
# [x, z] în metrii scenei, față de mijlocul secțiunii; primul punct e înainte de s = 0
SUS=[(380,-1750),(384,-1715),(389,-1683),(396,-1655),(405,-1630),(413,-1608),(417.5,-1595),(424,-1577),(427,-1558),(428,-1525),(427,-1490),(430,-1470),(437,-1450),(447,-1432),(460,-1409),(476,-1383),(491,-1355),(501,-1333),(505,-1315),(504,-1300),(500,-1282),(496,-1258),(491,-1235),(487,-1210),(483,-1185),(474,-1162),(460,-1140),(444,-1118),(428,-1097),(414,-1075),(405,-1050),(400,-1020),(398,-985),(400,-955),(403,-930),(404.5,-905),(411.5,-883),
(426,-864),(441,-848),(451,-828),(456,-805),(457,-775),(457,-745),(458,-715),(463,-690),(472,-665),(484,-642),(500,-624),(522,-614),(548,-608),(575,-609),(602,-611),(627,-614),(647,-622),(661,-633),(669,-638),(672,-633),(668,-620),(659,-602),(646,-580),(631,-556),(616,-532),(603,-508),(592,-482),(581,-456),(571,-428),(563,-400),(555,-374),(543,-350),(526,-327),(507,-309),(487,-291),(466,-271),(443,-249),(420,-228),(396,-206),(375,-183),(361,-158),(351,-132),(345,-112),
(349,-95),(356,-78),(359,-60),(358,-40),(354,-18),(349,5),(346,30),(344,55),(341,85),(338,115),(334,136),(326,147),(315,146),(308,136),(306,118),(307,100),(305,82),(297,70),(285,66),(274,71),(262,84),(255,102),(252,125),(249,150),(245,175),(239,200),(233,225),(228,250),(222,275),(212,300),(203,325),(199,350),(201,372),(211,390),(221,406),(218,430),(211,452),(208,475),(204,500),(196,516),(180,520),(160,519),(140,521),(123,530),(108,547),(95,566),(82,584),(70,597),(58,603),(38,603),(31,612)]
JOS=[(-318,1332),(-328,1350),(-344,1367),(-367,1382),(-392,1398),(-411,1424),(-427,1460),(-441,1500),(-455,1545),(-467,1583),(-478,1610),(-488,1626),(-500,1638)]
_linia,_mijloc=utmb.linia,utmb.mijlocul('06');KX=111320.*math.cos(math.radians(_mijloc[1]));KY=111320.
_lonlat=lambda T:[(_mijloc[0]+x/KX,_mijloc[1]-z/KY) for x,z in T]
_L,_d=_linia(1);_a,_b=utmb.SECTIUNI['06'][1:3]
def linia(parte):
    N=_lonlat(SUS)+[p for p,m in zip(_L,_d) if 2660<m-_a<3470]+_lonlat(JOS)
    i=next(k for k in range(len(_d)) if _d[k]>=_b);k=(_b-_d[i-1])/(_d[i]-_d[i-1]);N.append(tuple(_L[i-1][j]+k*(_L[i][j]-_L[i-1][j]) for j in(0,1)));e=[0.]
    for p,q in zip(N,N[1:]):e.append(e[-1]+math.hypot((q[0]-p[0])*utmb.KX0,(q[1]-p[1])*utmb.KY0))
    e0=e[7];b1=e[-1]-e0;X,Z=(N[-1][0]-_mijloc[0])*KX,(_mijloc[1]-N[-1][1])*KY # dincolo de capăt, pe lângă biserică, nu prin ea
    return N+_lonlat([(X-15,Z+20),(X-35,Z+62)]),[v-e0 for v in e]+[b1+25,b1+71]
utmb.linia=linia;utmb.mijlocul=lambda nr:_mijloc;utmb.SECTIUNI['06']=(1,0.,linia(1)[1][-3],'Les Contamines','Notre-Dame de la Gorge')
# podurile: [metrul, cota tablierului sau None = cota drumului de acolo]; peste Nant d'Armancette (Bon Nant de lângă el e altul) și cel cocoșat peste Bon Nant, la lac
PODURI=[[(676,None),(712,None)],[(2844,None),(2857,1180.6),(2880,1180.6),(2896,None)]]
def cota(s,y):
    import numpy as np
    for P in PODURI:
        a=[p for p,_ in P];v=[np.interp(p,s,y) if c is None else c for p,c in P];y=np.where((s>a[0])&(s<a[-1]),np.interp(s,a,v),y)
    return y
if __name__=='__main__':sectiune("06",cota=cota,neted=5,rau=("Le Bon Nant",2869))
