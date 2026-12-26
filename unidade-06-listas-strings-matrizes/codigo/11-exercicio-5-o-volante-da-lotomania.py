# unidade-06-listas-strings-matrizes | seção: Exercício 5 — O volante da Lotomania
# Programa extraído do texto da unidade (README.md).

aposta = [3, 15, 22, 47, 50, 68, 71, 99]

volante = []
for i in range(10):
    linha = []
    for j in range(10):
        linha.append(i * 10 + j)
    volante.append(linha)

for i in range(10):
    texto = ""
    for j in range(10):
        numero = volante[i][j]
        if numero in aposta:
            texto += "XX "
        else:
            texto += f"{numero:02d} "
    print(texto)
