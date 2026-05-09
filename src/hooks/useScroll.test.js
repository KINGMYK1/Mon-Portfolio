import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('useScrollDirection static analysis', () => {
  it('should use useRef instead of useState for tracking lastScrollY', () => {
    const filePath = path.join(__dirname, 'useScroll.js');
    const content = fs.readFileSync(filePath, 'utf8');

    // It should import useRef
    expect(content).toMatch(/import.*useRef.*from 'react'/);

    // It should initialize lastScrollY with useRef
    expect(content).toMatch(/const lastScrollY = useRef\(0\);/);

    // It should NOT initialize lastScrollY with useState
    expect(content).not.toMatch(/const \[lastScrollY, setLastScrollY\] = useState\(0\);/);

    // It should use lastScrollY.current
    expect(content).toMatch(/lastScrollY\.current/);
  });
});
