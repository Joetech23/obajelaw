"use client";

import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { DocumentFormData } from "@/types";
import AmountSection from "./AmountSection";
import LocationSelect from "./LocationSelect";
import Button from "@/components/ui/Button";

const schema = z.object({
  assignorName: z.string().min(2, "Assignor name is required"),
  assigneeName: z.string().min(2, "Assignee name is required"),
  assignorAddress: z.string().min(5, "Assignor address is required"),
  assigneeAddress: z.string().min(5, "Assignee address is required"),
  landPlots: z.string().min(1, "Number of plots is required"),
  landDimensions: z.string().min(1, "Land dimensions are required"),
  amountNaira: z.number().positive("Amount must be greater than zero"),
  landState: z.string().min(1, "Please select a state"),
  landLga: z.string().min(1, "Please select an LGA"),
  landSpecificArea: z.string().min(2, "Please enter the specific area"),
  dateDay: z.string().min(1, "Day is required"),
  dateMonth: z.string().min(1, "Month is required"),
  dateYear: z.string().min(4, "Year is required"),
});

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
const YEARS = Array.from({ length: 10 }, (_, i) => String(new Date().getFullYear() - 1 + i));

export default function DocumentForm() {
  const router = useRouter();

  const methods = useForm<DocumentFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      assignorName: "",
      assigneeName: "",
      assignorAddress: "",
      assigneeAddress: "",
      landPlots: "",
      landDimensions: "",
      amountNaira: undefined,
      landState: "",
      landLga: "",
      landSpecificArea: "",
      dateDay: String(new Date().getDate()).padStart(2, "0"),
      dateMonth: MONTHS[new Date().getMonth()],
      dateYear: String(new Date().getFullYear()),
    },
  });

  // Restore saved data if coming back from preview
  useEffect(() => {
    const saved = sessionStorage.getItem("documentFormData");
    if (saved) {
      try {
        const data = JSON.parse(saved) as DocumentFormData;
        methods.reset(data);
      } catch {
        // ignore
      }
    }
  }, [methods]);

  function onSubmit(data: DocumentFormData) {
    sessionStorage.setItem("documentFormData", JSON.stringify(data));
    router.push("/preview");
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-8">

        {/* ── ASSIGNOR ── */}
        <div className="section-card">
          <h2 className="section-heading">Assignor Details</h2>
          <div className="space-y-6">
            <div>
              <label className="field-label">Assignor Full Name</label>
              <input
                type="text"
                {...methods.register("assignorName")}
                className="field-input"
                placeholder="e.g. Gabriel O. Paul"
              />
              {methods.formState.errors.assignorName && (
                <p className="field-error">{methods.formState.errors.assignorName.message}</p>
              )}
            </div>
            <div>
              <label className="field-label">Assignor Address</label>
              <input
                type="text"
                {...methods.register("assignorAddress")}
                className="field-input"
                placeholder="e.g. Abejukolo, Egume, Dekina L.G.A, Kogi State"
              />
              {methods.formState.errors.assignorAddress && (
                <p className="field-error">{methods.formState.errors.assignorAddress.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* ── ASSIGNEE ── */}
        <div className="section-card">
          <h2 className="section-heading">Assignee Details</h2>
          <div className="space-y-6">
            <div>
              <label className="field-label">Assignee Full Name</label>
              <input
                type="text"
                {...methods.register("assigneeName")}
                className="field-input"
                placeholder="e.g. Ogbadu Adejoh"
              />
              {methods.formState.errors.assigneeName && (
                <p className="field-error">{methods.formState.errors.assigneeName.message}</p>
              )}
            </div>
            <div>
              <label className="field-label">Assignee Address</label>
              <input
                type="text"
                {...methods.register("assigneeAddress")}
                className="field-input"
                placeholder="e.g. Anyigba, Dekina L.G.A, Kogi State"
              />
              {methods.formState.errors.assigneeAddress && (
                <p className="field-error">{methods.formState.errors.assigneeAddress.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* ── LAND DETAILS ── */}
        <div className="section-card">
          <h2 className="section-heading">Land Details</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="field-label">Number of Plots</label>
                <input
                  type="text"
                  {...methods.register("landPlots")}
                  className="field-input"
                  placeholder="e.g. 10"
                />
                {methods.formState.errors.landPlots && (
                  <p className="field-error">{methods.formState.errors.landPlots.message}</p>
                )}
              </div>
              <div>
                <label className="field-label">Dimensions (ft)</label>
                <input
                  type="text"
                  {...methods.register("landDimensions")}
                  className="field-input"
                  placeholder="e.g. 100ft x 100ft"
                />
                {methods.formState.errors.landDimensions && (
                  <p className="field-error">{methods.formState.errors.landDimensions.message}</p>
                )}
              </div>
            </div>

            {/* Land Location */}
            <div className="pt-2">
              <h3 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-gold rounded-full inline-block"></span>
                Land Location
              </h3>
              <LocationSelect />
            </div>
          </div>
        </div>

        {/* ── AMOUNT ── */}
        <AmountSection />

        {/* ── DATE ── */}
        <div className="section-card">
          <h2 className="section-heading">Agreement Date</h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="field-label">Day</label>
              <select
                {...methods.register("dateDay")}
                className="field-input bg-white"
              >
                {DAYS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Month</label>
              <select
                {...methods.register("dateMonth")}
                className="field-input bg-white"
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Year</label>
              <select
                {...methods.register("dateYear")}
                className="field-input bg-white"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* ── SUBMIT ── */}
        <div className="flex justify-end pt-2 pb-8">
          <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto px-16">
            Preview Document →
          </Button>
        </div>

      </form>
    </FormProvider>
  );
}
