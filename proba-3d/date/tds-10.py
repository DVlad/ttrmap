"""TDS, secțiunea 10: Bourg-Saint-Maurice – Fort de la Platte. Ce e la fel la toate e în utmb.py.
Linia comună e bună de la La Rosière în sus (se potrivește la 1–2 m cu poteca din poza aeriană IGN). Bucățile de mai jos sunt retrase după film, poza aeriană și relieful fin:
START: filmul vine din piața primăriei, dinspre gară, nu pe Rue de la Bourgeat. ORAS: Grande Rue până la capăt, pe lângă biserică și clădirea roz, nu ocolul pe la școli.
SALA: fără zigzagul din fața sălii de sport; poteca de pietriș, trecerea peste stradă, aleea dintre garduri. CATUN: aleea de deasupra pajiștii, pasajul dintre case și capela din La Rosière.
VAD: filmul pleacă de la jgheab pe malul vestic al pârâului și îl trece din piatră în piatră până la drumeagul de pe celălalt mal (acolo autorul se întoarce vreo 15 m din drum; întorsătura nu e pusă). REPLATET: urcă pe drum până după hambar și abia de acolo se întoarce pe potecă."""
import math
import utmb
_mij=utmb.mijlocul('tds-10');ORIGINE=_mij;SATELIT=utmb.SATELIT;_KX=111320.*math.cos(math.radians(_mij[1]))
# [x, z] în metrii scenei
START=[(1112,1000),(1080,1000),(1060,999.5),(1048,1001)]
ORAS=[(941,1088),(929,1098),(916,1110),(904,1123),(893,1137),(883,1152),(876,1163),(870,1172),(863,1177),(855,1180),(846,1181),(838,1177),(828,1171),(817,1165),(808,1160),(798,1154),(787,1146),(773,1136),(755,1124)]
SALA=[(715,1099),(704,1091),(695,1084),(687,1077),(679,1071.5),(671,1070),(663,1073),(655,1077),(646,1078),(637,1075),(628,1071),(620,1067),(613,1062),(611,1056),(613,1048),(616,1037),(619,1027),(620.5,1018),(618,1009),(613,1001),(607,990),(602,979),(597,971),(592,963),(587,952),(581,941),(575,933.5),(567,929.5),(556,928.5),(545,927),(535,925),(525,920),(514,913),(503,906),(494,901.5),(484,900.5),(473,902),(463,903),(455,901.5),(446,899),(436,896),(425,893),(417,889),(411,883),(400,871),(392,862),(383,856.5)]
CATUN=[(376,858),(368,861),(360,864.5),(352,868.5),(346,872.5),(340,875),(330,875.3),(320,875.2),(315,873.5),(309,868.5),(303,865),(297,862.5),(291,860),(286,859.3),(282.5,862),(281,868),(279.8,875),(278.6,882),(277.2,889),(274,895),(269,898.5),(262,899.5),(255,899.5),(249,899.8)]
VAD=[(244,900.5),(238.4,899.6),(228,893),(217,885.2),(205,876.6),(195.5,869.2),(188,860),(182.5,851),(180.3,846),(183.3,841.6),(186,837.5),(183,832),(178,827)]
REPLATET=[(177,506),(176.3,499),(177.3,491),(180,484),(184,477),(188.3,471),(187,469.4),(183,471.4),(177.5,473.6),(172.5,473.2),(170.3,469),(170.5,461),(172,453)]
_veche=utmb.bucata_liniei;_a=utmb.SECTIUNI['tds-10'][1]
def _noua():
    q=_veche('tds-10');xz=lambda p:((p[0]-_mij[0])*_KX,-(p[1]-_mij[1])*111320.);la=lambda t:min(range(len(q)),key=lambda i:math.dist(xz(q[i][0]),t));j=lambda T:[(_mij[0]+x/_KX,_mij[1]-z/111320.) for x,z in T];P=[tuple(p) for p,_ in q]
    zero=min(range(len(q)),key=lambda i:abs(q[i][1]));capat=min(range(len(q)),key=lambda i:abs(q[i][1]-5330));N=j(START)+P[zero:la(ORAS[0])]+j(ORAS)+P[la(ORAS[-1])+1:la(SALA[0])]+j(SALA+CATUN+VAD)+P[la(VAD[-1])+1:la(REPLATET[0])]+j(REPLATET)+P[la(REPLATET[-1])+1:]
    d=[0.]
    for p,r in zip(N,N[1:]):d.append(d[-1]+math.hypot((r[0]-p[0])*utmb.KX0,(r[1]-p[1])*utmb.KY0))
    z=d[N.index(P[zero])];return [(p,v-z) for p,v in zip(N,d)],d[N.index(P[capat])]-z
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-10']);_l[2]=_a+_lung;utmb.SECTIUNI['tds-10']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
# Le Nantet: de sub drumul din La Rosière în sus, pe firul văii (harta îl are cu 2–4 m mai spre vest); peste el trece poteca la vad
RAU=[(236,891),(222,881.5),(205,869.8),(196,862.5),(189,853),(184.3,844.6),(179,836.5),(171,827),(159,815),(148,795),(138.5,786),(133.5,776),(130.5,768),(127,761),(114,748),(111,742),(82,728),(56,718),(20,706)]
_scrie,_sat,_H=c.scrie,c.sat,c.H
def verde(*a):
    """Poza e din august, cu fânețele uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];P=np.array(RAU[::-1],float);t=np.arange(0,c.dist(P)[-1],18.);x=np.interp(t,c.dist(P),P[:,0]);z=np.interp(t,c.dist(P),P[:,1]);y=c.iso(c.gaussian_filter1d(c.H(x,z),2))
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);j=q.argmin();print('  pârâul trece la metrul',int(i[j]*2-40),'la',round(float(q[j]),1),'m')
    k['rau']=(x,z,y-.55) # puncte rare: motorul pune 7 bolovani la fiecare, iar pârâul din film curge prin iarbă
    # iarba uscată din poză nu e piatră, iar pe pajiștile de deasupra bateriei albul de lângă potecă sunt făgașele ei, nu bolovani
    pi=k['piatra'];q0,sus=c.cKDTree(np.c_[X,Z]),np.arange(len(X))*2-40>3570
    def st(x,z):d,i=q0.query(np.stack([x,z],-1));return np.clip(pi(x,z)-.3,0,1)*.7*np.where(sus[i],np.clip((d-14)/20,0,1),1)
    k['piatra']=st if pi else None
    c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-10",neted=6)
