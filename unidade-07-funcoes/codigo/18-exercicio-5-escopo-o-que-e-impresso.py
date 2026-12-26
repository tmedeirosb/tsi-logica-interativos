# unidade-07-funcoes | seção: Exercício 5 — Escopo: o que é impresso?
# Programa extraído do texto da unidade (README.md).

x = 10

def f(x):
    x = x + 5
    return x

def g():
    return x * 2

y = f(x)
print(x, y, g())
