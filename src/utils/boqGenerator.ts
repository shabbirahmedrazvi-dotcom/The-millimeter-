import type { EstimateLineItem } from '../components/EstimateAndCallbackModals';
import type { PlacedModule } from '../components/RoomLayoutVisualizer';

export interface BoqPdfInput {
  refCode?: string;
  clientName?: string;
  phone?: string;
  city?: string;
  floorPlanName?: string;
  items: EstimateLineItem[];
  layoutSummary?: {
    roomName: string;
    modules: PlacedModule[];
    totalSqFt: number;
    indicativeAmount: number;
  };
}

export async function downloadPdfBoq(input: BoqPdfInput): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  let y = 48;

  // Header band
  doc.setFillColor(28, 27, 25);
  doc.rect(0, 0, pageW, 88, 'F');

  doc.setTextColor(181, 140, 82);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('RAZVI INTERIOR  ×  THE MILLIMETER CNC FACTORY', 40, 34);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(17);
  doc.text('Indicative Modular BOQ & Specification Estimate', 40, 58);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(210, 205, 198);
  doc.text(
    'HSR Layout Studio & CNC Factory (Bengaluru) · Ring Rd Experience Center (Gulbarga) · +91 84312 52002 · info@themillimeter.in',
    40,
    74
  );

  y = 112;
  doc.setTextColor(28, 27, 25);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(`Reference: ${input.refCode || `BOQ-${Date.now().toString().slice(-5)}`}`, 40, y);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleDateString('en-IN')}`, pageW - 160, y);

  y += 18;
  if (input.clientName || input.phone || input.city) {
    doc.text(
      `Client: ${input.clientName || 'Walk-in / Online'}   |   Phone: ${
        input.phone || 'Not provided'
      }   |   City: ${input.city || 'Bangalore / Gulbarga'}`,
      40,
      y
    );
    y += 16;
  }

  if (input.floorPlanName) {
    doc.setTextColor(158, 116, 64);
    doc.text(`Attached Floor Plan: ${input.floorPlanName}`, 40, y);
    doc.setTextColor(28, 27, 25);
    y += 18;
  }

  // Table Header
  y += 6;
  doc.setFillColor(247, 246, 243);
  doc.rect(40, y - 13, pageW - 80, 22, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('System / Module', 46, y);
  doc.text('Finish / Core Spec', 235, y);
  doc.text('Area (sq.ft)', 395, y);
  doc.text('Rate', 455, y);
  doc.text('Indicative', 505, y);
  y += 18;

  let grandTotal = 0;
  let totalArea = 0;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);

  if (input.items.length > 0) {
    for (const line of input.items) {
      const swatch = line.item.finishes[line.swatchIndex] || line.item.finishes[0];
      const lineTotal = line.item.ratePerSqFt * line.areaSqFt;
      grandTotal += lineTotal;
      totalArea += line.areaSqFt;

      if (y > 740) {
        doc.addPage();
        y = 50;
      }

      doc.text(line.item.name.slice(0, 34), 46, y);
      doc.text(`${swatch.name} · ${line.item.coreMaterial}`.slice(0, 28), 235, y);
      doc.text(String(line.areaSqFt), 405, y);
      doc.text(`INR ${line.item.ratePerSqFt}`, 455, y);
      doc.text(`INR ${lineTotal.toLocaleString('en-IN')}`, 505, y);
      y += 16;
    }
  } else if (input.layoutSummary && input.layoutSummary.modules.length > 0) {
    for (const mod of input.layoutSummary.modules) {
      const effW = mod.rotation === 90 || mod.rotation === 270 ? mod.depthMm : mod.widthMm;
      const area = Math.max(4, Math.round((effW * mod.heightMm) / 92903));
      const rate = Math.min(1190, mod.ratePerSqFt);
      const lineTotal = area * rate;
      grandTotal += lineTotal;
      totalArea += area;

      if (y > 740) {
        doc.addPage();
        y = 50;
      }

      doc.text(mod.label.slice(0, 34), 46, y);
      doc.text(`${mod.widthMm}x${mod.depthMm}x${mod.heightMm} mm`, 235, y);
      doc.text(String(area), 405, y);
      doc.text(`INR ${rate}`, 455, y);
      doc.text(`INR ${lineTotal.toLocaleString('en-IN')}`, 505, y);
      y += 16;
    }
  }

  y += 8;
  doc.setDrawColor(181, 140, 82);
  doc.line(40, y, pageW - 40, y);
  y += 20;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`Total Estimated Elevation Area: ${totalArea} sq.ft`, 40, y);
  doc.text(
    `Indicative Estimate: INR ${grandTotal.toLocaleString('en-IN')}`,
    pageW - 235,
    y
  );

  y += 22;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(95, 90, 84);
  doc.text(
    'Note: All indicative unit rates are kept below INR 1,200/sq.ft. Final project quotation, hardware brand selection,',
    40,
    y
  );
  doc.text(
    'and civil/MEP scope are finalized privately after a laser site visit and studio discussion.',
    40,
    y + 13
  );

  doc.save(`${input.refCode || 'Razvi-Millimeter-BOQ'}.pdf`);
}

export interface HardwareSummary {
  totalPanels: number;
  hingeCount: number;
  drawerRunners: number;
  edgeBandingMeters: number;
}

export function computeCutListStats(modules: PlacedModule[]): HardwareSummary {
  let totalPanels = 0;
  let hingeCount = 0;
  let drawerRunners = 0;
  let edgeBandingMeters = 0;

  for (const mod of modules) {
    const isWardrobe = mod.typeId.includes('wardrobe') || mod.heightMm >= 1800;
    const isDrawer = mod.typeId.includes('drawer') || mod.typeId.includes('vanity');
    totalPanels += isWardrobe ? 8 : 6;
    hingeCount += isDrawer ? 0 : mod.widthMm > 900 ? 6 : 4;
    drawerRunners += isDrawer ? 3 : isWardrobe ? 2 : 1;
    edgeBandingMeters += Math.round(((mod.widthMm + mod.depthMm) * 4 + mod.heightMm * 4) / 1000);
  }

  return { totalPanels, hingeCount, drawerRunners, edgeBandingMeters };
}

export function downloadCutListCsv(roomName: string, modules: PlacedModule[]) {
  const header = [
    'Unit #',
    'Module Name',
    'Width (mm)',
    'Depth (mm)',
    'Height (mm)',
    'Rotation (deg)',
    'Carcass Panels (18mm)',
    '8mm Back Panel',
    '35mm Hinge Cups',
    'Soft-Close Runners (Pairs)',
    'Indicative Rate (INR/sq.ft)',
  ].join(',');

  const rows = modules.map((mod, idx) => {
    const isWardrobe = mod.typeId.includes('wardrobe') || mod.heightMm >= 1800;
    const isDrawer = mod.typeId.includes('drawer') || mod.typeId.includes('vanity');
    const panels = isWardrobe ? 8 : 6;
    const hinges = isDrawer ? 0 : mod.widthMm > 900 ? 6 : 4;
    const runners = isDrawer ? 3 : isWardrobe ? 2 : 1;

    return [
      idx + 1,
      `"${mod.label.replace(/"/g, '""')}"`,
      mod.widthMm,
      mod.depthMm,
      mod.heightMm,
      mod.rotation,
      panels,
      1,
      hinges,
      runners,
      Math.min(1190, mod.ratePerSqFt),
    ].join(',');
  });

  const csv = [header, ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `the-Millimeter-CNC-CutList-${roomName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function buildWhatsAppQuoteUrl(params: {
  refCode?: string;
  clientName?: string;
  scope: string;
  totalSqFt?: number;
  indicativeTotal?: number;
  modulesCount?: number;
  dimensions?: string;
  details?: string;
  floorPlanName?: string;
  sharedLayoutUrl?: string;
}): string {
  const lines = [
    `Hello Razvi Interior x the Millimeter Architects,`,
    params.refCode ? `Ref: ${params.refCode}` : null,
    params.clientName ? `Name: ${params.clientName}` : null,
    `Scope: ${params.scope}`,
    params.dimensions ? `Dimensions: ${params.dimensions}` : null,
    params.modulesCount ? `Placed Modules: ${params.modulesCount} units` : null,
    params.totalSqFt ? `Estimated Area: ${params.totalSqFt} sq.ft` : null,
    params.indicativeTotal
      ? `Indicative Budget (below Rs 1,200/sq.ft): Rs ${params.indicativeTotal.toLocaleString('en-IN')}`
      : null,
    params.details ? `Details: ${params.details}` : null,
    params.floorPlanName ? `Floor Plan Ready: ${params.floorPlanName}` : null,
    params.sharedLayoutUrl ? `2D Shared Layout: ${params.sharedLayoutUrl}` : null,
    `Requesting an instant architectural consultation & site visit slots (Bangalore / Gulbarga).`,
  ].filter(Boolean);

  return `https://wa.me/918431252002?text=${encodeURIComponent(lines.join('\n'))}`;
}
