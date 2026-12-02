// Isolated WebGL2 sprite backend. No game state, DOM replacement or per-item contexts.
export function parseKtx2(buffer){
 const bytes=new Uint8Array(buffer),v=new DataView(buffer);
 const magic=[171,75,84,88,32,50,48,187,13,10,26,10];
 if(bytes.length<104||magic.some((b,i)=>bytes[i]!==b))throw Error('Invalid KTX2 header');
 const format=v.getUint32(12,true),type=v.getUint32(16,true),width=v.getUint32(20,true),height=v.getUint32(24,true);
 if(!width||!height||width>4096||height>4096||type!==1||v.getUint32(28,true)!==0||v.getUint32(32,true)!==0||v.getUint32(36,true)!==1||v.getUint32(40,true)!==1||v.getUint32(44,true)!==0)throw Error('Only one unsupercompressed 2D level is supported in the pilot');
 const offset=Number(v.getBigUint64(80,true)),length=Number(v.getBigUint64(88,true)),raw=Number(v.getBigUint64(96,true));
 const rgba=[37,43].includes(format),block=[145,146,151,152,157,158].includes(format);
 if(!rgba&&!block)throw Error('Unsupported native KTX2 format '+format);
 const expected=rgba?width*height*4:Math.ceil(width/4)*Math.ceil(height/4)*16;
 if(!Number.isSafeInteger(offset)||offset<104||length!==expected||raw!==length||offset+length>bytes.length)throw Error('Invalid KTX2 level bounds');
 return {format,width,height,data:new Uint8Array(buffer,offset,length),byteLength:length};
}
export function gpuCapabilities(gl){
 const bptc=gl.getExtension('EXT_texture_compression_bptc'),astc=gl.getExtension('WEBGL_compressed_texture_astc');
 const formats=new Set(gl.getParameter(gl.COMPRESSED_TEXTURE_FORMATS));
 return {bc7:!!bptc&&formats.has(bptc.COMPRESSED_RGBA_BPTC_UNORM_EXT),astc:!!astc&&formats.has(astc.COMPRESSED_RGBA_ASTC_4x4_KHR),etc2:formats.has(gl.COMPRESSED_RGBA8_ETC2_EAC),rgba:true,maxSize:gl.getParameter(gl.MAX_TEXTURE_SIZE)};
}
export function selectFormat(caps){return caps.bc7?'bc7':caps.astc?'astc':caps.etc2?'etc2':'rgba';}
function shader(gl,type,source){
 const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const e=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(e)}
 return s;
}
export class SpriteDevice{
 constructor(canvas){
  this.canvas=canvas;this.gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
  if(!this.gl)throw Error('WebGL 2 unavailable');
  this.lost=false;this.textures=new Map();this.bytes=0;this.drawCalls=0;
  this.onLost=e=>{e.preventDefault();this.lost=true;this.textures.clear();this.bytes=0;this.drawCalls=0;this.onChange?.('lost')};
  this.onRestored=()=>{try{this.init();this.lost=false;this.onChange?.('restored')}catch(e){this.lost=true;this.onChange?.('error',e)}};
  canvas.addEventListener('webglcontextlost',this.onLost);canvas.addEventListener('webglcontextrestored',this.onRestored);
  this.init();
 }
 init(){
  const gl=this.gl;this.caps=gpuCapabilities(gl);
  const vs=shader(gl,gl.VERTEX_SHADER,'#version 300 es\nlayout(location=0) in vec2 pos;layout(location=1) in vec2 uv;out vec2 tex;void main(){gl_Position=vec4(pos,0.,1.);tex=uv;}');
  const fs=shader(gl,gl.FRAGMENT_SHADER,'#version 300 es\nprecision mediump float;in vec2 tex;uniform sampler2D atlas;out vec4 color;void main(){vec4 c=texture(atlas,tex);color=vec4(c.rgb*c.a,c.a);}');
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  this.program=program;this.buffer=gl.createBuffer();this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,16,0);
  gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,16,8);
  gl.useProgram(program);gl.uniform1i(gl.getUniformLocation(program,'atlas'),0);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 }
 upload(buffer){
  if(this.lost)throw Error('GPU context lost');
  return this.uploadDecoded(parseKtx2(buffer));
 }
 uploadDecoded(k,page='default'){
  if(this.lost)throw Error('GPU context lost');
  const gl=this.gl;
  if(!Number.isInteger(k.width)||!Number.isInteger(k.height)||k.width<1||k.height<1||Math.max(k.width,k.height)>Math.min(4096,this.caps.maxSize))throw Error('Atlas exceeds GPU limits');
  const expected=[37,43].includes(k.format)?k.width*k.height*4:Math.ceil(k.width/4)*Math.ceil(k.height/4)*16;
  if(!(k.data instanceof Uint8Array)||k.data.byteLength!==expected||k.byteLength!==expected)throw Error('Invalid decoded texture size');
  const f=k.format;
  const internal=[145,146].includes(f)&&this.caps.bc7?gl.getExtension('EXT_texture_compression_bptc').COMPRESSED_RGBA_BPTC_UNORM_EXT:
   [157,158].includes(f)&&this.caps.astc?gl.getExtension('WEBGL_compressed_texture_astc').COMPRESSED_RGBA_ASTC_4x4_KHR:
   [151,152].includes(f)&&this.caps.etc2?gl.COMPRESSED_RGBA8_ETC2_EAC:null;
  if(!internal&&![37,43].includes(f))throw Error('Unsupported GPU target');
  const texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  // Unlit UI: sample the stored sRGB code values directly, as the DOM image does.
  // No lighting or linear-space blending pipeline is claimed for this pilot.
  if(internal)gl.compressedTexImage2D(gl.TEXTURE_2D,0,internal,k.width,k.height,0,k.data);
  else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,k.width,k.height,0,gl.RGBA,gl.UNSIGNED_BYTE,k.data);
  const error=gl.getError();if(error!==gl.NO_ERROR){gl.deleteTexture(texture);throw Error('Texture upload GL error '+error)}
  this.release(page);
  this.textures.set(page,{texture,width:k.width,height:k.height,bytes:k.byteLength});
  this.bytes+=k.byteLength;
  return k;
 }
 release(page){
  const entry=this.textures.get(page);
  if(!entry)return;
  this.gl.deleteTexture(entry.texture);
  this.bytes-=entry.bytes;
  this.textures.delete(page);
 }
 render(sprites,cssWidth,cssHeight,dpr=1){
  if(this.lost||!this.textures.size)return false;
  const gl=this.gl,canvas=this.canvas,ratio=Math.min(Math.max(1,dpr),2);
  const width=Math.max(1,Math.round(cssWidth*ratio)),height=Math.max(1,Math.round(cssHeight*ratio));
  if(canvas.width!==width)canvas.width=width;if(canvas.height!==height)canvas.height=height;
  const vertices=[],batches=[];
  for(const s of sprites){
   const {x,y,w,h,rect}=s;
   const entry=this.textures.get(rect.page??'default');
   if(!entry||![x,y,w,h,rect.x,rect.y,rect.width,rect.height].every(Number.isFinite)||w<=0||h<=0||rect.width<=0||rect.height<=0||rect.x<0||rect.y<0||rect.x+rect.width>entry.width||rect.y+rect.height>entry.height)throw Error('Invalid sprite rectangle or missing page');
   const l=x/cssWidth*2-1,r=(x+w)/cssWidth*2-1,t=1-y/cssHeight*2,b=1-(y+h)/cssHeight*2;
   const u=rect.x/entry.width,v=rect.y/entry.height,u2=(rect.x+rect.width)/entry.width,v2=(rect.y+rect.height)/entry.height;
   const last=batches.at(-1);
   if(last?.texture===entry.texture)last.count+=6;
   else batches.push({texture:entry.texture,first:vertices.length/4,count:6});
   vertices.push(l,t,u,v,l,b,u,v2,r,t,u2,v,r,t,u2,v,l,b,u,v2,r,b,u2,v2);
  }
  gl.viewport(0,0,width,height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(this.program);gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.DYNAMIC_DRAW);
  gl.activeTexture(gl.TEXTURE0);
  for(const {texture,first,count} of batches){
   gl.bindTexture(gl.TEXTURE_2D,texture);
   gl.drawArrays(gl.TRIANGLES,first,count);
  }
  this.drawCalls=batches.length;
  if(gl.getError()!==gl.NO_ERROR)throw Error('Sprite batch draw failed');
  return true;
 }
 dispose(){
  const gl=this.gl;if(!this.lost){for(const page of this.textures.keys())this.release(page);gl.deleteBuffer(this.buffer);gl.deleteVertexArray(this.vao);gl.deleteProgram(this.program)}
  this.textures.clear();this.bytes=0;this.drawCalls=0;this.canvas.removeEventListener('webglcontextlost',this.onLost);this.canvas.removeEventListener('webglcontextrestored',this.onRestored);
 }
}
