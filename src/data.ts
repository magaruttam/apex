export const PHONE = '9858055882'
export const TEL = 'tel:+9779858055882'
export const WHATSAPP = 'https://wa.me/9779858055882'
export const ADDRESS = 'Yari Chowk, Birendranagar, Surkhet'
// A search for the area, not an exact pin: replace once the map listing is confirmed.
export const MAP =
  'https://www.google.com/maps/search/?api=1&query=Yari+Chowk+Birendranagar+Surkhet+Nepal'

export type CourseId = 'office' | 'typing' | 'lok-sewa' | 'tally'

export interface Course {
  id: CourseId
  name: string
  short: string
  summary: string
  description: string
  who: string
  topics: string[]
  note?: string
}

export const COURSES: Course[] = [
  {
    id: 'office',
    name: 'Basic Computer & Office Package',
    short: 'Office Package',
    summary:
      'Start here if you are new to computers. Learn Windows, Word, Excel, PowerPoint, email and online forms.',
    description:
      'A complete starting course for beginners. Learn to use a computer confidently for study, office and daily work.',
    who: 'Students after SEE, +2 students, job seekers, parents and anyone new to computers.',
    topics: [
      'Computer parts and how they work',
      'Windows, files and folders',
      'MS Word: letters, CVs and tables',
      'MS Excel: formulas, charts and simple reports',
      'MS PowerPoint presentations',
      'Internet, email and online forms',
      'English and Nepali typing',
      'Printing, scanning and computer safety',
    ],
  },
  {
    id: 'typing',
    name: 'Nepali & English Typing',
    short: 'Typing',
    summary: 'Build speed and accuracy in both languages.',
    description: 'Build typing speed and accuracy in both Nepali and English.',
    who: 'Lok Sewa candidates, office staff and students.',
    topics: [
      'Correct finger position',
      'English keyboard drills',
      'Nepali Unicode, Romanized and Traditional',
      'Preeti layout',
      'Timed speed tests',
      'Accuracy and error correction',
    ],
  },
  {
    id: 'lok-sewa',
    name: 'Lok Sewa Computer Operator Preparation',
    short: 'Lok Sewa',
    summary: 'Prepare for the written and practical exams.',
    description:
      'Focused preparation for Public Service Commission computer posts, both written and practical.',
    who: 'Candidates for Computer Operator, Assistant Computer Operator and other posts with a computer skill test.',
    topics: [
      'Computer fundamentals and operating systems',
      'MS Word, Excel, PowerPoint and Access',
      'Networking and cyber security basics',
      'Basic HTML for the exam',
      'Nepali and English typing for the current syllabus',
      'Model questions and practical mock tests',
    ],
    note: 'Check the latest Lok Sewa Aayog vacancy notice for eligibility and typing requirements.',
  },
  {
    id: 'tally',
    name: 'Computerized Accounting (Tally)',
    short: 'Tally Accounting',
    summary: 'Keep business accounts with Nepal’s VAT and TDS.',
    description: 'Learn to keep business accounts on the computer, following Nepal’s tax system.',
    who: 'Management and commerce students, accountants, and shop or business owners.',
    topics: [
      'Accounting basics and company creation',
      'Ledgers and groups',
      'Sales, purchase, payment and receipt vouchers',
      'Inventory, stock and payroll',
      'Bank reconciliation',
      '13% VAT setup and reports, and TDS entries',
      'Trial balance, profit and loss, balance sheet',
      'Accounting in Excel',
    ],
  },
]

export const SUBJECTS = ['Mathematics', 'Science', 'Accounts', 'Economics']

export const ENQUIRY_OPTIONS = [
  ...COURSES.map((c) => c.name),
  'Japanese language',
  'Korean language',
  'Class 10 tuition',
  'Class 11 tuition',
  'Class 12 tuition',
  'Not sure yet, please advise me',
]

export interface Photo {
  src: string
  alt: string
  /** A free stock photo standing in for a real one. Every sample must be replaced before launch. */
  sample?: boolean
}

// TEMPORARY: free Unsplash photos so the design can be judged. They do not show Apex and must
// be replaced with real photos of the institute before the site goes live (see PRODUCT.md).
// To swap one, put the real photo in public/images/, change its src, write a true alt text
// and remove `sample: true`.
export const PHOTOS = {
  lab: {
    src: '/images/sample-lab.jpg',
    alt: 'Students working at computers in a computer lab',
    sample: true,
  },
  teacher: {
    src: '/images/sample-teacher.jpg',
    alt: 'A teacher helping a student at a laptop',
    sample: true,
  },
  typing: { src: '/images/sample-typing.jpg', alt: 'Hands typing on a keyboard', sample: true },
  learners: {
    src: '/images/sample-learners.jpg',
    alt: 'Adult learners working together at laptops',
    sample: true,
  },
  tuition: {
    src: '/images/sample-tuition.jpg',
    alt: 'A tutor helping a student with maths at a desk',
    sample: true,
  },
  language: {
    src: '/images/sample-language.jpg',
    alt: 'A teacher with two students at a computer',
    sample: true,
  },
} satisfies Record<string, Photo>

// A map search for the area, not an exact pin: replace once the map listing is confirmed.
export const MAP_EMBED =
  'https://maps.google.com/maps?q=Yari+Chowk,+Birendranagar,+Surkhet,+Nepal&z=16&output=embed'

export type GalleryCategory = 'computer' | 'typing' | 'language' | 'tuition'

export const GALLERY_CATEGORIES: Record<GalleryCategory, string> = {
  computer: 'Computer classes',
  typing: 'Typing',
  language: 'Languages',
  tuition: 'Tuition',
}

export interface GalleryItem {
  /** File name in public/images (full size) and public/images/thumbs (small). */
  file: string
  width: number
  height: number
  alt: string
  category: GalleryCategory
  /** TEMPORARY: a free stock photo. Replace with a real photo of Apex before launch. */
  sample?: boolean
}

// To add a real photo: put it in public/images/ and a copy about 640px wide in
// public/images/thumbs/ with the same name, then add a line here. Remove the samples.
export const GALLERY: GalleryItem[] = [
  {
    file: 'sample-lab.jpg',
    width: 1600,
    height: 1067,
    alt: 'Students working at computers in a computer lab',
    category: 'computer',
    sample: true,
  },
  {
    file: 'sample-typing.jpg',
    width: 900,
    height: 1599,
    alt: 'Hands typing on a keyboard',
    category: 'typing',
    sample: true,
  },
  {
    file: 'sample-teacher.jpg',
    width: 1400,
    height: 933,
    alt: 'A teacher helping a student at a laptop',
    category: 'computer',
    sample: true,
  },
  {
    file: 'sample-language.jpg',
    width: 1400,
    height: 1050,
    alt: 'A teacher with two students at a computer',
    category: 'language',
    sample: true,
  },
  {
    file: 'sample-tuition.jpg',
    width: 1400,
    height: 787,
    alt: 'A tutor helping a student with maths at a desk',
    category: 'tuition',
    sample: true,
  },
  {
    file: 'sample-learners.jpg',
    width: 1400,
    height: 936,
    alt: 'Adult learners working together at laptops',
    category: 'computer',
    sample: true,
  },
  {
    file: 'sample-keys.jpg',
    width: 900,
    height: 1348,
    alt: 'Fingers on a white keyboard',
    category: 'typing',
    sample: true,
  },
  {
    file: 'sample-tutoring.jpg',
    width: 1400,
    height: 933,
    alt: 'A tutor and a student working through a notebook',
    category: 'tuition',
    sample: true,
  },
  {
    file: 'sample-class.jpg',
    width: 1400,
    height: 934,
    alt: 'Learners at computers in a classroom',
    category: 'computer',
    sample: true,
  },
  {
    file: 'sample-young.jpg',
    width: 1400,
    height: 933,
    alt: 'Two young students looking at a computer screen',
    category: 'computer',
    sample: true,
  },
]

/*
 * Student reviews. EMPTY until Apex supplies real ones: never fill this with guesses. The homepage
 * reviews appear by themselves once it is filled in; while it is empty, development builds show
 * where they will go and the live site shows nothing.
 */
export interface Review {
  name: string
  course: string
  quote: string
  /** A real result, if the student agrees: "Passed the Lok Sewa computer operator exam". */
  result?: string
}

// Real students only, with their permission to show their name and words.
export const REVIEWS: Review[] = []
