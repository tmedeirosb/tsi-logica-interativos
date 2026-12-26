# unidade-08-dicionarios-tuplas-excecoes | seção: Tupla de tuplas: o cardápio fixo
# Programa extraído do texto da unidade (README.md).

CARDAPIO = (
    ("café", 3.50),
    ("pão de queijo", 4.00),
    ("suco", 6.00),
    ("coxinha", 7.50),
)

for nome, preco in CARDAPIO:       # cada elemento é uma tupla (nome, preço), desempacotada
    print(f"{nome:<15} R$ {preco:.2f}")

PRECOS = dict(CARDAPIO)            # uma sequência de pares vira dicionário
print(PRECOS["suco"])
