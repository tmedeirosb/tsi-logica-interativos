# unidade-08-dicionarios-tuplas-excecoes | seção: Exercício 6 — O pedido de maior valor
# Programa extraído do texto da unidade (README.md).

def total_do_pedido(pedido: dict) -> float:
    """Retorne o valor do pedido: a soma de preço × quantidade dos itens."""
    return sum(item["preco"] * item["qtd"] for item in pedido["itens"])


def maior_pedido(pedidos: list) -> dict:
    """Retorne o pedido de maior valor.

    Em caso de empate, retorna o primeiro.
    Levanta ValueError se a lista estiver vazia.
    """
    if len(pedidos) == 0:
        raise ValueError("não há pedidos")
    return max(pedidos, key=total_do_pedido)


pedidos = [
    {"numero": 1, "cliente": "Ana",
     "itens": [{"preco": 3.50, "qtd": 2}, {"preco": 7.50, "qtd": 1}]},
    {"numero": 2, "cliente": "Bruno",
     "itens": [{"preco": 6.00, "qtd": 3}]},
    {"numero": 3, "cliente": "Ana",
     "itens": [{"preco": 5.00, "qtd": 1}]},
]

try:
    p = maior_pedido(pedidos)
    print(f"Maior pedido: nº {p['numero']}, de {p['cliente']} (R$ {total_do_pedido(p):.2f})")
    maior_pedido([])
except ValueError as erro:
    print(f"Aviso: {erro}")