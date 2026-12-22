import { FC } from 'react';

const ColophonPage: FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl px-4 py-16">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Colophon
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </header>

        <main className="content space-y-8">
          <h2 className="text-2xl mb-4">
            This site as it exists today is possible thanks to the following technologies,
            most of them open-source:
          </h2>
          <ul className="list-disc list-inside text-lg text-muted-foreground">
            <li>
              <a href="https://www.typescriptlang.org/">
                TypeScript
              </a>
            </li>
            <li>
              <a href="https://nextjs.org/">
                Next JS
              </a>
            </li>
            <li>
              <a href="https://www.radix-ui.com/">
                Radix UI
              </a>
            </li>
            <li>
              <a href="https://lucide.dev/">
                Lucide
              </a>
            </li>
            <li>
              <a href="https://tailwindcss.com/">
                Tailwind CSS
              </a>
            </li>
            <li>
              <a href="https://www.openstreetmap.org/">
                Open Street Map
              </a>
            </li>
            <li>
              <a href="https://leafletjs.com/">
                Leaflet JS 🇺🇦
              </a>
            </li>
            <li>
              <a href="https://fixel.macpaw.com/">
                Fixel by MacPaw 🇺🇦
              </a>
            </li>
            <li>
              <a href="https://supabase.com/">
                Supabase
              </a>
            </li>
            <li>
              <a href="https://vercel.com/">
                Vercel
              </a>
            </li>
          </ul>

          <h2 className="text-2xl mb-4">
            But it started out quite differently.
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            After ideating and building for about a year, I released the site for the
            first time in May 2023 as the combination of two distinct entities:
          </p>

          <h2 className="text-xl mb-4">
            Backend
          </h2>

          <ul className="list-disc list-inside text-lg text-muted-foreground">
            <li>
              <a href="https://www.djangoproject.com/">
                Django
              </a>
            </li>
            <li>
              <a href="https://www.django-rest-framework.org/">
                Django REST Framework
              </a>
            </li>
            <li>
              <a href="https://eu.pythonanywhere.com/">
                PythonAnywhere
              </a>
            </li>
          </ul>

          <h2 className="text-xl mb-4">
            Frontend
          </h2>

          <ul className="list-disc list-inside text-lg text-muted-foreground">
            <li>
              <a href="https://react.dev/">
                React
              </a>
            </li>
            <li>
              <a href="https://www.netlify.com/">
                Netlify
              </a>
            </li>
          </ul>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I was essentially using the native Django Admin as a CMS to enter and manage the
            street data — which there was a lot of. Here's a rough sketch of my
            process:
          </p>
          <ul className="list-disc list-inside text-lg text-muted-foreground">
            <li>
              Use a combination of a custom web scraper and manual research to
              identify the relevant streets, women linked to them, and core
              information such as location;
            </li>
            <li>
              Document these in a spreadsheet and mark to-be-visited streets on
              a map visible only to me;
            </li>
            <li>
              If I was going somewhere in the city, check map for whether there
              are any streets nearby I could do a quick detour to for a photo
              (or do an expedition in my free time);
            </li>
            <li>
              Record these entries in a CMS with information gleaned from the
              spreadsheet, add photo, put together a relatively detailed
              biography of the person using a variety of sources, often
              translating from German.
            </li>
            <li>
              Do final checks, mark it as done, then it became instantly
              available to view on the website.
            </li>
          </ul>
          <p className="text-lg text-muted-foreground leading-relaxed">
            And for a while, this kind of worked. I spoke about the project at{' '}
            <a href="https://www.youtube.com/watch?v=quuJomdu568">
              conferences
            </a>{' '}
            and meetups. I was super proud of it and saw lots of potential in
            it. However, I knew it was going to take forever to complete. After
            all, there was lots of technical maintenance to be done, not to
            mention adding all the content. On top of a full-time job, other
            personal projects, life generally, and, you know, finding time to
            rest, I started to feel exhausted just thinking about Named After
            Women.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            In May 2025, I made the decision to do a technical overhaul. Instead of having
            two separate repositories for the backend and frontend, I turned the site into
            a monorepo that is more static, with street data now queried from a Supabase instance.
            This has been a relief in terms of cost, performance, maintainability, and security.
          </p>

          <h2 className="text-2xl mb-4">AI transparency note</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I used{' '}
            <a href="https://v0.dev/">
              v0
            </a>{' '}
            to bootstrap the basic shell of the 2025 redesign to enable
            me to focus my energies on other aspects. I then made a
            whole lot of corrections and customisations to the code myself (e.g.
            swapping out the generated map component for the one I'd built for
            the previous site). Now I find myself wanting to improve and restructure
            a whole lot more stuff. Let it be known: "prompt first and fix later"
            is not a sustainable approach to building software.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Above anything else, Named After Women is a project of passion. That includes
            the fact that I have spent many days and evenings researching and cracking codes
            that would get parts of the website to work, which has brought its own brand of satisfaction.
            In order to continue in this spirit of sticking with my own direction and ethics as closely as
            possible, I would like to draw a boundary and keep the generative AI technologies that I use in
            my daily employment as a developer away from this project.
          </p>
        </main>
      </div>
    </div>
  );
};

export default ColophonPage;
