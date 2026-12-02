/*
 * A câmera da página inicial é desenhada ponto a ponto pela placa de vídeo
 * (WebGL 2, sem biblioteca). Não há modelo 3D em arquivo: cada peça é uma
 * fórmula que diz a que distância um ponto está dela (cilindros para o tubo
 * e os anéis, caixas arredondadas para o corpo). Para cada ponto da tela, um
 * raio sai do olho de quem vê e anda até encostar numa peça; a cor vem do
 * material da peça e das luzes de um estúdio escuro.
 *
 * Unidade: o raio da frente da lente vale 1. O eixo da lente é o z, apontado
 * para quem olha; a boca da lente fica em z = 0 e o corpo, atrás dela.
 */

export const VERTEX_SHADER = `#version 300 es
void main() {
  // Um triângulo que cobre a tela inteira, sem precisar de lista de vértices.
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uResolution;      // tamanho do desenho, em pontos da tela
uniform vec2 uCenter;          // onde fica o centro da boca da lente
uniform float uScale;          // quantos pontos da tela vale o raio da lente
uniform vec2 uAim;             // para onde a câmera olha: giro para os lados e para cima
uniform float uIris;           // diafragma: 0 aberto, 1 quase fechado, acima de 1 fechado
uniform vec3 uLight;           // a cor da luz atrás do diafragma
uniform float uButton;         // botão de disparo: 0 solto, 1 apertado
uniform float uFocus;          // giro do anel de foco
uniform float uRing;           // giro do anel da frente, o das inscrições: quem gira é a rodinha do mouse
uniform sampler2D uEngraving;  // as inscrições: em cima, a do anel da frente; embaixo, o nome na corcova
uniform int uZero;             // sempre 0 (ver sceneNormal)
out vec4 outColor;

const float PI = 3.14159265;
const float EYE = 8.0;                        // distância do olho até a boca da lente
const vec3 PIVOT = vec3(0.0, 0.0, -1.9);      // a câmera gira em torno do meio do corpo

// Materiais
const float BODY = 1.0;     // corpo: revestimento de couro sintético
const float METAL = 2.0;    // metal preto acetinado
const float RUBBER = 3.0;   // borracha
const float SILVER = 4.0;   // metal claro polido
const float BLADES = 5.0;   // lâminas do diafragma
const float GLOW = 6.0;     // a luz atrás do diafragma
const float GLASS = 7.0;    // vidro escuro da janelinha do corpo
const float PLATE = 8.0;    // tampa, base e seletores do corpo: metal cor de grafite, acetinado

/* ---------- Do espaço da tela para o da câmera, e de volta ---------- */

vec3 toCameraDir(vec3 v) {
  float cy = cos(uAim.x), sy = sin(uAim.x), cp = cos(uAim.y), sp = sin(uAim.y);
  float x = v.x * cy - v.z * sy;
  float z = v.x * sy + v.z * cy;
  return vec3(x, v.y * cp - z * sp, v.y * sp + z * cp);
}
vec3 toWorldDir(vec3 v) {
  float cy = cos(uAim.x), sy = sin(uAim.x), cp = cos(uAim.y), sp = sin(uAim.y);
  float y = v.y * cp + v.z * sp;
  float z = -v.y * sp + v.z * cp;
  return vec3(v.x * cy + z * sy, y, -v.x * sy + z * cy);
}
vec3 toCamera(vec3 p) { return toCameraDir(p - PIVOT) + PIVOT; }

/* ---------- Formas ---------- */

float roundBox(vec3 p, vec3 halfSize, float r) {
  vec3 q = abs(p) - halfSize + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}
// Cilindro deitado no eixo da lente, de z0 a z1.
float tubeZ(vec3 p, float radius, float z0, float z1, float r) {
  vec2 d = vec2(length(p.xy) - radius, abs(p.z - 0.5 * (z0 + z1)) - 0.5 * (z1 - z0)) + r;
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r;
}
// Cilindro em pé.
float tubeY(vec3 p, float radius, float halfHeight, float r) {
  vec2 d = vec2(length(p.xz) - radius, abs(p.y) - halfHeight) + r;
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r;
}
// Bloco de pontas redondas: visto de cima, um retângulo com os cantos em
// arco; visto de frente, quinas quase vivas. É a forma do corpo.
float slab(vec3 p, vec2 halfPlan, float corner, float halfHeight, float edge) {
  vec2 q = abs(p.xz) - halfPlan + corner;
  float plan = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  vec2 d = vec2(plan, abs(p.y) - halfHeight) + edge;
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - edge;
}
float blend(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
vec2 nearest(vec2 a, vec2 b) { return a.x < b.x ? a : b; }

// Serrilhado: os dentes finos em volta de um seletor. Quando um dente fica
// menor que uns pontos da tela ele some aos poucos, para não virar chuvisco.
float knurl(vec3 q, float radius, float teeth) {
  float toothSize = 2.0 * PI * radius / teeth * uScale * 0.78;
  return 0.006 * smoothstep(1.6, 4.0, toothSize) * sin(atan(q.z, q.x) * teeth);
}

// O raio do furo da lente em cada profundidade: a boca, a rosca do filtro,
// os degraus pretos, o assento do vidro, o cone até o diafragma e a câmara.
// As passagens de um trecho a outro são rampas, nunca saltos: o traçado
// anda aos poucos e um salto o faria atravessar a parede.
float stairs(float k, float count, float ramp) {
  float x = k * count;
  return (floor(x) + smoothstep(1.0 - ramp, 1.0, fract(x))) / count;
}
float boreRadius(float z) {
  if (z > -0.03) return mix(0.865, 0.905, smoothstep(-0.03, 0.0, z));
  if (z > -0.15) return 0.865 + 0.0035 * sin(z * 420.0);
  if (z > -0.40) return mix(0.865, 0.665, stairs((-0.15 - z) / 0.25, 5.0, 0.6));
  if (z > -0.58) return 0.665;
  if (z > -0.66) return mix(0.60, 0.665, smoothstep(-0.66, -0.58, z));
  if (z > -0.90) return mix(0.60, 0.49, stairs((-0.66 - z) / 0.24, 3.0, 0.5));
  return mix(0.56, 0.49, smoothstep(-1.06, -0.98, z));
}

// A abertura do diafragma é o que sobra entre nove discos que se afastam do
// centro. Negativo dentro da abertura.
const float BLADE_COUNT = 9.0;
const float BLADE_RADIUS = 0.42;
float irisOffset() { return mix(0.02, 0.385, uIris); }
float irisOpening(vec2 q) {
  float e = irisOffset(), d = -1e9;
  for (float i = 0.0; i < BLADE_COUNT; i++) {
    float a = i * 2.0 * PI / BLADE_COUNT;
    d = max(d, length(q - e * vec2(cos(a), sin(a))) - BLADE_RADIUS);
  }
  return d;
}

// A câmera inteira: devolve a distância até a peça mais próxima e o material dela.
vec2 scene(vec3 p) {
  float r = length(p.xy);
  float angle = atan(p.y, p.x);

  /* A lente */
  float barrel = tubeZ(p, 1.0, -1.55, 0.0, 0.025);
  barrel = max(barrel, min(boreRadius(p.z) - r, p.z + 1.32));        // o furo, até a parede do fundo
  vec2 hit = vec2(barrel, p.z < -1.28 && r < 0.6 ? GLOW : METAL);

  // O diafragma é uma placa fina. De longe basta saber a que distância está
  // o plano dela (para o traçado não passar direto); de perto entra o
  // recorte da abertura.
  if (r < 0.7) {
    float plate = abs(p.z + 0.95) - 0.006;
    if (plate < 0.2) plate = max(plate, -irisOpening(p.xy));
    hit = nearest(hit, vec2(plate, BLADES));
  }

  // Os anéis vestem o tubo por fora: são ocos, só existem do raio 0,97 para fora.
  float hollow = 0.97 - r;

  // Anel de foco, de borracha, com ranhuras que giram com ele.
  float ribs = 0.011 * smoothstep(-0.35, 0.35, sin((angle + uFocus + uRing) * 96.0));
  hit = nearest(hit, vec2(max(tubeZ(p, 1.04 + ribs, -0.98, -0.24, 0.012), hollow), RUBBER));

  // Anel de abertura, com recortes largos para os dedos.
  float scallops = 0.014 * smoothstep(0.1, 0.7, sin(angle * 20.0));
  hit = nearest(hit, vec2(max(tubeZ(p, 1.03 - scallops, -1.42, -1.07, 0.012), hollow), METAL));

  // Dois detalhes em metal claro: um filete perto da boca e a flange da base.
  hit = nearest(hit, vec2(max(tubeZ(p, 1.008, -0.205, -0.172, 0.004), hollow), SILVER));
  hit = nearest(hit, vec2(max(tubeZ(p, 1.11, -1.62, -1.50, 0.015), hollow), SILVER));

  /* O corpo */
  // Um bloco de pontas redondas, como o de uma câmera de filme: vai de
  // y = -1,12 a 1,30, com a frente em z = -1,66.
  vec3 b = p - vec3(-0.02, 0.09, -2.28);
  float shell = slab(b, vec2(1.68, 0.62), 0.34, 1.21, 0.035);

  // A empunhadura, à esquerda de quem olha: um volume em pé, um pouco mais
  // saliente em cima, com o rebaixo onde o dedo médio se apoia. Ela desce até
  // a base e é cortada rente a ela.
  vec3 g = p - vec3(-1.42, -0.14, -1.62);
  g.z -= 0.05 * g.y;
  float notch = (g.y - 0.60) / 0.11;
  float groove = 0.022 * exp(-notch * notch) * smoothstep(0.0, 0.3, g.z) * smoothstep(-0.30, -0.10, g.x);   // só na frente
  float grip = roundBox(g, vec3(0.28, 1.06, 0.42), 0.26) + groove;
  shell = max(blend(shell, grip, 0.12), -1.12 - p.y);

  // A tampa de cima e a base são de metal; o meio é revestido de couro
  // sintético, que fica um fio mais fundo. Esse degrau é a linha que separa
  // as três faixas.
  float wrap = smoothstep(1.085, 1.070, p.y) * smoothstep(-0.975, -0.960, p.y);
  shell += 0.010 * wrap;

  if (p.y > 1.16) {
    /* Em cima da tampa */
    // A corcova do visor: paredes retas embaixo, ombros caídos em cima, como
    // os de um prisma, e a quina da frente chanfrada. Na frente dela, a
    // plaquinha do nome, rebaixada.
    vec3 h = p - vec3(0.0, 1.50, -2.30);
    float hump = roundBox(h, vec3(0.56, 0.22, 0.56), 0.04);
    hump = max(hump, 0.7400 * abs(h.x) + 0.6727 * h.y - 0.4144);
    hump = max(hump, 0.7071 * (h.y + h.z) - 0.4525);
    float plaque = max(abs(h.x) - 0.36, abs(h.y + 0.055) - 0.105);
    hump += 0.012 * smoothstep(0.012, -0.004, plaque) * step(0.3, h.z);
    hit = nearest(hit, vec2(blend(shell, hump, 0.05), PLATE));

    // A sapata do flash, de metal claro: dois trilhos sobre uma chapa.
    if (p.y > 1.66 && abs(p.x) < 0.5) {
      vec2 q = vec2(abs(p.x), p.y - 1.72);
      float plate = max(q.x - 0.24, abs(q.y - 0.008) - 0.010);
      float wall = max(abs(q.x - 0.224) - 0.020, abs(q.y - 0.045) - 0.045);
      float lip = max(abs(q.x - 0.175) - 0.065, abs(q.y - 0.082) - 0.011);
      float shoe = max(min(plate, min(wall, lip)), abs(p.z + 2.44) - 0.24) - 0.004;
      hit = nearest(hit, vec2(shoe, SILVER));
    }

    // Botão de disparo, de metal claro, dentro do colar serrilhado.
    vec3 s = p - vec3(-1.36, 1.30, -2.06);
    hit = nearest(hit, vec2(tubeY(s - vec3(0.0, 0.045, 0.0), 0.185 + knurl(s, 0.185, 56.0), 0.045, 0.012), PLATE));
    hit = nearest(hit, vec2(tubeY(s - vec3(0.0, 0.122 - 0.03 * uButton, 0.0), 0.105, 0.042, 0.018), SILVER));

    // Três seletores serrilhados: um à esquerda da corcova, dois à direita.
    // O da esquerda e o maior da direita têm um degrau em cima.
    vec3 d1 = p - vec3(-0.86, 1.37, -2.32);
    hit = nearest(hit, vec2(tubeY(d1, 0.205 + knurl(d1, 0.205, 60.0), 0.07, 0.014), PLATE));
    hit = nearest(hit, vec2(tubeY(d1 - vec3(0.0, 0.078, 0.0), 0.155, 0.012, 0.006), PLATE));
    vec3 d2 = p - vec3(0.80, 1.35, -2.34);
    hit = nearest(hit, vec2(tubeY(d2, 0.165 + knurl(d2, 0.165, 48.0), 0.05, 0.012), PLATE));
    vec3 d3 = p - vec3(1.30, 1.375, -2.26);
    hit = nearest(hit, vec2(tubeY(d3, 0.25 + knurl(d3, 0.25, 72.0), 0.075, 0.014), PLATE));
    hit = nearest(hit, vec2(tubeY(d3 - vec3(0.0, 0.083, 0.0), 0.20, 0.012, 0.006), PLATE));
  } else {
    hit = nearest(hit, vec2(shell, wrap > 0.5 ? BODY : PLATE));
  }

  // Os olhais da alça: uma argola de metal claro de cada lado da tampa. O
  // "abs" desenha os dois lados de uma vez.
  if (p.y > 0.95 && p.y < 1.45 && abs(b.x) > 1.5) {
    vec3 l = vec3(abs(b.x) - 1.725, p.y - 1.19, p.z + 2.28);
    hit = nearest(hit, vec2(length(vec2(length(l.xy) - 0.062, l.z)) - 0.019, SILVER));
  }

  if (p.z > -1.8) {
    /* Na frente do corpo */
    // O assento da lente: um anel de metal entre a flange e o couro.
    hit = nearest(hit, vec2(max(tubeZ(p, 1.17, -1.72, -1.632, 0.014), hollow), METAL));

    if (p.x > 0.9) {
      // O botão de soltar a lente, embaixo, e uma tomada com tampa, em cima.
      vec3 f = p - vec3(1.20, -0.70, 0.0);
      hit = nearest(hit, vec2(tubeZ(f, 0.125, -1.74, -1.636, 0.012), METAL));
      hit = nearest(hit, vec2(tubeZ(f, 0.088, -1.74, -1.612, 0.020), RUBBER));
      vec3 k = p - vec3(1.22, 0.76, 0.0);
      hit = nearest(hit, vec2(tubeZ(k, 0.072, -1.74, -1.628, 0.010), METAL));
      hit = nearest(hit, vec2(tubeZ(k, 0.040, -1.74, -1.616, 0.008), SILVER));
    }

    // A janelinha da luz de foco, entre a lente e a empunhadura: um aro de
    // metal e uma gota de vidro.
    if (p.x < -0.6 && p.y > 0.6) {
      vec3 w = p - vec3(-0.93, 0.93, 0.0);
      hit = nearest(hit, vec2(max(tubeZ(w, 0.088, -1.74, -1.645, 0.008), 0.058 - length(w.xy)), METAL));
      hit = nearest(hit, vec2(length(w - vec3(0.0, 0.0, -1.735)) - 0.10, GLASS));
    }
  }

  return hit;
}

// Para que lado a superfície está virada num ponto: compara a distância em
// quatro vizinhos, nos cantos de um tetraedro. Escrito como laço, e com o
// limite somado a uZero, o navegador prepara a cena uma vez só aqui em vez de
// quatro. É isso que encurta a espera na primeira visita.
vec3 sceneNormal(vec3 p) {
  vec3 n = vec3(0.0);
  for (int i = 0; i < 4 + uZero; i++) {
    vec3 corner = 2.0 * vec3(float(((i + 3) >> 1) & 1), float((i >> 1) & 1), float(i & 1)) - 1.0;
    n += corner * scene(p + 0.0016 * corner).x;
  }
  return normalize(n);
}

float cornerShade(vec3 p, vec3 n) {
  float o = 0.0, w = 1.0;
  for (int i = 1; i <= 4; i++) {
    float h = 0.045 * float(i);
    o += (h - scene(p + n * h).x) * w;
    w *= 0.6;
  }
  return clamp(1.0 - 1.8 * o, 0.0, 1.0);
}

/* ---------- O estúdio ---------- */

// Uma luz retangular vista no reflexo: 1 dentro, 0 fora, com borda macia.
float softbox(vec3 r, vec3 dir, vec3 right, vec2 halfSize, float soft) {
  float facing = dot(r, dir);
  if (facing <= 0.0) return 0.0;
  vec3 up = cross(dir, right);
  vec2 q = vec2(dot(r, right), dot(r, up)) / facing;
  return smoothstep(halfSize.x + soft, halfSize.x - soft, abs(q.x)) * smoothstep(halfSize.y + soft, halfSize.y - soft, abs(q.y));
}

// O que um material liso reflete: uma luz grande no alto à esquerda, uma
// faixa estreita à direita e uma luz de cima. O resto é sala escura.
float studio(vec3 r, float soft) {
  float key = softbox(r, normalize(vec3(-0.50, 0.52, 0.69)), normalize(vec3(0.81, 0.0, 0.59)), vec2(0.42, 0.30), soft);
  float strip = softbox(r, normalize(vec3(0.74, 0.08, 0.67)), normalize(vec3(0.67, 0.0, -0.74)), vec2(0.07, 0.62), soft);
  float overhead = softbox(r, normalize(vec3(0.0, 0.94, 0.34)), vec3(1.0, 0.0, 0.0), vec2(0.9, 0.26), soft);
  return 0.015 + 2.3 * key + 2.8 * strip + 1.1 * overhead;
}

// Um número ao acaso para cada ponto: sempre o mesmo para o mesmo ponto.
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

// O couro sintético é feito de bolinhas baixas e irregulares. Para um ponto
// da superfície, devolve para que lado fica o meio da bolinha mais próxima
// (x, y) e o quadrado da distância até ele (z).
const float PEBBLES = 46.0;     // bolinhas por unidade de comprimento
vec3 pebble(vec2 uv) {
  vec2 cell = floor(uv), f = fract(uv);
  vec3 best = vec3(0.0, 0.0, 8.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 o = vec2(float(i), float(j));
      vec2 toMiddle = o + 0.5 + 0.7 * (vec2(hash(cell + o), hash(cell + o + 19.19)) - 0.5) - f;
      float d = dot(toMiddle, toMiddle);
      if (d < best.z) best = vec3(toMiddle, d);
    }
  }
  return best;
}

/* ---------- Materiais ---------- */

const vec3 KEY_DIR = vec3(-0.50, 0.62, 0.60);     // a luz principal
const vec3 RIM_DIR = vec3(0.78, 0.30, -0.55);     // luz de contorno, por trás à direita
const vec3 RIM2_DIR = vec3(-0.86, 0.10, -0.50);   // outra, mais fraca, por trás à esquerda

// A sombra macia que o tubo da lente faz no corpo, com a luz principal vinda
// do alto, à esquerda: 0 na luz, 1 no meio da sombra. Para um ponto do corpo,
// segue o caminho até a luz e vê se ele atravessa o tubo.
float lensShadow(vec3 p) {
  vec3 toLight = toCameraDir(normalize(KEY_DIR));
  float a = dot(toLight.xy, toLight.xy);
  float t = -dot(p.xy, toLight.xy) / a;                 // onde o caminho passa mais perto do eixo da lente
  if (t <= 0.0) return 0.0;
  float miss = length(p.xy + t * toLight.xy);           // a que distância do eixo ele passa
  float soft = 0.05 + 0.07 * t;                         // quanto mais longe do tubo, mais macia a borda
  float halfChord = sqrt(max(1.04 * 1.04 - miss * miss, 0.0) / a);
  float entry = p.z + (t - halfChord) * toLight.z;      // a profundidade em que ele entra no tubo
  return smoothstep(1.04 + soft, 1.04 - soft, miss) * smoothstep(0.3, -0.2, entry);
}

// As lâminas ficam empilhadas em roda: cada uma por cima da seguinte.
vec3 bladesColor(vec2 q, vec3 nWorld, vec3 view) {
  float e = irisOffset();
  float topBlade = -1.0, covered = 0.0;
  for (float i = 0.0; i < BLADE_COUNT; i++) {
    float a = i * 2.0 * PI / BLADE_COUNT, prev = (i - 1.0) * 2.0 * PI / BLADE_COUNT;
    bool here = length(q - e * vec2(cos(a), sin(a))) >= BLADE_RADIUS;
    bool above = length(q - e * vec2(cos(prev), sin(prev))) >= BLADE_RADIUS;
    if (here) covered += 1.0;
    if (here && !above) topBlade = i;
  }
  if (topBlade < 0.0) topBlade = floor(mod(atan(q.y, q.x) / (2.0 * PI) * BLADE_COUNT + BLADE_COUNT, BLADE_COUNT));

  float a = topBlade * 2.0 * PI / BLADE_COUNT, prev = (topBlade - 1.0) * 2.0 * PI / BLADE_COUNT;
  float ownEdge = length(q - e * vec2(cos(a), sin(a))) - BLADE_RADIUS;            // perto de 0 na beira da lâmina
  float underEdge = BLADE_RADIUS - length(q - e * vec2(cos(prev), sin(prev)));    // perto de 0 debaixo da vizinha

  // Cada lâmina está um pouco inclinada, então pega a luz de um jeito.
  vec3 tilt = normalize(nWorld + 0.22 * toWorldDir(vec3(cos(a + 1.2), sin(a + 1.2), 0.0)));
  float sheen = pow(max(dot(tilt, normalize(normalize(KEY_DIR) + view)), 0.0), 18.0);
  vec3 c = vec3(0.018) + vec3(0.11, 0.115, 0.125) * sheen + vec3(0.03) * max(dot(tilt, normalize(KEY_DIR)), 0.0);
  c *= mix(0.25, 1.0, smoothstep(0.0, 0.07, underEdge));                // a sombra da lâmina de cima
  c += vec3(0.16) * smoothstep(0.012, 0.0, ownEdge);                    // o fio de luz na beira
  c += uLight * 0.10 * smoothstep(0.10, 0.0, ownEdge);                  // a cor da luz lambendo a beira
  return c;
}

// A tinta das inscrições: branca, ou o vermelho do "UI" do nome. Onde a imagem
// tem vermelho sem verde, a letra é vermelha.
vec3 inkColor(vec2 ink) {
  return mix(vec3(0.95, 0.07, 0.03), vec3(0.78, 0.77, 0.74), ink.g / max(ink.r, 0.001));
}

vec3 surfaceColor(vec3 p, vec3 n, float material, vec3 rayDir) {
  vec3 nWorld = toWorldDir(n);
  vec3 view = -toWorldDir(rayDir);
  float r = length(p.xy);

  if (material == GLOW) return uLight * (0.86 + 0.20 * exp(-r * r * 5.0));
  if (material == BLADES) return bladesColor(p.xy, nWorld, view);

  float shade = cornerShade(p, n);
  vec3 key = normalize(KEY_DIR);
  float grazing = pow(1.0 - max(dot(nWorld, view), 0.0), 3.0);
  float rim = grazing * (0.25 + max(dot(nWorld, normalize(RIM_DIR)), 0.0) + 0.5 * max(dot(nWorld, normalize(RIM2_DIR)), 0.0));

  if (material == SILVER) {
    vec3 c = vec3(0.86, 0.88, 0.92) * studio(reflect(-view, nWorld), 0.10) * 0.55;
    c += vec3(0.55) * rim;
    return c * mix(0.3, 1.0, shade);
  }

  // A janelinha de vidro: quase preta, com as luzes do estúdio por cima.
  if (material == GLASS) {
    vec3 c = vec3(0.004, 0.005, 0.007) + vec3(0.75, 0.85, 1.0) * studio(reflect(-view, nWorld), 0.08) * (0.10 + 0.6 * grazing);
    return c * mix(0.4, 1.0, shade);
  }

  // O couro sintético do corpo: cada bolinha inclina a superfície para fora
  // do seu meio e, por isso, pega a luz de um jeito. O desenho das bolinhas é
  // projetado de frente e de lado, e as duas projeções se misturam nas pontas
  // redondas. Com a câmera pequena na tela, o relevo some aos poucos.
  float valley = 1.0;
  if (material == BODY) {
    float relief = smoothstep(1.5, 3.5, uScale / PEBBLES);
    vec3 front = pebble(p.xy * PEBBLES), side = pebble(p.zy * PEBBLES);
    float dome = 1.0 - smoothstep(0.06, 0.30, front.z), domeSide = 1.0 - smoothstep(0.06, 0.30, side.z);
    float wFront = n.z * n.z, wSide = n.x * n.x, total = wFront + wSide + 1e-4;
    vec3 slope = (vec3(front.xy, 0.0) * dome * wFront + vec3(0.0, side.y, side.x) * domeSide * wSide) / total;
    nWorld = normalize(nWorld - 0.9 * relief * toWorldDir(slope));
    valley = mix(1.0, 0.72 + 0.28 * (dome * wFront + domeSide * wSide) / total, relief);
  }

  float diffuse = max(dot(nWorld, key), 0.0);
  vec3 halfway = normalize(key + view);
  float albedo = 0.026, gloss = 52.0, shine = 0.55, rimGain = 0.50, mirror = 0.045;
  if (material == BODY) { albedo = 0.021 * valley; gloss = 22.0; shine = 0.13 * valley; rimGain = 0.30; mirror = 0.0; }
  if (material == RUBBER) { albedo = 0.016; gloss = 9.0; shine = 0.07; rimGain = 0.28; mirror = 0.0; }
  if (material == PLATE) { albedo = 0.068; gloss = 46.0; shine = 0.55; rimGain = 0.50; mirror = 0.10; }

  // O tubo da lente faz sombra no corpo. A lente inteira cabe no raio 1,125:
  // dali para fora, tudo é corpo.
  float lit = r > 1.125 ? 1.0 - lensShadow(p) : 1.0;

  vec3 c = vec3(albedo) * (0.10 + 1.6 * diffuse * mix(0.5, 1.0, lit));
  c += vec3(shine) * pow(max(dot(nWorld, halfway), 0.0), gloss) * mix(0.3, 1.0, lit);
  c += vec3(0.90, 0.94, 1.0) * rimGain * rim;
  c += vec3(mirror) * studio(reflect(-view, nWorld), 0.22);

  // A inscrição branca do anel da frente.
  if (material == METAL && p.z > -0.02 && r > 0.905 && r < 0.99 && n.z > 0.6) {
    float across = 1.0 - (r - 0.915) / 0.066;
    // O anel gira com a rodinha do mouse, e as inscrições giram com ele.
    vec2 uv = vec2(fract((atan(p.x, p.y) - uRing) / (2.0 * PI)), 0.5 * clamp(across, 0.0, 1.0));
    vec2 ink = texture(uEngraving, uv).rg * step(0.0, across) * step(across, 1.0);
    c = mix(c, inkColor(ink) * (0.30 + 0.9 * diffuse), ink.r);
  }
  // O nome gravado na plaquinha da corcova, como a marca numa câmera.
  vec2 label = (p.xy - vec2(-0.28, 1.375)) / vec2(0.56, 0.14);
  if (material == PLATE && n.z > 0.8 && abs(p.z + 1.75) < 0.03 && label.x > 0.0 && label.x < 1.0 && label.y > 0.0 && label.y < 1.0) {
    vec2 ink = texture(uEngraving, vec2(label.x * 0.046875, 1.0 - 0.5 * label.y)).rg;   // o nome ocupa os primeiros 192 pontos da faixa de baixo
    c = mix(c, inkColor(ink) * (0.30 + 0.9 * diffuse), ink.r);
  }
  // E os tracinhos da escala, pintados no anel de abertura.
  if (material == METAL && p.z < -1.07 && p.z > -1.16 && r > 1.0) {
    float tick = smoothstep(0.42, 0.47, abs(fract(atan(p.y, p.x) / (2.0 * PI) * 40.0) - 0.5));
    c = mix(c, vec3(0.62) * (0.30 + 0.9 * diffuse), tick * step(-1.13, p.z));
  }
  return c * mix(0.25, 1.0, shade);
}

/* ---------- O vidro ---------- */

// Onde o raio encontra uma calota de vidro (um pedaço de esfera). Devolve a
// distância, ou -1 se não encontra.
float glassHit(vec3 ro, vec3 rd, vec3 center, float radius, float aperture, bool convex) {
  vec3 oc = ro - center;
  float b = dot(oc, rd), disc = b * b - (dot(oc, oc) - radius * radius);
  if (disc < 0.0) return -1.0;
  float t = convex ? -b - sqrt(disc) : -b + sqrt(disc);
  vec3 p = ro + rd * t;
  return t > 0.0 && length(p.xy) < aperture ? t : -1.0;
}

// O reflexo das luzes numa face de vidro, com a cor do tratamento.
vec3 glassReflection(vec3 ro, vec3 rd, vec3 center, float radius, float aperture, bool convex, vec3 tint, float limit) {
  float t = glassHit(ro, rd, center, radius, aperture, convex);
  if (t < 0.0 || t > limit) return vec3(0.0);
  vec3 n = normalize(ro + rd * t - center) * (convex ? 1.0 : -1.0);
  float facing = max(dot(n, -rd), 0.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
  return tint * fresnel * studio(toWorldDir(reflect(rd, n)), 0.035);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - uCenter) / uScale;
  vec3 eye = vec3(0.0, 0.0, EYE);
  vec3 ray = normalize(vec3(uv, 0.0) - eye);

  // Só interessa o que passa perto da câmera: ela cabe inteira, em qualquer
  // giro, numa esfera de raio 2,45 em volta do meio do corpo.
  vec3 toMiddle = eye - vec3(0.0, 0.1, -1.75);
  float b = dot(toMiddle, ray), disc = b * b - (dot(toMiddle, toMiddle) - 6.0);
  if (disc < 0.0) { outColor = vec4(0.0); return; }

  // Daqui em diante tudo é calculado no espaço da câmera.
  vec3 ro = toCamera(eye), rd = toCameraDir(ray);
  float t = max(-b - sqrt(disc), 0.0), end = -b + sqrt(disc);
  float closest = 1e9, tClosest = t, materialClosest = 0.0;
  vec2 hit = vec2(1e9, 0.0);
  bool found = false;
  for (int i = 0; i < 150; i++) {
    hit = scene(ro + rd * t);
    if (hit.x < closest) { closest = hit.x; tClosest = t; materialClosest = hit.y; }
    if (hit.x < 0.0014) { found = true; break; }
    t += hit.x * 0.7;
    if (t > end) break;
  }

  float pixel = 1.0 / uScale;            // o tamanho de um ponto da tela na boca da lente
  float coverage = found ? 1.0 : 1.0 - smoothstep(0.0, pixel * 1.5, closest);
  if (coverage <= 0.0) { outColor = vec4(0.0); return; }
  // Sem encostar, vale o ponto em que o raio passou mais rente; o material
  // dele foi guardado no caminho, sem consultar a cena de novo.
  if (!found) { t = tClosest; hit.y = materialClosest; }

  vec3 p = ro + rd * t;
  vec3 c = surfaceColor(p, sceneNormal(p), hit.y, rd);

  // O raio que entra pela boca da lente atravessa o vidro: o que está atrás
  // escurece um pouco e ganha por cima os reflexos de três faces, cada uma
  // com a cor do seu tratamento.
  float front = glassHit(ro, rd, vec3(0.0, 0.0, -2.06), 1.767, 0.665, true);
  if (front > 0.0 && front < t) {
    c *= vec3(0.86, 0.90, 0.93);
    c += glassReflection(ro, rd, vec3(0.0, 0.0, -2.06), 1.767, 0.665, true, vec3(0.70, 0.86, 1.0), t);
    c += glassReflection(ro, rd, vec3(0.0, 0.0, 1.35), 1.95, 0.62, false, vec3(0.95, 0.35, 0.80) * 0.9, t);
    c += glassReflection(ro, rd, vec3(0.0, 0.0, -1.62), 0.98, 0.50, true, vec3(0.35, 0.95, 0.55) * 0.8, t);
  }

  c = c / (1.0 + 0.6 * c);                  // comprime os brilhos fortes
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  c += (hash(gl_FragCoord.xy) - 0.5) / 255.0;   // um grão mínimo evita faixas no escuro
  outColor = vec4(c * coverage, coverage);
}`
