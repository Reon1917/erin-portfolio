// Content and artwork from Palae Thwe's supplied portfolio.
export const portfolio = {
  name: "Erin", fullName: "Palae Thwe", email: "palaethwe119@gmail.com", phone: "0972365713",
  bio: "I am a Graphic Design graduate from Assumption University who enjoys observing the world around me and turning what I notice into visual ideas. I am always curious to learn, experiment, and improve through each project.",
  software: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Procreate", "SketchUp", "Figma", "Wix"],
  skills: ["Creative Thinking", "Communication & Collaboration", "Visual Problem-Solving", "Creative Concepting"],
  coursework: ["Brand Identity", "Typography", "Digital Illustration", "Packaging Design", "Signage", "Web Design"],
  languages: ["Burmese", "English"],
};
export const categories = ["All work", "Branding", "Packaging", "Visual design", "Illustration"] as const;
export type Category = (typeof categories)[number];
export const pageImage = (page: number) => `/images/portfolio/page-${String(page).padStart(2, "0")}.jpg`;
export type Project = {
  number: string; slug: string; title: string; category: Exclude<Category, "All work">;
  discipline: string; year?: string; type: string; image: string; alt: string;
  intro: string; description: string; approach?: string; award?: string; note?: string;
  externalLink?: { label: string; href: string }; pages: number[];
};
export const projects: Project[] = [
  {
    number: "01", slug: "babylovett", title: "BabyLovett", category: "Packaging", discipline: "Packaging design", year: "2025", type: "Design competition",
    image: "/images/portfolio/babylovett-cover.jpg", alt: "Blue, yellow, and lavender BabyLovett gift boxes inspired by Thai elephant pants",
    intro: "Thai heritage, wrapped with a little playfulness.",
    description: "The goal was to create a premium BabyLovett gift box that feels charming, elegant, and thoughtful from the first impression. The design combines playful elements with a refined aesthetic to reflect the brand’s focus on safety and comfort, while keeping the packaging practical, functional, and suitable for gifting.",
    approach: "Inspired by Bangkok’s rich cultural heritage and traditional craftsmanship, the Elephant Pants design brings a playful yet meaningful character to BabyLovett’s packaging. The concept combines familiar Thai cultural elements with a refined visual style, creating packaging that feels distinctive and memorable while appealing to both local and international audiences.",
    award: "Second Prize Overall", pages: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  },
  {
    number: "02", slug: "feel-myanmar", title: "Feel Myanmar", category: "Branding", discipline: "Brand identity", type: "Brand identity redesign", image: pageImage(32),
    alt: "Feel restaurant's white peacock logo on a textured green background", intro: "A fresh identity, rooted in Burmese culture.",
    description: "Founded in Yangon in 1992, Feel Myanmar began as a small fast-food outlet and evolved into a well-known restaurant brand serving authentic Burmese cuisine. After expanding to Bangkok, the brand needed a stronger and more consistent visual identity. I had the honor of redesigning the brand identity for Feel Myanmar, bringing together Burmese cultural elements with a fresh, contemporary visual direction.",
    approach: "This logo combines three key Burmese elements in a simple, modern style. The peacock represents national pride, the tail uses Kanote-inspired patterns to reflect tradition, and the rounded shape is inspired by how Burmese people serve laphet on different occasions. Together, the logo feels cultural, clean, and easy to recognize.",
    externalLink: { label: "Complete brand guidelines & thesis", href: "https://canva.link/c41a9j56wxhxr1f" }, pages: [32, 33, 34, 35, 36, 37],
  },
  {
    number: "03", slug: "choco-cherish", title: "Choco Cherish", category: "Packaging", discipline: "Branding & packaging", type: "Candy brand concept", image: pageImage(18),
    alt: "Vintage pink Choco Cherish chocolate tins and Valentine's Day packaging", intro: "A sweet celebration of Valentine’s Day.",
    description: "In this project, we developed a new candy brand with unique packaging and graphic elements inspired by the spirit and traditions of a special holiday, Valentine’s Day.",
    approach: "Inspired by the romantic mood of Valentine’s Day, this candy brand combines a soft Neapolitan palette of pink, white, and brown with vintage-inspired graphics. The packaging is designed to feel warm, nostalgic, and indulgent, creating a sweet visual experience that reflects the spirit of the occasion.", pages: [17, 18],
  },
  {
    number: "04", slug: "binance-th", title: "Binance TH", category: "Visual design", discipline: "Social media & visual design", year: "2025", type: "Graphic Design Internship", image: pageImage(29),
    alt: "Black and yellow Binance TH social media graphics and cryptocurrency campaigns", intro: "Designing within a real-world brand.",
    description: "During my internship at Binance TH, I applied my design skills to real-world projects and gained experience working in a professional corporate environment. The experience strengthened my confidence, design abilities, and readiness for a full-time career.",
    approach: "I created designs for social media, articles, and presentations while following the company’s brand guidelines. I also edited images, created simple data visuals, and helped with video production on-site. I helped the Academy team set up lighting for video shoots, learning the basics of camera and lighting settings, and supported event setup, coordination, and on-site tasks.", pages: [25, 26, 27, 28, 29, 30],
  },
  {
    number: "05", slug: "lumi-in-dreamland", title: "Lumi in Dreamland", category: "Packaging", discipline: "Art toy & packaging design", type: "CDI4214 · 3D Sculpting", image: pageImage(22),
    alt: "Pastel purple Lumi art toy and illustrated storybook packaging", intro: "A little box. A whole dreamlike world.",
    description: "This project features the design of a Lumi art toy and its packaging system. It includes a blind box for individual figures, a carton box holding six blind boxes, and a case pack for six boxed figures. The design aims to spark creativity while building a strong connection between the character, packaging, and overall brand identity.",
    approach: "The “Lumi in Dreamland” concept transforms the unboxing experience into a magical journey, inspired by imaginative stories such as Alice in Wonderland, The Little Prince, and The Chronicles of Narnia. Developed for our CDI4214 3D Sculpting class, the design combines soft, vibrant colors with hand-drawn details to create a dreamy, storybook-inspired feel.", pages: [21, 22, 23],
  },
  {
    number: "06", slug: "blue-me-away", title: "Blue Me Away", category: "Branding", discipline: "Logo & brand identity", type: "Freelance project", image: pageImage(38),
    alt: "Blue Me Away flowing white wordmark and thread motif on blue denim", intro: "A youthful identity, woven together.",
    description: "Blue Me Away is a local denim brand in Myanmar. As a freelance project, I developed its logo and brand identity with a focus on a stylish and youthful denim aesthetic.",
    approach: "The logo combines elegant typography with a clothing tag and thread motif, representing fashion and denim. The flowing thread adds movement and connects the elements into a distinctive, refined mark.", pages: [38, 39, 40],
  },
  {
    number: "07", slug: "mansome", title: "Mansome Collagen Water", category: "Packaging", discipline: "Label & packaging design", type: "Packaging redesign", image: pageImage(20),
    alt: "Bold red and white Mansome Collagen Water label redesign", intro: "Strength, discipline, and confidence.",
    description: "This project explores a fresh label design for a local Thai herbal drink, combining a clean and appealing visual style to create a more professional and memorable product identity.",
    approach: "I chose the Mansome Collagen Drink bottle for this redesign, creating a bold and modern visual direction aimed at men who value strength, discipline, and confidence. The design transforms the product into more than a health drink, presenting it as part of an active and confident lifestyle.", pages: [19, 20],
  },
  {
    number: "08", slug: "division-production", title: "Division Production", category: "Branding", discipline: "Logo & brand identity", type: "Logo design", image: pageImage(41),
    alt: "Black geometric Division Production logo against a vivid yellow background", intro: "Movement. Connection. Production.",
    description: "Division Production is a production company based in Malaysia. The logo uses a bold geometric form to represent movement, creativity, and production.",
    approach: "Its interlocking shapes create a sense of continuous flow, reflecting the process of turning ideas into visual content. The simple structure makes the logo distinctive, modern, and versatile across different applications.", pages: [41, 42, 43],
  },
  {
    number: "09", slug: "vince-hotel", title: "Vince Hotel", category: "Branding", discipline: "Visual identity & signage", type: "Identity & signage project", image: pageImage(44),
    alt: "Art Deco inspired Vince Hotel stationery and signage in muted teal", intro: "The character of the Roaring Twenties.",
    description: "For this project, we developed a visual identity and signage system for Vince Hotel. The aim was to create a cohesive brand that reflects the hotel’s character while providing practical and attractive signage. By using a Roaring Twenties theme, we created a unique atmosphere that helps the hotel stand out.", pages: [44, 45],
  },
  {
    number: "10", slug: "babylovett-schoolhouse", title: "BabyLovett SchoolHouse", category: "Visual design", discipline: "Pop-up store & spatial design", year: "2025", type: "Design competition", image: pageImage(14),
    alt: "Pastel dollhouse-inspired BabyLovett pop-up store and presentation", intro: "A space for learning, exploring, and play.",
    description: "An imaginative learning space inspired by the charm of a dollhouse, designed to blend education and play. The SchoolHouse creates a fun, safe, and engaging environment where children can learn, explore, and grow.",
    award: "Consolation Prize · Pop-up Booth Design", note: "The store rendering was created with the assistance of AI tools, as disclosed in the original portfolio.", pages: [14, 15],
  },
  {
    number: "11", slug: "perfume-advertisement", title: "Perfume Advertisement", category: "Visual design", discipline: "Advertising design", type: "Advertisement", image: pageImage(47),
    alt: "Colorful perfume advertisement with fruit, ribbons, and Chanel perfume bottles", intro: "Perfume advertisement.", description: "A perfume advertisement from my collection of social media and poster designs.", pages: [47],
  },
  {
    number: "12", slug: "energy-drink-advertisement", title: "Energy Drink Advertisement", category: "Visual design", discipline: "Advertising design", type: "Advertisement", image: pageImage(48),
    alt: "Energy drink advertisement displayed as a large outdoor billboard", intro: "Energy drink advertisement.", description: "An energy drink advertisement presented through billboard and poster applications.", pages: [48, 49],
  },
  {
    number: "13", slug: "hybrid-design", title: "Hybrid Design", category: "Visual design", discipline: "Typography & poster design", type: "Design exploration", image: pageImage(50),
    alt: "Experimental typographic posters inspired by April Greiman and Paula Scher", intro: "Two design voices. A new visual direction.", description: "In the Hybrid Design project, I explored the unique styles of two famous designers, April Greiman and Paula Scher, to create a new, combined design.", pages: [50],
  },
  {
    number: "14", slug: "experimental-posters", title: "Experimental Posters", category: "Visual design", discipline: "Poster design", type: "Visual exploration", image: pageImage(51),
    alt: "Layered experimental posters with expressive type and dark photographic textures", intro: "Experimental posters.", description: "A collection of experimental poster designs exploring typography, image, and composition.", pages: [51],
  },
  {
    number: "15", slug: "age-of-robot", title: "Age of Robot", category: "Visual design", discipline: "Infographic design", type: "Infographic poster", image: pageImage(52),
    alt: "Blue infographic poster illustrating the evolution and stages of robots", intro: "The evolution of robots, made visual.", description: "For this project, I designed an infographic poster that illustrates the different “ages” or stages of robots. The aim was to present the evolution of robots in a clear and engaging visual format.", pages: [52],
  },
  {
    number: "16", slug: "ca-greet-festival", title: "CA Greet Festival", category: "Visual design", discipline: "Event & social media design", year: "2025", type: "Event design", image: pageImage(54),
    alt: "Pink American High School themed CA Greet Festival branding and social graphics", intro: "An interactive yearbook of student life.", description: "For CA Greet Festival 2025, we designed an event to showcase creativity, collaboration, and innovation.", approach: "This year’s theme, “American High School,” transforms the festival into an interactive yearbook that captures events, achievements, and the spirit of the student community.", pages: [53, 54],
  },
  {
    number: "17", slug: "golden-girl", title: "Golden Girl", category: "Illustration", discipline: "Digital illustration", type: "Illustration study", image: pageImage(56),
    alt: "Digital painting of a golden figure and vessels against a draped blue backdrop", intro: "A study in light, shadow, and texture.", description: "Golden Girl is a light, shadow, and texture study from my illustration collection.", pages: [56],
  },
  {
    number: "18", slug: "view-from-beyond", title: "View from Beyond", category: "Illustration", discipline: "Digital illustration · Procreate", type: "Digital illustration", image: pageImage(57),
    alt: "Vibrant Burmese folktale illustration with a boat, lotus flowers, and village life", intro: "A Burmese folktale, brought to life.", description: "A digital illustration inspired by a traditional Burmese folktale, created and painted in Procreate.", pages: [57],
  },
  {
    number: "19", slug: "twilight-from-burma", title: "Twilight from Burma", category: "Illustration", discipline: "Digital illustration · Procreate", type: "Digital illustration", image: pageImage(58),
    alt: "Detailed Burmese folktale illustration with golden pagodas and lush green scenery", intro: "Stories from home, painted in color.", description: "A digital illustration inspired by a traditional Burmese folktale, created and painted in Procreate.", pages: [58],
  },
];
export const experiences = [
  { title: "Binance TH", role: "Graphic Design Intern", period: "2025", description: "Created social media designs, article visuals, presentations, and simple data visuals within brand guidelines. Supported video production and event preparation." },
  { title: "Freelance Graphic Designer", role: "Branding & visual identity", period: "2025–Present", description: "Developed and executed branding, visual identity, and graphic design projects for clients, translating their ideas and needs into clear and engaging visual outcomes." },
];
export const leadership = [
  { title: "AU Myanmar Students Community", role: "Vice President of PR & Media · 2023", description: "Led PR and media for community events and student initiatives, increasing social media engagement by 50% and coordinating promotional materials for events with 400+ attendees." },
  { title: "AU International Students Community", role: "PR & Media Team · 2023–2024", description: "Contributed to The Night of Culture and Glamour, developing content strategies that increased event visibility and strengthened community engagement." },
  { title: "Unmasked · The Stage Play", role: "Head of PR & Media", description: "Used PR and design to promote the production to an audience of 100+ students." },
  { title: "University T-shirt Campaign", role: "Head of PR & Media / Art Director", description: "Designed promotional graphics that boosted engagement by 50% and contributed to selling 100+ shirts in two weeks." },
];
