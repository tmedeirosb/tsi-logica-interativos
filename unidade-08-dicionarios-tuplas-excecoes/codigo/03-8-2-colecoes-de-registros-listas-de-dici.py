# unidade-08-dicionarios-tuplas-excecoes | seção: 8.2 Coleções de registros: listas de dicionários
# Programa extraído do texto da unidade (README.md).

pedidos = [
    {"numero": 1, "cliente": "Ana", "item": "café", "qtd": 2, "preco": 3.50},
    {"numero": 2, "cliente": "Bruno", "item": "coxinha", "qtd": 1, "preco": 7.50},
    {"numero": 3, "cliente": "Ana", "item": "suco", "qtd": 1, "preco": 6.00},
]

print(pedidos[1]["cliente"])         # o cliente do segundo pedido

total_ana = 0
for p in pedidos:
    if p["cliente"] == "Ana":
        total_ana += p["qtd"] * p["preco"]
print(f"Ana gastou R$ {total_ana:.2f}")
