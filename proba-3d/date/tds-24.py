"""TDS, secțiunea 24: Chalets du Truc – Col de Tricot. Ce e la fel la toate e în utmb.py.
Linia comună se potrivește cu poza aeriană IGN și cu altitudinea din film peste tot, în afară de Chalets de Miage: acolo o lua pe poteca dreaptă, peste puntea de lemn. Filmul merge pe drumul de pietriș, pe la podul din capătul de sus al buclei și pe lângă cabana cu soclu de piatră; DRUM e bucata aceea, din BD TOPO.
Casele și apele sunt tot din BD TOPO (cele din datele comune sunt desenate mai grosolan). Curg trei ape, scrise una după alta (`rauRupt` în rețetă): Le Tavernier cu Torrent de Miage, brațul mare de sub podul al doilea și La Béderette."""
import math,os
import utmb
_mij=utmb.mijlocul('tds-24');ORIGINE=_mij;SATELIT=f'{utmb.AICI}/utmb/satelit-nord.vrt'
# [longitudine, latitudine]: de la podul cu parapete până în sat
DRUM=[[6.758009,45.838919],[6.758067,45.838905],[6.75812,45.838893],[6.758159,45.83888],[6.758192,45.838859],[6.758233,45.83881],[6.758288,45.838728],[6.758369,45.83856],[6.758418,45.838448],[6.758447,45.838369],[6.758473,45.838331],[6.75852,45.838287],[6.758585,45.838248],[6.758702,45.838198],[6.758804,45.838169],[6.758884,45.838152],[6.759007,45.838141],[6.759138,45.838141],[6.759236,45.838136],[6.759321,45.838118],[6.759481,45.838091],[6.759546,45.838086],[6.75963,45.838087],[6.759677,45.838093],[6.759703,45.8381],[6.759745,45.838132],[6.759789,45.838195],[6.759846,45.838291],[6.759883,45.838361],[6.759942,45.838433],[6.759993,45.838489],[6.76003,45.838527],[6.760112,45.838592],[6.760146,45.838622],[6.760189,45.838677],[6.760234,45.838744],[6.760263,45.838781],[6.760289,45.838803],[6.760328,45.838826],[6.760388,45.838858],[6.760414,45.83888],[6.760426,45.838906],[6.760428,45.838958],[6.760416,45.838992]]
# [x, z față de (6.6, 45.68), lungime, lățime (toate în jumătăți de metru), rotire, etaje, felul], în ordinea drumului
CASE=[[23140,34836,18,13,6,1,0],[23150,34879,9,9,-8,1,0],[23210,34946,42,23,82,1,0],[23217,34854,24,17,5,1,0],[23184,34868,15,15,-89,1,0],[23214,34785,32,20,5,1,0],[23533,34980,25,17,-47,1,0],[23788,34988,20,15,-25,1,0],[24764,35469,17,17,-67,1,0],[24781,35437,21,15,-68,1,0],[24793,35411,26,15,23,2,0],[24820,35311,22,19,40,1,0],[24864,35416,15,14,21,1,0],[25212,35507,12,9,-24,1,0],[25176,35472,11,9,44,1,0],[25066,35481,19,17,-34,1,0],[24944,35461,15,15,19,1,0],[24896,35462,17,16,15,1,0],[24819,35440,26,22,6,1,0],[24848,35445,10,9,18,1,0],[24836,35489,19,15,32,1,0],[24879,35486,16,11,22,1,0],[24764,35519,16,11,-59,1,0],[24931,35486,9,7,-69,1,0],[24859,35530,21,15,-68,1,0],[24729,35565,7,7,46,1,0],[24699,35592,21,18,-51,1,0],[24682,35565,22,17,-46,1,0],[24719,35607,19,17,-46,1,0],[24737,35624,17,17,49,1,0],[25344,35688,16,15,79,1,0],[25312,35717,19,15,75,1,0],[25345,35722,9,9,75,1,0],[25407,35715,12,12,84,1,0],[25356,35715,16,16,76,1,0],[25410,35674,16,15,6,1,0],[25425,35699,7,7,87,1,0]]
# apele, de sus în jos: [longitudine − 6.75, latitudine − 45.83], în sutimi de miime de grad
APE=["951,541;957,554;956,573;957,590;955,599;943,608;929,610;918,615;915,633;911,646;905,651;903,659;903,664;905,672;906,683;910,698;911,714;901,736;882,763;877,780;867,790;858,800;845,805;827,806;828,812;825,823;819,835;820,840;818,847;818,852;816,855;814,858;813,863;809,867;806,868;800,875;800,879;803,885;803,891;804,897;804,907;805,913;801,921;803,925;806,928;807,930;808,933;811,936;812,938;812,943;808,945;806,949;803,953;798,958;796,962;793,968;791,977;788,982;786,987;785,992;787,1003;787,1008;788,1019;791,1024;796,1033;797,1037;794,1045;790,1049;780,1059;779,1061;778,1066;779,1073;778,1078;775,1081;764,1090;755,1096;742,1101;738,1104;731,1111;728,1117;728,1122;726,1128;720,1132;711,1138;709,1140;707,1144;708,1147;708,1151;707,1155;704,1158;700,1162;692,1167;684,1171;676,1176;674,1179;674,1182;672,1187;670,1190;665,1194;658,1199;651,1202;647,1205;643,1210;642,1211;634,1224;627,1233;622,1237;617,1241;610,1245;603,1248;598,1251;595,1254;593,1257;591,1260;586,1261;578,1262;573,1262;568,1263;565,1265;561,1270;551,1277;545,1283;541,1285;535,1286;532,1288;528,1289;525,1291;525,1293;523,1296;518,1299;515,1300;507,1301;505,1303;501,1306;499,1307;495,1311;489,1316;484,1320;479,1321;471,1322", "1206,567;1202,567;1192,571;1178,574;1176,576;1171,583;1170,587;1169,592;1159,599;1156,604;1153,614;1151,622;1149,628;1138,632;1139,640;1133,645;1129,649;1122,657;1118,658;1110,665;1106,670;1096,678;1092,684;1087,691;1079,704;1075,710;1070,711;1063,712;1060,715;1057,720;1057,728;1049,735;1044,744;1034,746;1030,751;1026,753;1023,754;1017,755;1011,753;1008,751;997,753;989,753;985,755;984,758;981,763;979,769;976,775;973,781;973,787;969,796;966,805;965,809;963,814;960,820;950,829;940,835;936,840;936,845;934,846;931,854;931,864;926,870;923,875;922,878;922,883;918,886;915,887;913,889;911,890;909,892;904,896;900,900;895,904;892,907;887,915;883,920;876,924;864,930;857,933;848,935;841,934;838,933;835,934;832,936;823,940;820,941;812,943", "1411,863;1389,861;1374,861;1354,866;1330,871;1319,873;1307,873;1298,871;1279,866;1268,866;1255,868;1236,872;1210,881;1199,886;1191,887;1172,888;1156,891;1146,895;1136,899;1128,902;1119,902;1110,902;1103,901;1091,899;1072,889;1055,891;1043,893;1038,894;1033,894;1026,893;1012,892;1008,890;1001,886;982,887;973,886;957,885;946,881;940,880;933,879;922,883"]
_veche=utmb.bucata_liniei;_a=utmb.SECTIUNI['tds-24'][1]
def _noua():
    v=[(tuple(p),x) for p,x in _veche('tds-24')];ap=lambda r:min(v,key=lambda q:math.hypot((q[0][0]-r[0])*utmb.KX0,(q[0][1]-r[1])*utmb.KY0))[1];i,k=ap(DRUM[0]),ap(DRUM[-1]);q=[u for u in v if u[1]<i-1];d=q[-1][1];p0=q[-1][0]
    for p in DRUM+[u[0] for u in v if u[1]>k+1]:d+=math.hypot((p[0]-p0[0])*utmb.KX0,(p[1]-p0[1])*utmb.KY0);p0=p;q.append((tuple(p),d))
    print('  ocolul prin sat: de la',round(i),'până la',round(k),'pe linia veche; total',round(d));return q,d-60
_linia,_lung=_noua();_l=list(utmb.SECTIUNI['tds-24']);_l[2]=_a+_lung;utmb.SECTIUNI['tds-24']=tuple(_l)
utmb.bucata_liniei=lambda nr,*a,**k:_linia;utmb.mijlocul=lambda nr:_mij
_citeste=utmb.citeste
def citeste(n):
    o=_citeste(n)
    if n.startswith('osm'):o['b']=[[x/2,y/2,l,w,r,e,f,''] for x,y,l,w,r,e,f in CASE]
    return o
utmb.citeste=citeste
import comun as c
np=c.np
PODURI=[(1248,1263),(1421,1439),(1535,1551)]
def cota(s,y): # podurile merg drept, nu coboară în albie
    y=y.copy()
    for a,b in PODURI:i=(s>a)&(s<b);y[i]=np.interp(s[i],[a,b],np.interp([a,b],s,y))
    return y
def coroane_lidar():
    """Harta comună a coroanelor nu vede pădurea rară și tufișurile de aici (0–3 m unde sunt copaci de 10 m); cea bună e LiDAR HD de la IGN (înălțimea măsurată, 1,7 m pe punct), fără case și fără firele de înaltă tensiune (BD TOPO)."""
    import json,subprocess;from rasterio.warp import transform_bounds;from rasterio.features import rasterize;import rasterio
    f=c.W+'mnh2.npz'
    if not os.path.exists(f):
        cere=lambda u:subprocess.run(['curl','-s','-m','90',u],capture_output=True).stdout;pas=1.7;b=transform_bounds('EPSG:4326','EPSG:3857',6.741,45.829,6.779,45.857);x0,y1=b[0],b[3];n,m=int((b[2]-b[0])/pas),int((b[3]-b[1])/pas);r=[]
        for j in range(0,m,1000):
            l=[]
            for i in range(0,n,1000):
                w,h=min(1000,n-i),min(1000,m-j);l.append(np.frombuffer(cere(f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.WGS84G&STYLES=&FORMAT=image/x-bil;bits=32&CRS=EPSG:3857&BBOX={x0+i*pas},{y1-(j+h)*pas},{x0+(i+w)*pas},{y1-j*pas}&WIDTH={w}&HEIGHT={h}'),'<f4').reshape(h,w))
            r.append(np.hstack(l))
        a=np.nan_to_num(np.vstack(r)).clip(0,60);T=rasterio.Affine(pas,0,x0,0,-pas,y1);wfs=lambda s:[rasterio.warp.transform_geom('EPSG:4326','EPSG:3857',q['geometry']) for q in json.loads(cere(f'https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:{s}&OUTPUTFORMAT=application/json&SRSNAME=EPSG:4326&COUNT=9000&BBOX=6.741,45.829,6.779,45.857,CRS:84'))['features']]
        case=c.maximum_filter(rasterize(wfs('batiment'),a.shape,transform=T,all_touched=True),3);fire=c.maximum_filter(rasterize(wfs('ligne_electrique'),a.shape,transform=T,all_touched=True),25)
        a[case>0]=0;a[(fire>0)&(a>17)]=0;np.savez(f,a=a.round().astype('u1'),t=np.array(T)[:6])
    z=np.load(f);c.ca=z['a'];c.ct=~rasterio.Affine(*z['t'])
coroane_lidar()

def apa(P,jos,X,Z,cauta=5):
    """O apă din 6 în 6 m, trasă în firul văii: fiecare punct alunecă de-a curmezișul, cel mult `cauta` metri, până la locul cel mai de jos."""
    d=c.dist(P);t=np.arange(0,d[-1],6.);x=np.interp(t,d,P[:,0]);z=np.interp(t,d,P[:,1]);tx,tz=np.gradient(x),np.gradient(z);n=np.hypot(tx,tz);k=np.arange(-cauta,cauta+.1,1.)
    h=c.H(x[:,None]+k*(tz/n)[:,None],z[:,None]-k*(tx/n)[:,None],1)+.03*np.abs(k);o=c.gaussian_filter1d(k[h.argmin(1)],1.6);x=x+o*tz/n;z=z-o*tx/n
    q,i=c.cKDTree(np.c_[X,Z]).query(np.c_[x,z]);u=q<420;x,z,q,i=x[u],z[u],q[u],i[u];j=q.argmin();print('  apa trece la metrul',int(i[j]*2-40),'la',round(q[j],1),'m, locul',x[j].round(),z[j].round(),len(x),'puncte')
    return x,z,c.iso(c.gaussian_filter1d(c.H(x,z,1),1.2))-jos
_scrie,_sat=c.scrie,c.sat
def verde(*a):
    """Poza e din august, cu pășunile uscate; filmul e din iulie, cu verde crud: ce e cafeniu se înverzește, piatra rămâne."""
    p=_sat(*a).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-g+22)/20,0,1)*np.clip((128-(r+g+b)/3)/25,0,1)*np.clip(((r+g)/2-b-8)/14,0,1)
    return np.stack([r*(1-.22*k)+2*k,g*(1+.2*k)+7*k,b*(1-.12*k)],-1).clip(0,255).astype('u1')
def scrie(nume,**k):
    X,Z=k['X'],k['Z'];r=[]
    for a,jos in zip(APE,(.4,.5,.4)):
        p=np.array([[float(v) for v in q.split(',')] for q in a.split(';')]);r.append(apa(np.c_[(6.75+p[:,0]/1e5-_mij[0])*c.KX,-(45.83+p[:,1]/1e5-_mij[1])*c.KY],jos,X,Z))
    k['rau']=tuple(np.concatenate([q[i] for q in r]) for i in range(3));kt=c.cKDTree(np.c_[X,Z]);C=c.C
    # pe potecă și pe lângă ea nu crește nimic: altfel crengile stau în față
    c.C=lambda x,z:np.where(kt.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x))<3.8,0,C(x,z));c.sat=verde;_scrie(nume,**k);c.sat,c.C=_sat,C
c.scrie=scrie
if globals().get('HARTA') or __name__=='__main__':utmb.sectiune("tds-24",neted=5,cota=cota)
