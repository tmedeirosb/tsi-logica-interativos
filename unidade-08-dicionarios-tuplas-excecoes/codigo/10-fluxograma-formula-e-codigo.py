# unidade-08-dicionarios-tuplas-excecoes | seção: Fluxograma, fórmula e código
# Programa extraído do texto da unidade (README.md).

pedido = [
    {"item": "café", "preco": 3.50, "qtd": 2},
    {"item": "coxinha", "preco": 7.50, "qtd": 1},
    {"item": "suco", "preco": 6.00, "qtd": 3},
]

# Com for e acumulador (a forma que você constrói à mão)
total = 0
for item in pedido:
    total += item["preco"] * item["qtd"]
print(f"R$ {total:.2f}")

# Forma compacta: o mesmo somatório numa linha
total = sum(item["preco"] * item["qtd"] for item in pedido)
print(f"R$ {total:.2f}")
