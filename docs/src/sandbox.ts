import { buildProject as buildVanillaProject } from '@coreui/astro-docs/sandbox/vanilla'

const SCROLL_AREA = 'https://cdn.jsdelivr.net/npm/@coreui/scroll-area@0.1.1/dist'

export const buildProject: typeof buildVanillaProject = (data, target) => {
  const project = buildVanillaProject(data, target)

  if (!data.code.includes('data-coreui-scroll-area')) {
    return project
  }

  const indexHtml = project.files['index.html']
    .replace('<title>', () => `<link href="${SCROLL_AREA}/styles.css" rel="stylesheet" />\n    <title>`)
    .replace('</body>', () => `  <script src="${SCROLL_AREA}/coreui-scroll-area.min.js"></script>\n  </body>`)

  return { ...project, files: { ...project.files, 'index.html': indexHtml } }
}
