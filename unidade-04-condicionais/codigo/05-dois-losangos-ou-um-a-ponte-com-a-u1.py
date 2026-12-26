# unidade-04-condicionais | seção: Dois losangos ou um? A ponte com a U1
# Programa extraído do texto da unidade (README.md).

estudante = input("É estudante? (s/n) ") == "s"
total = float(input("Total: R$ "))

# Versão 1: dois losangos viram dois if, um dentro do outro
if estudante:
    if total >= 20:
        print("V1: com desconto")
    else:
        print("V1: sem desconto")
else:
    print("V1: sem desconto")

# Versão 2: um losango com p ∧ q vira um if com and
if estudante and total >= 20:
    print("V2: com desconto")
else:
    print("V2: sem desconto")
