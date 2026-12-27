"""UTMB, secțiunea 12: Col de la Seigne – Rifugio Elisabetta. Ce e la fel la toate e în utmb.py.
Linia comună diferă de film în trei locuri; aici se înlocuiesc doar bucățile acelea (linie-1.json a rămas cum era), în metrii scenei, după relieful de 5 m, altitudinile și kilometrii scriși pe film și încotro se uită camera:
- PUNTE: puntea de lemn e unde relieful arată albia torentului, dreaptă, nu 30 m mai sus, pe versant;
- COT: după tăpșanul de la metrul 4300 poteca mai coboară o bucată spre refugiu și abia apoi face cotul spre nord-vest; pe hartă cotul e cu vreo 60 m mai devreme și cu 20 m mai sus;
- REFUGIU: în film se ajunge la refugiu pe poteca de sub versant, la dreapta drumului de pietriș; linia o lua pe drum, trecea de casă și se întorcea.
Punctul de la capăt (metrul 5365 al liniei comune) a rămas pe loc: e la colțul de apus al curții refugiului; de acolo începe secțiunea 13."""
import utmb
ORIGINE=(6.8224,45.7591) # originea scenei rămâne pe loc și după ce se schimbă linia
PUNTE=[(-267,566),(-263.5,559),(-253,546),(-251,538),(-256,528)]
COT=[(745,-786),(766,-795),(786,-804),(803,-811.5),(811,-818),(810.5,-825),(804,-831),(794,-839),(787,-847),(787,-854),(794,-859),(804,-859),(814,-851)]
REFUGIU=[(1046.5,-835),(1052,-830.5),(1058,-833),(1063,-841),(1068,-842),(1075,-838),(1080,-841),(1082,-849),(1084,-860),(1090,-870),(1100,-876),(1112,-880),(1125,-884),(1136,-888.5)]
# [de la, până la (metri în linia comună), ce se pune în loc]
BUCATI=[(1084,1158,PUNTE),(4446,4722,COT),(5056,5360,REFUGIU)]
import math
utmb.mijlocul=lambda nr:ORIGINE
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    q=veche(nr,*a,**k);kx=111320*math.cos(math.radians(ORIGINE[1]))
    for de,la,p in BUCATI:q=[v for v in q if v[1]<de]+[([ORIGINE[0]+x/kx,ORIGINE[1]-z/111320],de+(la-de)*(i+.5)/len(p)) for i,(x,z) in enumerate(p)]+[v for v in q if v[1]>la]
    return q
utmb.bucata_liniei=bucata_liniei
def piatra(x,z):
    """Stâncă și grohotiș la zi, ca în utmb.py, plus calcarul alb de tot și cel din umbră, pe care regula comună („mai roșu decât verde”) le ia drept iarbă."""
    import comun as c;np=c.np;global poza
    if poza is None:poza=c.sat(-2000,-2000,4000,4000,500,500).astype(float)
    R,G,B=(c.map_coordinates(poza[...,k],[(z+2000)/8-.5,(x+2000)/8-.5],order=1,mode='nearest') for k in range(3))
    return .72*np.maximum.reduce([np.clip((R-G+6)/22,0,1)*np.clip((R-62)/50,0,1),np.clip((np.minimum(G,B)-130)/50,0,1),np.clip((15-G+B)/6,0,1)*np.clip((R-G+8)/6,0,1)])*(c.H(x,z,1)>1750)
poza=None
utmb.sectiune("12",rau=("",1100),piatra=piatra)
