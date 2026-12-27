"""UTMB, secțiunea 28: Catogne – Vallorcine. Ce e la fel la toate e în utmb.py.
Linia comună e bună până la metrul 2830 și de la pârtie până la marginea satului. Se înlocuiesc trei bucăți (linie-3.json a rămas cum era), trase după poza de 20 cm și relieful umbrit, amândouă de la IGN:
- DRUM: de la 2822 filmul rămâne pe drumul forestier: face bucla spre nord, coboară la pârtie, apoi merge pe ea spre nord; linia tăia de-a dreptul prin pădure;
- PADURE: la 3630 filmul nu face cotitura la dreapta, ci ține drumeagul spre sud, coboară pe poteca de mai la deal și se întoarce spre nord până la răscrucea cu stâlp de la 4000; altitudinile de pe film se potrivesc numai așa;
- SAT: la marginea satului filmul nu trece printre case spre gară, ci ia drumul spre nord-est, pe lângă calea ferată, o trece pe podul de piatră și se întoarce pe malul celălalt, pe lângă blocurile lungi. La vreo 90 m de capăt filmul cotește spre râu; ultima bucată, până la stația telecabinei (capătul comun cu secțiunea 29), nu e în el."""
import utmb
_mij=(6.9514,46.0368);utmb.mijlocul=lambda nr:_mij # originea scenei rămâne pe loc: ce e dat în metrii scenei ține de ea
ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
import comun as c
np=c.np
# [x, z], în metrii scenei
DRUM=[(-85,-110.6),(-90.5,-110.2),(-96,-114),(-99.4,-121.6),(-101,-137),(-102,-152.4),(-102,-170),(-99.8,-183),(-96,-193),(-89.5,-203),(-85.7,-210.7),(-85.7,-216),(-89.5,-218.4),(-97.2,-215.8),(-108,-214.7),(-121.4,-212.9),(-130,-209.6),(-136.8,-204),(-143.4,-195.3),(-150,-183.2),(-156.6,-171),(-165.4,-156.8),(-176.4,-143.6),(-187.4,-129.3),(-198.4,-112.8),(-206,-104),(-212.5,-102.5),(-216,-106)]
PADURE=[(-450.9,-86.9),(-455.8,-72.1),(-462.0,-52.4),(-466.9,-35.1),(-471.8,-17.9),(-476.8,-0.6),(-482.2,13.0),(-494.0,19.6),(-502.7,29.0),(-510.1,40.1),(-519.9,50.0),(-529.8,59.8),(-542.1,68.5),(-549.5,75.9),(-558.2,86.5),(-569.3,90.7),(-581.6,100.5),(-593.9,111.6),(-603.8,119.0),(-616.1,127.7),(-628.5,140.0),(-638.3,148.6),(-642.3,152.8),(-645.2,148.6),(-648.7,140.0),(-651.2,130.1),(-652.6,120.3),(-648.2,111.6),(-645.2,101.8),(-645.5,93.1),(-649.7,88.2),(-655.6,93.1)]
SAT=[(-1373.5,506),(-1375,498),(-1373.6,484),(-1374.4,468),(-1373,457),(-1367.6,449),(-1360,443),(-1351,437),(-1342,425),(-1332,411),(-1322,398),(-1313,384),(-1299,369.5),(-1287.5,360.5),(-1281,350),(-1272,332),(-1260,314),(-1245,294.5),(-1230,278),(-1219.5,266),(-1210.5,252.5),(-1203,237.5),(-1188,222.5),(-1176,206),(-1164,189),(-1155.5,180),(-1150.5,172),(-1150.5,167),(-1154.5,164.2),(-1159.6,161),(-1165.3,158.5),(-1171,158.5),(-1179,163),(-1187,172),(-1193,177.5),(-1204.6,179.7),(-1212,179),(-1230,180.5),(-1248,186.5),(-1263,189.5),(-1274,194),(-1281,204.6),(-1287.7,216),(-1299,229),(-1317.7,249.6),(-1331.5,267),(-1347.7,285.4),(-1363.8,306),(-1373,322),(-1384.6,336),(-1393,350),(-1392.5,363),(-1385,370.5),(-1376,374),(-1371.5,380),(-1375.5,387),(-1385.8,389.7)]
# [de la, până la (metri în linia comună), ce se pune în loc]
BUCATI=[(2818,3008,DRUM),(3511,3904,PADURE),(5136,5450,SAT)]
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    q=veche(nr,*a,**k)
    for de,la,p in BUCATI:q=[v for v in q if v[1]<de]+[([_mij[0]+x/c.KX,_mij[1]-z/c.KY],de+(la-de)*(i+.5)/len(p)) for i,(x,z) in enumerate(p)]+[v for v in q if v[1]>la]
    return q
utmb.bucata_liniei=bucata_liniei
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu iarba uscată; filmul e mai verde: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    kt=c.cKDTree(np.c_[k['X'],k['Z']]);C=c.C
    # pe potecă și pe drumuri nu crește nimic: harta coroanelor e mutată pe alocuri cu 2–3 m
    c.C=lambda x,z:np.where(kt.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))<3.1,0,C(x,z));c.sat=verde;_scrie(nume,**k);c.sat,c.C=_sat,C
c.scrie=scrie
def cota(s,y):
    """La Catogne linia intră și iese de la case pe același loc: cele două treceri au aceeași cotă, altfel se rupe terenul între ele."""
    y=y.copy();i=s<0;y[i]=np.interp(-s[i],s,y);return y
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("28",neted=6,cota=cota,rau=("L'Eau Noire",5810))
