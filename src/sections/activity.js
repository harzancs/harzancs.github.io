import { projectCard } from '../components/project-card.js';
import { sectionHeading } from '../components/section-heading.js';

const activities = [
  {
    title: 'กรรมการนิสิตคณะวิทยาศาสตร์',
    images: ['images/other/logo-samo.jpeg'],
    description:
      'สโมสรนิสิตคณะวิทยาศาสตร์ มหาวิทยาลัยทักษิณ วิทยาเขตพัทลุง<br>ดำรงตำแหน่ง "กราฟฟิกดีไซน์" ดูแลเพจสโมสรฯ และตัดต่อรูปภาพทำกราฟฟิกที่เกี่ยวข้องกับการประชาสัมพันธ์ของสโมสร',
    meta: 'ปีการศึกษา 2560',
  },
  {
    title: 'กรรมการนิสิตคณะวิทยาศาสตร์',
    images: ['images/other/samo.jpeg'],
    description:
      'สโมสรนิสิตคณะวิทยาศาสตร์ มหาวิทยาลัยทักษิณ วิทยาเขตพัทลุง<br>ดำรงตำแหน่ง "ประธาน" จัดการดูแลโครงการทั้งของสโมสรและโครงการของนิสิตแต่ละสาขา',
    meta: 'ปีการศึกษา 2561',
  },
  {
    title: 'Junior Developer Community Meet Up #1',
    images: ['images/other/jdc.jpeg'],
    description:
      'เป็นแหล่งรวมความรู้ของผู้ที่ต้องการอัพเกรดทักษะด้านการพัฒนาโปรแกรมมือใหม่ตั้งแต่พื้นฐาน โดยเป็นสังคมแห่งการแชร์ แลกเปลี่ยน และอัพเดตทักษะใหม่ ๆ ไปพร้อมกัน<br>ณ เขตราชเทวี กรุงเทพมหานคร',
    meta: '19 ตุลาคม 2562 · จัดโดย BorntoDev Co., Ltd.',
  },
  {
    title: 'TSU Bootcamp 2018',
    images: ['images/other/startup.jpeg'],
    description: 'การจัดการแข่งขัน StartUp Thailand ภายในมหาวิทยาลัย<br>ณ โรงแรมหาดแก้วรีสอร์ท สงขลา',
    meta: '4 มีนาคม 2018 · จัดโดย สำนักบ่มเพาะวิชาการเพื่อวิสาหกิจในชุมชน มหาวิทยาลัยทักษิณ',
  },
  {
    title: 'เส้นทางสู่ฝันนักโปรแกรม ครั้งที่ 3',
    images: ['images/other/pro.jpeg'],
    description:
      'นิสิตสาขาวิทยาการคอมพิวเตอร์ ร่วมเป็นพี่เลี้ยงและจัดอบรมการพัฒนาโปรแกรมด้วยภาษาซี (C) ให้กับนักเรียนชั้นมัธยมศึกษาปีที่ 5 โรงเรียนเชียรใหญ่ นครศรีธรรมราช<br>ณ โรงเรียนเชียรใหญ่ นครศรีธรรมราช',
    meta: '6 – 8 มกราคม 2560',
  },
];

export const activity = () => `
  <section id="activity" class="section bg-white">
    <div class="wrap">
    ${sectionHeading('กิจกรรม / อบรม', 'Activity / Training')}
    <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${activities.map(projectCard).join('')}</div>
    </div>
  </section>`;
