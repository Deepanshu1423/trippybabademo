import type { TravelPackage } from '@/types';
import { currency, formatDate } from '@/lib/utils';

export type TripDownloadOptions = {
  format?: 'text' | 'pdf';
  kind?: 'itinerary' | 'stays';
  departure?: string;
  occupancy?: string;
  edition?: string;
};

export type TripDownloadDocument = { filename: string; blob: Blob };

type DocumentBlock = { text: string; heading?: boolean; title?: boolean };

const accommodationTerms = /accommodat|hotel|hostel|homestay|resort|camp|\bstay|room|houseboat|lodg|tent|overnight/i;
const demoNotice = 'DEMO DOCUMENT - NOT A BOOKING CONFIRMATION. Prices, availability, accommodation and inclusions are sample data. Confirm the final details in a written quote. No payments or bookings are processed.';

function selectedDeparture(trip: TravelPackage, departure?: string) {
  const value = departure || trip.departures[0]?.date;
  if (!value) return 'To be confirmed';
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(value).getTime()) ? formatDate(value) : value;
}

function documentBlocks(trip: TravelPackage, options: TripDownloadOptions): DocumentBlock[] {
  const stays = options.kind === 'stays';
  const blocks: DocumentBlock[] = [
    { text: `TRIPPYBABA - ${stays ? 'SAMPLE STAYS' : 'SAMPLE ITINERARY'}`, heading: true },
    { text: trip.title, title: true },
    { text: 'PAY LESS TRAVEL MORE' },
    { text: demoNotice },
    { text: 'YOUR SELECTED TRIP', heading: true },
    { text: `Destination: ${trip.destination}\nRoute: ${trip.start} to ${trip.end}\nDuration: ${Math.max(0, trip.duration - 1)} nights / ${trip.duration} days\nSample starting price: ${currency(trip.price)} per person\nPreferred sample departure: ${selectedDeparture(trip, options.departure)}\nRoom occupancy: ${options.occupancy || 'To be confirmed'}\nTrip edition: ${options.edition || 'To be confirmed'}` },
  ];

  if (stays) {
    const stayInclusions = trip.inclusions.filter(item => accommodationTerms.test(item));
    const stayNotes = trip.itinerary.filter(day => accommodationTerms.test(`${day.title} ${day.description}`));
    blocks.push(
      { text: 'ACCOMMODATION INFORMATION', heading: true },
      { text: 'Hotel and property names, addresses, room categories and confirmed stay allocations are not provided in this sample package. Ask for the final accommodation list in your written quote.' },
      { text: 'Accommodation details supplied with this package', heading: true },
      { text: stayInclusions.length ? stayInclusions.map(item => `- ${item}`).join('\n') : 'No accommodation-specific inclusions have been supplied. The stay type and sharing arrangement require confirmation.' },
    );
    if (stayNotes.length) {
      blocks.push({ text: 'Accommodation-related itinerary notes', heading: true });
      for (const day of stayNotes) blocks.push({ text: `DAY ${String(day.day).padStart(2, '0')}: ${day.title}`, heading: true }, { text: day.description });
    }
    blocks.push({ text: 'The selected room occupancy is a preference only. The sample estimate, accommodation and any upgrade must be confirmed in your written quote; this document confirms no room reservation.' });
  } else {
    blocks.push({ text: 'TRIP OVERVIEW', heading: true }, { text: trip.description });
    if (trip.highlights.length) blocks.push({ text: 'HIGHLIGHTS', heading: true }, { text: trip.highlights.map(item => `- ${item}`).join('\n') });
    blocks.push({ text: 'YOUR DAY-BY-DAY ITINERARY', heading: true });
    if (!trip.itinerary.length) blocks.push({ text: 'A day-by-day itinerary has not been supplied. Request the confirmed itinerary in your written quote.' });
    for (const day of trip.itinerary) blocks.push({ text: `DAY ${String(day.day).padStart(2, '0')}: ${day.title}`, heading: true }, { text: day.description });
  }

  blocks.push(
    { text: 'PACKAGE INCLUSIONS (SAMPLE)', heading: true },
    { text: trip.inclusions.length ? trip.inclusions.map(item => `- ${item}`).join('\n') : 'Inclusions require confirmation in the final written quote.' },
    { text: 'PACKAGE EXCLUSIONS (SAMPLE)', heading: true },
    { text: trip.exclusions.length ? trip.exclusions.map(item => `- ${item}`).join('\n') : 'Exclusions require confirmation in the final written quote.' },
    { text: 'PAYMENTS & CANCELLATIONS', heading: true },
    { text: 'Deposit schedules, applicable taxes, cancellation fees and refund timelines are not confirmed by this demo. Confirm all terms, conditions and availability in a final written quote before a real booking.' },
  );
  if (!stays) blocks.push({ text: 'THINGS TO CARRY', heading: true }, { text: 'Photo ID, travel documents, comfortable footwear, weather-appropriate layers, a refillable bottle and personal medication. Confirm any destination-specific requirements with your travel planner.' });
  return blocks;
}

function ascii(text: string) {
  return text.replace(/\r\n?/g, '\n').replace(/\t/g, ' ').replace(/\u20b9/g, 'INR ').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2010-\u2015\u2212]/g, '-').replace(/\u2026/g, '...').replace(/[\u2022\u00b7]/g, '-')
    .replace(/\u00a0/g, ' ').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7e\n]/g, '?');
}

// Standard Helvetica glyph widths (ASCII 32-126), in thousandths of an em.
const helveticaWidths = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const helveticaBoldWidths = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];

function wrap(text: string, size: number, bold: boolean, maxWidth: number) {
  const widths = bold ? helveticaBoldWidths : helveticaWidths;
  const width = (value: string) => Array.from(value).reduce((total, char) => total + (widths[char.charCodeAt(0) - 32] || 556) * size / 1000, 0);
  const lines: string[] = [];
  for (const paragraph of ascii(text).split('\n')) {
    let line = '';
    for (const word of paragraph.trim().split(/\s+/).filter(Boolean)) {
      if (width(line ? `${line} ${word}` : word) <= maxWidth) {
        line = line ? `${line} ${word}` : word;
        continue;
      }
      if (line) { lines.push(line); line = ''; }
      let remaining = word;
      while (width(remaining) > maxWidth) {
        let cut = 1;
        while (cut < remaining.length && width(remaining.slice(0, cut + 1)) <= maxWidth) cut++;
        lines.push(remaining.slice(0, cut));
        remaining = remaining.slice(cut);
      }
      line = remaining;
    }
    lines.push(line);
  }
  return lines;
}

function pdfLiteral(value: string) { return ascii(value).replace(/[\\()]/g, '\\$&'); }

function pdfDocument(trip: TravelPackage, blocks: DocumentBlock[], stays: boolean) {
  const pageWidth = 595.28, pageHeight = 841.89, margin = 48;
  const pages: string[][] = [[]];
  let y = 772;
  const pageBreak = () => { pages.push([]); y = 772; };
  const putText = (text: string, size: number, bold: boolean, x: number, baseline: number) => `BT /F${bold ? 2 : 1} ${size} Tf 1 0 0 1 ${x} ${baseline.toFixed(2)} Tm (${pdfLiteral(text)}) Tj ET`;
  for (const block of blocks) {
    const size = block.title ? 20 : block.heading ? 11 : 10;
    const leading = block.title ? 26 : block.heading ? 16 : 15;
    const bold = Boolean(block.title || block.heading);
    const before = block.title ? 3 : block.heading ? 12 : 0;
    const lines = wrap(block.text, size, bold, pageWidth - margin * 2);
    // Keep a heading with at least the first line following it.
    if (y - before - leading * Math.min(lines.length, 2) - (bold ? 15 : 0) < 70) pageBreak();
    y -= before;
    for (const line of lines) {
      if (y < 70) pageBreak();
      pages[pages.length - 1].push(`${bold ? '0 0.094 0.188' : '0.12 0.17 0.22'} rg\n${putText(line, size, bold, margin, y)}`);
      y -= leading;
    }
    y -= block.heading ? 4 : 10;
  }

  const objects: string[] = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ')}] >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  ];
  pages.forEach((commands, index) => {
    const header = `0 0.25 0.47 rg\n${putText('TRIPPYBABA', 10, true, margin, 805)}\n0.7 0.82 0.89 RG 0.7 w ${margin} 792 m ${pageWidth - margin} 792 l S`;
    const footer = `0.3 0.4 0.48 rg\n${putText('Sample document - no booking confirmed', 8, false, margin, 35)}\n${putText(`Page ${index + 1} of ${pages.length}`, 8, false, pageWidth - margin - 58, 35)}`;
    const stream = `${header}\n${commands.join('\n')}\n${footer}\n`;
    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + index * 2} 0 R >>`, `<< /Length ${stream.length} >>\nstream\n${stream}endstream`);
  });
  const infoId = objects.length + 1;
  objects.push(`<< /Title (${pdfLiteral(`${trip.title} - ${stays ? 'Sample stays' : 'Sample itinerary'}`)}) /Author (TrippyBaba) /Producer (TrippyBaba standalone PDF) >>`);
  let pdf = '%PDF-1.4\n%TrippyBaba sample travel document\n';
  const offsets = [0];
  objects.forEach((object, index) => { offsets.push(pdf.length); pdf += `${index + 1} 0 obj\n${object}\nendobj\n`; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info ${infoId} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Blob([pdf], { type: 'application/pdf' });
}

/** Creates a downloadable document without clicking, navigating or changing app state. */
export function downloadTripDocument(trip: TravelPackage, options: TripDownloadOptions = {}): TripDownloadDocument {
  const blocks = documentBlocks(trip, options);
  const kind = options.kind || 'itinerary';
  const slug = trip.slug.replace(/[^a-zA-Z0-9_.-]/g, '-') || 'trip';
  if (options.format === 'pdf') return { filename: `${slug}-${kind}.pdf`, blob: pdfDocument(trip, blocks, kind === 'stays') };
  return { filename: `${slug}-${kind}.txt`, blob: new Blob([`${blocks.map(block => block.text).join('\n\n')}\n`], { type: 'text/plain;charset=utf-8' }) };
}
