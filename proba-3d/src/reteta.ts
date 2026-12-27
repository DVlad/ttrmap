// Rețeta unui traseu: ce se pune pe teren, metru cu metru. Vine în fișierul traseului (src/trasee/, împachetat de construieste.mjs).
import { traseu } from "./traseu";

/** felul potecii pe bucăți: lățime (m), cât pietriș, câte pietre mari, câtă stâncă la zi, cât de scurmat e malul */
export interface Bucata { de: number; lat: number; pietris: number; bolovani: number; stanca: number; mal: number; /** potecă înierbată: 0 = pământ bătut, 1 = iarbă călcată, cu două făgașe unde e lată */ verde?: number }
/** [s, lateral (+ sus, − jos), lat, înalt, lung, cât intră în pământ] */
export type Stanca = [s: number, lateral: number, lat: number, inalt: number, lung: number, ingropat: number, fel?: "neted" | "muschi" | "conglomerat"];
/** Ce se vede pe o fâșie de teren: lespede netedă, pământ galben spălat de ape, grohotiș, pământ gol. */
export type FelFata = "neted" | "galben" | "grohotis" | "pamant" | /** petice de zăpadă; cere `vreme.zapada`, iar atunci „galben” nu se mai vede */ "zapada" | /** iarbă sub copaci: nici ace, nici frunze moarte pe jos */ "iarba";
/** Plante cu frunza mare sau cu flori înalte, care ies din iarbă. */
export type FelPlanta = "brusture" | "stevie" | "zburatoare" | "feriga";
/** `capat` și `rest`: ce scrie când ai ajuns la capăt. */
export interface Sens { nume: string; verb: string; bucata: string; capat: string; rest: string; /** butonul de la capăt, dacă „verb înapoi” nu sună bine */ inapoi?: string }
export interface Semn { forma: "cruce" | "punct" | "banda" | "triunghi"; culoare: string }
export interface Reteta {
  id: string; nume: string; descriere: string; video: string; autor: string; lungime: number;
  /** Cabana Caraiman, în metrii scenei: unde e, cota la care stă și spre ce punct se uită */
  cabana?: [x: number, z: number, y: number, spreX: number, spreZ: number];
  /** Crucea Eroilor: [s, lateral] față de potecă; s poate fi și înainte de început */
  crucea?: [s: number, lateral: number];
  /** refugii și case, în metrii scenei: cupola în dungi, cupola roșie din panouri (`cupola-rosie.ts`), căsuța de lemn cu cerdac, cantonul părăsit de piatră sau coliba cu acoperiș verde; unde e și spre ce punct se uită ușa */
  refugii?: [fel: "cupola" | "cupolaRosie" | "casuta" | "canton" | "coliba" | /** din omu.ts */ "omu" | "alba" | "schelet" | "telecabina" | "baraca", x: number, z: number, spreX: number, spreZ: number, /** ce scrie pe afișul cupolei: numele și altitudinea */ nume?: string, alt?: string][];
  /** petice de zăpadă rămase vara, fiecare la locul lui, văzute de aproape și de departe: [x, z, jumătatea lungimii, jumătatea lățimii, încotro e lungimea (grade, 0 = est, 90 = sud)], în metrii scenei */
  peticeZapada?: [x: number, z: number, a: number, b: number, rot: number][];
  /** pe peticele din `peticeZapada` nu ies pietre și lespezi prin zăpadă */
  zapadaCurata?: true;
  /** de la ce cotă a scenei în sus cresc doar tufe de jnepeni, nu arbori */
  jnepeni?: number;
  /** de câte ori sunt tufele de jneapăn mai înalte decât de obicei (1–1,9 m) și cât loc rămâne liber între ele și marginea potecii (m; implicit 1), la fel și pentru molizi; pe jos rămâne verde, nu doar ace moarte */
  jnepenis?: { inalt: number; liber: number };
  /** Tufele joase dintre molizi sunt ienuperi pitici: de atâtea ori mai mici decât jnepenii (fără câmp = 1); mai jos, puieții sunt de molid, nu de fag. */
  ienuperi?: number;
  /** Molizii din poieni au crengi până jos: stau de potecă la atâta parte din înălțime (fără câmp = 0.035, ca în pădure). */
  coroane?: number;
  /** Arborii de scos, fiindcă crengile lor atârnă drept în ochi pe potecă: [x, z, raza], în metrii scenei. */
  faraArbori?: [x: number, z: number, raza: number][];
  /** versanți abrupți, dar plini de verdeață: cu cât trebuie să fie panta mai mare (m pe m) ca să iasă stânca la zi; malurile drepte sunt de pământ */
  inierbat?: number;
  /** între ce cote ale scenei poteca și malurile sunt de pământ maroniu, de pădure, nu de praf deschis la culoare: [de sus, până jos] */
  pamantNegru?: [sus: number, jos: number];
  /** munte de șist: ce e alb în poza din satelit (`piatra`) e grohotiș de lespezi cenușii, nu calcar la zi; stâncile sunt stive de lespezi înclinate, iar poteca e de praf deschis */
  sist?: true;
  /** la `sist`: de câte ori sunt lespezile din grohotiș și cele răzlețe din jur mai mari decât de obicei (o palmă – 0,7 m); 0.4 = șist sfărâmat, mărunt */
  lespezi?: number;
  /** aflorimente de șist, stâncă la zi în straturi crăpate, și blocuri mari de lângă ele: [s, laterala mijlocului, lungime de-a lungul potecii, lățime, cât iese din pământ, „bloc” = o piatră dintr-o bucată, cât de tare sunt aplecate straturile în plus]; „plan” = față de stâncă plecată pe spate, spartă în lespezi, cu piciorul la `lateral`, iar ultimul număr e cât de deschisă e piatra (1; șist negru: 0.4) (`aflorimente.ts`) */
  aflorimente?: [s: number, lateral: number, lung: number, lat: number, inalt: number, fel?: "strate" | "bloc" | "plan", cade?: number][];
  /** versanți de iarbă cu pietre răzlețe, pe care poza din satelit și panta îi fac de departe de grohotiș: [x, z, raza, cât (0–1)] */
  pajisti?: [x: number, z: number, raza: number, cat: number][];
  /** tufe scunde de ienupăr și afin: [s, lateral, rază, înălțime] */
  tufe?: [s: number, lateral: number, raza: number, h: number][];
  /** `tufe` sunt tufișuri de foioase, verde crud, nu ienuperi */
  tufeVerzi?: true;
  /** stâlpii vopsiți de pe vârfuri și din șei: dungi negre cu alb, cu galben sau roșii cu alb; `momaie` = raza grămezii de lespezi de la bază */
  stalpiVopsiti?: { s: number; lateral: number; h: number; culori: "alb" | "galben" | "rosu"; momaie?: number; steag?: true; tablita?: [string, string]; sageti?: [string, string, number][] }[];
  /** momâi, grămezi de lespezi: [s, lateral, rază, înălțime] */
  momai?: [s: number, lateral: number, raza: number, h: number][];
  /** nuanța potecii și a pământului gol: de câte ori mai mult roșu, verde, albastru (sub șist pământul e cenușiu, nu ruginiu) */
  pamantTon?: [r: number, g: number, b: number];
  /** între ce cote ale scenei poteca și malurile sunt de pământ galben-ocru, ca un drum forestier spălat de ape: [de sus, până jos] */
  pamantGalben?: [sus: number, jos: number][];
  /** nuanța pământului din `pamantGalben`: de câte ori mai mult roșu, verde, albastru (fără câmp = ocru aprins) */
  galbenTon?: [r: number, g: number, b: number];
  /** șanțuri săpate de ape în drum: [de la, până la, lateral față de mijloc (+ = la stânga mersului), lățime, adâncime] */
  santuri?: [de: number, la: number, lateral: number, lat: number, adanc: number][];
  /** începutul primăverii: cât din pădure e de fagi fără frunze, cu covor de frunze ruginii pe jos, pe cote ale scenei, de sus în jos; iar între ce cote trece iarba de la uscată (`vreme.toamna`) la crudă */
  primavara?: { fagi: [y: number, cat: number][]; crud?: [sus: number, jos: number] };
  /** iarbă de toamnă (ocru, fără flori) și cer acoperit: 0–1 */
  vreme?: { toamna: number; nori: number; /** iarba e uscată (`toamna`), dar poteca și pământul rămân deschise la culoare, ca vara */ prafVara?: true; /** iarbă de vară uscată, ca paiul: cât de spălăcită e culoarea, 0–1 */ pal?: number; /** cer albastru, cu nori puțini și pufoși, 0–1 */ senin?: number; /** primăvara: iarba uscată de anul trecut trece în verde crud între cotele astea ale scenei: [de unde începe, de unde e verde de tot] */ verdeJos?: [sus: number, jos: number]; /** poieni de jos care au rămas pe jumătate uscate, deși sunt sub `verdeJos`: [x, z, raza, cât (0–1)] */ uscatLa?: [x: number, z: number, raza: number, cat: number][]; /** sunt petice de zăpadă (felul „zapada” din `fete`), iar munții din jurul punctului [x, z], până la atâția metri, sunt de stâncă ninsă */ zapada?: [x: number, z: number, raza: number]; /** iarba de toamnă e doar sus: [de la ce cotă a scenei în jos se înverzește, la ce cotă e verde de tot] */ verde?: [sus: number, jos: number]; /** cât e iarba de toamnă de stinsă, cafenie-cenușie în loc de ocru aprins: 0–1 */ stins?: number; /** limbi de zăpadă pe versanții de departe: [de la ce cotă în sus, cât de multe 0–1] */ limbi?: [cota: number, cat: number] };
  /** cu câți metri mai sus decât de obicei (1.475 m) urcă frunzoasele printre molizi */
  foioase?: number;
  /** sub jnepeni cresc doar molizi, fără larițe */
  molizi?: true;
  /** cât din pădurea de rășinoase e de larice, 0–1 (fără câmp = 0,38 sus și 0,08 jos; restul sunt molizi) */
  larice?: number;
  /** încotro te uiți la început: [pe ecran îngust, pe ecran lat, în sus], în radiani față de direcția potecii */
  privire: [number, number, number];
  /** semnul pictat pe pietre și pe săgeți */
  semn: { forma: "cruce" | "punct" | "banda" | "triunghi"; culoare: string; /** pictat direct pe scoarță sau pe piatră, fără pătrat alb */ faraFond?: true; /** al doilea marcaj de pe același drum: fiecare al treilea semn e în culoarea asta */ aDoua?: string; /** forma lui, dacă nu e aceeași */ aDouaForma?: "cruce" | "punct" | "banda" | "triunghi" };
  /** de la un metru încolo drumul are alt semn: [de la, semnul]; ține și de săgețile stâlpilor */
  semne?: [de: number, semn: Reteta["semn"]][];
  /** semnul de pe săgeți, când stâlpul e al altui traseu, cu care se întâlnește */
  semnStalpi?: Reteta["semn"];
  /** pădure doar de molid, bătrână și deasă, cu ace pe jos, la orice cotă */
  molidis?: true;
  /** ce motor îi trebuie, când folosește ceva ce aplicațiile deja instalate nu știu (`MOTOR` din proba-offline/src/plimbari.ts); implicit 1 */
  motor?: number;
  /** cele două sensuri: cum e scris traseul (de la s = 0) și întors. `verb` e pe butonul care te întoarce din mers. */
  sensuri: [Sens, Sens];
  ancore: [secunda: number, s: number][]; bucati: Bucata[]; periculoase: [number, number][];
  /** ce ține mâna: de la, până la, pe ce parte a mersului, lanț cu zale sau cablu de oțel */
  lanturi: [de: number, la: number, parte: "stanga" | "dreapta", fel: "lant" | "cablu", /** întins peste stânca de lângă potecă, nu pe stâlpi; un număr = la ce înălțime (m) */ pePiatra?: true | number][];
  /** cablurile sunt vechi și ruginite, prinse de stâlpi vopsiți în roșu și alb */
  rugina?: true;
  /** stâlpi înalți de grinzi, de linie electrică: [s, lateral, înălțime, încotro merg firele, în grade față de mers] */
  piloni?: [s: number, lateral: number, h: number, fire: number][];
  /** firele merg de la un stâlp la altul (numerele lor din `piloni`), nu se pierd în zare de-o parte și de alta */
  firePiloni?: [de: number, la: number][];
  /** telescaune (`telescaun.ts`): stâlpii pe rând, în metrii scenei, și cât sunt de înalți */
  telescaune?: { stalpi: [x: number, z: number][]; h: number }[];
  /** cale ferată îngustă, cu cremalieră, prin punctele astea, în metrii scenei; terasamentul se pune din `fete` */
  sine?: [x: number, z: number][];
  /** tăblițe albastre de avertizare, pe stâlp: [s, lateral, înălțime, rândurile] */
  avize?: [s: number, lateral: number, h: number, randuri: string[]][];
  /** ce trece pe deasupra potecii: buștean sprijinit sau țeavă neagră: [s, unghiul față de potecă (grade), înălțimea deasupra potecii (m), lungime, rază, cât e mai sus capătul dinspre munte (m)] */
  peste?: [s: number, unghi: number, h: number, lung: number, raza: number, ridicat: number, fel: "bustean" | "teava"][];
  /** conducta mare de fier a unei hidrocentrale (`conducta.ts`): axa ei, din punct în punct [s, lateral, înălțimea axei peste potecă], raza și picioarele de beton [s, lateral] */
  conducte?: { puncte: [s: number, lateral: number, h: number][]; raza: number; picioare: [s: number, lateral: number][] }[];
  /** munții din jurul punctului [x, z], până la atâția metri, au pereții de stâncă goală: poza din satelit îi arată verzi */
  zareStanca?: [x: number, z: number, raza: number];
  /** munții din jurul punctului [x, z], până la atâția metri, sunt acoperiți de molidiș des */
  zarePadure?: [x: number, z: number, raza: number];
  /** canal acoperit cu dale de beton, pe lângă potecă: [de la, până la, lateral] */
  dale?: [de: number, la: number, lateral: number][];
  /** unde relieful de 30 m încurcă versanții: +1 = muntele e la stânga mersului, −1 = la dreapta */
  sus: [de: number, la: number, semn: 1 | -1][];
  hauri: [de: number, la: number, buza: number, h: number, panta: number, stanca: number, /** râpă dedesubt, sau „brau”: poteca merge pe lângă hău, nu pe sub el */ ravena: boolean | "brau"][];
  stanci: Stanca[]; 
  /** cu `inaltime`, semnul e pictat direct pe stânca de lângă potecă */
  marcaje: [s: number, lateral: number, inaltime?: number][];
  /** stâlpii cu săgeți și ce scrie pe ele, de sus în jos: [rândul mare, rândul mic, răsucirea față de potecă] */
  stalpi: [s: number, lateral: number, sageti: [string, string, number, /** semnele de pe săgeata asta, dacă nu e cel al stâlpilor (mai multe doar la „lemn” și „tabla”) */ Semn[]?][], /** săgeți de scândură scrijelită sau de tablă albă cu două vârfuri, pe țeavă vopsită (`sageti.ts`) */ fel?: "lemn" | "tabla"][];
  /** panouri cu harta zonei, pe două picioare: [s, lateral, spre ce metru din potecă se uită, titlul]; cu titlu e tabla înclinată din parcurile naționale (`sageti.ts`), fără titlu e panoul alb, drept (`sist.ts`) */
  harti?: [s: number, lateral: number, spre: number, titlu?: string][];
  /** ce e pe lângă un refugiu: vatra cu pietre albe și masa din trunchiuri: [felul, s, lateral, răsucirea față de potecă] */
  tabara?: [fel: "vatra" | "masa", s: number, lateral: number, unghi: number][];
  /** petice de zăpadă pe munții de departe: [de la ce cotă a scenei apar, de unde sunt dese] */
  zareNinsa?: [de: number, dese: number];
  locuri: { s: number; nume: string }[];
  pereti: [de: number, la: number, lateral: number, h: number][];
  /** un perete lung cu platou deasupra, dat prin puncte: [s, laterala piciorului, cât de înalt]; la capete înălțimea e 0 */
  faleza?: [s: number, lateral: number, h: number][];
  arbori: [s: number, lateral: number, h: number][];
  /** unde poteca trece prin pădure deasă, deși harta coroanelor are goluri: [de la, până la, câți arbori la 10 m] */
  codru: [de: number, la: number, cati: number][];
  /** [de la, până la, lateral de la, lateral până la, felul, cât de tare 0–1] */
  fete: [de: number, la: number, l0: number, l1: number, fel: FelFata, tare: number][];
  /** desimea = câte la metru de potecă; lateralele cu + spre munte */
  plante: [de: number, la: number, fel: FelPlanta, desime: number, l0: number, l1: number][];
  /** stâlpi de fier pe marginea dinspre vale: [s, lateral, înălțime, vopsit galben] */
  fiare: [s: number, lateral: number, h: number, galben: boolean][];
  /** trepte prinse pe pământ, ca o scară culcată: [de la, până la] */
  scari: [number, number][];
  /** trepte late de piatră, de oraș (`trepte.ts`): [de la, până la, lățime] */
  trepte?: [de: number, la: number, lat: number][];
  /** bușteni căzuți: [s, lateral, unghiul față de potecă (grade), lungime, rază] și cioturi: [s, lateral, rază, înălțime] */
  busteni: [s: number, lateral: number, unghi: number, lung: number, raza: number][]; cioturi: [s: number, lateral: number, raza: number, h: number][];
  /** cum e iarba pe bucăți: de câte ori mai înaltă, câte flori colorate în plus, câte umbelifere albe (0–1) */
  iarba: [de: number, la: number, inalta: number, flori: number, albe: number][];
  /** stâncă aplecată peste potecă dinspre munte: [de la, până la, cât de sus e buza, cât de înaltă e stânca] */
  surplombe?: [de: number, la: number, buza: number, h: number][];
  /** punți suspendate, de scânduri pe cabluri, pe sub care trece apa din `rau`: [de la, până la, lățime, cât se lasă la mijloc (m)] */
  punti?: [de: number, la: number, lat: number, sag: number, /** poduri și podețe drepte (`asezari.ts`), cu balustrade; „scandura” nu are; „asfalt” = pod de șosea, cu asfalt și balustrade de fier; fără fel = puntea veche, de lemn */ fel?: "lemn" | "metal" | "piatra" | "scandura" | "asfalt"][];
  /** acoperiș de lemn, pe rame de grinzi, deasupra unei punți drepte din `punti` (`pod-acoperit.ts`): [de la, până la, lățimea, înălțimea grinzilor] */
  podAcoperit?: [de: number, la: number, lat: number, h: number][];
  /** bălți în pajiște, cu mal de noroi: [s, lateral, lungime de-a lungul potecii, lățime] */
  balti?: [s: number, lateral: number, lung: number, lat: number][];
  /** cercuri de pietre așezate în iarbă: [s, lateral, raza] */
  cercuri?: [s: number, lateral: number, raza: number][];
  /** tăblița albă cu numele vârfului, pe țeavă, în movila ei de pietre: [s, lateral, numele, altitudinea, true = cu piramida de fier a topografilor lângă ea] */
  tablite?: [s: number, lateral: number, nume: string, alt: string, piramida?: true][];
  /** cruci simple de lemn, fără nume: [s, lateral, înălțime] */
  cruci?: [s: number, lateral: number, h: number][];
  /** garduri de lemn cu stâlpi roșii: [de la, până la, lateral] */
  garduri?: [de: number, la: number, lateral: number][];
  /** panouri galbene de avertizare, prinse pe stâncă sau pe stâlpi: [s, lateral, înălțime, spre ce metru din potecă se uită] */
  panouri?: [s: number, lateral: number, h: number, spre: number][];
  /** cât de deschisă e piatra față de calcarul din Jepi, cât de tare i se văd straturile (sub 0,5 e conglomerat), cât de deschis e pietrișul de pe potecă, cât de tare se întoarce privirea spre hău, câtă pâclă e și ce culoare are lumina de jos */
  lumina?: { piatra: number; straturi: number; pietris: number; privireHau: number; ceata: number; deJos: number; /** de câte ori e mai multă lumină de la cer când ești în pădure (camera se deschide acolo); implicit 1 */ padure?: number };
  /** jaloane de iarnă: stâlpi înalți, subțiri: [s, lateral, înălțime] */
  jaloane?: [s: number, lateral: number, h: number][];
  /** stânci înalte, cu pereți drepți: [s, lateral, cât de lungă pe direcția potecii, cât de groasă, cât urcă peste potecă (la colt: peste pământul de sub ea), cât de ascuțită 0–1, true = cu zăpadă pe polițe, colt = colțuroasă, tăiată în fețe drepte, perete = la fel, dar cu zăpadă] */
  /** versantul abrupt de deasupra potecii, pe care relieful de 30 m îl face coamă: în fiecare loc, de la câți metri începe, cât urcă la metru, la câți metri de acolo e creasta și cât se simte (0–1); începe și se termină cu 0 */
  coasta?: [s: number, picior: number, panta: number, creasta: number, tare: number][];
  turnuri?: [s: number, lateral: number, lung: number, gros: number, h: number, ascutit?: number, fel?: true | "colt" | "perete"][];
  /** Hornuri (`hornuri.ts`, `pereti.ts`): văi adânci, în V, care pornesc de lângă potecă, între doi pereți de stâncă. Capul e la [s, lateral], iar axa coboară de-a curmezișul potecii, întoarsă cu `spre` radiani înainte. În horn `t` = metri de la cap pe axă, `w` = metri la stânga (−) sau la dreapta (+) axei; cotele sunt față de potecă. `expus` = între ce metri alunecă privirea spre el. */
  hornuri?: { s: number; lateral: number; spre: number; expus: [de: number, la: number]; fund: [t: number, y: number][]; /** peretele din stânga și cel din dreapta, din punct în punct: piciorul, cota buzei și cât iese ea peste gol (m) */ stanga: [t: number, w: number, sus: number, buza?: number][]; dreapta: [t: number, w: number, sus: number, buza?: number][]; /** zăpada de pe fund: de la t, până la t, de la w, până la w, cât e de groasă */ zapada?: [t0: number, t1: number, w0: number, w1: number, gros: number][]; /** jnepeni pe umeri și pe polițe: [t, w, înălțime] */ jnepeni?: [t: number, w: number, h: number][] }[];
  /** Ziduri de stâncă de-a lungul potecii, desenate din aproape: [s, laterala piciorului, cota buzei față de potecă, cât iese buza] */
  ziduri?: { fel: "calcar" | "conglomerat"; puncte: [s: number, lateral: number, sus: number, buza?: number][] }[];
  /** Pe munții de departe, brâurile de iarbă de pe pantele abrupte se așază după fața muntelui și au culoarea ierbii de la cota lor; fără câmp, versanții care merg pieziș față de axe ies cu dungi drepte, ca un grătar. */
  brauriZare?: true;
  /** Creste și vârfuri de calcar, colțuroase, pe care relieful de 30 m le face dealuri rotunde (`creste.ts`); toate în metrii scenei. `linie` = muchia de sus: [x, z, cota, cât e de lată de o parte și de alta]; `fete` = [încotro cade fața (grade, 0 = nord, 90 = est), câți metri coboară la metru, cu câți metri de stâncă îmbracă relieful unde e mai sus decât ea (fără câmp = 0)]; `margine` = până la câți metri de muchie se întinde; `pas` = ochiul plasei (0,25 lângă potecă, 0,6 departe); `colti` = cât ies muchiile (1 = vreo 2 m); `praguri` = cât se văd polițele (0–1), din `inaltPrag` în `inaltPrag` metri (6), ridicate spre est cu `aplecat` la metru; `iarba` = câtă iarbă uscată e între pietre (0–1); `jnepeni` = câți jnepeni (0–1); `tufis` = jnepeni deși pe terenul de lângă: [x, z, raza, câți]; `molizi` = [x, z, înălțime]; `scara` = de câte ori sunt mai mari văiugile, blocurile și tufele (la vârfurile de departe); `padure` = molizi pe lângă ea: [x, z, raza, câți, înălțimea de la, până la]; `bolovani` = cât de dese sunt blocurile ieșite din stâncă (1); `pietre` = pietre albe risipite pe jos: [x, z, raza, câte, cea mai mică, cea mai mare (m)]; `goale` = locuri fără arbori: [x, z, raza]; `liber` = cât rămâne liber de la marginea potecii (0,4 m); `raza` = de la ce distanță nu se mai vede (1400 m); `lespezi` = stâncă în lespezi mari, drepte, ridicate în picioare, late de atâția metri, cu fețe plane și muchii tăioase, fără văiugi și praguri rotunjite; `doar` = se vede numai cât ești între metrii ăștia de potecă (o față pe care de altundeva o ascunde muntele) */
  creste?: { linie: [x: number, z: number, y: number, lat: number][]; fete: [spre: number, panta: number, acopera?: number][]; margine: number; pas: number; colti: number; praguri: number; inaltPrag?: number; aplecat: number; iarba: number; jnepeni: number; tufis?: [x: number, z: number, raza: number, cati: number][]; molizi?: [x: number, z: number, h: number][]; bolovani?: number; pietre?: [x: number, z: number, raza: number, cate: number, r0: number, r1: number][]; goale?: [x: number, z: number, raza: number][]; scara?: number; padure?: [x: number, z: number, raza: number, cati: number, h0: number, h1: number][]; liber?: number; raza?: number; lespezi?: number; /** zid de beton (baraj), nu stâncă */ beton?: true; doar?: [de: number, la: number] }[];
  /** unde poza din satelit e albă, dar în video e iarbă: [x, z, raza] */
  iarbaNuPiatra?: [x: number, z: number, raza: number][];
  /** steagul cu tăbliță de pe vârf: [s, lateral, numele, altitudinea] */
  steag?: [s: number, lateral: number, nume: string, alt: string];
  /** drumuri cu îmbrăcăminte: [de la, până la, lățime, felul, laterala mijlocului, + = spre munte] */
  drumuri?: [de: number, la: number, lat: number, fel: "asfalt" | "pavaj" | "beton" | "scandura", lateral?: number][];
  /** garduri și ziduri de-a lungul potecii: [de la, până la, lateral, înălțime, felul] */
  imprejmuiri?: [de: number, la: number, lateral: number, h: number, fel: "lemn" | "sarma" | "zid" | "beton" | "metal" | "viu" | "glisiera"][];
  /** la zidurile din `imprejmuiri`, rândurile de piatră se măsoară de-a lungul zidului; altfel, unde drumul merge spre nord-est, pietrele ies întinse */
  ziduriInLung?: true;
  /** loc pavat de lângă drum (trotuar, piață, parcare, curte): [de la, până la, din lateralul, până în lateralul, felul]; acolo nu crește iarbă */
  curti?: [de: number, la: number, din: number, pana: number, fel: "asfalt" | "pavaj" | "beton" | "pietris"][];
  /** șosele care trec pe lângă potecă (`sosele.ts`): lățimea, apoi punctele, în metrii scenei; peste `pasaje` merg drept */
  sosele?: [lat: number, ...puncte: [x: number, z: number][]][];
  /** linii albe pe asfalt: [de la, până la, lateral, întreruptă?] */
  linii?: [de: number, la: number, lateral: number, intrerupta: boolean][];
  /** cât din culoarea munților de departe vine din poza din satelit (0–1), cu pădurile închise la culoare; altfel se inventează după pantă */
  zareDinPoza?: number;
  /** ce case din OpenStreetMap arată altfel: [numărul din `case`, ce se schimbă]; `fel` −1 o scoate */
  caseAltfel?: [nr: number, { etaje?: number; fel?: number; pereti?: "lemn" | "alb" | "crem" | "piatra" | "roz" | "gri" | /** biserică roz, cu ferestre înalte, arcuite, și cu colțuri de piatră cenușie */ "bisericaRoz" | /** hambar vechi din Valais: bârne înnegrite, fără ferestre, pe soclu de piatră */ "hambar"; acoperis?: "ardezie" | "maro" | "tabla" | "rosu" }][];
  /** case care nu sunt pe hartă, date față de potecă: [s, lateral, lungime, lățime, etaje, pereți, rotire față de potecă în grade] */
  casePuse?: [s: number, lateral: number, lung: number, lat: number, etaje: number, pereti: "lemn" | "alb" | "crem" | "piatra" | "roz" | "gri" | "hambar", rot?: number][];
  /** pasaje pe sub o șosea (`pasaje.ts`): [de la, până la, lățimea dintre ziduri, înălțimea liberă]; ziduri de piatră, tavan de beton, balustradă deasupra */
  pasaje?: [de: number, la: number, lat: number, h: number][];
  /** lacuri amenajate (`agrement.ts`): elipse de apă verzuie, în metrii scenei: [x, z, raza est–vest, raza nord–sud]; stau la nivelul pe care îl știe relieful */
  lacuri?: [x: number, z: number, rx: number, rz: number, /** cota apei în scenă, când relieful n-o știe */ apa?: number][];
  /** oratorii, căsuțe de rugăciune tencuite, cu acoperiș ascuțit, cu fața spre drum (`agrement.ts`): [s, lateral] */
  oratorii?: [s: number, lateral: number][];
  /** colibe joase de piatră, cu iarbă pe acoperiș (`coliba.ts`): [s, lateral, lungime, adâncime, înălțimea zidului, rotire față de potecă în grade; la 0 e în lungul ei, cu ușa spre dreapta mersului] */
  colibe?: [s: number, lateral: number, lung: number, lat: number, h: number, rot: number][];
  /** stâlpi de iluminat: [de la, până la, din câți în câți metri, lateral] */
  felinare?: [de: number, la: number, pas: number, lateral: number][];
  /** sub cota asta a scenei, ce e alb în poza din satelit (`piatra`) e pietrișul din albia râului, nu stâncă la zi */
  prundis?: number;
  /** de câte ori e mai lat râul decât un pârâu de munte (1,1 m jumătatea albiei la început, 3 m la sfârșit); implicit 1 */
  rauLat?: number;
  /** în `date.rau` sunt mai multe ape, una după alta, cu un salt de peste 30 m între ele: jumătatea lățimii fiecăreia, în metri (fără câmp = o singură apă) */
  rauRupt?: number[];
  /** apă de ghețar: lăptoasă, verzui-cenușie, fără spumă multă, ca Arve prin Chamonix */
  apaLaptoasa?: true;
  /** Un perete de granit cu ghețari, de departe: tot ce e dincolo de linia prin [x, z], spre direcția dată (grade, 0 = nord, 90 = est), e stâncă cenușie cu coaste și jgheaburi, cu zăpadă pe polițe de la cota scenei în sus; ce e verde în poza din satelit rămâne verde */
  granit?: [x: number, z: number, spre: number, zapada: number];
  /** Peste `granit`: unde poza din satelit e arsă de alb e zăpadă și ghețar curat, iar stânca se închide, ca să se vadă unul de alta: [de la ce cotă a scenei, de la cât alb din poză (0–0,5), de câte ori mai închisă e stânca] */
  neaPoza?: [cota: number, alb: number, stanca: number];
  /** ghețarii și zăpada veșnică din poza din satelit rămân albe pe munții de departe, de la cota asta a scenei în sus */
  gheata?: number;
  /** rădăcini peste potecă: [de la, până la, câte] */
  radacini: [de: number, la: number, cate: number][];
}
export const { reteta } = traseu;
export const MOLIDIS = !!reteta.molidis, SIST = !!reteta.sist;
export const { lungime: LUNGIME, ancore: ANCORE, bucati: BUCATI, lanturi: LANTURI, periculoase: PERICULOASE, hauri: HAURI, stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: PERETI, arbori: ARBORI, codru: CODRU, sus: SUS, fete: FETE, plante: PLANTE, fiare: FIARE, scari: SCARI, busteni: BUSTENI, cioturi: CIOTURI, radacini: RADACINI, iarba: IARBA, surplombe: SURPLOMBE = [], punti: PUNTI = [], curti: CURTI = [], balti: BALTI = [], panouri: PANOURI = [], jaloane: JALOANE = [], turnuri: TURNURI = [], coasta: COASTA = [], faleza: FALEZA = [], jnepeni: JNEPENI = Infinity, vreme: VREME = { toamna: 0, nori: 0 } as NonNullable<Reteta["vreme"]>, lumina: LUMINA = { piatra: 1, straturi: 1, pietris: 1, privireHau: 1, ceata: 0.00017, deJos: 0x74804e } as NonNullable<Reteta["lumina"]> } = reteta;

/** metrul din potecă → secunda din video */
export function secunda(s: number): number {
  let i = 1;
  while (i < ANCORE.length - 1 && s > ANCORE[i]![1]) i++;
  const [a, b] = [ANCORE[i - 1]!, ANCORE[i]!];
  return Math.round(a[0] + ((s - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
}

export function bucata(s: number): Bucata {
  let i = 0;
  while (i < BUCATI.length - 1 && BUCATI[i + 1]!.de <= s) i++;
  const [a, b] = [BUCATI[i]!, BUCATI[i + 1] ?? BUCATI[i]!];
  const k = Math.min(1, Math.max(0, (s - b.de + 5) / 5)); // pe ultimii 5 m trece în următoarea
  const m = (x: number, y: number) => x + (y - x) * k;
  return { de: a.de, lat: m(a.lat, b.lat), pietris: m(a.pietris, b.pietris), bolovani: m(a.bolovani, b.bolovani), stanca: m(a.stanca, b.stanca), mal: m(a.mal, b.mal), verde: m(a.verde ?? 0, b.verde ?? 0) };
}
