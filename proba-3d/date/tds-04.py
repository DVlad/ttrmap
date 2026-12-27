"""TDS, secțiunea 4: Arpettes – Lacul Verney. Ce e la fel la toate e în utmb.py.
Linia comună e bună peste tot (drumul forestier, poteca de peste râu și podurile se văd în relieful fin și cad unde le arată filmul), afară de două locuri. Primii 190 m: harta ocolește pe un zigzag
spre est, iar filmul urcă de la punte drept prin pădure și iese în drum după 65 de secunde (SCURT). Lângă baltă: vezi BALTA. Amândouă sunt trase din ochi, după relieful fin, poza din satelit și film. Capetele secțiunii au rămas pe loc.
Altimetrul din film rămâne sub relief cu până la 24 m prin pădurea dintre baltă și podul de piatră; la poduri și pe versantul de dincolo se potrivesc la 3 m.
Curg trei ape, scrise una după alta (`rauRupt` în rețetă le desparte): Dora di Verney, din bucățile de pe hartă, și cele două izvoare de pe lespezi (din film, nu de pe hartă)."""
import math
import utmb
_mij=utmb.mijlocul('tds-04');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt';_KX=111320.*math.cos(math.radians(_mij[1]))
# [x, z] în metrii scenei
SCURT=[(790.5,-664),(795,-660),(803,-656.5),(812,-654),(821,-652),(825.5,-649),(824.5,-644),(820.5,-639),(817.5,-632),(816.5,-624),(815,-614),(813,-604)]
# între ieșirea din pădure și drumul de pietriș: poteca înierbată urcă pe lângă baltă, pe spinarea dintre ea și pajiște, apoi întoarce pe sub zidul drumului; harta tăia prin fundul pajiștii, de unde balta nu se vede
BALTA=[(940,-409),(952,-417),(966,-425),(982,-432),(1000,-437),(1018,-437),(1036,-435),(1054,-433),(1070,-429),(1081,-420),(1088,-409),(1092,-400),(1089,-392),(1079,-385),(1069,-375),(1060,-364),(1053,-349),(1047,-333),(1043,-317),(1040,-304)]
veche=utmb.bucata_liniei
def bucata_liniei(nr,*a,**k):
    q=veche(nr,*a,**k);n=len(SCURT)
    return [v for v in q if v[1]<=1]+[([_mij[0]+x/_KX,_mij[1]-z/111320.],1+189*(i+.5)/n) for i,(x,z) in enumerate(SCURT)]+[v for v in q if 196<=v[1]<=642]+[([_mij[0]+x/_KX,_mij[1]-z/111320.],642+235*(i+.5)/len(BALTA)) for i,(x,z) in enumerate(BALTA)]+[v for v in q if v[1]>=880]
utmb.bucata_liniei=bucata_liniei;utmb.mijlocul=lambda nr:_mij
import comun as c
np=c.np;_scrie,_sat=c.scrie,c.sat
PODURI=[(-7,13),(1720,1732),(3592,3608)] # [de la, până la]: cota merge drept peste ele
def cota(s,y):
    for a,b in PODURI:k=np.interp([a,b],s,y);y=np.where((s>a)&(s<b),np.interp(s,[a,b],k),y)
    return y
def dora():
    """Dora di Verney, de la izvoare spre Arpettes: bucățile de pe hartă se încalecă la marginea dalelor, așa că fiecare începe de unde s-a oprit cea dinainte."""
    B=[]
    for fel,nume,sec,tunel,pp in utmb.citeste('osm-4')['w']:
        w=np.array([((6.6+u/utmb.KX0-_mij[0])*c.KX,-(45.68+v/utmb.KY0-_mij[1])*c.KY) for u,v in zip(pp[::2],pp[1::2])])
        if nume in('','Dora di Verney') and -1500<w[0,0]<1000 and -800<w[0,1]<900 and w[-1,0]>-600 and w[-1,0]<1300 and not(nume=='' and w[-1,1]<-800):B.append(w)
    B.sort(key=lambda w:w[0,0]);W=B[0]
    for w in B[1:]:
        k=np.hypot(*(w-W[-1]).T).argmin();W=np.vstack([W,w[k+1:]]);
    return W
def apa(P,jos,cauta,X,Z,Y=None):
    """O apă din 6 în 6 m, trasă în firul văii: fiecare punct alunecă de-a curmezișul, cel mult `cauta` metri, până la locul cel mai de jos."""
    P=np.array(P,float);d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x=x+o*tz/n;z=z-o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);j=q.argmin();print('  apa trece la metrul',int(i[j]*2-40),'la',round(q[j],1),'m, locul',x[j].round(),z[j].round())
    a=c.iso(c.gaussian_filter1d(c.H(x,z,1),1.5))-jos
    if Y is None:return x,z,a
    t2=np.arange(0,(len(x)-1)*6.,2.);x,z,a=(np.interp(t2,np.arange(len(x))*6.,v) for v in(x,z,a));q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);pr=q<2.6;a[pr]=Y[i[pr]]-jos # izvorul trece peste lespezi la nivelul potecii, nu deasupra ei
    return x,z,c.iso(a)
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.12*k)+4*k,g*(1+.2*k)+8*k,b*(1-.15*k)],-1).clip(0,255).astype('u1')
# câtă stâncă la zi rămâne din ce arată poza: [metrul, cât lângă potecă, cât mai departe de 80 m]
PIATRA=[(-40,0,.3),(1708,0,.3),(1758,.2,.6),(2298,.1,.5),(2398,.5,.5),(2488,.15,.4),(2758,.2,.3),(2828,0,.2),(3625,0,.2)]
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];D=dora();D=D[c.cKDTree(np.c_[X,Z]).query(D)[0]<520]
    def izvor(s,sus,jos):j=(s+40)//2;tx,tz=X[j+1]-X[j-1],Z[j+1]-Z[j-1];m=math.hypot(tx,tz);return [(X[j]-a*tz/m,Z[j]+a*tx/m) for a in range(sus,-jos-1,-6)] # de sus (dreapta mersului) în jos
    r=[apa(D,.9,6,X,Z),apa(izvor(2634,24,60),.12,2,X,Z,k['y']),apa(izvor(2667,60,110),.15,6,X,Z,k['y'])];k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));print('  ape',[len(q[0]) for q in r])
    pi=k['piatra'];kt=c.cKDTree(np.c_[X,Z]);t=np.array(PIATRA)
    def piatra(x,z):
        x,z=np.broadcast_arrays(x,z);d,i=kt.query(np.c_[x.ravel(),z.ravel()]);w=np.clip((d-35)/45,0,1);s=i*2.-40;return pi(x,z)*(np.interp(s,t[:,0],t[:,1])*(1-w)+np.interp(s,t[:,0],t[:,2])*w).reshape(x.shape)
    if pi:k['piatra']=piatra
    for i,h in enumerate(k['case']):print('  casa',i,[round(v,1) for v in h[:5]],'la metrul',int(kt.query(h[:2])[1]*2-40),round(kt.query(h[:2])[0]),'m')
    # pe potecă și la un pas de ea nu crește nimic: harta coroanelor e mutată pe alocuri cu 2–3 m
    C=c.C;c.C=lambda x,z:np.where(kt.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))<2.6,0,C(x,z))
    c.sat=verde;_scrie(nume,**k);c.sat,c.C=_sat,C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-04",neted=6,cota=cota)
