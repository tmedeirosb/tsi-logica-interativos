# unidade-06-listas-strings-matrizes | seção: Acumulando sobre uma lista
# Programa extraído do texto da unidade (README.md).

precos = [3.50, 4.00, 6.00, 7.50, 5.00]
soma = 0
maior = precos[0]
for p in precos:
    soma += p
    if p > maior:
        maior = p
print(f"Soma: {soma:.2f} | Média: {soma / len(precos):.2f} | Mais caro: {maior:.2f}")
print(f"Com as funções prontas: {sum(precos):.2f} | {max(precos):.2f} | {min(precos):.2f}")
