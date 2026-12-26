# unidade-05-repeticoes | seção: Exercício 5 — Validar o DDD
# Programa extraído do texto da unidade (README.md).

while True:
    try:
        ddd = int(input("DDD: "))
    except ValueError:
        print("Digite apenas números.")
        continue
    if 11 <= ddd <= 99:
        break
    print("DDD inválido: deve estar entre 11 e 99.")
print(f"DDD {ddd} registrado.")
