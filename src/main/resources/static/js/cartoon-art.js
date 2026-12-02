/* =====================================================
   CARTOON-ART.JS
   Generates rich 3D clay-cartoon SVG illustrations for all 48 labs
   inspired by the reference picture aesthetic.
   ===================================================== */

(function renderAllCartoonCards() {
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.cartoon-3d-wrap').forEach((el, idx) => {
      const slug = el.dataset.slug || '';
      const color = el.dataset.color || '#6C63FF';
      const icon = el.dataset.icon || '💻';
      el.innerHTML = buildCartoonSvg(slug, color, icon, idx);
    });
  });
})();

function buildCartoonSvg(slug, color, icon, uid) {
  const g1 = 'gA_' + uid;
  const g2 = 'gB_' + uid;

  // Scientist Cartoon Portrait + Invention
  const scientists = {
    'dennis-ritchie':    { hair: '#8B684A', suit: '#3F5B82', prop: 'relay', accent: '#E8A838', badge: '©' },
    'edsger-dijkstra':   { hair: '#D9D9E3', suit: '#C2457D', prop: 'scroll', accent: '#FFD166', badge: '🛣️' },
    'ken-thompson':      { hair: '#9A8B7A', suit: '#456B63', prop: 'card', accent: '#F28E36', badge: '🐧' },
    'john-von-neumann':  { hair: '#4A2C2A', suit: '#5C517A', prop: 'gear', accent: '#48C9B0', badge: '🏛️' },
  };
  if (scientists[slug]) {
    return svgScientist(scientists[slug], g1, g2);
  }

  switch (slug) {
    case 'kidpix-studio': case 'drawing-adventures': case 'ai-art-studio': case 'picture-data-lab':
      return svgEduBookTablet(g1, g2);
    case 'variables-boxes': case 'binary-place-values': case 'slide-rule-sandbox':
      return svgBinaryCubes(g1, g2, color);
    case 'ai-learning-basics': case 'ai-friends': case 'robot-helpers': case 'robotics-workshop': case 'robot-arm-slip': case 'lightbot-debug-lab':
      return svgCuteRobot(g1, g2, color);
    case 'apollo-landing-save':
      return svgRocketBug(g1, g2);
    case 'smart-tv': case 'adventure-apps':
      return svgMobileDevice(g1, g2, true, color);
    case 'digital-assistant-watch': case 'digital-watch-delay':
      return svgSmartwatch(g1, g2);
    case 'data-organization-lab': case 'weather-tracking-lab': case 'machine-learning-garden':
      return svgDataFloppyChart(g1, g2);
    case 'web-weaver-lab': case 'internet-guide-lab': case 'internet-introduction':
      return svgNetworkGlobe(g1, g2, color);
    case 'sound-and-media': case 'music-creation-lab': case 'story-app-builder':
      return svgGamepad(g1, g2, color);
    case 'barcode-blunder-fix':
      return svgSmartCart(g1, g2);
    case 'safe-gadget-habits': case 'digital-kindness-lab': case 'cyber-shield-challenge':
      return svgPrivacyLockBrowser(g1, g2);
    case 'language-families-lab': case 'if-then-story-lab':
      return svgTerminalTalk(g1, g2, color);
    case 'antikythera-mechanism': case 'circuit-city-lab': case 'sensor-safari':
      return svgSwitches(g1, g2);
    case 'algorithm-challenges': case 'computing-project-studio': case 'sorting-speedway': case 'search-sprint': case 'recursion-mountain': case 'stack-tower': case 'capstone-creator':
      return svgSequenceBlocks(g1, g2, color);
    case 'final-boss':
      return svgTrophy(g1, g2);
    default:
      return svgBadgeOrb(g1, g2, color, icon);
  }
}

/* 1. LAB 3: Cute 3D Cartoon Gadget Friend */
function svgGadgetFriend(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${g1}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#5EC8FF"/><stop offset="100%" stop-color="#2D74DA"/>
      </linearGradient>
      <linearGradient id="${g2}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E4F3FF"/>
      </linearGradient>
    </defs>
    <ellipse cx="110" cy="162" rx="52" ry="10" fill="rgba(45,116,218,0.18)"/>
    <!-- Floating sparkles & hearts -->
    <circle cx="42" cy="52" r="9" fill="#FFD166"/>
    <circle cx="182" cy="48" r="11" fill="#FF7AA2"/>
    <path d="M178 46 c0-3 4-4 4-1 c0-3 4-2 4 1 c0 3-4 6-4 6 s-4-3-4-6z" fill="#FFF"/>
    <!-- Antenna -->
    <line x1="110" y1="22" x2="110" y2="38" stroke="#3568B2" stroke-width="5" stroke-linecap="round"/>
    <circle cx="110" cy="18" r="8" fill="#FF8C42"/>
    <!-- Cute waving arms -->
    <path d="M64 102 Q40 88 36 74" stroke="#3568B2" stroke-width="10" stroke-linecap="round" fill="none"/>
    <circle cx="35" cy="72" r="8" fill="#FFD166"/>
    <path d="M156 102 Q180 88 184 74" stroke="#3568B2" stroke-width="10" stroke-linecap="round" fill="none"/>
    <circle cx="185" cy="72" r="8" fill="#FFD166"/>
    <!-- 3D Body -->
    <rect x="64" y="34" width="92" height="122" rx="22" fill="url(#${g1})" stroke="#265DA8" stroke-width="3"/>
    <!-- Screen -->
    <rect x="74" y="46" width="72" height="90" rx="14" fill="url(#${g2})"/>
    <!-- Happy Eyes & Smile -->
    <circle cx="95" cy="80" r="8" fill="#2A3B5C"/>
    <circle cx="97" cy="77" r="2.8" fill="#FFF"/>
    <circle cx="125" cy="80" r="8" fill="#2A3B5C"/>
    <circle cx="127" cy="77" r="2.8" fill="#FFF"/>
    <ellipse cx="83" cy="92" rx="6" ry="3.5" fill="#FF9EB5"/>
    <ellipse cx="137" cy="92" rx="6" ry="3.5" fill="#FF9EB5"/>
    <path d="M97 96 Q110 110 123 96" stroke="#2A3B5C" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <!-- Heart button -->
    <rect x="92" y="116" width="36" height="12" rx="6" fill="#7CE0C3"/>
    <circle cx="110" cy="146" r="4.5" fill="#E4F3FF"/>
  </svg>`;
}

/* 2. Scientist Cartoon Character + Invention */
function svgScientist(cfg, g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFE0BD"/><stop offset="100%" stop-color="#F7BA89"/>
      </linearGradient>
      <linearGradient id="${g2}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${cfg.suit}"/><stop offset="100%" stop-color="#26334D"/>
      </linearGradient>
    </defs>
    <ellipse cx="110" cy="162" rx="58" ry="10" fill="rgba(50,40,80,0.16)"/>
    <!-- Floating invention prop on right -->
    <circle cx="174" cy="64" r="24" fill="${cfg.accent}" opacity="0.22"/>
    <circle cx="174" cy="64" r="18" fill="${cfg.accent}"/>
    <text x="174" y="71" font-size="20" text-anchor="middle">${cfg.badge}</text>
    <!-- Floating sparkle on left -->
    <circle cx="42" cy="52" r="12" fill="#FFF" opacity="0.85"/>
    <text x="42" y="57" font-size="14" text-anchor="middle">💡</text>
    <!-- Torso / Lab Coat -->
    <path d="M64 156 C64 116 156 116 156 156 Z" fill="url(#${g2})"/>
    <path d="M96 122 L110 144 L124 122 Z" fill="#FFFFFF"/>
    <!-- Hair back -->
    <circle cx="110" cy="70" r="37" fill="${cfg.hair}"/>
    <!-- Face -->
    <circle cx="110" cy="76" r="30" fill="url(#${g1})"/>
    <!-- Hair top curl -->
    <path d="M78 66 Q110 32 142 66 Q126 52 110 56 Q94 52 78 66 Z" fill="${cfg.hair}"/>
    <!-- Cute glasses / eyes -->
    <circle cx="98" cy="76" r="5" fill="#2A2438"/>
    <circle cx="99.5" cy="74.5" r="1.8" fill="#FFF"/>
    <circle cx="122" cy="76" r="5" fill="#2A2438"/>
    <circle cx="123.5" cy="74.5" r="1.8" fill="#FFF"/>
    <circle cx="98" cy="76" r="9.5" stroke="#5A4E6E" stroke-width="2.2" fill="none"/>
    <circle cx="122" cy="76" r="9.5" stroke="#5A4E6E" stroke-width="2.2" fill="none"/>
    <line x1="107.5" y1="76" x2="112.5" y2="76" stroke="#5A4E6E" stroke-width="2.2"/>
    <!-- Smile -->
    <path d="M100 91 Q110 100 120 91" stroke="#A6553E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  </svg>`;
}

/* 3. Privacy Browser + Orange Padlock (Reference Image 1 center card!) */
function svgPrivacyLockBrowser(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3C6EB4"/><stop offset="100%" stop-color="#20457D"/>
      </linearGradient>
      <linearGradient id="${g2}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FF834F"/><stop offset="100%" stop-color="#E54F28"/>
      </linearGradient>
    </defs>
    <ellipse cx="110" cy="162" rx="54" ry="9" fill="rgba(32,69,125,0.2)"/>
    <!-- Floating mini icons -->
    <circle cx="38" cy="60" r="14" fill="#5295E8"/>
    <text x="38" y="65" font-size="14" text-anchor="middle" fill="#FFF">🌐</text>
    <circle cx="184" cy="68" r="14" fill="#FF7952"/>
    <text x="184" y="73" font-size="14" text-anchor="middle" fill="#FFF">🛡️</text>
    <circle cx="42" cy="126" r="12" fill="#70D6BF"/>
    <!-- Monitor stand -->
    <rect x="96" y="132" width="28" height="20" rx="4" fill="#28508C"/>
    <rect x="78" y="148" width="64" height="10" rx="5" fill="#1F3E6E"/>
    <!-- Browser monitor -->
    <rect x="52" y="34" width="116" height="102" rx="14" fill="url(#${g1})"/>
    <rect x="61" y="43" width="98" height="80" rx="9" fill="#FFF9EE"/>
    <!-- Browser dots -->
    <circle cx="71" cy="52" r="3" fill="#FF6B6B"/>
    <circle cx="80" cy="52" r="3" fill="#FFD166"/>
    <circle cx="89" cy="52" r="3" fill="#4ECDC4"/>
    <!-- Chain strap -->
    <path d="M54 62 Q110 92 166 62" stroke="#D5DCE8" stroke-width="7" stroke-dasharray="9 4" fill="none" stroke-linecap="round"/>
    <!-- Big Orange 3D Padlock -->
    <path d="M96 86 V74 A14 14 0 0 1 124 74 V86" stroke="#C5CEDE" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="88" y="84" width="44" height="36" rx="10" fill="url(#${g2})"/>
    <circle cx="110" cy="99" r="5" fill="#FFF7EA"/>
    <rect x="108" y="101" width="4" height="8" rx="2" fill="#FFF7EA"/>
  </svg>`;
}

/* 4. Floppy Disk + Bar Chart (Reference Image 1 right card!) */
function svgDataFloppyChart(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${g1}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4A80E2"/><stop offset="100%" stop-color="#2753AD"/>
      </linearGradient>
    </defs>
    <ellipse cx="112" cy="160" rx="70" ry="10" fill="rgba(39,83,173,0.16)"/>
    <!-- 3D Bar chart -->
    <rect x="122" y="106" width="14" height="44" rx="4" fill="#5D92EE"/>
    <rect x="140" y="90" width="14" height="60" rx="4" fill="#4A80E2"/>
    <rect x="158" y="74" width="14" height="76" rx="4" fill="#3B6FD4"/>
    <rect x="176" y="56" width="14" height="94" rx="4" fill="#2A5AC0"/>
    <!-- Red rising trend line -->
    <path d="M126 98 L147 80 L165 64 L188 42" stroke="#F0544F" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <circle cx="126" cy="98" r="5" fill="#F0544F"/>
    <circle cx="147" cy="80" r="5" fill="#F0544F"/>
    <circle cx="165" cy="64" r="5" fill="#F0544F"/>
    <circle cx="188" cy="42" r="5" fill="#F0544F"/>
    <!-- 3D Floppy Disk -->
    <g transform="rotate(-6 74 96)">
      <rect x="30" y="42" width="88" height="104" rx="10" fill="url(#${g1})"/>
      <rect x="52" y="42" width="46" height="32" rx="4" fill="#EBF2FF"/>
      <rect x="78" y="47" width="12" height="22" rx="2" fill="#3566C4"/>
      <rect x="42" y="88" width="64" height="48" rx="6" fill="#FFF7EB"/>
      <rect x="48" y="95" width="52" height="7" rx="3" fill="#F2726B"/>
    </g>
  </svg>`;
}

/* 5. Health/Care Cross + Green Check (Reference Image 1 left card!) */
function svgHealthGadget(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${g1}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FF8370"/><stop offset="100%" stop-color="#EE5442"/>
      </linearGradient>
    </defs>
    <ellipse cx="110" cy="160" rx="50" ry="9" fill="rgba(238,84,66,0.16)"/>
    <circle cx="110" cy="88" r="56" stroke="#8EB8E5" stroke-width="11" fill="rgba(255,255,255,0.45)"/>
    <!-- 3D Cross / Wrench badge -->
    <rect x="94" y="48" width="32" height="80" rx="12" fill="url(#${g1})"/>
    <rect x="70" y="72" width="80" height="32" rx="12" fill="url(#${g1})"/>
    <!-- Green Checkmark Circle -->
    <circle cx="144" cy="124" r="24" fill="#FFFDF6" stroke="#85D66D" stroke-width="5"/>
    <circle cx="144" cy="124" r="18" fill="#82D46A"/>
    <path d="M135 124 L142 131 L154 117" stroke="#FFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`;
}

/* 6. Desktop Computer (Lab 1) */
function svgDesktopComputer(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${g1}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FF7F7F"/><stop offset="100%" stop-color="#E54B65"/>
      </linearGradient>
    </defs>
    <ellipse cx="110" cy="162" rx="64" ry="10" fill="rgba(229,75,101,0.18)"/>
    <rect x="94" y="118" width="32" height="22" rx="4" fill="#5D6B89"/>
    <rect x="76" y="136" width="68" height="10" rx="5" fill="#46526B"/>
    <rect x="46" y="34" width="128" height="88" rx="16" fill="#46526B"/>
    <rect x="55" y="43" width="110" height="68" rx="10" fill="url(#${g1})"/>
    <!-- Cute face on monitor -->
    <circle cx="92" cy="72" r="6" fill="#FFF"/>
    <circle cx="128" cy="72" r="6" fill="#FFF"/>
    <path d="M96 88 Q110 100 124 88" stroke="#FFF" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <!-- Keyboard -->
    <rect x="48" y="148" width="124" height="16" rx="6" fill="#FFFFFF" stroke="#CFD8E8" stroke-width="2"/>
  </svg>`;
}

/* 7. Abacus (Lab 2) */
function svgAbacus(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="68" ry="10" fill="rgba(43,184,168,0.18)"/>
    <rect x="36" y="36" width="148" height="114" rx="14" fill="none" stroke="#B66B33" stroke-width="11"/>
    <!-- Rods -->
    <line x1="42" y1="66" x2="178" y2="66" stroke="#8C5327" stroke-width="4"/>
    <line x1="42" y1="94" x2="178" y2="94" stroke="#8C5327" stroke-width="4"/>
    <line x1="42" y1="122" x2="178" y2="122" stroke="#8C5327" stroke-width="4"/>
    <!-- Beads -->
    <rect x="54" y="55" width="18" height="22" rx="9" fill="#FF6B6B"/>
    <rect x="76" y="55" width="18" height="22" rx="9" fill="#FF6B6B"/>
    <rect x="140" y="55" width="18" height="22" rx="9" fill="#FF6B6B"/>
    <rect x="54" y="83" width="18" height="22" rx="9" fill="#FFD166"/>
    <rect x="118" y="83" width="18" height="22" rx="9" fill="#FFD166"/>
    <rect x="140" y="83" width="18" height="22" rx="9" fill="#FFD166"/>
    <rect x="54" y="111" width="18" height="22" rx="9" fill="#2BB8A8"/>
    <rect x="76" y="111" width="18" height="22" rx="9" fill="#2BB8A8"/>
    <rect x="98" y="111" width="18" height="22" rx="9" fill="#2BB8A8"/>
  </svg>`;
}

/* 8. Software / OS Window */
function svgSoftwareWindow(g1, g2, color) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="64" ry="10" fill="rgba(60,80,120,0.15)"/>
    <rect x="38" y="34" width="144" height="114" rx="18" fill="#FFFFFF" stroke="${color}" stroke-width="4"/>
    <rect x="38" y="34" width="144" height="28" rx="14" fill="${color}"/>
    <circle cx="56" cy="48" r="4" fill="#FFF"/>
    <circle cx="70" cy="48" r="4" fill="#FFF"/>
    <circle cx="84" cy="48" r="4" fill="#FFF"/>
    <!-- Code blocks inside -->
    <rect x="56" y="76" width="68" height="14" rx="7" fill="#FFD166"/>
    <rect x="72" y="98" width="90" height="14" rx="7" fill="#70D6BF"/>
    <rect x="56" y="120" width="54" height="14" rx="7" fill="#FF8DA1"/>
    <circle cx="152" cy="126" r="14" fill="${color}"/>
    <text x="152" y="131" font-size="14" text-anchor="middle" fill="#FFF">⚡</text>
  </svg>`;
}

/* 9. Terminal / Talk */
function svgTerminalTalk(g1, g2, color) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="62" ry="9" fill="rgba(40,60,100,0.16)"/>
    <rect x="36" y="42" width="148" height="104" rx="18" fill="#2E3B59"/>
    <text x="58" y="84" font-family="monospace" font-weight="bold" font-size="22" fill="#6BF0C0">&gt;_ RUN</text>
    <rect x="56" y="102" width="92" height="10" rx="5" fill="#7DA8FF"/>
    <rect x="56" y="120" width="62" height="10" rx="5" fill="#FFD166"/>
    <circle cx="168" cy="48" r="16" fill="${color}"/>
    <text x="168" y="54" font-size="16" text-anchor="middle" fill="#FFF">💬</text>
  </svg>`;
}

/* 10. Gamepad */
function svgGamepad(g1, g2, color) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="156" rx="66" ry="10" fill="rgba(80,60,120,0.16)"/>
    <path d="M52 72 C34 72 28 118 44 134 C56 146 72 130 82 118 L138 118 C148 130 164 146 176 134 C192 118 186 72 168 72 Z" fill="${color}"/>
    <rect x="58" y="88" width="26" height="10" rx="4" fill="#FFF"/>
    <rect x="66" y="80" width="10" height="26" rx="4" fill="#FFF"/>
    <circle cx="148" cy="85" r="7" fill="#FFD166"/>
    <circle cx="162" cy="98" r="7" fill="#6BF0C0"/>
    <circle cx="134" cy="98" r="7" fill="#FF7AA2"/>
    <circle cx="148" cy="110" r="7" fill="#70C6FF"/>
  </svg>`;
}

/* 11. Binary Switches */
function svgSwitches(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="158" rx="60" ry="9" fill="rgba(245,139,43,0.18)"/>
    <rect x="44" y="44" width="132" height="44" rx="22" fill="#46D19A"/>
    <circle cx="154" cy="66" r="17" fill="#FFF"/>
    <text x="86" y="73" font-family="Fredoka,sans-serif" font-weight="bold" font-size="18" fill="#FFF">ON 1</text>
    <rect x="44" y="102" width="132" height="44" rx="22" fill="#C9D3E3"/>
    <circle cx="66" cy="124" r="17" fill="#FFF"/>
    <text x="128" y="131" font-family="Fredoka,sans-serif" font-weight="bold" font-size="18" fill="#5A6980">OFF 0</text>
  </svg>`;
}

/* 12. Binary Cubes */
function svgBinaryCubes(g1, g2, color) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="62" ry="9" fill="rgba(40,120,100,0.16)"/>
    <rect x="38" y="48" width="60" height="60" rx="14" fill="${color}"/>
    <text x="68" y="88" font-family="Fredoka,sans-serif" font-weight="bold" font-size="32" text-anchor="middle" fill="#FFF">1</text>
    <rect x="118" y="38" width="60" height="60" rx="14" fill="#FFD166"/>
    <text x="148" y="78" font-family="Fredoka,sans-serif" font-weight="bold" font-size="32" text-anchor="middle" fill="#5A3A22">0</text>
    <rect x="78" y="94" width="60" height="58" rx="14" fill="#4A80E2"/>
    <text x="108" y="133" font-family="Fredoka,sans-serif" font-weight="bold" font-size="30" text-anchor="middle" fill="#FFF">1</text>
  </svg>`;
}

/* 13. Smartphone / Tablet */
function svgMobileDevice(g1, g2, isTablet, color) {
  const w = isTablet ? 116 : 74;
  const x = (220 - w) / 2;
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="162" rx="54" ry="9" fill="rgba(60,60,100,0.16)"/>
    <rect x="${x}" y="28" width="${w}" height="126" rx="18" fill="#3B4563"/>
    <rect x="${x+8}" y="38" width="${w-16}" height="100" rx="11" fill="#FFF9EE"/>
    <rect x="${x+16}" y="48" width="24" height="24" rx="7" fill="${color}"/>
    <rect x="${x+46}" y="48" width="24" height="24" rx="7" fill="#FFD166"/>
    <rect x="${x+16}" y="80" width="24" height="24" rx="7" fill="#55B883"/>
    <circle cx="110" cy="146" r="4" fill="#A5B4D4"/>
  </svg>`;
}

/* 14. Sequence Blocks */
function svgSequenceBlocks(g1, g2, color) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="60" ry="9" fill="rgba(60,80,100,0.15)"/>
    <rect x="44" y="34" width="120" height="32" rx="12" fill="#FF7AA2"/>
    <text x="104" y="55" font-family="Fredoka,sans-serif" font-weight="bold" font-size="14" text-anchor="middle" fill="#FFF">1. START</text>
    <rect x="56" y="74" width="120" height="32" rx="12" fill="${color}"/>
    <text x="116" y="95" font-family="Fredoka,sans-serif" font-weight="bold" font-size="14" text-anchor="middle" fill="#FFF">2. STEP</text>
    <rect x="44" y="114" width="120" height="32" rx="12" fill="#46D19A"/>
    <text x="104" y="135" font-family="Fredoka,sans-serif" font-weight="bold" font-size="14" text-anchor="middle" fill="#FFF">3. WIN!</text>
  </svg>`;
}

/* 15. Input Mouse & Keyboard */
function svgInputMouseKeyboard(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="158" rx="66" ry="9" fill="rgba(26,174,194,0.18)"/>
    <rect x="30" y="76" width="104" height="62" rx="14" fill="#FFFFFF" stroke="#1AAEC2" stroke-width="4"/>
    <rect x="42" y="90" width="18" height="14" rx="4" fill="#7CE0ED"/>
    <rect x="66" y="90" width="18" height="14" rx="4" fill="#7CE0ED"/>
    <rect x="90" y="90" width="18" height="14" rx="4" fill="#7CE0ED"/>
    <rect x="48" y="112" width="66" height="14" rx="5" fill="#1AAEC2"/>
    <rect x="148" y="54" width="44" height="72" rx="22" fill="#4E83E6"/>
    <line x1="170" y1="54" x2="170" y2="82" stroke="#FFF" stroke-width="3"/>
    <rect x="166" y="66" width="8" height="14" rx="4" fill="#FFD166"/>
  </svg>`;
}

/* 16. Cute 3D Robot */
function svgCuteRobot(g1, g2, color) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="162" rx="54" ry="9" fill="rgba(100,80,200,0.18)"/>
    <line x1="110" y1="22" x2="110" y2="38" stroke="#5A52A8" stroke-width="5"/>
    <circle cx="110" cy="18" r="8" fill="#FFD166"/>
    <rect x="66" y="36" width="88" height="58" rx="20" fill="${color}"/>
    <rect x="78" y="48" width="64" height="34" rx="12" fill="#232B45"/>
    <circle cx="96" cy="65" r="7" fill="#5EF2FF"/>
    <circle cx="124" cy="65" r="7" fill="#5EF2FF"/>
    <rect x="72" y="98" width="76" height="52" rx="16" fill="${color}"/>
    <circle cx="110" cy="124" r="12" fill="#FFF" opacity="0.9"/>
    <text x="110" y="129" font-size="14" text-anchor="middle">⚡</text>
  </svg>`;
}

/* 17. Missing Hyphen Rocket */
function svgRocketBug(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="162" rx="44" ry="8" fill="rgba(238,85,53,0.18)"/>
    <path d="M96 132 L110 158 L124 132 Z" fill="#FFB703"/>
    <path d="M74 114 L54 134 L82 128 Z" fill="#E63946"/>
    <path d="M146 114 L166 134 L138 128 Z" fill="#E63946"/>
    <path d="M110 24 C138 50 144 94 134 132 L86 132 C76 94 82 50 110 24 Z" fill="#FFFFFF" stroke="#EE5535" stroke-width="4"/>
    <circle cx="110" cy="76" r="16" fill="#5EC8FF" stroke="#3568B2" stroke-width="4"/>
    <text x="166" y="54" font-size="22" text-anchor="middle">🐞</text>
  </svg>`;
}

/* 18. Network Globe */
function svgNetworkGlobe(g1, g2, color) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="56" ry="9" fill="rgba(80,60,180,0.16)"/>
    <line x1="110" y1="88" x2="52" y2="54" stroke="${color}" stroke-width="4"/>
    <line x1="110" y1="88" x2="168" y2="54" stroke="${color}" stroke-width="4"/>
    <line x1="110" y1="88" x2="56" y2="128" stroke="${color}" stroke-width="4"/>
    <line x1="110" y1="88" x2="164" y2="128" stroke="${color}" stroke-width="4"/>
    <circle cx="110" cy="88" r="28" fill="${color}"/>
    <text x="110" y="96" font-size="24" text-anchor="middle" fill="#FFF">🌐</text>
    <circle cx="52" cy="54" r="14" fill="#FFD166"/>
    <circle cx="168" cy="54" r="14" fill="#6BF0C0"/>
    <circle cx="56" cy="128" r="14" fill="#FF7AA2"/>
    <circle cx="164" cy="128" r="14" fill="#5EC8FF"/>
  </svg>`;
}

/* 19. Smart Cart (The Market) */
function svgSmartCart(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="58" ry="9" fill="rgba(220,60,88,0.18)"/>
    <path d="M40 46 L62 46 L78 118 L160 118 L174 64 L66 64" stroke="#DC3C58" stroke-width="7" fill="rgba(255,217,224,0.65)" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="88" cy="136" r="11" fill="#3B4563"/>
    <circle cx="148" cy="136" r="11" fill="#3B4563"/>
    <rect x="92" y="74" width="24" height="28" rx="6" fill="#FFD166"/>
    <rect x="122" y="70" width="24" height="32" rx="6" fill="#46D19A"/>
  </svg>`;
}

/* 20. Family Home */
function svgFamilyHome(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="62" ry="9" fill="rgba(46,155,78,0.16)"/>
    <polygon points="110,28 42,82 178,82" fill="#FF7F50"/>
    <rect x="56" y="82" width="108" height="68" rx="8" fill="#FFF9EE" stroke="#E5C89B" stroke-width="3"/>
    <rect x="94" y="104" width="32" height="46" rx="6" fill="#4A80E2"/>
    <circle cx="174" cy="52" r="16" fill="#46D19A"/>
    <text x="174" y="58" font-size="16" text-anchor="middle">📱</text>
  </svg>`;
}

/* 21. ENIAC Cabinet */
function svgEniacCabinet(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="162" rx="66" ry="9" fill="rgba(217,123,30,0.2)"/>
    <rect x="44" y="34" width="132" height="118" rx="14" fill="#5A6378"/>
    <circle cx="72" cy="62" r="10" fill="#FF6B57"/>
    <circle cx="100" cy="62" r="10" fill="#FFD166"/>
    <circle cx="128" cy="62" r="10" fill="#FF6B57"/>
    <circle cx="156" cy="62" r="10" fill="#6BF0C0"/>
    <rect x="60" y="90" width="100" height="44" rx="8" fill="#32394A"/>
    <text x="110" y="119" font-size="24" text-anchor="middle">🔥</text>
  </svg>`;
}

/* 22. Edu Book + Tablet */
function svgEduBookTablet(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="60" ry="9" fill="rgba(40,158,103,0.16)"/>
    <rect x="46" y="42" width="128" height="96" rx="14" fill="#289E67"/>
    <rect x="56" y="52" width="52" height="76" rx="6" fill="#FFFDF7"/>
    <rect x="112" y="52" width="52" height="76" rx="6" fill="#FFFDF7"/>
    <text x="82" y="96" font-size="24" text-anchor="middle">A+</text>
    <text x="138" y="96" font-size="24" text-anchor="middle">🎓</text>
  </svg>`;
}

/* 23. 3D Shapes */
function svg3DShapes(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="64" ry="9" fill="rgba(242,93,68,0.16)"/>
    <circle cx="68" cy="102" r="28" fill="#4A80E2"/>
    <rect x="92" y="42" width="52" height="52" rx="10" fill="#FFD166"/>
    <polygon points="154,76 122,138 186,138" fill="#FF6B57"/>
  </svg>`;
}

/* 24. Punch Card */
function svgPunchCard(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="160" rx="64" ry="9" fill="rgba(86,139,51,0.18)"/>
    <polygon points="44,44 166,44 178,56 178,136 44,136" fill="#FFF6DC" stroke="#85B35C" stroke-width="4"/>
    <rect x="64" y="64" width="14" height="22" rx="3" fill="#568B33"/>
    <rect x="90" y="94" width="14" height="22" rx="3" fill="#568B33"/>
    <rect x="116" y="64" width="14" height="22" rx="3" fill="#568B33"/>
    <rect x="142" y="94" width="14" height="22" rx="3" fill="#568B33"/>
  </svg>`;
}

/* 25. Smartwatch */
function svgSmartwatch(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="164" rx="44" ry="8" fill="rgba(47,110,117,0.18)"/>
    <rect x="86" y="22" width="48" height="134" rx="12" fill="#4D8A91"/>
    <rect x="68" y="48" width="84" height="84" rx="22" fill="#2A3B47"/>
    <rect x="76" y="56" width="68" height="68" rx="16" fill="#E6FAFC"/>
    <text x="110" y="92" font-size="22" text-anchor="middle">❤️</text>
    <text x="110" y="114" font-family="Fredoka,sans-serif" font-weight="bold" font-size="13" text-anchor="middle" fill="#2A3B47">98 BPM</text>
  </svg>`;
}

/* 26. Patterns */
function svgPatterns(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <circle cx="58" cy="88" r="22" fill="#FF6B6B"/>
    <rect x="88" y="66" width="44" height="44" rx="10" fill="#FFD166"/>
    <polygon points="164,64 140,110 188,110" fill="#248A49"/>
  </svg>`;
}

/* 27. Magic Laptop */
function svgMagicLaptop(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <rect x="52" y="40" width="116" height="82" rx="12" fill="#5447B8"/>
    <rect x="62" y="50" width="96" height="62" rx="8" fill="#E8E4FF"/>
    <path d="M36 124 L184 124 L194 140 L26 140 Z" fill="#7D72DB"/>
    <text x="110" y="92" font-size="30" text-anchor="middle">✨</text>
  </svg>`;
}

/* 28. Tech Nature */
function svgTechNature(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="158" rx="58" ry="9" fill="rgba(46,168,105,0.18)"/>
    <path d="M56 120 Q56 42 156 42 Q156 120 56 120 Z" fill="#46C983"/>
    <line x1="60" y1="120" x2="146" y2="54" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>
    <circle cx="154" cy="116" r="22" fill="#FFF" stroke="#3B7FB8" stroke-width="5"/>
    <text x="154" y="122" font-size="18" text-anchor="middle">🔍</text>
  </svg>`;
}

/* 29. First Email Glitch */
function svgEmailGlitch(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="158" rx="60" ry="9" fill="rgba(141,64,196,0.18)"/>
    <rect x="44" y="52" width="132" height="86" rx="14" fill="#FFFFFF" stroke="#8D40C4" stroke-width="4"/>
    <path d="M46 56 L110 102 L174 56" stroke="#8D40C4" stroke-width="4" fill="none"/>
    <circle cx="164" cy="48" r="18" fill="#FF6B57"/>
    <text x="164" y="55" font-family="Fredoka,sans-serif" font-weight="bold" font-size="19" text-anchor="middle" fill="#FFF">@</text>
  </svg>`;
}

/* 30. Trophy */
function svgTrophy(g1, g2) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="110" cy="162" rx="50" ry="9" fill="rgba(217,147,22,0.2)"/>
    <path d="M72 42 H148 V82 A38 38 0 0 1 72 82 Z" fill="#FFD166" stroke="#D99316" stroke-width="4"/>
    <rect x="102" y="116" width="16" height="24" fill="#D99316"/>
    <rect x="82" y="138" width="56" height="14" rx="6" fill="#B5750D"/>
    <text x="110" y="88" font-size="28" text-anchor="middle">⭐</text>
  </svg>`;
}

function svgBadgeOrb(g1, g2, color, icon) {
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <circle cx="110" cy="88" r="52" fill="${color}" opacity="0.22"/>
    <circle cx="110" cy="88" r="38" fill="${color}"/>
    <text x="110" y="100" font-size="34" text-anchor="middle" fill="#FFF">${icon}</text>
  </svg>`;
}
