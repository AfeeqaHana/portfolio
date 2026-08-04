import Reveal from './Reveal'
import { toolRows } from '../data/tools'

function ToolCard({ tool }) {
  return (
    <div className="tool-card">
      <div className="tool-icon">{tool.icon}</div>
      <div className="tool-info">
        <div className="tool-name">{tool.name}</div>
        <div className="tool-sub">{tool.sub}</div>
      </div>
      <span className={`tool-badge ${tool.badgeClass}`}>{tool.badge}</span>
    </div>
  )
}

export default function Tools() {
  return (
    <div className="tools-subsection" id="toolsSubsection">
      <Reveal className="tools-header">
        <div className="section-eyebrow">SOFTWARE &amp; TOOLS</div>
        <div className="tools-heading">My daily toolkit</div>
      </Reveal>

      {toolRows.map((row) => (
        <div className="tools-row-wrap" key={row.id}>
          <div className={'tools-row' + (row.reverse ? ' tools-row-reverse' : '')} id={row.id}>
            {[...row.items, ...row.items].map((tool, i) => (
              <ToolCard key={i} tool={tool} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
