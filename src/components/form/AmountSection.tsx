"use client";

import { useFormContext } from "react-hook-form";
import { useState } from "react";
import { nairaToWords } from "@/lib/nairaToWords";
import type { DocumentFormData } from "@/types";

export default function AmountSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<DocumentFormData>();

  const [words, setWords] = useState("");

  return (
    <div className="section-card">
      <h2 className="section-heading">Amount</h2>
      <div className="space-y-4">
        <div>
          <label className="field-label">
            Land Amount (₦) in Naira
          </label>
          <input
            type="number"
            min="1"
            step="0.01"
            {...register("amountNaira", {
              valueAsNumber: true,
              onChange: (e) => {
                const val = parseFloat(e.target.value);
                setWords(isNaN(val) || val <= 0 ? "" : nairaToWords(val));
              },
            })}
            className="field-input"
            placeholder="e.g. 200000"
          />
          {errors.amountNaira && (
            <p className="field-error">{errors.amountNaira.message}</p>
          )}
        </div>

        {words && (
          <div className="rounded-xl border-2 border-gold bg-gold-lighter/30 px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark mb-1">
              In Words
            </p>
            <p className="text-lg font-semibold text-navy">{words}</p>
          </div>
        )}
      </div>
    </div>
  );
}
