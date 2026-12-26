# unidade-07-funcoes | seção: Desempacotando na chamada
# Programa extraído do texto da unidade (README.md).

def calcular_total(*precos):
    total = 0
    for p in precos:
        total += p
    return total

def aplicar_desconto(valor, percentual=10):
    return valor * (1 - percentual / 100)

pedido = [3.50, 4.00, 6.00]
print(calcular_total(*pedido))              # o mesmo que calcular_total(3.50, 4.00, 6.00)

config = {"valor": 50, "percentual": 15}
print(aplicar_desconto(**config))           # o mesmo que aplicar_desconto(valor=50, percentual=15)
