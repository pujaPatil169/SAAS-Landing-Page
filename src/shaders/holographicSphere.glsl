// Electrical arcing with random branching
float electrical_intensity = noise(time * 8.0 + position.x);
vec3 spark_color = vec3(1.0, 0.8, 0.3) * electrical_intensity;
// Add chromatic aberration for energy effect
