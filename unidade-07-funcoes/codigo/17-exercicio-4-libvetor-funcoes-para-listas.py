# unidade-07-funcoes | seção: Exercício 4 — LibVetor: funções para listas
# Programa extraído do texto da unidade (README.md).

def buscar(lista: list, valor) -> int:
    """Retorne a posição de valor na lista, ou -1 se não estiver."""
    for i in range(len(lista)):
        if lista[i] == valor:
            return i
    return -1


def inserir_sem_repetir(lista: list, valor) -> bool:
    """Inclua valor no fim da lista, se ainda não estiver nela."""
    if buscar(lista, valor) != -1:
        return False
    lista.append(valor)
    return True


def remover(lista: list, valor) -> bool:
    """Remova valor da lista, se estiver nela."""
    pos = buscar(lista, valor)
    if pos == -1:
        return False
    lista.pop(pos)
    return True


def atualizar(lista: list, antigo, novo) -> bool:
    """Troque antigo por novo na lista, se antigo estiver nela."""
    pos = buscar(lista, antigo)
    if pos == -1:
        return False
    lista[pos] = novo
    return True


cardapio = ["café", "suco"]
print(inserir_sem_repetir(cardapio, "bolo"), cardapio)
print(inserir_sem_repetir(cardapio, "café"), cardapio)
print(atualizar(cardapio, "suco", "suco de caju"), cardapio)
print(remover(cardapio, "pizza"), cardapio)
print(remover(cardapio, "café"), cardapio)
