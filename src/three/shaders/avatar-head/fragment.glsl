#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;
uniform sampler2D uHeadTexture;
uniform float uFrame;
varying vec2 vUv;
varying vec3 vNormal;
varying float vOcclusion;

void main() {
    float coverage = getProgress();
    if (coverage <= 0.) discard;
    vec3 color = texture2D(uHeadTexture, vUv).rgb;
    // Keep the offset uniform across the surface for stable mip selection.
    // The three lid heights occupy adjacent 256 px tiles below the portrait.
    float lid = uFrame == 4.0 ? 3.0 : mod(uFrame, 4.0);
    if (uFrame >= 8.0 && uFrame <= 10.0) lid = floor((10.0 - uFrame) * 1.5 + .5);
    if (lid > 0.0) {
        vec2 shift = vec2((lid - 2.0) * 256.0, 230.0) / 1024.0;
        vec3 eyelids = texture2D(uHeadTexture, vUv + shift).rgb;
        vec2 eyeDistance = abs(vUv * 1024.0 - vec2(512.0, 226.0));
        vec2 mask = 1.0 - smoothstep(vec2(105.0, 16.0), vec2(122.0, 23.0), eyeDistance);
        color = mix(color, eyelids, mask.x * mask.y);
    }
    vec3 n = normalize(vNormal);
    vec3 key = normalize(vec3(-0.56, 0.85, 0.72));
    float diffuse = max(dot(n, key), 0.);
    float rim = pow(1.0 - clamp(n.z, 0., 1.), 3.) * smoothstep(-0.2, 0.75, n.y + n.x * .6);
    float specular = pow(max(dot(n, normalize(key + vec3(0., 0., 1.))), 0.), 18.);
    float light = .51 + .69 * diffuse + .13 * n.y + .32 * rim;
    // The face atlas already contains soft studio lighting.
    float portrait = 1. - step(.4, vUv.y);
    light = mix(light, .62 + .38 * light, portrait);
    vec3 shaded = color * light + (.018 * specular + .017 * rim) * (1. - .65 * portrait);
    shaded *= vOcclusion;
    gl_FragColor = vec4(applyAmbient(linearToOutputTexel(vec4(shaded, 1.)).rgb), coverage);
}
