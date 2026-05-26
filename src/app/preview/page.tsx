"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DocumentPreview from "@/components/preview/DocumentPreview";
import ActionBar from "@/components/preview/ActionBar";
import type { DocumentFormData } from "@/types";

export default function PreviewPage() {
  const router = useRouter();
  const [data, setData] = useState<DocumentFormData | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = sessionStorage.getItem("documentFormData");
    if (!saved) {
      router.replace("/form");
      return;
    }
    try {
      setData(JSON.parse(saved));
    } catch {
      router.replace("/form");
    }
  }, [router]);

  if (!mounted || !data) {
    return (
      <div className="min-h-screen bg-[#f8f7f4] flex items-center justify-center">
        <div className="text-navy text-xl font-semibold">Loading document…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f7f4]">
      {/* Header */}
      <header className="bg-navy shadow-lg sticky top-0 z-10 print:hidden">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-gold text-2xl">⚖</span>
            <div>
              <p className="text-white font-bold text-lg leading-tight">Agbana, Obaje &amp; Co.</p>
              <p className="text-gold/80 text-sm">Legal Practitioners &amp; Consultants</p>
            </div>
          </div>
          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="text-gold/70 hover:text-gold text-sm font-medium transition-colors"
            >
              Sign Out
            </button>
          </form>
        </div>
      </header>

      {/* Progress */}
      <div className="bg-white border-b border-gray-200 shadow-sm print:hidden">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3 text-sm font-semibold">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-green-500 text-white text-xs font-bold">✓</span>
          <span className="text-gray-400">Fill Details</span>
          <span className="text-gray-300 mx-1">──────</span>
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-gold text-navy text-xs font-bold">2</span>
          <span className="text-navy">Preview Document</span>
          <span className="text-gray-300 mx-1">──────</span>
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-200 text-gray-400 text-xs font-bold">3</span>
          <span className="text-gray-400">Save / Share</span>
        </div>
      </div>

      {/* Title */}
      <div className="max-w-[794px] mx-auto px-4 pt-8 pb-4 print:hidden">
        <h1 className="text-3xl font-bold text-navy">Document Preview</h1>
        <p className="text-gray-500 mt-1 text-lg">
          Review the document carefully before saving or sending.
        </p>
      </div>

      {/* Action bar (top) */}
      <div className="print:hidden">
        <ActionBar data={data} />
      </div>

      {/* Document */}
      <div className="pb-4">
        <DocumentPreview data={data} />
      </div>

      {/* Action bar (bottom) */}
      <div className="print:hidden">
        <ActionBar data={data} />
      </div>
    </div>
  );
}
