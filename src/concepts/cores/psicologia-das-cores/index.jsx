import { useEffect, useState } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useClima } from './clima.js'
import Opening from './Opening.jsx'
import { Closing, Code, Context, Cost, Dictionary, NotThis, Where } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * PSICOLOGIA DAS CORES
 *
 * A página tem duas camadas de cor. O clima (fundo, menu, painéis, tinta)
 * muda com o laboratório da abertura: uma cor e um tom. Os sinais (erro,
 * atenção, certo, nota) não mudam nunca: cada um é usado só para o que diz,
 * com cor, forma e palavra. A lição da tela é a distância entre as duas.
 *
 *   Opening     abertura e laboratório "O clima"
 *   Context     qual é a boa notícia? e a cor da bolsa em cinco países
 *   Dictionary  o que cada cor costuma dizer (30 países, 2020)
 *   Code        o código de cores desta página e o interruptor "Só a cor"
 *   NotThis     os mitos, cada um num aviso de erro
 *   Where       onde a cor mais trabalha, por tipo de site
 *   Cost        quanto custa, cada custo num aviso de atenção
 *   Closing     de onde vem e para ir além
 */

/* O peso desta página, medido na versão de produção servida localmente
   (janela de 1440 × 900): o texto, o código e as letras. Trocar de clima não
   baixa nada. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,35 MB'

/* "Só a cor" marca o elemento raiz, para os avisos de toda a página (menu
   incluído, se tiver algum) perderem a palavra e a forma. Sai ao deixar a
   tela. */
function useOnlyColor() {
  const [onlyColor, setOnlyColor] = useState(false)
  useEffect(() => {
    const root = document.documentElement
    if (onlyColor) root.setAttribute('data-so-cor', '')
    else root.removeAttribute('data-so-cor')
    return () => root.removeAttribute('data-so-cor')
  }, [onlyColor])
  return [onlyColor, setOnlyColor]
}

export default function PsicologiaDasCores() {
  const lab = useClima()
  const [onlyColor, setOnlyColor] = useOnlyColor()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Context />
        <Dictionary />
        <Code onlyColor={onlyColor} setOnlyColor={setOnlyColor} />
        <NotThis />
        <Where />
        <Cost weight={PAGE_WEIGHT} />
        <Closing />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
