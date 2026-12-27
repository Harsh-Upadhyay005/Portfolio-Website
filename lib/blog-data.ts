import { featuredPosts } from "./featured-posts";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  date: string;
  readTime: string;
  coverImage: string;
  tags: string[];
  content: string[]; // array of paragraphs or sections
}

export const blogPosts: BlogPost[] = [
  ...featuredPosts,
  {
    id: "be-an-octopus-in-ai-era",
    slug: "be-an-octopus-in-ai-era",
    title: "Why You Need to Be an Octopus (Not a Sword) in the AI Era",
    subtitle:
      "AI can do the doing. Directing is what's left for humans - and directing takes more than one skill.",
    excerpt:
      "AI can do the doing. Directing is what's left for humans - and directing takes more than one skill.",
    date: "July 24, 2026",
    readTime: "4 min read",
    coverImage: "/blogs/octopus.png",
    tags: ["AI", "Personal"],
    content: [
      "For a long time, everyone gave the same career advice: pick one thing, and get really, really good at it. Be sharp. Be focused. Be a sword.",
      "That advice made sense... until now.",
      "Here's the thing nobody's saying loud enough: AI can already write good code. AI can already do a lot of the \"work.\" But AI doesn't have a brain of its own. It can't decide what's actually worth building. It can't tell you why something matters. It just does what it's told.",
      "So if AI can do the doing... what's left for humans to do?",
      "Directing.",
      "And to direct well, you can't just know one thing. You need to be an octopus.",
      "### What does \"being an octopus\" even mean?",
      "Picture an octopus. It has eight arms. Each arm can do something different. But all eight arms are controlled by one brain.",
      "Now think of a person the same way. Instead of eight arms, think of eight areas of knowledge:",
      "• **How things get designed**\n• **How people think and make decisions**\n• **How money and business work**\n• **How to stay healthy and think clearly**\n• **How technology works**\n• **How to talk and write so people understand you**\n• **How to lead a team**\n• **How to think about the big picture**",
      "You don't need to be a world expert in all eight. You just need to understand each one enough to know what good looks like, and enough to connect them together.",
      "That's the whole idea. AI is the arms now. You are the brain.",
      "### Why one skill isn't enough anymore",
      "Here's an example. Ask an AI to \"build a fitness app,\" and it'll build you something. It'll look fine. It'll work.",
      "But now imagine someone who understands nutrition, human behavior, and how apps get people to actually stick with something. That person won't just ask AI to \"build a fitness app.\" They'll ask:",
      "• Should we even show calories, or does that stress people out?\n• What makes someone open the app on day 30, not just day 1?\n• Why do most people quit in the first week?",
      "Same AI. Completely different, and much better, result.",
      "The AI didn't get smarter. The person asking the questions had more to bring to the table. That's the whole difference between someone who can just use AI, and someone who can actually direct it.",
      "### A skilled coder vs. a zigzagger",
      "Think about two people.",
      "Person one has spent five years writing code. Just code. Nothing else.",
      "Person two has spent those same five years jumping around - a bit of design, a bit of business, a bit of psychology, some time understanding people and how teams work. Let's call this person a \"zigzagger,\" because their path wasn't a straight line.",
      "Here's the catch: AI can now write code as well as, or better than, person one. That's not an insult to coders - it's just where things are heading. The code-writing itself is becoming a commodity, something AI does cheaply and fast.",
      "But person two, the zigzagger? AI can't replace what they bring. They can jump between problems. They can see connections person one might miss, because they've spent time in more than one world. They can switch gears quickly, because they've had to before.",
      "That's called context-switching, and it's a muscle. The person who's only ever worked in one lane for five years has barely used that muscle. The zigzagger has been training it the whole time, without even realizing it.",
      "### Why this matters if you want to build something",
      "This isn't just about jobs. It's about who gets to build things, lead teams, and start companies in the next few years.",
      "Let's make this really concrete, because this is where it matters most.",
      "Say a coder decides to become a founder. He knows how to build the product. AI helps him build it even faster. So he ships something. But now what?",
      "He doesn't really know how to tell people why it exists. He struggles to explain, in a way that makes someone care, what problem it solves and why it matters to them. That's storytelling, and without it, even a great product just sits there quietly, unnoticed.",
      "He doesn't know how to get it in front of the right people. He can build a product, but he doesn't know who his customer actually is, where they hang out, or how to get their attention without burning a huge budget doing it. That's marketing, and without it, nobody even finds out the product exists.",
      "He doesn't know how to price it, how much it costs him to get a customer versus what that customer is worth, or how to keep the company alive long enough to matter. That's finance, and without it, even a product people love can quietly run out of runway and die.",
      "Now picture a different founder. Maybe they're not the best coder in the room - AI can cover a lot of that gap for them anyway. But they can tell a story that makes people care. They understand enough marketing to know where to find their first hundred customers. They understand enough finance to know if the business actually makes sense, and when to say no to a bad deal.",
      "That founder isn't stronger because they know more facts. They're stronger because they can see the whole shape of the business, not just the code inside it. A coder-only founder is building one arm of the octopus and hoping the rest takes care of itself. It usually doesn't.",
      "This is exactly why a coder trying to become a founder alone will almost always be outpaced by someone who combines storytelling, development, marketing, and financial thinking. Not because they're smarter. Because they can direct the whole picture, not just one piece of it.",
      "Look at almost any founder. They're usually not the best coder in the room. Not the best designer. Not the best marketer. But they can talk to all of those people, understand enough of each job to make good calls, and pull it all together into one thing that works.",
      "That's directing. That's leading. And that's exactly the skill AI can't do for you, because AI doesn't have a stake in the outcome, doesn't understand your users the way you do, and doesn't have the judgment to know when something feels right or wrong.",
      "AI can build. It can't decide what's worth building, why it matters, or who it's for. That part is still 100% human.",
      "### So what should you actually do?",
      "You don't need to quit your job and become a jack-of-all-trades tomorrow. Here's a simpler way to think about it:",
      "1. **Keep one thing you're genuinely good at.** Depth still matters. Don't throw that away.\n2. **Deliberately learn a little about a few other worlds** - money, people, health, tech, whatever's outside your lane. Not to master them. Just enough to ask smart questions.\n3. **Practice connecting dots, not just collecting facts.** The value isn't in knowing five things. It's in seeing how they relate.\n4. **Use AI as your arms, not your brain.** Let it do the typing, the drafting, the first version. You bring the judgment, the taste, and the \"why.\"",
      "The people who win in the next few years won't be the ones who type the fastest, or even the ones who code the best. They'll be the ones who understand enough of the world to point AI in the right direction, and know a good answer when they see one.",
      "Be the brain. Let AI be the arms.",
      "Don't be a sword. Be an octopus.",
    ],
  },
  {
    id: "how-to-rewire-your-brain",
    slug: "how-to-rewire-your-brain",
    title: "How to Rewire Your Brain - The Real Way",
    subtitle:
      "Am I an Alzheimer's patient? Or is my brain just exhausted.",
    excerpt:
      "Am I an Alzheimer's patient? Or is my brain just exhausted.",
    date: "July 23, 2026",
    readTime: "5 min read",
    coverImage: "/blogs/rewire-brain.jpg",
    tags: ["Personal", "AI"],
    content: [
      "Have you ever walked into a room and completely forgotten why you were there? Or read the same paragraph five times without understanding a single word?",
      "At some point recently, I paused and genuinely asked myself: *Am I losing my memory? Or is my brain just completely exhausted?*",
      "In a world where algorithms feed us hundreds of micro-stimulations every hour, we aren't experiencing cognitive decline. We are experiencing chronic cognitive congestion.",
      "### The Illusion of Memory Loss",
      "We often blame our memory when things slip away. But memory isn't the problem—attention is. If you never paid full attention to where you placed your keys because you were listening to a podcast while answering a Slack message, your brain never stored that memory in the first place.",
      "You can't retrieve what was never recorded.",
      "We treat our brains like infinite browser tabs, keeping thirty open in the background while wondering why the fan is spinning at maximum speed.",
      "### What Actually Rewires the Brain?",
      "Popular self-help often sells 30-day \"brain hacks\": cold plunges, obscure supplements, or complex morning routines. But neuroplasticity—the brain's physical ability to rewire its neural pathways—operates on far simpler, biological fundamentals:",
      "1. **Uninterrupted Monotasking:** Giving single tasks your entire focus for 45 minutes builds synaptic density faster than any brain game ever could.\n2. **True Boredom:** The default mode network (the part of your brain responsible for creativity and self-reflection) only activates when you are doing *nothing*—not scrolling, not listening, just existing.\n3. **Sleep as a Brain Rinse:** During deep sleep, the glymphatic system flushes out metabolic waste accumulated during waking hours. Without sufficient deep sleep, cognitive fog is guaranteed.\n4. **Digital Fasting Windows:** Setting a hard rule—no feeds for the first 60 minutes after waking and the last 60 minutes before bed—lowers resting cortisol within 72 hours.",
      "### Reclaiming Your Mental Clarity",
      "Rewiring your brain isn't about doing more. It's about stripping away the constant noise that prevents your brain from doing what it was naturally evolved to do: think deeply, reflect, and create.",
      "Give your brain breathing room. It doesn't need a miracle cure—it just needs a break.",
    ],
  },
];
