import SectionHeading from "@/components/shared/SectionHeading";

const posts = [
  {
    category: "Teaching • Python",
    date: "March – May 2024",
    title: "From Learning Code to Teaching It: My Python Trainer Experience",
    intro: "In 2024, I had the opportunity to work as a Python Programming Trainer at Narail Govt. High School through the School of Future initiative. It was a meaningful step in my journey because it gave me the chance to share programming knowledge with students.",
    paragraphs: [
      "My role involved introducing learners to Python programming. Teaching required me to think about how to explain concepts clearly and break a topic into smaller, understandable steps. It also reminded me that people learn at different speeds and that patience is an important part of communication.",
      "The experience helped me appreciate the value of fundamentals. Whether I am teaching a programming concept or building an application, a clear understanding of the basics makes it easier to solve more complex problems.",
      "I am grateful for the opportunity because it strengthened my communication skills and added a teaching perspective to my development journey.",
    ],
    takeaway: "The experience reinforced a lesson I still carry: understanding something well includes being able to explain it simply.",
  },
  {
    category: "Volunteering • Community",
    date: "11 December 2026",
    title: "A Different Kind of Tech Experience: Volunteering at BCS ICT Fest 2026",
    intro: "I successfully completed my volunteer role at BCS ICT Fest 2026, organized by the Bangladesh Computer Society. The event took place at the International Mother Language Institute in Dhaka on 11 December 2026.",
    paragraphs: [
      "My contribution began before the event. I supported social media promotion, connected with prospective volunteers, helped communicate volunteer opportunities, and contributed to community engagement and recruitment initiatives.",
      "I also took part in on-site event coordination and participant support. This gave me an opportunity to contribute outside my usual development workflow and engage with people in a collaborative event environment.",
      "The experience helped me value communication, teamwork, networking, and coordination as important professional skills. Building software is not only about writing code; it also involves understanding people, working with others, and contributing to a shared goal.",
    ],
    takeaway: "I am thankful to the Bangladesh Computer Society for the opportunity and proud to have contributed to the event as a volunteer.",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24">
      <div className="section-container">
        <SectionHeading title="Stories & Reflections" subtitle="Real experiences that have shaped how I learn, work, and collaborate." />
        <div className="grid lg:grid-cols-2 gap-7">
          {posts.map((post, index) => (
            <article key={post.title} className="border rounded-2xl p-6 md:p-8">
              <div className="flex flex-wrap gap-2 items-center text-sm text-blue-600 font-medium">
                <span>{post.category}</span><span aria-hidden="true">•</span><span>{post.date}</span>
              </div>
              <h3 className="text-2xl font-bold mt-4">{post.title}</h3>
              <p className="text-muted-foreground leading-7 mt-4">{post.intro}</p>
              {post.paragraphs.map((paragraph) => <p key={paragraph} className="text-muted-foreground leading-7 mt-4">{paragraph}</p>)}
              <div className="mt-6 rounded-xl bg-muted p-4">
                <p className="text-sm font-semibold">What I take away</p>
                <p className="text-sm text-muted-foreground leading-6 mt-1">{post.takeaway}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-5">These are first-person portfolio drafts based on the experience details and certificates provided. Please review the wording so every reflection accurately represents your personal experience before publishing.</p>
      </div>
    </section>
  );
}
