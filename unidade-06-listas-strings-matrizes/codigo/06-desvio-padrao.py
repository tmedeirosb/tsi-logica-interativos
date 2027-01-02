# unidade-06-listas-strings-matrizes | seção: Desvio padrão
# Programa extraído do texto da unidade (README.md).

alturas = [1.60, 1.75, 1.68, 1.82, 1.55, 1.70, 1.64, 1.90, 1.72, 1.58]
n = len(alturas)

soma = 0
for x in alturas:                       # Σ xᵢ
    soma += x
media = soma / n                        # x̄ = (1/n) Σ xᵢ

soma_quadrados = 0
for x in alturas:                       # Σ (xᵢ − x̄)²
    soma_quadrados += (x - media) ** 2
desvio = (soma_quadrados / n) ** 0.5    # σ = √(... / n)

print(f"Média: {media:.3f} m | Desvio padrão: {desvio:.3f} m")
