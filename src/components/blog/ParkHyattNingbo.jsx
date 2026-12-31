import PhotoTravelPost from './PhotoTravelPost';
import room from '../../assets/ningbo/room.webp';
import bath from '../../assets/ningbo/bath.webp';
import roof from '../../assets/ningbo/roof.webp';
import lobby from '../../assets/ningbo/lobby.webp';
import corridor from '../../assets/ningbo/corridor.webp';
import hall from '../../assets/ningbo/ningbo-hall.webp';
import breakfast from '../../assets/ningbo/ningbo-breakfast.webp';
import dumplings from '../../assets/ningbo/ningbo-dumplings.webp';
import bridge from '../../assets/ningbo/bridge.webp';
import courtyard from '../../assets/ningbo/ningbo-courtyard.webp';
import canal from '../../assets/ningbo/ningbo-canal.webp';
import redWall from '../../assets/ningbo/ningbo-red-wall.webp';
import redRoof from '../../assets/ningbo/ningbo-red-roof.webp';
import pool from '../../assets/ningbo/pool.webp';
import gym from '../../assets/ningbo/ningbo-gym.webp';
import shore from '../../assets/ningbo/shore.webp';
import xiaoputuo from '../../assets/ningbo/ningbo-xiaoputuo.webp';
import bench from '../../assets/ningbo/ningbo-sunset-bench.webp';
import hanling from '../../assets/ningbo/ningbo-hanling.webp';
import church from '../../assets/ningbo/church.webp';
import garden from '../../assets/ningbo/garden.webp';

const photos = {
  bath, roof, lobby, corridor, hall, breakfast, dumplings, bridge, courtyard,
  canal, redWall, redRoof, pool, gym, shore, xiaoputuo, bench, hanling, church, garden,
};

const sections = [
  { id: 'hotel', blocks: ['hotelText', ['bath', 'roof']] },
  { id: 'night', blocks: ['nightText', ['lobby', 'hall'], 'corridorText', ['corridor']] },
  { id: 'breakfast', blocks: ['breakfastText', ['breakfast', 'dumplings']] },
  { id: 'morning', blocks: ['morningText', ['bridge'], ['courtyard', 'canal']] },
  { id: 'red', blocks: ['redText', ['redWall', 'redRoof'], 'redHistory'] },
  { id: 'fitness', blocks: ['fitnessText', ['pool'], 'gymText', ['gym', 'shore']] },
  {
    id: 'sights',
    blocks: [
      'sightsText', ['xiaoputuo', 'bench'],
      'hanlingText', ['hanling'],
      'cityText', ['church', 'garden'],
    ],
  },
];

export default function ParkHyattNingbo() {
  return (
    <PhotoTravelPost postKey="parkHyattNingbo" slug="park-hyatt-ningbo"
      date="2026-12-31" city="ningbo" hero={room} photos={photos} sections={sections} />
  );
}
