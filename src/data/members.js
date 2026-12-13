import profile from './profile.js'

// Your fellow OJT trainees at the same company. Add one object per person.
// Put each photo in /public/images and point `photo` at it (e.g. '/images/juan.jpg').
// Anything you leave out falls back to the shared values below (same company/supervisor/duration).
const shared = {
  role: 'OJT Trainee',
  company: profile.company,
  supervisor: profile.supervisor,
  duration: profile.duration,
  totalHours: profile.targetHours,
}


const members = [
  {
    name: 'Ralph Adrian B. Marabillo',
    photo: '/images/member-marabillo.jpg',
    school: 'School / University',
    course: 'Course',
  },
  {
    name: 'John Mark E. Farenas',
    photo: '/images/member-farenas.jpg',
    school: 'School / University',
    course: 'Course',
  },
  {
    name: 'Jethruel M. Aguilar',
    photo: '/images/member-aguilar.jpg',
    school: 'School / University',
    course: 'Course',
  },
  {
    name: 'Ronnie F. Formento',
    photo: '/images/member-ronnie.jpg',
    school: 'School / University',
    course: 'Course',
  },
]

export default members.map((m) => ({ ...shared, ...m }))
