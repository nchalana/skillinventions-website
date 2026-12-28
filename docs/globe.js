// Homepage globe. Shows the still image first, then draws the live one over it where WebGL is available.
{
  const box = document.getElementById('globe'), still = box.querySelector('img'), button = document.getElementById('globe-pause');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas'), top = document.createElement('canvas');
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: false }), c = top.getContext('2d');
  // name, longitude, latitude, present today
  const places = [['United States', -74, 40.7, 1], ['Canada', -123.1, 49.3, 1], ['Mexico', -99.1, 19.4, 1], ['Brazil', -46.6, -23.5, 1], ['India', 78.5, 17.4, 1], ['Dubai', 55.3, 25.2, 0], ['Qatar', 51.5, 25.3, 0], ['Germany', 10.4, 51.2, 0], ['Finland', 24.9, 60.2, 0], ['South Africa', 26, -29, 0], ['Australia', 145, -30, 0]];
  const rad = Math.PI / 180, R = .86, lat0 = 16 * rad;
  let lon = -52, playing = !calm, size = 0, last = 0, drag = null, seen = true;

  const vec = (lo, la) => [Math.cos(la * rad) * Math.sin(lo * rad), Math.sin(la * rad), Math.cos(la * rad) * Math.cos(lo * rad)];
  const project = ([x, y, z]) => {
    const a = -lon * rad, X = x * Math.cos(a) + z * Math.sin(a), Z = -x * Math.sin(a) + z * Math.cos(a);
    return [X, y * Math.cos(lat0) - Z * Math.sin(lat0), y * Math.sin(lat0) + Z * Math.cos(lat0)];
  };
  const screen = ([x, y]) => [size / 2 * (1 + x * R), size / 2 * (1 - y * R)];
  const home = vec(places[0][1], places[0][2]);
  const arcs = places.slice(1).map(p => {
    const to = vec(p[1], p[2]), w = Math.acos(home.reduce((s, v, i) => s + v * to[i], 0));
    return { now: p[3], pts: Array.from({ length: 49 }, (_, i) => {
      const t = i / 48, a = Math.sin((1 - t) * w) / Math.sin(w), b = Math.sin(t * w) / Math.sin(w), h = 1 + Math.sin(Math.PI * t) * w * .075;
      return home.map((v, k) => (v * a + to[k] * b) * h);
    }) };
  });

  const overlay = time => {
    const s = top.width / size;
    c.setTransform(s, 0, 0, s, 0, 0);
    c.clearRect(0, 0, size, size);
    c.lineCap = 'round';
    for (const { now, pts } of arcs) {
      const q = pts.map(project), run = calm ? -1 : (time / 3800 % 1.3) * 48;
      for (let i = 1; i < q.length; i++) {
        const p = q[i];
        if (p[2] < 0 && Math.hypot(p[0], p[1]) < 1) continue;
        const near = Math.max(0, 1 - Math.abs(run - i) / 9);
        c.strokeStyle = now ? `rgba(214,130,235,${.55 + near * .45})` : `rgba(255,255,255,${.3 + near * .6})`;
        c.lineWidth = 1.4 + near * 1.6;
        c.beginPath(); c.moveTo(...screen(q[i - 1])); c.lineTo(...screen(p)); c.stroke();
      }
    }
    const small = size < 460;
    c.font = `600 ${small ? 13 : 16}px Inter, Arial, sans-serif`;
    c.textBaseline = 'middle';
    for (const [name, lo, la, now] of places) {
      const p = project(vec(lo, la));
      if (p[2] < .12) continue;
      const [x, y] = screen(p), left = name === 'Qatar' || name === 'Canada' && p[0] > 0;
      c.globalAlpha = Math.min(1, (p[2] - .12) * 5);
      c.beginPath(); c.arc(x, y, small ? 4 : 5.5, 0, 7);
      c.fillStyle = now ? '#d682eb' : '#0a0d2e'; c.fill();
      c.lineWidth = 2; c.strokeStyle = '#fff'; c.stroke();
      c.textAlign = left ? 'right' : 'left';
      c.lineWidth = 4; c.strokeStyle = 'rgba(10,13,46,.75)'; c.lineJoin = 'round';
      const tx = x + (left ? -12 : 12);
      c.strokeText(name, tx, y); c.fillStyle = '#fff'; c.fillText(name, tx, y);
    }
    c.globalAlpha = 1;
  };

  if (gl && c) {
    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, shader(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0,1);}'));
    gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D t;uniform float lon,px;
const float PI=3.14159265;
void main(){vec2 p=v/${R.toFixed(2)};float r=length(p),z=sqrt(max(0.,1.-r*r)),s=${Math.sin(lat0).toFixed(5)},k=${Math.cos(lat0).toFixed(5)};
float la=asin(clamp(z*s+p.y*k,-1.,1.)),lo=lon+atan(p.x,z*k-p.y*s);
vec3 q=texture2D(t,vec2(fract(lo/(2.*PI)+.5),.5-la/PI)).rgb;
float d=dot(vec3(p,z),normalize(vec3(-.9,.45,-.2))),day=smoothstep(0.,1.,d*1.5+.25);
vec3 sea=mix(vec3(.039,.051,.18),vec3(.153,.251,.561),day);
vec3 land=mix(vec3(.106,.122,.322),mix(vec3(.31,.353,.588),vec3(.914,.922,.98),q.r),day)*(.8+.5*q.r);
vec3 c=mix(sea,land,q.b)+vec3(1.,.863,.65)*q.g*1.35*(1.-.8*day);
c=mix(c,vec3(.561,.525,.918),pow(1.-z,3.)*(.35+.6*day));
float a=clamp((1.-r)*px+.5,0.,1.),h=pow(clamp(1.-(r-1.)/.16,0.,1.),2.4)*.5;
vec4 halo=vec4(vec3(.663,.643,.933)*h,h);gl_FragColor=mix(halo,vec4(min(c,1.),1.),a);}`));
    gl.linkProgram(pr);
    const image = new Image();
    image.onload = () => {
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a');
      gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      const uLon = gl.getUniformLocation(pr, 'lon'), uPx = gl.getUniformLocation(pr, 'px');
      const fit = () => {
        size = box.clientWidth;
        const w = Math.round(size * Math.min(devicePixelRatio || 1, 2));
        cv.width = cv.height = top.width = top.height = w;
        gl.viewport(0, 0, w, w); gl.uniform1f(uPx, w / 2 * R);
      };
      const draw = time => { gl.uniform1f(uLon, lon * rad); gl.drawArrays(gl.TRIANGLES, 0, 3); overlay(time); };
      const frame = time => {
        const dt = Math.min(50, time - last); last = time;
        if (seen && size) { if (playing && !drag) lon += dt * .0045; draw(time); }
        if (!calm && (playing || drag)) requestAnimationFrame(frame);
      };
      const wake = () => { last = performance.now(); requestAnimationFrame(frame); };
      fit(); box.append(cv, top); still.style.visibility = 'hidden';
      const ro = new ResizeObserver(() => { fit(); draw(performance.now()); }); ro.observe(box);
      const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); io.observe(box);
      box.addEventListener('pointerdown', e => { drag = { x: e.clientX, lon }; box.setPointerCapture(e.pointerId); if (!playing || calm) wake(); });
      box.addEventListener('pointermove', e => { if (drag) { lon = drag.lon - (e.clientX - drag.x) / size * 110; if (calm) draw(last); } });
      for (const k of ['pointerup', 'pointercancel']) box.addEventListener(k, () => { drag = null; });
      button.hidden = calm;
      button.addEventListener('click', () => { playing = !playing; button.textContent = playing ? 'Pause globe' : 'Play globe'; if (playing) wake(); });
      document.fonts.ready.then(() => draw(0));
      wake();
    };
    image.src = '/skillinventions-website/img/earth.webp';
  }
}
