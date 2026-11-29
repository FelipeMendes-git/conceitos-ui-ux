import ConceptPage from '../../../shared/ConceptPage.jsx'
import Custo from './Custo.jsx'
import Dose from './Dose.jsx'
import Fecho from './Fecho.jsx'
import Historia from './Historia.jsx'
import Marca from './Marca.jsx'
import Onde from './Onde.jsx'
import Opening from './Opening.jsx'
import Pieces from './Pieces.jsx'
import { useSabor } from './sabor.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * RETRÔ E Y2K (SPEC-114, versão 2)
 *
 * A página é um site de hoje vestido de um passado: anos 70, 80, 90 ou Y2K.
 * O leitor troca o passado e tudo o que é pele muda junto (letra de título,
 * cores, textura, botões, molduras, ícones, o menu e o fundo da janela),
 * enquanto a estrutura, a ordem e o texto corrido continuam onde estão. É a
 * lição da tela: no retrô de hoje, a época é pele; a tarefa é de hoje.
 *
 *   Opening   abertura: o título e o seletor de passado (o laboratório)
 *   Pieces    peça por peça: as seis peças da pele, mostradas nelas mesmas
 *   Dose      quanto de passado: toque, tema e imersão, com sites medidos
 *   Marca     que passado combina com a marca, com "vestir a página"
 *   Onde      onde serve: os seis tipos de site
 *   Custo     quanto custa, com o peso das letras desta página
 *   Historia  de onde vem: o retrô na web, em seis marcos
 *   Fecho     o que não é e para ir além
 *
 * O passado em vista fica no elemento raiz (sabor.js); as peles estão no
 * theme.css, uma por passado; as peças comuns da tela (título, moldura,
 * botões, ícones) estão em parts/.
 *
 * "atual" é o passado vestido; "escolha" é o último pedido. Os controles de
 * troca (seletor, tabela, botões do fim) mostram a escolha na hora; a página
 * a veste logo depois, com o freio de sabor.js entre uma troca e outra.
 */
export default function RetroEY2k() {
  const { atual, escolha, vestir, repetir, anuncio } = useSabor()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening atual={atual} escolha={escolha} vestir={vestir} />
        <Pieces atual={atual} vestir={vestir} repetir={repetir} />
        <Dose atual={atual} />
        <Marca atual={atual} escolha={escolha} vestir={vestir} />
        <Onde atual={atual} />
        <Custo atual={atual} />
        <Historia atual={atual} />
        <Fecho atual={atual} escolha={escolha} vestir={vestir} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {anuncio}
      </p>
    </>
  )
}
