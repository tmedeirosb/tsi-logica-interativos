# unidade-07-funcoes | seção: O MDC de Euclides como função
# Programa extraído do texto da unidade (README.md).

def mdc(a: int, b: int) -> int:
    """Retorne o máximo divisor comum de a e b (algoritmo de Euclides)."""
    while b != 0:
        resto = a % b
        a = b
        b = resto
    return a

print(mdc(84, 36), mdc(17, 5), mdc(100, 75))
