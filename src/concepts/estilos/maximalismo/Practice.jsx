import { SITES, THIS_PAGE } from './data.js'
import Band from './parts/Band.jsx'
import Plate from './parts/Plate.jsx'
import Tag from './parts/Tag.jsx'
import styles from './practice.module.css'

/*
 * "Na prática": cinco sites reais, medidos, e esta página ao lado deles.
 *
 * Numa página comercial, este é o lugar dos casos de clientes. Nenhum
 * logotipo e nenhuma captura de tela: só o nome (que abre o site), os números
 * medidos e o que cada um ensina. O peso vai numa etiqueta de preço.
 */

// As placas alternam de tom e de inclinação para não parecerem cartões iguais.
const TONES = ['pink', 'paper', 'teal', 'mustard', 'blue']
const TILTS = ['b', 'c', 'a', 'c', 'b']

// A frase que avisa que os links abrem em outra aba; cada link aponta para ela.
const NEW_TAB_NOTE = 'pratica-outra-aba'

function Stats({ families, colors }) {
  // Quando o valor é uma palavra ("neutras"), ele vai na letra de texto: na
  // letra de letreiro não caberia na caixa.
  const isWord = Number.isNaN(Number(colors))

  return (
    <dl className={styles.stats}>
      <div className={styles.stat}>
        <dt>{families === '1' ? 'família de letra' : 'famílias de letra'}</dt>
        <dd>{families}</dd>
      </div>
      <div className={styles.stat}>
        <dt>cores de fundo</dt>
        <dd data-word={isWord ? '' : undefined}>{colors}</dd>
      </div>
    </dl>
  )
}

export default function Practice() {
  return (
    <Band id="pratica" field="leaves" title="Na prática" tone="sun" titleOnPlate>
      <Plate tone="paper" tilt="c" className={styles.intro}>
        <p>
          Medimos a página inicial de cinco sites em 28 de novembro de 2026,
          numa janela de 1440 por 900, sem rolar. O peso é o mínimo: nem todo
          arquivo informa o tamanho.{' '}
          {/* Cada link aponta para esta frase: o leitor de tela a repete ao
              chegar em cada nome. */}
          <span id={NEW_TAB_NOTE}>Os nomes abrem os sites em outra aba.</span>
        </p>
      </Plate>

      <ul className={styles.sites}>
        {SITES.map((site, index) => (
          <Plate as="li" key={site.name} tone={TONES[index]} tilt={TILTS[index]} className={styles.site}>
            <h3 className={styles.name}>
              <a href={site.url} target="_blank" rel="noopener noreferrer" aria-describedby={NEW_TAB_NOTE}>
                {site.name}
              </a>
            </h3>
            <p className={styles.sells}>{site.sells}</p>
            <Stats families={site.families} colors={site.colors} />
            <p className={styles.lesson}>{site.lesson}</p>

            {site.weight ? (
              <Tag value={site.weight} label="pelo menos" tilt={index % 2 ? -5 : 6} delay={0.15 * index} className={styles.weight} />
            ) : (
              <p className={styles.noWeight}>Peso: sem dado.</p>
            )}
          </Plate>
        ))}

        {/* Esta página, medida do mesmo jeito. */}
        <Plate as="li" tone="ink" tilt="a" className={styles.site}>
          <h3 className={styles.name}>Esta página</h3>
          <p className={styles.sells}>um guia de web design</p>
          <Stats families={THIS_PAGE.families} colors={THIS_PAGE.colors} />
          <p className={styles.lesson}>Mais cores que qualquer loja e menos peso: cor não pesa.</p>
          <Tag value={THIS_PAGE.firstLoad} label="sem rolar" tilt={5} delay={0.8} className={styles.weight} />
        </Plate>
      </ul>

      <div className={styles.systems}>
        <Plate tone="mustard" tilt="b">
          <h3 className={styles.systemName}>Google, 2025</h3>
          <p>
            O sistema de design do Android ganhou cor e botões maiores depois
            de 46 estudos com mais de 18 mil pessoas. O botão principal foi achado até
            quatro vezes mais rápido. O aviso veio junto: nenhum enfeite ganha
            da função básica.
          </p>
        </Plate>

        <Plate tone="pink" tilt="c">
          <h3 className={styles.systemName}>Dropbox, 2017</h3>
          <p>
            Cores que brigam e uma letra em mais de 250 estilos. Foi
            ridicularizado, mas só mexeu no marketing: o produto continuou
            calmo.
          </p>
        </Plate>
      </div>
    </Band>
  )
}
