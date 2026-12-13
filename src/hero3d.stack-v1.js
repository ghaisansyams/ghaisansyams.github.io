import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Exploded view of a web product: Data, Backend, Frontend and the live Product on top.
// Layers fly apart on load, breathe with the mouse and spread further as the page scrolls.
const NAVY = 0x0a0a8c

export function mountHero3D(host, shots) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch {
    return
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100)
  const CAM = new THREE.Vector3(7.4, 6.2, 8.6)
  camera.position.copy(CAM)
  camera.lookAt(0, 0, 0)

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9ddef, 0.7))
  const sun = new THREE.DirectionalLight(0xffffff, 1.6)
  sun.position.set(3, 9, 4)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 })
  sun.shadow.bias = -0.0008
  scene.add(sun)

  const mat = {
    navy: new THREE.MeshPhysicalMaterial({ color: NAVY, roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.15, envMapIntensity: 0.6 }),
    white: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.2 }),
    tint: new THREE.MeshPhysicalMaterial({ color: 0xe1e3fa, roughness: 0.4 }),
    grey: new THREE.MeshPhysicalMaterial({ color: 0xefefea, roughness: 0.45 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, thickness: 0.5, roughness: 0.16, ior: 1.42, attenuationColor: 0xc4c8f4, attenuationDistance: 1.6, clearcoat: 1 }),
    line: new THREE.MeshBasicMaterial({ color: NAVY }),
  }

  const W = 3.2, D = 2.0, T = 0.09
  const slabGeo = new RoundedBoxGeometry(W, T, D, 4, 0.04)
  const box = new THREE.BoxGeometry(1, 1, 1)
  const stack = new THREE.Group()
  scene.add(stack)

  const layers = []
  const pops = [] // little blocks that rise out of their layer during the intro
  function layer(material, label) {
    const g = new THREE.Group()
    const slab = new THREE.Mesh(slabGeo, material)
    slab.receiveShadow = true
    slab.castShadow = material !== mat.glass
    g.add(slab)
    stack.add(g)
    const el = document.createElement('span')
    el.className = 'l3d-label'
    el.innerHTML = `<i></i>${label}`
    host.appendChild(el)
    layers.push({ g, el })
    return g
  }
  function block(parent, material, sx, sy, sz, x, z, delay = 0) {
    const m = new THREE.Mesh(box, material)
    m.scale.set(sx, sy, sz)
    m.position.set(x, T / 2 + sy / 2, z)
    m.castShadow = m.receiveShadow = true
    parent.add(m)
    pops.push({ m, sy, delay })
    return m
  }

  // 0 · Data: an equaliser of server blocks on a navy base
  const data = layer(mat.navy, 'Data')
  const nx = 8, nz = 5
  const cells = new THREE.InstancedMesh(box, mat.white, nx * nz)
  cells.castShadow = cells.receiveShadow = true
  const tint = new THREE.Color(0xc9ccf6), white = new THREE.Color(0xffffff)
  for (let i = 0; i < nx * nz; i++) cells.setColorAt(i, (i * 7) % 5 === 0 ? tint : white)
  data.add(cells)
  const dummy = new THREE.Object3D()

  // 1 · Backend: glass board with circuit traces
  const back = layer(mat.glass, 'Backend')
  const traces = [
    [-1.3, -0.6, -0.2, -0.6], [-0.2, -0.6, -0.2, 0.2], [-0.2, 0.2, 1.1, 0.2], [1.1, 0.2, 1.1, -0.65],
    [-1.3, 0.6, -0.7, 0.6], [-0.7, 0.6, -0.7, -0.1], [0.4, -0.75, 0.4, -0.25], [0.4, 0.55, 1.35, 0.55],
  ]
  traces.forEach(([x1, z1, x2, z2]) => {
    const len = Math.hypot(x2 - x1, z2 - z1)
    const m = new THREE.Mesh(box, mat.line)
    m.scale.set(x1 === x2 ? 0.03 : len, 0.02, x1 === x2 ? len : 0.03)
    m.position.set((x1 + x2) / 2, T / 2 + 0.01, (z1 + z2) / 2)
    back.add(m)
  })
  const nodes = [[-1.3, -0.6], [1.1, -0.65], [-1.3, 0.6], [-0.7, -0.1], [0.4, -0.75], [0.4, -0.25], [1.35, 0.55], [-0.2, 0.2]]
  nodes.forEach(([x, z], i) => block(back, i % 3 ? mat.white : mat.navy, 0.16, 0.12, 0.16, x, z, 0.35 + i * 0.04))

  // 2 · Frontend: a wireframe page built from blocks
  const front = layer(mat.white, 'Frontend')
  block(front, mat.grey, W * 0.9, 0.035, 0.16, 0, -D * 0.4, 0.5)
  block(front, mat.navy, 0.3, 0.06, 0.1, -W * 0.38, -D * 0.4, 0.55)
  block(front, mat.tint, W * 0.5, 0.06, D * 0.36, -W * 0.19, -D * 0.1, 0.6)
  block(front, mat.navy, W * 0.32, 0.2, D * 0.36, W * 0.25, -D * 0.1, 0.66)
  block(front, mat.navy, W * 0.16, 0.07, 0.12, -W * 0.34, D * 0.04, 0.72)
  ;[-1, 0, 1].forEach((k, i) => block(front, mat.grey, W * 0.27, 0.1, D * 0.24, k * W * 0.31, D * 0.3, 0.78 + i * 0.05))

  // 3 · Product: the real client sites, cross fading on the top screen
  const top = layer(mat.white, 'Product')
  const mask = (() => {
    const c = document.createElement('canvas')
    c.width = 512; c.height = 320
    const g = c.getContext('2d')
    g.fillStyle = '#000'; g.fillRect(0, 0, 512, 320)
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(0, 0, 512, 320, 14); g.fill()
    return new THREE.CanvasTexture(c)
  })()
  const loader = new THREE.TextureLoader()
  const texs = shots.map(src => {
    const t = loader.load(src)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = renderer.capabilities.getMaxAnisotropy()
    return t
  })
  const screenGeo = new THREE.PlaneGeometry(W * 0.94, D * 0.94)
  const screens = [0, 1].map(k => {
    const m = new THREE.Mesh(screenGeo, new THREE.MeshBasicMaterial({ map: texs[k % texs.length], alphaMap: mask, transparent: true, toneMapped: false, opacity: k ? 0 : 1 }))
    m.rotation.x = -Math.PI / 2
    m.position.y = T / 2 + 0.003 + k * 0.001
    top.add(m)
    return m
  })

  // corner rails and data packets travelling up through the stack
  const corners = [[-W / 2 + 0.08, -D / 2 + 0.08], [W / 2 - 0.08, -D / 2 + 0.08], [-W / 2 + 0.08, D / 2 - 0.08], [W / 2 - 0.08, D / 2 - 0.08]]
  const railMat = new THREE.MeshBasicMaterial({ color: NAVY, transparent: true, opacity: 0.35 })
  const rails = corners.map(([x, z]) => {
    const r = new THREE.Mesh(box, railMat)
    r.position.set(x, 0, z)
    stack.add(r)
    return r
  })
  const packetAlt = new THREE.MeshBasicMaterial({ color: 0x8e95f2 })
  const packets = Array.from({ length: 12 }, (_, i) => {
    const p = new THREE.Mesh(box, i % 2 ? mat.line : packetAlt)
    p.scale.setScalar(0.07)
    p.userData = { c: corners[i % 4], o: i / 12 }
    stack.add(p)
    return p
  })

  // floating accent cubes
  const floaters = [
    [mat.navy, 0.34, -2.5, 1.9, 0.9], [mat.white, 0.24, 2.4, -0.4, -1.2], [mat.glass, 0.3, 2.1, 2.3, 1.0],
    [mat.navy, 0.16, -2.1, -0.9, -1.0], [mat.white, 0.14, 0.4, 2.9, -1.6], [mat.tint, 0.2, -1.2, -1.5, 1.6],
  ].map(([m, s, x, y, z], i) => {
    const c = new THREE.Mesh(new RoundedBoxGeometry(s, s, s, 3, s * 0.12), m)
    c.position.set(x, y, z)
    c.castShadow = true
    c.userData = { y, i }
    scene.add(c)
    return c
  })

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.1 }))
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, over: 0, tover: 0 }
  addEventListener('pointermove', e => {
    mouse.tx = e.clientX / innerWidth - 0.5
    mouse.ty = e.clientY / innerHeight - 0.5
    const r = host.getBoundingClientRect()
    mouse.tover = e.clientX > r.left && e.clientY > r.top && e.clientY < r.bottom ? 1 : 0
  }, { passive: true })

  let visible = true
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(host)

  function resize() {
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const fit = w / h < 1.05 ? 1.05 / Math.max(w / h, 0.55) : 1
    camera.position.copy(CAM).multiplyScalar(fit * 0.94)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }
  new ResizeObserver(resize).observe(host)
  resize()

  const v = new THREE.Vector3()
  const ease = k => 1 - Math.pow(1 - k, 3)
  const clock = new THREE.Clock()
  let shown = 0, fade = 1, nextSwap = 3.2

  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05)
    if (!visible) return
    const t = reduce ? 4 : clock.elapsedTime
    mouse.x += (mouse.tx - mouse.x) * 0.06
    mouse.y += (mouse.ty - mouse.y) * 0.06
    mouse.over += (mouse.tover - mouse.over) * 0.05

    const hp = Math.min(1, scrollY / innerHeight)
    const intro = ease(Math.min(1, Math.max(0, (t - 0.2) / 1.6)))
    const gap = (0.66 + mouse.over * 0.14 + hp * 0.5) * intro + 0.1
    const lift = -1.5 * gap

    layers.forEach(({ g }, i) => {
      g.position.y = lift + i * gap + Math.sin(t * 1.1 + i * 0.8) * 0.035 * intro
      g.rotation.y = (1 - intro) * (i - 1.5) * 0.5
    })
    stack.rotation.y = -0.18 + Math.sin(t * 0.3) * 0.16 + mouse.x * 0.45
    stack.rotation.x = mouse.y * 0.12
    stack.position.y = 0.35 + hp * 0.6
    ground.position.y = lift + stack.position.y - 0.45

    // equaliser
    for (let ix = 0, n = 0; ix < nx; ix++) for (let iz = 0; iz < nz; iz++, n++) {
      const h = (0.12 + 0.42 * Math.abs(Math.sin(t * 1.6 + ix * 0.55 + iz * 0.9))) * Math.max(0.05, intro)
      dummy.position.set((ix + 0.5) / nx * W * 0.88 - W * 0.44, T / 2 + h / 2, (iz + 0.5) / nz * D * 0.8 - D * 0.4)
      dummy.scale.set(0.24, h, 0.24)
      dummy.updateMatrix()
      cells.setMatrixAt(n, dummy.matrix)
    }
    cells.instanceMatrix.needsUpdate = true

    pops.forEach(({ m, sy, delay }) => {
      const k = ease(Math.min(1, Math.max(0.02, (t - 0.6 - delay) / 0.6)))
      m.scale.y = sy * k
      m.position.y = T / 2 + (sy * k) / 2
    })

    // rails span the whole stack, packets ride them upward
    const span = 3 * gap
    rails.forEach(r => { r.scale.set(0.012, span, 0.012); r.position.y = lift + span / 2 })
    packets.forEach(p => {
      const k = (t * 0.22 + p.userData.o) % 1
      p.position.set(p.userData.c[0], lift + k * span, p.userData.c[1])
      p.visible = intro > 0.9
    })

    floaters.forEach(c => {
      c.position.y = c.userData.y + Math.sin(t * 0.8 + c.userData.i) * 0.12 + hp * 0.4
      c.rotation.x = t * 0.3 + c.userData.i
      c.rotation.y = t * 0.4 + c.userData.i * 0.5
      c.scale.setScalar(Math.max(0.001, intro))
    })

    // cross fade project screenshots
    if (!reduce && texs.length > 1 && t > nextSwap && fade >= 1) {
      shown = (shown + 1) % texs.length
      screens[1].material.map = texs[shown]
      screens[1].material.needsUpdate = true
      fade = 0
      nextSwap = t + 3.2
    }
    if (fade < 1) {
      fade = Math.min(1, fade + dt * 1.6)
      screens[1].material.opacity = fade
      if (fade >= 1) {
        screens[0].material.map = texs[shown]
        screens[0].material.needsUpdate = true
        screens[1].material.opacity = 0
      }
    }

    renderer.render(scene, camera)

    // labels pinned to the front left corner of each layer
    const w = host.clientWidth, h = host.clientHeight
    layers.forEach(({ g, el }) => {
      v.set(-W / 2, 0, D / 2)
      g.localToWorld(v).project(camera)
      const x = Math.max(((v.x + 1) / 2) * w, el.offsetWidth + 14)
      el.style.transform = `translate(${x}px, ${((1 - v.y) / 2) * h}px) translate(-100%, -50%)`
      el.style.opacity = intro
    })
  })
}
