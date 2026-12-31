import PhotoTravelPost from './PhotoTravelPost';
import hero from '../../assets/nanjing/hotel.webp';
import twinBeds from '../../assets/nanjing/nanjing-twin-beds.webp';
import desk from '../../assets/nanjing/nanjing-guest-desk.webp';
import bathroom from '../../assets/nanjing/nanjing-guest-bathroom.webp';
import welcome from '../../assets/nanjing/welcome.webp';
import elephant from '../../assets/nanjing/nanjing-towel-elephant.webp';
import tree from '../../assets/nanjing/nanjing-christmas-tree.webp';
import skyline from '../../assets/nanjing/skyline.webp';
import dawn from '../../assets/nanjing/nanjing-dawn.webp';
import daylight from '../../assets/nanjing/nanjing-daylight.webp';
import pool from '../../assets/nanjing/nanjing-pool.webp';
import gym from '../../assets/nanjing/nanjing-gym.webp';
import plate from '../../assets/nanjing/nanjing-breakfast-plate.webp';
import croissant from '../../assets/nanjing/nanjing-croissant.webp';
import lobby from '../../assets/nanjing/nanjing-lobby.webp';
import lounge from '../../assets/nanjing/lounge.webp';
import kids from '../../assets/nanjing/nanjing-ritz-kids.webp';
import museum from '../../assets/nanjing/nanjing-museum.webp';
import tiger from '../../assets/nanjing/nanjing-tiger.webp';
import lotus from '../../assets/nanjing/nanjing-lotus.webp';
import qinhuai from '../../assets/nanjing/nanjing-qinhuai.webp';
import greatHall from '../../assets/nanjing/nanjing-great-hall.webp';
import palace from '../../assets/nanjing/nanjing-presidential-palace.webp';
import lake from '../../assets/nanjing/nanjing-lake.webp';
import pagoda from '../../assets/nanjing/nanjing-linggu-pagoda.webp';
import hall from '../../assets/nanjing/nanjing-beamless-hall.webp';
import vault from '../../assets/nanjing/nanjing-vault.webp';
import gate from '../../assets/nanjing/nanjing-linggu-gate.webp';
import avenue from '../../assets/nanjing/nanjing-plane-trees.webp';

const photos = {
  twinBeds, desk, bathroom, welcome, elephant, tree, skyline, dawn, daylight,
  pool, gym, plate, croissant, lobby, lounge, kids,
  museum, tiger, lotus, qinhuai, greatHall, palace, lake, pagoda, hall, vault, gate, avenue,
};

// A paragraph can introduce a single frame or a pair of photographs.
const sections = [
  { id: 'hotel', blocks: ['hotelText', ['twinBeds'], ['desk', 'bathroom'], 'welcomeText', ['welcome', 'elephant']] },
  { id: 'christmas', blocks: ['christmasText', ['tree']] },
  { id: 'views', blocks: ['viewsText', ['skyline', 'dawn'], 'daylightText', ['daylight']] },
  { id: 'fitness', blocks: ['fitnessText', ['pool', 'gym']] },
  { id: 'morning', blocks: ['morningText', ['plate', 'croissant']] },
  { id: 'lobby', blocks: ['lobbyText', ['lobby', 'lounge'], 'kidsText', ['kids']] },
  { id: 'museum', blocks: ['museumText', ['museum'], 'exhibitsText', ['tiger', 'lotus']] },
  { id: 'river', blocks: ['riverText', ['qinhuai']] },
  { id: 'changjiang', blocks: ['changjiangText', ['greatHall', 'palace']] },
  { id: 'lake', blocks: ['lakeText', ['lake']] },
  { id: 'linggu', blocks: ['lingguText', ['pagoda', 'gate'], 'hallText', ['hall', 'vault'], 'avenueText', ['avenue']] },
];

export default function RitzCarltonNanjing() {
  return (
    <PhotoTravelPost postKey="ritzCarltonNanjing" slug="ritz-carlton-nanjing"
      date="2026-12-24" city="nanjing" hero={hero} photos={photos} sections={sections} />
  );
}
