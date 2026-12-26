# unidade-08-dicionarios-tuplas-excecoes | seção: Exercício 4 — Caixa de compras com tabela de preços
# Programa extraído do texto da unidade (README.md).

TABELA = {
    100: ("Cachorro-quente", 8.00),
    101: ("X-salada", 12.00),
    102: ("Coxinha", 7.50),
    103: ("Refrigerante", 5.00),
}

cupom = []
while True:
    try:
        codigo = int(input("Código (0 para fechar): "))
    except ValueError:
        print("Digite apenas números.")
        continue
    if codigo == 0:
        break
    try:
        nome, preco = TABELA[codigo]
    except KeyError:
        print(f"Código {codigo} não cadastrado.")
        continue
    cupom.append((nome, preco))

print("----- CUPOM -----")
total = 0
for nome, preco in cupom:
    print(f"{nome:<16} R$ {preco:6.2f}")
    total += preco
print(f"{'TOTAL':<16} R$ {total:6.2f}")
