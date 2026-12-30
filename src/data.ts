export const PHONE = '9858055882'
export const TEL = 'tel:+9779858055882'
export const WHATSAPP = 'https://wa.me/9779858055882'
export const ADDRESS = 'Yari Chowk, Birendranagar, Surkhet'
// A search for the area, not an exact pin: replace once the map listing is confirmed.
export const MAP =
  'https://www.google.com/maps/search/?api=1&query=Yari+Chowk+Birendranagar+Surkhet+Nepal'

export type CourseId = 'office' | 'typing' | 'lok-sewa' | 'tally' | 'design'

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
  {
    id: 'design',
    name: 'Graphic Design',
    short: 'Graphic Design',
    summary: 'Make posters, banners, logos and social media posts.',
    description: 'Create posters, banners, logos and social media designs.',
    who: 'Creative students, shop owners, and people who want design or printing press work.',
    topics: [
      'Colour, layout and fonts',
      'Adobe Photoshop and photo editing',
      'Vector drawing for logos',
      'Canva',
      'Print and social media sizes',
      'Portfolio project',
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
