export const profile = {
  name: "Eddie Mich",
  firstName: "Eddie",
  lastName: "Mich",
  role: "Full-Stack Developer",
  headline: "Modern, scalable web applications.",
  shortBio:
    "I build modern, scalable web applications using Django, Tailwind, and Python. Turning ideas into powerful digital solutions.",
  bio: [
    "Hi, I'm Eddie Mich — a full-stack developer with expertise in building modern web applications. I specialize in Django, Python, JavaScript, and Tailwind CSS.",
    "I love turning complex problems into simple, beautiful, and intuitive designs. My work sits where interface craft, application logic, and clear product thinking meet.",
  ],
  quote: "Code is poetry. Build something people need.",
  email: "eddiemich3@gmail.com",
  phoneDisplay: "0911 472 5046",
  phoneHref: "+2349114725046",
  whatsapp: "https://wa.me/2349114725046",
  location: "Remote",
  availability: "Available for select work",
  principles: [
    {
      title: "Clarity over cleverness",
      body: "Readable systems and interfaces that explain themselves.",
    },
    {
      title: "Design is architecture",
      body: "The interface is part of the system, not a layer painted on later.",
    },
    {
      title: "Earn the complexity",
      body: "Start with the core flow, then add weight only where it pays off.",
    },
  ],
  socials: [
    { label: "GitHub", href: null, note: "Profile link not provided" },
    { label: "LinkedIn", href: null, note: "Profile link not provided" },
  ],
} as const;

export type Profile = typeof profile;
