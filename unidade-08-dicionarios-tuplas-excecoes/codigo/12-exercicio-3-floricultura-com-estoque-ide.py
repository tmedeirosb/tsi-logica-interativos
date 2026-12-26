# unidade-08-dicionarios-tuplas-excecoes | seção: Exercício 3 — Floricultura com estoque ideal
# Programa extraído do texto da unidade (README.md).

estoque = {
    "rosa": {"atual": 12, "ideal": 30},
    "girassol": {"atual": 25, "ideal": 20},
    "orquídea": {"atual": 3, "ideal": 10},
    "lírio": {"atual": 15, "ideal": 15},
}

compras = {}
for flor, dados in estoque.items():
    falta = dados["ideal"] - dados["atual"]
    if falta > 0:
        compras[flor] = falta

if compras:
    print("Comprar:")
    for flor, qtd in compras.items():
        print(f"  {flor}: {qtd} unidades")
else:
    print("Estoque completo!")
