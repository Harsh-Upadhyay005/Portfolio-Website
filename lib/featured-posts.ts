import type { BlogPost } from "./blog-data";

const interfaces = "How spacing, contrast and clear labels help people find their way around a website.";
const college = "A student's view of life at a Tier 3 engineering college and how to find opportunities beyond campus.";

export const featuredPosts: BlogPost[] = [
  {
    id: "practical-ui",
    slug: "practical-ui-rules-for-better-interfaces",
    title: "Practical UI Rules for Better Interfaces",
    subtitle: interfaces,
    excerpt: interfaces,
    date: "September 18, 2026",
    readTime: "2 min read",
    coverImage: "/blogs/dhruba-interfaces.webp",
    tags: ["Design", "UI"],
    content: [
      "Imagine you've spent ten minutes filling in a scholarship application on your phone. You tap Submit. The button goes grey. Five seconds later, it turns blue again. Would you tap it twice?",
      "That moment of doubt is where I like to start a design review. Here are five changes I'd make to that form.",
      "### Put related things closer together",
      "Give a field and its label a small gap, then leave twice as much space before the next label. Zoom out until the words blur. You should still be able to tell which pieces belong together.",
      "### Say what the button does",
      "If the next screen lets students check their answers, call the button **Review application**. Save **Submit application** for the step that actually sends it. Those two verbs tell a student whether there's still time to change something.",
      "### Make errors easy to fix",
      "A red border is easy to miss in bright sunlight. Put a short explanation beside the field. For an oversized upload, try ‘Your file is 6 MB. Choose a PDF smaller than 5 MB.’ Keep every other answer in place.",
      "### Design the wait",
      "As soon as the student submits, change the label to **Sending application…** and prevent another tap. Announce the update to screen readers. If the connection drops, explain whether the application went through and what the student can safely do next.",
      "### Give people a receipt",
      "After a successful submission, show a reference number, a way to save it, and the date to expect a reply. A screenshot of that screen should answer the questions someone might ask a week later.",
      "My favourite test is to hand the phone to someone and stay quiet. After each tap, ask what they think just happened. If their answer surprises you, you've found the next thing to improve.",
    ],
  },
  {
    id: "college-life",
    slug: "average-college-student-life",
    title: "Average College Student life",
    subtitle: college,
    excerpt: college,
    date: "June 23, 2026",
    readTime: "2 min read",
    coverImage: "/blogs/dhruba-students.webp",
    tags: ["College", "Personal"],
    content: [
      "There's a particular kind of optimism in a college timetable. That blank hour between two lectures looks like enough time to learn React. In practice, you spend twenty minutes finding a seat, ten getting the Wi-Fi to work, and the rest helping a friend finish a lab record.",
      "By evening, someone on your feed has announced an internship. You have a half-written program and a bus to catch.",
      "### The information gap",
      "One frustrating part of studying at a Tier 3 college is finding out about an opportunity the day after applications close. A senior knew about it. A different branch had a workshop. Somehow it never reached your group.",
      "A shared calendar with three friends can make a difference. Put the deadline, eligibility and application link in one place. Give each other a reminder a week early, while there's still time to ask for feedback.",
      "### Find a project small enough to finish",
      "Look at that same timetable. How often does someone ask which room the next class is in? Try building a page that answers that question. Start with one section, one week and a link you can send to classmates.",
      "The interesting work begins when a lab moves on Wednesday. Who can update the room? What happens to students looking at a saved copy? Now you have a reason to learn about permissions and caching.",
      "### Keep a little time unplanned",
      "An evening at the canteen can turn into a conversation with the person you'll build your next project with. Sometimes it's just an evening at the canteen. That's a good use of an evening too.",
      "On a busy week, a useful goal might be to fix one bug, send one application and get enough sleep before the practical exam. A plan that survives an ordinary Tuesday is worth keeping.",
    ],
  },
];
