import type { APIContext } from 'astro'
import { href } from '../href'
import { text } from '../llms'

// llms.txt (https://llmstxt.org): a map of the docs for AI assistants; llms-full.txt has their whole text.
export function GET({ site }: APIContext) {
  const url = (path: string) => new URL(href(path), site).href
  return text(`# Ollin

> Ollin is a TypeScript 2D/2.5D game engine for the web by Tlapalli: a data-oriented ECS (components are typed arrays indexed by entity), WebGL2 and WebGPU renderers, Rapier physics, Tiled maps, input, audio, text and particles. Install with \`npm install @tlapalli/ollin\` or start a game with \`npm create ollin@latest my-game\`.

Every public function and type is in the API reference. Components are read and written as arrays indexed by entity (\`Position.x[e]\`), never as objects, and systems must read them inside each run, not cache them.

## Docs

- [Getting started](${url('/docs/getting-started/')}): from an empty folder to a running game, then through the code.
- [Guide](${url('/docs/guide/')}): how each part of the engine works, with code.
- [API reference](${url('/docs/api/readme/')}): every export, generated from the published types.
- [Full text](${url('/llms-full.txt')}): Getting started, the guide and the API reference as one Markdown file.

## Examples

- [Engine repository](https://github.com/Tlapalli/ollin): source, changelog and examples (examples/xolo, ocelotl, mictlan, tenochtitlan are complete games).
- [Questions](https://github.com/Tlapalli/ollin/discussions): GitHub Discussions.
`)
}
