"""TDS, secțiunea 15: La Gittaz – Col de la Gittaz. Ce e la fel la toate e în utmb.py.
Linia comună e cea din film aproape peste tot (altitudinile din film se potrivesc la ±8 m; în film se văd drumul, serpentinele, ruina și firul de sub poteca lată). PAJISTE: sus, linia comună mergea până la capătul potecii și se întorcea; filmul o lasă mai devreme și taie pajiștea peste petecul de pietre albe, unde nu e potecă (tras din ochi, ±10 m).
Capetele au rămas pe loc. Poza din satelit e din august, cu iarba uscată; filmul e din iulie: ce e cafeniu se înverzește, piatra rămâne."""
import math
import utmb
_mij=utmb.mijlocul('tds-15');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
PAJISTE=[(6.672075,45.743571),(6.671968,45.743549),(6.671785,45.743549),(6.671571,45.743594),(6.671388,45.743646)]
def _noua():
    q=utmb.bucata_liniei('tds-15');N=[(tuple(p),x) for p,x in q];P=[p for p,x in N if x<3960]+PAJISTE+[p for p,x in N if x>4090];capat=next(p for p,x in N if x>=5410);e=[q[0][1]]
    for p,r in zip(P,P[1:]):e.append(e[-1]+math.hypot((r[0]-p[0])*utmb.KX0,(r[1]-p[1])*utmb.KY0))
    return list(zip(P,e)),e[P.index(capat)]
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-15']);_l[2]=_l[1]+_lung;utmb.SECTIUNI['tds-15']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np;_scrie,_sat=c.scrie,c.sat
def verde(*a):
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    q=np.stack([r*(1-.12*k)+4*k,g*(1+.26*k)+9*k,b*(1-.15*k)],-1);return q.clip(0,255).astype('u1')
# casele din La Gittaz, din spatele începutului (`sectiune` ia doar ce e în dreptul drumului): [x, z, lungime, lățime, rotire, etaje, fel]
CASE=[(583,1214,13,20,81,0,0),(580,1194,17,13.5,0,0,0),(558,1170,15,12.5,0,0,0),(552,1205,12,6.5,87,0,0)]
# Poza ia drept stâncă și lutul gol al ravenelor, și iarba uscată: [metrul, cât din „piatra” rămâne lângă potecă, cât mai departe de 80 m]
PIATRA=[(-40,.1,.2),(1500,.1,.2),(3050,.05,.25),(4300,.05,.3),(4550,.05,.4),(4940,.1,.7),(5160,.2,.9),(5215,.7,1),(5380,.7,1)]
def scrie(nume,**k):
    X,Z,pi=k['X'],k['Z'],k['piatra'];kt=c.cKDTree(np.c_[X,Z]);t=np.array(PIATRA)
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);s=i*2.-40;w=np.clip((d-35)/45,0,1);return pi(x,z)*(np.interp(s,t[:,0],t[:,1])*(1-w)+np.interp(s,t[:,0],t[:,2])*w).reshape(x.shape)
    k['piatra']=piatra;k['case']=list(k['case'])+CASE;print('case',len(k['case']))
    c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
_H=c.H;_brut=[]
def H(*a): # primul relief citit de `sectiune` e cel de sub linie
    h=_H(*a);_brut.append(h) if not _brut else None;return h
c.H=H
def cota(s,y): # poteca chiar coboară în cele două fire de apă, nu trece pe deasupra lor
    h=c.gaussian_filter1d(_brut[0],1.5)
    for m,l in((3348,26),(3558,26)):k=np.clip((l-np.abs(s-m))/10,0,1);y=y*(1-k)+h*k
    return y
_scrie_vad=c.scrie
def scrie_vad(nume,**k): # la vad apa curge cu o palmă sub potecă, nu într-un șanț de trei metri
    X,Z,y=k['X'],k['Z'],k['y'];x,z,a=k['rau'];d,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);j=int(np.argmin(np.abs(i*2-40-3558)+9*d));f=np.clip((34-6*np.abs(np.arange(len(x))-j))/22,0,1);vrea=y[i[j]]-.4-.12*6*(np.arange(len(x))-j)*(1 if a[0]>a[-1] else -1)
    k['rau']=(x,z,c.iso(a*(1-f)+np.maximum(a,vrea)*f) if a[0]>a[-1] else (a*(1-f)+np.maximum(a,vrea)*f));_scrie_vad(nume,**k)
c.scrie=scrie_vad
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-15",neted=6,cota=cota,rau=("",3560))
