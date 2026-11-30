import { REDS, TYPE_SCALE, WEIGHTS } from './data.js'
import GridSection from './parts/GridSection.jsx'
import GridToggle from './parts/GridToggle.jsx'
import styles from './rules.module.css'

/*
 * As seis regras: o "o que é" e a anatomia do estilo num bloco só.
 *
 * Cada regra é cumprida pelo próprio bloco em que está escrita: a grade se
 * mostra, a família escreve os pesos neles mesmos, o parágrafo da regra do
 * alinhamento é o exemplo, a hierarquia lista os tamanhos da página em cada
 * tamanho, a assimetria descreve o bloco na largura de quem lê, e a cor põe
 * lado a lado os dois vermelhos, escrevendo em cada um. As regras não são
 * numeradas: não são passos.
 *
 * O que a página afirma sobre si vale para o conteúdo dela. O menu é a casca
 * comum do guia e veste a pele só em parte.
 */
export default function Rules({ grid, measures, titleSize }) {
  // Com 4 colunas (celular), o nome da seção sobe para cima do texto; a regra
  // da assimetria descreve o que existe nesta janela.
  const narrow = measures?.cols === 4

  return (
    <GridSection id="as-seis-regras" number={1} title="As seis regras">
      <p className={styles.intro}>
        Num site, estilo suíço é pôr tudo numa grade e deixar a letra fazer o
        trabalho: a informação vem antes do enfeite. Cada regra abaixo se cumpre
        no próprio bloco.
      </p>

      <ul className={styles.rules}>
        <li className={styles.rule}>
          <h3 className={styles.name}>Uma grade para tudo</h3>
          <div className={styles.text}>
            <p>
              Tudo nesta página começa e termina nas linhas de uma grade: 12
              colunas no computador, 8 no tablet, 4 no celular. Nos sites que
              medimos, de 4 a 24.
            </p>
            <GridToggle grid={grid} measures={measures} alwaysMeasure className={styles.demo} />
          </div>
        </li>

        <li className={styles.rule}>
          <h3 className={styles.name}>Uma família de letra</h3>
          <div className={styles.text}>
            <p>
              Uma letra sem serifa, em poucos pesos. O conteúdo desta página usa só
              a Schibsted Grotesk, em três:
            </p>
            <p className={`${styles.demo} ${styles.weights}`}>
              {WEIGHTS.map((item) => (
                <span key={item.weight} style={{ fontWeight: item.weight }}>
                  {item.name}
                </span>
              ))}
            </p>
            <p className={styles.demo}>
              O I maiúsculo dela tem traços e não se confunde com o l nem com o 1,
              defeito das letras suíças clássicas, como a Helvetica.
            </p>
            <p className={`${styles.demo} ${styles.glyphs}`} aria-hidden="true">
              Il1
            </p>
          </div>
        </li>

        <li className={styles.rule}>
          <h3 className={styles.name}>Texto à esquerda</h3>
          <div className={styles.text}>
            <p>
              Como este parágrafo: as linhas começam no mesmo ponto e terminam onde
              a palavra acaba, com o mesmo espaço entre as palavras. Justificado, o
              texto abre buracos; centralizado, esconde o começo da linha. A regra
              internacional de acessibilidade pede o mesmo.
            </p>
          </div>
        </li>

        <li className={styles.rule}>
          <h3 className={styles.name}>Hierarquia por tamanho e peso</h3>
          <div className={styles.text}>
            <p>
              Cinco tamanhos fazem o conteúdo da página. Nenhum fundo, cor ou ícone
              diz o que importa: o tamanho diz.
            </p>
            <ol className={`${styles.demo} ${styles.scale}`}>
              {TYPE_SCALE.map((step) => (
                <li key={step.px} className={styles.step}>
                  <span
                    className={styles.stepName}
                    style={{ fontSize: `${step.px / 16}rem`, fontWeight: step.weight }}
                  >
                    {step.name}
                  </span>
                  <span className={styles.stepSize}>{step.px} px</span>
                </li>
              ))}
            </ol>
            {titleSize && (
              <p className={styles.note}>E o título da abertura: {titleSize} px nesta janela.</p>
            )}
          </div>
        </li>

        <li className={styles.rule}>
          <h3 className={styles.name}>Assimetria e vazio</h3>
          <div className={styles.text}>
            {narrow ? (
              <p>
                No celular, a grade tem 4 colunas: o número e o nome da seção sobem
                para cima do texto. A assimetria fica no texto à esquerda e no vazio
                que sobra à direita.
              </p>
            ) : (
              <p>
                Este bloco tem uma coluna estreita à esquerda, com o número e o nome,
                e o texto à direita. O vazio que sobra é o que faz o texto aparecer.
              </p>
            )}
          </div>
        </li>

        <li className={styles.rule}>
          <h3 className={styles.name}>Cor como sinal</h3>
          <div className={styles.text}>
            <p>
              Preto, branco, um cinza de apoio e um vermelho só no que pede atenção:
              o item atual do menu, a composição escolhida, a grade, o foco do
              teclado. Em texto pequeno sobre o branco, o contraste mínimo é de 4,5
              para 1:
            </p>
            <ul className={`${styles.demo} ${styles.reds}`}>
              {REDS.map((red) => (
                <li key={red.id} className={styles.red}>
                  <span className={styles.swatch} style={{ background: red.swatch }} aria-hidden="true" />
                  {/* A amostra é texto pequeno escrito no próprio vermelho; quem
                      usa leitor de tela recebe o resultado na frase ao lado. */}
                  <span className={styles.sample} style={{ color: red.swatch }} aria-hidden="true">
                    Texto de 14 px
                  </span>
                  <span>
                    {red.name}: {red.ratio} para 1. {red.verdict}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      </ul>

      <p className={styles.out}>
        Fica de fora: sombra, degradê, textura, canto arredondado, ícone e cartão.
      </p>
    </GridSection>
  )
}
