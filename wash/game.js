import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from './vendor/meshopt_decoder.mjs';
import { buildBay } from './lib/wash-bay.js';
import { createPressureWater } from './lib/pressure-water.js';
import { repairWheelAssembly, tireBounds } from './lib/wheel-assembly.js';
import { buildSnow } from './lib/snow-mobile.js';

const canvas = document.getElementById('scene');
const dispatch = (name, detail) => window.dispatchEvent(new CustomEvent(`wash:${name}`, { detail }));
const jobs = [
  { mud: '#795f49', spread: 0.96, snow: 0.82, salt: 0.56, name: 'После снегопада' },
  { mud: '#725039', spread: 0.87, snow: 0.37, salt: 0.20, name: 'После просёлка' },
  { mud: '#666360', spread: 0.82, snow: 1.00, salt: 0.94, name: 'После оттепели' },
];
const ROUND_SECONDS = 72;
const SIDE_TARGET = 0.86;

try {
  runGame();
} catch (error) {
  console.error(error);
  queueMicrotask(() => dispatch('error', { message: 'Не удалось запустить 3D-мойку. Попробуйте открыть игру в другом браузере.' }));
}

function runGame() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.3));

  const scene = new THREE.Scene();
  buildBay(scene);
  const camera = new THREE.PerspectiveCamera(36, 9 / 16, 0.05, 80);
  camera.position.set(9.0, 5.2, 10.1);
  const cameraTarget = new THREE.Vector3(0, 1.25, 0);
  const cameraDirection = camera.position.clone().sub(cameraTarget).normalize();
  const defaultDistance = camera.position.distanceTo(cameraTarget);
  camera.lookAt(cameraTarget);
  camera.updateMatrixWorld(true);
  // The truck rotates in the bay, so the nozzle and the screen stay in place.
  scene.add(camera);
  scene.add(new THREE.HemisphereLight('#edf9ff', '#697891', 1.8));
  const key = new THREE.DirectionalLight('#fff8eb', 2.45);
  key.position.set(4, 8, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight('#a6c8ff', 1.1);
  fill.position.set(-5, 4, -4);
  scene.add(fill);
  const rim = new THREE.DirectionalLight('#e2e8ff', 0.8);
  rim.position.set(2, 4, -4);
  scene.add(rim);

  const rig = new THREE.Group();
  scene.add(rig);
  const meshList = [];
  const framingPoints = [];
  const toRest = new THREE.Matrix4();
  const restTranslation = new THREE.Matrix4();
  const bounds = new THREE.Box3();
  const bmin = new THREE.Vector3();
  const bsize = new THREE.Vector3();
  const center = new THREE.Vector3();
  const NX = 40, NY = 30, NZ = 62;
  const dirt = new Uint8Array(NX * NY * NZ).fill(255);
  const texture = new THREE.Data3DTexture(dirt, NX, NY, NZ);
  texture.format = THREE.RedFormat;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  const mudColor = new THREE.Color(jobs[0].mud);
  const finishGlow = { value: 0 };
  const paintVariant = { value: 0 };
  const snowCover = { value: jobs[0].snow };
  const roadSalt = { value: jobs[0].salt };

  const jet = createPressureWater(scene);
  const nozzle = createNozzle(camera);
  const nozzleOrigin = new THREE.Vector3();
  const originLocal = new THREE.Vector3();
  const hitPoint = new THREE.Vector3();
  const normal = new THREE.Vector3(0, 1, 0);
  const restPoint = new THREE.Vector3();
  const restNormal = new THREE.Vector3();
  const previousHit = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const localAim = new THREE.Vector3();
  const aimRotation = new THREE.Quaternion();
  const backward = new THREE.Vector3(0, 0, -1);
  const aim = new THREE.Vector2();
  const ray = new THREE.Raycaster();
  const paintRay = new THREE.Raycaster();
  const intersections = [];
  let inputId = null, hadHit = false;
  let sideSamples = [[], []], side = 0, targetYaw = 0;
  let phase = 'loading', stage = 0, washed = 0, remaining = ROUND_SECONDS, paused = false;
  let firstSpray = false;
  let nextAt = 0, won = false, autoTurned = false, lastProgress = '';

  function updateRig() {
    rig.updateMatrixWorld(true);
    toRest.copy(rig.matrixWorld).invert().premultiply(restTranslation);
  }

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    fitCamera();
    if (phase === 'idle' || phase === 'finished' || paused) renderer.render(scene, camera);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  function fitCamera() {
    let distance = defaultDistance;
    const projection = new THREE.Vector3();
    for (let attempt = 0; attempt < 8; attempt++) {
      camera.position.copy(cameraTarget).addScaledVector(cameraDirection, distance);
      camera.lookAt(cameraTarget);
      camera.updateMatrixWorld(true);
      if (!framingPoints.length) return;
      let widest = 0;
      for (const facing of [1, -1]) {
        for (const point of framingPoints) {
          projection.set(center.x + (point.x - center.x) * facing, point.y, center.z + (point.z - center.z) * facing).project(camera);
          widest = Math.max(widest, Math.abs(projection.x));
        }
      }
      if (widest <= 0.88) break;
      distance *= widest / 0.88;
    }
  }

  function mudMaterial(original) {
    const material = original.clone();
    if (/rama/i.test(original.name || '')) {
      material.map = null;
      material.color.set('#596670');
      material.metalness = 0.42;
      material.roughness = 0.5;
    }
    material.onBeforeCompile = shader => {
      shader.uniforms.uDirt = { value: texture };
      shader.uniforms.uBMin = { value: bmin };
      shader.uniforms.uBSize = { value: bsize };
      shader.uniforms.uToRest = { value: toRest };
      shader.uniforms.uMudColor = { value: mudColor };
      shader.uniforms.uFinishGlow = finishGlow;
      shader.uniforms.uPaintVariant = paintVariant;
      shader.uniforms.uRoadSalt = roadSalt;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform mat4 uToRest; varying vec3 vWashPos, vWashNormal;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWashPos=(uToRest*modelMatrix*vec4(position,1.)).xyz; vWashNormal=normalize(mat3(uToRest*modelMatrix)*normal);');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform highp sampler3D uDirt;
          uniform vec3 uBMin,uBSize,uMudColor;
          uniform float uFinishGlow,uPaintVariant,uRoadSalt;
          varying vec3 vWashPos,vWashNormal;
          float dirtHash(vec3 p) { return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
          float dirtNoise(vec3 p) {
            vec3 q=floor(p),f=fract(p); f=f*f*(3.-2.*f);
            float a=mix(dirtHash(q),dirtHash(q+vec3(1,0,0)),f.x);
            float b=mix(dirtHash(q+vec3(0,1,0)),dirtHash(q+vec3(1,1,0)),f.x);
            float c=mix(dirtHash(q+vec3(0,0,1)),dirtHash(q+vec3(1,0,1)),f.x);
            float d=mix(dirtHash(q+vec3(0,1,1)),dirtHash(q+vec3(1,1,1)),f.x);
            return mix(mix(a,b,f.y),mix(c,d,f.y),f.z);
          }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float dirt=texture(uDirt,clamp((vWashPos-uBMin)/uBSize,0.,1.)).r;
          float broad=dirtNoise(vWashPos*8.0+vec3(uPaintVariant))*.65+dirtNoise(vWashPos*28.)*.35;
          float grain=dirtNoise(vWashPos*150.);
          float streaks=dirtNoise(vWashPos*vec3(31.,3.,31.)+uPaintVariant);
          float splash=1.-smoothstep(.48,1.9,vWashPos.y+(broad-.5)*.8);
          float ledges=smoothstep(.72,.97,vWashNormal.y);
          float coat=smoothstep(0.06,0.93,dirt);
          vec3 dirtyColor=uMudColor*(.34+broad*.94+grain*.19);
          float salt=smoothstep(.52,.79,streaks*.60+broad*.40)*splash*uRoadSalt;
          dirtyColor=mix(dirtyColor,vec3(.60,.62,.65),salt*.80);
          dirtyColor=mix(dirtyColor,vec3(.72,.82,.91),ledges*smoothstep(.43,.88,broad)*.46);
          float coverage=clamp(.43+splash*.48+broad*.23+salt*.17,.0,1.);
          diffuseColor.rgb=mix(diffuseColor.rgb,dirtyColor,coat*coverage);
          diffuseColor.a=mix(diffuseColor.a,1.,coat);`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.96,coat);')
        .replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb+=uFinishGlow*vec3(.09,.13,.16)*(1.-coat);');
    };
    material.customProgramCacheKey = () => 'ozon-wash-arcade';
    return material;
  }

  function makeWinterCap() {
    // The snow shader samples the underlying dirt grid in truck-rest coordinates.
    const cap = buildSnow(meshList, bounds, texture, bmin, bsize);
    const compileOriginal = cap.material.onBeforeCompile;
    cap.material.onBeforeCompile = shader => {
      compileOriginal(shader);
      shader.uniforms.uSnowCover = snowCover;
      shader.fragmentShader = shader.fragmentShader
        .replace('uniform highp sampler3D uDirt;', 'uniform float uSnowCover; uniform highp sampler3D uDirt;')
        .replace('if(remaining<.84)discard;', [
          'float drifting=.55+.23*sin(vSnowBase.x*4.9+cos(vSnowBase.z*3.1))+.22*sin(vSnowBase.z*5.7+vSnowBase.x*2.7);',
          'if(remaining<.80 || drifting>uSnowCover)discard;',
        ].join('\n'));
    };
    cap.material.customProgramCacheKey = () => 'ozon-wash-snow-cap';
    scene.add(cap);
    rig.attach(cap);
  }

  function voxel(point) {
    const x = THREE.MathUtils.clamp(Math.round((point.x - bmin.x) / bsize.x * (NX - 1)), 0, NX - 1);
    const y = THREE.MathUtils.clamp(Math.round((point.y - bmin.y) / bsize.y * (NY - 1)), 0, NY - 1);
    const z = THREE.MathUtils.clamp(Math.round((point.z - bmin.z) / bsize.z * (NZ - 1)), 0, NZ - 1);
    return x + NX * (y + NY * z);
  }

  function sampleSide(angle) {
    const grid = [];
    const unique = new Set();
    const projection = new THREE.Box2();
    const sample = new THREE.Vector3();
    rig.rotation.y = angle;
    updateRig();
    for (const x of [bounds.min.x, bounds.max.x]) {
      for (const y of [bounds.min.y, bounds.max.y]) {
        for (const z of [bounds.min.z, bounds.max.z]) {
          sample.set(x, y, z).sub(center).applyMatrix4(rig.matrixWorld).project(camera);
          projection.expandByPoint(new THREE.Vector2(sample.x, sample.y));
        }
      }
    }
    const probe = new THREE.Vector2();
    for (let row = 0; row < 10; row++) {
      for (let column = 0; column < 16; column++) {
        probe.set(
          THREE.MathUtils.lerp(projection.min.x, projection.max.x, (column + 0.5) / 16),
          THREE.MathUtils.lerp(projection.min.y, projection.max.y, (row + 0.5) / 10),
        );
        paintRay.setFromCamera(probe, camera);
        intersections.length = 0;
        paintRay.intersectObjects(meshList, false, intersections);
        const hit = intersections[0];
        if (!hit) continue;
        const point = hit.point.clone().applyMatrix4(toRest);
        const index = voxel(point);
        if (unique.has(index)) continue;
        unique.add(index);
        grid.push({ index, point });
      }
    }
    return grid;
  }

  function loadTruck({ scene: model }) {
    scene.add(model);
    repairWheelAssembly(model);
    const raw = new THREE.Box3().setFromObject(model);
    const size = raw.getSize(new THREE.Vector3());
    model.scale.multiplyScalar(5.8 / Math.max(size.x, size.z));
    model.updateMatrixWorld(true);
    const modelBox = new THREE.Box3().setFromObject(model);
    const middle = modelBox.getCenter(new THREE.Vector3());
    model.position.x -= middle.x;
    model.position.z -= middle.z;
    const bottom = tireBounds(model).min.y;
    model.position.y -= Number.isFinite(bottom) ? bottom : modelBox.min.y;
    model.updateMatrixWorld(true);
    bounds.setFromObject(model).expandByScalar(0.08);
    bounds.getSize(bsize);
    bounds.getCenter(center);
    restTranslation.makeTranslation(center.x, center.y, center.z);
    bmin.copy(bounds.min);
    model.traverse(object => {
      if (!object.isMesh || !object.visible || object.userData.ignoreWash) return;
      object.geometry.computeBoundingBox();
      object.geometry.computeBoundingSphere();
      object.material = Array.isArray(object.material) ? object.material.map(mudMaterial) : mudMaterial(object.material);
      meshList.push(object);
      const positions = object.geometry.attributes.position;
      const stride = Math.max(1, Math.floor(positions.count / 120));
      for (let i = 0; i < positions.count; i += stride) {
        framingPoints.push(new THREE.Vector3().fromBufferAttribute(positions, i).applyMatrix4(object.matrixWorld));
      }
    });
    fitCamera();
    rig.position.copy(center);
    rig.updateMatrixWorld(true);
    rig.attach(model);
    makeWinterCap();
    sideSamples = [sampleSide(0), sampleSide(Math.PI)];
    rig.rotation.y = 0;
    updateRig();
    phase = 'idle';
    resetDirt();
    renderer.render(scene, camera);
    dispatch('ready', { total: jobs.length, seconds: ROUND_SECONDS });
    emitProgress(true);
  }

  const modelUrl = document.getElementById('wash-model').href;
  new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(modelUrl, loadTruck, undefined, error => {
    console.error(error);
    dispatch('error', { message: 'Газель не загрузилась. Обновите страницу через адрес игры.' });
  });

  function resetDirt() {
    const job = jobs[stage];
    mudColor.set(job.mud);
    snowCover.value = job.snow;
    roadSalt.value = job.salt;
    paintVariant.value = stage * 1.84;
    dirt.fill(255);
    texture.needsUpdate = true;
    finishGlow.value = 0;
    side = 0;
    targetYaw = 0;
    rig.rotation.y = 0;
    rig.position.y = center.y;
    updateRig();
    autoTurned = false;
    releaseInput();
    jet.reset();
  }

  function cleanRatio(samples) {
    if (!samples.length) return 0;
    let clean = 0;
    for (const sample of samples) clean += 1 - dirt[sample.index] / 255;
    return clean / samples.length;
  }

  function snapshot() {
    const ratios = sideSamples.map(cleanRatio);
    const progress = (ratios[0] + ratios[1]) / 2;
    return {
      percent: phase === 'between' || won ? 100 : Math.min(99, Math.floor(progress / SIDE_TARGET * 100)),
      sidePercent: Math.min(100, Math.floor(ratios[side] / SIDE_TARGET * 100)),
      side: side + 1,
      car: stage + 1,
      total: jobs.length,
      washed,
      seconds: Math.max(0, Math.ceil(remaining)),
      paused,
      name: jobs[stage].name,
      won,
    };
  }

  function emitProgress(force = false) {
    const detail = snapshot();
    const key = `${detail.percent}/${detail.sidePercent}/${detail.side}/${detail.car}/${detail.seconds}/${detail.paused}`;
    if (force || key !== lastProgress) {
      lastProgress = key;
      dispatch('progress', detail);
    }
  }

  function releaseInput() {
    inputId = null;
    hadHit = false;
  }

  function aimAt(event) {
    const rect = canvas.getBoundingClientRect();
    aim.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
  }

  canvas.addEventListener('pointerdown', event => {
    if (phase !== 'playing' || paused || inputId !== null || event.button !== 0) return;
    aimAt(event);
    inputId = event.pointerId;
    firstSpray = true;
    hadHit = false;
    canvas.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId === inputId) aimAt(event);
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(event, value => {
      if (value.pointerId === inputId) releaseInput();
    });
  }
  canvas.addEventListener('contextmenu', event => event.preventDefault());
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    phase = 'error';
    releaseInput();
    dispatch('error', { message: '3D-рисование остановилось. Обновите страницу, чтобы снова открыть мойку.' });
  });
  window.addEventListener('blur', releaseInput);
  window.addEventListener('wash:start', () => {
    if (phase === 'loading' || phase === 'error') return;
    phase = 'playing';
    stage = washed = 0;
    won = paused = false;
    remaining = ROUND_SECONDS;
    firstSpray = false;
    resetDirt();
    dispatch('change', snapshot());
    emitProgress(true);
  });
  window.addEventListener('wash:turn', () => turn(false));
  window.addEventListener('wash:pause', event => {
    if (phase !== 'playing' && phase !== 'between') return;
    paused = Boolean(event.detail?.paused);
    releaseInput();
    emitProgress(true);
  });

  function turn(isAutomatic) {
    if (phase !== 'playing' || paused || Math.abs(targetYaw - rig.rotation.y) > 0.05) return;
    side = 1 - side;
    targetYaw += Math.PI;
    hadHit = false;
    if (isAutomatic) releaseInput();
    emitProgress(true);
    dispatch('turned', snapshot());
  }

  function cleanBrush(point, surfaceNormal, dt) {
    const radius = jobs[stage].spread;
    const cx = (point.x - bmin.x) / bsize.x * (NX - 1);
    const cy = (point.y - bmin.y) / bsize.y * (NY - 1);
    const cz = (point.z - bmin.z) / bsize.z * (NZ - 1);
    const sx = bsize.x / (NX - 1), sy = bsize.y / (NY - 1), sz = bsize.z / (NZ - 1);
    const rx = radius / sx, ry = radius / sy, rz = radius / sz;
    const depthLimit = 0.41;
    let changed = false;
    for (let z = Math.max(0, Math.floor(cz - rz)); z <= Math.min(NZ - 1, Math.ceil(cz + rz)); z++) {
      const pz = (z - cz) * sz;
      for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(NY - 1, Math.ceil(cy + ry)); y++) {
        const py = (y - cy) * sy;
        for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(NX - 1, Math.ceil(cx + rx)); x++) {
          const px = (x - cx) * sx;
          const depth = px * surfaceNormal.x + py * surfaceNormal.y + pz * surfaceNormal.z;
          if (Math.abs(depth) > depthLimit) continue;
          const radial = (px * px + py * py + pz * pz - depth * depth) / (radius * radius);
          if (radial >= 1) continue;
          const index = x + NX * (y + NY * z);
          if (!dirt[index]) continue;
          const strength = Math.max(1, Math.round(dt * 4900 * (1 - radial * 0.84)));
          dirt[index] = Math.max(0, dirt[index] - strength);
          changed = true;
        }
      }
    }
    if (changed) texture.needsUpdate = true;
  }

  function traceWater(origin, target) {
    direction.subVectors(target, origin);
    paintRay.set(origin, direction.normalize());
    paintRay.far = origin.distanceTo(target) + 0.32;
    intersections.length = 0;
    paintRay.intersectObjects(meshList, false, intersections);
    paintRay.far = Infinity;
    const hit = intersections[0];
    if (!hit) return null;
    const impactNormal = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
    if (impactNormal.dot(direction) > 0) impactNormal.negate();
    return { point: hit.point, normal: impactNormal };
  }

  function spray(dt, elapsed, spraying) {
    let hit = null;
    if (spraying) {
      ray.setFromCamera(aim, camera);
      intersections.length = 0;
      ray.intersectObjects(meshList, false, intersections);
      hit = intersections[0];
      if (hit) {
        hitPoint.copy(hit.point);
        normal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld);
        if (normal.dot(ray.ray.direction) > 0) normal.negate();
        restPoint.copy(hitPoint).applyMatrix4(toRest);
        restNormal.copy(normal).transformDirection(toRest);
        // Sample along fast drags, rather than leaving dirty gaps between rendered frames.
        if (hadHit) {
          const distance = previousHit.distanceTo(restPoint);
          if (distance > 0.30 && distance < 1.25) {
            cleanBrush(previousHit.lerp(restPoint, 0.5), restNormal, dt * 0.68);
          }
        }
        cleanBrush(restPoint, restNormal, dt);
        previousHit.copy(restPoint);
        hadHit = true;
      } else {
        ray.ray.at(8, hitPoint);
        normal.set(0, 1, 0);
        hadHit = false;
      }
      localAim.copy(hitPoint).applyMatrix4(camera.matrixWorldInverse).sub(nozzle.position).normalize();
      aimRotation.setFromUnitVectors(backward, localAim);
      nozzle.quaternion.slerp(aimRotation, 0.44);
    } else hadHit = false;
    nozzle.updateMatrixWorld(true);
    originLocal.set(0, 0, -0.39);
    nozzleOrigin.copy(originLocal).applyMatrix4(nozzle.matrixWorld);
    jet.update({ dt, time: elapsed, power: 0.82, spread: 0.67, spraying, origin: nozzleOrigin, target: hitPoint, normal, hit: !!hit, trace: traceWater });
  }

  function completeTruck(now) {
    washed++;
    const bonus = washed < jobs.length ? 8 : 0;
    remaining += bonus;
    releaseInput();
    dirt.fill(0);
    texture.needsUpdate = true;
    finishGlow.value = 1.6;
    phase = 'between';
    nextAt = now + 920;
    emitProgress(true);
    dispatch('clean', { ...snapshot(), bonus });
  }

  function finish() {
    phase = 'finished';
    won = washed === jobs.length;
    releaseInput();
    emitProgress(true);
    dispatch('result', snapshot());
  }

  let previousFrame = performance.now(), lastScore = 0;
  function update(now) {
    requestAnimationFrame(update);
    if (now - previousFrame < 26 || phase === 'loading' || phase === 'error') return;
    const frameSeconds = (now - previousFrame) / 1000;
    previousFrame = now;
    if (phase === 'idle' || phase === 'finished' || paused) return;
    const dt = Math.min(frameSeconds, 0.065);
    if (phase === 'playing' && firstSpray) {
      remaining = Math.max(0, remaining - frameSeconds);
      if (remaining === 0) finish();
    }
    if (phase === 'between' && now >= nextAt) {
      if (washed === jobs.length) finish();
      else {
        stage++;
        phase = 'playing';
        resetDirt();
        dispatch('change', snapshot());
        emitProgress(true);
      }
    }
    rig.rotation.y = THREE.MathUtils.lerp(rig.rotation.y, targetYaw, 1 - Math.exp(-dt * 9));
    const jump = phase === 'between' ? Math.min(1, Math.max(0, (now - nextAt + 920) / 570)) : 0;
    rig.position.y = center.y + Math.sin(jump * Math.PI) * 0.26;
    updateRig();
    const canSpray = phase === 'playing' && !paused && inputId !== null && Math.abs(targetYaw - rig.rotation.y) < 0.10;
    spray(dt, now / 1000, canSpray);
    if (now - lastScore > 90) {
      lastScore = now;
      if (!paused && phase === 'playing') {
        const ratios = sideSamples.map(cleanRatio);
        if (ratios.every(ratio => ratio >= SIDE_TARGET)) completeTruck(now);
        else if (!autoTurned && ratios[side] >= SIDE_TARGET) {
          autoTurned = true;
          turn(true);
        }
      }
      emitProgress();
    }
    finishGlow.value *= Math.exp(-dt * 3);
    renderer.render(scene, camera);
  }

  Object.defineProperty(window, 'washGame', {
    value: Object.freeze({
      get state() { return { ...snapshot(), phase }; },
      get targets() {
        const projection = new THREE.Vector3();
        return sideSamples[side].map(({ point }) => {
          projection.copy(point).sub(center).applyMatrix4(rig.matrixWorld).project(camera);
          return { x: projection.x, y: projection.y };
        });
      },
    }),
  });
  requestAnimationFrame(update);
}

function createNozzle(camera) {
  const gun = new THREE.Group();
  camera.add(gun);
  gun.position.set(0.17, -0.36, -1.11);
  const blue = new THREE.MeshStandardMaterial({ color: '#065cfa', roughness: 0.4 });
  const dark = new THREE.MeshStandardMaterial({ color: '#182036', roughness: 0.54 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#c4d6e1', roughness: 0.28, metalness: 0.6 });
  function barrel(radius, height, material, z) {
    const part = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 12), material);
    part.rotation.x = Math.PI / 2;
    part.position.z = z;
    gun.add(part);
  }
  barrel(0.048, 0.18, dark, 0);
  barrel(0.022, 0.29, chrome, -0.22);
  barrel(0.037, 0.06, blue, -0.38);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.071, 0.21, 0.09), blue);
  grip.position.set(0, -0.109, 0.04);
  grip.rotation.x = -0.38;
  gun.add(grip);
  return gun;
}
