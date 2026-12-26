# unidade-07-funcoes | seção: \*args: quantos argumentos vierem
# Programa extraído do texto da unidade (README.md).

def calcular_total(*precos):
    total = 0
    for p in precos:
        total += p
    return total

print(calcular_total(3.50))
print(calcular_total(3.50, 4.00, 6.00))
print(calcular_total())
