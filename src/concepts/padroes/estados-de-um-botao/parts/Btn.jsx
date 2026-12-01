/*
 * O botão da página. Todo botão desta tela é este, e o theme.css desenha os
 * nove estados a partir de três coisas:
 *
 *   o que o navegador sabe   :hover, :focus-visible, :active, :disabled
 *   data-state               o que o site está fazendo (loading, done,
 *                            error, selected) ou um estado fixo de amostra
 *   o laboratório            data-bt-force e data-bt-mode no elemento raiz
 *
 * variant: 'primary' (cheio), 'secondary' (contorno) ou 'danger' (perigo).
 * sample: uma amostra que só mostra o estado (um <span>, sem clique).
 */
export default function Btn({ state, variant = 'primary', size, sample = false, className = '', children, ...rest }) {
  const inner = (
    <>
      <span className="bt-label">{children}</span>
      <span className="bt-spin" aria-hidden="true" />
    </>
  )

  if (sample) {
    return (
      <span className={`bt bt-sample ${className}`} data-variant={variant} data-state={state} data-size={size} aria-hidden="true">
        {inner}
      </span>
    )
  }

  return (
    <button
      type="button"
      className={`bt ${className}`}
      data-variant={variant}
      data-state={state}
      data-size={size}
      aria-busy={state === 'loading' || undefined}
      {...rest}
    >
      {inner}
    </button>
  )
}
