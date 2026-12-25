import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container, H2, Hero } from "../_components/Chrome";

export const metadata: Metadata = {
  title: "Help & support",
  description:
    "How to set up Tom's Phone, how to get back into the helper settings, what happens in an emergency, and answers to common questions.",
  alternates: { canonical: "/support" },
};

/**
 * The page the app's "Guides and help" button is for.
 *
 * Everything here is written against what the app actually does, not what would be nice — a helper
 * reading this has the phone in their hand and will catch a lie immediately. Where a limitation is
 * real it is stated, because finding it out later is worse.
 */

const FAQS = [
  {
    q: "Can they still get out of it and into the normal phone?",
    a: "Not by accident, which is the point. Tom's Phone becomes the home screen: any list or keypad has a big Back button, and a phone put down comes back to the home screen by itself. Getting to the helper settings needs a long, deliberate sideways slide along the top line — not something a wandering finger finds. You can add a PIN on top of that if they are the exploring sort.",
  },
  {
    q: "What happens when somebody rings who is not in the contacts?",
    a: "By default it rings as normal and shows as “Unknown” rather than a number they cannot place. If nuisance calls are the problem, there is a setting that lets only saved contacts ring — everything else is silently blocked before it disturbs them. Add the doctor and the pharmacy as contacts first. An incoming emergency number is never blocked, and blocking pauses itself for 48 hours after an emergency call, so the ambulance service or the surgery can always ring back.",
  },
  {
    q: "Does the SOS button call 999 straight away?",
    a: "Only once you have made it live. It always asks for confirmation first so it cannot fire in a pocket. What it dials is the emergency services — the regional number, 999 or 112, or a number you enter only if the SIM supplies none. It is not a shortcut to a neighbour or the surgery: the person pressing it may be reporting someone else's emergency, or a fire. It can also text the people you pick to tell them it happened. Until you make it live it is in test mode and calls nobody, and you can test the real call with your own mobile as the number — both still send those texts, so warn whoever is on the list first.",
  },
  {
    q: "Will I know if something is wrong?",
    a: "You can be texted when the battery is low (once more if it stays unplugged), when it is back on charge — the most common reason a phone quietly stops working — and when SOS is pressed or cancelled. Missed calls are not texted to you. What happens instead is at their end: if you have a button on their home screen and have turned the reminder on, their phone keeps reminding them about your missed call until a call between you connects (reaching voicemail counts; the phone cannot tell the difference).",
  },
  {
    q: "Can I see where their phone is?",
    a: "Not through Tom's Phone: it has no access to location and does no monitoring. It does not get in the way of Google's own location sharing, though: we tried it on a Samsung S22 running Tom's Phone and it worked. Set it up in Google Maps on their phone. If Tom's Phone is already the Home app, use the Exit app button in the helper settings to go back to the phone's own home screen, set up the sharing, then make Tom's Phone the Home app again. The phone needs a Google account signed in and Location on. Share its location with your own Google account, set to stay on until you turn it off. Their phone needs an internet connection to send its position. Away from home that means mobile data on the SIM; without it you see only the last place it had a connection. This is Google's feature, not ours, so we make no promises about how accurate it is, or what it uses in data and battery. Tell the person carrying the phone that you can see where it is.",
  },
  {
    q: "I have forgotten the helper PIN.",
    a: "The PIN prompt has a “Forgot PIN?” button, and it goes to the one way past a forgotten PIN: resetting the app, which clears everything and starts again at first-launch. That is why the backup exists — export your settings from Admin when you finish setting up, keep the file somewhere safe, and a forgotten PIN costs you five minutes instead of an evening. The backup does not carry the medical information, so keep that written down as well. The PIN never blocks the emergency medical information itself.",
  },
  {
    q: "Can I try it on my own phone first?",
    a: "Yes, and it is a good idea. Install it, set it as the Home and Phone app, and use it for an afternoon. When you are done, the Exit app button in the helper settings takes you to the Android settings for choosing your home screen and dialler, and you set them back to your usual ones. One thing to know before you pay: a purchase belongs to a Google account rather than to a handset, so buy it on the phone they will actually use, with whatever account that phone is signed in to.",
  },
  {
    q: "Does it work on an iPhone?",
    a: "No. Apple does not let an app replace the home screen and the dialler, which is what makes this work. Android only.",
  },
  {
    q: "What happens to my information?",
    a: "It stays on the phone. Contacts, settings, and medical information are never uploaded, and the app never reads the phone's own address book. The only thing that reaches us is a crash report, sent only on a connection that doesn't charge for data — normally Wi-Fi — and you can turn that off. The only thing that reaches anybody else is a battery or SOS text, to the contacts you choose. The full detail is in the privacy policy.",
  },
];

/**
 * The nine helper-settings sections, with the app's OWN summaries copied verbatim from
 * app/src/main/res/values/strings.xml (settings_section_*_summary) in the TP_June26 repo.
 *
 * Kept word-for-word on purpose. A helper reads this with the phone in the other hand, so a
 * paraphrase that drifts is worse than no list at all — and this page has already drifted from the
 * app once, by describing the settings gesture without the way back in when it is forgotten.
 * If these stop matching, the app is right and this is wrong.
 */
const SECTIONS: [string, string][] = [
  ["Start here", "Name, making this the Home and Phone app, and allowing calls."],
  [
    "The phone's own settings",
    "Screen lock, SIM PIN, brightness, navigation, assistant, notifications, battery: set in the phone's own Settings, not here. Advice only — Tom's Phone changes none of them.",
  ],
  ["People & buttons", "Contacts, and which of them get a button on the home screen."],
  ["Safety", "SOS emergency button and its test call, medical information, and battery alerts."],
  [
    "Calls & voicemail",
    "Ring and call volume, spoken prompts, missed-call reminders, blocking unknown callers, voicemail, and recent calls.",
  ],
  [
    "Screen & touch",
    "Text size, bold and colours, the time, screen power, no-touch margins, tap test and tap feedback.",
  ],
  [
    "Trial & purchase",
    "The free trial, buying Tom's Phone monthly or once, and where to cancel.",
  ],
  ["Admin", "Helper PIN, back up and restore, Exit app, and Reset Tom's Phone."],
  [
    "About & help",
    "How to get back to these settings, guides, feedback, privacy policy, and crash reports.",
  ],
];

const STEPS = [
  {
    title: "Install it and open it",
    body: "Get Tom's Phone from Google Play on the phone the person will use. It opens into a short setup rather than straight into the finished screen.",
  },
  {
    title: "Put their name in",
    body: "Setup asks for this first. The top of the screen then reads “[Name]'s Phone” when nothing else is happening, which is quietly reassuring on a phone that is not theirs by habit yet.",
  },
  {
    title: "Do the phone's own settings",
    body: "Screen lock, SIM PIN, brightness, notifications and a few more live in the phone's own Settings, not in Tom's Phone, which only advises. “Open the phone's own settings” opens the app's page for them, with a button to the phone's Settings where there is one and the menu path where there isn't. It is easiest now, before the Home app changes: once Tom's Phone is the Home app, pressing Home lands on its screen rather than back here.",
  },
  {
    title: "Let it be the Home and Phone app",
    body: "Setup asks for the Phone app first, then the Home app. Choosing the Home app takes you to the home screen, so it comes last. Both matter: the Phone app is what lets calls use the big, simple call screen, and the Home app is what stops them getting lost. Until both are set, the top of the home screen says so in red. The same two steps are under Start here in the settings, along with allowing calls.",
  },
  {
    title: "Add the people who matter",
    body: "Two to four is usually right. Each gets a large button in a colour you choose. Resist adding everybody — a screen of eight names is harder to use than a screen of three, and choosing is the part that is difficult.",
  },
  {
    title: "Set up the SOS button",
    body: "Check what it calls — the emergency services, normally the regional number — and choose who gets a text. Then use the test mode and watch them try it, because a button nobody has ever pressed is not a safety feature.",
  },
  {
    title: "Fill in the medical information",
    body: "Allergies, medications, conditions, and who to contact. It opens without a PIN from the SOS and call screens. Fill in the phone's own emergency information as well, in the phone's settings under Safety and emergency — that is the one ambulance crews are trained to look for.",
  },
  {
    title: "Take a backup, then hand it over",
    body: "Under Admin, export your settings and keep the file somewhere safe. It is the difference between a lost phone, or a forgotten PIN, being annoying and being an evening's work. It does not include the medical information, which never leaves the phone, so keep that written down too — and restoring a backup puts SOS back into TEST, so set it live again afterwards.",
  },
];

export default function SupportPage() {
  return (
    <Container>
      <Hero eyebrow="Help & support" title="Setting it up, and getting help">
        <p className="m-0 text-lg">
          Written for the helper. If you are stuck on something that is not
          here, email{" "}
          <a href="mailto:support@toms-phone.com" className="text-brand">
            support@toms-phone.com
          </a>{" "}
          and say which phone you are using — it genuinely helps.
        </p>
      </Hero>

      <Card>
        <H2>Setting it up</H2>
        <p className="text-muted">
          About twenty minutes, best done with the phone in front of you and
          before you hand it over.
        </p>
        <ol className="mt-4 mb-0 list-none p-0">
          {STEPS.map((s, i) => (
            <li key={s.title} className="mb-5 flex gap-4 last:mb-0">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wash font-bold text-brand"
              >
                {i + 1}
              </span>
              <span>
                <strong className="block">{s.title}</strong>
                <span className="text-muted">{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </Card>

      <Card className="scroll-mt-6">
        <div id="preparing-the-phone">
          <H2>Preparing the phone</H2>
          <p className="text-muted">
            This comes before setting it up, and it is the part people skip. An
            afternoon here saves a fortnight of small problems that look like
            the app&apos;s fault and are not.
          </p>

          <h3 className="mt-5 mb-2 font-bold">If the phone is second-hand</h3>
          <p className="text-muted">
            A spare phone from a drawer is a perfectly good choice — this does
            not need a new one. But go through it properly first.
          </p>
          <ul className="mt-3 mb-0 list-disc pl-5 text-muted">
            <li>
              <strong>
                Sign the previous owner&apos;s Google account out before you
                reset it, not after.
              </strong>{" "}
              A phone reset while somebody is still signed in locks itself to
              that account on the way back up, and it will ask for a password
              nobody in the room has. This is the single thing most likely to
              cost you the evening. The only way past it afterwards is the
              previous owner&apos;s password — so do it while you can still
              easily ask. On a Samsung, sign out of the Samsung account too; it
              has a lock of its own.
            </li>
            <li>
              Then factory reset it, so none of the last owner&apos;s photos,
              messages or accounts are sitting behind a home screen they may
              well go exploring on.
            </li>
            <li>
              Check it is not locked to a network you are not using. Phones sold
              in the UK since the end of 2021 are unlocked; older contract
              phones often are not.
            </li>
            <li>
              Check how old it is. Tom&apos;s Phone needs Android 9 or newer, but
              a phone that stopped getting security updates years ago is a phone
              holding contacts and medical notes with no way to fix a problem
              found later — so newer is better where you have the choice.
            </li>
            <li>
              Look at the battery. This phone will sit on a charger nearly all
              the time, and a tired battery in a warm charging stand is the part
              that gives out first.
            </li>
          </ul>

          <h3 className="mt-6 mb-2 font-bold">Before you hand it over</h3>
          <ul className="mt-3 mb-0 list-disc pl-5 text-muted">
            <li>
              <strong>Set the screen lock to None</strong> — not even Swipe. The
              phone is meant to be usable the instant it is picked up, and there
              is a specific reason beyond convenience: with any lock set, the
              lock screen reappears in front of the home screen when a call ends
              or the screen wakes. The person has to get past it before they can
              do anything. With no lock there is nothing in the way. That is a
              fair trade on a dedicated phone with nothing private on it, which
              is the only phone this is meant for. Tom&apos;s Phone advises this
              but never changes it for you.
            </li>
            <li>
              Put a SIM in. It needs calls <em>and texts</em> — the battery and
              SOS alerts go out as texts — but mobile data is optional; the app
              works without it, though you will want Wi-Fi at home for updates.
            </li>
            <li>
              Set the brightness and screen timeout to suit the room the phone
              will actually live in.
            </li>
            <li>
              Empty the recent apps screen when you have finished setting up.
              With gesture navigation on (The phone&apos;s own settings explains it), a half
              swipe up can land the person there. Swipe up from the bottom edge
              and hold, then tap Clear all (Close all on a Samsung). On a
              Samsung, also tap the three dots, then Settings, and turn off
              Show recommended apps, which removes the row of app icons along
              the bottom. With nothing else on that screen, a touch goes
              straight back to Tom&apos;s Phone.
            </li>
          </ul>

          <h3 className="mt-6 mb-2 font-bold">Keeping it charged</h3>
          <p className="text-muted">
            A dedicated phone lives differently from a personal one. It is not
            in a pocket being noticed all day, so a flat battery can go unspotted
            for hours — and a flat phone is a phone nobody can reach.
          </p>
          <ul className="mt-3 mb-0 list-disc pl-5 text-muted">
            <li>
              Put the stand beside the chair they actually sit in, not where it
              looks tidiest. The phone needs to be within reach of the person,
              not of the socket.
            </li>
            <li>
              A charging stand they can drop the phone onto beats a cable they
              have to line up.
            </li>
            <li>
              By default the screen stays on while the phone is charging, which
              is what you want on a stand — and is another reason to leave it
              plugged in rather than treat the charger as an overnight thing.
            </li>
            <li>
              Turn on the low-battery text, so you hear about it rather than
              finding out when a call does not connect. It is set per person:
              open your own contact under <strong>People &amp; buttons</strong>{" "}
              and switch on <em>Send battery alerts to this contact</em>.{" "}
              <strong>Safety</strong> then has a test button to check it arrives.
            </li>
            <li>
              Save their number in your own phone, and let it through Do Not
              Disturb. A battery or SOS text that arrives silently at 3am is the
              same as no text at all.
            </li>
            <li>
              Keep a second charger at your own house. The phone will come to you
              at some point.
            </li>
          </ul>
        </div>
      </Card>

      <Card>
        <H2>Getting back into the helper settings</H2>
        <p>
          <strong>
            Slide a finger sideways along the top line of the home screen — the
            line with their name on.
          </strong>{" "}
          Not a tap, not a long press: a long, deliberate slide, most of the
          width of the screen. A short flick will not do it, and it has to be
          that top line rather than the ones below it.
        </p>
        <p className="text-muted">
          There is no icon, on purpose, so it cannot be opened by accident —
          which does mean anyone else who looks after this phone needs telling.
        </p>

        <div className="mt-5 rounded-2xl bg-wash p-5">
          <h3 className="mt-0 mb-2 font-bold">
            If the gesture is forgotten, or does not work
          </h3>
          <p className="m-0 text-muted">
            You are never locked out. Hand the home screen back to the
            phone&apos;s own launcher first — this needs nothing from Tom&apos;s
            Phone, so it works even when the slide will not:
          </p>
          <ol className="mt-3 mb-0 list-decimal pl-5 text-muted">
            <li>
              Swipe down from the very top of the screen and open the
              phone&apos;s own settings.
            </li>
            <li>
              Go to <strong>Apps</strong> ▸ <strong>Default apps</strong>.
            </li>
            <li>
              Set the <strong>Home app</strong> back to the phone&apos;s usual
              one.
            </li>
          </ol>
          <p className="mt-3 mb-0 text-muted">
            The phone now behaves like an ordinary phone again, and Tom&apos;s
            Phone appears in the app list like any other app. Open it from there
            and try the slide once more, unhurried, with no risk of the person
            watching over your shoulder. Nothing is lost — your contacts and
            setup are exactly as you left them, and you can set it back as the
            Home app when you are done.
          </p>
        </div>

        <p className="mt-5 mb-0 text-muted">
          This page exists partly for that last bit. The instructions are also
          inside the app, under <strong>About &amp; help</strong> — but they are
          no use to someone who cannot get in to read them, so they need to live
          somewhere reachable from any browser.
        </p>
      </Card>

      <Card>
        <H2>What is where</H2>
        <p className="text-muted">
          The helper settings are one page of sections. These descriptions are
          the app&apos;s own, so what you read here is what you will see on the
          phone.
        </p>
        <dl className="m-0">
          {SECTIONS.map(([name, summary]) => (
            <div key={name} className="mb-3 last:mb-0">
              <dt className="font-bold">{name}</dt>
              <dd className="mt-0.5 mb-0 ml-0 text-muted">{summary}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card>
        <H2>If something is wrong</H2>
        <dl className="m-0">
          <dt className="font-bold">The home screen has gone back to normal</dt>
          <dd className="mt-1 mb-4 ml-0 text-muted">
            Something has taken the Home role back — usually a system update, or
            a tap on &ldquo;always&rdquo; against another launcher. Open
            Tom&apos;s Phone from the app list, slide along the top line to reach
            the settings, then go to <strong>Start here</strong> and use{" "}
            <strong>Set as Home app</strong>. The first settings screen will
            already be showing{" "}
            <em>&ldquo;Not set as the Home app yet&rdquo;</em> so you can see at
            a glance that this is what happened.
          </dd>

          <dt className="font-bold">Calls do not use the big call screen</dt>
          <dd className="mt-1 mb-4 ml-0 text-muted">
            The Phone role has been lost in the same way. Same place —{" "}
            <strong>Start here</strong>, then <strong>Set as Phone app</strong>.
            The first settings screen shows{" "}
            <em>&ldquo;Not set as the Phone app yet&rdquo;</em> while it is
            missing.
          </dd>

          <dt className="font-bold">
            They are missing calls because the phone is silent
          </dt>
          <dd className="mt-1 mb-4 ml-0 text-muted">
            Check Do Not Disturb and the ringer on the phone itself. Tom&apos;s
            Phone stops the volume keys lowering the ring on its own screens, but
            it cannot override a system-wide silent mode.
          </dd>

          <dt className="font-bold">The phone is dead every time you visit</dt>
          <dd className="mt-1 mb-4 ml-0 text-muted">
            Turn on the low-battery text so you hear about it before they do.
            Charging habits are the single most common reason one of these
            phones stops working.
          </dd>

          <dt className="font-bold">I want to stop using it</dt>
          <dd className="m-0 ml-0 text-muted">
            <strong>Exit app</strong> and <strong>Reset Tom&apos;s Phone</strong>{" "}
            both live under <strong>Admin</strong>. Exit app takes you to the
            Android settings for choosing your home screen and dialler — set them
            back to the phone&apos;s own and Tom&apos;s Phone is an ordinary app
            again, still installed, nothing deleted.{" "}
            <strong>Reset Tom&apos;s Phone</strong> erases everything it has
            stored. Neither is behind the paywall, and neither is backing up or
            restoring your settings.
          </dd>
        </dl>
      </Card>

      <Card className="scroll-mt-6">
        <div id="faq">
          <H2>Common questions</H2>
          <dl className="m-0">
            {FAQS.map((f) => (
              <div key={f.q} className="mb-5 last:mb-0">
                <dt className="font-bold">{f.q}</dt>
                <dd className="mt-1 mb-0 ml-0 text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Card>

      <Card>
        <H2>Still stuck</H2>
        <p className="mb-0">
          Email{" "}
          <a href="mailto:support@toms-phone.com" className="text-brand">
            support@toms-phone.com
          </a>
          . Tell us what phone it is and what you expected to happen — and please
          do not wait until you are furious. Ideas for things that would help are
          just as welcome as faults. What the app stores and sends is set out in
          the{" "}
          <Link href="/privacy" className="text-brand">
            privacy policy
          </Link>
          .
        </p>
      </Card>
    </Container>
  );
}
