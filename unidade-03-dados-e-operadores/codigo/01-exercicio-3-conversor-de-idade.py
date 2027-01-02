# unidade-03-dados-e-operadores | seção: Exercício 3 — Conversor de idade
# Programa extraído do texto da unidade (README.md).

anos = int(input("Anos: "))
meses = int(input("Meses: "))
dias = int(input("Dias: "))
total_dias = anos * 365 + meses * 30 + dias
print(f"Idade em dias: {total_dias}")

n = int(input("Agora digite um número de dias: "))
a = n // 365          # anos completos
resto = n % 365       # dias que sobraram depois de tirar os anos
m = resto // 30       # meses completos
d = resto % 30        # dias que sobraram depois de tirar os meses
print(f"{n} dias = {a} anos, {m} meses e {d} dias")
