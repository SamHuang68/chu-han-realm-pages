import{r as e}from"./rolldown-runtime-D0yXDDFE.js";import{a as t,o as n}from"./framework-Dm2LD62T.js";import{t as r}from"./sitePath-yR_Sue8-.js";import{B as i,C as a,D as o,G as s,J as c,O as l,Q as u,S as d,W as f,a as p,at as m,b as ee,d as te,et as h,f as g,i as _,it as ne,j as re,k as ie,n as v,nt as y,r as b,rt as x,s as S,t as ae,tt as C,v as w,x as T}from"./react-three-fiber.esm-BsSpaXC0.js";import{n as E,t as D}from"./OrbitControls-pF4rtTEN.js";import{a as O,m as k,n as A,t as j}from"./xiangqiSceneConfig-5mG8ZSor.js";var M=parseInt(`180`.replace(/\D+/g,``)),oe=M>=125?`uv1`:`uv2`,se={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},ce={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},le=new S,N=new y,P=class extends ee{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new w([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new w([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new T(t,6,1);return this.setAttribute(`instanceStart`,new d(n,3,0)),this.setAttribute(`instanceEnd`,new d(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new T(n,t*2,1);return this.setAttribute(`instanceColorStart`,new d(r,t,0)),this.setAttribute(`instanceColorEnd`,new d(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new m(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new S);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),le.setFromBufferAttribute(t),this.boundingBox.union(le))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new c),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)N.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(N)),N.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(N));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},ue=class extends P{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},F=class extends s{constructor(e){super({type:`LineMaterial`,uniforms:h.clone(h.merge([p.common,p.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new C(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${M>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},de=new x,fe=new y,pe=new y,I=new x,L=new x,R=new x,me=new y,z=new l,B=new a,he=new y,V=new S,H=new c,U=new x,W,G;function ge(e,t,n){return U.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),U.multiplyScalar(1/U.w),U.x=G/n.width,U.y=G/n.height,U.applyMatrix4(e.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}function _e(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){B.start.fromBufferAttribute(i,r),B.end.fromBufferAttribute(a,r),B.applyMatrix4(n);let o=new y,s=new y;W.distanceSqToSegment(B.start,B.end,s,o),s.distanceTo(o)<G*.5&&t.push({point:s,pointOnLine:o,distance:W.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[oe]:null})}}function ve(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,s=e.geometry,c=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,c.count),d=-t.near;W.at(1,R),R.w=1,R.applyMatrix4(t.matrixWorldInverse),R.applyMatrix4(r),R.multiplyScalar(1/R.w),R.x*=i.x/2,R.y*=i.y/2,R.z=0,me.copy(R),z.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,s=u;t<s;t++){if(I.fromBufferAttribute(c,t),L.fromBufferAttribute(l,t),I.w=1,L.w=1,I.applyMatrix4(z),L.applyMatrix4(z),I.z>d&&L.z>d)continue;if(I.z>d){let e=I.z-L.z,t=(I.z-d)/e;I.lerp(L,t)}else if(L.z>d){let e=L.z-I.z,t=(L.z-d)/e;L.lerp(I,t)}I.applyMatrix4(r),L.applyMatrix4(r),I.multiplyScalar(1/I.w),L.multiplyScalar(1/L.w),I.x*=i.x/2,I.y*=i.y/2,L.x*=i.x/2,L.y*=i.y/2,B.start.copy(I),B.start.z=0,B.end.copy(L),B.end.z=0;let s=B.closestPointToPointParameter(me,!0);B.at(s,he);let u=o.lerp(I.z,L.z,s),f=u>=-1&&u<=1,p=me.distanceTo(he)<G*.5;if(f&&p){B.start.fromBufferAttribute(c,t),B.end.fromBufferAttribute(l,t),B.start.applyMatrix4(a),B.end.applyMatrix4(a);let r=new y,i=new y;W.distanceSqToSegment(B.start,B.end,i,r),n.push({point:i,pointOnLine:r,distance:W.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[oe]:null})}}}var ye=class extends ie{constructor(e=new P,t=new F({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)fe.fromBufferAttribute(t,e),pe.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+fe.distanceTo(pe);let i=new T(r,2,1);return e.setAttribute(`instanceDistanceStart`,new d(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new d(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;W=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;G=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),H.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?G*.5:ge(r,Math.max(r.near,H.distanceToPoint(W.origin)),s.resolution),H.radius+=c,W.intersectsSphere(H)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),V.copy(o.boundingBox).applyMatrix4(a);let l;l=n?G*.5:ge(r,Math.max(r.near,V.distanceToPoint(W.origin)),s.resolution),V.expandByScalar(l),W.intersectsBox(V)!==!1&&(n?_e(this,t):ve(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(de),this.material.uniforms.resolution.value.set(de.z,de.w))}},be=class extends ye{constructor(e=new ue,t=new F({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type=`Line2`}},K=e(t()),xe=K.forwardRef(function({points:e,color:t=16777215,vertexColors:n,linewidth:r,lineWidth:i,segments:a,dashed:o,...s},c){var l;let u=_(e=>e.size),d=K.useMemo(()=>a?new ye:new be,[a]),[f]=K.useState(()=>new F),p=(n==null||(l=n[0])==null?void 0:l.length)===4?4:3,m=K.useMemo(()=>{let r=a?new P:new ue,i=e.map(e=>{let t=Array.isArray(e);return e instanceof y||e instanceof x?[e.x,e.y,e.z]:e instanceof C?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=16777215;let e=n.map(e=>e instanceof g?e.toArray():e);r.setColors(e.flat(),p)}return r},[e,a,n,p]);return K.useLayoutEffect(()=>{d.computeLineDistances()},[e,d]),K.useLayoutEffect(()=>{o?f.defines.USE_DASH=``:delete f.defines.USE_DASH,f.needsUpdate=!0},[o,f]),K.useEffect(()=>()=>{m.dispose(),f.dispose()},[m]),K.createElement(`primitive`,E({object:d,ref:c},s),K.createElement(`primitive`,{object:m,attach:`geometry`}),K.createElement(`primitive`,E({object:f,attach:`material`,color:t,vertexColors:!!n,resolution:[u.width,u.height],linewidth:r??i??1,dashed:o,transparent:p===4},s)))}),Se=parseInt(`180`.replace(/\D+/g,``)),Ce=K.forwardRef(({scale:e=10,frames:t=1/0,opacity:n=1,width:r=1,height:a=1,blur:o=1,near:c=0,far:l=10,resolution:u=512,smooth:d=!0,color:f=`#000000`,depthWrite:p=!1,renderOrder:m,...ee},te)=>{let h=K.useRef(null),v=_(e=>e.scene),y=_(e=>e.gl),x=K.useRef(null);r*=Array.isArray(e)?e[0]:e||1,a*=Array.isArray(e)?e[1]:e||1;let[S,ae,C,w,T,D,O]=K.useMemo(()=>{let e=new ne(u,u),t=new ne(u,u);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let n=new i(r,a).rotateX(Math.PI/2),o=new ie(n),c=new re;c.depthTest=c.depthWrite=!1,c.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new g(f)}},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace(`vec4( vec3( 1.0 - fragCoordZ ), opacity );`,`vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );`)};let l=new s(se),d=new s(ce);return d.depthTest=l.depthTest=!1,[e,n,c,o,l,d,t]},[u,r,a,e,f]),k=e=>{w.visible=!0,w.material=T,T.uniforms.tDiffuse.value=S.texture,T.uniforms.h.value=e*1/256,y.setRenderTarget(O),y.render(w,x.current),w.material=D,D.uniforms.tDiffuse.value=O.texture,D.uniforms.v.value=e*1/256,y.setRenderTarget(S),y.render(w,x.current),w.visible=!1},A=0,j,M;return b(()=>{x.current&&(t===1/0||A<t)&&(A++,j=v.background,M=v.overrideMaterial,h.current.visible=!1,v.background=null,v.overrideMaterial=C,y.setRenderTarget(S),y.render(v,x.current),k(o),d&&k(o*.4),y.setRenderTarget(null),h.current.visible=!0,v.overrideMaterial=M,v.background=j)}),K.useImperativeHandle(te,()=>h.current,[]),K.createElement(`group`,E({"rotation-x":Math.PI/2},ee,{ref:h}),K.createElement(`mesh`,{renderOrder:m,geometry:ae,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},K.createElement(`meshBasicMaterial`,{transparent:!0,map:S.texture,opacity:n,depthWrite:p})),K.createElement(`orthographicCamera`,{ref:x,args:[-r/2,r/2,a/2,-a/2,c,l]}))}),we=class extends s{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${Se>=154?`colorspace_fragment`:`encodings_fragment`}>
        }
      `})}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(e){this.uniforms.pixelRatio.value=e}},Te=e=>e&&e.constructor===Float32Array,Ee=e=>[e.r,e.g,e.b],De=e=>e instanceof C||e instanceof y||e instanceof x,Oe=e=>Array.isArray(e)?e:De(e)?e.toArray():[e,e,e];function q(e,t,n){return K.useMemo(()=>{if(t!==void 0){if(Te(t))return t;if(t instanceof g){let n=Array.from({length:e*3},()=>Ee(t)).flat();return Float32Array.from(n)}else if(De(t)||Array.isArray(t)){let n=Array.from({length:e*3},()=>Oe(t)).flat();return Float32Array.from(n)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},n)},[t])}var ke=K.forwardRef(({noise:e=1,count:t=100,speed:n=1,opacity:r=1,scale:i=1,size:a,color:s,children:c,...l},u)=>{K.useMemo(()=>v({SparklesImplMaterial:we}),[]);let d=K.useRef(null),f=_(e=>e.viewport.dpr),p=Oe(i),m=K.useMemo(()=>Float32Array.from(Array.from({length:t},()=>p.map(o.randFloatSpread)).flat()),[t,...p]),ee=q(t,a,Math.random),te=q(t,r),h=q(t,n),ne=q(t*3,e),re=q(s===void 0?t*3:t,Te(s)?s:new g(s),()=>1);return b(e=>{d.current&&d.current.material&&(d.current.material.time=e.clock.elapsedTime)}),K.useImperativeHandle(u,()=>d.current,[]),K.createElement(`points`,E({key:`particle-${t}-${JSON.stringify(i)}`},l,{ref:d}),K.createElement(`bufferGeometry`,null,K.createElement(`bufferAttribute`,{attach:`attributes-position`,args:[m,3]}),K.createElement(`bufferAttribute`,{attach:`attributes-size`,args:[ee,1]}),K.createElement(`bufferAttribute`,{attach:`attributes-opacity`,args:[te,1]}),K.createElement(`bufferAttribute`,{attach:`attributes-speed`,args:[h,1]}),K.createElement(`bufferAttribute`,{attach:`attributes-color`,args:[re,3]}),K.createElement(`bufferAttribute`,{attach:`attributes-noise`,args:[ne,3]})),c||K.createElement(`sparklesImplMaterial`,{transparent:!0,pixelRatio:f,depthWrite:!1}))}),J=(e,t)=>e.reduce((e,n,r)=>e+n*t[r],0),Ae=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},je=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function Me(e,t){let n=Ae({red:[0,11,15],black:[0,11,-15],tactical:[0,1,.09],cinematic:[12,11,16]}[e]),r=Ae(je([0,1,0],n)),i=je(n,r),a=[0,.4,0],o=Math.tan(39*Math.PI/360),s=o*Math.max(.2,t),c=[-5.7,5.7].flatMap(e=>[-.4,2].flatMap(t=>[-6.4,6.4].map(n=>[e,t-a[1],n]))),l=Math.max(12,...c.flatMap(e=>[J(e,n)+Math.abs(J(e,r))/(s*.88),J(e,n)+Math.abs(J(e,i))/(o*.72)]))*1.03;return{position:n.map((e,t)=>e*l+a[t]),target:a,distance:l,direction:n,right:r,up:i,tanVertical:o,tanHorizontal:s,corners:c}}var Y=n(),X=new Map,Ne={bamboo:`/xiangqi-bamboo-cinematic-v2.webp`,palace:`/xiangqi-palace-cinematic-v1.webp`,embers:`/xiangqi-embers-cinematic-v2.webp`,frost:`/xiangqi-frost-cinematic-v2.webp`};function Z(e,t,n=`transparent`,r=256,i=!1){if(typeof document>`u`)return null;let a=`${e}|${t}|${n}|${r}|${i}`;if(X.has(a))return X.get(a);let o=document.createElement(`canvas`);o.width=r*(i?1:2),o.height=r;let s=o.getContext(`2d`);if(s.clearRect(0,0,o.width,o.height),i){let e=s.createLinearGradient(0,0,r*.35,r);e.addColorStop(0,`#d7ad62`),e.addColorStop(.22,n),e.addColorStop(.72,n),e.addColorStop(1,`#080e11`),s.beginPath(),s.arc(r/2,r/2,r*.48,0,Math.PI*2),s.fillStyle=e,s.fill(),s.strokeStyle=`#ebc17c`,s.lineWidth=r*.026,s.stroke(),s.beginPath(),s.arc(r/2,r/2,r*.429,0,Math.PI*2),s.lineWidth=r*.01,s.stroke()}else n!==`transparent`&&(s.fillStyle=n,s.fillRect(0,0,o.width,o.height));s.fillStyle=t,s.textAlign=`center`,s.textBaseline=`middle`,s.font=`700 ${Math.round(r*.62)}px "Noto Serif TC", "Microsoft JhengHei", serif`,s.shadowColor=`rgba(0,0,0,.55)`,s.shadowBlur=7,s.fillText(e,o.width/2,o.height/2+r*.03);let c=new te(o);return c.colorSpace=f,c.anisotropy=8,X.set(a,c),c}function Pe({view:e,resetToken:t,motion:n}){let{camera:r,size:i}=_(),a=(0,K.useRef)(null),o=(0,K.useRef)(0);return(0,K.useEffect)(()=>{let o=Me(e,i.width/Math.max(1,i.height)),s=a.current;s&&(s.autoRotate=!1,s.enableDamping=!1,s.update(),s.target.set(...o.target)),r.position.set(...o.position),r.lookAt(...o.target),s&&(s.update(),s.enableDamping=!0,s.autoRotate=n===`orbit`),O({component:`camera`,event:`preset_applied`,correlationId:A(`camera`),input:{view:e,resetToken:t,motion:n,aspect:Number((i.width/i.height).toFixed(2))},stateAfter:{position:r.position.toArray(),distance:o.distance}})},[r,n,t,i.height,i.width,e]),(0,Y.jsx)(D,{ref:a,makeDefault:!0,autoRotate:n===`orbit`,autoRotateSpeed:.48,enablePan:!1,enableDamping:!0,dampingFactor:.065,rotateSpeed:.58,zoomSpeed:.72,minDistance:8.8,maxDistance:120,minPolarAngle:.08,maxPolarAngle:1.3,target:[0,.35,0],onStart:()=>{o.current=performance.now(),O({component:`camera`,event:`gesture_start`,correlationId:A(`orbit`)})},onEnd:()=>O({component:`camera`,event:`gesture_end`,correlationId:A(`orbit`),elapsedMs:Math.round(performance.now()-o.current),result:{position:r.position.toArray().map(e=>Number(e.toFixed(2)))}})})}function Q({color:e}){return(0,Y.jsx)(`meshPhysicalMaterial`,{color:e,metalness:.82,roughness:.2,clearcoat:.58,clearcoatRoughness:.16})}function Fe({kind:e,metal:t,armor:n}){return e===`K`?(0,Y.jsxs)(`group`,{position:[0,1.04,0],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,children:[(0,Y.jsx)(`boxGeometry`,{args:[.31,.08,.22]}),(0,Y.jsx)(Q,{color:t})]}),[-.12,0,.12].map((e,n)=>(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[e,.09+(n===1?.035:0),0],children:[(0,Y.jsx)(`coneGeometry`,{args:[.045,.18,4]}),(0,Y.jsx)(Q,{color:t})]},e))]}):e===`A`?(0,Y.jsxs)(`group`,{position:[0,.64,-.1],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,rotation:[0,0,.7],children:[(0,Y.jsx)(`boxGeometry`,{args:[.055,.78,.055]}),(0,Y.jsx)(Q,{color:t})]}),(0,Y.jsxs)(`mesh`,{castShadow:!0,rotation:[0,0,-.7],children:[(0,Y.jsx)(`boxGeometry`,{args:[.055,.78,.055]}),(0,Y.jsx)(Q,{color:t})]}),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.34,0],children:[(0,Y.jsx)(`octahedronGeometry`,{args:[.09,0]}),(0,Y.jsx)(Q,{color:t})]})]}):e===`E`?(0,Y.jsxs)(`group`,{position:[0,.68,.13],children:[[-.25,.25].map(e=>(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[e,0,.02],rotation:[Math.PI/2,0,e<0?-.22:.22],children:[(0,Y.jsx)(`coneGeometry`,{args:[.045,.27,8]}),(0,Y.jsx)(Q,{color:`#f4ddaa`})]},e)),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.23,-.02],scale:[1.2,.76,1],children:[(0,Y.jsx)(`sphereGeometry`,{args:[.15,10,7]}),(0,Y.jsx)(Q,{color:n})]})]}):e===`H`?(0,Y.jsxs)(`group`,{position:[0,.95,.015],rotation:[-.1,0,0],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.02,.035],scale:[.85,1.3,1],children:[(0,Y.jsx)(`sphereGeometry`,{args:[.15,10,7]}),(0,Y.jsx)(Q,{color:n})]}),[-.07,.07].map(e=>(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[e,.18,0],rotation:[0,0,e<0?.12:-.12],children:[(0,Y.jsx)(`coneGeometry`,{args:[.035,.16,7]}),(0,Y.jsx)(Q,{color:t})]},e)),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,-.05,.16],rotation:[Math.PI/2,0,0],children:[(0,Y.jsx)(`capsuleGeometry`,{args:[.045,.17,3,7]}),(0,Y.jsx)(Q,{color:n})]})]}):e===`R`?(0,Y.jsxs)(`group`,{position:[0,.91,-.06],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,children:[(0,Y.jsx)(`boxGeometry`,{args:[.42,.18,.16]}),(0,Y.jsx)(Q,{color:n})]}),[-.16,0,.16].map(e=>(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[e,.16,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[.09,.18,.16]}),(0,Y.jsx)(Q,{color:t})]},e))]}):e===`C`?(0,Y.jsxs)(`group`,{position:[.27,.62,.02],rotation:[0,0,-.18],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,rotation:[0,0,Math.PI/2],children:[(0,Y.jsx)(`cylinderGeometry`,{args:[.065,.095,.58,10]}),(0,Y.jsx)(Q,{color:t})]}),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[-.24,-.1,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[.18,.12,.2]}),(0,Y.jsx)(Q,{color:n})]})]}):(0,Y.jsxs)(`group`,{position:[.27,.65,-.02],rotation:[0,0,-.12],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,children:[(0,Y.jsx)(`capsuleGeometry`,{args:[.035,.78,3,7]}),(0,Y.jsx)(Q,{color:t})]}),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.49,0],children:[(0,Y.jsx)(`coneGeometry`,{args:[.075,.22,6]}),(0,Y.jsx)(Q,{color:t})]})]})}function Ie({piece:e}){let t=e.side===`red`,n=t?{dark:`#4b070b`,armor:`#c4262e`,bright:`#ff5946`,metal:`#ffd06a`,glow:`#ff3425`,glyph:`#fff0bf`}:{dark:`#020508`,armor:`#11262e`,bright:`#59d9d0`,metal:`#dcfff9`,glow:`#56f5e3`,glyph:`#effffc`},r=(0,K.useMemo)(()=>Z(k[e.side][e.kind],n.glyph,`transparent`,192),[n.glyph,e.kind,e.side]);return(0,Y.jsxs)(`group`,{rotation:[0,t?0:Math.PI,0],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,receiveShadow:!0,position:[0,.055,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[.62,.11,.52]}),(0,Y.jsx)(`meshPhysicalMaterial`,{color:n.dark,metalness:.48,roughness:.3,clearcoat:.68,clearcoatRoughness:.2})]}),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.13,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[.51,.07,.43]}),(0,Y.jsx)(`meshPhysicalMaterial`,{color:n.bright,metalness:.62,roughness:.24,clearcoat:.66,clearcoatRoughness:.16,emissive:n.glow,emissiveIntensity:t?.18:.58})]}),[-.13,.13].map(e=>(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[e,.235,.015],children:[(0,Y.jsx)(`boxGeometry`,{args:[.13,.24,.18]}),(0,Y.jsx)(`meshStandardMaterial`,{color:n.dark,metalness:.55,roughness:.32})]},e)),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.43,0],children:[(0,Y.jsx)(`cylinderGeometry`,{args:[.2,.31,.39,6]}),(0,Y.jsx)(`meshPhysicalMaterial`,{color:n.armor,metalness:.5,roughness:.28,clearcoat:.55,clearcoatRoughness:.19,emissive:n.glow,emissiveIntensity:t?.06:.13})]}),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.665,0],scale:[1,1.08,.8],children:[(0,Y.jsx)(`capsuleGeometry`,{args:[.205,.16,3,8]}),(0,Y.jsx)(`meshPhysicalMaterial`,{color:n.bright,metalness:.58,roughness:.22,clearcoat:.62,clearcoatRoughness:.16,emissive:n.glow,emissiveIntensity:t?.075:.15})]}),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.755,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[.46,.065,.23]}),(0,Y.jsx)(`meshPhysicalMaterial`,{color:n.bright,metalness:.58,roughness:.22,clearcoat:.58,emissive:n.glow,emissiveIntensity:t?.42:.72})]}),(0,Y.jsxs)(`mesh`,{position:[0,.792,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[.33,.012,.16]}),(0,Y.jsx)(`meshBasicMaterial`,{color:t?`#ff4938`:`#64f7e8`,toneMapped:!1})]}),[-.255,.255].map(e=>(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[e,.69,0],scale:[1.25,.76,1],children:[(0,Y.jsx)(`sphereGeometry`,{args:[.13,9,6]}),(0,Y.jsx)(Q,{color:n.metal})]},e)),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.895,0],children:[(0,Y.jsx)(`sphereGeometry`,{args:[.14,10,7]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#b88665`,metalness:.08,roughness:.6})]}),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.955,-.018],scale:[1.16,.76,1.04],children:[(0,Y.jsx)(`sphereGeometry`,{args:[.15,10,7]}),(0,Y.jsx)(`meshPhysicalMaterial`,{color:n.dark,metalness:.68,roughness:.24,clearcoat:.45})]}),(0,Y.jsxs)(`mesh`,{position:[0,.67,.184],children:[(0,Y.jsx)(`planeGeometry`,{args:[.36,.18]}),(0,Y.jsx)(`meshBasicMaterial`,{map:r,transparent:!0,toneMapped:!1,depthWrite:!1})]}),(0,Y.jsx)(Fe,{kind:e.kind,metal:n.metal,armor:n.armor})]})}function Le({color:e}){return(0,Y.jsx)(xe,{points:[[0,.028,-.56],[.56,.028,0],[0,.028,.56],[-.56,.028,0],[0,.028,-.56]],color:e,lineWidth:2.4,transparent:!0,opacity:.96})}function Re({piece:e,active:t}){let n=(0,K.useMemo)(()=>Z(k[e.side][e.kind],`#fff9e5`,e.side===`red`?`#8c211e`:`#152a2b`,160,!0),[e.kind,e.side]);return(0,Y.jsx)(`sprite`,{position:[0,1.6,0],scale:t?[.9,.9,1]:[.8,.8,1],renderOrder:20,children:(0,Y.jsx)(`spriteMaterial`,{map:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1})})}function ze({piece:e,selected:t,checked:n,showBadge:r,onChoose:i}){let a=(0,K.useRef)(null),[s,c]=(0,K.useState)(!1),l=e.side===`red`,u=(0,K.useMemo)(()=>new y(e.x-4,.18,e.y-4.5),[e.x,e.y]);return(0,K.useEffect)(()=>(document.body.style.cursor=s?`pointer`:`default`,()=>{document.body.style.cursor=`default`}),[s]),b(({clock:e},n)=>{if(!a.current)return;let r=1-8e-4**n;a.current.position.x=o.lerp(a.current.position.x,u.x,r),a.current.position.z=o.lerp(a.current.position.z,u.z,r);let i=Math.abs(a.current.position.x-u.x)+Math.abs(a.current.position.z-u.z),s=t?.39+Math.sin(e.elapsedTime*4)*.035:.18+Math.min(.28,i*.18);a.current.position.y=o.lerp(a.current.position.y,s,r),a.current.rotation.y=o.lerp(a.current.rotation.y,t?Math.sin(e.elapsedTime*1.4)*.06:0,r)}),(0,Y.jsxs)(`group`,{ref:a,position:[u.x,u.y,u.z],onClick:t=>{t.stopPropagation(),!(t.delta>6)&&i(e.x,e.y,A(`piece`))},onPointerOver:e=>{e.stopPropagation(),c(!0)},onPointerOut:()=>c(!1),children:[(t||n)&&(0,Y.jsx)(`pointLight`,{color:n?`#ff3a21`:l?`#ff6247`:`#69ebc0`,intensity:n?4.5:2.8,distance:3.4,position:[0,.72,0]}),(0,Y.jsx)(Ie,{piece:e}),r&&(0,Y.jsx)(Re,{piece:e,active:t||s||n}),(t||s||n)&&(0,Y.jsx)(Le,{color:n?`#ff3822`:l?`#ff7458`:`#59e5d2`})]})}function Be({x:e,y:t,legal:n,occupied:r,palette:i,onChoose:a}){return(0,Y.jsxs)(`group`,{position:[e-4,.09,t-4.5],children:[(0,Y.jsxs)(`mesh`,{onClick:n=>{n.stopPropagation(),!(n.delta>6)&&a(e,t,A(`point`))},children:[(0,Y.jsx)(`boxGeometry`,{args:[1,.08,1]}),(0,Y.jsx)(`meshBasicMaterial`,{transparent:!0,opacity:0,depthWrite:!1})]}),n&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(`mesh`,{rotation:[Math.PI/2,0,0],position:[0,.075,0],children:[(0,Y.jsx)(`torusGeometry`,{args:[r?.48:.24,r?.04:.06,10,42]}),(0,Y.jsx)(`meshBasicMaterial`,{color:r?`#ff5a3e`:i.accent,transparent:!0,opacity:.96,toneMapped:!1})]}),(0,Y.jsx)(`pointLight`,{color:r?`#ff492f`:i.accent,intensity:1.35,distance:1.4,position:[0,.22,0]})]})]})}function Ve({move:e,palette:t}){let n=[e.from.x-4,.115,e.from.y-4.5],r=[e.to.x-4,.115,e.to.y-4.5];return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(xe,{points:[n,r],color:t.metal,lineWidth:1.5,transparent:!0,opacity:.48,dashed:!0,dashSize:.15,gapSize:.12}),[n,r].map((e,n)=>(0,Y.jsxs)(`mesh`,{position:e,rotation:[Math.PI/2,0,0],children:[(0,Y.jsx)(`ringGeometry`,{args:[n?.34:.24,n?.42:.3,40]}),(0,Y.jsx)(`meshBasicMaterial`,{color:n?t.accent:t.metal,transparent:!0,opacity:n?.62:.34,toneMapped:!1})]},n))]})}function He({point:e,color:t}){let n=(0,K.useRef)(null),r=(0,K.useRef)([]),i=(0,K.useRef)(null);return b(({clock:e})=>{if(!n.current)return;i.current===null&&(i.current=e.elapsedTime);let t=Math.min(1,(e.elapsedTime-i.current)/1.15);n.current.scale.setScalar(.25+t*2.3),r.current.forEach(e=>{e.opacity=Math.max(0,(1-t)*.85)}),n.current.visible=t<1}),(0,Y.jsxs)(`group`,{ref:n,position:[e.x-4,.2,e.y-4.5],children:[[0,.22,.44].map((e,n)=>(0,Y.jsxs)(`mesh`,{position:[0,e,0],rotation:[Math.PI/2,0,0],children:[(0,Y.jsx)(`torusGeometry`,{args:[.22+n*.1,.035,8,36]}),(0,Y.jsx)(`meshBasicMaterial`,{ref:e=>{e&&(r.current[n]=e)},color:t,transparent:!0,toneMapped:!1})]},e)),(0,Y.jsx)(`pointLight`,{color:t,intensity:7,distance:4})]})}function Ue(e){let t=(0,K.useMemo)(()=>Z(`楚河`,`#cfe4db`,`transparent`,256),[]),n=(0,K.useMemo)(()=>Z(`漢界`,`#f0d49b`,`transparent`,256),[]),r=(0,K.useMemo)(()=>{let e=[];for(let t=0;t<10;t++)e.push([[-4,.074,t-4.5],[4,.074,t-4.5]]);for(let t=-4;t<=4;t++)Math.abs(t)===4?e.push([[t,.074,-4.5],[t,.074,4.5]]):(e.push([[t,.074,-4.5],[t,.074,-.5]]),e.push([[t,.074,.5],[t,.074,4.5]]));return e.push([[-1,.076,-4.5],[1,.076,-2.5]],[[1,.076,-4.5],[-1,.076,-2.5]],[[-1,.076,2.5],[1,.076,4.5]],[[1,.076,2.5],[-1,.076,4.5]]),e},[]);return(0,Y.jsxs)(`group`,{children:[(0,Y.jsxs)(`mesh`,{receiveShadow:!0,position:[0,-.5,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[10.9,.62,12.4]}),(0,Y.jsx)(`meshStandardMaterial`,{color:e.palette.floor,metalness:.68,roughness:.24})]}),(0,Y.jsxs)(`mesh`,{receiveShadow:!0,position:[0,-.17,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[10.25,.24,11.7]}),(0,Y.jsx)(`meshStandardMaterial`,{color:e.palette.wood,metalness:.42,roughness:.36})]}),(0,Y.jsxs)(`mesh`,{receiveShadow:!0,position:[0,-.02,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[9.45,.12,10.65]}),(0,Y.jsx)(`meshStandardMaterial`,{color:e.palette.metal,metalness:.35,roughness:.42})]}),(0,Y.jsxs)(`mesh`,{receiveShadow:!0,position:[0,.05,0],rotation:[-Math.PI/2,0,0],children:[(0,Y.jsx)(`planeGeometry`,{args:[8.62,9.62]}),(0,Y.jsx)(`meshStandardMaterial`,{color:e.palette.board,metalness:.04,roughness:.76})]}),(0,Y.jsxs)(`mesh`,{position:[0,.064,0],rotation:[-Math.PI/2,0,0],children:[(0,Y.jsx)(`planeGeometry`,{args:[8.05,1]}),(0,Y.jsx)(`meshStandardMaterial`,{color:e.palette.river,metalness:.18,roughness:.62,transparent:!0,opacity:.82})]}),r.map((t,n)=>(0,Y.jsx)(xe,{points:t,color:e.palette.line,lineWidth:1.15,transparent:!0,opacity:.9},n)),[{x:-2.15,texture:t},{x:2.15,texture:n}].map(({x:e,texture:t})=>(0,Y.jsxs)(`mesh`,{position:[e,.087,0],rotation:[-Math.PI/2,0,0],children:[(0,Y.jsx)(`planeGeometry`,{args:[2.25,.58]}),(0,Y.jsx)(`meshBasicMaterial`,{map:t,transparent:!0,toneMapped:!1})]},e)),e.lastMove&&(0,Y.jsx)(Ve,{move:e.lastMove,palette:e.palette}),Array.from({length:90},(t,n)=>{let r=n%9,i=Math.floor(n/9);return(0,Y.jsx)(Be,{x:r,y:i,legal:e.legal.some(e=>e.x===r&&e.y===i),occupied:e.board.some(e=>e.x===r&&e.y===i),palette:e.palette,onChoose:e.onChoose},n)}),e.board.map(t=>(0,Y.jsx)(ze,{piece:t,selected:t.id===e.selectedId,checked:t.kind===`K`&&t.side===e.checkSide,showBadge:e.showBadges,onChoose:e.onChoose},t.id)),e.captureEffects&&e.capturePoint&&e.captureToken>0&&(0,Y.jsx)(He,{point:e.capturePoint,color:e.palette.ember},e.captureToken),[[-4.92,-5.58],[4.92,-5.58],[-4.92,5.58],[4.92,5.58]].map(([t,n],r)=>(0,Y.jsxs)(`group`,{position:[t,.04,n],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,children:[(0,Y.jsx)(`cylinderGeometry`,{args:[.21,.29,.45,10]}),(0,Y.jsx)(`meshStandardMaterial`,{color:e.palette.wood,metalness:.74,roughness:.24})]}),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.32,0],children:[(0,Y.jsx)(`sphereGeometry`,{args:[.18,12,9]}),(0,Y.jsx)(`meshStandardMaterial`,{color:e.palette.metal,metalness:.84,roughness:.18})]})]},r))]})}function We({color:e}){let t=(0,K.useRef)(null);return b(({clock:e})=>{t.current&&(t.current.scale.y=1+Math.sin(e.elapsedTime*8+t.current.position.x)*.16,t.current.rotation.y+=.014)}),(0,Y.jsxs)(`group`,{ref:t,position:[0,.72,0],children:[(0,Y.jsxs)(`mesh`,{position:[0,.12,0],children:[(0,Y.jsx)(`sphereGeometry`,{args:[.24,14,10]}),(0,Y.jsx)(`meshBasicMaterial`,{color:e,transparent:!0,opacity:.72,toneMapped:!1})]}),(0,Y.jsxs)(`mesh`,{position:[0,.38,0],children:[(0,Y.jsx)(`coneGeometry`,{args:[.18,.76,12]}),(0,Y.jsx)(`meshBasicMaterial`,{color:e,transparent:!0,opacity:.9,toneMapped:!1})]}),(0,Y.jsxs)(`mesh`,{position:[0,.31,.02],scale:[.48,.76,.48],children:[(0,Y.jsx)(`sphereGeometry`,{args:[.22,12,8]}),(0,Y.jsx)(`meshBasicMaterial`,{color:`#ffd99a`,transparent:!0,opacity:.95,toneMapped:!1})]})]})}function Ge({x:e,z:t,side:n}){let r=(0,K.useRef)(null),i=(0,K.useMemo)(()=>Z(n===`red`?`楚`:`漢`,`#f6dda1`,n===`red`?`#6c1712`:`#0b4b3d`,192),[n]);return b(({clock:t})=>{r.current&&(r.current.rotation.z=Math.sin(t.elapsedTime*.7+e)*.025)}),(0,Y.jsxs)(`group`,{position:[e,3.1,t],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.7,0],children:[(0,Y.jsx)(`cylinderGeometry`,{args:[.035,.035,2.6,8]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#9a763e`,metalness:.8,roughness:.24})]}),(0,Y.jsx)(`group`,{ref:r,children:(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.1,0],children:[(0,Y.jsx)(`planeGeometry`,{args:[1.2,2.15,1,6]}),(0,Y.jsx)(`meshStandardMaterial`,{map:i,side:2,metalness:.08,roughness:.82})]})})]})}function Ke({theme:e,quality:t,onReady:n}){let{scene:i,size:a}=_(),[o,s]=(0,K.useState)(null);return(0,K.useEffect)(()=>{let i=!0,a=A(`environment`),o=performance.now();return O({component:`scene`,event:`environment_load_started`,correlationId:a,input:{theme:e}}),new u().load(r(Ne[e]),e=>{e.colorSpace=f,e.anisotropy=t===`cinematic`?8:2,i&&(s(e),window.requestAnimationFrame(n),O({component:`scene`,event:`environment_load_succeeded`,correlationId:a,elapsedMs:Math.round(performance.now()-o),result:{width:e.image?.width,height:e.image?.height}}))},void 0,e=>{O({component:`scene`,event:`environment_load_failed`,correlationId:a,elapsedMs:Math.round(performance.now()-o),error:e instanceof Error?e.message:String(e)}),i&&n()}),()=>{i=!1}},[n,t,e]),(0,K.useEffect)(()=>(i.backgroundIntensity=t===`cinematic`?1.45:1.12,()=>{i.backgroundIntensity=1}),[t,i]),(0,K.useEffect)(()=>{if(!o||!o.image||a.width<=0||a.height<=0)return;let e=o.image,t=e.width/e.height,n=a.width/a.height;if(n<t){let e=n/t;o.repeat.set(e,1),o.offset.set((1-e)/2,0)}else{let e=t/n;o.repeat.set(1,e),o.offset.set(0,(1-e)/2)}o.needsUpdate=!0},[a.height,a.width,o]),o?(o.colorSpace=f,o.needsUpdate=!0,(0,Y.jsx)(`primitive`,{object:o,attach:`background`})):null}function qe({x:e,z:t,side:n,palette:r}){let i=n===`red`?`#8b281e`:`#17483d`;return(0,Y.jsxs)(`group`,{position:[e,.42,t],rotation:[0,e<0?.36:-.36,0],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,rotation:[0,0,Math.PI/2],children:[(0,Y.jsx)(`cylinderGeometry`,{args:[.82,.82,.54,32]}),(0,Y.jsx)(`meshStandardMaterial`,{color:i,metalness:.08,roughness:.68})]}),[-.29,.29].map(e=>(0,Y.jsxs)(`mesh`,{position:[e,0,0],rotation:[0,Math.PI/2,0],children:[(0,Y.jsx)(`torusGeometry`,{args:[.73,.065,12,48]}),(0,Y.jsx)(`meshStandardMaterial`,{color:r.metal,metalness:.78,roughness:.22})]},e)),(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,-.78,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[1.5,.16,.32]}),(0,Y.jsx)(`meshStandardMaterial`,{color:r.wood,roughness:.72})]}),[-.58,.58].map(e=>(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[e,-.39,0],rotation:[0,0,e<0?-.16:.16],children:[(0,Y.jsx)(`boxGeometry`,{args:[.14,.8,.2]}),(0,Y.jsx)(`meshStandardMaterial`,{color:r.wood,roughness:.72})]},e))]})}function $({x:e,z:t,palette:n,intensity:r}){return(0,Y.jsxs)(`group`,{position:[e,.12,t],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[0,.23,0],children:[(0,Y.jsx)(`cylinderGeometry`,{args:[.62,.42,.42,20]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#17100c`,metalness:.7,roughness:.32})]}),(0,Y.jsxs)(`mesh`,{position:[0,.48,0],rotation:[Math.PI/2,0,0],children:[(0,Y.jsx)(`torusGeometry`,{args:[.53,.085,12,36]}),(0,Y.jsx)(`meshStandardMaterial`,{color:n.metal,metalness:.84,roughness:.22})]}),(0,Y.jsx)(We,{color:n.ember}),(0,Y.jsx)(`pointLight`,{color:n.ember,intensity:r,distance:10,position:[0,1.1,0]})]})}function Je({palette:e}){return(0,Y.jsxs)(`group`,{children:[(0,Y.jsxs)(`mesh`,{receiveShadow:!0,position:[0,-.78,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[20,.2,20]}),(0,Y.jsx)(`meshStandardMaterial`,{color:e.floor,metalness:.12,roughness:.92})]}),(0,Y.jsxs)(`mesh`,{receiveShadow:!0,position:[0,-.65,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[14.8,.16,14.8]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#292722`,metalness:.08,roughness:.88})]})]})}function Ye({theme:e,quality:t,palette:n,onBackdropReady:r}){let i=(0,K.useMemo)(()=>Array.from({length:t===`cinematic`?18:10},(e,n)=>({x:(n<(t===`cinematic`?9:5)?-1:1)*(9.1+n%5*.7),z:-8+n%9*2,h:5.4+n%4*1.05,r:-.07+n%3*.055})),[t]);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ke,{theme:e,quality:t,onReady:r}),(0,Y.jsx)(Je,{palette:n}),e===`bamboo`&&i.map((e,t)=>(0,Y.jsxs)(`group`,{position:[e.x,e.h/2-.5,e.z],rotation:[0,0,e.r],children:[(0,Y.jsxs)(`mesh`,{castShadow:!0,children:[(0,Y.jsx)(`cylinderGeometry`,{args:[.09,.14,e.h,14]}),(0,Y.jsx)(`meshStandardMaterial`,{color:t%2?`#102d22`:`#28553c`,roughness:.9})]}),[-.42,.12,.54].map(t=>(0,Y.jsxs)(`group`,{position:[0,e.h*.18+t,0],children:[(0,Y.jsxs)(`mesh`,{position:[-.28,0,0],rotation:[0,0,-.92],children:[(0,Y.jsx)(`coneGeometry`,{args:[.14,.95,8]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#2b6244`,roughness:.94})]}),(0,Y.jsxs)(`mesh`,{position:[.28,.08,0],rotation:[0,0,.92],children:[(0,Y.jsx)(`coneGeometry`,{args:[.14,.95,8]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#1d4934`,roughness:.94})]})]},t))]},t)),e===`frost`&&Array.from({length:10},(e,t)=>(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[(t%2?-1:1)*(9.4+t%3*.9),-.22,-7.4+t*1.55],rotation:[t*.17,t*.7,.18],children:[(0,Y.jsx)(`dodecahedronGeometry`,{args:[.48+t%3*.12,1]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#6fa8b4`,metalness:.34,roughness:.28,emissive:`#174356`,emissiveIntensity:.24})]},t)),e===`embers`&&Array.from({length:11},(e,t)=>(0,Y.jsxs)(`mesh`,{castShadow:!0,position:[(t%2?-1:1)*(9.1+t%3),-.2,-7.5+t*1.5],rotation:[0,t*.7,.15],children:[(0,Y.jsx)(`dodecahedronGeometry`,{args:[.38+t%3*.14,1]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#26100d`,roughness:.95,emissive:`#5e130b`,emissiveIntensity:.24})]},t)),(0,Y.jsx)($,{x:-7.1,z:-6.2,palette:n,intensity:e===`embers`?13:7.5}),(0,Y.jsx)($,{x:7.1,z:-6.2,palette:n,intensity:e===`embers`?13:7.5}),(0,Y.jsx)($,{x:-7.1,z:6.2,palette:n,intensity:e===`embers`?13:7.5}),(0,Y.jsx)($,{x:7.1,z:6.2,palette:n,intensity:e===`embers`?13:7.5}),(0,Y.jsx)(qe,{x:-8.7,z:3.6,side:`red`,palette:n}),(0,Y.jsx)(qe,{x:8.7,z:-3.6,side:`black`,palette:n}),(0,Y.jsx)(Ge,{x:-8.2,z:0,side:`red`}),(0,Y.jsx)(Ge,{x:8.2,z:0,side:`black`}),(0,Y.jsx)(ke,{count:t===`cinematic`?92:46,scale:[24,10,24],size:t===`cinematic`?1.8:1.2,speed:e===`embers`?.7:.22,color:e===`frost`?`#bceeff`:n.metal,opacity:e===`embers`?.52:.34})]})}function Xe({brightness:e}){let{gl:t}=_();return(0,K.useEffect)(()=>{t.toneMappingExposure=e},[e,t]),null}function Ze(e){let t=j[e.theme].palette,{size:n}=_(),r=n.width<=700;return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Xe,{brightness:e.brightness}),(0,Y.jsx)(`color`,{attach:`background`,args:[t.background]}),(0,Y.jsx)(`fog`,{attach:`fog`,args:[t.fog,r?22:e.theme===`embers`?12:15,r?62:35]}),(0,Y.jsx)(`ambientLight`,{intensity:r?1.02:e.theme===`embers`?.52:.68,color:t.key}),(0,Y.jsx)(`hemisphereLight`,{intensity:r?1.16:.82,color:t.key,groundColor:t.floor}),(0,Y.jsx)(`directionalLight`,{castShadow:e.quality===`cinematic`,position:[-6,12,8],intensity:r?4.15:3.1,color:t.key,"shadow-mapSize":[e.quality===`cinematic`?1536:768,e.quality===`cinematic`?1536:768],"shadow-camera-left":-10,"shadow-camera-right":10,"shadow-camera-top":10,"shadow-camera-bottom":-10}),(0,Y.jsx)(`pointLight`,{position:[7,8,-8],intensity:13,distance:28,color:t.fill}),(0,Y.jsx)(`pointLight`,{position:[-7,5,8],intensity:10,distance:22,color:t.ember}),(0,Y.jsx)(Ye,{theme:e.theme,quality:e.quality,palette:t,onBackdropReady:e.onBackdropReady}),(0,Y.jsx)(Ue,{...e,palette:t}),e.quality===`cinematic`&&(0,Y.jsx)(Ce,{position:[0,-.76,0],opacity:.62,scale:20,blur:2.35,far:8,resolution:384}),(0,Y.jsx)(Pe,{view:e.cameraView,resetToken:e.resetToken,motion:e.cameraMotion})]})}var Qe=class extends K.Component{constructor(...e){super(...e),this.state={error:null}}static getDerivedStateFromError(e){return{error:e}}componentDidCatch(e){this.props.onError(e)}render(){return this.state.error?(0,Y.jsxs)(`div`,{className:`webgl-fallback`,children:[(0,Y.jsx)(`strong`,{children:`3D 戰場暫時無法啟動`}),(0,Y.jsx)(`button`,{onClick:this.props.onFallback,children:`改用 2D 棋盤繼續`})]}):this.props.children}};function $e(e){let[t,n]=(0,K.useState)(null),r=t===e.theme,i=(0,K.useMemo)(()=>()=>n(e.theme),[e.theme]);return(0,Y.jsx)(Qe,{onFallback:e.onFallback,onError:e=>O({component:`scene`,event:`render_error`,correlationId:A(`webgl`),error:e.message}),children:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ae,{className:`xiangqi-canvas`,shadows:e.quality===`cinematic`,dpr:e.quality===`cinematic`?[1,1.5]:[1,1.2],camera:{position:[12.8,7.2,16.2],fov:39,near:.1,far:90},gl:{antialias:!0,alpha:!1,powerPreference:`high-performance`},onCreated:({gl:t})=>{t.outputColorSpace=f,t.toneMapping=4,t.toneMappingExposure=e.brightness,O({component:`scene`,event:`webgl_ready`,correlationId:A(`webgl`),result:{renderer:t.info.render,theme:e.theme,quality:e.quality}})},onPointerMissed:t=>{t.type===`click`&&e.onDeselect()},children:(0,Y.jsx)(Ze,{...e,onBackdropReady:i})}),!r&&(0,Y.jsxs)(`div`,{className:`scene-loading scene-loading-overlay`,role:`status`,children:[(0,Y.jsx)(`i`,{}),(0,Y.jsxs)(`span`,{children:[(0,Y.jsx)(`small`,{children:`PREPARING THE REALM`}),(0,Y.jsxs)(`strong`,{children:[j[e.theme].label,`列陣中`]})]})]})]})})}export{j as REALM_THEMES,$e as default};