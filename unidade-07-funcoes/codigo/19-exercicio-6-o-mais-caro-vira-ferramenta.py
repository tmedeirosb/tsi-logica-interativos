# unidade-07-funcoes | seção: Exercício 6 — O mais caro vira ferramenta
# Programa extraído do texto da unidade (README.md).

def posicao_do_maior(valores: list) -> int | None:
    """Retorne a posição do maior valor da lista.

    Em caso de empate, retorna a primeira posição.
    Se a lista estiver vazia, retorna None.
    """
    if len(valores) == 0:
        return None
    pos = 0
    for i in range(1, len(valores)):
        if valores[i] > valores[pos]:
            pos = i
    return pos


CARDAPIO = ["café", "pão de queijo", "suco", "coxinha", "bolo"]
PRECOS = [3.50, 4.00, 6.00, 7.50, 5.00]
p = posicao_do_maior(PRECOS)
print(f"Mais caro: {CARDAPIO[p]} (R$ {PRECOS[p]:.2f})")

ALUNOS = ["Ana", "Bruno", "Carla"]
NOTAS = [78, 91, 85]
p = posicao_do_maior(NOTAS)
print(f"Maior nota: {ALUNOS[p]} ({NOTAS[p]})")

DIAS = ["seg", "ter", "qua", "qui", "sex"]
TEMPERATURAS = [-3, -8, -1, -5, -2]
p = posicao_do_maior(TEMPERATURAS)
print(f"Dia mais quente: {DIAS[p]} ({TEMPERATURAS[p]} °C)")

print(posicao_do_maior([]))