/* =====================================================================
   content.js: ALL THE TEXT ON THE SITE LIVES HERE.

   You never need to touch index.html or main.js to update the site.
   To change a card, edit its entry in `cards` below and push to GitHub.

   Anything left as "" (empty) is hidden on the page, so you can leave
   things blank until you're ready.
   ===================================================================== */

const SITE = {
  name: "John Nguyen",

  // Set to false to turn off all animations. Visitors whose device is set
  // to "reduce motion" never see them either way.
  animations: true,

  // The "crash and reboot" intro that plays on someone's first visit.
  // Set to false to turn it off. To watch it again yourself, add
  // ?intro=on to the end of your site's address.
  intro: true,

  // The library cards start stacked, fan out like a hand of cards, then
  // spread into place when visitors scroll to them.
  // Set to false to turn it off.
  cardReveal: true,

  // ---------- Profile banner (top of the page) ----------

  // One line under your name.
  role: "Senior CS student @ UWT · future game developer",

  // What you're working on right now, shown next to the progress bar.
  // Update it as the quarter goes, or set to "" to hide it.
  now: "Artifact 5, week 4 of 5: Tome & Tile",

  // ---------- Pixel, the guide robot ----------
  // A little robot who lives in the bottom corner. On someone's first
  // visit he kicks the crashed fake page back to life, then gives a few
  // tips. After that he stays around: visitors can poke him and throw him
  // (do it enough and he gets angrier and angrier, then starts a
  // bug-squashing game), and send him away or call him back with the robot
  // button in the nav bar.
  // Edit any of his lines below. {name} becomes your first name.
  // Set guide to false to remove Pixel completely.
  guide: {
    name: "Pixel",

    // Tips for first-time visitors. Once someone clicks "Got it", they
    // won't see the tips again, but Pixel stays.
    tips: [
      "Hi! I'm Pixel. Welcome to {name}'s portfolio.",
      "Click any card in the library to see the full story behind it.",
      "Try the color dots up top. The rainbow one lets you pick any color.",
      "You can pick me up and throw me. Please be gentle.",
      "Want me gone? The robot button up top sends me on a break."
    ],

    // What he says during the crash intro, before kicking the screen.
    intro: ["Whoa. That's the wrong website!", "Hang on, I've got this.", "Okay... maybe a refresh will fix it."],
    // The error windows that pile up after his kick, one per line.
    crashErrors: ["The screen has been kicked.", "Cause: one (1) small robot.", "The small robot says this is fine."],
    // Right after the real site powers on (for visitors who already saw the tips).
    afterKick: ["Much better. Welcome!"],
    // After "Got it".
    afterTips: ["Okay! I'll hang out down here.", "Got it. I'll be right here if you need me."],
    // When a returning visitor arrives.
    welcomeBack: ["Welcome back!", "Oh hey, you're back!"],
    // When a visitor sends him away, and when they call him back.
    leaveLines: ["Okay, I'll give you some space. Bye!", "Coffee break time. Call me if you need me!", "Fine, I'll be in the server room."],
    returnLines: ["I'm back! Did you miss me?", "Reporting for duty!", "Hi again! What did I miss?"],

    // Seconds with nobody touching the page before he dozes off.
    napSeconds: 30,

    // His temper. Poking him and throwing him around fills up an anger
    // meter, and it cools off again when he's left alone. He gets
    // grumpier step by step; when the meter is full, he snaps and starts
    // the bug-squashing game. Rewrite any of these lines (each list takes
    // turns).
    temper: {
      // What he says when poked, from happy to furious:
      calm: ["Hi!", "Hehe, that tickles.", "Yes? Can I help you?", "Boop."],
      annoyed: ["Okay, you can stop now.", "I'm trying to work here.", "That's plenty of poking."],
      grumpy: ["Seriously?", "Do you poke every robot you meet?", "I'm counting, you know."],
      angry: ["HEY.", "My patience module is overheating.", "Stop. Poking. Me."],
      furious: ["ONE. MORE. TIME.", "I am warning you!", "Don't. You. Dare."],
      // When the meter fills up (said one after the other):
      snap: ["THAT'S IT! If you've got this much energy...", "...you can help me squash these bugs!"],
      // When he's cooled off after being angry:
      calmDown: ["...Okay. I'm calm. I'm calm.", "Deep breaths. Deep robot breaths."],
      // Being thrown, by how annoyed he is (happy, grumpy, angry):
      launched: ["Wheee!", "Not again!", "AAAAAAAAH!"],
      grabbed: ["Hey! Put me down!", "Where are we going now?", "PUT. ME. DOWN."],
      landed: ["Again! Again!", "Okay, that's enough flying.", "I am NOT a frisbee!"],
      afterDizzy: ["Please don't do that again.", "My circuits are rattled.", "You're on thin ice, buddy."]
    }
  },

  // ---------- Nav bar extras ----------

  // Your resume PDF. Put the file next to index.html and write its name
  // here, e.g. "resume.pdf". While this is "", the Resume button is hidden.
  resume: "",

  // ---------- About section ----------

  about: "Senior CS student who likes to make cool things. Someday I hope to become a video game developer.",

  // Languages and tools you use. These are starting guesses: add, remove,
  // or reorder them.
  skills: ["Java", "SQL", "HTML", "CSS", "JavaScript", "Git"],

  // ---------- Contact section ----------

  // A short line inviting people to reach out.
  contactMessage: "Want to talk about games, code, or one of my projects? Reach out.",

  // Your time zone, so visitors can see your local time and know when
  // you're likely to reply. Set timeZone to "" to hide the clock.
  // Other examples: "America/New_York" (Eastern), "America/Chicago" (Central).
  timeZone: "America/Los_Angeles",
  timeZoneLabel: "Pacific Time",

  // Fill in the ones you want to show; leave the rest as "".
  // Only add things you're fine with anyone on the internet seeing.
  // While all of them are empty, the section shows greyed-out
  // "Not linked yet" slots as a reminder.
  contact: {
    email: "nguyenjohn922@gmail.com",      // e.g. "john@example.com"
    github: "https://github.com/Danny-Defeato",     // e.g. "https://github.com/your-username"
    linkedin: "",   // e.g. "https://www.linkedin.com/in/your-name"
    itch: "",       // itch.io page for your games, e.g. "https://your-name.itch.io"
    discord: ""     // your Discord username, e.g. "john_dev"
  },

  // ---------- Small pieces of interface text ----------
  // Headings, labels and buttons. {done}, {total} and {title} are
  // filled in automatically.
  ui: {
    eyebrow: "Portfolio",
    continue: "Continue",
    progress: "{done} / {total} artifacts",
    nowLabel: "Now",
    navAbout: "About",
    navArtifacts: "Artifacts",
    navContact: "Contact",
    aboutHeading: "About me",
    skillsHeading: "What I work with",
    artifactsHeading: "My library",
    latest: "Latest",
    done: "shipped",
    wip: "in progress",
    idea: "idea",
    artifact: "Artifact",
    stickerNew: "NEW!",
    stickerWip: "WIP",
    details: "Details",
    open: "Open it",
    close: "Close",
    resume: "Resume",
    colorPicker: "Color",
    customColor: "Pick your own color",
    skipIntro: "Skip intro",
    pixelToggle: "Show or hide {name}",
    pixelBot: "{name}. Click to poke him, or drag him around.",
    pixelOw: "OW!",
    pixelDizzy: "Everything is spinning...",
    pixelAwake: "I'M AWAKE!",
    pixelExcuse1: "I was just... resting my pixels.",
    pixelExcuse2: "I wasn't sleeping. I was buffering.",
    pixelLight: "Whoa, bright! Good thing I brought shades.",
    pixelDark: "Ahh, much better. Shades off.",
    // Lines separated by | take turns.
    pixelPaint: "Ooh, new paint!|Do I look faster? I feel faster.|This color really brings out my eyes.|Fresh.",
    // What he says about a card you hover, if the card has no `pixel` line.
    pixelCard_done: "{title}! One of my favorites.",
    pixelCard_wip: "{title} is still being built. Exciting!",
    pixelCard_idea: "{title} is just an idea for now.",
    pixelGameWin: "We make a great team!",
    pixelGameLose: "Eh, close enough.",
    crashTitle: "Screen.exe",
    bugTitle: "main.js · Bug hunt",
    bugQuit: "Quit",
    bugAgain: "Play again",
    bugClose: "Close",
    bugSquash: "Squash bug",
    bugCheers: "Got one!|Squashed!|Nice!",
    bugWin: "Ship it! {count} bugs squashed.",
    bugLose: "{count} bugs squashed. The rest are now features.",
    guideNext: "Next tip",
    guideClose: "Got it",
    guideLabel: "Tips",
    localTime: "My local time",
    contactHeading: "Contact",
    contactTitle: "Let's connect",
    email: "Email",
    github: "GitHub",
    linkedin: "LinkedIn",
    itch: "itch.io",
    discord: "Discord",
    copy: "Copy",
    copied: "Copied!",
    notLinked: "Not linked yet",
    backToTop: "Back to top",
    darkMode: "Dark mode",
    footer: "Built with HTML, CSS and JavaScript."
  },

  /* -------------------------------------------------------------------
     THE FIVE ARTIFACT CARDS
       number      which artifact this is (1 to 5)
       status      "idea"  - a placeholder (greyed out, like a game you
                             don't own yet)
                   "wip"   - you're building it (gets a WIP sticker)
                   "done"  - finished (full color; the newest one gets
                             a NEW! sticker)
       link        URL of the artifact; leave as "" for no link
       cover       optional screenshot for the card's cover, e.g.
                   "images/artifact2.png". Leave "" to use generated art.
       title       the card's heading
       reflection  short version shown on the card. For "done" cards: a
                   few sentences on how it went. For ideas: your idea.
       details     optional longer version shown when someone clicks
                   the card. Leave "" to reuse the reflection. A blank
                   line (\n\n) starts a new paragraph.
       images      optional extra screenshots for the details view,
                   e.g. ["images/a2-menu.png", "images/a2-game.png"]
       pixel       optional line Pixel says when someone hovers the card.
                   Leave "" for a default line based on the status.
     Put image files in an `images` folder next to index.html.
     ------------------------------------------------------------------- */
  cards: [
    {
      number: 1,
      status: "done",
      link: "./",
      cover: "",
      title: "This portfolio",
      // DRAFT: rewrite this in your own words before you submit.
      reflection: "My first site deployed with GitHub Pages. I compared a lot of designs before landing on a game launcher style, and kept all the text in one file so updating a card takes a minute.",
      details: "",
      images: [],
      pixel: "Hey, that's where I live!"
    },
    {
      number: 2,
      status: "done",
      link: "https://github.com/Danny-Defeato/time-tracker",
      cover: "images/artifact2-cover.png",
      title: "Time Tracker",
      // DRAFT: rewrite this in your own words before you submit.
      reflection: "A web app I will use to track how long I spend on studying, coding and everything else. It was a little tricky to develop, so I looked at other task tracker apps and websites to draw inspiration. I planned it in phases, tested features before committing, and kept a log of every request and decision.",
      details: "A time tracker that runs in the browser. Start a timer for whatever you're working on, and see time per task for today, any past day and the last 7 days. It also handles time you forgot to track, daily goals, themes, and Excel export. Everything stays in your own browser.\n\nTry it: danny-defeato.github.io/time-tracker. The repository's LOG.md records what I asked for, what changed, and what I decided or dropped.",
      images: ["images/artifact2-today.png"],
      pixel: "Your time tracker! It says I've been thrown around for 3 hours today."
    },
    {
      number: 3,
      status: "done",
      link: "https://github.com/Danny-Defeato/stuck-coach",
      cover: "",
      title: "Hint Coach",
      // DRAFT: check this still sounds like you before you submit.
      reflection: "The model, working through my code, gave me decent questions to guide me through fixing errors in sample Java code. I was surprised it worked at all. The questions were vague enough to inch me closer to the answer without saying it outright. Next I'd add more language support and make /stuck a global command.",
      details: "Hint Coach is a Claude Code command (/stuck) that helps a student whose Java code won't build. It runs the build itself, then asks a model to explain the real error in plain words and give a hint that gets more specific each time it's used. Plain code decides how much help is allowed and checks that the model never hands over the whole answer.\n\nThe model's job is small: explain the error, write a hint or a question, and judge whether a student's own sentence matches what they fixed. My code runs the build, tracks the hint level, enforces the limits, checks every reply, and saves the files. It also has policy modes, a duck mode that only asks questions, a /fixed reflection step, and a hook that offers help after three failed builds.\n\nThe repository has a README, a step-by-step tutorial, and a LOG.md that records what I asked for, what changed, what the model got wrong, and what I decided.",
      images: [],
      pixel: "Stuck on a bug? This one asks questions and won't spoil the answer."
    },
    {
      number: 4,
      status: "done",
      link: "https://github.com/aalemany00/CouchCrew",
      cover: "images/artifact4-cover.png",
      title: "CouchCrew",
      reflection: "In the final stretch I also added a movie volume control and made shared screens play on the big cinema screen, and I learned to run the production build before every push after a stray CSS brace broke our deploy twice.",
      details: "CouchCrew is a website where a group joins a room by link, chats, turns on camera or screen share, and watches the same video together, with no app to install. We built it as a team of three: Adrian did rooms, chat and the live backbone, Henry did video and screen share, and I did Job C, synced watch-party playback.\n\nMy part: when the room's leader plays, pauses or seeks a YouTube video, everyone else's player follows. It uses the YouTube player API and the server's relay. A late joiner asks the room for the current moment, seeks are detected by polling because YouTube has no seek event, and a heartbeat every 5 seconds corrects drift. I tested it with two real browser tabs, and later on phones with my teammates. Adrian later changed my \"anyone can control it\" choice to leader-only, and the player keeps that rule.\n\nI also did a research spike on syncing Netflix and Hulu. DRM blocks it, and the only workaround needs every viewer to install an extension and hold their own subscription, so we dropped it. Screen share covers watching those services, and the reasoning is in the log.\n\nWe worked in branches with reviewed pull requests, and the repository's LOG.md records what each of us decided, built or dropped. Live site: couch-crew.vercel.app",
      images: [],
      pixel: "Movie night, but everyone's far apart. Press play together!"
    },
    {
      number: 5,
      status: "wip",
      link: "https://github.com/Henry-theBinaryBuddies/TomeAndTile",
      cover: "images/artifact5-cover.png",
      title: "Tome & Tile",
      reflection: "This week's workflow was about the same as last week. I looked at the issues assigned to me and worked through them with Claude. The follow-up questions with Henry were simple, since I just had to comply with whatever he asked for in review. Nothing really came up as a difficulty this week. We ran our mock game test today, and it went smoothly overall. The only issues were spells being a bit janky and targeting more people than they should, the chat log showing the dice roll values before the dice animation finishes, and the initiative bar not showing up for players. I expect us to iron these out by the end of next week.",
      details: "Tome & Tile is a browser app for playing tabletop role-playing games online: a shared map, chat, dice, initiative order and video, all in one window. We're a team of three. Henry owns the server, the rules and the map renderer, Adrian does integrations and video, and I build the web interface around the map.\n\nWeek 1 of 5: I set up my machine and read the project's rules (each person only edits their own folders, and every change goes through a reviewed pull request). I built the app shell, with panels that can dock to different sides and turn into tabs on a phone. Then I wrote three pieces, each as its own pull request: a socket client that talks to the server and rebuilds the game state from its messages; a chat and dice panel with roll cards; and an initiative bar that shows whose turn it is. I tested them against a mock server and in two browser tabs, one as the GM and one as a player.\n\nWeek 2 of 5: This week was about finishing the first milestone. Henry reviewed my first pull requests and I fixed what he asked for, so the socket client, the chat and dice panel and the initiative bar are in the project. I then built the map canvas, which connects the map renderer to the page and sends token moves back through the socket client, and a GM-only control for setting the map image: the GM picks a picture, the page uploads it, and every player sees the new map. Errors show our own plain messages and the control can be retried. I checked it in two browser tabs against the real server. I also started the next milestone (a video panel, character sheet and ability results in chat) and opened those as pull requests too.\n\nStill open: the next milestone's pull requests are waiting for review, and picking targets by clicking on the map depends on the renderer work Henry is doing. The repository has a dev log with an entry for each pull request.\n\nWeek 3 of 5: This week was the third milestone, and the web side of it is now in the project. I built health badges, condition chips with timers, encounter controls on the initiative bar, GM tools and GM override buttons, a phone layout, healing rolls on result cards, and per-token resource counts on the character sheet. They were a chain of pull requests, each waiting on the one before it, and Henry's reviews led to fixes such as showing how many rounds a condition has left. On the map, I built the part where a GM imports a creature, places it on the map as a token, and removes tokens (pull request #147: https://github.com/Henry-theBinaryBuddies/TomeAndTile/pull/147). Henry built the server and rules behind all of this, and Adrian built the Creature Cauldron importer. I checked my work in a browser against the real server. Still open: video has not been tried on a live call yet, and I have opened the next milestone's polish pull requests (a connection banner, clearer messages for an empty map or sheet, and touch sizes that apply on phones only).\n\nWeek 4 of 5: This week was the fourth milestone, the polish before our class demo. The polish pull requests I opened last week were merged, and I fixed Henry's review of my layout pull request (also merged), so docked panels now stay inside their size limits and the dividers work again. Then I built four things, each as its own pull request: a strip over the map that says whose turn it is, with a how-to card the first time someone opens the table (pull request #199); chat that stays after a reconnect or a reload instead of disappearing (pull request #198, merged); a video panel that says when a call dropped and offers a one-tap rejoin (pull request #200); and a demo script with a fallback plan in case the network or the video fails (pull request #201). Henry reviewed each one and I fixed his points, for example a phone layout where the turn strip covered the prompt for picking a target. Henry built invite-link sign-in, 3D dice and a live-check guide for the deployed site, Adrian built the demo campaign, and Henry added a second player to it so two people can play. Still open: dragging images and creature files onto the map is waiting on a map hook from Henry, and we still need a timed rehearsal on the live site, a recorded backup video and a video test on real devices. The part that was mine: I built the chat and dice panel keeping its history across a reconnect or a reload instead of clearing it (pull request #198: https://github.com/Henry-theBinaryBuddies/TomeAndTile/pull/198).",
      images: ["images/artifact5-app.png"],
      pixel: "Roll for initiative! I rolled a 1. Don't tell anyone."
    }
  ]
};
