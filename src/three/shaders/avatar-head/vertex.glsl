#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include ../includes/avatar-progress/vertex.glsl;
varying vec2 vUv;
varying vec3 vNormal;
varying float vOcclusion;

void main() {
    #include <skinbase_vertex>
    #include <beginnormal_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <morphtarget_vertex>
    #include <skinning_vertex>
    #include <project_vertex>
    vNormal = normalMatrix * objectNormal;
    vModelProgress = getModelProgress(transformed);
    vUv = uv;
    vOcclusion = color.r;
}
