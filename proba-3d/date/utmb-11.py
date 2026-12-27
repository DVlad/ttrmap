"""UTMB, secțiunea 11: Les Mottets – Col de la Seigne. Ce e la fel la toate e în utmb.py.
În film drumul nu coboară la Les Mottets: la stâlpul cu săgeți (secunda 25460, metrul ~6104 al secțiunii 10) ia poteca din dreapta, care urcă drept în drumul cu serpentine.
URCUS e trasă după altitudinile scrise pe film, după soare și după relieful fin; de la cotul strâns (metrul 198 al liniei comune) încolo linia comună e bună. Capătul de la Col de la Seigne a rămas pe loc."""
import math
import utmb
_mij=utmb.mijlocul('11');_KX=111320.*math.cos(math.radians(_mij[1]))
# [x, z] în metrii scenei; primul punct e pe linia secțiunii 10
URCUS=[(-1198,813),(-1190,808),(-1180,803),(-1170,799),(-1160,796),(-1150,793),(-1140,791),(-1130,790),(-1121,789.5),(-1114,789.5),(-1109.5,791.5),(-1108,796)]
DELA=205 # de aici, linia comună
_L,_d=utmb.linia(1);_a,_b=utmb.SECTIUNI['11'][1:3]
def linia(parte):
    N=[(_mij[0]+x/_KX,_mij[1]-z/111320.) for x,z in URCUS]+[p for p,m in zip(_L,_d) if m-_a>DELA];e=[0.]
    for p,q in zip(N,N[1:]):e.append(e[-1]+math.hypot((q[0]-p[0])*utmb.KX0,(q[1]-p[1])*utmb.KY0))
    return N,e
utmb.linia=linia;_n=linia(1)[1];utmb.SECTIUNI['11']=(1,0,round(_n[-1]-(_d[-1]-_b),1),'Les Mottets','Col de la Seigne')
utmb.mijlocul=lambda nr:_mij
if globals().get("HARTA") or __name__=="__main__":utmb.sectiune("11",neted=6,golul=1850,rau=("",1872))
