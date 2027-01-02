# unidade-03-dados-e-operadores | seção: Exercício 4 — Comprando uma bicicleta
# Programa extraído do texto da unidade (README.md).

DESCONTO_A_VISTA = 0.10
ACRESCIMO_6X = 0.05

preco = float(input("Preço da bicicleta: R$ "))

a_vista = preco * (1 - DESCONTO_A_VISTA)
parcela_3x = preco / 3
total_6x = preco * (1 + ACRESCIMO_6X)
parcela_6x = total_6x / 6

print(f"À vista: R$ {a_vista:.2f}")
print(f"3x sem juros: 3 x R$ {parcela_3x:.2f} = R$ {preco:.2f}")
print(f"6x com acréscimo: 6 x R$ {parcela_6x:.2f} = R$ {total_6x:.2f}")
