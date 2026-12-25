import { projectCard } from '../components/project-card.js';
import { sectionHeading } from '../components/section-heading.js';

const competitions = [
  {
    title: 'MOS Olympic Thailand Competition 2018',
    images: ['images/other/mos.jpeg', 'images/activity/mos/2.jpeg', 'images/activity/mos/3.jpeg'],
    description: 'เข้าร่วมการแข่งขัน Microsoft Word 2016<br>ณ สถาบันการจัดการปัญญาภิวัฒน์ (PIM), ปากเกร็ด นนทบุรี',
    meta: 'March 10-12, 2018',
  },
  {
    title: 'The Twenty-First National Software Contest : NSC2019',
    images: ['images/activity/nsc/1.jpeg', 'images/activity/nsc/2.jpeg'],
    description:
      'ผ่านเข้ารอบที่สอง ระดับภาคใต้<br>โปรแกรมเพื่อการประยุกต์ใช้งานสำหรับสื่อสารระหว่างสรรพสิ่ง (Internet of Things)<br>ในหัวข้อโครงการ "ฟาร์มคนเมือง"<br>ณ มหาวิทยาลัยสงขลานครินทร์ วิทยาเขตหาดใหญ่',
    meta: 'March 15, 2019',
  },
];

export const competition = () => `
  <section id="competition" class="section wrap">
    ${sectionHeading('การแข่งขันวิชาการ', 'Academic Competition')}
    <div class="mt-8 grid gap-6 md:grid-cols-2">${competitions.map(projectCard).join('')}</div>
  </section>`;
