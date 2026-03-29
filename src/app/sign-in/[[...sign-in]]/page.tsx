"use client";

import { SignIn } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();

  return (
    <div className="relative flex min-h-[85vh] w-full flex-col items-center justify-center gap-8 py-12 px-4 overflow-hidden">
      {/* Premium Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-green-500/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        appearance={{
          baseTheme: dark,
          variables: {
            colorPrimary: "#f97316",
            colorText: "#ffffff",
            colorTextOnPrimaryBackground: "#ffffff",
          },
          elements: {
            rootBox: "mx-auto relative z-10",
            card: "backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-2xl overflow-hidden",
            headerTitle: "text-white text-2xl font-bold tracking-tight",
            headerSubtitle: "text-gray-400 font-medium",
            socialButtonsBlockButton: "bg-white/5 hover:bg-white/10 border-white/10 text-white transition-all duration-200",
            socialButtonsBlockButtonText: "text-white font-medium",
            formFieldLabel: "text-gray-300 font-medium",
            formFieldInput: "bg-white/5 border-white/10 text-white focus:border-orange-500/50 transition-all",
            footerActionText: "text-gray-400",
            footerActionLink: "text-orange-400 hover:text-orange-300 font-semibold transition-colors",
            dividerLine: "bg-white/10",
            dividerText: "text-gray-500 text-xs uppercase tracking-widest",
          },
        }}
      />
      <button
        type="button"
        onClick={() => {
          document.cookie =
            "pg_demo_guest=1; path=/; max-age=604800";
          router.push("/dashboard");
        }}
        className="relative z-10 text-sm text-gray-400 underline decoration-dotted hover:text-orange-400 transition-all font-medium py-2 px-4 rounded-lg hover:bg-white/5"
      >
        Continue as guest (demo booth)
      </button>
    </div>
  );
}
