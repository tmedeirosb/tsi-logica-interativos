# unidade-04-condicionais | seção: 4.7 Decisões aninhadas × encadeadas
# Programa extraído do texto da unidade (README.md).

dia_util = input("Hoje é dia útil? (s/n) ") == "s"
hora = int(input("Que horas são? "))

if dia_util:
    if 7 <= hora < 21:
        print("Estamos abertos!")
    else:
        print("Fora do horário. Funcionamos das 7h às 21h.")
else:
    print("Não abrimos aos fins de semana e feriados.")
