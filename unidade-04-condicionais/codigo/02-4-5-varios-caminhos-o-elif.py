# unidade-04-condicionais | seção: 4.5 Vários caminhos: o elif
# Programa extraído do texto da unidade (README.md).

total = float(input("Total: R$ "))
if total >= 50:
    percentual = 15
elif total >= 30:
    percentual = 10
elif total >= 20:
    percentual = 5
else:
    percentual = 0
final = total * (1 - percentual / 100)
print(f"Desconto de {percentual}%: R$ {final:.2f}")
