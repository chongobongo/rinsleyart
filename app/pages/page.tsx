// Index Page
// app/pages/page.tsx

export default function HomePage() {
  return (
    <section className="flex flex-col items-center text-center">
<h1 className="text-3xl sm:text-5xl">
  <span className="mr-4">Hello!</span>Welcome to rinsleyart.com!
</h1>
      <p className="mt-6 max-w-prose text-base sm:text-lg">
        Right now, this is just an easy place to catalog 
        and show your work. As you grow your site will grow. 
        As you learn about the tools you need for success, 
        they will be added. As your tastes become more sophisticated, 
        your "site-style" can change with that too.
      </p>
      <p className="mt-4">... It's your piece of digital space to do as you wish.</p>
    </section>
  );
}
