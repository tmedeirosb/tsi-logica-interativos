# unidade-07-funcoes | seção: 7.3 Retornar não é imprimir
# Programa extraído do texto da unidade (README.md).

def total_imprime(preco, qtd):
    print(preco * qtd)

def total_retorna(preco, qtd):
    return preco * qtd

total_imprime(3.50, 2)
resultado = total_retorna(3.50, 2)
print(resultado)
