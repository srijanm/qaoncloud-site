import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <>
      {/* Hero Section — placeholder for Phase 3 */}
      <section className="relative py-16 md:py-20 lg:py-28 px-4 md:px-6 lg:px-8 bg-dot-grid bg-section-glow overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <p className="text-xs md:text-sm uppercase tracking-wider text-brand mb-4">
            AI-Accelerated QA Testing
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
            Ship faster. Break nothing.
          </h1>
          <p className="text-base md:text-lg text-muted max-w-2xl mx-auto mb-8 md:mb-10">
            QAonCloud embeds AI-powered QA engineers into your team. We catch
            bugs before your users do — so you can ship 40% faster with total
            confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button href="#contact" variant="primary" fullWidth>
              Talk to an Expert
            </Button>
            <Button href="/how-we-work" variant="secondary" fullWidth>
              See How We Work
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 md:mt-16 max-w-lg mx-auto">
            <div>
              <p className="text-2xl md:text-4xl font-display font-bold text-white">
                40%
              </p>
              <p className="text-xs md:text-sm text-muted mt-1">
                faster releases
              </p>
            </div>
            <div>
              <p className="text-2xl md:text-4xl font-display font-bold text-white">
                60+
              </p>
              <p className="text-xs md:text-sm text-muted mt-1">
                teams served
              </p>
            </div>
            <div>
              <p className="text-2xl md:text-4xl font-display font-bold text-white">
                12+
              </p>
              <p className="text-xs md:text-sm text-muted mt-1">
                years in QA
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Placeholder sections — will be built in Phase 3 */}
      <section className="py-16 md:py-20 lg:py-28 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14 lg:mb-16">
            <p className="text-xs md:text-sm uppercase tracking-wider text-brand mb-3">
              Our Services
            </p>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4 md:mb-6">
              End-to-end QA, powered by AI
            </h2>
            <p className="text-base md:text-lg text-muted">
              From functional testing to security audits, we cover every layer
              of quality.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {["Functional Testing", "Test Automation", "Performance Testing", "Security Testing", "AI/ML QA"].map(
              (service) => (
                <div
                  key={service}
                  className="p-5 md:p-6 lg:p-8 rounded-2xl bg-surface border border-white/[0.06] card-hover-glow"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-4">
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded bg-brand/30" />
                  </div>
                  <h3 className="text-lg md:text-xl font-display font-semibold text-white mb-2">
                    {service}
                  </h3>
                  <p className="text-sm md:text-base text-muted">
                    Comprehensive {service.toLowerCase()} services tailored to
                    your stack and workflow.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section placeholder */}
      <section className="py-16 md:py-20 lg:py-28 px-4 md:px-6 lg:px-8 bg-cta-glow">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4 md:mb-6">
            Ready to ship faster?
          </h2>
          <p className="text-base md:text-lg text-muted mb-8">
            It takes just 30 minutes to see if we&apos;re a fit. No pitch deck.
            Just a real conversation about your QA challenges.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button href="#contact" variant="primary" fullWidth>
              Talk to an Expert
            </Button>
            <Button href="/why" variant="secondary" fullWidth>
              Why QAonCloud
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
