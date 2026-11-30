// Unidades aceitas no cadastro de produtos e na lista de compras.
export const UNIDADES_CADASTRO = ["kg", "g", "L", "un"] as const;

// Unidades que a pessoa pode informar ao dar baixa num produto,
// de acordo com a unidade em que ele foi cadastrado.
export function unidadesDeBaixa(unidadeProduto: string): string[] {
  if (unidadeProduto === "kg" || unidadeProduto === "g") return ["kg", "g"];
  if (unidadeProduto === "L") return ["L"];
  return ["un"];
}

// Converte a quantidade informada para a unidade do produto.
// Retorna null quando a conversão não existe (ex.: litros para kg).
export function converterParaUnidadeProduto(
  quantidade: number,
  unidadeInformada: string,
  unidadeProduto: string
): number | null {
  if (unidadeInformada === unidadeProduto) return quantidade;
  if (unidadeInformada === "kg" && unidadeProduto === "g") return arredondar(quantidade * 1000);
  if (unidadeInformada === "g" && unidadeProduto === "kg") return arredondar(quantidade / 1000);
  return null;
}

// Produtos em gramas são guardados em kg, para o impacto em kg funcionar no backend.
export function normalizarParaCadastro(
  quantidade: number | undefined,
  unidade: string
): { quantidade: number | undefined; unidade: string } {
  if (quantidade === undefined) return { quantidade, unidade };
  if (unidade === "g") return { quantidade: arredondar(quantidade / 1000), unidade: "kg" };
  return { quantidade, unidade };
}

function arredondar(valor: number) {
  return Math.round(valor * 1000) / 1000;
}
