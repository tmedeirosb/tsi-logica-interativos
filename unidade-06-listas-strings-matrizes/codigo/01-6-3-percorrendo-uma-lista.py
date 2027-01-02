# unidade-06-listas-strings-matrizes | seção: 6.3 Percorrendo uma lista
# Programa extraído do texto da unidade (README.md).

itens = ["café", "pão de queijo", "suco"]
precos = [3.50, 4.00, 6.00]

# Forma 1: percorrer os índices com range(len(...))
for i in range(len(itens)):
    print(f"{i + 1}. {itens[i]:<15} R$ {precos[i]:.2f}")

# Forma 2: enumerate() entrega a posição e o elemento juntos
for posicao, item in enumerate(itens, start=1):
    print(posicao, item)
