import { waselRoute } from "@/content/projects/wasel-route"
import ui from "@/content/ui"
import type { Locale } from "@/lib/i18n"

/** The taxi line itself, drawn from the project's route data. */
export function RouteMap({ locale, labels = true }: { locale: Locale; labels?: boolean }) {
  const { w, h, route, streets, start, end } = waselRoute
  return (
    <svg className="route-map" viewBox={`0 0 ${w} ${h}`} width={360} height={Math.round((360 * h) / w)} role="img" aria-label={ui.case.routeAlt[locale]}>
      <g className="route-area">{streets.map((d, i) => <path key={i} d={d} />)}</g>
      <g className="route-streets">{streets.map((d, i) => <path key={i} d={d} />)}</g>
      <path className="route-line" d={route} />
      <circle className="route-stop" cx={start[0]} cy={start[1]} r="13" />
      <circle className="route-stop" cx={end[0]} cy={end[1]} r="13" />
      {labels && (
        <g className="route-labels" aria-hidden="true">
          <text x={start[0]} y={start[1] + 52} textAnchor="middle">{ui.case.routeStart[locale]}</text>
          <text x={end[0]} y={end[1] + 52} textAnchor="middle">{ui.case.routeEnd[locale]}</text>
        </g>
      )}
    </svg>
  )
}
