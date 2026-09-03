import { jsPDF } from 'jspdf';
import fs from 'fs';
import path from 'path';

const doc = new jsPDF({
  orientation: 'landscape',
  unit: 'pt',
  format: [960, 540] // 16:9 presentation slides
});

// Helper for green background
function drawGreenSlide(title) {
  doc.setFillColor(71, 92, 53); // #475C35
  doc.rect(0, 0, 960, 540, 'F');
}

function drawLightSlide() {
  doc.setFillColor(248, 247, 243);
  doc.rect(0, 0, 960, 540, 'F');
}

// Draw logo symbol
function drawLogoSymbol(x, y, scale = 1, color = [242, 106, 33]) {
  doc.setFillColor(color[0], color[1], color[2]);
  
  // Top slanted stem / lid
  const w = 70 * scale;
  const h = 18 * scale;
  doc.roundedRect(x - w / 2, y - 60 * scale, w, h, 3 * scale, 3 * scale, 'F');
  // Vertical stem peg
  doc.rect(x - 6 * scale, y - 85 * scale, 12 * scale, 26 * scale, 'F');

  // Body H shape
  const bodyW = 74 * scale;
  const bodyH = 74 * scale;
  doc.roundedRect(x - bodyW / 2, y - 35 * scale, bodyW, bodyH, 4 * scale, 4 * scale, 'F');

  // Cutouts to make it H and central seed
  // Center cut
  doc.setFillColor(71, 92, 53);
  doc.triangle(
    x, y - 12 * scale,
    x - 16 * scale, y + 10 * scale,
    x + 16 * scale, y + 10 * scale,
    'F'
  );
  // Bottom cutout
  doc.rect(x - 12 * scale, y + 20 * scale, 24 * scale, 20 * scale, 'F');
}

// PAGE 1 - Cover
drawGreenSlide();
// Left chili jar mockup block
doc.setFillColor(45, 20, 10);
doc.rect(0, 0, 360, 540, 'F');
doc.setTextColor(255, 255, 255);
doc.setFont('helvetica', 'bold');
doc.setFontSize(20);
doc.text('HANDCRAFTED CHILI OIL', 180, 260, { align: 'center' });
doc.setFontSize(12);
doc.setFont('helvetica', 'normal');
doc.setTextColor(220, 180, 140);
doc.text('HAFLONG, DIMA HASAO', 180, 290, { align: 'center' });

// Right side
drawLogoSymbol(660, 210, 1.3);
doc.setTextColor(242, 106, 33); // orange
doc.setFont('helvetica', 'bold');
doc.setFontSize(54);
doc.text('Hill Zing', 660, 340, { align: 'center' });

doc.setTextColor(248, 247, 243);
doc.setFont('helvetica', 'normal');
doc.setFontSize(18);
doc.text('From the Hill that gives you Zing', 660, 385, { align: 'center' });

// PAGE 2 - Overview
doc.addPage([960, 540], 'landscape');
drawLightSlide();

doc.setDrawColor(200, 200, 190);
doc.line(60, 230, 900, 230);

// Visual header blocks
const thumbs = ['Hill Zing Classic Jar', 'Chilli & Chutney Line', 'Spicy Shrimp Chutney', 'Authentic Crushed King Chili'];
thumbs.forEach((t, i) => {
  doc.setFillColor(71, 92, 53);
  doc.rect(60 + i * 215, 40, 200, 160, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(t, 160 + i * 215, 125, { align: 'center', maxWidth: 170 });
});

// Brand name & Tagline
doc.setTextColor(50, 50, 50);
doc.setFontSize(14);
doc.setFont('helvetica', 'bold');
doc.text('Brand Name', 60, 270);
doc.setFontSize(22);
doc.setTextColor(20, 20, 20);
doc.text('Hill Zing', 60, 305);

doc.setFontSize(14);
doc.setTextColor(50, 50, 50);
doc.text('Tagline', 60, 370);
doc.setFontSize(18);
doc.setTextColor(242, 106, 33);
doc.text('From the Hill that gives you Zing', 60, 405);

// Overview text
doc.setFontSize(14);
doc.setTextColor(50, 50, 50);
doc.setFont('helvetica', 'bold');
doc.text('Overview', 480, 270);

doc.setFont('helvetica', 'normal');
doc.setFontSize(14);
doc.setTextColor(60, 60, 60);
const overviewText = 'Hill Zing is a pickle brand hailing from the scenic hills of Haflong, bringing the handcrafted flavors of Northeast India to every jar. Each batch is small, carefully made, and packed with authentic taste — from fiery King Chili to flavor-rich Prawn, Anchovy, Chicken, Mixed Vegetable, and Chili pickles.\n\nBy sourcing ingredients from local farms, Hill Zing not only ensures freshness and quality but also supports the hard work of regional farmers, delivering pure, artisanal goodness with every bite.';
doc.text(overviewText, 480, 305, { maxWidth: 420, lineHeightFactor: 1.4 });

// Page 3 - Moodboard
doc.addPage([960, 540], 'landscape');
drawGreenSlide();

doc.setFont('helvetica', 'bold');
doc.setFontSize(38);
doc.setTextColor(255, 255, 255);
doc.text('Moodboard', 480, 70, { align: 'center' });

doc.setDrawColor(255, 255, 255);
doc.setLineDash([4, 4], 0);

const moodItems = [
  { left: 'Shamtho (Traditional Pestle)', right: 'Design Pattern (Handwoven Dimasa Motif)' },
  { left: 'Shamtho (Stone Grinder)', right: 'Hill (Haflong Scenic Ridges)' },
  { left: 'Dikhangkra (Cane Harvest Basket)', right: 'Bhut jolokia (King Chili / Ghost Pepper)' }
];

moodItems.forEach((m, idx) => {
  const y = 140 + idx * 110;
  doc.line(80, y, 880, y);
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(240, 240, 230);
  doc.text(m.left, 100, y + 55);

  doc.text(m.right, 500, y + 55);
});
doc.setLineDash([]); // reset

// Page 4 - Logo Exploration
doc.addPage([960, 540], 'landscape');
drawLightSlide();

doc.setFont('helvetica', 'bold');
doc.setFontSize(28);
doc.setTextColor(40, 40, 40);
doc.text('Logo Exploration', 480, 480, { align: 'center' });

// Draw 4 distinct explorations
const explorations = [
  { label: 'Option A: Botanical Emblem', bg: [230, 240, 220] },
  { label: 'Option B: Yellow Market Badge', bg: [247, 212, 70] },
  { label: 'Option C: Jar Monogram', bg: [210, 225, 205] },
  { label: 'Option D: Selected Brandmark', bg: [255, 240, 230] }
];

explorations.forEach((exp, i) => {
  const x = 70 + i * 215;
  doc.setFillColor(...exp.bg);
  doc.roundedRect(x, 100, 200, 260, 8, 8, 'F');
  
  doc.setTextColor(50, 50, 50);
  doc.setFontSize(12);
  doc.text(exp.label, x + 100, 390, { align: 'center', maxWidth: 190 });
  
  if (i === 3) {
    drawLogoSymbol(x + 100, 210, 1.1);
    doc.setTextColor(242, 106, 33);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Hill Zing', x + 100, 290, { align: 'center' });
  } else {
    doc.setFontSize(18);
    doc.setTextColor(50, 70, 40);
    doc.text('Hill Zing', x + 100, 230, { align: 'center' });
  }
});

// Page 5 - Logo Anatomy
doc.addPage([960, 540], 'landscape');
drawGreenSlide();

doc.setFont('helvetica', 'bold');
doc.setFontSize(40);
doc.setTextColor(255, 255, 255);
doc.text('Logo', 520, 85);

// Big logo on left
drawLogoSymbol(280, 270, 2.2);

// Annotations
const callouts = [
  'It represents the stem as well as the lid',
  'It resembles the body of chili as well as the letter H',
  'The overall shape creates the look of a pickle jar',
  'The central triangle represents the seed as well as the Hill/Zing',
  'the color orange to indicate spice level'
];

doc.setFont('helvetica', 'normal');
doc.setFontSize(15);
doc.setTextColor(240, 240, 235);
doc.setDrawColor(255, 255, 255);
doc.setLineDash([3, 3], 0);

callouts.forEach((c, idx) => {
  const y = 140 + idx * 68;
  doc.line(420, y - 5, 880, y - 5);
  doc.text(c, 520, y + 25);
});
doc.setLineDash([]);

// Page 6 - Illustrations
doc.addPage([960, 540], 'landscape');
drawLightSlide();

doc.setFont('helvetica', 'bold');
doc.setFontSize(28);
doc.setTextColor(40, 40, 40);
doc.text('Illustrations', 480, 485, { align: 'center' });

// 3 product mockups
const illCards = [
  { title: 'Artisanal Cucumber & Dill Pickle Jar', sub: 'Traditional glass packaging' },
  { title: 'King Chilli Reserve Batch', sub: 'Single-origin Haflong chili oil' },
  { title: 'Local Harvest Illustration Label', sub: 'Haflong farmer picking fresh peppers' }
];

illCards.forEach((c, idx) => {
  const x = 70 + idx * 285;
  doc.setFillColor(240, 238, 232);
  doc.roundedRect(x, 70, 260, 360, 6, 6, 'F');
  
  doc.setFillColor(71, 92, 53);
  doc.circle(x + 130, 200, 60, 'F');
  
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 30, 30);
  doc.text(c.title, x + 130, 320, { align: 'center', maxWidth: 220 });
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(100, 100, 100);
  doc.text(c.sub, x + 130, 365, { align: 'center', maxWidth: 220 });
});

// Page 7 - Packaging
doc.addPage([960, 540], 'landscape');
drawLightSlide();

doc.setFont('helvetica', 'bold');
doc.setFontSize(28);
doc.setTextColor(40, 40, 40);
doc.text('Packaging', 480, 490, { align: 'center' });

// Labels on left
const flavours = [
  { name: 'SWEET & SOUR', color: [160, 190, 140] },
  { name: 'ORIGINAL FLAVOR', color: [60, 95, 50] },
  { name: 'GARLIC FLAVOR', color: [225, 195, 85] }
];
flavours.forEach((f, idx) => {
  const y = 60 + idx * 115;
  doc.setFillColor(...f.color);
  doc.roundedRect(70, y, 260, 90, 4, 4, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Hill Zing', 110, y + 40);
  doc.setFontSize(10);
  doc.text(f.name, 110, y + 60);
});

// Flat wrap on right
doc.setFillColor(210, 230, 215);
doc.roundedRect(380, 60, 510, 380, 8, 8, 'F');
doc.setTextColor(40, 70, 40);
doc.setFontSize(22);
doc.text('Hill Zing - Chillie Pickle', 635, 180, { align: 'center' });
doc.setFontSize(14);
doc.text('Haflong Organic Pickling Atelier', 635, 220, { align: 'center' });

// Page 8 - The end
doc.addPage([960, 540], 'landscape');
// Top torn banner
doc.setFillColor(71, 92, 53);
doc.rect(0, 0, 960, 100, 'F');
// Main off-white
doc.setFillColor(248, 245, 235);
doc.rect(0, 100, 960, 440, 'F');

doc.setTextColor(40, 30, 20);
doc.setFont('helvetica', 'bold');
doc.setFontSize(54);
doc.text('The end', 480, 270, { align: 'center' });

doc.setFont('helvetica', 'normal');
doc.setFontSize(18);
doc.setTextColor(80, 70, 60);
doc.text('lokhonathkemprai17@gmail.com', 480, 330, { align: 'center' });
doc.text('+91 80111 48550', 480, 365, { align: 'center' });

const pdfBuffer = doc.output('arraybuffer');
fs.writeFileSync(path.join(process.cwd(), 'public', 'hill-zing-brand-presentation.pdf'), Buffer.from(pdfBuffer));
console.log('Successfully generated public/hill-zing-brand-presentation.pdf');
