import { jobCard } from '../components/job-card.js';
import { sectionHeading } from '../components/section-heading.js';
import { toggleButton } from '../components/toggle-button.js';

const jobs = [
  {
    period: {
      en: 'Dec 2024 – Present',
      th: 'ธ.ค. 2567 – ปัจจุบัน',
    },
    title: 'Mid-Level Flutter Developer',
    company: 'The Prodigy (Thailand) Co., Ltd. · Hybrid, Bangkok',
    client: {
      en: 'Client Project: TTB bank (Outsource) – TTB Spark',
      th: 'โปรเจกต์ลูกค้า: ธนาคาร TTB (Outsource) – TTB Spark',
    },
    points: [
      {
        en: 'Design and develop new mobile banking features for TTB bank using Flutter, BLoC (State Management), Freezed, and Equatable to ensure scalable, maintainable, and high-quality code architecture.',
        th: 'ออกแบบและพัฒนาฟีเจอร์ใหม่ของโมบายแบงก์กิ้งให้ธนาคาร TTB ด้วย Flutter, BLoC (State Management), Freezed และ Equatable เพื่อให้โค้ดขยายต่อได้ ดูแลรักษาง่าย และมีคุณภาพ',
      },
      {
        en: 'Manage and maintain a large-scale codebase using Monorepo (Melos), optimizing modular dependency management and improving overall team development efficiency.',
        th: 'ดูแล codebase ขนาดใหญ่ด้วย Monorepo (Melos) ปรับการจัดการ dependency ระหว่างโมดูลให้ดีขึ้น และเพิ่มประสิทธิภาพการทำงานของทีม',
      },
      {
        en: 'Conduct code reviews and approve pull requests across the development team to uphold rigorous coding standards and best practices.',
        th: 'รีวิวโค้ดและอนุมัติ pull request ของทีมพัฒนา เพื่อรักษามาตรฐานการเขียนโค้ดและ best practices',
      },
    ],
  },
  {
    period: {
      en: 'Jun 2023 – Dec 2024',
      th: 'มิ.ย. 2566 – ธ.ค. 2567',
    },
    title: 'Senior Flutter Developer',
    company: 'Entronica Co., Ltd. · Hybrid, Bangkok',
    client: {
      en: 'Client Project: Advanced Info Service Public Company Limited (AIS) (Outsource)',
      th: 'โปรเจกต์ลูกค้า: บริษัท แอดวานซ์ อินโฟร์ เซอร์วิส จำกัด (มหาชน) (AIS) (Outsource)',
    },
    points: [
      {
        en: 'Developed core mobile features for the high-traffic “myAIS v2” application using Flutter and Dart.',
        th: 'พัฒนาฟีเจอร์หลักของแอป “myAIS v2” ซึ่งมีผู้ใช้งานจำนวนมาก ด้วย Flutter และ Dart',
      },
      {
        en: 'Architected and maintained feature modules using a Modular Structure to decouple domain logic, ensure high code reusability, and streamline multi-developer workflows.',
        th: 'ออกแบบและดูแลฟีเจอร์โมดูลด้วย Modular Structure เพื่อแยก domain logic ให้นำโค้ดกลับมาใช้ซ้ำได้ และให้นักพัฒนาหลายคนทำงานร่วมกันได้คล่องตัว',
      },
      {
        en: 'Implemented robust state management using the BLoC pattern to separate business logic from UI, resulting in predictable state flow and clean code separation.',
        th: 'จัดการ state ด้วย BLoC pattern แยก business logic ออกจาก UI ทำให้การไหลของ state คาดเดาได้และโค้ดเป็นระเบียบ',
      },
      {
        en: 'Integrated RESTful APIs and optimized app performance to ensure seamless real-time data synchronization, low memory overhead, and smooth user transitions.',
        th: 'เชื่อมต่อ RESTful APIs และปรับประสิทธิภาพแอป ให้ข้อมูลอัปเดตแบบเรียลไทม์ ใช้หน่วยความจำน้อย และเปลี่ยนหน้าได้ลื่นไหล',
      },
      {
        en: 'Participated in Agile development, code reviews, and bug resolution to maintain enterprise-grade coding standards and low application crash rates.',
        th: 'ร่วมพัฒนาแบบ Agile รีวิวโค้ด และแก้บั๊ก เพื่อรักษามาตรฐานระดับองค์กรและให้แอปมีอัตรา crash ต่ำ',
      },
    ],
  },
  {
    period: {
      en: 'Mar 2022 – Jun 2023',
      th: 'มี.ค. 2565 – มิ.ย. 2566',
    },
    title: 'Senior Flutter Developer',
    company: 'GO Venture Development Co., Ltd. · Remote, Bangkok',
    points: [
      {
        en: 'Led end-to-end mobile development for domestic enterprise clients, including PTT, as well as international clients in Laos.',
        th: 'เป็นผู้นำการพัฒนาแอปมือถือตั้งแต่ต้นจนจบให้ลูกค้าองค์กรในประเทศ รวมถึง PTT และลูกค้าใน สปป.ลาว',
      },
      {
        en: 'Developed cross-platform mobile applications using Flutter and BLoC (State Management) pattern to ensure smooth performance, clean architecture, and reactive UI flow.',
        th: 'พัฒนาแอปมือถือ cross-platform ด้วย Flutter และ BLoC (State Management) ให้ทำงานลื่นไหล สถาปัตยกรรมชัดเจน และ UI ตอบสนองตาม state',
      },
      {
        en: 'Engineered and supported custom web platforms using Drupal, delivering ongoing feature enhancements, module customizations, system optimization, and technical maintenance.',
        th: 'พัฒนาและดูแลเว็บแพลตฟอร์มด้วย Drupal ทั้งเพิ่มฟีเจอร์ ปรับแต่งโมดูล ปรับประสิทธิภาพ และบำรุงรักษาระบบ',
      },
      {
        en: 'Mentored junior developers through code reviews, pair programming, and technical guidance, successfully fostering a collaborative, knowledge-sharing team culture.',
        th: 'เป็นพี่เลี้ยงให้นักพัฒนาจูเนียร์ผ่านการรีวิวโค้ด pair programming และให้คำแนะนำด้านเทคนิค สร้างวัฒนธรรมการแบ่งปันความรู้ในทีม',
      },
    ],
  },
  {
    period: {
      en: 'Mar 2020 – Feb 2022',
      th: 'มี.ค. 2563 – ก.พ. 2565',
    },
    title: 'Programmer',
    company: 'CityVariety Co., Ltd. · Hatyai, Songkhla',
    points: [
      {
        en: 'Developed and deployed mobile and web applications for local government organizations (LGOs) nationwide, public institutions, and private enterprises across Thailand.',
        th: 'พัฒนาและเผยแพร่แอปมือถือและเว็บแอปให้องค์กรปกครองส่วนท้องถิ่นทั่วประเทศ หน่วยงานรัฐ และบริษัทเอกชน',
      },
      {
        en: 'Engineered cross-platform mobile applications using Flutter and Dart, managing state with the BLoC pattern to deliver reactive UI, clean code architecture, and high stability.',
        th: 'พัฒนาแอปมือถือ cross-platform ด้วย Flutter และ Dart จัดการ state ด้วย BLoC pattern ให้ UI ตอบสนองดี โค้ดเป็นระเบียบ และเสถียร',
      },
      {
        en: 'Managed end-to-end mobile app deployment, handling release management, signing, and submission processes for both Apple App Store and Google Play Store.',
        th: 'ดูแลการ deploy แอปครบทุกขั้นตอน ทั้ง release management, signing และส่งขึ้น Apple App Store และ Google Play Store',
      },
      {
        en: 'Built and maintained full-stack web applications using PHP, CodeIgniter framework, HTML5, CSS3, and JavaScript, ensuring responsive UI and backend stability.',
        th: 'พัฒนาและดูแลเว็บแอปแบบ full-stack ด้วย PHP, CodeIgniter, HTML5, CSS3 และ JavaScript ให้ UI รองรับทุกหน้าจอและ backend เสถียร',
      },
      {
        en: 'Designed and integrated RESTful APIs and MySQL databases to enable seamless data synchronization between web portals and mobile applications.',
        th: 'ออกแบบและเชื่อมต่อ RESTful APIs กับฐานข้อมูล MySQL เพื่อซิงก์ข้อมูลระหว่างเว็บและแอปมือถือ',
      },
      {
        en: 'Analyzed, resolved, refactored, and optimized legacy codebases to improve application loading speeds, system security, and database query performance.',
        th: 'วิเคราะห์ แก้ไข refactor และปรับปรุง codebase เดิม ให้โหลดเร็วขึ้น ปลอดภัยขึ้น และ query ฐานข้อมูลได้ดีขึ้น',
      },
    ],
  },
  {
    period: {
      en: 'July 1, 2019 – October 25, 2019',
      th: '1 ก.ค. 2562 – 25 ต.ค. 2562',
    },
    title: 'Programmer (Cooperative Education)',
    role: 'Website Developer',
    company: 'Score Solution Co., Ltd. · Wangthonglang, Bangkok',
  },
  {
    period: {
      en: 'May 7, 2019 – June 26, 2019',
      th: '7 พ.ค. 2562 – 26 มิ.ย. 2562',
    },
    title: 'Programmer (Apprentice)',
    role: 'Flutter Developer (Mobile Application)',
    company:
      'Score Solution Co., Ltd. · Wangthonglang, Bangkok<br>Tech Logistic Enterprise Co., Ltd. · Wangthonglang, Bangkok',
  },
];

export const experience = () => `
  <section id="experience" class="section bg-white">
    <div class="wrap">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>${sectionHeading('ประสบการณ์การทำงาน', 'Work Experience')}</div>
        <div class="ml-auto flex gap-2" role="group" aria-label="Language / ภาษา">
          ${toggleButton('data-set-lang', 'en', 'EN', true)}
          ${toggleButton('data-set-lang', 'th', 'ไทย')}
        </div>
      </div>
      <ol class="mt-8 space-y-6 border-l-2 border-slate-200">${jobs.map(jobCard).join('')}</ol>
    </div>
  </section>`;
