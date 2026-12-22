import { SITE_CONFIG } from "@/lib/site-config";

export function ContactForm() {
  const handle = SITE_CONFIG.pinterest.replace("@", "");
  return (
    <div className="tool-box">
      <h2>Send Feedback on Pinterest</h2>
      <p>
        The fastest way to reach the {SITE_CONFIG.brand} editorial team is a message on
        Pinterest, where we post every guide. Send corrections, topic requests, or questions
        about a guide there and include the guide title so we can find it fast.
      </p>
      <a
        className="btn-primary"
        href={`https://www.pinterest.com/${handle}/`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Message {SITE_CONFIG.pinterest} on Pinterest
      </a>
    </div>
  );
}
