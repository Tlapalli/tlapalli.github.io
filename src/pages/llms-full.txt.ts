import { docPages, text } from '../llms'

// Every docs page as Markdown in reading order, for AI assistants that read a whole site in one request.
export async function GET() {
  const pages = await docPages()
  return text(pages.map((p) => `# ${p.data.title}\n\n${p.body?.trim() ?? ''}\n`).join('\n---\n\n'))
}
