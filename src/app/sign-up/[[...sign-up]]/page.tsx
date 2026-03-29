import { SignUp } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

export default function SignUpPage() {
  return (
    <div className="relative flex min-h-[85vh] w-full flex-col items-center justify-center gap-8 py-12 px-4 overflow-hidden">
      {/* Premium Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-orange-500/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        appearance={{
          baseTheme: dark,
          variables: {
            colorPrimary: "#22c55e", // Using success/green for sign up
            colorText: "#ffffff",
          },
          elements: {
            rootBox: "mx-auto relative z-10",
            card: "backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-2xl overflow-hidden",
            headerTitle: "text-white text-2xl font-bold tracking-tight",
            headerSubtitle: "text-gray-400 font-medium",
            socialButtonsBlockButton: "bg-white/5 hover:bg-white/10 border-white/10 text-white transition-all duration-200",
            socialButtonsBlockButtonText: "text-white font-medium",
            formFieldLabel: "text-gray-300 font-medium",
            formFieldInput: "bg-white/5 border-white/10 text-white focus:border-green-500/50 transition-all",
            footerActionText: "text-gray-400",
            footerActionLink: "text-green-400 hover:text-green-300 font-semibold transition-colors",
            dividerLine: "bg-white/10",
            dividerText: "text-gray-500 text-xs uppercase tracking-widest",
          },
        }}
      />
    </div>
  );
}
