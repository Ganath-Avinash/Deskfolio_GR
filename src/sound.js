import keyClick from './assets/keyeffect.mp3'
import tune from './assets/music.mp3'

// Chrome needs a moment to wake its audio, and a sound started too early loses its beginning.
// So the very first sound waits a little. Every one after that is instant.
const WAKE = 350
let awake = false
const wake = () => {
  if (awake) return Promise.resolve()
  awake = true
  return new Promise((done) => setTimeout(done, WAKE))
}

let key
export async function clickKey() {
  key ??= new Audio(keyClick)
  key.load()
  await wake()
  key.play().catch(() => {})
}

let music
let wanted = false
// Resolves to false if the browser would not play it.
export async function playMusic(on) {
  wanted = on
  if (!on) {
    music?.pause()
    if (music) music.currentTime = 0
    return true
  }
  if (!music) {
    music = new Audio(tune)
    music.loop = true
    music.volume = 0.5
  }
  await wake()
  if (!wanted) return true
  return music.play().then(() => true, () => !wanted)
}
