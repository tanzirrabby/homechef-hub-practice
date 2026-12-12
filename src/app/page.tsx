import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-gradient-to-b from-cream to-cream/90 min-h-screen">
      <main className="flex flex-col flex-1 w-full max-w-4xl py-12 px-6 sm:py-20 sm:px-8">
        <Image
          src="/images/homechef-logo.svg"
          alt="HomeChef Hub"
          width={120}
          height={36}
          className="dark:invert h-6 w-auto mb-8"
          priority
        />

        <section className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-primary leading-tight mb-4">
            Feed Your Community
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl sm:mb-6 sm:text-xl">
            Immigrant home chefs have real skills but are blocked by confusion about cottage food rules, pricing guesswork, and no marketing support.
          </p>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="group p-6 rounded-2xl bg-card hover:bg-card/90 transition-colors shadow-sm sm:p-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-3xl font-bold">🏠</span>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-2">Compliance Made Simple</h3>
            <p className="text-muted-foreground text-sm">
              Navigate cottage food regulations with AI-powered compliance answers cited from regulation excerpts.
            </p>
          </div>

          <div className="group p-6 rounded-2xl bg-card hover:bg-card/90 transition-colors shadow-sm sm:p-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-3xl font-bold">💰</span>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-2">Smart Pricing</h3>
            <p className="text-muted-foreground text-sm">
              Calculate cost per serving, suggested prices, and margins. Confirm before saving.
            </p>
          </div>

          <div className="group p-6 rounded-2xl bg-card hover:bg-card/90 transition-colors shadow-sm sm:p-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-3xl font-bold">📢</span>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-2">Bilingual Promo</h3>
            <p className="text-muted-foreground text-sm">
              Generate English + Bangla captions for dishes. Chef edits and confirms.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <a href="/app" className="inline-flex items-center rounded-md bg-primary px-6 py-3 text-lg font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
            Start Exploring →
            <svg className="-ml-1 mr-2 h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </main>
    </div>
  );
}