import Link from "next/link";

export const metadata = {
  title: "Privacy · SvobodeX",
  description: "How the private SvobodeX family prototype handles family, map, and weather information.",
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <Link className="legal-page__back" href="/">&larr; Return to the family world</Link>
      <div className="legal-page__card">
        <span className="eyebrow">SVOBODEX FAMILY PILOT</span>
        <h1>Privacy</h1><p>Family Board and shared hearth cards allow public participation with a self-reported display name and no email. Shared updates are public. A browser session lasts up to 30 days. Personal First Breath journals and authenticated Guide archives are separate.</p>
        <p className="legal-page__lead">Family information should be understandable, limited, and under family control.</p>

        <section>
          <h2>What this prototype uses</h2>
          <p>Starter announcement cards are examples until customized. Family-created notes, calendar entries and uploads are real saved records. The Global Guide can process real questions from signed-in family members. The interface uses only broad family regions, such as Phoenix metro and Young-Payson Rim Country; exact household addresses are not part of the Guide context.</p>
        </section>

        <section>
          <h2>Maps and weather</h2>
          <p>When live Google features are enabled, the browser loads the Google Maps 3D view. When a family location portal is opened, SvobodeX sends the selected broad regional latitude and longitude to Google Weather from a protected server route. The browser does not receive the Weather or Maps Grounding server credentials.</p>
          <p>Maps Grounding Lite is currently a prepared future tool and does not yet answer Global Guide questions. Exact household coordinates remain outside that tool&apos;s allowed scope.</p>
        </section>

        <section>
          <h2>Global Guide and OpenAI</h2>
          <p>When you ask the Global Guide a question, SvobodeX sends OpenAI your message, a bounded portion of recent conversation, the selected Simple or Deep mode, and the current room and globe or map view. If you select a family member, it may also include that person&apos;s family alias and broad region. It does not intentionally add exact household addresses or coordinates to the model context.</p>
          <p>A salted one-way identifier derived from the signed-in account is sent as a safety identifier; the signed-in email itself is not placed in the model prompt. SvobodeX requests <code>store: false</code>, so it does not ask OpenAI to retain Responses API application state for later retrieval. This is not a promise of zero provider retention: OpenAI may retain abuse-monitoring data under its API data controls. OpenAI states that API data is not used to train its models unless the account explicitly opts in. Read OpenAI&apos;s <a href="https://platform.openai.com/docs/guides/your-data" target="_blank" rel="noreferrer">API data controls</a>.</p>
        </section>

        <section>
          <h2>Optional public web search</h2>
          <p>Public web search is off by default. When you turn it on, OpenAI&apos;s web-search tool may use your question and relevant app context to find current public sources. SvobodeX displays source links when available. Opening a source leaves SvobodeX, and that site&apos;s privacy terms apply.</p>
          <p>SvobodeX turns public web search off for requests it detects as medical, contact, exact-location, or credential content. Detection is a protective aid, not a guarantee. Do not include private medical details, phone numbers, email addresses, exact addresses, coordinates, passwords, API keys, or other secrets in a public-web request.</p>
        </section>

        <section>
          <h2>Conversation history</h2>
          <p>When the private database is available, SvobodeX may save general conversation titles and messages, Simple or Deep mode, timestamps, and daily usage totals. Records are separated by a salted one-way owner identifier; the raw email is not written to the conversation database. The Guide labels a response <strong>durable</strong> when conversation storage succeeds and <strong>temporary</strong> when it does not.</p>
          <p>Temporary means that message was not written to the SvobodeX conversation database. It may still remain in the open browser session, be included as recent context in later questions, and be processed under OpenAI&apos;s API data controls.</p>
          <p>The current pilot does not yet have a self-service conversation export or deletion screen. Until those controls are built, the pilot owner can clear records administratively. Do not enter information you would not want retained.</p>
        </section>

        <section>
          <h2>Sensitive information and reviewed memory</h2>
          <p>When SvobodeX detects medical, contact, exact-location, or credential content, it does not write that message or response to its conversation database. The content is still processed by OpenAI for the live answer unless the request is blocked, and provider retention rules still apply. Automated detection can miss context, so avoid entering sensitive details.</p>
          <p>Reviewed long-term memory is prepared but not active in this build. Durable conversation history is not the same as an accepted memory. No preference becomes a lasting accepted memory merely because it appeared in conversation.</p>
        </section>

        <section>
          <h2>The shared website and Photo Hive</h2>
          <p>SvobodeX’s shared family website is public. Board notes, calendar notes, room bios, study entries and Photo Hive uploads can be viewed by anyone with the link. The name and author color are self-reported and are not proof of identity. The authenticated Guide and personal journals remain separate. Photos/videos use hosted file storage; records use the shared database. The local Suite saves its family records and media only on the laptop, separately from the online edition. Files are limited to JPG/PNG/WebP images and MP4/WebM videos, with 8 MB image and 20 MB video limits. Do not publish media or information you want to keep private.</p>
        </section>

        <section>
          <h2>Google services</h2>
          <p>Google&apos;s handling of data is described in the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy Policy</a>. Google Maps services are also governed by the <a href="https://maps.google.com/help/terms_maps/" target="_blank" rel="noreferrer">Google Maps/Google Earth Additional Terms</a>.</p>
        </section>

        <p className="legal-page__updated">Family Hearths privacy notice · November 1, 2026</p>
      </div>
    </main>
  );
}
