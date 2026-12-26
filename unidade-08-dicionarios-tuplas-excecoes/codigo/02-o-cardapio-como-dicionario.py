# unidade-08-dicionarios-tuplas-excecoes | seção: O cardápio como dicionário
# Programa extraído do texto da unidade (README.md).

precos = {"café": 3.50, "pão de queijo": 4.00, "suco": 6.00, "coxinha": 7.50}

item = "suco"
if item in precos:
    print(f"{item}: R$ {precos[item]:.2f}")

precos["bolo"] = 5.00          # inclui um item novo
precos["café"] = 3.80          # reajusta o café
for nome, preco in precos.items():
    print(f"{nome:<15} R$ {preco:.2f}")
