# unidade-04-condicionais | seção: Exercício 5 — Faixas de consumo de energia
# Programa extraído do texto da unidade (README.md).

consumo = float(input("Consumo do mês (kWh): "))
moradores = int(input("Número de moradores: "))
por_pessoa = consumo / moradores
if por_pessoa < 50:
    faixa = "baixo"
elif por_pessoa < 100:
    faixa = "moderado"
elif por_pessoa < 150:
    faixa = "alto"
else:
    faixa = "muito alto"
print(f"Consumo por pessoa: {por_pessoa:.1f} kWh ({faixa})")
