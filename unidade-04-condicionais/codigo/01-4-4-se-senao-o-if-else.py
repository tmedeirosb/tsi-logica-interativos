# unidade-04-condicionais | seção: 4.4 Se senão: o if/else
# Programa extraído do texto da unidade (README.md).

DESCONTO_ESTUDANTE = 0.10
PEDIDO_MINIMO = 20.00

estudante = input("É estudante? (s/n) ") == "s"
total = float(input("Total do pedido: R$ "))

if estudante and total >= PEDIDO_MINIMO:
    total = total * (1 - DESCONTO_ESTUDANTE)
    print("Desconto de estudante aplicado!")
else:
    print("Pedido sem desconto.")

print(f"Total a pagar: R$ {total:.2f}")
