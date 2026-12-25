import { bilingual } from '../components/bilingual.js';
import { languageSwitch } from '../components/language-switch.js';
import { sectionHeading } from '../components/section-heading.js';
import { statCard } from '../components/stat-card.js';

const summary = {
  en: 'Results-driven Mid-Level Flutter Developer with 6+ years of software development experience, specializing in high-performance cross-platform mobile apps using Flutter, Dart, and the BLoC pattern. Proven track record in delivering enterprise-grade applications for leading banking (TTB bank) and telecommunications (myAIS v2) clients. Skilled in Monorepo (Melos), Modular Architecture, and end-to-end App Store &amp; Google Play publishing. Experienced in leading code reviews, mentoring developers, and actively refining technical English communication at AEP English School.',
  th: 'Mid-Level Flutter Developer ที่มุ่งเน้นผลลัพธ์ มีประสบการณ์พัฒนาซอฟต์แวร์มากกว่า 6 ปี เชี่ยวชาญการพัฒนาแอปมือถือ cross-platform ประสิทธิภาพสูงด้วย Flutter, Dart และ BLoC pattern มีผลงานส่งมอบแอปพลิเคชันระดับองค์กรให้ลูกค้าชั้นนำด้านธนาคาร (ธนาคาร TTB) และโทรคมนาคม (myAIS v2) ถนัด Monorepo (Melos), Modular Architecture และการเผยแพร่แอปขึ้น App Store และ Google Play ครบทุกขั้นตอน มีประสบการณ์นำการรีวิวโค้ดและเป็นพี่เลี้ยงให้นักพัฒนา ปัจจุบันกำลังฝึกภาษาอังกฤษสำหรับงานเทคนิคที่ AEP English School',
};

const highlights = [
  { value: '6+', label: { en: 'Years of software development', th: 'ปีในสายพัฒนาซอฟต์แวร์' } },
  {
    value: 'Flutter',
    label: { en: 'Cross-platform apps with Dart and BLoC', th: 'แอป cross-platform ด้วย Dart และ BLoC' },
  },
  {
    value: 'Enterprise',
    label: { en: 'Banking (TTB) and telecom (myAIS v2)', th: 'ธนาคาร (TTB) และโทรคมนาคม (myAIS v2)' },
  },
  {
    value: '2 Stores',
    label: { en: 'App Store and Google Play publishing', th: 'เผยแพร่ขึ้น App Store และ Google Play' },
  },
];

export const about = () => `
  <section id="about" class="section wrap">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>${sectionHeading('บทสรุปประวัติการทำงาน', 'Professional Summary')}</div>
      ${languageSwitch()}
    </div>
    <div class="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-7">
        ${bilingual('p', 'text-base leading-relaxed text-slate-600 sm:text-lg 2xl:text-xl 2xl:leading-loose', summary)}
      </div>
      <ul class="grid gap-4 sm:grid-cols-2 lg:col-span-5">${highlights.map(statCard).join('')}</ul>
    </div>
  </section>`;
