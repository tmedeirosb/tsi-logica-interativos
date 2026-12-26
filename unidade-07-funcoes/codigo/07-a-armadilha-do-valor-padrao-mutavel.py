# unidade-07-funcoes | seção: A armadilha do valor padrão mutável
# Programa extraído do texto da unidade (README.md).

def novo_pedido(item, itens=None):
    if itens is None:
        itens = []
    itens.append(item)
    return itens

print(novo_pedido("café"))
print(novo_pedido("suco"))
