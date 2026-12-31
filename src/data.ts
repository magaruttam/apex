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

/** The enquiry form's course choices, grouped as the course window groups them. */
export const ENQUIRY_GROUPS: { label: string; options: string[] }[] = [
  { label: 'Computer courses', options: COURSES.map((c) => c.name) },
  { label: 'Languages', options: ['Japanese language', 'Korean language'] },
  {
    label: 'School tuition',
    options: ['Class 10 tuition', 'Class 11 tuition', 'Class 12 tuition'],
  },
]
export const ENQUIRY_UNSURE = 'Not sure yet, please advise me'

export interface Photo {
  src: string
  alt: string
  /** CSS object-position: the part of the photo to keep when its frame crops it. */
  position?: string
  /** A stock photo standing in for a real one. Must be replaced before launch. */
  sample?: boolean
}

// Real photos of Apex, supplied by the institute. Web copies are 1600px on the long side with
// camera data removed; alt texts say only what is in the picture. `position` picks the part of
// the photo to keep when a frame crops it (CSS object-position).
export const PHOTOS = {
  classDoorway: {
    src: '/images/apex-class-doorway.jpg',
    alt: 'A class of students at their desks, seen through the classroom door',
    position: '50% 70%',
  },
  classBoard: {
    src: '/images/apex-class-board.jpg',
    alt: 'A teacher writing on the board while a full class of students takes notes',
    position: '50% 75%',
  },
  office: {
    src: '/images/apex-office.jpg',
    alt: 'The front office, with Japanese and Korean language banners on the wall and students waiting to speak to staff',
    position: '50% 55%',
  },
  test: {
    src: '/images/apex-test.jpg',
    alt: 'Students writing at their desks in a large classroom while a teacher looks on',
    position: '50% 60%',
  },
  fullClass: {
    src: '/images/apex-full-class.jpg',
    alt: 'A packed classroom of students with notebooks and calculators, seen from the back',
    position: '50% 55%',
  },
  grammarLesson: {
    src: '/images/apex-grammar-lesson.jpg',
    alt: 'A teacher going over an English grammar exercise on the board with two students',
    position: '50% 45%',
  },
} satisfies Record<string, Photo>

// A map search for the area, not an exact pin: replace once the map listing is confirmed.
export const MAP_EMBED =
  'https://maps.google.com/maps?q=Yari+Chowk,+Birendranagar,+Surkhet,+Nepal&z=16&output=embed'

export type GalleryCategory = 'classes' | 'office'

export const GALLERY_CATEGORIES: Record<GalleryCategory, string> = {
  classes: 'Classes',
  office: 'Office',
}

export interface GalleryItem {
  /** File name in public/images (full size) and public/images/thumbs (small). */
  file: string
  width: number
  height: number
  alt: string
  category: GalleryCategory
  /** A stock photo standing in for a real one. Must be replaced before launch. */
  sample?: boolean
}

// To add a photo: put it in public/images/ and a copy about 640px on the long side in
// public/images/thumbs/ with the same name (camera data removed), then add a line here.
// Ordered so the two photos of the same room never sit side by side.
export const GALLERY: GalleryItem[] = [
  {
    file: 'apex-class-doorway.jpg',
    width: 1200,
    height: 1600,
    alt: PHOTOS.classDoorway.alt,
    category: 'classes',
  },
  {
    file: 'apex-full-class.jpg',
    width: 1600,
    height: 1200,
    alt: PHOTOS.fullClass.alt,
    category: 'classes',
  },
  {
    file: 'apex-grammar-lesson.jpg',
    width: 1202,
    height: 1600,
    alt: PHOTOS.grammarLesson.alt,
    category: 'classes',
  },
  { file: 'apex-test.jpg', width: 1600, height: 1200, alt: PHOTOS.test.alt, category: 'classes' },
  {
    file: 'apex-class-board.jpg',
    width: 1200,
    height: 1600,
    alt: PHOTOS.classBoard.alt,
    category: 'classes',
  },
  {
    file: 'apex-office.jpg',
    width: 1600,
    height: 1200,
    alt: PHOTOS.office.alt,
    category: 'office',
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
