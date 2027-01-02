# unidade-06-listas-strings-matrizes | seção: Percorrendo com laços aninhados
# Programa extraído do texto da unidade (README.md).

vendas = [
    [30, 25, 12],
    [28, 30, 15],
    [35, 22, 10],
]
dias = ["segunda", "terça", "quarta"]
itens = ["café", "pão de queijo", "suco"]

# Total de cada dia (soma de cada linha)
for i in range(len(vendas)):
    total_dia = 0
    for j in range(len(vendas[i])):
        total_dia += vendas[i][j]
    print(f"{dias[i]:<8}: {total_dia} itens")

# Total de cada item (soma de cada coluna)
for j in range(len(itens)):
    total_item = 0
    for i in range(len(vendas)):
        total_item += vendas[i][j]
    print(f"{itens[j]:<14}: {total_item} unidades")
