import DocumentForm from "@/components/form/DocumentForm";

export default function FormPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f4]">
      {/* Header */}
      <header className="bg-navy shadow-lg sticky top-0 z-10">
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

      {/* Progress indicator */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3 text-sm font-semibold">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-gold text-navy text-xs font-bold">1</span>
          <span className="text-navy">Fill Details</span>
          <span className="text-gray-300 mx-1">──────</span>
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-200 text-gray-400 text-xs font-bold">2</span>
          <span className="text-gray-400">Preview Document</span>
          <span className="text-gray-300 mx-1">──────</span>
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-200 text-gray-400 text-xs font-bold">3</span>
          <span className="text-gray-400">Save / Share</span>
        </div>
      </div>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy">New Land Agreement</h1>
          <p className="text-gray-500 mt-1 text-lg">
            Fill in the client details below. All fields are required.
          </p>
        </div>
        <DocumentForm />
      </main>
    </div>
  );
}
