# unidade-06-listas-strings-matrizes | seção: Ordenando: `sort()` e `sorted()`
# Programa extraído do texto da unidade (README.md).

precos = [6.0, 3.5, 7.5, 4.0, 5.0]

ordenados = sorted(precos)               # nova lista; precos não muda
print(ordenados)
print(precos)

precos.sort()                            # ordena a própria lista
print(precos)

precos.sort(reverse=True)                # do maior para o menor
print(precos)

nomes = ["suco", "bolo", "café", "coxinha"]
print(sorted(nomes))                     # strings: ordem alfabética (veja a ressalva)
