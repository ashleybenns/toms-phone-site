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
    a: "Very hard to do by accident. Tom's Phone becomes the home screen: any list or keypad has a big Back button, and a phone put down comes back to the home screen by itself. Getting to the helper settings needs a long, deliberate sideways slide along the top line, or seven quick taps on it — not something a wandering finger finds. You can add a PIN on top of that if they are the exploring sort. What Tom's Phone cannot remove is the phone's own panel that pulls down from the top of the screen: on their screens it takes two swipes, and it holds Do Not Disturb and a way into the phone's settings. So the phone tells you when Do Not Disturb is left on: the top of their home screen says so, and whoever gets the battery texts is texted.",
  },
  {
    q: "What happens when somebody rings who is not in the contacts?",
    a: "By default it rings as normal and shows as “Unknown caller” rather than a number they cannot place. If nuisance calls are the problem, there is a setting that lets only saved contacts ring — everything else is silently blocked before it disturbs them. Add the doctor and the pharmacy as contacts first. An incoming emergency number is never blocked, and blocking pauses itself for 48 hours after an emergency call, so the emergency services can ring back.",
  },
  {
    q: "They will never listen to voicemail. Should I turn it off?",
    a: "Usually, yes. A caller who leaves a message thinks it has been heard, and it never is. Voicemail is set by the phone company, not the phone, so ask them to turn it off; not every plan allows it, and Tom's Phone cannot do it for you. A caller then gets no answer, and can ring again or ring you, so make sure the surgery and anyone else who matters has your number. If you added a Voicemail button to the home screen, take it off too. The same advice is in the helper settings, under Calls & voicemail.",
  },
  {
    q: "Does the SOS button call 999 straight away?",
    a: "Only once you have made it live. It always asks for confirmation first so it cannot fire in a pocket. What it dials is the emergency services — the regional number, 999 or 112, or a number you enter only if the SIM supplies none. It is not a shortcut to a neighbour or the surgery: the person pressing it may be reporting someone else's emergency, or a fire. It can also text the people you pick to tell them it happened. Until you make it live it is in test mode and calls nobody, and you can test the real call with your own mobile as the number — both still send those texts, so warn whoever is on the list first.",
  },
  {
    q: "Will I know if something is wrong?",
    a: "You can be texted when the battery is low (once more if it stays unplugged), when it is back on charge, and when SOS is pressed or cancelled. Whoever gets the battery texts is also texted, at most once a day, if Do Not Disturb is left on for 5 minutes, because the phone may then not ring; the text saying it is off again goes to those who get the back-on-charge text. A nightly Do Not Disturb schedule means that text every night until you remove the schedule. Missed calls are not texted to you. What happens instead is at their end: if you have a button on their home screen and have turned the reminder on, their phone keeps reminding them about your missed call until a call between you connects (reaching voicemail counts; the phone cannot tell the difference).",
  },
  {
    q: "Can I see where their phone is?",
    a: "Not through Tom's Phone: it has no access to location and does no monitoring. It does not get in the way of Google's own location sharing, though: we tried it on a Samsung S22 running Tom's Phone and it worked. Set it up in Google Maps on their phone. If Tom's Phone is already the Home app, use the Exit app button in the helper settings to go back to the phone's own home screen, set up the sharing, then make Tom's Phone the Home app again. The phone needs a Google account signed in and Location on. Share its location with your own Google account, set to stay on until you turn it off. Their phone needs an internet connection to send its position. Away from home that means mobile data on the SIM; without it you see only the last place it had a connection. This is Google's feature, not ours, so we make no promises about how accurate it is, or what it uses in data and battery. Tell the person carrying the phone that you can see where it is.",
  },
  {
    q: "I have forgotten the helper PIN.",
    a: "When you set a PIN, the app offers to text it to people you trust. “Forgot PIN?” on the PIN prompt says when it was texted, so whoever has it can look in their messages. It never offers a reset to whoever is holding the phone. If the text can't be found, the only way back in is to clear Tom's Phone's storage in the phone's own settings and set up again. That is why the backup exists — export your settings from Admin when you finish setting up, keep the file somewhere safe, and a forgotten PIN costs you five minutes instead of an evening. The backup does not carry the medical information, so keep that written down as well. The PIN never blocks the emergency medical information itself.",
  },
  {
    q: "Can I try it on my own phone first?",
    a: "Yes, and it is a good idea. Install it, set it as the Home and Phone app, and use it for an afternoon. When you are done, the Exit app button in the helper settings takes you to the Android settings for choosing your home screen and dialler, and you set them back to your usual ones. One thing to know before you pay: a purchase belongs to a Google account rather than to a handset, so buy it on the phone they will actually use, with whatever account that phone is signed in to.",
  },
  {
    q: "How do I update it when a new version comes out?",
    a: "Normally you do nothing. Google Play updates apps by itself when the phone is idle on Wi-Fi, usually overnight on the charger. Tom's Phone stays the Home app and comes straight back after the install, with the contacts, settings and the purchase as they were. Play holds off while an app is in use, so a phone whose screen is always on may wait until the screen has been off for a while. To update by hand, there is no need to change the Home app: in the helper settings open The phone's own settings, and under Battery saving press “Open Tom's Phone's app info”. At the bottom of that page is a link to the app's page in the Play Store (Samsung calls it “App details in store”), and the Update button is there. We did this on a Samsung S22 going from 2.0.7 to 2.1.0: nothing was lost and it still showed as bought. Read What's new on that page: it sometimes asks you to check one thing afterwards.",
  },
  {
    q: "Does it work on an iPhone?",
    a: "No. Apple does not let an app replace the home screen and the dialler, which is what makes this work. Android only.",
  },
  {
    q: "What happens to my information?",
    a: "It stays on the phone. Contacts, settings, and medical information are never uploaded, and the app never reads the phone's own address book. The only thing that reaches us is a crash report, sent only on a connection that doesn't charge for data — normally Wi-Fi — and you can turn that off. The only things that reach anybody else are the texts you set up: the battery, Do Not Disturb and SOS alerts, and the helper PIN if you ask for it to be texted, each to the contacts you choose. The full detail is in the privacy policy.",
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

/**
 * The setup page's steps, in the app's own order (OnboardingActivity in the TP_June26 repo) and
 * with its own button names. Rewritten for 2.1.0, when setup became a tour: each step's button
 * opens the real settings page, and the Home app moved to the end. If the order here and the order
 * on the phone ever differ, the phone is right.
 */
const STEPS = [
  {
    title: "Install it and open it",
    body: "Get Tom's Phone from Google Play on the phone the person will use. It opens on a setup page: one page you work down, with a button at each step. Most steps can be left for later. If you have a backup file from this phone or another one, “Restore from a backup” at the top brings back the name, contacts, buttons and settings. You still make it the Phone and Home app, fill in the medical information, and make SOS live again.",
  },
  {
    title: "Put their name in",
    body: "The top of the home screen then reads “[Name]'s Phone” when nothing else is happening, which is quietly reassuring on a phone that is not theirs by habit yet.",
  },
  {
    title: "Do the phone's own settings",
    body: "Screen lock, SIM PIN, brightness, notifications and a few more live in the phone's own Settings, not in Tom's Phone, which only advises. “Open the phone's own settings” opens the app's page for them, with a button to the phone's Settings where there is one and the menu path where there isn't. It is easiest now, before the Home app changes: once Tom's Phone is the Home app, pressing Home lands on its screen rather than back here.",
  },
  {
    title: "Make it the Phone app, and allow calls",
    body: "“Set as Phone app” is what lets calls ring, answer and dial on the big, simple screens. The app also needs your permission to make calls. Making it the Phone app usually gives that, so “Allow calls” may already show a tick. Without it no button can dial, SOS included. The person using the phone is never asked.",
  },
  {
    title: "Add a contact",
    body: "“Add a contact” opens the same contact page the settings use: a name, a number and the colour of their button. It also asks whether the phone speaks a reminder after a missed call from them, and whether they are texted when the battery is low (the same switch covers Do Not Disturb left on) or SOS is pressed. The contact is saved when you press “Save and continue” at the end. Add the rest later, under People & buttons. Two to four people is usually right: a screen of eight names is harder to use than a screen of three.",
  },
  {
    title: "Choose the home buttons",
    body: "“Choose home buttons” is where you add the extra buttons and see how the home screen will look. The one worth adding is the Missed-call button: it shows who rang and wasn't answered, and one press calls them back. Without it, a missed call from anyone with no button of their own can't be returned from this phone. The setup page says so in amber until you add one. There is a Missed-calls list instead, for someone who can work a page: choose one, not both. Contacts, Keypad, Voicemail and Screen off are there too. Add one only if it will be used.",
  },
  {
    title: "Set how a touch counts",
    body: "Best done with the person who will use the phone. “Open the tap test” has a big button to try each way of pressing: “Tap and release” suits most people, “Tap and hold” helps when fingers brush the screen by accident, and “Accumulating touch” adds up several touches for a very shaky hand. “Set the no-touch margins” leaves empty space at the sides and bottom, so a hand gripping the phone does not press a button.",
  },
  {
    title: "Set up the SOS button",
    body: "SOS calls the emergency services. It starts in TEST: the button is amber and reads “SOS (TEST)”, pressing it calls nobody, and any SOS texts are marked TEST. It protects nobody until you make it live, when it turns red. “Set up SOS” opens the Safety page: check the number it will call, choose how many taps it needs, and make it live. To try the real thing without ringing 999, finish setup first. Then use “Make a test call” on the Safety page, with your own mobile as the number. SOS rings it once, and you have ten minutes to press SOS on the home screen. Let the person who will use the phone do the pressing: a button nobody has ever pressed is not a safety feature.",
  },
  {
    title: "Fill in the medical information",
    body: "Allergies, medications, conditions, and who to contact. Pressing SOS shows a Medical button, and holding it opens this with no PIN, so put in only what you are content for anyone holding the phone to see. Fill in the phone's own emergency information as well, in the phone's settings, usually under Safety and emergency. It works even when Tom's Phone is not on the screen.",
  },
  {
    title: "Make it the Home app, then save",
    body: "This comes last, because Android shows the home screen as soon as you choose. The setup page then comes back where you left it, with what you entered kept. Being the Home app is what makes Tom's Phone the screen the phone comes back to. Below that step is a strip to practise getting back into the settings: slide across it, or tap it seven times. Then press “Save and continue”. If a step is still red, the settings open at Start here to finish it; if no contact was added, they open at People & buttons. Until both apps are set, the top of the home screen says so in red.",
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
              Leave Do Not Disturb off on their phone, and don&apos;t set a
              Bedtime or Sleep schedule: they silence callers, and can silence
              Tom&apos;s Phone&apos;s own ring and reminders as well. The
              phone&apos;s own settings has the menu paths, and advice on carrying the phone in a
              pocket or bag, and on waking a screen that is off.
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
            Slide a finger sideways along the top line of the home screen, the
            one that usually shows their name, or tap that line seven times,
            quickly.
          </strong>{" "}
          The slide is a long, deliberate one, about half the width of the
          screen; a short flick will not do it. Either way it has to be that top line
          rather than the ones below it. The setup page has a strip to practise
          on.
        </p>
        <p className="text-muted">
          There is no icon, on purpose, so it cannot be opened by accident —
          which does mean anyone else who looks after this phone needs telling.
        </p>
        <p className="text-muted">
          After setup, every settings page closes by itself, back to the home
          screen, after 2 minutes untouched, if you turn the screen off, or if
          the phone rings. The contact page and the medical page lose anything
          not saved, and say so at the top.
        </p>

        <div className="mt-5 rounded-2xl bg-wash p-5">
          <h3 className="mt-0 mb-2 font-bold">
            If it is forgotten, or does not work
          </h3>
          <p className="m-0 text-muted">
            You are never locked out. Hand the home screen back to the
            phone&apos;s own launcher first — this needs nothing from Tom&apos;s
            Phone, so it works even when the slide and the taps will not:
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
            and try again, unhurried, with no risk of the person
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
            Tom&apos;s Phone from the app list, slide along the top line (or tap it
            seven times) to reach the settings, then go to <strong>Start here</strong> and use{" "}
            <strong>Set as Home app</strong>. The first settings screen will
            already be showing{" "}
            <em>&ldquo;Not the Home app yet&rdquo;</em> so you can see at
            a glance that this is what happened.
          </dd>

          <dt className="font-bold">Calls do not use the big call screen</dt>
          <dd className="mt-1 mb-4 ml-0 text-muted">
            The Phone role has been lost in the same way. Same place —{" "}
            <strong>Start here</strong>, then <strong>Set as Phone app</strong>.
            The first settings screen shows{" "}
            <em>&ldquo;Not the Phone app yet&rdquo;</em> while it is
            missing.
          </dd>

          <dt className="font-bold">
            They are missing calls because the phone is silent
          </dt>
          <dd className="mt-1 mb-4 ml-0 text-muted">
            Check Do Not Disturb on the phone itself. While it is on, the top
            of their home screen reads{" "}
            <em>&ldquo;Do Not Disturb on&rdquo;</em>, and after 5 minutes
            whoever gets the battery texts is texted. A ringer switched to
            silent or vibrate is not the cause: Tom&apos;s Phone&apos;s ring is
            still heard, and the volume keys cannot lower it on its own
            screens. Then check <strong>Ringing volume</strong> under{" "}
            <strong>Calls &amp; voicemail</strong>.
          </dd>

          <dt className="font-bold">
            The top of the home screen says &ldquo;Not set up to make
            calls&rdquo;
          </dt>
          <dd className="mt-1 mb-4 ml-0 text-muted">
            Tom&apos;s Phone&apos;s permission to make calls is off, so no
            button can dial, SOS included. Go to{" "}
            <strong>Start here</strong> and use <strong>Allow calls</strong>.
            Until then the missed-call reminders are silent, and a press on
            SOS tells them to use another phone. If you get the SOS texts,
            a second one says the phone could not call for help.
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
