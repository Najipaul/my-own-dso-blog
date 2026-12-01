import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {config as dotenvconfig} from 'dotenv';

dotenvconfig();

const blogEnabled = Boolean(process.env.BLOG_ENABLED === 'true');
const gitRepositoryUrl =
  process.env.GIT_REPOSITORY_URL ??
  'https://github.com/Najipaul/my-own-dso-blog';
const config: Config = {
  title: 'Learning Journal',
  tagline:
    'Naji Khalifeh - DevSecOps Enthusiast with a passion for details and efficiency',
  favicon: 'img/favicon.ico',

  url: process.env.DEPLOYMENT_URL ?? 'https://najipaul.github.io',
  baseUrl: process.env.BASE_URL ?? '/my-own-dso-blog/',

  organizationName: process.env.GITHUB_ORG,
  projectName: process.env.GITHUB_PROJECT,

  deploymentBranch: process.env.DEPLOYMENT_BRANCH,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `${gitRepositoryUrl}/tree/main/`,
        },
        blog: blogEnabled
          ? {
              showReadingTime: true,
              feedOptions: {
                type: ['rss', 'atom'],
                xslt: true,
              },
              editUrl: `${gitRepositoryUrl}/tree/main/`,
              onInlineTags: 'warn',
              onInlineAuthors: 'warn',
              onUntruncatedBlogPosts: 'warn',
            }
          : false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'My Learning Journal',
      logo: {
        alt: 'My Learning Journal Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: gitRepositoryUrl,
          label: 'Github',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Tutorial',
              to: '/docs/guides/intro',
            },
            {
              label: 'Project',
              to: '/docs/projects/overview',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: gitRepositoryUrl,
            },
            {
              label: 'Template',
              href: 'https://github.com/Developer-Akademie-DevSecOpsKurs/dev-blog-template',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Naji Paul Khalifeh (Najipaul). Built with Docusaurus and 💚. Extended from the developer-akademie-starter`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['powershell', 'hcl'],
      magicComments: [
        {
          className: 'theme-code-block-highlighted-line',
          line: 'highlight-next-line',
          block: {start: 'highlight-start', end: 'highlight-end'},
        },
        {
          className: 'code-block-error-line',
          line: 'This will error',
        },
      ],
    },
  } satisfies Preset.ThemeConfig,
};

if (blogEnabled) {
  (config.themeConfig!.navbar as any).items.push({
    to: '/blog',
    label: 'Blog',
    position: 'left',
  });
  (config.themeConfig!.footer as any).links
    .find((group: any) => group.title === 'More')
    .items.push({
      to: '/blog',
      label: 'Blog',
    });
}

export default config;
