# unidade-07-funcoes | seção: Exercício 2 — Fatorial com laço
# Programa extraído do texto da unidade (README.md).

import math


def fatorial(n: int) -> int:
    """Retorne n! usando um laço (n inteiro, a partir de 0)."""
    resultado = 1
    for i in range(2, n + 1):
        resultado *= i
    return resultado


for n in range(7):
    print(n, fatorial(n), math.factorial(n), fatorial(n) == math.factorial(n))
