"use client"

import { useState } from "react"

export interface WorkflowText {
  everyone: string
  showRole: string
  who: string
  outcome: string
  stage: string
  comma: string
}
interface Stage {
  title: string
  body: string
  outcome: string
  roles: string[]
}

/** A tracked line with one open stage at a time. Works as a set of disclosure buttons for the keyboard. */
export function Workflow({ stages, roles, t }: { stages: Stage[]; roles: { key: string; name: string }[]; t: WorkflowText }) {
  const [active, setActive] = useState(0)
  const [role, setRole] = useState("")
  const roleName = (key: string) => roles.find((r) => r.key === key)?.name ?? key

  const pickRole = (key: string) => {
    setRole(key)
    if (key && !stages[active].roles.includes(key)) setActive(stages.findIndex((s) => s.roles.includes(key)))
  }

  return (
    <div className="workflow">
      <div className="chips" role="group" aria-label={t.showRole}>
        {[{ key: "", name: t.everyone }, ...roles].map((r) => (
          <button key={r.key} type="button" className="chip" aria-pressed={role === r.key} onClick={() => pickRole(r.key)}>
            {r.name}
          </button>
        ))}
      </div>
      <ol className="workflow-line" style={{ "--count": stages.length } as React.CSSProperties}>
        {stages.map((stage, i) => {
          const open = i === active
          return (
            <li key={stage.title} data-open={open || undefined} data-dim={(role && !stage.roles.includes(role)) || undefined}>
              <button
                type="button"
                className="workflow-stop"
                aria-expanded={open}
                aria-controls={`stage-${i + 1}`}
                onClick={() => setActive(i)}
              >
                <span className="workflow-ring">{i + 1}</span>
                <span>{stage.title}</span>
              </button>
              <div id={`stage-${i + 1}`} className="workflow-panel" hidden={!open}>
                <p className="workflow-title">{stage.title}</p>
                <p>{stage.body}</p>
                <dl>
                  <div>
                    <dt>{t.who}</dt>
                    <dd>{stage.roles.map(roleName).join(t.comma)}</dd>
                  </div>
                  <div>
                    <dt>{t.outcome}</dt>
                    <dd>{stage.outcome}</dd>
                  </div>
                </dl>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
