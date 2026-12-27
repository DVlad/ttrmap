"""TDS, secțiunea 26: Bellevue – Les Houches. Ce e la fel la toate e în utmb.py, în afară de linie, care din harta comună diferă de film în trei locuri:
de la Bellevue filmul coboară pe drumeagul de lângă stâlpul telescaunului și taie fâneața pe curba de nivel (SUS, din poza aeriană IGN), nu prin pâlcul de molizi, cu zigzagul de sub el;
la intrarea în pădure ține poteca din LiDAR (PADURE), nu colțul de pe hartă; la șosea, jos, o ia la dreapta, peste pod, spre biserică (IESIRE, din secțiunea utmb-02), nu la stânga.
Primul punct e cel comun cu tds-25. Capătul e la gura străzii, la șosea."""
import math
import numpy as np
import utmb
_mij=utmb.mijlocul('tds-26');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
SUS="""6.778699,45.873678 6.778430,45.873762 6.778189,45.873823 6.778001,45.873849 6.778041,45.873930 6.778095,45.874070 6.778122,45.874178 6.778090,45.874238 6.778015,45.874266 6.777921,45.874316 6.777760,45.874372 6.777518,45.874425 6.777250,45.874490 6.776982,45.874544 6.776660,45.874593 6.776472,45.874645 6.776285,45.874686 6.775882,45.874751 6.775641,45.874802 6.775480,45.874845 6.775292,45.874938 6.775051,45.875045 6.774809,45.875190 6.774715,45.875228 6.774622,45.875312 6.774528,45.875396 6.774394,45.875489 6.774367,45.875530"""
PADURE="6.776246,45.878007 6.776306,45.877943 6.776401,45.877908 6.776562,45.877899 6.776771,45.877906 6.776872,45.877868 6.776973,45.877840"
_p=lambda t:[tuple(map(float,q.split(','))) for q in t.split()]
_veche=utmb.bucata_liniei;V=[(tuple(p),m) for p,m in _veche('tds-26')];_b=lambda a,b:[p for p,m in V if a<=m<=b]
# strada mare, de la gura străzii spre biserică
_s=[tuple(p) for p,m in _veche('02') if 150<=m<=290][::-1];_g=V[-2][0];_d=lambda p,q:math.hypot((p[0]-q[0])*utmb.KX0,(p[1]-q[1])*utmb.KY0);_i=min(range(len(_s)),key=lambda i:_d(_s[i],_g));IESIRE=[p for p in _s[_i:] if _d(p,_g)>6]
_L=_b(-60,1)+_p(SUS)+_b(568,959)+_p(PADURE)+_b(1062,4643)+IESIRE;_m=[0.]
for p,q in zip(_L,_L[1:]):_m.append(_m[-1]+_d(p,q))
_z=_m[len(_b(-60,1))-1]+(0-[m for p,m in V if m<=1][-1]);_m=[m-_z for m in _m];GURA=_m[_L.index(_g)];LUNG=round(GURA)-4
_l=list(utmb.SECTIUNI['tds-26']);_l[2]=_l[1]+LUNG;utmb.SECTIUNI['tds-26']=tuple(_l)
utmb.bucata_liniei=lambda nr,inainte=60,dupa=60:[(p,m) for p,m in zip(_L,_m) if m<=LUNG+dupa] if nr=='tds-26' else _veche(nr,inainte,dupa)
utmb.mijlocul=lambda nr:_mij
import comun as c
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu fânețele uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.2*k)+2*k,g*(1+.22*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
def cota(s,y): # podul peste Nant Noir, imediat după capăt: strada merge drept, nu coboară în albie
    i=s>GURA-2;return np.where(i,np.interp(s,[GURA-2,GURA+33],np.interp([GURA-2,GURA-1],s,y)),y)
if __name__=='__main__' or globals().get('HARTA'):print('gura străzii',round(GURA));utmb.sectiune("tds-26",neted=5,cota=cota)
