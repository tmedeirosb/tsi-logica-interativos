# unidade-05-repeticoes | seção: 5.7 Validação de entrada
# Programa extraído do texto da unidade (README.md).

while True:
    quantidade = int(input("Quantidade: "))
    if quantidade > 0:
        break
    print("A quantidade deve ser maior que zero.")
print(f"Ok, {quantidade} unidades.")
