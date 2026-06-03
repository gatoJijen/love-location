export function calcularAlmasGemelas(P, Fg, Fe, Fa, Fc, Fp, Fi) {
  if ([P, Fg, Fe, Fa, Fc, Fp, Fi].some(v => v <= 0)) {
    throw new Error("Valores inválidos");
  }
  const N = P * Fg * Fe * Fa * Fc * Fp * Fi;
  return Math.round(N);
}