"""UTMB, secțiunea 16: Courmayeur – Rifugio Bertone. Ce e la fel la toate e în utmb.py, în afară de începutul liniei.
INCEPUT: secțiunea 15 se termină într-o piață a bisericii pusă din ochi la vreo 130 m nord-vest de cea adevărată. Linia comună ocolea de acolo pe strada de jos până la biserica adevărată (180 m care nu sunt în film)
și abia apoi urca pe Strada del Villair, cum începe filmul. Aici biserica e cea din secțiunea 15, iar de lângă ea drumul urcă drept în Strada del Villair, cu ce se vede în film (casa ghizilor, zidul lung, casele galbene);
bucata din film de la secunda 64 la 215 (vreo 330 m) e strânsă în primii 230 m. De la metrul 232 încolo e linia comună (metrul ei minus 288)."""
import math
import utmb
_m=utmb.mijlocul('16');KX=111320.*math.cos(math.radians(_m[1]));KY=111320.;V=utmb.bucata_liniei('16')
INCEPUT=[(-559.5,833),(-553,815),(-541,798),(-525,783),(-507,770),(-489,757),(-471,743),(-455,727),(-441,710),(-428,693)] # [x, z] în metrii scenei; vine după s = 0
def pe_metri():
    ll=lambda x,z:(_m[0]+x/KX,_m[1]-z/KY);p0=next(p for p,m in V if m>=-.01)
    q=[(6.97245,45.79268),(6.97232,45.79288),p0]+[ll(*v) for v in INCEPUT]+[p for p,m in V if m>540];d=[0.]
    for a,b in zip(q,q[1:]):d.append(d[-1]+math.hypot((b[0]-a[0])*utmb.KX0,(b[1]-a[1])*utmb.KY0))
    return [(p,x-d[2]) for p,x in zip(q,d)]
Q=pe_metri();vechi=utmb.SECTIUNI['16'];sfarsit=next(p for p,m in V if m>=vechi[2]-.6);LUNG=next(m for p,m in Q if p==sfarsit)
utmb.SECTIUNI['16']=(2,0,LUNG,*vechi[3:]);utmb.bucata_liniei=lambda nr,inainte=60,dupa=60:Q;utmb.mijlocul=lambda nr:_m
carte=utmb.citeste
def citeste(n):
    o=carte(n)
    if n=='osm-2':
        o['b']=[v for v in o['b'] if v[7]!='Chiesa di San Pantaleone' and v[7]!='Società delle Guide Alpine']
        o['b'].append([(6.97247-6.6)*utmb.KX0,(45.79297-45.68)*utmb.KY0,54,26,-65,3,4,'biserica']) # la fel ca în utmb-15
    return o
utmb.citeste=citeste
def cota(s,y):
    from comun import np,gaussian_filter1d as g
    k=np.clip((1520-s)/60,0,1);y=y*(1-k)+g(y,8)*k # strada n-are trepte
    a,b=np.interp([PODUL[0],PODUL[1]],s,y);i=(s>PODUL[0])&(s<PODUL[1]);y[i]=np.interp(s[i],PODUL,[a,b]) # peste Torrente Sapin
    return y
PODUL=(1473,1490)
if __name__=='__main__':utmb.sectiune("16",cota=cota,rau=("Torrente Sapin",None),piatra=None) # iarba uscată de la refugiu e deschisă la culoare în poza din august, dar nu e stâncă
