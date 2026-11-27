// About Page
// app/pages/about/page.tsx

export default function AboutPage() {
  return (
    <section>
      <h1
        className="text-center text-3xl sm:text-5xl"
      >
        About
      </h1>

      {/* mx-auto centers the paragraph block; text-center centers the lines */}
      <p className="mx-auto mt-8 max-w-prose text-center text-base sm:text-lg">
        This page can tell everyone a little bit about yourself.
      </p>
    </section>
  );
}
