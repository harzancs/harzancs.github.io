import { infoCard } from '../components/info-card.js';
import { sectionHeading } from '../components/section-heading.js';
import { skillGroup } from '../components/skill-group.js';

const groups = [
  {
    title: 'Core &amp; Mobile Development',
    skills: [
      {
        name: 'Flutter',
        icon: 'flutter',
      },
      {
        name: 'Dart',
        icon: 'dart',
      },
      {
        name: 'React.js',
        icon: 'react',
      },
      {
        name: 'TypeScript',
        icon: 'typescript',
      },
      {
        name: 'PHP',
        icon: 'php',
      },
      {
        name: 'JavaScript',
        icon: 'javascript',
      },
      {
        name: 'CodeIgniter',
        icon: 'codeigniter',
      },
      {
        name: 'HTML5',
        icon: 'html5',
      },
      {
        name: 'CSS3',
        icon: 'css',
      },
    ],
  },
  {
    title: 'State Management',
    skills: [
      {
        name: 'BLoC',
        icon: 'blocks',
      },
      {
        name: 'Cubit',
        icon: 'box',
      },
    ],
  },
  {
    title: 'Architecture &amp; Design',
    skills: [
      {
        name: 'Clean Architecture',
        icon: 'layers',
      },
      {
        name: 'Modular Structure',
        icon: 'component',
      },
      {
        name: 'Monorepo (Melos)',
        icon: 'folder-git-2',
      },
      {
        name: 'OOP',
        icon: 'boxes',
      },
    ],
  },
  {
    title: 'Libraries &amp; Packages',
    skills: [
      {
        name: 'Freezed',
        icon: 'snowflake',
      },
      {
        name: 'Equatable',
        icon: 'equal',
      },
      {
        name: 'Dio',
        icon: 'arrow-left-right',
      },
      {
        name: 'GoRouter',
        icon: 'route',
      },
    ],
  },
  {
    title: 'Backend, Web &amp; Databases',
    skills: [
      {
        name: 'Drupal (Custom Modules &amp; Support)',
        icon: 'drupal',
      },
      {
        name: 'RESTful APIs',
        icon: 'webhook',
      },
      {
        name: 'Swagger/OpenAPI',
        icon: 'swagger',
      },
      {
        name: 'JSON Integration',
        icon: 'json',
      },
      {
        name: 'MySQL',
        icon: 'mysql',
      },
      {
        name: 'Elasticsearch',
        icon: 'elasticsearch',
      },
    ],
  },
  {
    title: 'DevOps, Tools &amp; Publishing',
    skills: [
      {
        name: 'Git',
        icon: 'git',
      },
      {
        name: 'GitLab',
        icon: 'gitlab',
      },
      {
        name: 'GitHub',
        icon: 'github',
      },
      {
        name: 'Jira',
        icon: 'jira',
      },
      {
        name: 'Confluence',
        icon: 'confluence',
      },
      {
        name: 'Postman',
        icon: 'postman',
      },
      {
        name: 'App Store Connect',
        icon: 'appstore',
      },
      {
        name: 'Google Play Console',
        icon: 'googleplay',
      },
      {
        name: 'App Signing',
        icon: 'file-key',
      },
      {
        name: 'Release Management',
        icon: 'rocket',
      },
    ],
  },
];

const competencies = [
  {
    title: 'Technical Leadership &amp; Mentorship',
    text: 'Experienced in guiding junior developers, conducting code reviews, and establishing team coding standards.',
  },
  {
    title: 'Agile &amp; Team Collaboration',
    text: 'Proficient in working within Agile/Scrum frameworks, collaborating seamlessly with cross-functional teams (PMs, QA, Backend Engineers).',
  },
  {
    title: 'Problem-Solving &amp; Analytical Thinking',
    text: 'Strong capability in technical troubleshooting, production bug resolution, and performance optimization.',
  },
  {
    title: 'Adaptability &amp; Continuous Learning',
    text: 'Quick to adopt new technologies, software architectures, and enterprise workflows.',
  },
];

export const skills = () => `
  <section id="skills" class="section wrap pt-0 sm:pt-0">
    ${sectionHeading('ทักษะความสามารถ', 'Skills')}
    <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">${groups.map(skillGroup).join('')}</div>
    <h3 class="mt-12 text-xl font-bold text-slate-900">Professional Competencies</h3>
    <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${competencies.map(infoCard).join('')}</div>
    <h3 class="mt-12 text-xl font-bold text-slate-900">Languages <span class="job-company">ทักษะด้านภาษา</span></h3>
    <div class="mt-6 grid gap-6 md:grid-cols-3"> <article class="card"> <h4 class="name">Thai</h4> <p class="desc mt-2">Native</p> </article> <article class="card md:col-span-2"> <h4 class="name">English · Elementary-Intermediate (A1–A2 Level)</h4> <ul class="desc mt-2 list-disc pl-5"> <li> Actively improving workplace and technical English at <a class="underline hover:text-sky-700" href="https://aepenglishschool.com" target="_blank" rel="noopener noreferrer" >AEP English School</a> </li> <li> Capable of reading technical documentation, writing clean code comments, and handling written async communication (Jira / GitHub PRs) </li> </ul> </article> </div>
  </section>`;
