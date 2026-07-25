export const site = {
  name: "Nathan Guianvarc'h",
  firstName: "Nathan",
  role: "Software Engineer",
  url: "https://nathanguianvarch.fr",

  // NOTE: the current site shows jonathan.m.s.s@gmail.com, which doesn't match
  // the address on your git commits. Using the one that matches your name -
  // tell me if the other is the one you actually want published.
  email: "nathanguianvarch@gmail.com",

  socials: {
    // The live site's /github redirect points at "nathanguianvrch" (missing an
    // "a") and 404s. This is the account that exists.
    github: "https://github.com/nathanguianvarch",
    linkedin: "https://www.linkedin.com/in/nathanguianvarch",
  },

  /**
   * Stated plainly because it's the first thing a recruiter needs and the
   * thing portfolios most often leave out.
   */
  availability: {
    detail:
      "I'm not looking for a new role, my apprenticeship at Crédit Mutuel Arkéa runs to September 2027. I do take freelance work on the side, and I'm always happy to talk shop.",
  },

  hero: {
    tagline:
      "I build web and mobile products *end to end*, from the database schema to the *last frame of an animation*.",
  },

  about: {
    heading: "About",
    body: "I'm a *21 years old software engineer* based in Brest. I'm working through a *Master's at CESI* while building software at *Crédit Mutuel Arkéa*, and I've been shipping in production environments since *2021*.",
    body2:
      "I work across the whole stack: *Supabase and Postgres schemas*, *Node and microservices*, *React, Next.js and React Native*. What I care about most is the part most people skip: the *data model that prevents bugs before they exist*, the loading state nobody consciously notices, the *200 milliseconds* that decide whether an interface feels alive or cheap. This site is the argument: *every pixel and every easing curve on it is hand-written*.",
  },

  nav: [
    { label: "Work", href: "#work" },
    { label: "Career", href: "#career" },
    { label: "Stack", href: "#stack" },
    { label: "About", href: "#about" },
  ],

} as const;
