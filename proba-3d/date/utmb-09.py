"""UTMB, secțiunea 09: Croix du Bonhomme – Les Chapieux. Ce e la fel la toate e în utmb.py.
Linia comună are două locuri greșite, refăcute aici: FERMA, unde poteca ocolește pe drumul de pietriș, și satul. Acolo făcea un ocol prin câmp, pe lângă pârâu; în film poteca iese de sub mal în drumul asfaltat, iar drumul merge spre sud,
pe lângă magazin, trece podul de lemn peste Le Racle până la punctul de alimentare, apoi se întoarce pe același drum. SAT e bucata asta, trasă după relieful fin și film;
dusul e pe marginea dinspre apus, întorsul pe cea dinspre răsărit. Capetele secțiunii sunt aceleași ca în linia comună."""
import math
import utmb
PODUL=(3575,3634) # peste podul de piatră drumul merge drept, nu cotește deasupra apei
PODUL_=[(267.5,806),(264,815),(259.5,824),(255,833),(251.5,843)]
FERMA=(3888,3992) # poteca nu taie de-a dreptul pajiștea: drumul de pietriș merge mai departe pe sub pantă, iar din el poteca se întoarce spre grajd (se văd amândouă în relieful fin)
FERMA_=[(76,1025),(71.5,1036),(68.5,1047),(67.3,1060),(66.8,1075),(66.5,1088),(67.5,1097),(71,1102.5),(77,1103),(85,1099.5),(94,1094.5),(103,1089.5),(110,1086.5),(114.5,1088.5),(115,1095)]
SATUL=(4874,5286) # metrii din linia comună care se înlocuiesc
# [x, z] în metrii scenei, față de mijlocul secțiunii
SAT=[(552,1374),(554.5,1385),(558,1395),(563,1405),(568.5,1415),(575,1424),(580,1432),(583,1442),(586.4,1452),(590,1462),(591.3,1472),(590.3,1480),(589.5,1486),(591.5,1489),(593.5,1486),(593.3,1480),(592.3,1472),(591,1462),(588.6,1452),(586.3,1442),(583.8,1432),(580.4,1422)]
_mijloc=utmb.mijlocul('09');KX=111320.*math.cos(math.radians(_mijloc[1]));KY=111320.
_veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    q=_veche(nr,*a,**k);m1=SATUL[1]
    if nr!='09' or q[-1][1]<m1:return q
    i=next(i for i,v in enumerate(q) if v[1]>=m1);(p,u),(r,w)=q[i-1],q[i];t=(m1-u)/(w-u);q.insert(i,(tuple(p[j]+(r[j]-p[j])*t for j in(0,1)),float(m1))) # punctul de la capăt rămâne pe loc
    lonlat=lambda x,z:(_mijloc[0]+x/KX,_mijloc[1]-z/KY)
    for x0,x1,T in((*PODUL,PODUL_),(*FERMA,FERMA_),(*SATUL,SAT)):q=[v for v in q if v[1]<=x0]+[(lonlat(*c),x0+(x1-x0)*(n+.5)/len(T)) for n,c in enumerate(T)]+[v for v in q if v[1]>=x1]
    return q
utmb.bucata_liniei=bucata_liniei;utmb.mijlocul=lambda nr:_mijloc
PODURI=[(3595,3611),(3854,3867),(5040,5053),(5087,5100)] # [de la, până la]: între capete drumul merge drept, nu coboară în albie
def piatra(x,z):
    """Stâncă și grohotiș la zi, din satelit, dar numai unde se văd și în film: sub 2030 m petele maronii sunt fânețe uscate și poteci, nu piatră, iar lângă potecă e mai mult pietriș decât blocuri."""
    import comun as c;np=c.np;m=utmb.M;global _s
    if _s is None:
        x0,z0,L=-1150,-1950,3600;pz=c.sat(x0,z0,2300,L,288,450).astype(float);_s=(x0,z0,[c.gaussian_filter1d(pz[...,k],.6,axis=0) for k in(0,1)])
        P=np.array([((p[0]-_mijloc[0])*KX,-(p[1]-_mijloc[1])*KY) for p,_ in bucata_liniei('09')]);_s+=(c.cKDTree(np.vstack([np.linspace(a,b,9)[:-1] for a,b in zip(P,P[1:])])),)
    x0,z0,b,kt=_s;R,G=(c.map_coordinates(v,[(z-z0)/8-.5,(x-x0)/8-.5],order=1,mode='nearest') for v in b);d=kt.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))
    return np.clip((R-G+6)/22,0,1)*np.clip((R-62)/50,0,1)*np.clip((c.H(x,z,1)-2020)/40,0,1)*(.4+.6*np.clip((d-6)/25,0,1))
_s=None
def cota(s,y):
    import numpy as np
    for a,b in PODURI:
        i=(s>a)&(s<b);k=np.interp([a,b],s,y);y=np.where(i,np.interp(s,[a,b],k),y)
    return y
if __name__=='__main__':
    utmb.sectiune("09",cota=cota,neted=5,piatra=piatra,rau=("Ruisseau de la Raja",3604))
    if not getattr(utmb.M,'HARTA',None):
        import json
        f=__file__[:-3]+'.json';j=json.load(open(f))
        # refugiul stă în bucla potecii, fără s-o calce; dincolo de capătul liniei se văd casele de la ieșirea din sat (din osm-1.json)
        j['case'][2]=[-697,-1442.5,27,15,81,0,0]
        j['case']+=[[602.6,1359.2,21.5,24,42,0,0],[575.5,1355,17,8.5,63,0,0],[602.2,1331.4,11.5,6.5,48,0,0],[615.2,1346.4,8,16.5,42,0,0],[645.2,1291.4,11,14,57,0,0],[637.2,1301.4,10,11,66,0,0],[636.2,1352.4,7.5,6.5,48,0,0],[678.3,1317.4,5,4,42,0,0]]
        json.dump(j,open(f,'w'))
