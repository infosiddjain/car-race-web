import type { Metadata } from "next";
import { PageHeader } from "../components/PageHeader";
import { site } from "../lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles your data: no account, no ads, no tracking.`,
};

// Same wording as the in-app policy (car-race-game/src/screens/PrivacyScreen.tsx).
const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Summary",
    body: `${site.name} does not ask you to create an account. It contains no ads and no analytics or tracking tools, and does not collect, sell or share your data. Everything stays on your device.`,
  },
  {
    title: "Data stored on your device",
    body: 'Your driver name, car, paint, upgrades, coins, wins, daily progress, streak and settings are saved only on your device so they are kept between sessions. The game also counts how often it was opened and when it last failed, only to choose a good time for the Google Play rating card. "Reset progress" in Options clears your progress, and deleting the app removes everything.',
  },
  {
    title: "Permissions",
    body: "On Android the game has no internet permission, so it cannot send your data anywhere. Vibration gives crash and finish feedback and can be turned off in Options. Notifications are used only for the Daily Run reminder, and only if you turn it on; the reminder is created on your phone. Starting after a reboot is used only to set that reminder again. If you choose tilt steering, the motion sensor is read during a race to steer and is not recorded. The game does not access your contacts, location, camera, microphone or files.",
  },
  {
    title: "Google Play rating card",
    body: "After a good race the game may ask Google Play to show its own rating card. Google Play runs that card and handles anything you enter in it under the Google Privacy Policy. The game is not told whether you rated it or what you wrote.",
  },
  {
    title: "Children",
    body: `${site.name} is suitable for all ages and the game does not collect personal information from anyone, including children.`,
  },
  {
    title: "This website",
    body: "This website does not use cookies, analytics or tracking. If you send the contact form, your name, email address, topic and message go to our inbox through HubForm, the form service we use. We use them only to answer you and do not sell them. Email us to have a message deleted.",
  },
  {
    title: "Changes to this policy",
    body: 'If this policy changes, the updated version will be published in the app and on this page with a new "Last updated" date.',
  },
  {
    title: "Contact",
    body: (
      <>
        Questions about privacy? Email {site.developer} at{" "}
        <a href={`mailto:${site.supportEmail}`} className="text-primary-text hover:underline">
          {site.supportEmail}
        </a>
        .
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy">
        <p>Last updated: {site.privacyLastUpdated}</p>
      </PageHeader>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <div className="mb-8 flex flex-wrap gap-2">
          {["No account", "No ads", "No tracking", "Works offline"].map((t) => (
            <span key={t} className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-dim">
              <svg viewBox="0 0 24 24" className="mr-1.5 inline h-3.5 w-3.5 text-success" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              {t}
            </span>
          ))}
        </div>

        <div className="space-y-4">
          {sections.map((s, i) => (
            <article key={s.title} className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="flex items-baseline gap-3 font-bold">
                <span className="text-xs text-primary-text">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <p className="mt-2 leading-7 text-dim">{s.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
