# unidade-04-condicionais | seção: Exercício 3 — Calculadora de áreas com menu
# Programa extraído do texto da unidade (README.md).

PI = 3.14159

print("1 - Quadrado")
print("2 - Retângulo")
print("3 - Círculo")
opcao = input("Figura: ")

match opcao:
    case "1":
        lado = float(input("Lado: "))
        area = lado ** 2
        print(f"Área do quadrado: {area:.2f}")
    case "2":
        base = float(input("Base: "))
        altura = float(input("Altura: "))
        area = base * altura
        print(f"Área do retângulo: {area:.2f}")
    case "3":
        raio = float(input("Raio: "))
        area = PI * raio ** 2
        print(f"Área do círculo: {area:.2f}")
    case _:
        print("Opção inválida.")
