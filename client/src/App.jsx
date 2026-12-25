import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './style.css';

const API = 'http://localhost:4000/api';
const DEFAULT_RADIO_TRACKS = [
  ['Kemal Monteno — Sarajevo, ljubavi moja','sarajevo-ljubavi-moja.mp3'],
  ['Henda — Sarajevska raja','sarajevska-raja.mp3'],
  ['Zabranjeno pušenje — Jugo 45','jugo-45.mp3'],
  ['Zdravko Čolić — Na adresi ti piše Sarajevo','na-adresi-ti-pise-sarajevo.mp3'],
  ['Tifa — Grbavica','grbavica.mp3'],
  ['Dino Merlin — Pala magla','pala-magla.mp3'],
  ['Henda — Sviraj mi, sviraj brate','sviraj-mi-sviraj-brate.mp3'],
  ['Kemal Monteno — Pismo prijatelju','pismo-prijatelju.mp3'],
  ['Macbeth — Mnoge će majke','mnoge-ce-majke.mp3'],
  ['Macbeth — Kajlo stara','kajlo-stara.mp3'],
  ['Edo Maajka — Kidanje veza (Pismo ocu)','kidanje-veza.mp3'],
  ['Tifa — Ponesi zastavu','ponesi-zastavu.mp3'],
  ['Sarajevo će biti, sve drugo će proći','sarajevo-ce-biti.mp3'],
  ['Zabranjeno pušenje — Fildžan viška','fildzan-viska.mp3'],
].map(([name,file])=>({name,url:`/music/${file}`}));
const ARCHIVE = {
  'red-za-vodu': { image:'/archive/water-1993.jpg', caption:'Stanovnici Sarajeva donose vodu tokom opsade, zima 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Siege_Fetching_Water1.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'red-za-pomoc': { image:'/archive/rations-1993.jpg', caption:'Stanovnici Baščaršije čekaju podjelu pomoći UNHCR-a tokom opsade Sarajeva, 1993.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Siege_Queue_for_UNHCR-rations.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'amar-zali-se': { image:'/archive/children-snow-1993.jpg', caption:'Djeca se igraju u snijegu tokom opsade Sarajeva, zima 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Siege_Children_3_(cropped).jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'prijelaz-ulicom': { image:'/archive/running-across-street-1992.jpg', caption:'Stanovnik trči preko ulice izložene snajperskoj vatri, Sarajevo, zima 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Siege_Running_Across_Street.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'lejlina-ulica': { image:'/archive/bullet-window-1992.jpg', caption:'Prolaznici, među njima i djeca, pored prozora oštećenog mecima, Sarajevo, zima 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_siege_bullet_holed_window.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  skloniste: { image:'/archive/winter-sarajevo-1993.jpg', caption:'Zimska ulica u Sarajevu tokom opsade, 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Winter1992-1993.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'preko-raskrsnice': { image:'/archive/sniper-intersection-1993.jpg', caption:'Pješaci prelaze raskrsnicu zaklonjenu kontejnerima od snajpera, Sarajevo, 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Skenderija_Sniper_Intersection.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'tramvajske-sine': { image:'/archive/miljacka-bridge-1992.jpg', caption:'Prelazak preko Miljacke tokom opsade Sarajeva, zima 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Siege_Bridge.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'bascarsija': { image:'/archive/wrecked-buildings-1992.jpg', caption:'Oštećene zgrade u Sarajevu tokom opsade, zima 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Wrecked_Buildings_26.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'kuhinja-zajednice': { image:'/archive/rations-1993.jpg', caption:'Stanovnici Baščaršije čekaju humanitarnu pomoć, zima 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Siege_Queue_for_UNHCR-rations.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'nocno-cekanje': { image:'/archive/winter-sarajevo-1993.jpg', caption:'Zimski prizor iz Sarajeva pod opsadom, 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Winter1992-1993.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'djevojcica': { image:'/archive/children-snow-1993.jpg', caption:'Djeca se igraju na snijegu, a odrasli prolaze iza njih, Sarajevo, zima 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Siege_Children_3_(cropped).jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  'zastitni-ekran': { image:'/archive/sniper-screen-1993.jpg', caption:'Zaštitne mreže za pješake u Sarajevu, mart 1993.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_siege_sniper_screens.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
  ogrjev: { image:'/archive/firewood-1992.jpg', caption:'Stanovnici Sarajeva nose drva za ogrjev, oko 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Siege_firewood_couple_1992.jpg', license:'CC BY-SA 3.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/' },
  'stara-pec': { image:'/archive/firewood-gathering-1993.jpg', caption:'Sakupljanje drva za peći u Sarajevu, zima 1992–93.', author:'Christian Maréchal', page:'https://commons.wikimedia.org/wiki/File:Sarajevo_Siege_Collecting_Firewood_2.jpg', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' },
};
const ROUTE = ['kuhinja', 'pakovanje', 'stepeniste', 'cesma', 'raskrsnica', 'radio', 'autobus', 'skloniste'];
const PACK_ITEMS = [
  ['porodicni-dokumenti','Lične i porodične isprave'],['lijekovi','Lijekovi i zavoji'],['voda','Čutura s vodom'],['topla-odjeca','Topla jakna'],
  ['presvlaka','Čarape i rezervna košulja'],['hrana','Hljeb i suho voće'],['fotografija','Porodična fotografija'],['bilježnica','Babina bilježnica'],
  ['kaseta','Kaseta s babinim glasom'],['cebe','Malo ćebe'],['sapun','Sapun i peškir'],['svjetiljka','Mala baterijska svjetiljka'],
];
const PACKING_NEEDS = {
  'red-za-vodu':['voda','Čutura s vodom'], 'ogrjev':['topla-odjeca','Topla jakna'], 'autobus-hrvatska':['hrana','Hljeb i suho voće'],
  'nocni-kasalj':['lijekovi','Lijekovi i zavoji'],
  'granica-papiri':['porodicni-dokumenti','Lične i porodične isprave'], 'dolazak-berlin':['presvlaka','Čarape i rezervna košulja'],
  'prvi-papiri':['bilježnica','Babina bilježnica'], 'pismo-od-kuce':['fotografija','Porodična fotografija'],
};
const FOUND_ITEM_LABELS = { 'pletena-marama':'Vunena marama koju je Nura dala za Amara', 'emajlirana-solja':'Emajlirana šolja dobijena u skloništu' };
const SCENE_ART = { kuhinja:0, 'mama-o-babi':3, 'lejlina-zgrada':9, pakovanje:2, stepeniste:4, 'prodajno-mjesto':18 };
const ARRIVAL_DAY = { kuhinja:1, 'mama-o-babi':1, 'lejlina-zgrada':1, pakovanje:1, stepeniste:1, 'prijelaz-ulicom':1, 'tramvajske-sine':1, 'red-za-vodu':1, 'red-za-pomoc':1, 'amar-zali-se':1, 'lejlina-ulica':1, ogrjev:1, skloniste:1, 'autobus-hrvatska':2, 'prodajno-mjesto':2, 'nocni-kasalj':3, spisak:3, 'voz-ljubljana':4, 'granica-papiri':5, kasnjenje:5, 'zena-u-sali':5, 'druga-noc':6, minhen:7, 'voz-berlin':7, berlin:7, 'poziv-koji-ne-prolazi':7, 'prvi-dan-skole':8, 'poruka-o-babi':9 };
const TRAVEL_MODE = {
  'prijelaz-ulicom':'PJEŠKE · PREMA MJESTU OKUPLJANJA','red-za-vodu':'PJEŠKE · KRATKO ČEKANJE','zastitni-ekran':'PJEŠKE · ZAKLON I ČEKANJE',
  'tramvajske-sine':'PJEŠKE · MOST PREKO MILJACKE','red-za-pomoc':'PJEŠKE · BAŠČARŠIJA','ogrjev':'PJEŠKE · PREMA SKLONIŠTU',
  'vest-o-prevozu':'AUTOBUS · PREMA HRVATSKOJ','autobus-hrvatska':'AUTOBUS · VIŠE KONTROLA','granica-hrvatska':'AUTOBUS · GRANICA I ZASTOJ',
  salzburg:'VARAŽDIN · ČEKANJE NA DALJI PREVOZ','presjedanje-ljubljana':'VOZ · SLOVENIJA','prema-salzburgu':'VOZ · AUSTRIJA',minhen:'PRESJEDANJE · MINHEN','voz-berlin':'VOZ · PREMA BERLINU',
  'dolazak-berlin':'PJEŠKE · PRIHVATNI CENTAR U BERLINU'
};

async function request(path, { token, ...options } = {}) {
  const response = await fetch(API + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw Error(error.error || 'Zahtjev nije uspio.');
  }
  return response.status === 204 ? null : response.json();
}

function RouteMap({ scene }) {
  const stops = ['Sarajevo','Zagreb','Varaždin','Ljubljana','Salzburg','Minhen','Berlin'];
  const stage = {
    kuhinja:0, 'mama-o-babi':0, 'lejlina-zgrada':0, pakovanje:0, stepeniste:0, 'prijelaz-ulicom':0, 'tramvajske-sine':0,
    'red-za-vodu':0, 'red-za-pomoc':0, 'amar-zali-se':0, 'lejlina-ulica':0, ogrjev:0, skloniste:0,
    'autobus-hrvatska':1, 'prodajno-mjesto':1, 'nocni-kasalj':2, spisak:2,
    'voz-ljubljana':3, 'granica-papiri':3, kasnjenje:4, 'zena-u-sali':4, 'druga-noc':4,
    minhen:5, 'voz-berlin':5,
    berlin:6, 'poziv-koji-ne-prolazi':6, 'prvi-dan-skole':6, 'poruka-o-babi':6,
    'kraj-zajedno':6, 'kraj-razdvojeni':6, 'kraj-bolest':6,
  };
  const active = stage[scene?.slug] ?? 0;
  const points = [[30,92],[94,68],[155,98],[220,54],[286,83],[352,42],[418,23]];
  return <svg className="route-map" viewBox="0 0 460 130" role="img" aria-label={`Ruta kroz Sarajevo, Zagreb, Varaždin, Ljubljanu, Salzburg i Minhen do Berlina. Trenutno: ${stops[active]}`}>
    <path d="M30 92 C53 118 70 50 94 68 S133 122 155 98 S196 34 220 54 S264 111 286 83 S327 22 352 42 S394 60 418 23" className="route-path" />
    {points.map(([x, y], index) => <g key={stops[index]}><circle cx={x} cy={y} r={index <= active ? 6 : 4} className={index === active ? 'route-point current' : index < active ? 'route-point passed' : 'route-point'} /><text x={x} y={y+(index%2? -12: 20)} textAnchor="middle" className={index===active?'active-stop':''}>{stops[index].toUpperCase()}</text></g>)}
  </svg>;
}

function App() {
  const [token, setToken] = useState(localStorage.getItem('idd-token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tab, setTab] = useState('igra');
  const [stories, setStories] = useState([]);
  const [testimonies, setTestimonies] = useState([]);
  const [story, setStory] = useState(null);
  const [scene, setScene] = useState(null);
  const [packing, setPacking] = useState([]);
  const [state, setState] = useState({ bag: [], helped: false, health:72, energy:78, hope:64, bond:82, compassion:0, familyTogether:true });
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [radioTracks, setRadioTracks] = useState(DEFAULT_RADIO_TRACKS);
  const [radioIndex, setRadioIndex] = useState(0);
  const [radioOn, setRadioOn] = useState(false);
  const [dialogueOpen, setDialogueOpen] = useState(false);
  const audioRef = useRef(null);
  const sceneFrameRef = useRef(null);

  useEffect(() => {
    request('/stories').then(setStories).catch(error => setNotice(error.message));
    request('/testimonies').then(setTestimonies).catch(() => {});
  }, []);
  useEffect(() => {
    const player = audioRef.current;
    if (!player) return;
    if (radioOn) player.play().catch(() => setRadioOn(false)); else player.pause();
  }, [radioOn, radioIndex, radioTracks]);

  useLayoutEffect(() => {
    const frame = sceneFrameRef.current;
    if (!frame || tab !== 'igra' || !scene) return;
    const context = frame.querySelector('.scene-context');
    const choices = frame.querySelector('.choice-list');
    const credit = frame.querySelector('.photo-credit');
    const image = frame.querySelector('.scene-visual img');
    if (!context || !choices) return;
    let frameId = 0;
    const fitScene = () => {
      const visual = frame.querySelector('.scene-visual');
      const media = frame.querySelector('.scene-media');
      const copy = frame.querySelector('.scene-copy');
      if (!visual || !media || !copy) return;
      const copyStyle = getComputedStyle(copy);
      const verticalPadding = parseFloat(copyStyle.paddingTop) + parseFloat(copyStyle.paddingBottom);
      const requiredCopy = context.scrollHeight + choices.scrollHeight + verticalPadding + 8;
      const heightForText = frame.clientHeight - requiredCopy - (credit?.offsetHeight || 0) - 4;
      const widthLimit = frame.clientWidth / (16 / 7.5);
      const viewportLimit = window.innerHeight * (window.innerHeight < 850 ? 0.245 : 0.31);
      const visualHeight = Math.max(100, Math.min(widthLimit, viewportLimit, heightForText));
      const visualWidth = Math.min(frame.clientWidth, visualHeight * (16 / 7.5));
      visual.style.width = `${visualWidth}px`;
      visual.style.height = `${visualHeight}px`;
      media.style.width = `${visualWidth}px`;
    };
    const scheduleFit = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(fitScene);
    };
    scheduleFit();
    const observer = new ResizeObserver(scheduleFit);
    observer.observe(frame);
    image?.addEventListener('load', scheduleFit);
    window.addEventListener('resize', scheduleFit);
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      image?.removeEventListener('load', scheduleFit);
      window.removeEventListener('resize', scheduleFit);
    };
  }, [scene?.id, scene?.body, scene?.choices?.length, tab, packing.length, state.bag.length]);

  async function login(event) {
    event.preventDefault(); setBusy(true);
    try {
      const data = await request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      localStorage.setItem('idd-token', data.token); setToken(data.token); setNotice('Prijavljeni ste.');
    } catch (error) { setNotice(error.message); } finally { setBusy(false); }
  }

  function start(selectedStory) {
    setStory(selectedStory); setScene(selectedStory.scenes?.find(item => item.slug === 'kuhinja') || selectedStory.scenes?.[0] || null);
    setPacking([]); setState({ bag: [], foundItems:[], helped: false, health:82, energy:82, hope:68, bond:84, compassion:0, familyTogether:true, days:1, foodDays:7, medicineDays:0, money:60, ration:'normal', peopleHelped:[], choiceLog:[] }); setDialogueOpen(false); setTab('igra');
  }

  function finishPacking() {
    if (packing.length !== 5) return;
    const next = story.scenes.find(item => item.slug === 'stepeniste');
    setState(current => ({ ...current, bag: [...packing], foodDays: 7 + (packing.includes('hrana') ? 1 : 0), medicineDays: packing.includes('lijekovi') ? 3 : 0 }));
    setScene(next || scene);
  }

  async function choose(choice) {
    const nextScene = story.scenes.find(item => item.id === choice.nextSceneId);
    const effects = choice.effects || {};
    const need = PACKING_NEEDS[scene?.slug];
    const missingNeed = Boolean(need && !state.bag.includes(need[0]) && !state.needChecks?.[scene.slug]);
    const extraWait = missingNeed && scene?.slug === 'granica-hrvatska' ? 1 : 0;
    const nextState = { ...state, bag: effects.bag ? [...new Set([...(state.bag || []), ...effects.bag])] : state.bag };
    nextState.sceneDialogue = effects.dialogue ? { speaker:effects.speaker || 'Glas', text:effects.dialogue } : null;
    nextState.foundItems = effects.findItem ? [...new Set([...(state.foundItems || []), effects.findItem])] : (state.foundItems || []);
    nextState.choiceLog = [...(state.choiceLog || []), { scene:scene.title, label:choice.label }];
    if (effects.lejlaChoice) nextState.lejlaChoice = effects.lejlaChoice;
    if (effects.nuraAction) nextState.nuraAction = effects.nuraAction;
    if (effects.womanAction) nextState.womanAction = effects.womanAction;
    if (effects.separated) { nextState.separated = true; nextState.familyTogether = false; }
    if (effects.helped) {
      const helpedName = scene.slug === 'stepeniste' ? 'Nura' : scene.slug === 'zena-u-sali' ? 'žena iz prihvatne sale' : null;
      if (helpedName) nextState.peopleHelped = [...new Set([...(state.peopleHelped || []), helpedName])];
    }
    for (const stat of ['health','energy','hope','bond']) nextState[stat] = Math.max(0,Math.min(100,(state[stat] ?? 50) + Number(effects[stat] || 0)));
    nextState.compassion = Math.max(0,Math.min(100,(state.compassion || 0) + Number(effects.compassion || 0)));
    nextState.money = Math.max(0, (state.money ?? 60) + Number(effects.money || 0));
    nextState.medicineDays = Math.max(0, (state.medicineDays || 0) + Number(effects.medicine || 0));
    nextState.foodDays = Math.max(0, (state.foodDays ?? 7) + Number(effects.food || 0));
    if (effects.meal) nextState.energy = Math.min(100, nextState.energy + Number(effects.meal) * 4);
    if (effects.rest) nextState.energy = Math.min(100, nextState.energy + 16);
    if (scene?.slug === 'skloniste' && effects.warmRest) {
      const hasWarmLayer = state.bag.includes('cebe') || state.bag.includes('topla-odjeca');
      nextState.warmRest = hasWarmLayer;
      nextState.energy = Math.min(100, nextState.energy + (hasWarmLayer ? 5 : -7));
      if (hasWarmLayer) nextState.health = Math.min(100, nextState.health + 3);
      else nextState.health = Math.max(0, nextState.health - 7);
    }
    if (effects.crossingRisk && state.energy <= 45) {
      nextState.crossingInjury = true;
      nextState.health = Math.max(0, nextState.health - 9);
      nextState.energy = Math.max(0, nextState.energy - 5);
    }
    if (effects.ration) nextState.ration = effects.ration;
    if (effects.helped) nextState.helped = true;
    nextState.delayDays = (state.delayDays||0)+Number(effects.days||0)+extraWait;
    const targetDay = nextScene ? ((ARRIVAL_DAY[nextScene.slug] || state.days || 1)+nextState.delayDays) : (state.days || 1);
    nextState.days = Math.max((state.days || 1) + Number(effects.days || 0), targetDay);
    const elapsedDays = Math.max(0,nextState.days-(state.days||1));
    if (elapsedDays) {
      const foodDays = nextState.foodDays;
      const medicineDays = state.medicineDays || 0;
      const rationRate = state.ration === 'light' ? 0.7 : state.ration === 'generous' ? 1.3 : 1;
      const fedDays = Math.min(foodDays,elapsedDays*rationRate);
      const medicatedDays = Math.min(medicineDays,elapsedDays);
      nextState.foodDays = Math.max(0,foodDays-fedDays);
      nextState.medicineDays = Math.max(0,medicineDays-medicatedDays);
      nextState.energy = Math.max(0,Math.min(100,nextState.energy - fedDays*2 - (elapsedDays-fedDays)*10 + (state.ration==='light' ? -elapsedDays*3 : state.ration==='generous' ? elapsedDays*2 : 0)));
      nextState.health = Math.max(0,nextState.health - fedDays - medicatedDays - (elapsedDays-medicatedDays)*4);
      nextState.hope = Math.max(0,nextState.hope - (elapsedDays-fedDays));
    }
    if (missingNeed) {
      nextState.needChecks = {...(state.needChecks||{}),[scene.slug]:true};
      if(scene.slug==='red-za-vodu') { nextState.health=Math.max(0,nextState.health-3); nextState.energy=Math.max(0,nextState.energy-4); }
      if(scene.slug==='ogrjev') nextState.health=Math.max(0,nextState.health-4);
      if(scene.slug==='autobus-hrvatska') nextState.energy=Math.max(0,nextState.energy-5);
      if(scene.slug==='granica-hrvatska') nextState.hope=Math.max(0,nextState.hope-5);
    }
    setState(nextState); setScene(nextScene || scene); setDialogueOpen(Boolean(effects.dialogue));
    if(effects.missedBus) setNotice('Autobus je otišao. Čekaš sutrašnji polazak; prošao je još jedan dan, a zalihe su se smanjile.');
    else if (effects.food < 0) setNotice('Podijelio si hranu. U rancu je ostalo manje za naredne dane.');
    else if (effects.money < 0) setNotice(`Potrošio si ${Math.abs(effects.money)} njemačkih maraka. Ostalo je ${nextState.money} DM.`);
    else if(extraWait) setNotice('Bez porodičnih dokumenata kontrola traje duže. Izgubili ste još jedan dan na granici.');
    else if(missingNeed && scene.slug==='red-za-vodu') setNotice('Nisi ponio bocu. Red je spor, a do sljedeće vode ste žedni i umorniji.');
    else if(missingNeed && scene.slug==='autobus-hrvatska') setNotice('Bez hrane put do Zagreba teže pada. Energija ti opada.');
    if (token) {
      try {
        const saveId = localStorage.getItem('idd-save');
        const saved = await request(saveId ? `/playthroughs/${saveId}` : '/playthroughs', {
          token, method: saveId ? 'PUT' : 'POST',
          body: JSON.stringify(saveId ? { currentSceneId: nextScene?.id, state: nextState } : { storyId: story.id, currentSceneId: nextScene?.id, state: nextState }),
        });
        if (!saveId) localStorage.setItem('idd-save', saved.id);
      } catch (error) { setNotice(error.message); }
    }
  }

  const tile = Math.max(0, Math.min(35, SCENE_ART[scene?.slug] ?? ((scene?.orderIndex || 1) - 1)));
  const sceneBody = scene?.slug === 'poziv-koji-ne-prolazi'
    ? state.lejlaChoice === 'haveNumber'
      ? 'Na papiriću iz Sarajeva je Lejlin broj. Mama pita koga želiš nazvati. Palac ti se znoji dok ukucavaš cifre.'
      : state.lejlaChoice === 'gaveNumber'
        ? 'Nisi zapisao Lejlin broj. Ostavio si njoj broj rođaka, pa možeš pitati je li se javila. Ne znaš hoće li poruka uopšte stići.'
        : 'Nisi razmijenio broj s Lejlom. Možeš pitati rođaka je li je vidio ili spremiti cedulju i otići s mamom.'
    : scene?.body;
  function addTracks(event) {
    const tracks = [...event.target.files].map(file => ({ name:file.name, url:URL.createObjectURL(file) }));
    setRadioTracks(current => [...current, ...tracks]);
    if (!radioTracks.length && tracks.length) { setRadioIndex(0); setRadioOn(true); }
    event.target.value = '';
  }
  return <>
    <header><a className="brand" href="#top">IZMEĐU DVA DOMA</a><span>SARAJEVO · PROLJEĆE 1992.</span><div className="radio"><b>◖ RADIO · {radioTracks.length ? radioTracks[radioIndex]?.name : 'DODAJ SVOJU MUZIKU'}</b><label className="radio-add">＋<input type="file" accept="audio/*" multiple onChange={addTracks} aria-label="Dodaj još pjesama" /></label>{radioTracks.length > 0 && <><button onClick={()=>setRadioIndex(i=>(i-1+radioTracks.length)%radioTracks.length)} aria-label="Prethodna pjesma">‹</button><button onClick={()=>setRadioOn(on=>!on)} aria-label={radioOn?'Pauziraj radio':'Pusti radio'}>{radioOn?'Ⅱ':'▶'}</button><button onClick={()=>setRadioIndex(i=>(i+1)%radioTracks.length)} aria-label="Sljedeća pjesma">›</button><audio ref={audioRef} key={radioTracks[radioIndex]?.url} src={radioTracks[radioIndex]?.url} onEnded={()=>setRadioIndex(i=>(i+1)%radioTracks.length)} /></>}</div></header>
    <main id="top">
      <p className="eyebrow">PRIČA O ODLAZKU · SARAJEVO, 1992.</p>
      <h1>Jedan rat. Jedan put. <i>Hiljadu odluka.</i></h1>
      <p className="intro">Prati sedamnaestogodišnjaka, njegovu majku i osmogodišnjeg brata Amara na putu iz opkoljenog Sarajeva. Šta ćeš ponijeti, kome ćeš pomoći i kad ćeš krenuti?</p>
      <details className="music-story">
        <summary>Priča iza muzike · „Sjetni princ“</summary>
        <div className="music-story-copy">
          <p>Samir Fejzić je 2014. napisao klavirsku kompoziciju nadahnutu Bobovcem, starim kraljevskim gradom Bosne. U njenoj pozadini je i sudbina princa Sigismunda, sina kraljice Katarine: nakon osvajanja Bosne 1463. njega i sestru Katarinu zarobili su Osmanlije, a majka je godinama pokušavala saznati šta je s njima. Izvori ne bilježe sve pojedinosti njihove sudbine jednako.</p>
          <p><b>Veza s našom pričom:</b> u kompoziciji se tuga pretvara u valcer i u posljednji pogled prema Bobovcu. Naš sedamnaestogodišnjak također odlazi ne znajući hoće li opet vidjeti dom ni šta će biti s babom. Njegov put je izmišljen, ali osjećaj da se od doma rastaješ bez sigurnog oproštaja povezuje ove dvije priče.</p>
          <p className="music-credit">Kompozitor: Samir Fejzić · klavir: Bartolomej Stanković · izvedba je objavljena na albumu <i>Balkan Madness: BH Edition</i>.</p>
          <p className="music-sources">Izvori: <a href="https://magazinplus.eu/biljeske-jednog-pijaniste-razgovor-s-bartolomejem-stankovicem-o-umjetnosti-iza-margina-politickom-nemaru-i-instrumentima-koji-pamte-tita/" target="_blank" rel="noreferrer">razgovor s Bartolomejem Stankovićem</a> · <a href="https://bartolomejstankovic.com/wp-content/uploads/2018/04/Knjizica-nova.pdf" target="_blank" rel="noreferrer">knjižica albuma</a> · <a href="https://muzejbosanskogkraljevstva.ba/en/katarina-bosnian-queen/" target="_blank" rel="noreferrer">Muzej Bosanskog kraljevstva: kraljica Katarina</a> · <a href="https://bl.lzmk.hr/clanak/kotromanici" target="_blank" rel="noreferrer">Hrvatski biografski leksikon: Kotromanići</a></p>
        </div>
      </details>
      {notice && <p className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Zatvori">×</button></p>}
      <nav>{[['igra', 'Putovanje'], ['price', 'Svjedočenja'], ['admin', 'Uredništvo']].map(([id, label]) => <button className={tab === id ? 'active' : ''} key={id} onClick={() => setTab(id)}>{label}</button>)}</nav>
      {tab === 'igra' && <div className="mobile-strip"><span>PORODICA <b>{state.familyTogether ? 'ZAJEDNO' : 'RAZDVOJENI'}</b></span><span>SNAGA <b>{state.energy}%</b></span><span>RANAC <b>{state.bag.length}/5</b></span></div>}

      {tab === 'igra' && <section className="game-layout">
        <div className="game-main">
          {scene && story ? <>
            <div className="scene-frame" ref={sceneFrameRef}>
              <div className="scene-media">
                <div className="scene-visual">
                  {ARCHIVE[scene.slug] ? <img className="archive-image" src={ARCHIVE[scene.slug].image} alt={ARCHIVE[scene.slug].caption} /> : <img className="scene-image" src={scene.slug==='kraj-bolest'?'/scenes/crops/ending-illness.png':`/scenes/crops/scene-${tile}-hd.png`} alt={`Ilustracija: ${scene.title}`} />}
                  <span className="location-stamp">⌖ SARAJEVO · 1992.</span>
                  <span className="art-credit">{ARCHIVE[scene.slug] ? 'ARHIVSKA FOTOGRAFIJA' : 'UMJETNIČKA ILUSTRACIJA'}</span>
                </div>
                {ARCHIVE[scene.slug] && <div className="photo-credit">{ARCHIVE[scene.slug].caption} Foto: {ARCHIVE[scene.slug].author}. <a href={ARCHIVE[scene.slug].page} target="_blank" rel="noreferrer">Izvor</a> · <a href={ARCHIVE[scene.slug].licenseUrl} target="_blank" rel="noreferrer">{ARCHIVE[scene.slug].license}</a></div>}
              </div>
              <article className="scene-copy">
                <div className="scene-context">
                  <div className="chapter">{story.title} · SCENA {scene.orderIndex}</div>
                  {TRAVEL_MODE[scene.slug] && <div className="travel-mode">{TRAVEL_MODE[scene.slug]}</div>}
                  <h2>{scene.title}</h2>
                  <p>{sceneBody}</p>
                  {scene.slug === 'amar-zali-se' && <div className="dialogue-card"><b>AMAR</b><p>„Ja sam gladan. I umoran. Hoću kući. Ti si rekao da ćemo samo do autobusa.“</p></div>}
                  {scene.slug === 'tramvajske-sine' && state.crossingInjury && <p className="story-memory">Dok ste pretrčavali ulicu, posrnuo si uz ivičnjak. Koljeno peče, a svaki korak do stanice te sad više košta.</p>}
                  {scene.slug === 'autobus-hrvatska' && state.warmRest === false && <p className="story-memory">Nisi imao čime da se pokriješ. Probudio si se ukočen i s drhtavicom; noć ti nije vratila snagu koliko si se nadao.</p>}
                  {scene.slug === 'autobus-hrvatska' && state.warmRest === true && <p className="story-memory">Ćebe ti je sačuvalo malo topline. Nisi se naspavao, ali barem se nisi probudio drhteći.</p>}
                  {scene.slug === 'poruka-o-babi' && state.health <= 25 && state.energy <= 20 && (state.foodDays || 0) <= 0 && (state.medicineDays || 0) <= 0 && <p className="story-memory">Jedva stojiš. Nema hrane ni lijeka, a tijelo se nije oporavilo. Mama te pita možeš li još izdržati.</p>}
                  {state.separated && scene.slug === 'voz-berlin' && <div className="dialogue-card"><b>MAMA</b><p>„Mislila sam da je iza nas. Rekao si da je iza nas.“ Ne znam šta da joj odgovorim. I ja sam to mislio.</p></div>}
                  {state.separated && scene.slug === 'berlin' && <p className="story-memory">Za prijavnim stolom izgovaramo Amarovo ime polako, pa ga ponavljamo. Mama drži njegovu kapu u krilu. Niko ga još nije vidio.</p>}
                  {scene.slug === 'spisak' && state.nuraAction && <p className="story-memory">{state.nuraAction === 'left' ? 'Na spisku ne nalaziš Nurino ime. Ne znaš je li uspjela krenuti, i stalno sebi govoriš da je možda samo na drugom papiru.' : 'Volonter na poleđini spiska dopisuje da su Nura i njena kćerka viđene u drugom prihvatnom centru. Nema adrese ni datuma. Ipak, prvi put znaš da su nastavile.'}</p>}
                  {scene.slug === 'voz-berlin' && state.lejlaChoice && <p className="story-memory">{state.lejlaChoice === 'haveNumber' ? 'Papirić s Lejlinim brojem je još u džepu. Toliko puta si ga presavio da su se cifre skoro izlizale.' : state.lejlaChoice === 'gaveNumber' ? 'Ostavio si joj broj rođaka. Nadaš se da ga je zapisala prije nego što je autobus krenuo.' : 'Nisi joj ostavio ni broj ni poruku. Pamtiš samo kako ti je mahnula s balkona.'}</p>}
                  {scene.slug === 'druga-noc' && state.womanAction && <p className="story-memory">{state.womanAction === 'left' ? 'Nisi prišao ženi. Kad se kasnije okreneš, još sjedi kraj prozora s ceduljom u ruci.' : 'Volonter zapiše ime njene kćerke i obeća da će provjeriti spisak. Žena ti zahvali, ali odgovor još nema. Ne znaš hoće li se pronaći.'}</p>}
                  {scene.slug === 'pakovanje' && <fieldset className="packing-checklist"><legend>Odaberi tačno pet stvari ({packing.length}/5)</legend>{PACK_ITEMS.map(([id,label])=><label key={id} className={packing.includes(id)?'packed':''}><input type="checkbox" checked={packing.includes(id)} disabled={!packing.includes(id)&&packing.length===5} onChange={()=>setPacking(current=>current.includes(id)?current.filter(item=>item!==id):[...current,id])}/><span>{label}</span></label>)}</fieldset>}
                  {PACKING_NEEDS[scene.slug] && <p className={`packing-need ${state.bag.includes(PACKING_NEEDS[scene.slug][0])?'have':'missing'}`}><b>{state.bag.includes(PACKING_NEEDS[scene.slug][0])?'U rancu imaš':'Treba ti, a nemaš'}: {PACKING_NEEDS[scene.slug][1]}.</b> {state.bag.includes(PACKING_NEEDS[scene.slug][0])?'Dobro je što si je ponio.':'Osjetiš da bi ti sada dobro došla.'}</p>}
                  {scene.isEnding && <section className="journey-recap"><div className="chapter">ŠTA NOSIŠ SA SOBOM</div><p>Putovao si {state.days || 1} dana. Ostalo je {Number(state.foodDays ?? 7).toFixed(1)} dana hrane i {state.money ?? 60} DM.</p><p>{state.peopleHelped?.length ? `Pomogao si: ${state.peopleHelped.join(', ')}.` : 'Nisi mogao pomoći svima koje si sreo.'}</p>{state.bag?.length > 0 && <p>Iz Sarajeva si ponio: {state.bag.map(item=>PACK_ITEMS.find(([id])=>id===item)?.[1]||item).join(', ')}.</p>}{state.foundItems?.length > 0 && <p>Usput si dobio: {state.foundItems.map(item=>FOUND_ITEM_LABELS[item]||item).join(', ')}.</p>}{state.lejlaChoice && <p>Lejli si: {state.lejlaChoice === 'haveNumber' ? 'uzeo njen broj i obećao joj pisati.' : state.lejlaChoice === 'gaveNumber' ? 'ostavio broj rođaka.' : 'samo mahnuo.'}</p>}</section>}
                </div>
                <div className={`choice-list ${scene.slug === 'prodajno-mjesto' ? 'shop-popup' : ''}`}>
                  {scene.slug === 'prodajno-mjesto' && <div className="shop-heading"><div className="chapter">NEPLANIRANI ZASTOJ · STANICA</div><h2>Da kupim nešto za jelo?</h2><p>Na stolu su hljeb i konzerve. Mama ti daje novac da ti odlučiš.</p><b>U novčaniku: {state.money ?? 60} DM · Hrane: {Number(state.foodDays ?? 7).toFixed(1)} dana</b></div>}
                  {scene.slug === 'pakovanje' ? <button className="storypick choice-row pack-continue" disabled={packing.length!==5} onClick={finishPacking}><span className="choice-dot">◉</span>{packing.length===5?'Zavezati ranac i krenuti':'Odaberi još '+(5-packing.length)+' stvari'}<span className="choice-arrow">→</span></button> : scene.isEnding ? <><button className="secondary" onClick={() => { setScene(null); setStory(null); }}>Ponovo krenuti</button></> :
                    scene.choices?.filter(choice => {
                      const effects = choice.effects || {};
                      if (effects.requires && effects.requires !== state.lejlaChoice) return false;
                      if (effects.requiresMedicine && (!state.bag?.includes('lijekovi') || (state.medicineDays || 0) <= 0)) return false;
                      if (effects.deathRisk) return state.health <= 25 && state.energy <= 20 && (state.foodDays || 0) <= 0 && (state.medicineDays || 0) <= 0;
                      if (effects.ending === 'separated') return Boolean(state.separated);
                      if (effects.ending === 'together') return !state.separated;
                      return true;
                    }).map(choice => <button className="storypick choice-row" key={choice.id} onClick={() => choose(choice)}><span className="choice-dot">◉</span>{choice.label}{choice.effects?.money < 0 && <small className="choice-price">{Math.abs(choice.effects.money)} DM</small>}<span className="choice-arrow">→</span></button>)}
                </div>
              </article>
            </div>
          </> : <div className="story-list">
            {stories.length ? stories.map(item => <button className="storypick story-card" key={item.id} onClick={() => start(item)}><span className="chapter">SARAJEVO · PRIČA</span><b>{item.title}</b><span>{item.summary}</span><span className="begin">Započni put →</span></button>) : <article><h2>Još nema objavljenih priča</h2><p>Pokreni seed komandu da dodaš demo sadržaj.</p></article>}
          </div>}
        </div>

        <aside className="game-aside">
          <section className="side-card map-card"><h3>Tvoja ruta</h3><RouteMap scene={scene} /><div className="map-caption">SARAJEVO → ZAGREB → VARAŽDIN → LJUBLJANA → SALZBURG → MINHEN → BERLIN · MOGUĆA RUTA</div></section>
          <section className="side-card status-card"><h3>Status</h3><div className="travel-days"><span>Na putu</span><b>{state.days || 1}. dan</b><small>Hrana: {Number(state.foodDays ?? 7).toFixed(1)} dana · Lijekovi: {state.medicineDays||0} doza · Novac: {state.money ?? 60} DM</small></div>{[['Zdravlje','health'],['Energija','energy'],['Nada','hope'],['Porodična bliskost','bond'],['Pomoć drugima','compassion']].map(([label,key])=><div className="meter-row" key={key}><span>{label}</span><div className="meter"><i style={{width:`${key==='compassion'?Math.max(12,state[key]):state[key]}%`}} /></div><b>{key==='compassion'?(state[key]||0)+' bod':state[key]+'%'}</b></div>)}<small>Odaberi manji obrok da hrana traje duže, ili jedi više i sačuvaj snagu.</small></section>
          <section className="side-card inventory-card"><h3>Ranac · {state.bag.length}/5</h3>{state.bag.length ? state.bag.map(item => <div className="inventory-item" key={item}>▣ <span>{PACK_ITEMS.find(([id])=>id===item)?.[1] || item}</span></div>) : <div className="inventory-item muted">▢ <span>Odaberi pet stvari prije polaska</span></div>}{state.foundItems?.map(item=><div className="inventory-item found-item" key={item}>✦ <span>{FOUND_ITEM_LABELS[item]||item}</span></div>)}</section>
          <section className="side-card login-card"><h3>{token ? 'Putnik prijavljen' : 'Sačuvaj put'}</h3>{token ? <><p>Napredak se čuva uz tvoju prijavu.</p><button className="secondary" onClick={() => { localStorage.removeItem('idd-token'); setToken(''); }}>Odjava</button></> : <form onSubmit={login}><input type="email" required placeholder="Email" value={email} onChange={event => setEmail(event.target.value)} /><input type="password" minLength="8" required placeholder="Lozinka" value={password} onChange={event => setPassword(event.target.value)} /><button disabled={busy}>{busy ? 'Prijava…' : 'Prijavi se'}</button></form>}<small>Likovi i događaji su fikcionalni. Ilustracije su umjetničke rekonstrukcije.</small></section>
        </aside>
      </section>}

      {tab === 'price' && <section className="story-list"><h2>Svjedočenja</h2>{testimonies.length ? testimonies.map(item => <article key={item.id}><div className="chapter">PROVJEREN IZVOR · {item.sourceName}</div><h3>{item.title}</h3><p>{item.text}</p>{item.sourceUrl && <a href={item.sourceUrl} target="_blank" rel="noreferrer">Otvori izvor ↗</a>}</article>) : <article><h3>Glasovi koji zaslužuju da se čuju</h3><p>Ovdje se prikazuju samo provjerena svjedočenja s odobrenim statusom saglasnosti. Trenutno nema unesenih zapisa; nijedan fikcionalni tekst se ne predstavlja kao stvarna izjava.</p></article>}</section>}
      {tab === 'admin' && <section className="story-list"><h2>Uredništvo</h2>{!token ? <article>Za upravljanje sadržajem prijavi se preko forme u bočnom panelu. API podržava CRUD za priče i svjedočenja.</article> : <>{stories.map(item => <article key={item.id}><h3>{item.title}</h3><p>{item.summary}</p><button className="secondary" onClick={async () => { try { await request(`/stories/${item.id}`, { token, method: 'DELETE' }); setStories(stories.filter(entry => entry.id !== item.id)); } catch (error) { setNotice(error.message); } }}>Obriši priču</button></article>)}</>}</section>}
    </main>
    {dialogueOpen && state.sceneDialogue && <div className="dialogue-overlay" role="dialog" aria-modal="true" aria-label={`Razgovor s likom: ${state.sceneDialogue.speaker}`}><section className="dialogue-modal"><div className="chapter">PRIJE NEGO ŠTO KRENETE DALJE</div><h2>{state.sceneDialogue.speaker}</h2><p>„{state.sceneDialogue.text}“</p><button className="storypick" onClick={()=>setDialogueOpen(false)}>Nastaviti put <span className="choice-arrow">→</span></button></section></div>}
    <footer>IZMEĐU DVA DOMA · NARATIVNA IGRA · LIKOVI I DOGAĐAJI SU FIKCIONALNI</footer>
  </>;
}

export default App;
