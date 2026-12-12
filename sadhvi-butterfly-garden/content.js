/* ================================================================
   SADHVI'S BUTTERFLY GARDEN  ·  everything you can edit lives here
   ----------------------------------------------------------------
   - Text in "quotes" or `backticks` can be changed freely.
   - Keep the commas and brackets where they are.
   - Photo paths point into the assets/ folder.
   ================================================================ */

window.CONTENT = {

  herName: "Sadhvi",
  fromName: "Arnab",
  age: 18,

  /* ---------- 1. COUNTDOWN LOCK ----------
     Before this moment she sees a countdown instead of the site.
     Nepal is UTC+05:45. Set enabled:false to switch the lock off.
     You can always peek by adding ?preview to the URL, e.g.
     https://your-site.vercel.app/?preview                       */
  countdown: {
    enabled: true,
    unlockAt: "2026-12-13T00:00:00+05:45",
    title: "Shhh. Something is still in its cocoon.",
    subtitle: "Come back when it's officially your birthday.",
  },

  /* ---------- 2. THE GATE ----------
     A question only she can answer. Answers are compared loosely
     (case, spaces, dots, slashes and dashes are ignored), so
     "6-10", "6/10", "6.10" and "6 10" all match "6-10".          */
  gate: {
    question: "When did a certain someone first confess he'd caught feelings?",
    hint: "Day, then month. 2026. You were very skeptical.",
    answers: ["6-10", "6-10-2026", "6 oct", "6 october", "october 6", "oct 6", "6th october", "06-10", "6/10/2026"],
    wrongReplies: [
      "Hmm. Wrong. Are you even Sadhvi?",
      "Nope. The butterflies are judging you a little.",
      "Close? Maybe? No.",
      "Think back to the day you were very, very skeptical.",
    ],
  },

  /* ---------- 3. HERO ---------- */
  hero: {
    kicker: "13 December 2026",
    title: "Happy 18th, Sadhvi",
    subtitle: "A little garden I grew for you. Scroll slowly, tap everything, and find the notes I hid.",
  },

  /* ---------- 4. CHILDHOOD PHOTOS / VIDEOS ----------
     Drop files into assets/childhood/ and list them here.
     type: "image" or "video". Anything missing is hidden
     automatically, so unfilled slots never show up broken.       */
  childhood: [
    { type: "image", src: "assets/childhood/baby-tongue.jpg",     caption: "Tiny Sadhvi. Already the cheeks." },
    { type: "image", src: "assets/childhood/baby-green-top.jpg",  caption: "Two teeth and a whole lot of joy." },
    { type: "image", src: "assets/childhood/baby-white-dress.jpg",caption: "Very busy with very important baby things." },
    { type: "image", src: "assets/childhood/baby-mom-lap.jpg",    caption: "Safe in mumma's lap." },
    { type: "image", src: "assets/childhood/baby-smile.jpg",      caption: "That smile was always there." },
    { type: "image", src: "assets/childhood/baby-stripes.jpg",    caption: "Serious baby business." },
    { type: "image", src: "assets/childhood/baby-collage.jpg",    caption: "Six reasons the world got cuter." },
    { type: "image", src: "assets/childhood/little-frock.jpg",    caption: "Princess, ready for her close-up." },
    { type: "image", src: "assets/childhood/red-sweater.jpg",     caption: "Teddy bear era." },
    { type: "image", src: "assets/childhood/memories-collage.jpg",caption: "Little moments, big cheeks." },
    { type: "image", src: "assets/childhood/red-traditional.jpg", caption: "All dressed up, so graceful already." },
    { type: "image", src: "assets/childhood/pink-dress.jpg",      caption: "The pose. Picky about her angles since day one." },
    { type: "image", src: "assets/childhood/balcony.jpg",         caption: "Dreaming over the city." },
    { type: "image", src: "assets/childhood/red-coat.jpg",        caption: "Fashion icon in a red coat." },
    // add more: { type: "video", src: "assets/childhood/video-1.mp4", caption: "..." },
  ],


  /* ---------- 4b. FLOATING STICKERS ----------
     Cut-outs of her that sit in the corners of sections.
     Tap one and it wiggles and says its line.
     where: the section id it sits in. side: "left" or "right".  */
  stickers: [
    { src: "assets/stickers/laughing.webp",    where: "#childhood",   side: "right", caption: "Cheeks hurting already." },
    { src: "assets/stickers/sari-side.webp",   where: "#story",       side: "right", caption: "Main character energy." },
    { src: "assets/stickers/cheek-hide.webp",  where: "#certificate", side: "left",  caption: "No photos of the cheeks. They're under contract." },
    { src: "assets/stickers/peek.webp",        where: "#catch",       side: "right", caption: "Psst. Catch them all." },
    { src: "assets/stickers/uniform.webp",     where: "#quiz",        side: "left",  caption: "Invigilator Sadhvi is watching." },
    { src: "assets/stickers/black-dress.webp", where: "#cake",        side: "right", caption: "Birthday girl, arriving." },
    { src: "assets/stickers/blue-kurta.webp",  where: "#hero",        side: "left",  caption: "Shades of blue, as always." },
    { src: "assets/stickers/mirror-selfie.webp", where: "#story",     side: "left",  caption: "Butterfly on the phone. Called it." },
    { src: "assets/stickers/cheering.webp",    where: "#catch",       side: "left",  caption: "Go go go!" },
    { src: "assets/stickers/sari-smile.webp",  where: "#quiz",        side: "right", caption: "This smile. That's the whole website." },
    { src: "assets/stickers/white-dress.webp", where: "#cake",        side: "left",  caption: "Make a wish!" },
    { src: "assets/stickers/hand-ring.webp",   where: "#letter",      side: "right", caption: "Tiny hands. Perfect for my gloves." },
  ],
  usPhoto: { src: "assets/stickers/us.webp", caption: "us." },

  /* ---------- 5. TIMELINE ----------
     Each stop on the golden path. photos is optional.            */
  timeline: [
    {
      date: "The very first time",
      title: "A simple glow",
      text: "You were this jolly person with a calming energy. A simple glow.",
      photos: ["assets/photos/first-call-smile.jpg"],
    },
    {
      date: "Before everything",
      title: "The surprise party agent",
      text: "You planned a whole birthday surprise for your mom, all on your own. Thoughtful, sneaky, a little chaotic. Very you.",
      photos: [],
    },
    {
      date: "6 October 2026",
      title: "The confession",
      text: "I said I might have caught a bit of feelings. You were skeptical, and patient. So I told you, jokingly, then clearly.",
      photos: ["assets/photos/hand-over-mouth.jpg"],
    },
    {
      date: "October nights",
      title: "Calls that ate the clock",
      text: "Hours on call that feel like minutes. I never want to hang up.",
      photos: ["assets/photos/laughing-pearls.jpg", "assets/photos/giggles.jpg"],
    },
    {
      date: "24 October 2026",
      title: "The Cheek Ownership Declaration",
      text: "A historic, legally binding day.",
      photos: [],
      link: "#certificate",
    },
    {
      date: "29 October 2026",
      title: "Roblox nights",
      text: "Me driving, Yara_yeee riding. Core memory.",
      photos: ["assets/photos/roblox-scooter.jpg", "assets/photos/roblox-hospital.jpg"],
    },
    {
      date: "30 October 2026",
      title: "A collage, and a little something",
      text: "You spent ten whole minutes on a collage of me. Then, surprise surprise: a cute lil panda.",
      photos: ["assets/photos/gifts.jpg"],
    },
    {
      date: "31 October 2026",
      title: "Your portrait",
      text: "I sketched you in your cutesy, bubbly style. Your pictures put music in my head.",
      photos: ["assets/photos/reading.jpg"],
    },
    {
      date: "November 2026",
      title: "The escape room day",
      text: "The first time I got to see you in person.",
      photos: [],
    },
    {
      date: "14 November 2026",
      title: "The blue gate, and Godawari",
      text: "Your chin on my shoulder, like we were facing the world together. Holding hands in Godawari.",
      photos: ["assets/photos/hairclips.jpg"],
    },
    {
      date: "Every night since",
      title: "Faces only I get to see",
      text: "Sleepy you, thinking you, writer you, bunny you.",
      photos: ["assets/photos/sleepy-1.jpg", "assets/photos/writer-mode.jpg", "assets/photos/bunny-hood.jpg"],
    },
    {
      date: "13 December 2026",
      title: "Eighteen",
      text: "And here you are. Happy birthday, my favourite person.",
      photos: ["assets/photos/arms-up.jpg"],
    },
  ],

  /* ---------- 6. LITTLE NOTES scattered across the page ----------
     Folded notes she can tap open. Add or remove as you like.    */
  notes: [
    "You laugh until your cheeks hurt, then try to stop abruptly, and fail. Every single time.",
    "You hide your smile behind your hand, but your cheeks always snitch on you.",
    "Big beautiful lashes. That's it. That's the note.",
    "I smile when you smile, then you smile because I'm smiling, and we're stuck in that loop. Best loop ever.",
    "Your random day updates and rants are my favourite podcast.",
    "Freedom is the ability to choose consciously. I love that we believe the same thing.",
    "Your hands in my hoodie. My gloves on your tiny hands.",
    "I find your presence very precious.",
  ],

  /* ---------- 7. CATCH 18 BUTTERFLIES ----------
     One per year. Each caught butterfly reveals one of these.
     Keep exactly 18 (extras are ignored, fewer will repeat).
     photo is optional.                                          */
  butterflies: [
    { text: "Year 1: the world got your cheeks." },
    { text: "Your words feel so heartfelt to me. Every single one.", photo: "assets/photos/writer-mode.jpg" },
    { text: "Certified bunny. No further questions.", photo: "assets/photos/bunny-hood.jpg" },
    { text: "Yara_yeee is basically you. First in line the day you publish." },
    { text: "Me when I say 'one more minute' on a call:", photo: "assets/photos/bored-face.jpg" },
    { text: "You smile over my smiles, and I smile when you do." },
    { text: "You're very picky, and you're always right about it. I was accurate, admit it.", photo: "assets/photos/pout.jpg" },
    { text: "Calculating exactly how much I like you:", photo: "assets/photos/thinking.jpg" },
    { text: "You want to give your future kids the whole world. That's your heart, right there." },
    { text: "Paparazzi not allowed.", photo: "assets/photos/hand-cam.jpg" },
    { text: "Most pullable cheeks in the world. Just like a cute kid's." },
    { text: "I love your taste in music. Our song is waiting for you at the end.", photo: "assets/photos/talking-clip.jpg" },
    { text: "Time flies on calls with you. Filing a formal request for more time." },
    { text: "Face-palm laugh. My favourite genre.", photo: "assets/photos/face-palm-laugh.jpg" },
    { text: "I sang Kaavish's Daikho, just for you. Exclusive. Never to be repeated. (Maybe repeated.)" },
    { text: "Showing me pictures like they're top secret evidence.", photo: "assets/photos/phone-photo.jpg" },
    { text: "Your big beautiful lashes. That's the whole note." },
    { text: "Year 18: you. Here. Glowing. Happy birthday.", photo: "assets/photos/eye-rub-smile.jpg" },
  ],

  /* ---------- 8. THE CHEEKY QUIZ ----------
     correct:false buttons run away when she tries to tap them.  */
  quiz: [
    {
      q: "Who legally owns Sadhvi's cheeks?",
      options: [
        { label: "Arnab (it's in writing)", correct: true },
        { label: "Sadhvi herself", correct: false },
      ],
      right: "Correct. The Supreme Court of Cuteness agrees.",
    },
    {
      q: "Who laughs until her cheeks hurt, then fails to stop?",
      options: [
        { label: "Sadhvi, every single time", correct: true },
        { label: "Nobody, she's very composed", correct: false },
      ],
      right: "Correct. Cutest failure in history.",
    },
    {
      q: "Who's going to be a great writer one day?",
      options: [
        { label: "Sadhvi (Yara_yeee approves)", correct: true },
        { label: "Not me", correct: false },
      ],
      right: "Obviously. I'm first in line for a signed copy.",
    },
    {
      q: "Is Arnab annoying?",
      options: [
        { label: "Never. He's a whole vibe.", correct: true },
        { label: "A little bit", correct: false },
      ],
      right: "I knew you'd say that.",
    },
    {
      q: "Do you love me?",
      options: [
        { label: "Yes", correct: true },
        { label: "Obviously yes", correct: true },
        { label: "No", correct: false },
      ],
      right: "Both answers were correct. I love you too.",
    },
  ],
  quizTaunts: ["Nice try.", "Nope.", "Too slow.", "That button has left the chat.", "Not today.", "Try the other one."],

  /* ---------- 9. CERTIFICATE ---------- */
  certificate: {
    title: "Legal Declaration of Cheek Ownership",
    body: "This document hereby declares that Ms. Sadhvi's cheeks belong to Arnab. This declaration shall remain valid indefinitely, unless amended by mutual agreement or challenged in the Supreme Court of Cuteness.",
    department: "Arnab's Property Department",
    signedBy: "Arnab",
    witness: "Mr. Sarkari Jagirdaar",
    date: "24 October 2026",
    footer: "This agreement is final and legally binding in the Court of Arnab.",
  },

  /* ---------- 10. MUSIC ----------
     Put your own mp3 files in the music/ folder with these names.
     If a file is missing, the site simply stays quiet.          */
  music: {
    background: { src: "music/pretty-little-baby.mp3", title: "Pretty Little Baby" },
    finale:     { src: "music/perfect.mp3",            title: "Perfect" },
  },

  /* ---------- 10b. MY BIRTHDAY WISH FOR HER ----------
     Appears right after the candles are blown out, above the letter.
     One line per item in the list.                               */
  wish: {
    kicker: "you made your wish. here's mine for you.",
    title: "My wish for you, at eighteen",
    lines: [
      "I wish that this year showers you with everything you want that is good for you, and more than you can even imagine.",
      "I wish things come to you easily, the way good things should.",
      "I wish you the architect's life you dream of. Your own firm one day, your name on the door, buildings that started as a sketch in your head. You must, and you will.",
      "I wish you the courage to beat every \"what if not\". Those fears are loud, but you are stronger. Try anyway. You'll surprise yourself.",
      "I wish your mum is always happy and always proud of you. You care for your family no matter what, and that is one of the most beautiful things about you. You're a keeper, Sadhvi. A real one.",
      "I wish you growth, success, and so much happiness. The kind that makes your cheeks hurt.",
      "And whatever we discover along the way, I'll stick by you. Every step.",
    ],
    closing: "Happy 18th. This is my most genuine wish, from the bottom of my heart.",
  },

  /* ---------- 11. THE LONG LETTER ----------
     One paragraph per line in the list.                          */
  letter: {
    greeting: "My dearest Sadhvi,",
    paragraphs: [
      "Happy 18th birthday. I've been trying to figure out how to start this for days, and I keep landing on the same thing: the first time I saw you, you had this simple glow. I find most people's energy restless, a little unsettling even. Yours was calm. It still is. Being around you, even through a phone screen at 2 AM, feels like the quietest, happiest place I know.",
      "I still think about the day I told you I might have caught a bit of feelings. You were so skeptical, and so patient, and you asked me what the actual feelings were. I'm glad I told you. And I'm so glad that one morning you wrote back that you'd been feeling this deep connection too, this weird pull towards me. My whole morning was made. Honestly, my whole month was.",
      "You laugh until your cheeks hurt and then try to stop, and you fail every time, and it's the cutest thing I've ever seen. You hide your smile behind your hand like that's going to work. It doesn't. Your cheeks give you away. (They're legally mine anyway. There's paperwork.)",
      "I'm a very calculative person with time. You know this. But with you, time just disappears. We laugh at everything, we stare at the wall, we stare at each other, and then we're stuck in that loop of smiling because the other one is smiling. I've never had that with anyone. I don't want to be anywhere else.",
      "I love how you write. You express yourself so well, and every word of yours feels heartfelt to me. Yara_yeee is so much like you, and I hope one day, whenever you choose, the world gets to read what you write. I'll be the first one in line. I'll be the loudest one there.",
      "I love how picky you are, how you know exactly what you like and won't have it any other way. I love your taste in music. I love that you believe what I believe, that things are meant to be tried but never to be slaves to, and that freedom is choosing consciously. I want you to experience everything the world has to offer, find out what suits you, and build yourself gracefully. I'll be right there cheering.",
      "I love the way you talk about one day being a mom, giving your child the whole world and letting them do what they truly enjoy. It says everything about your heart. When I look at you I see so much warmth and care, so much nurturing in you. (Yes, my dreams come a little too often. I'm still waiting to hear yours.)",
      "The day at the blue gate is one I'll keep forever. Your hand on my shoulder, your forehead on my back, your chin on my shoulder like we were facing the world together. Your hands in my hoodie. My gloves swallowing your tiny hands. Godawari, holding hands, quietly judging every pre-wedding photoshoot. Your big beautiful lashes. Those too-soft cheeks.",
      "I want to do so good, for myself, for my family, and for you. Your presence in my life is precious to me, Sadhvi. Thank you for the panda, the collage, the late-night talks, the random updates, the laughter until your cheeks hurt. Thank you for being exactly you.",
      "Eighteen looks beautiful on you. I can't wait to see everything you become.",
    ],
    signoff: "Always yours,",
    signature: "Arnab",
    ps: "P.S. Happy birthday, pretty lil baby. The cheeks are still legally mine.",
  },
};
