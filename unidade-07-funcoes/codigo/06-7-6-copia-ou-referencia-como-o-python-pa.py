# unidade-07-funcoes | seção: 7.6 Cópia ou referência? Como o Python passa os argumentos
# Programa extraído do texto da unidade (README.md).

def simular_com_bolo(pedido):
    simulado = pedido.copy()   # cria uma lista NOVA, com os mesmos elementos
    simulado.append("bolo")
    return simulado

meu_pedido = ["café"]
simulacao = simular_com_bolo(meu_pedido)
print(meu_pedido, simulacao)
