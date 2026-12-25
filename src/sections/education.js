import { educationCard } from '../components/education-card.js';
import { sectionHeading } from '../components/section-heading.js';

const schools = [
  {
    year: 'Graduated 2019',
    gpax: '3.09',
    title: 'Bachelor of Science (Computer Science)',
    school: 'Thaksin University, Phatthalung Campus · Paphayom, Phatthalung',
    schoolThai: 'มหาวิทยาลัยทักษิณ วิทยาเขตพัทลุง, ป่าพะยอม พัทลุง',
  },
  {
    year: 'Graduated 2015',
    gpax: '2.87',
    title: 'High School Diploma (Science-Mathematics Program)',
    school: 'Sasanupatham Pakphayun Foundation School · Pakpayoon, Phatthalung',
    schoolThai: 'โรงเรียนศาสนูปถัมภ์ปากพะยูนมูลนิธิ, ปากพะยูน พัทลุง',
  },
];

export const education = () => `
  <section id="education" class="section wrap">
    ${sectionHeading('การศึกษา', 'Education')}
    <div class="mt-8 grid gap-6 md:grid-cols-2">${schools.map(educationCard).join('')}</div>
  </section>`;
