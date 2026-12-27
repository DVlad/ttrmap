"""UTMB, pe secțiuni: ce e la fel la toate. Fiecare secțiune are fișierul ei, date/utmb-NN.py, care cheamă `sectiune()`, și rețeta ei în src/trasee/utmb-NN.ts.
date/utmb/linie-<parte>.json: linia, în [lon, lat], potrivită pe potecile din OpenStreetMap după kilometrii și altitudinile scrise pe film; osm-<parte>.json: casele, apele, zidurile și felul drumului; film-<parte>.json: [secunda din film, metrul din linie].
python3 utmb.py cadru NN    dreptunghiul pentru decupaj.py și relief_fin.py
python3 utmb-NN.py W        citește din W dem.npz, chm.npz și fin.npz și scrie utmb-NN.json
python3 utmb.py schita NN   scrie o primă rețetă, din ce știe harta"""
import json,math,os,sys
import __main__ as M
AICI=os.path.dirname(os.path.abspath(__file__));KX0,KY0=77600.,111320.
# [partea, de la metrul, până la metrul, numele, descrierea, capătul de plecare, capătul de sosire]
SECTIUNI={
'01':(1,0,7528,'Chamonix','Les Houches'),'02':(1,7528,12993,'Les Houches','Col de Voza'),'03':(1,12993,20988,'Col de Voza','Saint-Gervais'),
'04':(1,20988,24600,'Saint-Gervais','Bionnay'),'05':(1,24600,30487,'Bionnay','Les Contamines'),'06':(1,30487,34656,'Les Contamines','Notre-Dame de la Gorge'),
'07':(1,34656,38879,'Notre-Dame de la Gorge','La Balme'),'08':(1,38879,44555,'La Balme','Croix du Bonhomme'),'09':(1,44555,49841,'Croix du Bonhomme','Les Chapieux'),
'10':(1,49841,56375,'Les Chapieux','Les Mottets'),'11':(1,56375,60775,'Les Mottets','Col de la Seigne'),'12':(1,60775,66140,'Col de la Seigne','Rifugio Elisabetta'),
'13':(1,66140,71935,'Rifugio Elisabetta','Arête du Mont Favre'),'14':(1,71935,76474,'Arête du Mont Favre','Maison Vieille'),'15':(1,76474,81077,'Maison Vieille','Courmayeur'),
# al doilea film; metrii pleacă iar de la 0, din piața bisericii din Courmayeur
'16':(2,0,4319,'Courmayeur','Rifugio Bertone'),'17':(2,4319,11747,'Rifugio Bertone','Rifugio Bonatti'),'18':(2,11747,17022,'Rifugio Bonatti','Arnouvaz'),
'19':(2,17022,21440,'Arnouvaz','Grand Col Ferret'),'20':(2,21440,25029,'Grand Col Ferret','La Peule'),'21':(2,25029,31045,'La Peule','La Fouly'),
'22':(2,31045,38844,'La Fouly','Praz-de-Fort'),'23':(2,38844,44476,'Praz-de-Fort','Champex-Lac'),
# al treilea film, din parcarea de la Champex-Lac până la linia de sosire, unde începe secțiunea 01
'24':(3,0,4908,'Champex-Lac',"Plan de l'Au"),'25':(3,4908,11336,"Plan de l'Au",'La Giète'),'26':(3,11336,16049,'La Giète','Trient'),
'27':(3,16049,21904,'Trient','Catogne'),'28':(3,21904,27372,'Catogne','Vallorcine'),'29':(3,27372,32041,'Vallorcine','Col des Montets'),
'30':(3,32041,39078,'Col des Montets','La Flégère'),'31':(3,39078,45636,'La Flégère','Chamonix'),
# TDS, sora UTMB-ului: doar ce nu e deja mai sus. Pleacă de unde se desparte de secțiunea 13, sub Elisabetta; lipsesc și Notre-Dame de la Gorge – Les Contamines (06) și Les Houches – Chamonix (01).
# Părțile 4 și 5 (cele două filme) sunt pe aceeași linie, linie-4.json
'tds-01':(4,1290,4450,'Rifugio Elisabetta','Col des Chavannes'),'tds-02':(4,4450,8610,'Col des Chavannes','Alpe Berrio Blanc'),'tds-03':(4,8610,13370,'Alpe Berrio Blanc','Arpettes'),
'tds-04':(4,13370,16980,'Arpettes','Lacul Verney'),'tds-05':(4,16980,20950,'Lacul Verney','Petit-Saint-Bernard'),'tds-06':(4,20950,24350,'Petit-Saint-Bernard','Cantine Sainte-Barbe'),
'tds-07':(4,24350,29380,'Cantine Sainte-Barbe','Saint-Germain'),'tds-08':(4,29380,32450,'Saint-Germain','Séez'),'tds-09':(4,32450,35450,'Séez','Bourg-Saint-Maurice'),
'tds-10':(4,35450,40780,'Bourg-Saint-Maurice','Fort de la Platte'),'tds-11':(4,40780,46940,'Fort de la Platte','Passeur de Pralognan'),'tds-12':(4,46940,51050,'Passeur de Pralognan','Cormet de Roselend'),
'tds-13':(4,51050,53940,'Cormet de Roselend','Col de la Sauce'),'tds-14':(4,53940,58630,'Col de la Sauce','La Gittaz'),
'tds-15':(5,58630,64040,'La Gittaz','Col de la Gittaz'),'tds-16':(5,64040,69540,'Col de la Gittaz',"Pas d'Outray"),'tds-17':(5,69540,73000,"Pas d'Outray",'Plan du Mont'),
'tds-18':(5,73000,78450,'Plan du Mont','Beaufort'),'tds-19':(5,78450,85310,'Beaufort','Hauteluce'),'tds-20':(5,85310,92300,'Hauteluce','Lacul Girotte'),
'tds-21':(5,92300,99390,'Lacul Girotte','Tête de Roselette'),'tds-22':(5,99390,105260,'Tête de Roselette','Notre-Dame de la Gorge'),
'tds-23':(5,109350,113350,'Les Contamines','Chalets du Truc'),'tds-24':(5,113350,116990,'Chalets du Truc','Col de Tricot'),'tds-25':(5,116990,121570,'Col de Tricot','Bellevue'),
'tds-26':(5,121570,126190,'Bellevue','Les Houches')}
LINII={5:4}
def numele(nr):return nr if nr.startswith('tds') else f'utmb-{nr}'
FILME={1:('https://youtu.be/Je8HgdFJs-k','Trail With Ben'),2:('https://youtu.be/P8sFOSV_bqQ','Trail With Ben'),3:('https://youtu.be/9klxOKLcuQw','Trail With Ben'),4:('https://youtu.be/hI3OUj9dBrE','Trail With Ben'),5:('https://youtu.be/aAD7zj-hG1s','Trail With Ben')}
SATELIT='/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/32/T/LR/2025/8/S2A_32TLR_20250808_1_L2A/TCI.tif'
# de la secțiunea 16, bucata de sus a pozei e în dala vecină (aceeași zi): satelit-nord.vrt le lipește
citeste=lambda n:json.load(open(f'{AICI}/utmb/{n}.json'))
def linia(parte):
    L=citeste(f'linie-{LINII.get(parte,parte)}');d=[0.]
    for p,q in zip(L,L[1:]):d.append(d[-1]+math.hypot((q[0]-p[0])*KX0,(q[1]-p[1])*KY0))
    return L,d
def bucata_liniei(nr,inainte=60,dupa=60):
    """Punctele secțiunii, cu câțiva metri în plus la capete, și metrul fiecăruia față de începutul ei."""
    parte,a,b,*_=SECTIUNI[nr];L,d=linia(parte);return [(p,x-a) for p,x in zip(L,d) if a-inainte<=x<=b+dupa]
def mijlocul(nr):
    q=[p for p,_ in bucata_liniei(nr)];return tuple(round((min(v[k] for v in q)+max(v[k] for v in q))/2,4) for k in(0,1))
def cadrul(nr,m=.011):
    q=[p for p,_ in bucata_liniei(nr)];return min(p[0] for p in q)-m*1.4,min(p[1] for p in q)-m,max(p[0] for p in q)+m*1.4,max(p[1] for p in q)+m

def sectiune(nr,neted=9,cota=None,rau=None,**ce):
    """`neted` = cât se netezește cota potecii (la 2 m pe pas); cota(s, y) = corecturi de cotă; rau = numele apei din OpenStreetMap desenată ca râu; restul merge la `scrie`."""
    M.ORIGINE=mijlocul(nr);M.SATELIT=getattr(M,'SATELIT',None) or (SATELIT if nr<'16' else f'{AICI}/utmb/satelit-nord.vrt')
    import comun as c;np=c.np;parte,a,b,*_=SECTIUNI[nr];q=bucata_liniei(nr);KX,KY=c.KX,c.KY
    xz=lambda lon,lat:((lon-c.LON0)*KX,-(lat-c.LAT0)*KY)
    P=np.array([xz(*p) for p,_ in q]);i=np.r_[True,np.hypot(*np.diff(P,axis=0).T)>.5];P=P[i];d0=np.array([x for _,x in q])[i];d=c.dist(P);d=d-np.interp(0,d0,d);L=float(np.interp(b-a,d0,d))
    # unde nu mai e linie dincolo de capăt (la începutul și la sfârșitul unui film), drumul merge drept mai departe
    e=(P[0]-P[1])/(d[1]-d[0]);f=(P[-1]-P[-2])/(d[-1]-d[-2]);P=np.vstack([P[0]+e*70,P,P[-1]+f*70]);d=np.r_[d[0]-70,d,d[-1]+70]
    s=np.arange(-40,L+40,2.);X=c.gaussian_filter1d(c.PchipInterpolator(d,P[:,0])(s),1.5);Z=c.gaussian_filter1d(c.PchipInterpolator(d,P[:,1])(s),1.5);h=c.H(X,Z);y=c.gaussian_filter1d(h,neted)
    if cota:y=cota(s,y)
    panta=np.degrees(np.arctan(np.abs(np.gradient(y,2))));print('secțiunea',nr,'lungime',round(L),'cote',y.min().round(),y.max().round(),'urcă',np.maximum(np.diff(y),0).sum().round(),'coboară',np.maximum(-np.diff(y),0).sum().round(),'panta max',panta.max().round())
    print(' '.join(f'{int(u)}:{v:.0f}' for u,v in zip(s[20::50],y[20::50])))
    O=citeste(f'osm-{LINII.get(parte,parte)}');kt=c.cKDTree(np.c_[X,Z]);case=[]
    for bx,by,l,w,r,et,fel,nume in O['b']:
        x,z=xz(6.6+bx/KX0,45.68+by/KY0);dd,k=kt.query((x,z))
        if dd>95 or not 2<k<len(s)-3:continue
        # casa nu are voie peste drum: linia și harta nu se potrivesc la metru
        l/=2;w/=2;r_=math.radians(r);tx,tz=X[k+1]-X[k-1],Z[k+1]-Z[k-1];n=math.hypot(tx,tz);nx,nz=tz/n,-tx/n;lat=(x-X[k])*nx+(z-Z[k])*nz;sg=1 if lat>=0 else -1
        gros=abs(math.cos(r_)*nx-math.sin(r_)*nz)*l/2+abs(math.sin(r_)*nx+math.cos(r_)*nz)*w/2;lipsa=gros+2.6-abs(lat)
        if lipsa>6:continue
        if lipsa>0:x+=nx*sg*lipsa;z+=nz*sg*lipsa
        case.append((x,z,l,w,r,et,fel));C_=len(case)-1
        if nume:print(f'  casa {C_}: {nume}, la metrul {int(s[k])}, lateral {lat:+.0f} (+ = stânga mersului)')
    ape=[]
    for fel,nume,sec,tunel,pp in O['w']:
        w=np.array([xz(6.6+u/KX0,45.68+v/KY0) for u,v in zip(pp[::2],pp[1::2])]);t=np.arange(0,c.dist(w)[-1],4.);W_=np.c_[np.interp(t,c.dist(w),w[:,0]),np.interp(t,c.dist(w),w[:,1])] if len(t)>1 else w;dd,k=kt.query(W_)
        if dd.min()<60 and 2<k[dd.argmin()]<len(s)-3:ape.append((nume,w,dd.min(),int(s[k[dd.argmin()]])));print(f'  apa {fel} „{nume}”{" (seacă uneori)" if sec else ""}: cel mai aproape {dd.min():.0f} m, la metrul {int(s[k[dd.argmin()]])}, {len(t)*4} m')
    R=None
    if rau is not None: # o singură apă, aleasă după nume și metrul lângă care e; bucățile cu același nume se leagă cap la cap
        nume,la=rau if isinstance(rau,tuple) else (rau,None);w=[q for q in ape if q[0]==nume];w0=min(w,key=lambda q:abs(q[3]-(la or q[3])));W_=w0[1];rest=[q[1] for q in w if q is not w0]
        while True:
            u=[q for q in rest if min(math.dist(q[0],W_[-1]),math.dist(q[-1],W_[0]))<12]
            if not u:break
            q=u[0];rest=[v for v in rest if v is not q];W_=np.vstack([W_,q[1:]]) if math.dist(q[0],W_[-1])<12 else np.vstack([q,W_[1:]])
        t=np.arange(0,c.dist(W_)[-1],6.);Rx=np.interp(t,c.dist(W_),W_[:,0]);Rz=np.interp(t,c.dist(W_),W_[:,1]);o=kt.query(np.c_[Rx,Rz])[0]<420;Rx,Rz=Rx[o],Rz[o];Ry=c.iso(c.gaussian_filter1d(c.H(Rx,Rz),3))-1.2;R=(Rx,Rz,Ry);print('  râul:',nume,len(Rx),'puncte')
    if getattr(M,'HARTA',None): # harta.py vrea doar linia și casele
        for k in('H','C','sat'):setattr(M,k,getattr(c,k))
        M.X,M.Z,M.s,M.case,M.ape=X,Z,s,case,ape;return L
    m=700;x0,x1,z0,z1=X.min()-m,X.max()+m,Z.min()-m,Z.max()+m;NP=c.NP;near=(int(x0),int(z0),int((x1-x0)/NP)+1,int((z1-z0)/NP)+1);co=430;coroane=(int(X.min()-co),int(Z.min()-co),int((X.max()-X.min()+2*co)/10),int((Z.max()-Z.min()+2*co)/10))
    # stâncă și grohotiș la zi, peste pădure: în poza din august ce nu e verde
    SX,SZ,SL,SM=coroane[0],coroane[1],coroane[2]*10,coroane[3]*10;pz=c.sat(SX,SZ,SL,SM,SL//8,SM//8).astype(float)
    def din(k):return lambda x,z:c.map_coordinates(pz[...,k],[(z-SZ)/8-.5,(x-SX)/8-.5],order=1,mode='nearest')
    r_,g_=din(0),din(1)
    def piatra(x,z):R_,G_=r_(x,z),g_(x,z);return np.clip((R_-G_+6)/22,0,1)*np.clip((R_-62)/50,0,1)*(c.H(x,z,1)>1750)
    lung=max(near[2],near[3]);k=1150/lung;ce.setdefault('piatra',piatra if y.max()>1900 else None);ce.setdefault('poza',(int(near[2]*k),int(near[3]*k)));ce.setdefault('golul',2050);ce.setdefault('far',(12000,241))
    c.scrie(numele(nr),s0=40,X=X,Z=Z,y=y,rau=R,near=near,coroane=coroane,cx=0,case=case,**ce);return L

def fara_inceput(nr,d):
    """Scoate primii `d` metri din linia scrisă deja (d par); rețeta se mută la fel, cu `mutat` din src/mutat.ts."""
    import base64;f=f'{AICI}/{numele(nr)}.json';o=json.load(open(f));n=(4 if o.get('lung') else 2)*3*(d//2);o['poteca']=base64.b64encode(base64.b64decode(o['poteca'])[n:]).decode();json.dump(o,open(f,'w'),separators=(',',':'))

def fara_sfarsit(nr,L):
    """Taie linia scrisă deja la metrul `L` (par), cu cei 40 m de dincolo de capăt; în rețetă se schimbă doar `lungime`."""
    import base64;f=f'{AICI}/{numele(nr)}.json';o=json.load(open(f));n=(4 if o.get('lung') else 2)*3*((L+2*o['s0'])//2);o['poteca']=base64.b64encode(base64.b64decode(o['poteca'])[:n]).decode();json.dump(o,open(f,'w'),separators=(',',':'))

def schita(nr):
    """Prima rețetă: felul drumului din OpenStreetMap și potrivirea cu filmul. Ce se vede în film se pune apoi de mână."""
    parte,a,b,de,la=SECTIUNI[nr];L=b-a;A=[(t,m-a) for t,m in citeste(f'film-{parte}') if a-600<m<b+600];R=[(m-a,*q.split('|')) for m,q in citeste(f'osm-{LINII.get(parte,parte)}')['r'] if q!='?'];buc=[];dr=[];pun=[]
    for i,(m,hw,sup,pod,tt,lat,sac,nume) in enumerate(R):
        e=R[i+1][0] if i+1<len(R) else L+40
        if e<=-40 or m>=L+40:continue
        m=max(-40,m);e=min(L+40,e);car=hw in('residential','unclassified','tertiary','secondary','service','living_street','pedestrian');lt=float(lat) if lat.replace('.','').isdigit() else {'secondary':6,'tertiary':5.5,'pedestrian':7}.get(hw,4) if car else 2.6 if hw=='track' else 1.8 if hw in('footway','steps','cycleway') else 1
        asf=sup in('asphalt','paved','concrete') or (car and sup=='' and hw!='service') or (hw in('footway','cycleway') and sup=='asphalt');pav=sup in('sett','paving_stones','cobblestone')
        pt=dict(lat=lt,pietris=0 if asf or pav else .7 if sup in('gravel','fine_gravel','compacted','pebblestone') or hw=='track' else .25,bolovani=0 if asf or pav else .25 if hw=='track' else .5,stanca=0,mal=.1 if car else .4)
        if not buc or {k:v for k,v in buc[-1].items() if k not in('de','n')}!=pt:buc.append(dict(de=round(m),n=(hw+' '+sup+' '+nume+(' '+sac if sac else '')).strip(),**pt))
        if asf or pav:
            f='asfalt' if asf else 'pavaj'
            if dr and dr[-1][1]>=m-1 and dr[-1][2]==lt and dr[-1][3]==f:dr[-1][1]=round(e)
            else:dr.append([round(m),round(e),lt,f])
        if pod:pun.append(f'{round(m)}–{round(e)} {nume} {sup}')
    ord_=int(nr[-2:]);cursa,descr=('TDS','Traseul cursei TDS') if nr.startswith('tds') else ('UTMB','Tura Mont Blanc pe traseul cursei');video,autor=FILME[parte];j=lambda v:json.dumps(v,ensure_ascii=False)
    t=f'''// {cursa}, secțiunea {ord_}: {de} – {la}. Metrii sunt de la {de} (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type {{ Reteta }} from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = {j([list(q) for q in A])};
const BUCATI: Reteta["bucati"] = [
'''+''.join(f"  // {q['n']}\n  {{ de: {q['de']}, lat: {q['lat']}, pietris: {q['pietris']}, bolovani: {q['bolovani']}, stanca: {q['stanca']}, mal: {q['mal']} }},\n" for q in buc)+f'''];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = {j(dr)};
// poduri pe hartă: {'; '.join(pun) or 'niciunul'}
const LOCURI: Reteta["locuri"] = [{{ s: 0, nume: {j(de)} }}, {{ s: {L}, nume: {j(la)} }}];

const sectiunea: Reteta = {{
  id: "{numele(nr)}", nume: "{cursa} {ord_}: {de} – {la}", descriere: "{descr}, secțiunea {ord_}",
  sensuri: [
    {{ nume: "Spre {la}", verb: "Spre {la}", bucata: "De la {de} la {la}", capat: "Ai ajuns la {la}", rest: "Aici se termină secțiunea {ord_}." }},
    {{ nume: "Spre {de}", verb: "Spre {de}", bucata: "De la {la} la {de}", capat: "Ai ajuns la {de}", rest: "Aici începe secțiunea {ord_}." }},
  ],
  video: "{video}", autor: "{autor}", lungime: {L}, privire: [0, 0, 0], motor: 3, semn: {{ forma: "banda", culoare: "#c8202a" }}, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: {{ piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }},
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
}};
export default sectiunea;
'''
    f=f'{AICI}/../src/trasee/{numele(nr)}.ts'
    if os.path.exists(f):sys.exit(f'există deja {f}')
    open(f,'w').write(t);d=f'{AICI}/{numele(nr)}.py'
    if not os.path.exists(d):open(d,'w').write(f'"""{cursa}, secțiunea {ord_}: {de} – {la}. Ce e la fel la toate e în utmb.py."""\nfrom utmb import sectiune\nsectiune("{nr}")\n')
    print(f,len(buc),'bucăți; poduri:',pun)
if __name__=='__main__' and sys.argv[1]=='schita':
    for n in sys.argv[2:]:schita(n)
elif __name__=='__main__' and sys.argv[1]=='cadru':print(*cadrul(sys.argv[2]))
