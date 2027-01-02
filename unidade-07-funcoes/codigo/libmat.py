# unidade-07-funcoes | seção: Exercício 3 — A biblioteca libmat.py
# Programa extraído do texto da unidade (README.md).

# libmat.py
"""Biblioteca de funções matemáticas da disciplina."""


def fatorial(n: int) -> int:
    """Retorne n! (n inteiro, a partir de 0)."""
    resultado = 1
    for i in range(2, n + 1):
        resultado *= i
    return resultado


def raiz(x: float, k: int = 2) -> float:
    """Retorne a raiz k-ésima de x (padrão: raiz quadrada).

    x: maior ou igual a 0. k: maior que 0.
    """
    return x ** (1 / k)


def eh_multiplo(a: int, b: int) -> bool:
    """Retorne True se a é múltiplo de b."""
    return a % b == 0


if __name__ == "__main__":
    print(fatorial(5) == 120, raiz(27, 3), eh_multiplo(10, 5))
