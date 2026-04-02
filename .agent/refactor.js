const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '..', 'src', 'components');

function refactorFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf-8');

  // Replace FloatingIsland usage
  content = content.replace(/import FloatingIsland from '\.\.\/FloatingIsland'\n?/g, '');
  content = content.replace(/import FloatingIsland from '\.\/FloatingIsland'\n?/g, '');
  
  content = content.replace(/<FloatingIsland[^>]*position=\{position\}[^>]*>/g, '<group position={position}>');
  content = content.replace(/<FloatingIsland[^>]*>/g, '<group>');
  content = content.replace(/<\/FloatingIsland>/g, '</group>');

  // Refactor geometries to pure voxel (boxGeometry)
  content = content.replace(/<sphereGeometry args=\{\[(.*?)(?:,.*?)?\]\} \/>/g, (match, radius) => {
    return `<boxGeometry args={[${radius} * 2, ${radius} * 2, ${radius} * 2]} />`;
  });
  content = content.replace(/<cylinderGeometry args=\{\[(.*?),\s*(.*?),\s*(.*?)(?:,.*?)?\]\} \/>/g, (match, rT, rB, h) => {
    const r = `(${rT} + ${rB})`;
    return `<boxGeometry args={[${r}, ${h}, ${r}]} />`;
  });
  content = content.replace(/<torusGeometry args=\{\[(.*?),\s*(.*?)(?:,.*?)?\]\} \/>/g, (match, r, t) => {
    const d = `(${r} * 2)`;
    return `<boxGeometry args={[${d}, ${t} * 2, ${d}]} />`;
  });
  content = content.replace(/<coneGeometry args=\{\[(.*?),\s*(.*?)(?:,.*?)?\]\} \/>/g, (match, r, h) => {
    return `<boxGeometry args={[${r} * 2, ${h}, ${r} * 2]} />`;
  });
  content = content.replace(/<tubeGeometry args=\{\[.*?\]\} \/>/g, '<boxGeometry args={[0.05, 0.05, 0.05]} />');

  // Fix VoxelHibiscus import if it comes from MalaysianLandmarks
  content = content.replace(/import \{([^}]*VoxelHibiscus[^}]*)\} from '\.\.\/MalaysianLandmarks'/g, "import { $1 } from '../TropicalEnvironment'");
  content = content.replace(/import \{([^}]*VoxelHibiscus[^}]*)\} from '\.\/MalaysianLandmarks'/g, "import { $1 } from './TropicalEnvironment'");

  fs.writeFileSync(filePath, content);
}

const zonesDir = path.join(componentsDir, 'zones');
if (fs.existsSync(zonesDir)) {
  fs.readdirSync(zonesDir).filter(f => f.endsWith('.jsx')).forEach(f => refactorFile(path.join(zonesDir, f)));
}

// Also refactor other root components
['MalaysianFood.jsx', 'StylizedCharacter.jsx'].forEach(f => {
  refactorFile(path.join(componentsDir, f));
});

console.log('Refactoring complete.');
