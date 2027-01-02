# unidade-08-dicionarios-tuplas-excecoes | seção: Tupla de tuplas: o cardápio fixo
# Programa extraído do texto da unidade (README.md).

CARDAPIO = (
    ("café", 3.50, "bebida"),
    ("pão de queijo", 4.00, "salgado"),
    ("suco", 6.00, "bebida"),
    ("coxinha", 7.50, "salgado"),
)

PRECOS = {}
CATEGORIAS = {}
for nome, preco, categoria in CARDAPIO:   # desempacota o trio
    PRECOS[nome] = preco
    CATEGORIAS[nome] = categoria

print(PRECOS["coxinha"])
print(CATEGORIAS["suco"])
