# unidade-07-funcoes | seção: Exercício 2 — Fatorial iterativo e recursivo
# Programa extraído do texto da unidade (README.md).

def fatorial_iterativo(n: int) -> int:
    """Retorne n! usando um laço (n inteiro, a partir de 0)."""
    resultado = 1
    for i in range(2, n + 1):
        resultado *= i
    return resultado


def fatorial_recursivo(n: int) -> int:
    """Retorne n! de forma recursiva (n inteiro, a partir de 0)."""
    if n == 0:
        return 1
    return n * fatorial_recursivo(n - 1)


for n in range(7):
    print(n, fatorial_iterativo(n), fatorial_recursivo(n), fatorial_iterativo(n) == fatorial_recursivo(n))
