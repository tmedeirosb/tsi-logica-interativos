# unidade-06-listas-strings-matrizes | seção: Exercício 3 — O mais caro do cardápio, pensado passo a passo
# Programa extraído do texto da unidade (README.md).

CARDAPIO = ["café", "pão de queijo", "suco", "coxinha", "bolo"]
PRECOS = [3.50, 4.00, 6.00, 7.50, 5.00]

if len(PRECOS) == 0:
    print("Cardápio vazio.")
else:
    pos_maior = 0                          # inicializar
    for i in range(1, len(PRECOS)):
        if PRECOS[i] > PRECOS[pos_maior]:  # comparar
            pos_maior = i                  # atualizar
    print(f"Mais caro: {CARDAPIO[pos_maior]} (R$ {PRECOS[pos_maior]:.2f})")
