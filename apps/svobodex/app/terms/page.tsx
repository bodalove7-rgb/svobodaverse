import Link from "next/link";

export const metadata = {
  title: "Terms · SvobodeX",
  description: "Plain-language terms for the private SvobodeX family prototype.",
};

export default function TermsPage() {
  return (
    <main className="legal-page">
      <Link className="legal-page__back" href="/">&larr; Return to the family world</Link>
      <div className="legal-page__card">
        <span className="eyebrow">SVOBODEX FAMILY PILOT</span>
        <h1>Terms</h1><p>Family Board and shared hearth cards allow public participation with a self-reported display name and no email. Shared updates are public. A browser session lasts up to 30 days. Personal First Breath journals and authenticated Guide archives are separate.</p>
        <p className="legal-page__lead">SvobodeX is a private family learning and communication prototype, not a public service.</p>

        <section>
          <h2>Prototype status</h2>
          <p>Features may change and sample information may be incomplete. Confirm plans, routes, weather hazards, health information, and emergency details with the appropriate official source.</p>
        </section>

        <section>
          <h2>AI-generated information</h2>
          <p>Global Guide responses can be incomplete, outdated, or wrong, even when they include citations. Verify important health, emergency, route, weather, legal, financial, and scheduling information with an appropriate official source.</p>
        </section>

        <section>
          <h2>Health and emergencies</h2>
          <p>Global Guide and Health &amp; Care provide general education, preparation, and question-organizing help only. They do not diagnose, prescribe, recommend treatment, replace a clinician, or provide emergency services. For urgent danger, contact local emergency services. Do not use Public web search for private medical details.</p>
        </section>

        <section>
          <h2>Proposed actions</h2>
          <p>The Guide may propose only supported in-app navigation changes, such as switching globe modes, focusing a broad family region, choosing a map preset, or opening Family Sky. A proposal changes nothing until the family member presses Apply. Discard makes no change. The current Guide is not authorized to post messages, change calendars, modify files, control a computer, or perform external actions.</p>
        </section>

        <section>
          <h2>Maps and weather</h2>
          <p>Live geographic and weather features use Google Maps Platform. Their use is subject to the <a href="https://cloud.google.com/maps-platform/terms" target="_blank" rel="noreferrer">Google Maps Platform Terms of Service</a> and the <a href="https://maps.google.com/help/terms_maps/" target="_blank" rel="noreferrer">Google Maps/Google Earth Additional Terms</a>. Do not remove or cover Google attribution displayed with those features.</p>
        </section>

        <section>
          <h2>Public sources and external links</h2>
          <p>Public web results and citations are informational. A citation is not an endorsement or guarantee. External sites have their own terms and privacy practices.</p>
        </section>

        <section>
          <h2>Family responsibility</h2>
          <p>Use the app respectfully, protect each person&apos;s private information, and review anything before sharing it outside the family. Do not enter another family member&apos;s sensitive information without permission, and never enter passwords, credentials, or secrets. No automated action is authorized merely because a button or future tool is visible.</p>
        </section>

        <p className="legal-page__updated">Prototype terms · July 16, 2026</p>
      </div>
    </main>
  );
}
