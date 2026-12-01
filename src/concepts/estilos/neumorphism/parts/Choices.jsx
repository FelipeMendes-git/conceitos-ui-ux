import neu from './neu.module.css'

/*
 * Um grupo de opções desenhadas em relevo: rádios de verdade, escondidos,
 * com um rosto saltado; a opção escolhida afunda.
 */
export default function Choices({ name, legend, options, value, onChange, className = '', legendClassName = '' }) {
  return (
    <fieldset className={className}>
      <legend className={legendClassName}>{legend}</legend>
      {options.map((o) => (
        <label key={o.id} className={neu.choice}>
          <input
            type="radio"
            name={name}
            value={o.id}
            checked={value === o.id}
            onChange={() => onChange(o.id)}
            className="sr-only"
          />
          <span className={neu.choiceFace}>
            <span className={neu.choiceName}>{o.name}</span>
            {o.caption && <span className={neu.choiceCaption}>{o.caption}</span>}
          </span>
        </label>
      ))}
    </fieldset>
  )
}
