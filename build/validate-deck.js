const fs = require('fs');

const pptxPath = 'AIIMS_Guwahati_Website_Redesign_Case_Study.pptx';
const pdfPath = 'AIIMS_Guwahati_Website_Redesign_Case_Study.pdf';

const pptx = fs.readFileSync(pptxPath);
const pptxText = pptx.toString('latin1');
const slideFiles = [...new Set(pptxText.match(/ppt\/slides\/slide\d+\.xml/g) || [])];
const mediaFiles = [...new Set(pptxText.match(/ppt\/media\/[^"']+/g) || [])];

const pdf = fs.readFileSync(pdfPath);
const pdfText = pdf.toString('latin1');
const pageCount = (pdfText.match(/\/Type\s*\/Page[^s]/g) || []).length;
const mediaBoxes = (pdfText.match(/\/MediaBox\s*\[[^\]]+\]/g) || []);

console.log(JSON.stringify({
  pptx: { bytes: pptx.length, slides: slideFiles.length, media: mediaFiles.length },
  pdf: { bytes: pdf.length, pages: pageCount, mediaBoxes: mediaBoxes.slice(0, 2) },
}, null, 2));
