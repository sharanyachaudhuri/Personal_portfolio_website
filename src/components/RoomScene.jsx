import { useState } from 'react'

// Two fully self-contained illustrations (room + lighting + character all
// baked in, same camera angle) — the whole interaction is just crossfading
// between them.
// import.meta.env.BASE_URL mirrors Vite's `base` config so these resolve
// correctly whether served from the domain root (dev) or a subpath (GitHub Pages).
const NIGHT_SRC = `${import.meta.env.BASE_URL}night-sleeping.jpg`
const DAY_SRC = `${import.meta.env.BASE_URL}day-working.png`

const CROSSFADE_MS = 1800
// Ease-out-quint — a slow-settling curve that reads as more deliberate than
// linear ease-in-out.
const CROSSFADE_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'
// The two scenes differ a lot (character pose, lighting), so a plain opacity
// fade "ghosts" — both are briefly visible on top of each other. Pairing the
// fade with a synced blur+scale hides that: the outgoing scene softens and
// grows slightly as it fades, the incoming one starts soft and settles into
// focus, so the midpoint reads as an intentional soft-focus dissolve.
const CROSSFADE_BLUR_PX = 0
const CROSSFADE_SCALE = 1.035

// Ambient overlay positions — percentages relative to this container (which
// is sized off the base image), so they stay put on the artwork at any
// viewport width. Nudge these once rendered against the real images.
// The lamp is the room's only real light source, so switching it off dims
// the whole scene rather than just the shade itself.
const LAMP_OFF_TINT = 'rgba(10, 18, 46, 0.6)'
// Covers the whole lamp (shade + pole + base) so it's easy to click.
const LAMP_CLICK_SPOT = { top: '41%', left: '41%', width: '9%', height: '14%' }
// Soft-edged window over her upper chest/torso in night-sleeping.jpg — this is
// the only region that "breathes". Expressed the same way as the other spots
// (top/left/width/height, %) so it's easy to nudge; converted below into a
// radial-gradient mask (opaque center, fading to transparent at the edges)
// instead of a hard clip-path, so the scale pulse has no visible seam.
const BREATH_SPOT = { top: '38%', left: '24%', width: '16%', height: '40%' }

function boxToMaskImage({ top, left, width, height }) {
  const t = parseFloat(top)
  const l = parseFloat(left)
  const w = parseFloat(width)
  const h = parseFloat(height)
  const centerX = l + w / 2
  const centerY = t + h / 2
  return `radial-gradient(ellipse ${w / 2}% ${h / 2}% at ${centerX}% ${centerY}%, white 0%, white 40%, transparent 100%)`
}

const BREATH_MASK_IMAGE = boxToMaskImage(BREATH_SPOT)

// Same technique for the candle's flame on the desk — present at the same
// spot in both scenes. Nudge once rendered against the real images.
const CANDLE_FLAME_SPOT = { top: '50%', left: '80%', width: '3%', height: '5%' }
const CANDLE_FLAME_MASK_IMAGE = boxToMaskImage(CANDLE_FLAME_SPOT)

// Same technique for the tall standing plant's leaves, next to the desk —
// present at the same spot in both scenes. Nudge once rendered against the
// real images.
const PLANT_SPOT = { top: '41%', left: '89%', width: '9%', height: '25%' }
const PLANT_MASK_IMAGE = boxToMaskImage(PLANT_SPOT)
// The sway image spans the whole scene (so the mask can reveal any part of
// it), so the rotation pivot has to be expressed in that same whole-image
// coordinate space — the bottom-center of PLANT_SPOT, i.e. where the stems
// meet the pot/soil — rather than the CSS `bottom`/`center` keywords, which
// would pivot around the bottom-center of the entire scene instead. This is
// a standing plant (base fixed, leaves sway up top), unlike a hanging vine
// (fixed at the top, swaying below), so the pivot is at the bottom, not top.
function boxToBottomCenterOrigin({ top, left, width, height }) {
  const t = parseFloat(top)
  const l = parseFloat(left)
  const w = parseFloat(width)
  const h = parseFloat(height)
  return `${l + w / 2}% ${t + h}%`
}

const PLANT_SWAY_ORIGIN = boxToBottomCenterOrigin(PLANT_SPOT)

// Click hotspot follows the character — over her in bed for the night scene,
// over her at the desk for the day scene — so the click target tracks
// wherever she actually is instead of covering the whole illustration.
// Nudge these once rendered against the real images.
const SLEEP_HOTSPOT = { top: '41%', left: '26%', width: '12%', height: '14%' }
const DESK_HOTSPOT = { top: '39%', left: '65%', width: '9%', height: '10%' }

function RoomScene() {
  const [isAwake, setIsAwake] = useState(false)
  const [isLampOn, setIsLampOn] = useState(true)

  const handleToggle = () => {
    setIsAwake((awake) => !awake)
  }

  const handleLampToggle = (event) => {
    event.stopPropagation()
    setIsLampOn((on) => !on)
  }

  const hotspot = isAwake ? DESK_HOTSPOT : SLEEP_HOTSPOT

  return (
    <section aria-label="Cozy bedroom scene" className="relative w-full overflow-hidden">
      {/* Sizing spacer: an <img> in normal flow drives the container's
          height off the artwork's own aspect ratio. Both scenes share the
          same composition, so either could drive this. */}
      <img src={NIGHT_SRC} alt="" aria-hidden="true" className="block w-full h-auto opacity-0" draggable={false} />

      <img
        src={NIGHT_SRC}
        alt="Illustrated cozy bedroom at night, character asleep in bed"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        style={{
          opacity: isAwake ? 0 : 1,
          filter: `blur(${isAwake ? CROSSFADE_BLUR_PX : 0}px)`,
          transform: `scale(${isAwake ? CROSSFADE_SCALE : 1})`,
          transition: `opacity ${CROSSFADE_MS}ms ${CROSSFADE_EASING}, filter ${CROSSFADE_MS}ms ${CROSSFADE_EASING}, transform ${CROSSFADE_MS}ms ${CROSSFADE_EASING}`,
        }}
        draggable={false}
      />
      <img
        src={DAY_SRC}
        alt="Illustrated cozy bedroom in daytime, character working at the desk"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        style={{
          opacity: isAwake ? 1 : 0,
          filter: `blur(${isAwake ? 0 : CROSSFADE_BLUR_PX}px)`,
          transform: `scale(${isAwake ? 1 : CROSSFADE_SCALE})`,
          transition: `opacity ${CROSSFADE_MS}ms ${CROSSFADE_EASING}, filter ${CROSSFADE_MS}ms ${CROSSFADE_EASING}, transform ${CROSSFADE_MS}ms ${CROSSFADE_EASING}`,
        }}
        draggable={false}
      />

      {/* Breathing patch first, so the lamp's dark-tint overlay (below) still
          dims it consistently with the rest of the room when off. */}
      {!isAwake && (
        <img
          src={NIGHT_SRC}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none breathe-pulse"
          style={{
            maskImage: BREATH_MASK_IMAGE,
            WebkitMaskImage: BREATH_MASK_IMAGE,
          }}
        />
      )}

      {!isAwake && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: LAMP_OFF_TINT,
            opacity: isLampOn ? 0 : 1,
            transition: 'opacity 500ms ease-in-out',
          }}
        />
      )}

      {/* Candle flame — rendered after the lamp's dark-tint so it stays lit
          even when the room dims; it's an independent light source. Two
          animations (different durations, on different properties) desync
          over time so the flicker doesn't feel like a single mechanical loop. */}
      <img
        src={isAwake ? DAY_SRC : NIGHT_SRC}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none candle-flame-flicker"
        style={{
          maskImage: CANDLE_FLAME_MASK_IMAGE,
          WebkitMaskImage: CANDLE_FLAME_MASK_IMAGE,
        }}
      />

      {!isAwake && (
        <button
          type="button"
          onClick={handleLampToggle}
          aria-label={isLampOn ? 'Turn off the bedside lamp' : 'Turn on the bedside lamp'}
          className="absolute cursor-pointer border-0 bg-transparent p-0"
          style={{
            top: LAMP_CLICK_SPOT.top,
            left: LAMP_CLICK_SPOT.left,
            width: LAMP_CLICK_SPOT.width,
            height: LAMP_CLICK_SPOT.height,
          }}
        />
      )}

      {/* Pivot from the bottom, where the stems meet the pot, so it sways
          like a standing plant rather than rotating around its own middle. */}
      <img
        src={isAwake ? DAY_SRC : NIGHT_SRC}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none plant-sway"
        style={{
          maskImage: PLANT_MASK_IMAGE,
          WebkitMaskImage: PLANT_MASK_IMAGE,
          transformOrigin: PLANT_SWAY_ORIGIN,
        }}
      />

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isAwake ? 'Put the character back to sleep' : 'Wake the character up'}
        className="absolute cursor-pointer border-0 bg-transparent p-0"
        style={{ top: hotspot.top, left: hotspot.left, width: hotspot.width, height: hotspot.height }}
      />
    </section>
  )
}

export default RoomScene
