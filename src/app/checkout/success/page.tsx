import Link from "next/link";
import { Check } from "lucide-react";
import { Logo } from "@/components/icons";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string; qty?: string }>;
}) {
  const params = await searchParams;
  const isDemo = params.demo === "1";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 text-center">
      <Logo className="mb-8 text-charcoal" />
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
        <Check size={34} />
      </div>
      <h1 className="mt-6 text-3xl font-700 tracking-tight sm:text-4xl">
        Thank you for your order
      </h1>
      <p className="mt-4 max-w-md text-charcoal/65">
        {isDemo
          ? "This is a demo confirmation — no payment was processed. Add a Stripe secret key to enable live checkout."
          : "Your Yolkd Cooker is on its way. A confirmation email with tracking is headed to your inbox."}
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-charcoal px-8 py-3.5 text-sm font-600 text-cream transition-transform hover:scale-[1.02]"
      >
        Back to home
      </Link>
    </main>
  );
}
