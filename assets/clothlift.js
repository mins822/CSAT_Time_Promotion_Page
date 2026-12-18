class ClothLift {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.options = options;
    const contextOptions = {
      antialias: false,
      alpha: true,
      premultipliedAlpha: false,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance"
    };
    this.context = canvas.getContext("webgl", contextOptions) ||
      canvas.getContext("experimental-webgl", contextOptions);
    this.fallbackContext = null;
    this.usesCanvasFallback = false;
    this.isSupported = false;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.H = 0;
    this.fromH = 0;
    this.toH = 0;
    this.transitionStart = 0;
    this.transitionDuration = 1600;
    this.raf = 0;
    this.geometry = { cx: 0, cy: 0, R: 1 };

    if (this.context) {
      try {
        this.initProgram();
        this.isSupported = true;
      } catch (error) {
        console.warn("ClothLift WebGL shader failed; switching to 2D renderer.", error);
        this.activateCanvasFallback(true);
      }
    } else {
      this.activateCanvasFallback(false);
    }

    this.resize = this.resize.bind(this);
    this.observer = null;
    if (this.canvas.parentElement && "ResizeObserver" in window) {
      this.observer = new ResizeObserver(this.resize);
      this.observer.observe(this.canvas.parentElement);
    }
    window.addEventListener("resize", this.resize, { passive: true });
    this.resize();
  }

  activateCanvasFallback(replaceCanvas) {
    if (replaceCanvas) {
      const oldCanvas = this.canvas;
      const fallbackCanvas = document.createElement("canvas");
      fallbackCanvas.id = oldCanvas.id;
      fallbackCanvas.className = oldCanvas.className;
      fallbackCanvas.style.cssText = oldCanvas.style.cssText;
      fallbackCanvas.setAttribute("aria-hidden", "true");
      oldCanvas.replaceWith(fallbackCanvas);
      this.canvas = fallbackCanvas;
    }
    this.context = null;
    this.program = null;
    this.fallbackContext = this.canvas.getContext("2d");
    this.usesCanvasFallback = Boolean(this.fallbackContext);
    this.isSupported = this.usesCanvasFallback;
  }

  initProgram() {
    const gl = this.context;
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("Unable to allocate ClothLift shader.");
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const message = gl.getShaderInfoLog(shader) || "Shader compile failed";
        gl.deleteShader(shader);
        throw new Error(message);
      }
      return shader;
    };
    const program = gl.createProgram();
    if (!program) throw new Error("Unable to allocate ClothLift program.");
    gl.attachShader(program, compile(gl.VERTEX_SHADER, ClothLift.VS));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, ClothLift.FS));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || "Program link failed");
    }
    this.program = program;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
    this.U = {};
    ["uRes", "uC", "uR", "uH", "uB", "uS"].forEach((key) => {
      this.U[key] = gl.getUniformLocation(program, key);
    });
  }

  resize() {
    const parent = this.canvas.parentElement;
    const rect = parent ? parent.getBoundingClientRect() : this.canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.round(width * this.dpr));
    this.canvas.height = Math.max(1, Math.round(height * this.dpr));
    this.geometry = this.options.layout
      ? this.options.layout(width, height, rect)
      : { cx: width / 2, cy: height * 0.435, R: Math.min(width * 0.38, height * 0.27, 330) };

    if (this.context) this.context.viewport(0, 0, this.canvas.width, this.canvas.height);
    this.draw();
  }

  setLift(_index, target) {
    this.fromH = this.H;
    this.toH = Math.max(0, Math.min(1, target));
    this.transitionStart = performance.now();
    if (!this.raf) this.raf = requestAnimationFrame((now) => this.frame(now));
  }

  setHeight(value) {
    this.H = Math.max(0, Math.min(1, value));
    this.fromH = this.toH = this.H;
    this.draw();
  }

  frame(now) {
    const progress = Math.max(0, Math.min(1, (now - this.transitionStart) / this.transitionDuration));
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
    this.H = this.fromH + (this.toH - this.fromH) * eased;
    this.draw();
    if (progress < 1) {
      this.raf = requestAnimationFrame((next) => this.frame(next));
    } else {
      this.H = this.toH;
      this.raf = 0;
      this.draw();
    }
  }

  draw() {
    if (this.usesCanvasFallback) {
      this.drawCanvasFallback();
      return;
    }
    const gl = this.context;
    if (!gl || !this.program) return;
    const d = this.dpr;
    const { cx, cy, R } = this.geometry;
    gl.useProgram(this.program);
    gl.uniform2f(this.U.uRes, this.canvas.width, this.canvas.height);
    gl.uniform2f(this.U.uC, cx * d, (this.canvas.height / d - cy) * d);
    gl.uniform1f(this.U.uR, R * d);
    gl.uniform1f(this.U.uH, this.H);
    gl.uniform1f(this.U.uB, 1);
    gl.uniform1f(this.U.uS, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  drawCanvasFallback() {
    const ctx = this.fallbackContext;
    if (!ctx) return;
    const d = this.dpr;
    const width = this.canvas.width / d;
    const height = this.canvas.height / d;
    const { cx, cy, R } = this.geometry;
    const lift = this.H;

    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const parentColor = this.canvas.parentElement
      ? getComputedStyle(this.canvas.parentElement).backgroundColor
      : "";
    ctx.fillStyle = parentColor && parentColor !== "rgba(0, 0, 0, 0)" ? parentColor : "#ecebe9";
    ctx.fillRect(0, 0, width, height);
    if (lift <= 0.001) return;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, 0.94);
    ctx.globalAlpha = lift;
    ctx.shadowColor = "rgba(35,31,28,.34)";
    ctx.shadowBlur = R * 0.16 * lift;
    ctx.shadowOffsetX = R * 0.055 * lift;
    ctx.shadowOffsetY = R * 0.09 * lift;

    const face = ctx.createRadialGradient(-R * 0.3, -R * 0.36, R * 0.04, 0, 0, R * 1.18);
    face.addColorStop(0, "#fffefa");
    face.addColorStop(0.58, "#f8f7f3");
    face.addColorStop(0.9, "#eeede9");
    face.addColorStop(1, "#e7e6e2");
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fillStyle = face;
    ctx.fill();

    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.lineWidth = Math.max(0.6, R * 0.004);
    ctx.strokeStyle = `rgba(90,86,80,${0.09 * lift})`;
    ctx.stroke();

    const sheen = ctx.createRadialGradient(-R * 0.34, -R * 0.4, R * 0.02, -R * 0.1, -R * 0.1, R * 1.1);
    sheen.addColorStop(0, `rgba(255,255,255,${0.32 * lift})`);
    sheen.addColorStop(0.6, `rgba(255,255,255,${0.12 * lift})`);
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fill();
    ctx.restore();
  }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.observer?.disconnect();
    window.removeEventListener("resize", this.resize);
  }
}
ClothLift.VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
ClothLift.FS = "precision highp float;\nuniform vec2 uRes,uC;uniform float uR,uH,uB,uS;\nfloat hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\nvec2 evalMembrane(float r,float H){if(H<=1e-5)return vec2(0.);float fillet=.036*(1.3-.3*H);float rInner=1.-fillet,rOuter=1.+fillet,width=2.*fillet;float L=.135*(.55+.45*sqrt(H));float decayP=1.75,uMax=2.5;float h=.34*H;float s=clamp((r-rInner)/width,0.,1.);float dEff=max(r-rOuter,0.)+fillet*s*s*s*(2.-s);float ddDr=s*s*(3.-2.*s);float u=dEff/L;float u1=1.+u;float core=pow(u1,-decayP)*exp(-.08*u*u/u1);float dcoreDu=core*(-decayP/u1-(.16*u+.08*u*u)/(u1*u1));float w=clamp(1.-u/uMax,0.,1.);float win=w*w*w*(10.-15.*w+6.*w*w);float dwinDu=u<uMax?-30.*w*w*(1.-w)*(1.-w)/uMax:0.;float factor=core*win;float dfdu=dcoreDu*win+core*dwinDu;float z=h*factor;float dzdr=(h/L)*dfdu*ddDr;return vec2(z,dzdr);}\nvoid main(){vec2 f=gl_FragCoord.xy,q=(f-uC)/uR;float r=length(q);vec2 dir=r>1e-5?q/r:vec2(1.,0.);vec2 mem=evalMembrane(r,uH);float hb=mem.x,dzdr=mem.y;vec2 grad=dzdr*dir;vec2 wv=f*1.9;vec2 mb=.01*vec2(cos(wv.x)*sin(wv.y),sin(wv.x)*cos(wv.y));vec3 n=normalize(vec3(-grad.x-mb.x,-grad.y-mb.y,1.));vec3 L=normalize(vec3(-.6,.6,.42));float diff=dot(n,L)-L.z;float occ=0.;if(uH>1e-4&&r>.96){for(int i=1;i<=16;i++){float t=float(i)*.016;float rs=length(q+L.xy*t);float zs=evalMembrane(rs,uH).x;occ=max(occ,max(0.,(zs-hb)/(t+.012)));}}float shDrop=occ/(1.+1.15*occ);float sh=1.-shDrop;float lf=dot(f/uRes-.5,vec2(-.7,.7));float g=diff<0.?.36*diff:.16*diff/(1.+1.6*diff);vec3 cloth=vec3(.945,.94,.935)*(.98+g)*(1.-.34*(1.-sh))*(1.+.10*lf);vec3 hi=max(cloth-.9,0.);cloth=min(cloth,vec3(.9))+hi/(1.+10.*hi);vec3 sepia=vec3(.915,.872,.788)*(.98+g)*(1.-.34*(1.-sh))*(1.+.10*lf);vec3 shi=max(sepia-.88,0.);sepia=min(sepia,vec3(.88))+shi/(1.+10.*shi);vec3 dark=(vec3(.035,.037,.04)+vec3(.16,.17,.18)*max(diff,0.))*(1.-.5*(1.-sh));vec3 baseCol=mix(dark,cloth,uB);vec3 col=mix(baseCol,sepia,uS)+(hash(f)-.5)/255.;gl_FragColor=vec4(col,1.);}";
window.ClothLift = ClothLift;