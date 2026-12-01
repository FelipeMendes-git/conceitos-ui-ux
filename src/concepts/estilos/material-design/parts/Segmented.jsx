import md from './md.module.css'

/*
 * Botões segmentados do Material: opções vizinhas unidas numa peça só. São
 * rádios de verdade, escondidos, com um rosto desenhado; a opção escolhida
 * ganha a cor secundária e uma marca de seleção.
 */
export default function Segmented({ name, legend, options, value, onChange, className = '', legendClassName = '' }) {
  return (
    <fieldset className={`${md.segmentedSet} ${className}`}>
      <legend className={legendClassName}>{legend}</legend>
      <div className={md.segmented}>
        {options.map((o) => (
          <label key={o.id} className={md.segment}>
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="sr-only"
            />
            <span className={md.segmentFace}>
              <svg className={md.check} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.5 12.5l5 5 10-11" />
              </svg>
              <span className={md.segmentText}>
                <span className={md.segmentName}>{o.name}</span>
                {o.caption && <span className={md.segmentCaption}>{o.caption}</span>}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
