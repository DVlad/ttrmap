"""UTMB, secțiunea 24: Champex-Lac – Plan de l'Au. Ce e la fel la toate e în utmb.py.
Linia comună e bună peste tot: malul lacului, trotuarul, poteca de lângă parapet, drumul forestier și scurtătura prin pădure se potrivesc cu filmul la ±10 m; doar între metrii 1200 și 1376 mergea pe taluzul din stânga șoselei, așa că e mutată cu 2,5 m la dreapta, pe asfalt.
Aici se adaugă doar: fundul lacului (relieful are la zi fața apei; o coborâm, ca malul să fie curat), drumul de lângă trotuar fără coroane deasupra și pârâul Durnand d'Arpette, pe sub podul de la metrul 2308."""
import math
import numpy as np
import utmb
ORIGINE=utmb.mijlocul('24');SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
import comun as c
from scipy import ndimage as nd
APA=1466.75 # fața lacului, din relief
def lacul():
    """Fața lacului din relieful fin, coborâtă cu până la 1,8 m spre mijloc."""
    a=c.fin_;N,n=int(c.f_['N']),int(c.f_['n']);lat=c.LAT0
    def loc(x,z):lon=c.LON0+x/c.KX;la=c.LAT0-z/c.KY;return ((1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*N-int(c.f_['y']))*n,((lon+180)/360*N-int(c.f_['x']))*n
    r0,c0=loc(940,840);r1,c1=loc(1560,1262);r0,c0,r1,c1=map(int,(r0,c0,r1,c1));q=a[r0:r1,c0:c1];m=np.abs(q-APA)<.12
    rs,cs=loc(1380,1234);m[int(rs)-r0:,int(cs)-c0:]=False # sub digul de la capăt e alt teren neted
    m=nd.binary_opening(m,iterations=2);l,_=nd.label(m);u,v=loc(1400,1150);m=l==l[int(u)-r0,int(v)-c0];pas=40075017*math.cos(math.radians(lat))/N/n
    q-=1.8*np.clip(nd.distance_transform_edt(m)*pas/7,0,1);print('lacul:',round(m.sum()*pas*pas/1e4,1),'ha')
lacul();c.fn_[:]=c.gaussian_filter1d(c.gaussian_filter1d(c.fin_,1.9,axis=0),1.9,axis=1)
COLTURI=[(1462,1492),(1548,1592),(1704,1732)] # colțuri unde harta sare de pe un drum pe altul: se taie drept
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    """Aceiași metri; din 6 în 6 m pe bucata mutată la dreapta."""
    q=[v for v in veche(nr,*a,**k) if not any(a<v[1]<b for a,b in COLTURI)];m=np.array([v[1] for v in q]);P=np.array([v[0] for v in q]);s=np.arange(1188,1389,6.);x,y=np.interp(s,m,P[:,0]),np.interp(s,m,P[:,1])
    tx,ty=np.gradient(x)*utmb.KX0,np.gradient(y)*utmb.KY0;l=np.hypot(tx,ty);d=2.5*np.clip((s-1188)/16,0,1)*np.clip((1388-s)/16,0,1)
    return [v for v in q if v[1]<1188]+[([float(u),float(w)],float(e)) for u,w,e in zip(x+ty/l*d/utmb.KX0,y-tx/l*d/utmb.KY0,s)]+[v for v in q if v[1]>1388]
utmb.bucata_liniei=bucata_liniei
STANA=(-1630.,-1343.) # mijlocul grajdului lung de la capăt
_scrie,_C=c.scrie,c.C
def scrie(nume,**k):
    """Fără coroane peste drum: până la metrul 1800 șoseaua e la dreapta trotuarului pe care se aleargă."""
    X,Z=k['X'],k['Z'];n=min(range(len(k['case'])),key=lambda i:math.dist(k['case'][i][:2],STANA[:2]));q=k['case'][n];print('grajdul: casa',n,q);k['case'][n]=(*STANA,34,10,q[4]+(90 if q[3]>q[2] else 0),1,5)
    s=np.arange(len(X))*2.-k['s0'];tx,tz=np.gradient(X),np.gradient(Z);l=np.hypot(tx,tz);o=[]
    for d in(0,3,6,9):
        i=(s<1800)&((s>235)|(d==0));o.append(np.c_[X-tz/l*d,Z+tx/l*d][i])
    T=c.cKDTree(np.vstack(o))
    def C(x,z):v=_C(x,z);return np.where(T.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(v))<2.6,0,v)
    c.C=C;_scrie(nume,**k);c.C=_C
c.scrie=scrie
utmb.sectiune("24",rau=("Durnand d'Arpette",2304))
