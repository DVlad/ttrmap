"""TDS, secțiunea 16: Col de la Gittaz – Pas d'Outray. Ce e la fel la toate e în utmb.py.
Linia comună era trasă din ochi de la Lac Noir la Col du Sallestet și apoi făcea un ocol pe la nord de șa. Bucata e retrasă aici după poteca văzută în poza aeriană IGN, cu altitudinile din film:
BOLOVANI: de la Lac Noir peste câmpul de bolovani (acolo poteca nu se vede în poză: e cea de pe harta IGN). COASTA: poteca bătută de pe coasta de iarbă, până în Col du Sallestet. SERPENTINE: urcușul din șa, în coturi, până la Lac du Bout de Crêt.
Restul e linia comună, fără zigzagurile mărunte ale hărții. Capetele au rămas pe loc."""
import math
import utmb
_mij=utmb.mijlocul('tds-16');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
BOLOVANI=[(700,331),(686,342),(677,356),(676,379),(667,407),(659,432),(644,460),(637,475),(622,475),(604,477),(592,462),(557,464),(535,480),(515,493),(509,503),(495,512),(479,513),(455,518),(444,532),(428,545),(382,540),(368,545),(345,545),(334,535),(320,538),(302,540),(286,544),(275,551),(265,546)]
COASTA=[(235,567),(205,590),(170,625),(145,645),(107,665),(80,680),(50,700),(25,715),(0,727),(-18,735),(-43,757),(-68,782),(-80,797),(-95,805),(-128,825),(-148,850),(-173,870),(-198,885),(-213,900),(-238,915),(-263,935),(-293,959),(-328,975),(-348,990),(-373,1017),(-398,1028),(-418,1042),(-431,1045),(-436,1055),(-451,1061),(-471,1065),(-488,1071),(-515,1075),(-521,1068),(-535,1066),(-558,1068),(-572,1075)]
SERPENTINE=[(-581,1062),(-598,1068),(-603,1060),(-611,1039),(-631,1060),(-661,1082),(-686,1096),(-690,1087),(-687,1067),(-683,1047),(-684,1027),(-686,1024),(-706,1043),(-707,1027),(-718,1007),(-727,988),(-731,982),(-744,977),(-758,987),(-771,989),(-786,984),(-815,984),(-831,973),(-848,968),(-863,963),(-881,959)]
# punctele sunt în pixeli ai plăcilor IGN de nivel 17, numărați de la 6,64° E, 45,745° N
def _ll(x,y,n=2**17):
    X=(6.64+180)/360*n+x/256;Y=(1-math.asinh(math.tan(math.radians(45.745)))/math.pi)/2*n+y/256
    return X/n*360-180,math.degrees(math.atan(math.sinh(math.pi*(1-2*Y/n))))
def _noua():
    import numpy as np;from scipy.ndimage import gaussian_filter1d as g
    q=utmb.bucata_liniei('tds-16');a,b=utmb.SECTIUNI['tds-16'][1:3];P=np.array([p for p,_ in q]);d0=np.array([x for _,x in q]);k=np.array([utmb.KX0,utmb.KY0]);la=lambda t:int(np.hypot(*((P-t)*k).T).argmin());N=np.array([_ll(*v) for v in BOLOVANI+COASTA+SERPENTINE])
    cap=[np.array([np.interp(x,d0,P[:,i]) for i in(0,1)]) for x in(0,b-a)];i,j=la(N[0]),la(N[-1]);A=np.vstack([P[:i],N,P[j+1:]])
    dist=lambda A:np.r_[0,np.cumsum(np.hypot(*(np.diff(A,axis=0)*k).T))];d=dist(A);t=np.arange(0,d[-1],2.);B=np.c_[np.interp(t,d,A[:,0]),np.interp(t,d,A[:,1])]
    # zigzagurile de câțiva metri ale hărții se netezesc, coturile serpentinelor rămân
    s1,s2=np.interp([i,i+len(BOLOVANI)-1+len(COASTA)],np.arange(len(A)),d);C=g(B,5,axis=0);D=g(B,1.6,axis=0);w=np.clip(np.minimum(t-s1,s2+330-t)/30,0,1)[:,None];B=C*(1-w)+D*w
    m=lambda p:np.hypot(*((B-p)*k).T)
    for p,e in((cap[0],0),(cap[1],-1)): # capetele stau pe loc, legate lin
        r=m(p);h=r.argmin();B+=(p-B[h])*np.exp(-((np.arange(len(B))-h)/20.)**2)[:,None]
    d=dist(B);h0,h1=m(cap[0]).argmin(),m(cap[1]).argmin();return [(tuple(p),float(x)) for p,x in zip(B,d-d[h0])],float(d[h1]-d[h0])
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-16']);_l[2]=_l[1]+_lung;utmb.SECTIUNI['tds-16']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
# Lacurile, din elipse după poza aeriană [x, z, raza est–vest, raza nord–sud], în metrii scenei: Lac Noir (groapa adâncă de lângă el, dintre lac și potecă, e adevărată: se vede și în film), băltoacele roșietice de sus, Lac du Bout de Crêt, balta lungă de lângă potecă. Aceleași elipse sunt în rețetă, la `lacuri`, cu nivelul scris de aici.
LACURI=[[(980,-781,33,25),(971,-753,35,28),(965,-726,31,31)],[(1163,-837,8,17)],[(1271,-677,8,18)],[(1576,-763,5,6)],[(1582,-737,4,9)],[(-482,-262,25,23)],[(-665,-188,6,5),(-653,-196,8,7),(-642,-203,8,7),(-630,-211,8,7),(-619,-218,6,5)]]
_a=np.arange(0,6.3,.3);NIVEL=[min(float(np.percentile(c.H(x+rx*np.cos(_a),z+rz*np.sin(_a),1),20)) for x,z,rx,rz in l) for l in LACURI]
def fund(x,z,h):
    """Relieful, cu fundul lacurilor sub apă, ca malul să iasă din ea."""
    for l,n in zip(LACURI,NIVEL):
        q=np.min([np.hypot((x-u)/a,(z-v)/b) for u,v,a,b in l],0);h=np.where(q<1.2,np.minimum(h,n+.25-1.5*np.clip((1.2-q)/.35,0,1)),h)
    return h
_H=c.H
def H(x,z,o=3):x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));return fund(x,z,_H(x,z,o))
c.H=H
# câtă stâncă la zi rămâne lângă potecă din ce arată poza: [metrul, cât]
PIATRA=[(-40,.3),(380,.3),(420,.6),(700,.5),(760,.15),(1180,.15),(1230,1),(1480,1),(1520,0),(3480,.1),(3540,.5),(3800,.3),(4060,.2),(4560,.2),(4620,.5),(4780,.4),(4810,.9),(5030,.9)]
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];kt=c.cKDTree(np.c_[X,Z]);t=np.array(PIATRA);pi=k['piatra']
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);w=np.clip((d-40)/60,0,1);return pi(x,z)*(np.interp(i*2.-40,t[:,0],t[:,1])*(1-w)+.95*w).reshape(x.shape)
    k['piatra']=piatra;k['taie']=lambda x,z,y:fund(x,z,y+c.E0)-c.E0;print('  lacuri:',[[*q,round(n-c.E0,2)] for l,n in zip(LACURI,NIVEL) for q in l]);c.sat=verde;_scrie(nume,**k);c.sat=_sat
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-16",neted=6)
