<div align="center">

# Conceitos UI/UX

**Design se aprende olhando.**

Um guia visual de web design em que cada página explica um conceito<br>
e é desenhada com ele.

![React](https://img.shields.io/badge/React-19-0d1330?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8-0d1330?style=flat-square)
![CSS puro](https://img.shields.io/badge/CSS-puro-0d1330?style=flat-square)
![Telas prontas](https://img.shields.io/badge/telas_prontas-54_de_64-c2361a?style=flat-square)

**[🌐 Ver o guia online: conceitos-ui-ux.vercel.app](https://conceitos-ui-ux.vercel.app/)**

<br>

<a href="https://conceitos-ui-ux.vercel.app/"><img src="docs/assets/tela-glassmorphism.jpg" alt="Tela de Glassmorphism: painéis de vidro fosco sobre círculos coloridos, com o menu lateral também em vidro" width="699"></a>

</div>

<br>

## Sobre o projeto

Estou desenvolvendo este projeto para estudar web design: estilos visuais, 3D e efeitos interativos, movimento, cores, padrões de interface, tipografia, experiência do usuário e composição. Em vez de anotar o que aprendo, construo. Cada conceito vira uma página, e a página é feita no próprio conceito.

A página sobre vidro fosco é feita de vidro fosco. A do minimalismo quase não tem nada. A de tipografia vai explicar cada fonte escrita nela mesma.

O guia é para quem quer entender design **sem precisar programar**: quem está começando na área, quem trabalha com marketing, quem vai encomendar um site e quer saber o que pedir.

## O que toda página responde

| | |
|---|---|
| **O que é** | O conceito em poucas frases, e de onde ele veio. |
| **O que não é** | As confusões mais comuns, lado a lado. |
| **Anatomia** | As peças visuais que produzem o efeito, uma por vez. |
| **Laboratório** | Controles para mexer e ver o resultado mudar. |
| **O que comunica** | A sensação que passa e o tipo de marca com que combina. |
| **Onde aplicar** | O veredito para loja, landing page, dashboard, app, blog e portfólio. |
| **Quanto custa** | Velocidade, leitura, produção e durabilidade. |
| **No mundo real** | Empresas que usam, e a história de como chegaram lá. |

Nenhuma página mostra código. Tudo é explicado pelo que se vê.

## Andamento

O guia está em construção. São 64 telas planejadas em 8 temas, e eu escolho a próxima pela vontade de aprender, não por ordem.

| Tema | Telas | Prontas |
|---|:-:|:-:|
| Estilos visuais | 17 | 17 |
| 3D e efeitos | 7 | 7 |
| Movimento | 6 | 6 |
| Cores | 9 | 9 |
| Padrões de interface | 11 | 11 |
| Tipografia | 5 | 4 |
| Experiência do usuário | 5 | 0 |
| Composição | 4 | 0 |

**Prontas:** Glassmorphism; Minimalismo; Maximalismo; Neumorphism; Brutalismo e neobrutalismo; Flat design; Esqueumorfismo; Material Design; Claymorphism; Bento grid; Aurora e gradientes; Estilo suíço; Editorial; Retrô e Y2K; Memphis; Modo escuro e estética dark; Linha do tempo dos estilos; 3D na web; Partículas; Shaders e texturas vivas; Câmera guiada pela rolagem; Cursor e efeitos de mouse; Física na interface; Imagens que se distorcem; Princípios de animação; Ritmo do movimento; Animações de rolagem; Parallax; Transições entre páginas; GSAP e sites premiados; Círculo cromático; Harmonias de cores; Regra 60-30-10; Psicologia das cores; Cores e marca; Construindo uma paleta; Contraste e leitura; Modo claro e modo escuro; Gradientes; Skeleton; Estados de carregamento; Estados vazios; Estados de um botão; Chamada para ação; Avisos e notificações; Janelas sobrepostas; Formulários; Padrões de navegação; Cartões e listas; Microinterações; Anatomia da letra e famílias; Personalidade das fontes; Combinação de fontes; Legibilidade.

O mapa completo, com todas as telas planejadas, aparece na página inicial do guia.

<div align="center">
<br>
<img src="docs/assets/tela-inicio.jpg" alt="Página inicial do guia: título grande em letra serifada sobre fundo de papel claro, com o menu de temas à esquerda" width="699">
<br>
<sub>O menu é o mesmo em todas as páginas, mas troca de aparência conforme a página aberta.</sub>
</div>

## Como é construído

Cada tela passa pelas mesmas etapas antes de entrar aqui:

1. **Pesquisa.** O que mudou, quem usa hoje, o que as fontes dizem. Nada é citado de memória.
2. **Especificação.** Um documento por tela com o conteúdo, a direção visual e os critérios para considerar a tela pronta. São meus documentos de trabalho e ficam fora do repositório.
3. **Aula.** Antes de construir, eu estudo o conceito.
4. **Protótipo.** Primeiro a aparência e uma seção; só depois de aprovar a direção, o resto.
5. **Tela completa**, testada em computador e celular.

Desenvolvo com o apoio do [Claude Code](https://claude.com/claude-code).

## Por dentro

- **React e Vite, e mais nada.** Sem biblioteca de componentes, sem framework de CSS, sem roteador de terceiros. Um guia sobre estilos diferentes não pode depender de uma ferramenta que imponha um estilo só.
- **Uma pasta por tela**, em `src/concepts/<tema>/<tela>/`. Nenhuma tela depende de outra.
- **O menu troca de pele sozinho.** Ele usa apenas variáveis de aparência, e cada tela define as suas em um arquivo `theme.css`.
- **Uma tela existe quando a pasta dela existe.** O projeto descobre as telas prontas sem lista para manter.

Os detalhes estão em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Rodar na sua máquina

Requer Node 20.19+ ou 22.12+.

```bash
git clone https://github.com/FelipeMendes-git/conceitos-ui-ux.git
cd conceitos-ui-ux
npm install
npm run dev
```

Abra o endereço que aparecer no terminal, normalmente `http://localhost:5173`.

---

<div align="center">
<sub>Feito por <a href="https://github.com/FelipeMendes-git">Felipe Mendes</a>, uma tela de cada vez.</sub>
</div>
