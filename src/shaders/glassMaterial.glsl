// Fresnel effect for edge lighting
float fresnel = pow(1.0 - dot(normal, viewDir), 2.0);
vec3 refraction = refract(viewDir, normal, 0.95);
vec3 reflection = reflect(viewDir, normal);
finalColor = mix(refraction_color, reflection_color, fresnel);
