import { useRef, useState } from 'react'
import { ERRORS, EXTRAS, HELP, ROLES, SITE_OPTIONS, SIZES, countVerdict } from './data.js'
import styles from './form.module.css'

/*
 * "Ajuste esta página": o formulário de verdade da tela. Nada é enviado nem
 * guardado; o envio muda a própria página (o tamanho da letra e a linha do
 * tipo de site na tabela "Onde aplicar") e mostra uma confirmação.
 *
 * O laboratório decide como ele se comporta:
 *   lab.label   acima | dentro      onde fica o rótulo
 *   lab.check   ao-sair | ao-enviar | ao-digitar   quando o erro aparece
 *   lab.fields  necessario | tudo   se os seis campos inúteis entram
 * As duas colunas são só desenho, no form.module.css.
 *
 * A validação é nossa (noValidate), para a mensagem e o momento seguirem o
 * laboratório.
 */

const EMPTY = { role: '', siteType: '', textSize: 'normal', fieldCount: '' }

function validate(values, withExtras) {
  const errors = {}
  if (!values.role) errors.role = ERRORS.role
  const n = values.fieldCount.trim()
  if (n && (!/^\d+$/.test(n) || +n < 1 || +n > 60)) errors.fieldCount = ERRORS.fieldCount
  if (withExtras) {
    for (const x of EXTRAS) if (!values[x.id]) errors[x.id] = ERRORS.extra
  }
  return errors
}

/* A ordem dos campos na página, para achar o primeiro com erro. */
const ORDER = ['role', 'siteType', 'textSize', 'fieldCount', ...EXTRAS.map((x) => x.id)]

const LABELS = {
  role: 'O que você faz?',
  fieldCount: 'Quantos campos tem o formulário que você está fazendo?',
  ...Object.fromEntries(EXTRAS.map((x) => [x.id, x.label])),
}

export default function PageForm({ lab, settings, onApply }) {
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [dirty, setDirty] = useState({})
  const [focused, setFocused] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef(null)
  const doneRef = useRef(null)
  const summaryRef = useRef(null)

  const withExtras = lab.fields === 'tudo'
  const inside = lab.label === 'dentro'
  const errors = validate(values, withExtras)

  function shows(id) {
    if (!errors[id] || lab.check === 'ao-enviar') return false
    if (submitted || touched[id]) return true
    return lab.check === 'ao-digitar' && (focused === id || dirty[id])
  }

  function change(id, value) {
    setValues((v) => ({ ...v, [id]: value }))
    setDirty((d) => ({ ...d, [id]: true }))
  }

  // Os eventos de foco sobem do campo até o grupo; o grupo diz qual é.
  const watch = (id) => ({
    onFocus: () => setFocused(id),
    onBlur: (e) => {
      if (e.currentTarget.contains(e.relatedTarget)) return
      setFocused(null)
      setTouched((t) => ({ ...t, [id]: true }))
    },
  })

  function submit(e) {
    e.preventDefault()
    const found = ORDER.filter((id) => errors[id])
    if (found.length) {
      setSubmitted(true)
      if (lab.check === 'ao-enviar') {
        requestAnimationFrame(() => summaryRef.current?.focus())
      } else {
        const first = formRef.current.querySelector(`[data-field='${found[0]}'] :is(input, select)`)
        first?.focus()
      }
      return
    }
    setSubmitted(false)
    setTouched({})
    onApply({ ...values })
    requestAnimationFrame(() => doneRef.current?.focus())
  }

  function undo() {
    setValues(EMPTY)
    setTouched({})
    setDirty({})
    setSubmitted(false)
    onApply(null)
  }

  const listed = lab.check === 'ao-enviar' && submitted ? ORDER.filter((id) => errors[id]) : []

  /* Rótulo, ajuda e erro de um campo. Em "Dentro do campo", o rótulo e a
     ajuda saem de vista (continuam para leitores de tela) e o texto vai
     para dentro da caixa. */
  function Parts({ id, label, optional, help }) {
    return (
      <>
        <span className={styles.label} id={`fm-${id}-rotulo`}>
          {label}
          {optional && <span className={styles.optional}> (opcional)</span>}
          {withExtras && !optional && (
            <span className={styles.star} aria-hidden="true">
              {' '}*
            </span>
          )}
        </span>
        {help && (
          <span className={styles.help} id={`fm-${id}-ajuda`}>
            {help}
          </span>
        )}
      </>
    )
  }

  function FieldError({ id }) {
    if (!shows(id)) return null
    return (
      <p className={styles.error} id={`fm-${id}-erro`}>
        <span className={styles.errorTag}>Erro:</span> {errors[id]}
      </p>
    )
  }

  const describe = (id, help) =>
    [help && `fm-${id}-ajuda`, shows(id) && `fm-${id}-erro`].filter(Boolean).join(' ') || undefined

  const role = ROLES.find((r) => r.id === settings?.role)
  const site = SITE_OPTIONS.find((s) => s.id === settings?.siteType)

  return (
    <form
      ref={formRef}
      className={styles.form}
      noValidate
      onSubmit={submit}
      aria-labelledby="fm-form-titulo"
    >
      <header className={styles.formHead}>
        <p className={styles.formKicker} aria-hidden="true">
          Formulário desta página
        </p>
        <h2 id="fm-form-titulo" className={styles.formTitle}>
          Ajuste esta página
        </h2>
        <p className={styles.formLede}>
          Quatro perguntas, uma obrigatória. Ao enviar, a página muda. Nada sai do seu navegador.
        </p>
      </header>

      {listed.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} className={styles.summary} role="alert">
          <p className={styles.summaryTitle}>
            {listed.length === 1 ? 'Há 1 problema no formulário' : `Há ${listed.length} problemas no formulário`}
          </p>
          <ul>
            {listed.map((id) => (
              <li key={id}>
                {LABELS[id]} {errors[id]}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.fields}>
        {/* 1. Escolha única, obrigatória */}
        <fieldset
          className={styles.field}
          data-field="role"
          data-invalid={shows('role') || undefined}
          aria-describedby={describe('role', true)}
          {...watch('role')}
        >
          <legend className={styles.legend}>
            <Parts id="role" label="O que você faz?" />
          </legend>
          <span className={styles.help} id="fm-role-ajuda">
            {HELP.role}
          </span>
          <div className={styles.choices}>
            {ROLES.map((r) => (
              <label key={r.id} className={styles.choice}>
                <input
                  type="radio"
                  name="fm-role"
                  value={r.id}
                  checked={values.role === r.id}
                  onChange={() => change('role', r.id)}
                  aria-invalid={shows('role') || undefined}
                />
                <span>{r.label}</span>
              </label>
            ))}
          </div>
          <FieldError id="role" />
        </fieldset>

        {/* 2. Lista, opcional */}
        <div className={styles.field} data-field="siteType" {...watch('siteType')}>
          <label htmlFor="fm-siteType">
            <Parts id="siteType" label="Que tipo de site você está fazendo?" optional />
          </label>
          <span className={styles.help} id="fm-siteType-ajuda">
            {HELP.siteType}
          </span>
          <span className={styles.selectWrap}>
            <select
              id="fm-siteType"
              className={styles.input}
              value={values.siteType}
              onChange={(e) => change('siteType', e.target.value)}
              aria-describedby="fm-siteType-ajuda"
              data-empty={!values.siteType || undefined}
            >
              <option value="">{inside ? 'Que tipo de site você está fazendo?' : 'Escolha um tipo'}</option>
              {SITE_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </span>
        </div>

        {/* 3. Duas opções à vista, uma já marcada */}
        <fieldset className={styles.field} data-field="textSize" aria-describedby="fm-textSize-ajuda">
          <legend className={styles.legend}>
            <Parts id="textSize" label="Tamanho da letra desta página" />
          </legend>
          <span className={styles.help} id="fm-textSize-ajuda">
            {HELP.textSize}
          </span>
          <div className={styles.choices}>
            {SIZES.map((s) => (
              <label key={s.id} className={styles.choice}>
                <input
                  type="radio"
                  name="fm-textSize"
                  value={s.id}
                  checked={values.textSize === s.id}
                  onChange={() => change('textSize', s.id)}
                />
                <span>{s.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 4. Número, opcional, com formato na ajuda */}
        <div
          className={styles.field}
          data-field="fieldCount"
          data-invalid={shows('fieldCount') || undefined}
          {...watch('fieldCount')}
        >
          <label htmlFor="fm-fieldCount">
            <Parts id="fieldCount" label={LABELS.fieldCount} optional />
          </label>
          <span className={styles.help} id="fm-fieldCount-ajuda">
            {HELP.fieldCount}
          </span>
          <input
            id="fm-fieldCount"
            className={`${styles.input} ${styles.short}`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder={inside ? 'Quantos campos?' : undefined}
            value={values.fieldCount}
            onChange={(e) => change('fieldCount', e.target.value)}
            aria-invalid={shows('fieldCount') || undefined}
            aria-describedby={describe('fieldCount', true)}
          />
          <FieldError id="fieldCount" />
        </div>

        {/* "Tudo que dá": seis campos obrigatórios que ninguém vai usar. */}
        {withExtras &&
          EXTRAS.map((x) => (
            <div
              key={x.id}
              className={`${styles.field} ${styles.extra}`}
              data-field={x.id}
              data-invalid={shows(x.id) || undefined}
              {...watch(x.id)}
            >
              {x.kind === 'check' ? (
                <label className={styles.check}>
                  <input
                    type="checkbox"
                    checked={!!values[x.id]}
                    onChange={(e) => change(x.id, e.target.checked)}
                    aria-invalid={shows(x.id) || undefined}
                    aria-describedby={describe(x.id, false)}
                  />
                  <span>
                    {x.label}
                    <span className={styles.star} aria-hidden="true">
                      {' '}*
                    </span>
                  </span>
                </label>
              ) : (
                <>
                  <label htmlFor={`fm-${x.id}`}>
                    <Parts id={x.id} label={x.label} />
                  </label>
                  {x.kind === 'select' ? (
                    <span className={styles.selectWrap}>
                      <select
                        id={`fm-${x.id}`}
                        className={styles.input}
                        value={values[x.id] || ''}
                        onChange={(e) => change(x.id, e.target.value)}
                        aria-invalid={shows(x.id) || undefined}
                        aria-describedby={describe(x.id, false)}
                        data-empty={!values[x.id] || undefined}
                      >
                        <option value="">{inside ? x.label : 'Escolha'}</option>
                        {x.options.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </span>
                  ) : (
                    <input
                      id={`fm-${x.id}`}
                      className={styles.input}
                      type="text"
                      inputMode={x.inputMode}
                      autoComplete="off"
                      placeholder={inside ? x.label : undefined}
                      value={values[x.id] || ''}
                      onChange={(e) => change(x.id, e.target.value)}
                      aria-invalid={shows(x.id) || undefined}
                      aria-describedby={describe(x.id, false)}
                    />
                  )}
                </>
              )}
              <FieldError id={x.id} />
            </div>
          ))}
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.submit}>
          Ajustar a página
        </button>
        {settings && (
          <button type="button" className={styles.undo} onClick={undo}>
            Desfazer os ajustes
          </button>
        )}
      </div>

      {settings && (
        <div ref={doneRef} tabIndex={-1} className={styles.done} role="status">
          <p className={styles.doneTitle}>
            <span className={styles.doneTag}>Pronto:</span> a página foi ajustada.
          </p>
          <ul>
            {role && (
              <li>
                <strong>Para {role.label.toLowerCase()}:</strong> {role.tip}
              </li>
            )}
            {settings.fieldCount && <li>{countVerdict(+settings.fieldCount)}</li>}
            {site && (
              <li>
                A linha “{site.label}” está marcada em <a href="#onde-aplicar">Onde aplicar</a>.
              </li>
            )}
            {settings.textSize === 'grande' && <li>A letra do guia inteiro cresceu.</li>}
          </ul>
        </div>
      )}
    </form>
  )
}
