"""UTMB, secțiunea 03: Col de Voza – Saint-Gervais. Ce e la fel la toate e în utmb.py.
Linia comună greșea drumul în cinci locuri, văzute în film; aici se înlocuiesc doar bucățile acelea (linie-1.json a rămas cum era):
- INCEPUT: s = 0 e capătul secțiunii 02 (răscrucea unde filmul face dreapta), nu gara; primii metri sunt luați din utmb-02.json, ca cele două linii să se suprapună;
- DREPT: după pajiștea de la metrul 660 drumul o ia la stânga, pe sub deal, nu urcă spre stația de sus;
- OCOL: linia cobora prin pădurea de sub La Charme. În film, drumul ocolește grajdul spre nord, apoi coboară pe pârtie, pe sub două telescaune, trece pe la stația de jos, taie calea ferată cu cremalieră și intră în cătunul Montivon de sus.
- MOLLAZ: prin cartierul de deasupra orașului linia tăia pe scări; în film, drumul asfaltat face bucla mare spre nord.
- ORAS: în Saint-Gervais filmul face ocolul centrului (strada de sus, piața, strada principală, biserica, primăria); linia o lua de-a dreptul. Capătul e începutul liniei din utmb-04.py (în fața primăriei), iar DUPA sunt primii ei metri.
Toate sunt trase după relieful de 5 m (se văd drumurile săpate în pantă), poza din satelit, harta coroanelor și altitudinile scrise pe film."""
import base64,json,math,os
import numpy as np
import utmb
# [longitudine, latitudine]
DREPT=[[6.756167,45.879256],[6.756025,45.879238],[6.755805,45.879121],[6.755612,45.878995],[6.755289,45.878807],[6.755018,45.878663],[6.754734,45.878474],[6.754463,45.878321],[6.75405,45.878205],[6.753676,45.87816],[6.753431,45.878142]]
OCOL=[[6.743326,45.875711],[6.742991,45.875834],[6.742707,45.875968],[6.742526,45.87613],[6.742372,45.876463],[6.74219,45.877002],[6.74183,45.877433],[6.741726,45.878295],[6.741571,45.879103],[6.741416,45.879777],[6.741171,45.880451],[6.741029,45.880792],[6.74081,45.881071],[6.740474,45.881304],[6.740126,45.881232],[6.739855,45.880972],[6.739481,45.880675],[6.739081,45.880397],[6.738836,45.880002],[6.73859,45.879553],[6.738436,45.879103],[6.738423,45.878546],[6.738319,45.878061],[6.738023,45.877909],[6.737545,45.878034],[6.7369,45.878322],[6.736255,45.878654],[6.73561,45.879103],[6.735093,45.879463],[6.734887,45.879822],[6.734732,45.880361],[6.734577,45.880675],[6.734319,45.8809],[6.733958,45.88108],[6.733571,45.881196],[6.733222,45.881313],[6.733029,45.881439],[6.732874,45.881637],[6.732577,45.88196],[6.732267,45.882382],[6.732113,45.882643],[6.731816,45.882858],[6.731506,45.883065],[6.7313,45.883236],[6.731209,45.883245],[6.731196,45.883146],[6.731261,45.883002],[6.731184,45.882867],[6.73099,45.882831],[6.730758,45.88293],[6.730538,45.882903],[6.730422,45.88276],[6.730358,45.882517],[6.730267,45.882247],[6.730138,45.882023],[6.729932,45.881825],[6.729725,45.881619],[6.729493,45.881394],[6.729312,45.881169],[6.729261,45.880945],[6.729261,45.88072],[6.729287,45.880496],[6.729351,45.880316],[6.729416,45.880136],[6.729403,45.879957],[6.729364,45.879777],[6.729312,45.879597],[6.7293,45.879445],[6.729338,45.879265],[6.729377,45.879076],[6.729416,45.878879],[6.729467,45.878699],[6.729545,45.87843],[6.729609,45.878115],[6.729648,45.877801],[6.729622,45.877531],[6.729558,45.877307],[6.729442,45.877163],[6.729287,45.877091],[6.729158,45.877145]]
MOLLAZ=[[6.717208,45.890485],[6.717143,45.890619],[6.717078,45.890862],[6.717091,45.891131],[6.717053,45.891356],[6.716937,45.891491],[6.716769,45.891491],[6.71664,45.891374],[6.716549,45.891212],[6.716446,45.89106],[6.716278,45.890934],[6.716059,45.890853],[6.715891,45.890736],[6.715801,45.890601],[6.715723,45.890422]]
ORAS=[[6.713259,45.891994],[6.713052,45.892021],[6.71282,45.892057],[6.712536,45.892111],[6.712278,45.892164],[6.712084,45.892254],[6.711981,45.892389],[6.71193,45.892596],[6.711865,45.892865],[6.7118,45.893153],[6.711749,45.89335],[6.711633,45.893449],[6.711478,45.893458],[6.711349,45.893386],[6.711297,45.89326],[6.71131,45.892973],[6.711336,45.892703],[6.711362,45.892479],[6.711375,45.892272],[6.711439,45.892093],[6.711572,45.892064],[6.711674,45.892089]]
DUPA=[([6.711907,45.892145],8015),([6.712216,45.892190],8039),([6.712577,45.892127],8068)]
# [de la, până la (metri în linia comună), ce se pune în loc]
BUCATI=[(660,1125,DREPT),(1950,4500,OCOL),(6911,7088,MOLLAZ),(7843,7995,ORAS)]
CAPAT02=5330 # lungimea secțiunii 02
def inceput():
    """Ultimii 60 m din linia secțiunii 02 și cei 36 de după capătul ei: [lon, lat], metrul față de capăt."""
    j=json.load(open(os.path.join(utmb.AICI,'utmb-02.json')));a=np.frombuffer(base64.b64decode(j['poteca']),'<i2').reshape(-1,3)/10;lon,lat=j['origine'];K=111320*math.cos(math.radians(lat))
    return [([lon+x/K,lat-z/111320],float(m)) for (x,z,_),m in zip(a,np.arange(len(a))*2.-j['s0']-CAPAT02) if -60<=m<=36]
utmb.mijlocul=lambda nr:(6.7363,45.8846) # originea scenei rămâne pe loc: telescaunele și calea ferată sunt în metrii scenei
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    q=veche(nr,*a,**k)
    for de,la,p in BUCATI:q=[v for v in q if v[1]<de]+[(v,de+(la-de)*(i+.5)/len(p)) for i,v in enumerate(p)]+[v for v in q if v[1]>la]
    q=[v for v in q if v[1]<7995]+DUPA;q[-4]=(q[-4][0],7995.);return inceput()+[v for v in q if v[1]>150]
utmb.bucata_liniei=bucata_liniei
utmb.sectiune("03")
# Cu începutul mutat, două case ies din raza liniei și una intră. Se pun la loc în aceeași ordine: rețeta (`caseAltfel`) și culorile caselor țin de numărul lor
f=os.path.join(utmb.AICI,'utmb-03.json');j=json.load(open(f));C=j['case'];C.insert(1,C.pop(4));C.insert(5,[1950.4,889.1,8.5,10.0,57,0,0]);C.insert(47,[-1873.2,-829.9,13.0,32.5,84,3,0]);json.dump(j,open(f,'w'))
