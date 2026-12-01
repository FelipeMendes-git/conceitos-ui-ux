import Block from './parts/Block.jsx'
import Tile, { tile } from './parts/Tile.jsx'
import styles from './about.module.css'

/* "O que é": a definição na âncora, o nome, a regra de ouro e três fatos. */
export default function About({ index, total }) {
  return (
    <Block
      id="o-que-e"
      index={index}
      total={total}
      title="O que é"
      lede="Um jeito de arrumar a página, não uma cor nem uma letra. Por isso cabe em marcas muito diferentes."
    >
      <Tile size="sq" tone="accent">
        <p className={tile.label}>O nome</p>
        <p className={styles.word} lang="ja-Latn">
          Bentō
        </p>
        <p className={`${tile.text} ${tile.push}`}>A marmita japonesa, dividida em compartimentos de tamanhos diferentes.</p>
      </Tile>

      <Tile size="block" anchor>
        <p className={tile.label}>Em uma frase</p>
        <p className={`${tile.big} ${tile.push}`}>
          Muitos assuntos numa tela só, cada um na sua caixa, com o mais importante na caixa maior.
        </p>
      </Tile>

      <Tile size="half">
        <p className={tile.label}>A regra de ouro</p>
        <h3 className={tile.name}>Uma ideia por caixa</h3>
        <p className={tile.text}>
          Um número, uma frase, uma imagem ou um botão. Se a caixa precisa de um título e três parágrafos, ela é grande
          demais para o assunto ou o assunto é grande demais para ela.
        </p>
      </Tile>

      <Tile size="half">
        <p className={tile.label}>Onde se vê</p>
        <h3 className={tile.name}>Páginas que resumem</h3>
        <p className={tile.text}>
          Recursos de um aparelho, números de um painel, projetos de um portfólio, links de uma pessoa: tudo o que se
          entende melhor de uma vez só do que em fila.
        </p>
      </Tile>

      <Tile size="sq">
        <p className={tile.label}>Feito de</p>
        <p className={styles.fact}>Caixas, um vão e uma grade por baixo</p>
      </Tile>
      <Tile size="sq">
        <p className={tile.label}>Medida</p>
        <p className={styles.fact}>Nove caixas ou menos por bloco</p>
      </Tile>
      <Tile size="sq" tone="soft">
        <p className={tile.label}>Lembra</p>
        <p className={styles.fact}>A tela do Windows Phone e as páginas da Apple</p>
      </Tile>
    </Block>
  )
}
