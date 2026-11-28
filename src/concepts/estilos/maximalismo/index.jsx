import { useEffect } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import Closing from './Closing.jsx'
import Cost from './Cost.jsx'
import { MAX_VOLUME } from './data.js'
import Fit from './Fit.jsx'
import History from './History.jsx'
import fieldPrintWide from './images/campo-leques-largo.jpg'
import fieldPrint from './images/campo-leques.jpg'
import corePrint from './images/miolo-cravos.jpg'
import trimPrint from './images/galao-aneis-deitado.jpg'
import stripPrint from './images/galao-aneis.jpg'
import Layers from './Layers.jsx'
import NotThis from './NotThis.jsx'
import Opening from './Opening.jsx'
import Practice from './Practice.jsx'
import Rules from './Rules.jsx'
import Says from './Says.jsx'
import { useVolume } from './volume.js'
import VolumeBar from './VolumeBar.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * MAXIMALISMO (SPEC-103)
 *
 * A página explica o maximalismo dentro de um site, sendo um: uma vitrine em
 * volume alto, feita com as peças de uma página comercial, usadas para o
 * conteúdo dela mesma. Não há marca nem produto inventado.
 *
 *   Opening   abertura com chamada e botão
 *   Layers    lista de recursos: as cinco camadas, com o controle de volume
 *   Rules     lista de conferência: as regras que seguram o excesso
 *   Practice  casos: cinco sites medidos, e esta página ao lado deles
 *   Fit       tabela de comparação: onde o estilo serve
 *   Says      argumentos: o que o estilo comunica
 *   Cost      tabela de preços: quanto custa
 *   History   histórico de versões: de onde vem
 *   NotThis   perguntas frequentes: o que não é
 *   Closing   rodapé: telas vizinhas e crédito das estampas
 *
 * O laboratório é o volume: um número de 0 a 5 que tira e devolve as cinco
 * camadas da página inteira, do menu ao rodapé (ver volume.js e theme.css).
 */

// A mesma largura em que o theme.css troca a estampa da abertura pela maior.
const WIDE_WINDOW = '(min-width: 1700px)'

export default function Maximalismo() {
  const { volume, setVolume, arriving, calm } = useVolume()

  // As estampas só entram na página no volume 3. Carregá-las antes evita que
  // apareçam com atraso quando a camada liga.
  useEffect(() => {
    const field = window.matchMedia(WIDE_WINDOW).matches ? fieldPrintWide : fieldPrint
    ;[field, corePrint, trimPrint, stripPrint].forEach((url) => {
      new Image().src = url
    })
  }, [])

  return (
    <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
      <Opening volume={volume} onVolume={setVolume} />
      <Layers volume={volume} onVolume={setVolume} arriving={arriving} calm={calm} />
      <Rules />
      <Practice />
      <Fit />
      <Says />
      <Cost />
      <History />
      <NotThis />
      <Closing />
      <VolumeBar volume={volume} onVolume={setVolume} hidden={arriving || volume === MAX_VOLUME} />
    </ConceptPage>
  )
}
