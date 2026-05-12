import { useState } from "react";
import { PoemReader, type Poem } from "@/components/PoemReader";

const POEMS: Poem[] = [
  {
    title: "Nicole",
    subtitle: "An acrostic for you",
    accent: "rose",
    lines: [
      "N — Never have I known a softer light,",
      "I — In your laugh the universe feels right.",
      "C — Calm as dusk, yet bright as morning gold,",
      "O — Of every story, yours I want to hold.",
      "L — Love, in your name, learns how to bloom.",
      "E — Every heartbeat, an echo of your room.",
    ],
  },
  {
    title: "Nyasha",
    subtitle: "Grace, in motion",
    accent: "gold",
    lines: [
      "Grace walks the way you walk —",
      "soft as candlelight on velvet,",
      "kind as rain on tired roses.",
      "When the world forgets its tenderness,",
      "I remember it in you.",
    ],
  },
  {
    title: "Mutore",
    subtitle: "A name like a promise",
    accent: "plum",
    lines: [
      "Some names are spoken; yours is sung.",
      "It rises like incense, slow and warm,",
      "and settles in the quiet of my chest",
      "where the most honest things live.",
      "Mutore — a melody I will never finish learning.",
    ],
  },
  {
    title: "Found you",
    subtitle: "When I needed you most",
    accent: "rose",
    lines: [
      "Found her when I needed her",
      "She saved me from a phase of depression",
      "Her presence was joyful",
      "Her arrival filled with delight",
      "Eyes that lit up my mood",
      "A voice that drove darkness away",
      "Elegance that scared the demons in me",
      "A touch that warmed me up",
      "Love that brought me back to life",
      "A kiss that woke me up from my illusions",
      "She was not a stranger anymore",
      "But my angel",
      "She made me fall so deep",
      "And made me think of her day and night",
      "She just said, 'hie'",
      "And turned into my whole world",
      "She gave fast replies",
      "And made the nights longer",
      "She was open to the long walks",
      "And the park looked so short",
      "She had bright eyes",
      "That opened up my heart",
      "A beautiful dimpled smile on her face",
      "Was enough to light the darkest of rooms",
      "No one could make loving someone feel this great",
      "The way I felt loving you",
      "It was the thought of you",
      "That brought so much joy to my heart",
      "Just your smile",
      "Kept my heart calm in all moments",
      "It's the love you provide",
      "That calms the storm in my mind",
      "Your beauty alone is enough to keep me in dreamland",
      "I want my whole life to revolve around you",
      "I want my days to start with you and end with you",
      "I want your sweet voice at 6am waking me up",
      "And singing me lullabies to take me to sleep",
      "Above all",
      "I want to spend the rest of my life with you",
      "We were so close to forever but that was not destiny",
      "Destiny was being so close to having it all but losing it in one moment",
      "We had all the signs of a good couple",
      "But fate never let us have what we yearned for",
    ],
  },
  {
    title: "Close to Forever",
    subtitle: "In a moment of terror",
    accent: "gold",
    lines: [
      "We were so close to forever but in a moment of terror",
      "Forever became nothing but a myth",
      "We forgot the promises we made to each other",
      "And everything we built shattered in that one moment",
      "",
      "We were so close to forever",
      "Until one bad day tore us apart",
    ],
  },
  {
    title: "A Letter to my Angel",
    subtitle: "More than you'll ever know",
    accent: "plum",
    lines: [
      "Nicole",
      "I've grown so attached to you from the day you arrived and I didn't think I'll be this attached though. I love the little moments I spend with you, I love everything that I get to do with you. To take it further I'll say I love you. I love you so much at this point I'm not complete without you around. My mood isn't the same when you're not there. I'll close my eyes every night and say my prayer and in that prayer I always ask God to protect you first before protecting what you and I share.",
      "I told you that I'm afraid to lose you and I'm afraid to wake up one day and all of a sudden you're no longer a fan of the way I treat you. Ultimately the goal it to treat you like my little queen, like my baby and it's the only way I know how to love a person. Told you I'm simply a lover boy and that's the side of me I want you to experience the most. From little dates together, long walks and so much more I want to live all that with you by my side.",
      "You asked that we remain the way we are for a while and honestly I'm fine with that, in the end I wish to propose to you and ask you to be my girlfriend in a proper way, without the reels, without the poems but just me letting it out. You're so much more to me than you'll ever know. Everything lately reminds me of you and I find myself smiling all alone when I think of you.",
    ],
  },
  {
    title: "My Rare Gem",
    subtitle: "Irreplaceable",
    accent: "rose",
    lines: [
      "You're my precious rare gem, my irreplaceable. The supposed love of my life. For you I want to try over and over again until we get it right. Teach me how you want to be loved and I'll learn, tell me what's bothering you and I'll make sure it disappears and leaves a smile on your face.",
      "You're already my sunflower, my 1000 tries until I get it right, my forever wish. You're every fairy tale character I could think of. You're my Fiona and I'm your Shrek, My Eleven and I'm your Mike.",
      "If any day you ever feel the need to talk I'll be there for you no matter how busy I am. Because you're worth every poem, yes you deserve it all and why do I say so. When I look into your eyes I see a girl I want to give my heart to, a girl I want to love unconditionally.",
      "I hope you know that to me you're worth everything whether I'm turning into Gru and steal the moon for you you're worth all the trouble and hustle I'll go through just to keep you around. My life revolves around you, you're my world, my princess, my queen, my love, my everything, my number 1.",
    ],
  },
  {
    title: "Stars in your Laugh",
    subtitle: "Night bends softer",
    accent: "gold",
    lines: [
      "Night bends softer when you're near",
      "In your laugh the stars appear",
      "Caught in moments we've outgrown time",
      "Only your name feels like a rhyme",
      "Let the world keep all its noise",
      "Endless peace is in your voice",
      "",
      "Never thought a heart could know",
      "Yearning that could bloom and grow",
      "As sure as dawn, as wild as sea",
      "Sweet pumpkin, stay with me",
      "Home is not a place you see",
      "Always it's been you for me",
    ],
  },
  {
    title: "My Reset Button",
    subtitle: "Your face is my focus",
    accent: "plum",
    lines: [
      "No other photo stops my scroll like yours does",
      "I save your pictures as proof that some days are soft",
      "Can I say it straight? Your face is my new focus",
      "On bad days your photo is my reset button",
      "Loud rooms get quieter each time I picture your face",
      "Every screenshot of you is something bookmark I keep returning to",
      "",
      "No one makes my thumbs hover deep into the night time",
      "You're the chat I never close",
      "Any minute you text my whole day rearranges itself",
      "Seriously you're my favorite distraction and best focus",
      "Honestly I'm saving courage to propose to you properly",
      "All I want is it see you laugh in person the way I imagine it daily",
      "Night after night I catch myself zooming in on the corner of your smile",
      "I keep you laugh in my head because each time I hear it, it sounds different",
      "Calm shows up when I see you, even if it's just pixels",
      "Only you make me want to be this interesting, not just busy",
      "Let me be clear, you're occupying nice parts of me",
      "Even my mirror has opinions now, and they're all you",
    ],
  },
  {
    title: "Margins of Everything",
    subtitle: "Falling for you",
    accent: "rose",
    lines: [
      "Now you're the margins of everything I do",
      "You've moved into my head without asking, and I left the door open",
      "All day I'm collecting little things to tell you",
      "Somehow you make ordinary Tuesdays feel like a prologue",
      "Here's the truth, you're already home in me",
      "Again, I'm choosing honesty, I'm falling for you",
      "Never thought a lock screen could make me breathe slower",
      "In my chest there's a new room with your name on the door",
      "Crazy how quickly you became my default daydream",
      "Often I open our chat to write down poems I never send",
      "Lately even my playlists sound like memos about you",
      "Every maybe in my week is saving space for you",
    ],
  },
  {
    title: "A Thousand Reasons",
    subtitle: "Dream girl",
    accent: "gold",
    lines: [
      "No rush, I just want the real version of what the photos show",
      "Your pictures are my new punctuation, I pause, breathe and continue cause of them",
      "Already your the reason I sit up straight when you arrive",
      "Sometimes I practice your name like a quiet song",
      "How often can I check my phone before it's weird? (I'm asking for a friend)",
      "Already my week has a you-shaped space in it",
      "Nestling a feeling so deep my heart beats for you alone",
      "In the depths of my heart you reside rent free",
      "Call me crazy, but I'm madly in love with you",
      "On any day I'll wake up and write a million poems for you",
      "Listing a thousand reasons why I love you",
      "Every part of me loves you in the perfect and imperfect moments",
      "",
      "Not only do I describe you as my dream girl",
      "You're the only girl I wish to end up with",
      "And you're my that part of my day that's filled with excitement and happy memories",
      "Surely you've noticed me noticing you everytime of the day",
      "How I wish to always make you smile",
      "And how I wish to make you mine",
      "Never imagined the day I'd be head over hills for you",
      "In all the endless possibilities I saw myself end up in, none could have led me to you",
      "Countless times in my head I replay how we ended up here",
      "Only to get answers written by the stars",
      "Like a pre-written love story, this feels like my fairytale love",
      "Engraved in the stars at night I see you and me",
    ],
  },
  {
    title: "Favorite Dream",
    subtitle: "Reality at its best",
    accent: "plum",
    lines: [
      "Now let me tell you a funny story",
      "You made me change the way I look at the stars",
      "And now when I look up I see your name written in the stars",
      "Sometimes I want to think I'm dreaming but I'm not this is reality at its best and it has me falling in love",
      "How I wish I could write poetry so perfect it dictates my love for you with every letter",
      "And how I wish if I'm dreaming I don't wake up cause you're my favorite dream",
      "",
      "If dreaming is the only way I'll be with you, then I won't wake up",
      "You make my heart beat faster it feels like I'm living life on fast forward",
      "From the moment I first look into your eyes to start my day",
      "To that greeting and everything from there on feels so light with you around",
      "Sometimes in my head I imagine if it was a world with just you and me",
      "But that's a little too many fantasies I'm playing",
      "Can't lie you're the brightest part of my day",
      "I hope I never lose you",
      "You're more than special to me",
      "You're everything and beyond",
    ],
  },
  {
    title: "Sarura Wako",
    subtitle: "Ini ndakasarura iye",
    accent: "rose",
    lines: [
      "Zvinonzi sarura wako",
      "Ini ndakasarura iye",
      "Akanaka semukaka unoraramisa rusvava",
      "Ane izwi rakatsetsepa kunge drink remufiriji",
      "Ishwa ine mambava ayo",
      "Mhodzi yechingwa",
      "",
      "Ndakavaudza kuti mwana uye andipengesa",
      "Ndiye one wandinoda kuenda naye kuwenera",
      "Ndinonyara kutaura naye",
      "Asi zvandadiwa nemwanasikana ndoita sei",
      "Ndakamuudza kuti kana ndinewe moyo unofara",
      "Kana uripo ndobhururuka ini",
    ],
  },
  {
    title: "Worth Fighting For",
    subtitle: "Picture yako iOxygen",
    accent: "gold",
    lines: [
      "Julian Kind akaimba akati she's worth fighting for",
      "Ndikaziva areva iye",
      "Akanomuti picture yako iOxygen",
      "Kuziva kuti only her pictures make me smile this wide",
      "Hanzi can I call you honey you make my life sweet",
      "Ndongotarisa kuna Ishe ndichiziva kuti kune denga rakasika iye mwanasikana",
      "Ndonamata kuti nerimwe zuva dai tafamba one by one",
      "",
      "Ndiye akauya akaita robbery mumoyo mangu",
      "Zvikanzi murudo munoda one munhu waunodada naye",
      "Iye ndiye wandinodada naye",
      "Ndinogara ndichimuudza kuti moyo wangu akahwina kare",
      "Uye ndakamuti usazofarisa nekuti kana ndakuda ndenge ndakuda",
    ],
  },
  {
    title: "Garden reEden",
    subtitle: "Rudo kusvika tachembera",
    accent: "plum",
    lines: [
      "Zuva richibuda ndinomuudza kuti vhura meso unditarise",
      "Ndichiti huya tipinde muGarden reEden tiri two chete",
      "Zuva parinonyura ndomuti usandisiye nekuti kwatabva kure",
      "Ndichakutora ndoenda Joina City newe",
      "Ndikupe rudo kusvika tachembera",
      "I hugged you a million times in my head today hope you felt it",
    ],
  },
  {
    title: "Precious Memories",
    subtitle: "Your voice is my favorite sound",
    accent: "rose",
    lines: [
      "I don't know what to say or how to say it but I've already said it. I love you and I don't know how much I love you. It's like when you're around I feel so complete I feel happy and it feels like the best part of my life is around. Personally I don't know what I'll do the day I lose you but hopefully I don't. Deep down I want to be the best boyfriend for you, be there in every dull moment, be your biggest supporter and just be there for you when you need a hand to hold you in the dark.",
      "When you need some light on your darkest days I just want to be the candle that shines forever and never burns your hand. I want to be your favorite human being, bring a smile on your face when I show up in any room that you're a part of. It's more the feeling of making you happy than anything else.",
      "In English they say I love you but in poetry I say I wish I was one of your tears so that I'll be born in your eyes, live my life on your cheeks and die on your lips.",
      "Pumpkin is what I call you because I tried to find a word that's not your name that I can call you. Something no other boy has ever called you and something that I can only call you. Your voice is my favorite sound, your face my favorite site to see, you're my favorite distraction my favorite person to concentrate on.",
    ],
  },
  {
    title: "My Forever Moment",
    subtitle: "Your last love",
    accent: "gold",
    lines: [
      "I don't just want to be another passing moment in your life",
      "I want to be your forever moment",
      "I want to stick by your side when it gets tough",
      "Wipe your tears when you get too emotional cause of my poems",
      "Calm you down when your temper rises",
      "Tell you there's brighter days ahead when you are low",
      "I want to bring you happiness and make sure you'll always have a smile on your face",
      "I want to treat you like a princess at first, make you feel special",
      "Then treat you like a queen just so you realise you're irreplaceable in my life",
      "I promise to do not just my best but go beyond my best",
      "Above all",
      "I know I was born too late to become your first love but I got a chance at redemption now and I want to be your last love",
      "I will love you today, tomorrow and forever Nicole Nyasha Mutore my pumpkin.",
    ],
  },
  {
    title: "Only You",
    subtitle: "Paeri ndaperera",
    accent: "plum",
    lines: [
      "Next let me just use every favourite song of mine to express my feelings for you then.",
      "At first I could have sang Ndinonyara kutaura newe but here I am busy reciting Zvandadiwa nemwanasikana ndoita sei ini, Kana Ndinewe moyo unofara kana uripo ndobhururuka ini usaende kure handidi kukushaya pedya neni ndopengereka ini, Handichada Mumwe ini pauri ndaperera and rudo ndirwo rwandidzikamisa pafair.",
      "Unondiitisa mafindifuva chishuwo kuva newe Nokusingaperi tonogara tiri Two Chete nekuti ndiwe wangu Mai Ju, On God ndopika naMwari pauri ndakanyura babe uri dziva ukandipa love promise kukutsiva, you make my mind go Dololo and I can imagine inini newe tiri murudo slowly bonding Lola Lola, Mai Vevana ndiwe, pavari vari zana Ndoona Iwe nditatarike sei ndoona iwe, newe Ndoda kufamba One by One nekuti ndiwe CEO mukati memoyo mangu, picture yako iOxygen.",
      "But let's be Ghetto Buddies too, handina kuuya kuzoita Maruva nemaChocolates ndoda uzive kuti Unodiwa Chaizvo, moyo wangu Wakahwina Kare, ndogara ndichibvunza Nditaurireiwo vanhu wee and they say yenda unomuti can I be Your Man nekuti ndiwe Wapunza moyo wangu, Moyo Muti unomera paunoda wangu wamerera pauri ipapo, you're Worth Fighting For.",
    ],
  },
  {
    title: "Our Love Story",
    subtitle: "The girl of my dreams",
    accent: "rose",
    lines: [
      "Every night I call you and hear your sleepy voice I want to call you pumpkin call you babe call you girlfriend and more names some I haven't decided on yet. I'm a happy person after you gave me a chance with your yes and I want to try and make you a happy girl always.",
      "You deserve that smile on your face, that big teddy bear in your room, those flowers you'll show your friends, that hoodie that I'll buy for you unexpectedly, your favorite team's jersey that you'll see on your doorstep and so much more.",
      "Nicole Nyasha Mutore, I'm so in love with you and I hope you know your love is more than its weight in gold and I'll love you naked day by day. I'll never let you go.",
    ],
  },
];

const accentToken: Record<Poem["accent"], string> = {
  rose: "var(--rose)",
  gold: "var(--gold)",
  plum: "var(--plum-2)",
};

export function PoemGallery() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {POEMS.map((p, i) => (
          <article
            key={p.title}
            className="group relative cursor-pointer overflow-hidden rounded-3xl glass p-6 transition-all duration-500 hover:-translate-y-1 hover:scale-[1.01]"
            style={{
              animation: `fade-up .9s ${i * 0.08}s both`,
              boxShadow: `0 20px 60px -30px ${accentToken[p.accent]}`,
            }}
            onClick={() => setOpenIdx(i)}
          >
            <div
              className="pointer-events-none absolute -inset-px rounded-3xl opacity-40 transition-opacity group-hover:opacity-100"
              style={{
                background: `radial-gradient(120% 80% at 0% 0%, ${accentToken[p.accent]}33, transparent 60%)`,
              }}
            />
            <div className="relative">
              <p
                className="font-script text-sm tracking-wider"
                style={{ color: accentToken[p.accent] }}
              >
                {p.subtitle}
              </p>
              <h3 className="mt-1 font-display text-3xl text-gradient-gold">{p.title}</h3>
              <p className="mt-3 line-clamp-2 font-display text-base italic text-white/70">
                {p.lines[0]}
              </p>
              <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/60">
                <span>open · full screen</span>
                <span className="text-base" style={{ color: accentToken[p.accent] }}>
                  ♥
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <PoemReader poem={openIdx === null ? null : POEMS[openIdx]} onClose={() => setOpenIdx(null)} />
    </>
  );
}
