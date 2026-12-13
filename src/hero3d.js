import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { tr } from './i18n.js'
import { projects, awards } from './ldata.js'

// A precision instrument: three machined rings (Full Stack, Business, R&D) turning around one
// layered core. The legend carries the numbers; hovering a row lifts its ring.
const NAVY = 0x0a0a8c

export function mountHero3D(host) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch {
    return
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100)

  const sun = new THREE.DirectionalLight(0xffffff, 1.4)
  sun.position.set(3, 8, 5)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.radius = 6
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 })
  scene.add(sun, new THREE.HemisphereLight(0xffffff, 0xccd0e4, 0.5))

  const metal = (color, roughness) => new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness, clearcoat: 0.4, clearcoatRoughness: 0.25 })
  const mat = {
    navy: metal(0x2a2fa8, 0.3),
    steel: metal(0xc9ccd4, 0.24),
    champagne: metal(0xc8ab74, 0.3),
    ink: metal(0x2b2e3a, 0.4),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, thickness: 0.6, roughness: 0.22, ior: 1.45, attenuationColor: 0xb9bef0, attenuationDistance: 1.2, clearcoat: 1 }),
  }

  // a flat machined band with a soft bevel, centred on the origin
  function band(outer, width, depth, material) {
    const shape = new THREE.Shape()
    shape.absarc(0, 0, outer, 0, Math.PI * 2, false)
    const hole = new THREE.Path()
    hole.absarc(0, 0, outer - width, 0, Math.PI * 2, true)
    shape.holes.push(hole)
    const geo = new THREE.ExtrudeGeometry(shape, { depth, curveSegments: 180, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 3 })
    geo.translate(0, 0, -depth / 2)
    const m = new THREE.Mesh(geo, material)
    m.castShadow = m.receiveShadow = true
    return m
  }
  // fine engraved scale on the front face of a ring
  function scaleMarks(radius, count, z, material) {
    const marks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, count)
    const o = new THREE.Object3D()
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2, long = i % 10 === 0
      o.position.set(Math.cos(a) * radius, Math.sin(a) * radius, z)
      o.rotation.z = a
      o.scale.set(long ? 0.09 : 0.045, 0.009, 0.006)
      o.updateMatrix()
      marks.setMatrixAt(i, o.matrix)
    }
    return marks
  }

  const rig = new THREE.Group()
  scene.add(rig)

  // ring order follows weight: Full Stack is the dominant one
  const ringSpec = [
    { r: 1.85, w: 0.2, d: 0.13, m: mat.navy, tilt: [-0.32, 0.38], speed: 0.07 },
    { r: 1.46, w: 0.09, d: 0.09, m: mat.steel, tilt: [1.05, -0.22], speed: -0.11 },
    { r: 1.16, w: 0.055, d: 0.06, m: mat.champagne, tilt: [0.3, 1.02], speed: 0.16 },
  ]
  const rings = ringSpec.map(s => {
    const pivot = new THREE.Group()
    const spin = new THREE.Group()
    spin.add(band(s.r, s.w, s.d, s.m))
    // one polished bead marks the motion of each ring
    const bead = new THREE.Mesh(new THREE.SphereGeometry(s.w * 0.36 + 0.035, 32, 20), s.m === mat.steel ? mat.ink : mat.steel)
    bead.position.set(s.r - s.w / 2, 0, s.d / 2 + 0.05)
    bead.castShadow = true
    spin.add(bead)
    pivot.add(spin)
    rig.add(pivot)
    return { ...s, pivot, spin, lift: 0 }
  })
  rings[0].spin.add(scaleMarks(1.75, 120, 0.085, mat.steel))

  // the core: data, backend and frontend as three turned discs
  const core = new THREE.Group()
  const disc = (r, h, material, y) => {
    const pts = [[0, -h / 2], [r - 0.025, -h / 2], [r, -h / 2 + 0.025], [r, h / 2 - 0.025], [r - 0.025, h / 2], [0, h / 2]].map(p => new THREE.Vector2(...p))
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), material)
    m.position.y = m.userData.y = y
    m.castShadow = material !== mat.glass
    core.add(m)
    return m
  }
  const discs = [disc(0.62, 0.2, mat.navy, -0.27), disc(0.62, 0.2, mat.glass, 0), disc(0.62, 0.2, mat.steel, 0.27)]
  rig.add(core)

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.045 }))
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -2.6
  ground.receiveShadow = true
  scene.add(ground)

  const legend = document.createElement('ol')
  legend.className = 'l3d-legend'
  const count = cat => awards.filter(a => a.cat === cat).length
  legend.innerHTML = [
    ['Full Stack', tr('{n} client projects', { n: projects.length })],
    ['Business', tr('{n} competition results', { n: count('biz') })],
    ['R&D', tr('{n} research rankings', { n: count('rnd') })],
  ].map(([name, fact]) => `<li><b>${tr(name)}</b><span>${fact}</span></li>`).join('')
  host.appendChild(legend)
  let focus = -1
  ;[...legend.children].forEach((li, i) => {
    li.addEventListener('pointerenter', () => (focus = i))
    li.addEventListener('pointerleave', () => (focus = -1))
  })

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
  addEventListener('pointermove', e => {
    mouse.tx = e.clientX / innerWidth - 0.5
    mouse.ty = e.clientY / innerHeight - 0.5
  }, { passive: true })

  let visible = true
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(host)
  function resize() {
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const fit = w / h < 1 ? 1 / Math.max(w / h, 0.6) : 1
    camera.position.set(0, 1.4 * fit, 13.6 * fit)
    camera.lookAt(0, -0.7, 0)
    camera.updateProjectionMatrix()
  }
  new ResizeObserver(resize).observe(host)
  resize()

  const ease = k => 1 - Math.pow(1 - k, 3)
  const clock = new THREE.Clock()
  renderer.setAnimationLoop(() => {
    clock.getDelta()
    if (!visible) return
    const t = reduce ? 4 : clock.elapsedTime
    mouse.x += (mouse.tx - mouse.x) * 0.04
    mouse.y += (mouse.ty - mouse.y) * 0.04
    const hp = Math.min(1, scrollY / innerHeight)
    const intro = ease(Math.min(1, Math.max(0, (t - 0.2) / 2)))

    rings.forEach((r, i) => {
      r.lift += ((focus === i ? 1 : 0) - r.lift) * 0.08
      r.pivot.rotation.x = r.tilt[0] * intro + Math.sin(t * 0.23 + i * 2) * 0.09 + hp * (i - 1) * 0.5
      r.pivot.rotation.y = r.tilt[1] * intro + Math.sin(t * 0.19 + i) * 0.11 + (1 - intro) * 1.2
      r.spin.rotation.z = t * r.speed + i * 2.1
      r.pivot.scale.setScalar((0.86 + 0.14 * intro) * (1 + r.lift * 0.06))
    })
    discs.forEach((d, i) => {
      d.position.y = d.userData.y * (1 + hp * 0.9 + (focus === 0 ? rings[0].lift * 0.6 : 0))
      d.rotation.y = t * 0.1 * (i - 1)
    })
    core.rotation.x = 0.12
    rig.rotation.y = mouse.x * 0.35
    rig.rotation.x = mouse.y * 0.16
    rig.position.y = hp * 0.4

    renderer.render(scene, camera)
  })
}
