import SectionHeading from "@/components/shared/SectionHeading";

export default function VideoResume() {
  return (
    <section id="video-resume" className="py-24">
      <div className="section-container">
        <SectionHeading title="Video Resume" subtitle="A short introduction to who I am, what I have learned, and where I am heading." />
        <div className="max-w-4xl mx-auto border rounded-2xl p-6 md:p-8">
          <video
            className="w-full aspect-video rounded-xl bg-black"
            controls
            preload="metadata"
            poster="/images/video-resume-poster.jpg"
          >
            <source src="/video-resume.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <p className="text-sm text-muted-foreground mt-4">
            Video coming soon. Add your final video as <code>public/video-resume.mp4</code>. Keep it under two minutes and use captions if possible.
          </p>
        </div>
      </div>
    </section>
  );
}
