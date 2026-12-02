// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightTypeDoc, { typeDocSidebarGroup } from 'starlight-typedoc'

// GitHub Pages org site (repo Tlapalli/tlapalli.github.io) on the custom domain tlapalli.studio. The domain is set in the
// repo's Pages settings: deploys from a workflow ignore public/CNAME.
// Pages build links with `href()`, so a `base` path would also work if the site ever moves under one.
export default defineConfig({
  site: 'https://tlapalli.studio',
  integrations: [
    starlight({
      title: 'Ollin docs',
      description: 'Documentation of Ollin, the TypeScript 2D/2.5D game engine by Tlapalli.',
      logo: { src: './src/assets/brand/ollin.png' },
      favicon: '/favicon.png',
      customCss: ['@fontsource-variable/unbounded', '@fontsource-variable/inter', './src/styles/docs.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Tlapalli/ollin' }],
      editLink: { baseUrl: 'https://github.com/Tlapalli/tlapalli.github.io/edit/main/' },
      // The API reference is generated at build time from the published package's typings and their doc comments,
      // so it always matches the version the site depends on.
      plugins: [
        starlightTypeDoc({
          entryPoints: ['src/api/ollin.ts', 'src/api/rapier.ts', 'src/api/vite.ts'],
          tsconfig: './tsconfig.api.json',
          output: 'docs/api',
          sidebar: { label: 'API reference', collapsed: true },
          typeDoc: { name: 'API reference', readme: './src/api/README.md', disableSources: true },
        }),
      ],
      sidebar: [
        { label: 'Getting started', slug: 'docs/getting-started' },
        { label: 'Guide', slug: 'docs/guide' },
        typeDocSidebarGroup,
      ],
    }),
  ],
})
