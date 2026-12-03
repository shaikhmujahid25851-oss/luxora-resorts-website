const https = require('https');
const fs = require('fs');
const path = require('path');

const IMAGE_DIR = path.join(__dirname, 'public', 'images');

// 44 VERIFIED WORKING & FULLY UNIQUE Unsplash photo IDs
const photoData = [
  // Pool (5)
  { id: '1571896349842-33c89424de2d', filename: 'hero-pool', subject: 'Infinity pool curving toward turquoise ocean horizon with palm trees and sun loungers' },
  { id: '1571003123894-1f0594d2b5d9', filename: 'pool-couple', subject: 'Couple enjoying coastline view from edge of infinity pool at sunset' },
  { id: '1530789253388-582c481c54b0', filename: 'pool-trees', subject: 'Calm infinity pool reflecting sky with lush tropical trees and ocean beyond' },
  { id: '1465101046530-73398c7f28ca', filename: 'pool-palms', subject: 'Resort swimming pool lined with tall palm trees under clear blue sky' },
  { id: '1582719478250-c89cae4dc85b', filename: 'resort-villas-pool', subject: 'Poolside sun loungers with luxury villas and palm trees in background' },

  // Resort (4)
  { id: '1520250497591-112f2f40a3f4', filename: 'resort-aerial', subject: 'Aerial drone view of private villa with pool surrounded by tropical greenery' },
  { id: '1566073771259-6a8506099945', filename: 'resort-path', subject: 'Garden stone pathway winding through tropical landscape toward resort villas' },
  { id: '1507525428034-b723cf961d3e', filename: 'resort-sunset', subject: 'Resort infinity pool and palm trees at golden hour sunset with colorful sky' },
  { id: '1590490360182-c33d57733427', filename: 'resort-terrace', subject: 'Covered terrace with outdoor sofas and infinity pool overlooking the sea' },

  // Rooms (9)
  { id: '1618773928121-c32242e63f39', filename: 'room-deluxe', subject: 'Elegant luxury bedroom with plush king bed and soft seating area' },
  { id: '1566665797739-1674de7a421a', filename: 'room-premium', subject: 'Bright modern bedroom interior with refined furnishings and window view' },
  { id: '1613977257363-707ba9348227', filename: 'room-garden-view', subject: 'Contemporary hotel room with crystal chandelier and large garden-view window' },
  { id: '1591088398332-8a7791972843', filename: 'room-suite', subject: 'Spacious suite bedroom in soft natural daylight with perfectly made bed' },
  { id: '1600585154340-be6161a56a0c', filename: 'room-villa', subject: 'Private tropical villa exterior set among tall palm trees' },
  { id: '1600210492493-0946911123ea', filename: 'room-detail-1', subject: 'Hotel room detail with fresh white towels folded on bed and wine bottle' },
  { id: '1578683010236-d716f9a3f461', filename: 'room-detail-2', subject: 'Spacious room with two comfortable twin beds and elegant headboard' },
  { id: '1616046229478-9901c5536a45', filename: 'room-detail-3', subject: 'Stylish luxury suite with king bed, mirrored walls and soft decor details' },
  { id: '1595526114035-0d45ed16cfbf', filename: 'room-detail-4', subject: 'Modern hotel room with designer furniture and warm ambient lighting' },

  // Spa (6)
  { id: '1544161515-4ab6ce6db874', filename: 'spa-massage', subject: 'Therapist preparing aromatic massage oil beside guest in serene treatment room' },
  { id: '1600334129128-685c5582fd35', filename: 'spa-oils', subject: 'Aromatherapy essential oils, candle and massage tools arranged on wooden table' },
  { id: '1540555700478-4be289fbecef', filename: 'spa-candles', subject: 'Lit candles with soft white towels and fresh orchids in tranquil spa setting' },
  { id: '1598488035139-bdbb2231ce04', filename: 'spa-room', subject: 'Serene spa treatment room with folded towel, greenery and minimalist decor' },
  { id: '1519823551278-64ac92734fb1', filename: 'spa-relax', subject: 'Tranquil spa relaxation lounge with calming products and peaceful ambiance' },
  { id: '1522337360788-8b13dee7a37e', filename: 'spa-candle-board', subject: 'Single white candle in ceramic holder with plush rolled towels' },

  // Dining (9)
  { id: '1565680018434-b513d5e5fd47', filename: 'dining-seafood', subject: 'Artfully plated fresh seafood dish with microgreens and sauce' },
  { id: '1476124369491-e7addf5db371', filename: 'dining-risotto', subject: 'Creamy shrimp risotto served with glass of chilled white wine' },
  { id: '1517248135467-4c7edcad34c4', filename: 'dining-tokyo', subject: 'Elegantly plated multi-course fine dining tasting menu on restaurant table' },
  { id: '1414235077428-338989a2e8c0', filename: 'dining-table', subject: 'Fine dining table set with gourmet dishes, wine glasses and silverware' },
  { id: '1551183053-bf91a1d81141', filename: 'dining-plate', subject: 'Gourmet main course with artistic sauce drizzle on decorative porcelain plate' },
  { id: '1551024709-8f23befc6f87', filename: 'breakfast-buffet', subject: 'Breakfast buffet display with fresh croissants, breads and pastry baskets' },
  { id: '1495474472287-4d71bcdd2085', filename: 'breakfast-coffee', subject: 'Barista pouring latte art coffee beside fresh pastries at breakfast' },
  { id: '1551538827-9c037cb4f32a', filename: 'lounge-cocktail', subject: 'Craft cocktail glass on softly illuminated marble bar counter' },
  { id: '1514362545857-3bc16c4c7d1b', filename: 'lounge-bar', subject: 'Sophisticated illuminated lounge bar with modern decor and bottle display' },

  // Celebration (3)
  { id: '1470337458703-46ad1756a187', filename: 'celebration-table', subject: 'Intimate table set with lit candles, crystal glassware for private celebration' },
  { id: '1517457373958-b7bdd4587205', filename: 'celebration-garden', subject: 'Romantic candlelit dinner table in lush garden setting under string lights' },
  { id: '1530103862676-de8c9debad1d', filename: 'celebration-candles', subject: 'Elegant dining table decorated with tall candles and fresh flower centerpiece' },

  // Nature (3)
  { id: '1441974231531-c6227db76b6e', filename: 'nature-forest', subject: 'Misty forest pathway lined with towering green trees and dappled light' },
  { id: '1506744038136-46273834b3fb', filename: 'nature-path', subject: 'Quiet forest trail surrounded by tall trees with soft morning mist' },
  { id: '1470071459604-3b5ec3a7fe05', filename: 'nature-hike', subject: 'Hiker ascending stone staircase through foggy mountain forest trail' },

  // Fitness (2)
  { id: '1534438327276-14e5300c3a48', filename: 'fitness-gym', subject: 'Bright modern fitness studio with state-of-the-art exercise equipment' },
  { id: '1571902943202-507ec2618e8f', filename: 'fitness-weights', subject: 'Well-equipped fitness room with dumbbells, benches and mirrored walls' },

  // Architecture (3)
  { id: '1564013799919-ab600027ffc6', filename: 'arch-white', subject: 'White modern hotel building with clean lines surrounded by palm trees under blue sky' },
  { id: '1560448204-e02f11c3d0e2', filename: 'arch-pool', subject: 'Contemporary resort architecture with infinity pool and palm tree landscaping' },
  { id: '1600596542815-ffad4c1539a9', filename: 'arch-balcony', subject: 'Elegant white resort building with private balconies and tropical palm trees' },
];

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    const request = https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        fs.unlink(filepath, () => {});
        if (response.headers.location) {
          downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        } else {
          reject(new Error('Redirect without location header'));
        }
        return;
      }
      if (response.statusCode !== 200) {
        file.close();
        fs.unlink(filepath, () => {});
        reject(new Error(`HTTP ${response.statusCode}: ${url}`));
        return;
      }
      const contentType = response.headers['content-type'] || '';
      if (!contentType.startsWith('image/')) {
        file.close();
        fs.unlink(filepath, () => {});
        reject(new Error(`Not an image: ${contentType}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        try {
          const stats = fs.statSync(filepath);
          if (stats.size < 5000) {
            fs.unlink(filepath, () => {});
            reject(new Error(`File too small: ${stats.size} bytes`));
          } else {
            resolve(stats.size);
          }
        } catch (err) {
          reject(err);
        }
      });
    });
    request.on('error', (err) => {
      file.close();
      fs.unlink(filepath, () => {});
      reject(err);
    });
    request.setTimeout(30000, () => {
      request.destroy();
      file.close();
      fs.unlink(filepath, () => {});
      reject(new Error('Download timeout'));
    });
  });
}

async function main() {
  console.log('Downloading 44 unique Unsplash photos for Luxora Resorts...\n');
  const results = [];
  let success = 0;
  let failed = 0;

  for (let i = 0; i < photoData.length; i++) {
    const { id, filename, subject } = photoData[i];
    const url = `https://images.unsplash.com/photo-${id}?w=1600&q=80&auto=format`;
    const filepath = path.join(IMAGE_DIR, `${filename}.jpg`);

    let size = 0;
    let finalUrl = url;
    let downloaded = false;
    let error = '';

    const urlsToTry = [
      url,
      `https://images.unsplash.com/photo-${id}?w=1600&q=80`,
    ];

    for (const tryUrl of urlsToTry) {
      try {
        console.log(`[${i+1}/44] Downloading ${filename}.jpg...`);
        size = await downloadImage(tryUrl, filepath);
        finalUrl = tryUrl;
        downloaded = true;
        break;
      } catch (err) {
        error = err.message;
      }
    }

    if (downloaded) {
      console.log(`  ✓ ${filename}.jpg (${size} bytes)`);
      results.push({ filename: `${filename}.jpg`, subject, url: finalUrl, status: 'SUCCESS', size });
      success++;
    } else {
      console.log(`  ✗ ${filename}.jpg FAILED: ${error}`);
      results.push({ filename: `${filename}.jpg`, subject, url: url, status: 'FAILED', size: 0, error });
      failed++;
    }

    await new Promise(r => setTimeout(r, 100));
  }

  console.log(`\n${'='.repeat(60)}`);
  console.log(`SUMMARY: ${success} succeeded, ${failed} failed`);
  console.log(`${'='.repeat(60)}`);

  const reportLines = [
    '# Luxora Resorts Image Download Report',
    '',
    `Generated: ${new Date().toISOString()}`,
    `Total images: ${photoData.length}`,
    `Successfully downloaded: ${success}`,
    `Failed: ${failed}`,
    '',
    '| # | Filename | Subject / Alt Text | Source URL | Status | Size (bytes) |',
    '|---|---|---|---|---|---|'
  ];

  photoData.forEach((item, i) => {
    const r = results[i];
    const urlShort = r.url.length > 70 ? r.url.substring(0, 67) + '...' : r.url;
    reportLines.push(`| ${i+1} | ${r.filename} | ${r.subject} | ${urlShort} | ${r.status} | ${r.size} |`);
  });

  fs.writeFileSync(path.join(__dirname, 'download-report.md'), reportLines.join('\n'));
  console.log('\nReport written to download-report.md');
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
