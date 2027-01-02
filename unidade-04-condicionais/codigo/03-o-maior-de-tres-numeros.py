# unidade-04-condicionais | seção: O maior de três números
# Programa extraído do texto da unidade (README.md).

a = int(input("a: "))
b = int(input("b: "))
c = int(input("c: "))
if a >= b and a >= c:
    maior = a
elif b >= c:
    maior = b
else:
    maior = c
print(f"O maior é {maior}")
