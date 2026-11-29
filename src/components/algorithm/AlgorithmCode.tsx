import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'

hljs.registerLanguage('javascript', javascript)

interface AlgorithmCodeProps {
  code: string
  activeLine?: number
}

export default function AlgorithmCode({ code, activeLine }: AlgorithmCodeProps) {
  const highlighted = code
    ? code
        .split('\n')
        .map((line, index) => {
          const highlightedLine = hljs.highlight(line, { language: 'javascript' }).value
          const active = index + 1 === activeLine ? ' algorithm-code__line--active' : ''
          return `<span class="algorithm-code__line${active}">${highlightedLine}</span>`
        })
        .join('')
    : '<span class="algorithm-code__line">Код появится позже</span>'

  return (
    <div className="algorithm-code">
      <div className="algorithm-code__header">
        <span className="algorithm-code__title">Реализация на JavaScript</span>
        <span className="algorithm-code__language">JS</span>
      </div>
      <pre className="algorithm-code__pre"><code
        className="hljs algorithm-code__code"
        dangerouslySetInnerHTML={{ __html: highlighted }}
      /></pre>
    </div>
  )
}
