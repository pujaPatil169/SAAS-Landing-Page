// Density function with noise for organic feel
float density = perlin3D(position * 0.1 + time * 0.02) * 0.3;
vec3 color = mix(goldenAmber, coolTeal, height_gradient);
alpha = density * distance_falloff;
