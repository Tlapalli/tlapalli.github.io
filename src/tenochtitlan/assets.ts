// What examples/tenochtitlan/game.ollin declares in the engine repo, loaded by hand from public/games/tenochtitlan/
// (the site has no .ollin plugin), with progress for the loading bar.
import { Audio, loadTilemap, Renderer, withProgress, type Atlas, type Font, type Game, type TilemapAsset } from '@tlapalli/ollin'
import { href } from '../href'

const url = (file: string) => href(`/games/tenochtitlan/${file}`)
const grid = (file: string, w: number, h: number) => [url(file), { frameWidth: w, frameHeight: h }] as const

const load = (game: Game, onProgress: (done: number, total: number) => void) => {
  const renderer = game.get(Renderer)
  return withProgress(
    [
      renderer.loadTextures({
        tiles: grid('tiles.png', 16, 16),
        soldier: grid('soldier.png', 32, 32),
        crossbow: grid('crossbowman.png', 32, 32),
        dog: grid('dog.png', 32, 24),
        captain: grid('captain.png', 64, 64),
        dummy: grid('dummy.png', 16, 32),
        fire: grid('fire.png', 16, 16),
        sky: url('sky.png'),
        volcanoes: url('volcanoes.png'),
        lake: url('lake.png'),
        city: url('city.png'),
        panel: url('panel.png'),
        heart: url('heart.png'),
        cacao: url('cacao.png'),
        gold: url('gold.png'),
        basket: url('basket.png'),
        dart: url('dart.png'),
        bolt: url('bolt.png'),
        canoe: url('canoe.png'),
        spark: [url('spark.png'), { filter: 'linear' }],
      }),
      renderer.loadAtlas(url('hero.json')),
      game.get(Audio).loadSounds({
        swing: url('swing.wav'),
        hit: url('hit.wav'),
        break: url('break.wav'),
        jump: url('jump.wav'),
        hurt: url('hurt.wav'),
        pickup: url('pickup.wav'),
        throw: url('throw.wav'),
        twang: url('bolt.wav'),
        splash: url('splash.wav'),
        bark: url('bark.wav'),
        conch: url('conch.wav'),
        drum: url('drum.wav'),
        start: url('start.wav'),
      }),
      renderer.loadFont({ family: 'ui-monospace, monospace', size: 48, weight: 'bold' }),
      loadTilemap(game, url('arrival.tmj')),
      loadTilemap(game, url('toxcatl.tmj')),
      loadTilemap(game, url('uprising.tmj')),
      loadTilemap(game, url('night.tmj')),
    ],
    onProgress,
  )
}

type Loaded = Awaited<ReturnType<typeof load>>
export type Assets = Loaded[0] & Loaded[2] & { hero: Atlas; ui: Font; arrival: TilemapAsset; toxcatl: TilemapAsset; uprising: TilemapAsset; night: TilemapAsset }

/** Filled by `loadAssets`; import the scenes only after it resolves (they read assets at module level). */
export let assets: Assets

export async function loadAssets(game: Game, onProgress: (done: number, total: number) => void) {
  const [textures, hero, sounds, ui, arrival, toxcatl, uprising, night] = await load(game, onProgress)
  assets = { ...textures, ...sounds, hero, ui, arrival, toxcatl, uprising, night }
}
