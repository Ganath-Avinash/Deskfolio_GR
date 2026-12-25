import plain from './assets/desk-plain.webp'
import plainFabric from './assets/desk-plain-fabric.webp'
import objectKeyboard from './assets/object-keyboard.webp'
import objectCoffeeMug from './assets/object-coffee-mug.webp'
import objectPen from './assets/object-pen.webp'
import objectPencil from './assets/object-pencil.webp'
import objectRuler from './assets/object-ruler.webp'
import objectTablet from './assets/object-tablet.webp'
import objectGlasses from './assets/object-glasses.webp'
import objectLamp from './assets/object-lamp.webp'
import objectPlayer from './assets/object-player.webp'
import objectPlant from './assets/object-plant.webp'
import keycap from './assets/sticker-keycap.webp'
import coffee from './assets/sticker-coffee.webp'
import camera from './assets/sticker-camera.webp'
import headphones from './assets/sticker-headphones.webp'
import compass from './assets/sticker-compass.webp'
import code from './assets/sticker-code.webp'

// The same pictures, already out of focus. Fading to these is much lighter than blurring live.
const softFiles = import.meta.glob('./assets/soft/*.webp', { eager: true, import: 'default' })
const soft = (name) => softFiles[`./assets/soft/${name}.webp`]

const shadowFiles = import.meta.glob('./assets/shadows/*.webp', { eager: true, import: 'default' })
const shadow = (name, kind) => shadowFiles[`./assets/shadows/${name}-${kind}.webp`]

export const desk = { image: plain, fabric: plainFabric, soft: soft('desk-plain'), softFabric: soft('desk-plain-fabric'), own: '#2b2c2e' }

// Position and width are percentages of the desk, turn is in degrees.
// tall is how far the object stands off the desk, which sets how long its shadow is.
export const objects = [
  { name: 'keyboard', image: objectKeyboard, left: 1, top: -7, width: 31, turn: 20, tall: 10 },
  { name: 'coffee-mug', image: objectCoffeeMug, left: 10, top: 41, width: 13.5, turn: 28, tall: 15 },
  { name: 'pen', image: objectPen, left: 24.5, top: 46, width: 3.8, turn: 4, tall: 5 },
  { name: 'pencil', image: objectPencil, left: 27.8, top: 45, width: 3.2, turn: 2, tall: 4 },
  { name: 'ruler', image: objectRuler, left: 30.4, top: 46, width: 4.4, turn: 6, tall: 3 },
  { name: 'tablet', image: objectTablet, left: 5.5, top: 77, width: 16, turn: -10, tall: 6 },
  { name: 'glasses', image: objectGlasses, left: 22.6, top: 82, width: 13, turn: -10, tall: 6 },
  { name: 'lamp', image: objectLamp, left: 82, top: 9.2, width: 28, turn: -75, tall: 30 },
  { name: 'player', image: objectPlayer, left: 86, top: 50, width: 6.6, turn: 12, tall: 8 },
  { name: 'plant', image: objectPlant, left: 84.5, top: 72, width: 12.5, turn: 0, tall: 20 },
].map((o) => ({ ...o, soft: soft(`object-${o.name}`), shadows: ['far', 'near'].map((kind) => shadow(o.name, kind)) }))

// The first mat is the photograph untouched. The others dye the fabric.
export const mats = [
  { name: 'Original', value: null },
  { name: 'Navy', value: '#26364f' },
  { name: 'Petrol', value: '#1f444b' },
  { name: 'Forest', value: '#2c4635' },
  { name: 'Olive', value: '#50523a' },
  { name: 'Oxblood', value: '#5b2a2d' },
  { name: 'Rust', value: '#7c4429' },
  { name: 'Saddle', value: '#8a5f3e' },
  { name: 'Slate', value: '#55616d' },
  { name: 'Stone', value: '#8b8577' },
]

export const covers = [
  { name: 'Forest', value: '#2f4835' },
  { name: 'Olive', value: '#4a4b2f' },
  { name: 'Petrol', value: '#1d434c' },
  { name: 'Navy', value: '#22324f' },
  { name: 'Slate', value: '#46525e' },
  { name: 'Charcoal', value: '#2f3135' },
  { name: 'Aubergine', value: '#432c3f' },
  { name: 'Oxblood', value: '#5e272c' },
  { name: 'Rust', value: '#74391f' },
  { name: 'Espresso', value: '#40302a' },
]

export const inks = [
  { name: 'Yellow', value: '#f2cf4a' },
  { name: 'Orange', value: '#f0a35e' },
  { name: 'Green', value: '#9fce8b' },
  { name: 'Blue', value: '#93bde0' },
  { name: 'Pink', value: '#eba3ad' },
  { name: 'Grey', value: '#bdbab2' },
]
export const tips = [{ name: 'Broad', width: 18 }, { name: 'Medium', width: 11 }, { name: 'Fine', width: 4 }]

export const stickers = [
  { name: 'Code badge', image: code }, { name: 'Keycap', image: keycap }, { name: 'Coffee', image: coffee },
  { name: 'Compass', image: compass }, { name: 'Camera', image: camera }, { name: 'Headphones', image: headphones },
]
