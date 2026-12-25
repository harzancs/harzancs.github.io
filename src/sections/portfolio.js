import { projectCard } from '../components/project-card.js';
import { sectionHeading } from '../components/section-heading.js';
import { toggleButton } from '../components/toggle-button.js';

const projects = [
  {
    title: 'แอปพลิเคชันภายในของ TTB "TTB Spark"',
    category: 'mobile',
    placeholder: {
      label: 'TTB Spark',
      image: 'images/icon/skills/flutter.svg',
      size: 56,
      className: 'size-14 rounded-2xl bg-white p-3',
    },
    description:
      'พัฒนาแอปพลิเคชันภายในองค์กรเพื่ออำนวยความสะดวกให้พนักงานสาขา ด้วย Flutter, BLoC, Freezed และ Equatable บนโครงสร้าง Monorepo (Melos)',
    meta: 'The Prodigy (Thailand) Co., Ltd. · Outsource TTB',
  },
  {
    title: 'แอปพลิเคชัน "myAIS"',
    category: 'mobile',
    placeholder: {
      label: 'myAIS',
      image: 'images/other/myais-logo.jpg',
      alt: 'โลโก้ myAIS',
      size: 112,
      className: 'size-28 rounded-3xl shadow-lg',
      lazy: true,
    },
    description:
      'พัฒนาฟีเจอร์หลักของแอป myAIS v2 ซึ่งมีผู้ใช้งานจำนวนมาก ด้วย Flutter และ BLoC โดยแยกโครงสร้างแบบ Modular และเชื่อมต่อ RESTful APIs',
    meta: 'Entronica Co., Ltd. · Outsource AIS',
  },
  {
    title: 'แอปพลิเคชัน "C89 Executive Club"',
    category: 'mobile',
    images: ['images/other/c89-1.png', 'images/other/c89-2.png'],
    description:
      'แอปพลิเคชันสำหรับใช้งานภายในของ บริษัท เอนเนอร์ยี่ คอมเพล็กซ์ จำกัด (EnCo) เพื่ออำนวยความสะดวกในการรับข่าวสารต่างๆ การดูตารางจองห้องประชุม การดูรายการอาหารที่ให้บริการ',
    meta: 'GO Venture Development co.,Ltd.',
    links: [
      {
        label: 'Android',
        url: 'https://play.google.com/store/apps/details?id=com.encoc89.app',
      },
      {
        label: 'iOS',
        url: 'https://apps.apple.com/th/app/c89/id1597052285',
      },
    ],
  },
  {
    title: 'แอปพลิเคชัน "ONXON"',
    category: 'mobile',
    images: ['images/other/onxon-1.png', 'images/other/onxon-2.png'],
    description: 'แอปพลิเคชัน E-Commerce ซื้อขายของของคนใน สปป.ลาว',
    meta: 'GO Venture Development co.,Ltd.',
    links: [
      {
        label: 'Android',
        url: 'https://play.google.com/store/apps/details?id=com.onxononline&hl=th&gl=US',
      },
      {
        label: 'iOS',
        url: 'https://apps.apple.com/la/app/onxon/id1575880352',
      },
    ],
  },
  {
    title: 'แอปพลิเคชัน "INSEE WAREHOUSE"',
    category: 'mobile',
    images: ['images/other/wh-1.png', 'images/other/wh-2.png'],
    description: 'แอปพลิเคชันจัดการคลังสินค้าแบบ warehouse fulfillment เป็นของลูกค้าใน สปป.ลาว',
    meta: 'GO Venture Development co.,Ltd.',
  },
  {
    title: 'เว็บไซต์ CMS "vichy-th.com"',
    category: 'web',
    images: ['images/other/web-vitchy.png'],
    description: 'เว็บไซต์ www.vichy-th.com พัฒนาด้วย CMS Drupal ซึ่งได้ Upgrade จาก v.7 เป็น v.9 เพื่อให้เว็บไซต์ทันสมัยขึ้น',
    meta: 'GO Venture Development co.,Ltd.',
    links: [
      {
        label: 'View',
        url: 'https://vichy-th.com/',
      },
    ],
  },
  {
    title: 'บล็อกความรู้การพัฒนาโปรแกรมด้วย Flutter บน "medium.com"',
    category: 'web',
    images: ['images/other/md.png'],
    meta: 'Medium',
    links: [
      {
        label: 'View',
        url: 'https://harzancs.medium.com/',
      },
    ],
  },
  {
    title: 'Development Mobile Application for Food Delivery in Paphayom Phathalung',
    category: 'mobile',
    images: ['images/other/hewmai.jpeg'],
    description:
      'การพัฒนาแอปพลิเคชันบนมือถือสำหรับการจัดส่งอาหารในอำเภอป่าพะยอม จังหวัดพัทลุง เล็งเห็นถึงความสำคัญของการเพิ่มโอกาสการสร้างรายได้ของร้านอาหารในบริเวณมหาวิทยาลัยทักษิณ วิทยาเขตพัทลุง พัฒนาโดย Flutter',
    meta: 'โปรเจคจบการศึกษา',
  },
  {
    title: 'แอปพลิเคชัน "วัดอัมพวัน"',
    category: 'mobile',
    images: ['images/other/amp-1.jpeg', 'images/other/amp-2.jpeg'],
    description:
      'ผ่านเข้ารอบที่สอง ระดับภาคใต้<br>โปรแกรมเพื่อการประยุกต์ใช้งานสำหรับสื่อสารระหว่างสรรพสิ่ง (Internet of Things)<br>ในหัวข้อโครงการ "ฟาร์มคนเมือง"',
    meta: 'CityVariety co.,Ltd.',
    links: [
      {
        label: 'Android',
        url: 'http://amphawan.cityvariety.co.th/app/app-release.apk',
      },
      {
        label: 'iOS',
        url: 'https://testflight.apple.com/join/FtJQBG6Y',
      },
    ],
  },
  {
    title: 'แอปพลิเคชัน "iSmartLogin"',
    category: 'mobile',
    images: ['images/other/isl-1.png', 'images/other/isl-3.png'],
    description:
      'ผ่านเข้ารอบที่สอง ระดับภาคใต้<br>โปรแกรมเพื่อการประยุกต์ใช้งานสำหรับสื่อสารระหว่างสรรพสิ่ง (Internet of Things)<br>ในหัวข้อโครงการ "ฟาร์มคนเมือง"',
    meta: 'CityVariety co.,Ltd.',
    links: [
      {
        label: 'Android',
        url: 'https://play.google.com/store/apps/details?id=com.cityvariety.ismart_login',
      },
      {
        label: 'iOS',
        url: 'https://apps.apple.com/th/app/ismartlogin/id1561564431?l=th',
      },
    ],
  },
  {
    title: 'เว็บไซต์ "สมาคมสันนิบาตเทศบาลแห่งประเทศไทย"',
    category: 'web',
    images: ['images/other/web_nmt.png'],
    description:
      'เว็บไซต์นี้พัฒนาด้วย PHP CodeIgniter แบบ MVC มีหน้าบ้านในการแสดงผล และระบบหลังบ้านสำหรับการจัดการข้อมูลในการแสดงผลสู่หน้าบ้าน โดยมีการเชื่อมข้อมูล Database',
    meta: 'CityVariety co.,Ltd.',
    links: [
      {
        label: 'View',
        url: 'https://www.nmt.or.th/frontpage',
      },
    ],
  },
  {
    title: 'เว็บไซต์ "กลุ่มจังหวัดภาคกลางตอนล่าง 2"',
    category: 'web',
    images: ['images/other/oms.png'],
    description:
      'เว็บไซต์นี้พัฒนาด้วย PHP CodeIgniter แบบ MVC มีหน้าบ้านในการแสดงผล และระบบหลังบ้านสำหรับการจัดการข้อมูลในการแสดงผลสู่หน้าบ้าน โดยมีการเชื่อมข้อมูล Database',
    meta: 'CityVariety co.,Ltd.',
    links: [
      {
        label: 'View',
        url: 'http://osmcentral-s2.demo-cv.com/frontpage',
      },
    ],
  },
  {
    title: 'เว็บไซต์ "ระบบบริจาควัดควนท่าแร่ จังหวัดสุราษฎร์ธานี"',
    category: 'web',
    images: ['images/other/ktr.png'],
    description:
      'เว็บไซต์นี้พัฒนาด้วย PHP CodeIgniter แบบ MVC มีหน้าบ้านในการแสดงผล และระบบหลังบ้านสำหรับการจัดการข้อมูลในการแสดงผลสู่หน้าบ้าน โดยมีการเชื่อมข้อมูล Database',
    meta: 'CityVariety co.,Ltd.',
    links: [
      {
        label: 'View',
        url: 'http://watkhuantharae.demo-cv.com/frontpage',
      },
    ],
  },
  {
    title: 'เว็บไซต์ "เทศบาลตำบลพระทองคำ จังหวัดนครราชสีมา"',
    category: 'web',
    images: ['images/other/ptk.png'],
    description:
      'เว็บไซต์นี้พัฒนาด้วย PHP CodeIgniter แบบ MVC มีหน้าบ้านในการแสดงผล และระบบหลังบ้านสำหรับการจัดการข้อมูลในการแสดงผลสู่หน้าบ้าน โดยมีการเชื่อมข้อมูล Database',
    meta: 'CityVariety co.,Ltd.',
    links: [
      {
        label: 'View',
        url: 'https://www.prathongkum.go.th/demo/frontpage',
      },
    ],
  },
  {
    title: 'เว็บไซต์ "สำนักงานเขตพื้นที่การศึกษาประถมศึกษาสุราษฎร์ธานี เขต 2"',
    category: 'web',
    images: ['images/other/surat2.png'],
    description:
      'เว็บไซต์นี้พัฒนาด้วย PHP CodeIgniter แบบ MVC มีหน้าบ้านในการแสดงผล และระบบหลังบ้านสำหรับการจัดการข้อมูลในการแสดงผลสู่หน้าบ้าน โดยมีการเชื่อมข้อมูล Database',
    meta: 'CityVariety co.,Ltd.',
    links: [
      {
        label: 'View',
        url: 'http://www.surat2.thailocallink.com/demo/frontpage',
      },
    ],
  },
];

export const portfolio = () => `
  <section id="portfolio" class="section bg-white">
    <div class="wrap">
      ${sectionHeading('ผลงาน', 'Portfolio')}
      <div class="mt-6 flex flex-wrap gap-2" role="group" aria-label="กรองผลงาน">
        ${toggleButton('data-filter', 'all', 'ทั้งหมด', true)}
        ${toggleButton('data-filter', 'mobile', 'Mobile App')}
        ${toggleButton('data-filter', 'web', 'Website &amp; Blog')}
      </div>
      <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${projects.map(projectCard).join('')}</div>
    </div>
  </section>`;
