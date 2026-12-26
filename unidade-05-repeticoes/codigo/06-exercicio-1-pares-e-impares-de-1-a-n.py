# unidade-05-repeticoes | seção: Exercício 1 — Pares e ímpares de 1 a n
# Programa extraído do texto da unidade (README.md).

n = int(input("n: "))
pares = 0
impares = 0
for i in range(1, n + 1):
    if i % 2 == 0:
        pares += 1
    else:
        impares += 1
print(f"De 1 a {n}: {pares} pares e {impares} ímpares")
