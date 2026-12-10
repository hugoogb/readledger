import type { Metadata } from "next";
import { Breadcrumbs, DataTable, Prose } from "@/components/marketing/content-parts";
import { contentMetadata } from "@/lib/content/metadata";
import { PRIVACY_EMAIL, PRIVACY_UPDATED_ON } from "@/lib/site";

const PATH = "/privacy";

export const metadata: Metadata = contentMetadata({
  title: "Privacy Policy",
  description: "What ReadLedger stores about you, why, who helps process it, how long it's kept, and your rights.",
  path: PATH,
});

const updatedOn = new Date(PRIVACY_UPDATED_ON).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const providers = [
  ["Hetzner", "Servers: app, database, visit statistics", "Everything described on this page", "Germany"],
  ["Cloudflare", "Network and protection against abuse", "IP address and request details", "Worldwide"],
  ["Cloudflare R2", "Storage for encrypted backups", "Encrypted copies of the database", "Western Europe"],
  ["Brevo", "Sends the sign-in emails", "Email address and sign-in code", "EU"],
];

const retention = [
  ["Account and library", "Until you delete the data or ask us to delete your account"],
  ["Sign-in codes", "Valid for 10 minutes, deleted after about a day"],
  ["Sign-in sessions", "Until you sign out, or 60 days after your last visit"],
  ["Server logs", "About 30 days"],
  ["Backups", "Up to 30 days, so deleted data can remain in a backup until then"],
  [
    "Visit statistics",
    "Kept while we run the website, to compare visits over time. They contain no name, email or IP address",
  ],
];

export default function PrivacyPage() {
  const email = <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>;

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Privacy policy", href: PATH },
        ]}
      />
      <article>
        <h1 className="font-serif text-[2.25rem] font-medium leading-[1.08] tracking-[-0.015em] sm:text-5xl">
          Privacy policy
        </h1>
        <p className="mt-3 text-sm text-foreground-muted">
          Last updated <time dateTime={PRIVACY_UPDATED_ON}>{updatedOn}</time>
        </p>
        <div className="mt-6">
          <Prose>
            <p>
              ReadLedger stores your email address and what you write down about your books, so you can
              use it from any device. It shows no ads, and we don’t sell your data.
            </p>

            <h2>Who we are</h2>
            <p>
              ReadLedger is run by Hugo García Benjumea, based in Spain, who is the data controller under
              the EU General Data Protection Regulation (GDPR). For anything about your data, write to{" "}
              {email}.
            </p>

            <h2>What we store, and why</h2>

            <h3>Your account</h3>
            <p>
              Your email address, to create your account and send you sign-in codes. Your display name, if
              you add one, and the currency you choose. There are no passwords.
            </p>
            <p>Legal basis: providing the service you signed up for.</p>

            <h3>Your library</h3>
            <p>
              The books you add and what you record about them: what you own, have read or want, prices,
              stores, condition, dates, notes and reading goals. Only you can see it in the app.
            </p>
            <p>Legal basis: providing the service you signed up for.</p>

            <h3>Signing in and security</h3>
            <p>
              While you’re signed in, we store when you signed in, when you last used ReadLedger, and which
              browser you used. Our server logs record each request with its IP address, page address
              (including library searches) and browser. We use them to fix problems and stop abuse, such as
              someone requesting too many sign-in codes.
            </p>
            <p>Legal basis: legitimate interest in keeping the service secure and working.</p>

            <h3>Visit statistics</h3>
            <p>
              We count visits with Umami, which we run on our own server in Germany. It sets no cookies. For
              each visit it stores the page, the page or site you came from, any campaign tag in the link
              you followed, your browser, operating system, device type, screen size, language and country.
              Your IP address is used to work out the country and to tell visits apart, and is not stored
              there. We also count when an account is created, without saying whose. The statistics aren’t
              linked to your account, and leave out which book you open and what you search for in your
              library.
            </p>
            <p>Legal basis: legitimate interest in understanding how ReadLedger is used.</p>

            <h2>Book searches and the barcode scanner</h2>
            <p>
              When you look up a book, our server sends the search text or ISBN to MangaDex, Open Library or
              Google Books. They don’t receive your name, email or IP address. The barcode scanner reads
              the camera picture on your device, and only the ISBN is sent to us.
            </p>

            <h2>Cookies and storage on your device</h2>
            <p>
              We set one cookie, which keeps you signed in. Your browser also remembers your light or dark
              theme and the volumes you tick on our public checklists. Those stay on your device. None of
              this is used for tracking or ads.
            </p>

            <h2>Who helps us process data</h2>
            <DataTable head={["Provider", "What for", "Data", "Where"]} rows={providers} />
            <p>
              Cloudflare is a US company and may handle requests outside the European Economic Area. Its
              data processing terms include the European Commission’s Standard Contractual Clauses.
            </p>

            <h2>How long we keep it</h2>
            <DataTable head={["Data", "Kept for"]} rows={retention} />

            <h2>Your rights</h2>
            <p>You can ask us to:</p>
            <ul>
              <li>give you a copy of your data, or correct it</li>
              <li>delete your account and everything in it</li>
              <li>limit how we use your data, or stop a use based on legitimate interest</li>
            </ul>
            <p>
              You can edit or delete your books and export your library as CSV or JSON in the app. For
              everything else, write to {email} from the address you sign in with. We answer within one
              month.
            </p>
            <p>
              You can also complain to the Spanish data protection authority, the{" "}
              <a href="https://www.aepd.es" rel="noopener">
                Agencia Española de Protección de Datos
              </a>
              , or to the one in your country.
            </p>

            <h2>Children</h2>
            <p>
              ReadLedger is not meant for children under 14. If you think a child has created an account,
              write to us and we’ll delete it.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              When what we do with your data changes, we update this page and its date. If the change is
              important, we’ll also email you.
            </p>
          </Prose>
        </div>
      </article>
    </>
  );
}
