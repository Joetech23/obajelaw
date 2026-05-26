"use client";

import { useFormContext } from "react-hook-form";
import { useState, useEffect } from "react";
import { NIGERIAN_STATES, STATE_LGA_MAP } from "@/data/nigerianStatesLgas";
import type { DocumentFormData } from "@/types";

export default function LocationSelect() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<DocumentFormData>();

  const selectedState = watch("landState");
  const [lgas, setLgas] = useState<string[]>([]);

  useEffect(() => {
    if (selectedState && STATE_LGA_MAP[selectedState]) {
      setLgas(STATE_LGA_MAP[selectedState]);
      setValue("landLga", "");
    } else {
      setLgas([]);
    }
  }, [selectedState, setValue]);

  return (
    <div className="space-y-6">
      {/* State */}
      <div>
        <label className="field-label">State</label>
        <select
          {...register("landState")}
          className="field-input bg-white"
          defaultValue=""
        >
          <option value="" disabled>
            — Select State —
          </option>
          {NIGERIAN_STATES.map((s) => (
            <option key={s.name} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
        {errors.landState && (
          <p className="field-error">{errors.landState.message}</p>
        )}
      </div>

      {/* LGA */}
      <div>
        <label className="field-label">Local Government Area</label>
        <select
          {...register("landLga")}
          className="field-input bg-white"
          defaultValue=""
          disabled={!selectedState || lgas.length === 0}
        >
          <option value="" disabled>
            {selectedState ? "— Select LGA —" : "— Select a state first —"}
          </option>
          {lgas.map((lga) => (
            <option key={lga} value={lga}>
              {lga}
            </option>
          ))}
        </select>
        {errors.landLga && (
          <p className="field-error">{errors.landLga.message}</p>
        )}
      </div>

      {/* Specific Area */}
      <div>
        <label className="field-label">Specific Area / Community</label>
        <input
          type="text"
          {...register("landSpecificArea")}
          className="field-input"
          placeholder="e.g. Abejukolo, Egume"
        />
        {errors.landSpecificArea && (
          <p className="field-error">{errors.landSpecificArea.message}</p>
        )}
      </div>
    </div>
  );
}
