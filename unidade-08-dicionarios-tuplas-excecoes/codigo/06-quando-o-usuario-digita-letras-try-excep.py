# unidade-08-dicionarios-tuplas-excecoes | seção: Quando o usuário digita letras: try/except
# Programa extraído do texto da unidade (README.md).

while True:
    try:
        quantidade = int(input("Quantidade: "))
    except ValueError:
        print("Digite um número inteiro, por favor.")
        continue
    if quantidade > 0:
        break
    print("A quantidade deve ser maior que zero.")
print(f"Ok, {quantidade} unidades.")
