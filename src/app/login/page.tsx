import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-navy flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo / Firm Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold mb-5 shadow-lg">
            <span className="text-navy text-3xl font-bold">⚖</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-wide">
            Agbana, Obaje &amp; Co.
          </h1>
          <p className="text-gold mt-2 text-lg font-medium">
            Legal Practitioners &amp; Consultants
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gold/20">
          <h2 className="text-2xl font-bold text-navy mb-2">Welcome Back</h2>
          <p className="text-gray-500 mb-8 text-base">
            Sign in to access the document generator
          </p>
          <LoginForm />
        </div>

        {/* Footer */}
        <p className="text-center text-gold/60 text-sm mt-8">
          4B Diplomatic Avenue, Anyigba, Kogi State
        </p>
      </div>
    </div>
  );
}
