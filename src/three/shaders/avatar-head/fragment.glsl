#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;
uniform sampler2D uHeadTexture;
varying vec2 vUv;
varying vec3 vNormal;
varying float vOcclusion;

void main() {
    float coverage = getProgress();
    if (coverage <= 0.) discard;
    vec3 color = texture2D(uHeadTexture, vUv).rgb;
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
