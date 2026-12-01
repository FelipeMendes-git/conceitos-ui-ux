import Block from './parts/Block.jsx'
import styles from './about.module.css'

/*
 * "O que é": os dois estilos lado a lado, cada um escrito em si mesmo. As
 * duas colunas não leem o modo da página: o brutalismo é sempre cru, o
 * neobrutalismo sempre tem contorno, sombra e cor.
 */
export default function About({ index }) {
  return (
    <Block
      id="o-que-e"
      index={index}
      title="O que é"
      lede="Dois estilos com o mesmo esqueleto e atitudes opostas. Um tira tudo; o outro tira tudo e devolve só o que grita."
    >
      <div className={styles.pair}>
        <article className={styles.bruto} aria-labelledby="br-def-bruto">
          <h3 id="br-def-bruto" className={styles.name}>
            Brutalismo
          </h3>
          <p>
            Um site que mostra o próprio material: texto preto em fundo branco, link azul sublinhado, letra que já vem
            no computador, linhas de tabela à mostra. Nada de sombra, canto redondo ou foto de enfeite.
          </p>
          <p>
            O nome vem da arquitetura de concreto aparente. Na web, é a escolha de parecer cru, como os primeiros sites,
            e deixar o conteúdo falar.
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>Peças</dt>
              <dd>As do próprio navegador</dd>
            </div>
            <div>
              <dt>Cor</dt>
              <dd>Preto, branco e o azul do link</dd>
            </div>
            <div>
              <dt>Lembra</dt>
              <dd>Os sites dos anos 90</dd>
            </div>
          </dl>
        </article>

        <article className={styles.neo} aria-labelledby="br-def-neo">
          <h3 id="br-def-neo" className={styles.name}>
            Neobrutalismo
          </h3>
          <p>
            O mesmo esqueleto de blocos, agora arrumado: contorno preto grosso, sombra preta dura sem desfoque, duas ou
            três cores chapadas e uma letra pesada nos títulos.
          </p>
          <p>
            É o brutalismo que virou produto. Mais colorido e mais ordenado, ele trocou a provocação pela simpatia, e
            aparece em ferramentas, lojas e marcas jovens.
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>Peças</dt>
              <dd>Contorno, sombra dura, cor</dd>
            </div>
            <div>
              <dt>Cor</dt>
              <dd>Duas ou três, fortes e lisas</dd>
            </div>
            <div>
              <dt>Lembra</dt>
              <dd>Adesivo, recorte, botão de janela antiga</dd>
            </div>
          </dl>
        </article>
      </div>
    </Block>
  )
}
