# unidade-05-repeticoes | seção: Exercício 7 — Uma aproximação do número e
# Programa extraído do texto da unidade (README.md).

n = int(input("Somar até qual n? "))
soma = 0
fatorial = 1                  # 0! = 1
for k in range(0, n + 1):
    if k > 0:
        fatorial *= k         # k! = (k-1)! * k
    soma += 1 / fatorial
print(f"e ≈ {soma:.10f}")
