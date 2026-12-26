# unidade-06-listas-strings-matrizes | seção: Criando uma matriz vazia (e uma armadilha)
# Programa extraído do texto da unidade (README.md).

m = []
for i in range(3):
    linha = []
    for j in range(3):
        linha.append(0)
    m.append(linha)
m[0][0] = 1
print(m)
