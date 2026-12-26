# unidade-06-listas-strings-matrizes | seção: Exercício 4 — Soma abaixo da diagonal principal
# Programa extraído do texto da unidade (README.md).

m = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16],
]
soma = 0
for i in range(len(m)):
    for j in range(len(m[i])):
        if i > j:
            soma += m[i][j]
print("Soma abaixo da diagonal:", soma)
