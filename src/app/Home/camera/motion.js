/*
 * O movimento da lente, comum aos dois desenhos da câmera: o de três
 * dimensões (createCamera.js) e o de duas, feito só do diafragma por cima da
 * foto (createFlatLens.js), para aparelhos sem placa de vídeo. Os dois abrem,
 * fecham, trocam de cor e disparam do mesmo jeito.
 */

// As cores da luz atrás do diafragma, na ordem em que aparecem.
export const LIGHTS = ['#2447d8', '#e5432d', '#1f8f5f', '#f1eee7']

export const BREATH_SECONDS = 9 // um ciclo de abrir e fechar
export const START_SECONDS = BREATH_SECONDS * 0.22 // onde o ciclo começa: o mesmo instante da foto parada
export const SHOT_SECONDS = 1.3 // um disparo inteiro: fecha, reabre bem aberto e volta ao ciclo
export const IDLE_AFTER_SECONDS = 2.6 // ponteiro parado por esse tempo: a câmera volta a passear

// O diafragma num disparo: fecha num estalo, reabre bem aberto para mostrar a
// cor nova e só depois volta para onde o ciclo está.
const SHUT = 1.18
const WIDE = 0.02

export function ease(x) {
  return x * x * (3 - 2 * x)
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

// A cor em hexadecimal vira luz: os desenhos trabalham com luz e só no fim
// convertem para a tela, então a conta é desfeita aqui.
export function toLight(hex) {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  return channels.map((value) => Math.pow(value, 2.2) * 1.25)
}

// Quanto o diafragma está fechado no ciclo sozinho: 0 aberto, 1 fechado.
export function breath(seconds) {
  return ease(0.5 - 0.5 * Math.cos((2 * Math.PI * seconds) / BREATH_SECONDS))
}

// O diafragma do ciclo, de 0,06 (aberto) a 0,88 (quase fechado).
export function cycleIris(seconds) {
  return 0.06 + 0.82 * breath(seconds)
}

// Quantas fechadas do ciclo já passaram: a luz troca a cada uma, no meio da
// fechada, quando não dá para ver.
export function breathsUntil(seconds) {
  return Math.floor(seconds / BREATH_SECONDS + 0.5)
}

// A "pupila": com o ponteiro perto da lente, o diafragma fecha um pouco.
// "distance" é a distância do ponteiro ao centro da lente, em raios da lente.
// Logo depois de um disparo ela sai de cena e volta aos poucos.
export function withPupil(iris, distance, shot) {
  const near = 1 - clamp((distance - 0.8) / 1.6, 0, 1)
  const comeback = shot >= 0 ? ease(clamp((shot - 0.85) / 0.45, 0, 1)) : 1
  return Math.min(0.94, iris + 0.3 * ease(near) * comeback)
}

export function shotIris(seconds, cycle) {
  if (seconds < 0.09) return cycle + (SHUT - cycle) * ease(seconds / 0.09)
  if (seconds < 0.2) return SHUT
  if (seconds < 0.45) return SHUT + (WIDE - SHUT) * ease((seconds - 0.2) / 0.25)
  if (seconds < 0.85) return WIDE
  return WIDE + (cycle - WIDE) * ease(Math.min(1, (seconds - 0.85) / 0.45))
}

// O afundar do botão de disparo, de 0 a 1.
export function shotButton(seconds) {
  return ease(clamp(seconds / 0.06, 0, 1)) * (1 - ease(clamp((seconds - 0.16) / 0.2, 0, 1)))
}
