"use client";

import { buildDocumentHtml } from "@/lib/templateBuilder";
import type { DocumentFormData } from "@/types";

interface Props {
  data: DocumentFormData;
}

// A4 at 96 dpi = 794 × 1123 px
const DEED_STYLES = `
/* ── Wrapper (screen view) ── */
#deed-document-wrapper {
  background: #d1d5db;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

/* deed-pdf-mode not needed — PDF renders each page individually */

/* ── Every page is a white A4 card ── */
.deed-page {
  width: 794px;
  min-height: 1123px;
  background: #ffffff;
  position: relative;
  font-family: "Times New Roman", Times, serif;
  font-size: 16px;
  color: #000;
  box-shadow: 0 4px 20px rgba(0,0,0,0.25);
  overflow: hidden;
}

.deed-page-break { display: none; }

/* ══════════════════════════════════
   PAGE 1 — COVER
══════════════════════════════════ */
.deed-cover-page {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 16px;
  min-height: 1123px;
  box-sizing: border-box;
}

/* Outer thick border */
.deed-border-outer {
  flex: 1;
  border: 9px solid #111;
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 1059px;
  box-sizing: border-box;
}

/* Ornament top / bottom strips */
.deed-ornament-top,
.deed-ornament-bottom {
  background: #111;
  color: #fff;
  font-size: 9px;
  line-height: 16px;
  height: 16px;
  text-align: center;
  overflow: hidden;
  white-space: nowrap;
  flex-shrink: 0;
}

/* Side strips + content row */
.deed-ornament-sides {
  display: flex;
  flex: 1;
  min-height: 0;
}

.deed-ornament-left,
.deed-ornament-right {
  background: #111;
  color: #fff;
  font-size: 9px;
  width: 16px;
  flex-shrink: 0;
  overflow: hidden;
  writing-mode: vertical-rl;
  text-align: center;
  white-space: nowrap;
  letter-spacing: 3px;
}

/* Inner content area */
.deed-cover-inner {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 44px 36px 28px;
  text-align: center;
  background: #fff;
  position: relative;
  min-width: 0;
}

/* Thin inner border — use explicit sides, NOT inset (html2canvas compat) */
.deed-inner-border {
  position: absolute;
  top: 10px;
  right: 10px;
  bottom: 10px;
  left: 10px;
  border: 1.5px solid #111;
  pointer-events: none;
}

.cover-title {
  font-size: 26px;
  font-weight: bold;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin: 8px 0 28px;
}

.cover-between {
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 1px;
  margin: 0 0 14px;
}

.cover-party-name {
  font-size: 30px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
  line-height: 1.2;
  margin: 0 0 4px;
}

.cover-party-role {
  font-size: 13px;
  font-weight: bold;
  margin: 0 0 16px;
}

.cover-and {
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 1px;
  margin: 0 0 16px;
}

.cover-dated {
  font-size: 14px;
  font-style: italic;
  font-weight: bold;
  margin: 22px 0 26px;
}

.cover-preparer {
  font-size: 12px;
  text-align: left;
  line-height: 1.75;
  border: 1px solid #aaa;
  padding: 12px 16px;
  align-self: flex-end;
  margin-right: 10px;
}

.cover-preparer p { margin: 0; }

/* ══════════════════════════════════
   BODY PAGES (2, 3, 4)
══════════════════════════════════ */
.deed-body-page {
  padding: 66px 66px 54px;
  box-sizing: border-box;
}

.body-opening {
  font-size: 16px;
  margin: 0 0 20px;
  line-height: 1.9;
  text-align: justify;
}

.fill-line {
  display: inline-block;
  border-bottom: 1px solid #000;
  vertical-align: bottom;
  min-width: 90px;
}

.body-heading-bold {
  font-size: 16px;
  font-weight: bold;
  text-decoration: underline;
  margin: 0 0 12px;
}

.body-numbered-list {
  margin: 0 0 16px;
  padding-left: 0;
  list-style: none;
  counter-reset: clause-counter;
}

.body-numbered-list li {
  font-size: 16px;
  margin: 0 0 16px;
  text-align: justify;
  line-height: 1.85;
  padding-left: 36px;
  position: relative;
  counter-increment: clause-counter;
}

.body-numbered-list li::before {
  content: counter(clause-counter) ".";
  position: absolute;
  left: 10px;
  top: 0;
}

/* ══════════════════════════════════
   PAGE 3 — WITNESSETH + SCHEDULE
══════════════════════════════════ */
.witnesseth-heading {
  font-size: 17px;
  font-weight: bold;
  text-transform: uppercase;
  text-decoration: underline;
  margin: 0 0 18px;
  letter-spacing: 0.5px;
}

.schedule-block { margin: 18px 0 14px; }

.schedule-rule {
  border: none;
  border-top: 2.5px solid #000;
  margin: 6px 0;
}

.schedule-title {
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  text-transform: uppercase;
  margin: 6px 0;
  letter-spacing: 1px;
}

.schedule-body {
  font-size: 16px;
  text-align: justify;
  line-height: 1.85;
  margin: 6px 0;
}

.in-witness-para {
  font-size: 16px;
  margin-top: 18px;
  line-height: 1.85;
}

/* ══════════════════════════════════
   PAGE 4 — SIGNATURES
══════════════════════════════════ */
.sig-section {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 32px;
  gap: 20px;
}

.sig-left { flex: 1; }

.sig-sealed-label {
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.sig-right {
  flex: 0 0 190px;
  text-align: center;
}

.sig-line-right {
  border-top: 1.5px solid #000;
  width: 100%;
  margin: 28px 0 4px;
}

.sig-name-right {
  font-size: 14px;
  font-weight: bold;
  text-transform: uppercase;
  text-align: center;
  letter-spacing: 0.5px;
  margin: 0;
}

.witness-block { margin-top: 20px; }

.witness-label {
  font-size: 14px;
  margin: 0 0 2px;
}

.witness-field {
  font-size: 14px;
  line-height: 2.5;
  margin: 0;
}

.witness-line {
  display: inline-block;
  border-bottom: 1px solid #444;
  vertical-align: bottom;
  margin-left: 3px;
}
.witness-line.long  { width: 210px; }
.witness-line.med   { width: 170px; }
.witness-line.full  { width: 280px; }

/* ══════════════════════════════════
   PAGE NUMBERS
══════════════════════════════════ */
.body-page-number {
  position: absolute;
  bottom: 24px;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 13px;
  color: #333;
}

/* ══════════════════════════════════
   PRINT (Ctrl+P)
══════════════════════════════════ */
@media print {
  #deed-document-wrapper {
    background: none;
    padding: 0;
    gap: 0;
    display: block;
  }
  .deed-page {
    box-shadow: none;
    page-break-after: always;
    width: 100%;
  }
  .deed-page-break { display: none; }
}
`;

function orn(count: number) {
  return Array(count).fill("❊").join(" ");
}

export default function DocumentPreview({ data }: Props) {
  const html = buildDocumentHtml(data);
  const ornStr = orn(60);

  const filledHtml = html
    .replace(/\{\{ORN_TOP\}\}/g, ornStr)
    .replace(/\{\{ORN_BOTTOM\}\}/g, ornStr)
    .replace(/\{\{ORN_LEFT\}\}/g, ornStr)
    .replace(/\{\{ORN_RIGHT\}\}/g, ornStr);

  return (
    <div id="deed-document-wrapper">
      <style>{DEED_STYLES}</style>
      <div dangerouslySetInnerHTML={{ __html: filledHtml }} />
    </div>
  );
}
