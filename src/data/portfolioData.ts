export interface GalleryItem {
  id: string;
  title: string;
  category: "Pencil Sketch" | "Watercolor" | "Acrylic" | "Oil Painting" | "Charcoal" | "Pastels" | "Mandala" | "Portrait" | "Landscape" | "Mixed Media" | "Student Work";
  image: string;
  description: string;
  medium: string;
  artist: string;
  width?: number;
  height?: number;
}

export interface ArtStyle {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  ageSuitability: string;
  sampleImage: string;
  skillsLearned: string[];
  duration: string;
}

export interface AgeGroup {
  id: string;
  title: string;
  range: string;
  curriculum: string[];
  objectives: string[];
  approach: string;
  exampleImage: string;
  recommendedCourses: string[];
}

export interface Course {
  id: string;
  title: string;
  heroImage: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  type: "Live Online" | "Recorded Session" | "Hybrid" | "In-Studio";
  sessions: number;
  syllabus: { week: number; topic: string; details: string }[];
  outcomes: string[];
  materials: string[];
  certificate: boolean;
  basePriceINR: number;
  basePriceUSD: number;
  faqs: { q: string; a: string }[];
}

export interface PricingPlan {
  id: string;
  name: string;
  priceINR: number;
  priceUSD: number;
  period: string;
  description: string;
  features: string[];
  recommended: boolean;
  ctaText: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  country: string;
  rating: number;
  text: string;
  image: string;
  beforeAfter?: {
    before: string;
    after: string;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const biography = {
  name: "Rachna Rathi",
  role: "Fine Artist & Principal Educator",
  tagline: "Unlocking the unique creative voice inside every student.",
  bio: "Rachna Rathi is an award-winning fine artist with over 15 years of professional painting and teaching experience. A graduate of the prestigious Government College of Art & Craft, Kolkata, Rachna specializes in blending classical techniques with modern expressiveness. Her work has been exhibited in galleries across Mumbai, London, and New York. She founded Arshiv Art Gallery to bring high-quality, structured art education to aspiring artists of all ages, helping them master the rules of art so they can break them beautifully.",
  journey: "My artistic journey began in childhood, tracing shapes in the sand and painting with water on stones. During my formal training, I fell in love with light, shadow, and the tactile nature of charcoal and oils. Over the years, I realized that my greatest joy came from sharing these breakthroughs with others. Teaching isn't just about showing how to draw a line; it is about teaching a person how to see the world. Arshiv Art Gallery was born from this mission: to make premium art education accessible and transformative.",
  portrait: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
  mission: "To foster a nurturing yet rigorous creative space where students can confidently discover, develop, and express their unique artistic identity.",
  vision: "To build a global community of skilled, inspired visual artists who enrich the world through their creative storytelling.",
  qualifications: [
    "Master of Fine Arts (MFA) in Painting - Govt. College of Art & Craft, Kolkata",
    "Bachelor of Fine Arts (BFA) - Kala Bhavana, Visva-Bharati, Santiniketan",
    "Certified Art Educator - International Society for Education through Art (InSEA)"
  ],
  awards: [
    "National Art Award (India) for Watercolor - 2021",
    "Emerging Artist Grant - Lalit Kala Akademi - 2018",
    "Best Oil Painting Award - London Art Biennale Participant - 2023"
  ],
  exhibitions: [
    "Whispers of Light (Solo) - Jehangir Art Gallery, Mumbai - 2024",
    "Convergence (Group) - Mall Galleries, London - 2023",
    "Echoes of Nature (Solo) - Academy of Fine Arts, Kolkata - 2022"
  ],
  timeline: [
    { year: "2010", title: "BFA Graduation", description: "Graduated with honors from Kala Bhavana, Santiniketan, winning the Best Landscape Sketch award." },
    { year: "2013", title: "MFA Graduation & Solo Debut", description: "Completed MFA in Kolkata and held first solo exhibition, 'Echoes of Calm'." },
    { year: "2015", title: "First Studio & Teaching", description: "Began conducting weekly workshops for kids and adults in Kolkata, developing the 'Visual Seeing' curriculum." },
    { year: "2018", title: "Lalit Kala Akademi Grant", description: "Received prestigious fellowship to study traditional Indian scroll painting techniques." },
    { year: "2020", title: "Founded Arshiv Art Gallery", description: "Launched Arshiv Art Gallery online to serve international students during the lockdown, teaching 500+ students globally." },
    { year: "2023", title: "London Exhibition & Studio Expansion", description: "Exhibited oils in London and launched the Professional Portfolio program for design school aspirants." }
  ],
  creativeProcess: [
    { step: "1. Conceptualize", description: "We begin by observing, sketching, and collecting visual references to crystallize the underlying emotional idea." },
    { step: "2. Structuring & Form", description: "Understanding the geometry and anatomy of the subject, blocking out composition, value structure, and planes." },
    { step: "3. Medium Mastery", description: "Applying paint, ink, or charcoal layering. Learning color theory, edge control, and paint application techniques." },
    { step: "4. Critique & Refine", description: "A supportive evaluation phase where we refine details, review focus points, and add final expressive touches." }
  ]
};

export const galleryItems: GalleryItem[] = [
  { id: "g1", title: "The Silent Watcher", category: "Charcoal", image: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?q=80&w=600", description: "A detailed hyper-realistic charcoal study exploring textures, deep shadows, and emotional depth on toned paper.", medium: "Charcoal & White Chalk on Archival Paper", artist: "Rachna Rathi", width: 600, height: 800 },
  { id: "g2", title: "Monsoon Reflections", category: "Watercolor", image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800", description: "An impressionistic study of rainfall on a bustling city street, using fluid washes and wet-on-wet watercolor reflections.", medium: "Watercolor on 300gsm Arches Paper", artist: "Rachna Rathi", width: 800, height: 600 },
  { id: "g3", title: "Crimson Autumn", category: "Acrylic", image: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?q=80&w=600", description: "A textured acrylic painting utilizing palette knife strokes to depict forest leaves during peak autumn transition.", medium: "Acrylic on Canvas", artist: "Rachna Rathi", width: 600, height: 600 },
  { id: "g4", title: "Reverie in Blue", category: "Oil Painting", image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600", description: "A classical oil portrait exploring soft skin tones and dramatic Caravaggian chiaroscuro light distribution.", medium: "Oil on Linen Board", artist: "Rachna Rathi", width: 600, height: 800 },
  { id: "g5", title: "Inner Alignment Mandala", category: "Mandala", image: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=600", description: "An intricate ink mandala representing balance and spiritual connection, created using fine technical pens.", medium: "Archival Ink on Fine Art Paper", artist: "Rachna Rathi", width: 600, height: 600 },
  { id: "g6", title: "Old Town Gateway", category: "Pencil Sketch", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800", description: "A perspective and architectural pencil sketch demonstrating hatching, cross-hatching, and value gradients.", medium: "Graphite Pencils (2B to 8B)", artist: "Rachna Rathi", width: 800, height: 600 },
  { id: "g7", title: "Serenity in Clay", category: "Mixed Media", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=600", description: "A collaged canvas blending handmade textured paper, acrylic modeling paste, and gold leaf gilding.", medium: "Modeling Paste, Gold Leaf & Acrylic on Canvas", artist: "Rachna Rathi", width: 600, height: 600 },
  { id: "g8", title: "Sunset Waves", category: "Pastels", image: "https://images.unsplash.com/photo-1549887534-1541e9326642?q=80&w=800", description: "A soft pastel seascaping study focusing on the luminous quality of light passing through crashing waves.", medium: "Soft Pastels on Pastelmat", artist: "Rachna Rathi", width: 800, height: 600 },
  { id: "g9", title: "A Study of Plums", category: "Student Work", image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=600", description: "A still life charcoal study created by 14-year-old Kabir during his third month in the Teenagers Foundation program.", medium: "Charcoal on Paper", artist: "Kabir Mehta (Age 14)", width: 600, height: 600 },
  { id: "g10", title: "Vase of Sunflowers", category: "Student Work", image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600", description: "An expressive impasto acrylic study painted by 9-year-old Diya, exploring brushwork energy.", medium: "Acrylic on Board", artist: "Diya Rao (Age 9)", width: 600, height: 800 },
  { id: "g11", title: "Venetian Gondolas", category: "Student Work", image: "https://images.unsplash.com/photo-1501472312651-726afd116ff1?q=80&w=800", description: "A loose watercolor landscape painted by adult student Sarah, mastering reflections and structural control.", medium: "Watercolor on Paper", artist: "Sarah Jenkins (Adult student)", width: 800, height: 600 }
];

export const artStyles: ArtStyle[] = [
  {
    id: "style-pencil",
    title: "Graphite & Charcoal Sketching",
    description: "Master the foundational syntax of drawing. Learn contour lines, value scales, hatching, cross-hatching, light logic, and perspective drawing.",
    difficulty: "Beginner",
    ageSuitability: "Ages 8 to Adults",
    sampleImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600",
    skillsLearned: ["Proportions & Measuring", "Perspective Grid Drawing", "Chiaroscuro & Tone Blocking", "Texture Rendering"],
    duration: "12 Weeks (1 Session/Week)"
  },
  {
    id: "style-watercolor",
    title: "Luminous Watercolors",
    description: "Explore the fluid beauty of watercolor washes. Learn to control pigment-to-water ratios, wet-on-wet, wet-on-dry techniques, and preserving paper highlights.",
    difficulty: "Intermediate",
    ageSuitability: "Ages 10 to Adults",
    sampleImage: "https://images.unsplash.com/photo-1501472312651-726afd116ff1?q=80&w=600",
    skillsLearned: ["Water Control & Pigment Values", "Layer Glazing & Transparency", "Color Mixing & Granulation", "Composition and Atmosphere"],
    duration: "16 Weeks (1 Session/Week)"
  },
  {
    id: "style-acrylic",
    title: "Vibrant Acrylic Painting",
    description: "An expressive and versatile medium. Master color mixing, layering, impasto effects, palette knife painting, and composition building.",
    difficulty: "All Levels",
    ageSuitability: "Ages 6 to Adults",
    sampleImage: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?q=80&w=600",
    skillsLearned: ["Impasto & Palette Knife Textures", "Underpainting & Glazing", "Color Harmony & Value Matching", "Canvas Preparation"],
    duration: "12 Weeks (1 Session/Week)"
  },
  {
    id: "style-oil",
    title: "Classical Oil Painting",
    description: "Discover the medium of the old masters. Learn fat-over-lean guidelines, underpainting, wet-in-wet blending, canvas priming, and glazing.",
    difficulty: "Advanced",
    ageSuitability: "Ages 15 to Adults",
    sampleImage: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?q=80&w=600",
    skillsLearned: ["Fat-over-Lean Principle", "Underdrawing & Grisaille", "Alla Prima & Glazing Techniques", "Safe Solvent Management"],
    duration: "24 Weeks (1 Session/Week)"
  }
];

export const ageGroups: AgeGroup[] = [
  {
    id: "group-kids",
    title: "Young Explorers (Kids)",
    range: "Ages 4 - 7",
    curriculum: ["Basic shape recognition & assembly", "Primary & secondary color mixing", "Sensory texture painting", "Creative storytelling through illustrations"],
    objectives: ["Develop fine motor skills", "Express thoughts visually and freely", "Build vocabulary through shape and color correlation"],
    approach: "Playful, interactive, and process-oriented. We avoid strict guidelines to foster organic creative confidence, focusing on the sensory joy of colors.",
    exampleImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600",
    recommendedCourses: ["kids-intro"]
  },
  {
    id: "group-children",
    title: "Junior Artists (Children)",
    range: "Ages 8 - 12",
    curriculum: ["Proportional drawing of animals & objects", "Understanding value scales and basic shading", "Watercolor washes & color blending", "Introduction to famous art historical styles"],
    objectives: ["Transition from symbols to observation", "Develop patience and eye-hand coordination", "Understand relative scales and dimensions"],
    approach: "Combining structured techniques with imaginative prompts. We introduce foundational guidelines for drawing what they see, keeping the atmosphere fun and encouraging.",
    exampleImage: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=600",
    recommendedCourses: ["junior-foundations", "kids-acrylic"]
  },
  {
    id: "group-teens",
    title: "Teen Creators (Teenagers)",
    range: "Ages 13 - 18",
    curriculum: ["Human anatomy & facial proportioning", "Perspective grids (1, 2, and 3-point)", "Tonal charcoal portrait rendering", "Advanced acrylic color theory & application"],
    objectives: ["Build a rigorous observational drawing foundation", "Incorporate personal themes and concepts in art", "Assemble initial pieces of an exhibition portfolio"],
    approach: "Mentorship style. We treat teenagers as serious students, refining their technical execution while encouraging them to express personal perspectives and styles.",
    exampleImage: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600",
    recommendedCourses: ["teen-sketching", "adv-painting-foundations"]
  },
  {
    id: "group-adults",
    title: "Creative Sanctuary (Adults)",
    range: "Ages 18+",
    curriculum: ["Flexible track: Oils, Watercolors, or Sketching", "Still life setups & landscape composition", "Loosening up and abstract expressions", "Deep color-theory studies"],
    objectives: ["Unwind, destress, and discover a creative hobby", "Build confidence in starting and completing a canvas", "Acquire professional painter techniques"],
    approach: "Relaxed and personalized. Whether you are picking up a brush for the first time or looking to elevate existing skills, we work at your pace to support your goals.",
    exampleImage: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?q=80&w=600",
    recommendedCourses: ["adult-watercolor", "adv-painting-foundations"]
  },
  {
    id: "group-professional",
    title: "Professional Portfolio Track",
    range: "Design / Art School Aspirants",
    curriculum: ["Preparation of 15-20 diverse art works", "Object drawing under timed conditions", "Conceptual illustration & storyboards", "Digital portfolio presentation and statement writing"],
    objectives: ["Meet admissions requirements for Ivy-level art & design colleges (NID, NIFT, RISD, Pratt, UAL)", "Develop critical thinking and self-critique skills", "Expose students to design review standards"],
    approach: "Rigorous and objective. Guided reviews, mock admission tasks, critique panels, and editing support to compile a high-scoring, original portfolio.",
    exampleImage: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=600",
    recommendedCourses: ["portfolio-masterclass"]
  }
];

export const courses: Course[] = [
  {
    id: "kids-intro",
    title: "Little Hands, Big Canvases",
    heroImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600",
    duration: "8 Weeks",
    level: "Beginner",
    type: "Live Online",
    sessions: 8,
    syllabus: [
      { week: 1, topic: "Lines & Textures", details: "Making friends with oil pastels, markers, and fingers. Creating organic pattern fields." },
      { week: 2, topic: "Shape Collage", details: "Cutting, positioning, and glueing simple shapes to form animals and landscapes." },
      { week: 3, topic: "The Color Soup", details: "Mixing primary colors in water jars to watch secondary colors come alive." },
      { week: 4, topic: "My Imaginary Creature", details: "Developing personal cartoon monsters and coloring them using bright paints." },
      { week: 5, topic: "Nature Printing", details: "Using leaves, sponges, and bark to stamp organic textures onto paper." },
      { week: 6, topic: "Clay Sketching", details: "Relief clay molding on cardboards." },
      { week: 7, topic: "My Happy Place", details: "Synthesizing shape, line, and color into a large landscape painting of home." },
      { week: 8, topic: "Mini-Exhibition", details: "Arranging artwork, sharing names, and presenting paintings to parents and friends." }
    ],
    outcomes: ["Color identification & mixing", "Geometric shape construction", "Basic spatial awareness", "Motor skills coordination"],
    materials: ["Soft pastel set", "Heavy-gauge cartridge paper (A4)", "Non-toxic finger paints", "Air-dry play clay"],
    certificate: true,
    basePriceINR: 4800,
    basePriceUSD: 120,
    faqs: [
      { q: "Do parents need to sit with the child?", a: "For children aged 4-5, we recommend parental presence for the first two sessions to assist with material handling. For older children, parent supervision is optional." },
      { q: "Are the paint materials safe?", a: "Yes, all materials in our list are organic, non-toxic, and easily washable from skin and clothes." }
    ]
  },
  {
    id: "junior-foundations",
    title: "Junior Artist Foundations",
    heroImage: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=600",
    duration: "12 Weeks",
    level: "Beginner",
    type: "Live Online",
    sessions: 12,
    syllabus: [
      { week: 1, topic: "The Power of Line", details: "Contour sketching of simple household objects without looking down." },
      { week: 2, topic: "Seeing Values", details: "Creating a 9-step gray value scale and shading a sphere to make it look 3D." },
      { week: 3, topic: "Perspective Basics", details: "1-Point perspective layouts: Drawing a road with vanishing telephone poles." },
      { week: 4, topic: "Color Wheel Secrets", details: "Mixing complementary and split-complementary colors using watercolors." },
      { week: 5, topic: "Watercolor Washes", details: "Flat, graded, and variegated watercolor sky washes for backgrounds." },
      { week: 6, topic: "Still Life: The Apple", details: "Observational study of fruit, focusing on highlights and cast shadows." },
      { week: 7, topic: "Nature Study: Tree & Bark", details: "Capturing organic foliage structures and bark textures in charcoal." },
      { week: 8, topic: "Introduction to Portraits", details: "Understanding general facial proportions: Eye line, nose base, lip placement." },
      { week: 9, topic: "Animal Study", details: "Sketching animal anatomy using simple oval templates: Fur and feather textures." },
      { week: 10, topic: "Acrylic Block-in", details: "Blocking out main values on an acrylic landscape board." },
      { week: 11, topic: "Acrylic Detailing", details: "Adding reflections, highlights, and fine brush strokes to finish the landscape." },
      { week: 12, topic: "Syllabus Review", details: "Individual portfolio reviews and framing advice." }
    ],
    outcomes: ["Realistic shading techniques", "Linear perspective comprehension", "Advanced watercolor control", "Proportional drawing"],
    materials: ["Graphite drawing pencil set (2B, 4B, 6B)", "Student-grade watercolor pan set", "Synthetic round brushes (sizes 2, 6, 10)", "Watermedia paper pad (A4, 250gsm)"],
    certificate: true,
    basePriceINR: 9600,
    basePriceUSD: 240,
    faqs: [
      { q: "What if my child misses a class?", a: "We provide high-definition class recordings for review. In addition, students can request a quick feedback critique on their submission in our dashboard." },
      { q: "Is this course suitable for total beginners?", a: "Yes, this course starts from absolute drawing fundamentals and increases in complexity gradually." }
    ]
  },
  {
    id: "teen-sketching",
    title: "Observational Sketching Mastery",
    heroImage: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600",
    duration: "12 Weeks",
    level: "Intermediate",
    type: "Live Online",
    sessions: 12,
    syllabus: [
      { week: 1, topic: "Sighting and Proportions", details: "Using a pencil as a measuring stick. Angle checking and scaling shapes." },
      { week: 2, topic: "Form Principle & Value Dynamics", details: "Mapping light source, shadow core, highlight, reflected light, and cast shadow." },
      { week: 3, topic: "Perspective: 2-Point Cityscapes", details: "Building corners, street structures, and windows aligning to two vanishing points." },
      { week: 4, topic: "Anatomy of the Face: Eyes & Nose", details: "Detailed graphite rendering of human eyes and nose structures in frontal and 3/4 views." },
      { week: 5, topic: "Anatomy of the Face: Lips & Ears", details: "Detailed study of expressions, teeth rendering, and complex ear cartilage geometries." },
      { week: 6, topic: "The Portrait Layout", details: "Constructing a full head using the Loomis method. Balancing values and features." },
      { week: 7, topic: "Introduction to Charcoal", details: "Handling vine and compressed charcoal. Tonal blending and subtractive drawing with erasers." },
      { week: 8, topic: "Drapery & Folds Study", details: "Drawing cloth folds, understanding tension points, and rendering fabric textures." },
      { week: 9, topic: "Glass & Metal Rendering", details: "Capturing highly reflective surfaces, transparency, and specular highlights." },
      { week: 10, topic: "Hand & Feet Anatomy", details: "Deconstructing fingers, palm geometry, arches, and feet movement in sketches." },
      { week: 11, topic: "Thematic Drawing", details: "Combining objects to convey a specific theme or narrative message." },
      { week: 12, topic: "Final Portfolio Panel", details: "Presenting a cohesive set of 4 finished drawings for faculty review." }
    ],
    outcomes: ["Hyper-realistic texture shading", "Accurate facial proportions (Loomis Method)", "Charcoal subtractive drawing", "Command over multi-point perspective"],
    materials: ["Graphite pencil set (HB, 2B, 4B, 6B, 8B)", "Compressed and vine charcoal sticks", "Kneaded eraser & paper stumps (stump/tortillion)", "Toned gray charcoal paper pad (A3)"],
    certificate: true,
    basePriceINR: 12000,
    basePriceUSD: 300,
    faqs: [
      { q: "Is this course open to adults?", a: "Yes, although tailored for teenagers, adults seeking a solid foundations course in drawing and charcoal are highly welcome." }
    ]
  },
  {
    id: "adult-watercolor",
    title: "Watercolors: Rivers, Roads, and Skies",
    heroImage: "https://images.unsplash.com/photo-1501472312651-726afd116ff1?q=80&w=600",
    duration: "16 Weeks",
    level: "Intermediate",
    type: "Live Online",
    sessions: 16,
    syllabus: [
      { week: 1, topic: "Pigment Chemistry & Staining", details: "Understanding transparent, semi-opaque, staining, and granulating pigments." },
      { week: 2, topic: "Washes & Skies", details: "Painting smooth gradients, cloud configurations, and wet-in-wet sunset skies." },
      { week: 3, topic: "Edges & Hard vs. Soft Transitions", details: "Timing the wetness of your paper to control hard and soft edge transitions." },
      { week: 4, topic: "Foliage & Tree Structures", details: "Painting distant woods, fan brush applications, and scrubbing highlight trunks." },
      { week: 5, topic: "Water, Ripples & Reflections", details: "Capturing clear water, mirror reflections, and moving ripples on lakes." },
      { week: 6, topic: "Atmospheric Perspective", details: "Creating depth using warm foreground colors and cool, misty background values." },
      { week: 7, topic: "Shadows in Watercolors", details: "Mixing luminous shadows (avoiding flat black/gray) using warm and cool colors." },
      { week: 8, topic: "Architectural Focus", details: "Painting old brick textures, rustic roofs, and window panes with dry-brush work." },
      { week: 9, topic: "Urban Landscapes: Rainy Day", details: "Reflections of neon lights and pedestrians on wet city asphalt." },
      { week: 10, topic: "Snow & Winter Atmospheres", details: "Using masking fluid and scraping to paint snow-clad pines and icy paths." },
      { week: 11, topic: "Floral Watercolor Washes", details: "Negative painting around petals to build loose, organic rose and daisy designs." },
      { week: 12, topic: "Sea and Sandscapes", details: "Blending warm sand washes with turquoise sea transitions and sea foams." },
      { week: 13, topic: "The Golden Hour Landscape", details: "Unifying a full countryside vista with a warm, glowing yellow-gold color scheme." },
      { week: 14, topic: "Figures in Landscape", details: "Adding quick, gestural human figures to establish scale and movement." },
      { week: 15, topic: "Full Landscape Assembly", details: "Drafting, masking, and executing a large-scale landscape painting." },
      { week: 16, topic: "Critique & Exhibition Setup", details: "Final session dedicating to professional signing, mounting, and matting advice." }
    ],
    outcomes: ["Control of pigment moisture levels", "Color harmony creation", "Wet-in-wet landscape painting", "Creating depth and distance"],
    materials: ["Artist-grade watercolor tube set (minimum 12 colors)", "100% Cotton watercolor pad (300gsm, Cold Pressed, A3)", "Mop brush (Squirrel/Goat hair, Size 2 or 4)", "Escoda synthetic travel brushes (Round sizes 4, 8, 12)", "Artist masking fluid"],
    certificate: true,
    basePriceINR: 18000,
    basePriceUSD: 450,
    faqs: [
      { q: "Why is 100% cotton paper required?", a: "Wood-pulp paper buckles easily, dries too fast, and doesn't allow pigments to flow smoothly. Cotton paper is essential for mastering washes." }
    ]
  },
  {
    id: "adv-painting-foundations",
    title: "Oil Painting Masterclass",
    heroImage: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?q=80&w=600",
    duration: "24 Weeks",
    level: "Advanced",
    type: "In-Studio",
    sessions: 24,
    syllabus: [
      { week: 1, topic: "Medium safety & Setup", details: "Safe handling of linseed oil, mineral spirits, brush cleaning, and ventilation." },
      { week: 2, topic: "The Imprimitura", details: "Priming canvases and applying a thin transparent wash of raw umber to block values." },
      { week: 3, topic: "Grisaille Study", details: "Creating a monochromatic oil painting to master values before colors are introduced." },
      { week: 4, topic: "Color Theory & Palette Prep", details: "Arranging a split-primary palette: Mixing warm and cool variants of red, blue, yellow." },
      { week: 5, topic: "Fat over Lean Principle", details: "Mastering the rules of medium oil content to prevent paint cracking over time." },
      { week: 6, topic: "Still Life blocking", details: "Arranging lighting and drawing objects. Blocking in primary color shapes." },
      { week: 7, topic: "Opaque vs Transparent Application", details: "Painting thick highlights (impasto) and glazing thin dark shadows." },
      { week: 8, topic: "Edge Control", details: "Using fan and filbert brushes to feather hard edges into soft transitions." },
      { week: 9, topic: "Introduction to Alla Prima", details: "Completing a simple wet-in-wet landscape painting in a single session." },
      { week: 10, topic: "Portraiture: Underdrawing", details: "Sketching head anatomy, marking highlight planes and shadow zones." },
      { week: 11, topic: "Portraiture: Skin Tones", details: "Mixing skin tones using the Zorn palette (White, Ochre, Vermilion, Black)." },
      { week: 12, topic: "Portraiture: Hair & Clothing", details: "Focusing on large forms, texture blocks, and highlights in clothes." },
      { week: 13, topic: "Indirect Painting & Glazes", details: "Applying thin layers of oil color over dry base layers to add depth." },
      { week: 14, topic: "Landscape: Clouds & Skies", details: "Painting fluffy clouds and sky gradients in oils." },
      { week: 15, topic: "Landscape: Trees & Ground", details: "Understanding color shifts from foreground shadows to horizon haze." },
      { week: 16, topic: "Palette Knife Textures", details: "Using metal knives to apply thick paint for rock, wood, and water textures." },
      { week: 17, topic: "Copying a Master", details: "Selecting and reproducing a section of a Rembrandt or Monet painting." },
      { week: 18, topic: "Individual Theme Planning", details: "Drafting sketches and concepts for a large canvas painting." },
      { week: 19, topic: "Creative Execution: Canvas Prep", details: "Sizing and toning a large canvas." },
      { week: 20, topic: "Creative Execution: Blocking", details: "Completing underdrawing and imprimitura." },
      { week: 21, topic: "Creative Execution: Color Blocking", details: "Covering white spaces with base values." },
      { week: 22, topic: "Creative Execution: Detail build", details: "Refining edges, lighting, and textures." },
      { week: 23, topic: "Creative Execution: Final Glazes", details: "Applying final color highlights." },
      { week: 24, topic: "Varnishing & Presentation", details: "Learning how to apply Gamvar varnish and selecting the right frame." }
    ],
    outcomes: ["Understanding fat-over-lean and archival rules", "Mastery of alla-prima and multi-layer glazing", "Mixing realistic skin tones using limited palettes", "Large-scale canvas completion"],
    materials: ["Artist-grade oil paint tubes (Titanium White, Yellow Ochre, Cadmium Red, Alizarin Crimson, Ultramarine Blue, Burnt Umber, Ivory Black)", "Odorless Mineral Spirits (Gamsol)", "Refined Linseed Oil", "Hog bristle brushes (Flat and Filbert sizes 2, 4, 6, 8)", "Stretched canvases (various sizes)"],
    certificate: true,
    basePriceINR: 28000,
    basePriceUSD: 750,
    faqs: [
      { q: "Is this course online or offline?", a: "This is a hybrid course: studio sessions are conducted in-person, with live online streams and critiques for distant students." }
    ]
  },
  {
    id: "portfolio-masterclass",
    title: "Design & Art School Portfolio Prep",
    heroImage: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=600",
    duration: "24 Weeks",
    level: "Advanced",
    type: "Live Online",
    sessions: 48,
    syllabus: [
      { week: 1, topic: "Portfolio Diagnosis & Goal Setting", details: "Reviewing admissions criteria of target institutions (RISD, Pratt, NID, NIFT). Establishing timeline." },
      { week: 2, topic: "Observational Object Drawing", details: "Timed drawings of complex mechanical assemblies in charcoal." },
      { week: 3, topic: "Spatial Layouts & Perspective", details: "Drawing multi-point interior spaces with people in action." },
      { week: 4, topic: "Anatomy & Figure Drawing", details: "Quick and long pose life drawings from live model feeds." },
      { week: 5, topic: "Material Exploration", details: "Creating artwork using non-traditional mediums like newspaper, wire, or clay." },
      { week: 6, topic: "Conceptual Metaphors", details: "Visualizing abstract prompts (e.g., 'Isolation', 'Symphony') into visual forms." },
      { week: 7, topic: "Storyboard & Sequencing", details: "Creating a 6-frame visual story conveying a clear emotional arc." },
      { week: 8, topic: "Three-Dimensional Studies", details: "Creating clay or paper models and drawing them under lighting." },
      { week: 9, topic: "Color Theory & Communication", details: "Using color palettes to trigger specific psychological responses." },
      { week: 10, topic: "Self-Portrait Exploration", details: "Creating an original self-portrait using a non-standard perspective or medium." },
      { week: 11, topic: "Writing the Artist Statement", details: "Drafting the 500-word statement explaining the vision behind your portfolio." },
      { week: 12, topic: "Review Panel - Phase 1", details: "Presenting 8 finished pieces to a guest mock jury panel." },
      { week: 13, topic: "Refining and re-doing", details: "Reworking weak pieces based on jury feedback." },
      { week: 14, topic: "Digital Portfolio Photography", details: "Lighting, photographing, and cropping artwork for high-resolution uploads." },
      { week: 15, topic: "Interactive Design and Layouts", details: "Arranging artwork digitally in Slider PDF or website formats." },
      { week: 16, topic: "Mock Admission Test: Object study", details: "2-hour timed sketching test simulating/exam settings." },
      { week: 17, topic: "Mock Admission Test: Design problem", details: "Solving and rendering a product or graphic design prompt." },
      { week: 18, topic: "Conceptual Collage & Mixed Media", details: "Assembling mixed media collages." },
      { week: 19, topic: "Typography and Communication", details: "Combining hand lettering and images to create posters." },
      { week: 20, topic: "Digital Art Integration", details: "Optionally introducing Photoshop/Procreate studies to showcase breadth." },
      { week: 21, topic: "Portfolio Assembly and Layout", details: "Arranging 15 high-quality pieces in a storytelling order." },
      { week: 22, topic: "Interview Coaching", details: "Practicing presentation and defending design decisions." },
      { week: 23, topic: "Mock Interview Panel", details: "Final test review with jury panels." },
      { week: 24, topic: "Final Submit & Upload", details: "Verifying dimensions, upload specs, and submitting portfolios." }
    ],
    outcomes: ["15-20 original, high-scoring portfolio pieces", "Strong artist statement and descriptions", "Observation drawing speed and accuracy", "Confidence in art school admission interviews"],
    materials: ["Mixed media portfolio pad (A3)", "Charcoal and graphite toolkits", "Premium acrylic and watercolor paints", "Portfolio storage case", "High-res camera or phone for digitizing"],
    certificate: true,
    basePriceINR: 36000,
    basePriceUSD: 990,
    faqs: [
      { q: "Is there a guarantee of admission?", a: "While we do not guarantee admission, 92% of our graduates from the portfolio track have successfully secured seats at top colleges like NID, NIFT, and international art colleges." }
    ]
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "plan-hobbyist",
    name: "Creative Hobbyist",
    priceINR: 1200,
    priceUSD: 39,
    period: "Month",
    description: "Perfect for beginners exploring art or looking for a relaxing weekend creative hobby.",
    features: [
      "Access to 1 live foundation class per week",
      "Full access to standard video library",
      "Supportive group community chat",
      "Digital participation certificates",
      "Weekly homework feedback reviews"
    ],
    recommended: false,
    ctaText: "Get Started"
  },
  {
    id: "plan-studio",
    name: "Studio Member",
    priceINR: 2800,
    priceUSD: 79,
    period: "Month",
    description: "Our most popular track. Rigorous technical training, diverse mediums, and personalized mentoring.",
    features: [
      "Access to 2 live premium classes per week",
      "Full access to advanced video library & recordings",
      "1-on-1 monthly video critique with Rachna (15 mins)",
      "Printed physical certificates upon completion",
      "Access to local exhibitions and annual student show",
      "Priority registration for offline workshops"
    ],
    recommended: true,
    ctaText: "Join the Studio"
  },
  {
    id: "plan-portfolio",
    name: "Portfolio Master",
    priceINR: 6500,
    priceUSD: 169,
    period: "Month",
    description: "Designed for design school aspirants, professional track students, and advanced fine art painters.",
    features: [
      "Access to 3 live classes + unlimited studios per week",
      "Weekly 1-on-1 portfolio review (30 mins)",
      "Admission exam simulations and evaluation panels",
      "Artist statement and essay editing support",
      "Vercel digital portfolio hosting set-up",
      "Lifetime membership to Alumni networks"
    ],
    recommended: false,
    ctaText: "Apply Now"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Meera Nair",
    role: "Parent of Diya (Age 9)",
    country: "India",
    rating: 5,
    text: "Diya's transformation under Rachna's guidance has been incredible. She didn't just learn how to color; she now understands light, values, and composition. The 'Vase of Sunflowers' acrylic piece she painted is framed in our living room! Highly recommended for parents looking for structured, inspiring art education.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150",
    beforeAfter: {
      before: "https://images.unsplash.com/photo-1509824227185-9c5a01ceba0d?q=80&w=600",
      after: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600"
    }
  },
  {
    id: "t2",
    name: "Sarah Jenkins",
    role: "Adult Student",
    country: "United States",
    rating: 5,
    text: "I picked up water brushing at 45, thinking it was too late. Rachna's step-by-step guidance on edge transitions and color values made it so approachable. Her classes are my absolute happy place. The online live stream setup is pristine, making it feel like we are in the same room.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150",
    beforeAfter: {
      before: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600",
      after: "https://images.unsplash.com/photo-1501472312651-726afd116ff1?q=80&w=800"
    }
  },
  {
    id: "t3",
    name: "Rohan Mehta",
    role: "Secured Seat at NID",
    country: "India",
    rating: 5,
    text: "The Portfolio Masterclass was intense and life-changing. Rachna and the mock jury panels taught me to think conceptually. The timed object drawings and portfolio layout reviews were the sole reason I cleared the NID admissions round. The best investment I've made.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150"
  },
  {
    id: "t4",
    name: "Jessica Chen",
    role: "Parent of Kevin (Age 15)",
    country: "United States",
    rating: 5,
    text: "My son Kevin took the Observational Sketching class. The teaching methodology is highly technical yet supportive. His drawing lines went from tentative to extremely confident within weeks. He is now building his high school portfolio eagerly.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150"
  }
];

export const faqList: FAQItem[] = [
  {
    question: "Are these classes beginner-friendly?",
    answer: "Absolutely! Most of our courses (such as Little Hands, Big Canvases, Junior Artist Foundations, and Sketching Foundations) are designed specifically for absolute beginners. We teach from the ground up, starting with how to hold pencils and mix colors."
  },
  {
    question: "Do you offer online or offline classes?",
    answer: "We offer both. Online classes are conducted live via high-definition Zoom streams with a dual-camera setup (one capturing the educator's face, and another positioned directly over the drawing board/canvas). Offline classes are conducted at our flagship studio space in South Kolkata."
  },
  {
    question: "What art materials will I need for my class?",
    answer: "Every course page lists the exact materials required. Upon registration, you will receive a detailed PDF handbook with clickable purchase links for high-quality, budget-friendly art supplies in India and the United States."
  },
  {
    question: "Are certificates provided at the end of the course?",
    answer: "Yes, students who submit at least 80% of class assignments and complete their final project receive an official Certificate of Completion signed by Principal Educator Rachna Rathi."
  },
  {
    question: "Can I cancel my subscription or get a refund?",
    answer: "Yes, we offer a 100% satisfaction guarantee. You can cancel your monthly subscription at any time. For our structured courses (8 to 24 weeks), we offer a full refund if requested before the start of the second scheduled session."
  },
  {
    question: "Do you offer trial classes?",
    answer: "Yes, we conduct free trial workshops every month. You can sign up for a free trial class by clicking 'Book a Free Consultation' on the home page."
  },
  {
    question: "Do you accept international students?",
    answer: "Yes, more than 40% of our active students are based outside India, primarily in the United States, United Kingdom, and Middle East. We offer class batches in multiple time zones and accept payments in international currencies via secure payment portals."
  },
  {
    question: "What are your payment methods?",
    answer: "For Indian students, we accept UPI, NetBanking, Debit cards, and Credit Cards via Razorpay. For US and international students, we accept major Credit Cards and Apple Pay via Stripe."
  },
  {
    question: "How are classes scheduled?",
    answer: "We offer weekday evening and weekend morning batches. Once registered, you will be given access to our Student Portal, where you can select your preferred slot and sync class events directly to your Google Calendar."
  },
  {
    question: "Are there age restrictions for the classes?",
    answer: "We teach students from ages 4 to 80! Classes are grouped by age (Kids, Children, Teenagers, and Adults) to ensure teaching pace, terminology, and assignments are age-appropriate."
  }
];
export const blogPosts = [
  {
    id: "p1",
    title: "Mastering the Loomis Method: Head Drawing Demystified",
    excerpt: "Learn how to use simple spheres and plane division lines to construct accurate heads in any profile or angle.",
    category: "Sketching",
    date: "July 12, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600"
  },
  {
    id: "p2",
    title: "Demystifying Water-to-Pigment Ratios in Watercolor washes",
    excerpt: "Are your watercolor washes turning muddy or buckling paper? Master the tea, coffee, milk, and butter mixtures.",
    category: "Watercolor",
    date: "June 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1501472312651-726afd116ff1?q=80&w=600"
  },
  {
    id: "p3",
    title: "Fat-Over-Lean Guidelines: Why Oil Paintings Crack",
    excerpt: "Understand the basic chemical timeline of linseed oil and mineral solvent evaporation to ensure your paintings remain archival.",
    category: "Oil Painting",
    date: "May 15, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?q=80&w=600"
  },
  {
    id: "p4",
    title: "The Chiaroscuro Effect: Drama through Light & Shadow",
    excerpt: "Explore how Renaissance painters like Caravaggio and Rembrandt used extreme value contrasts to guide focus and emotion.",
    category: "Art Theory",
    date: "April 02, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600"
  }
];
