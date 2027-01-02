# unidade-07-funcoes | seção: Juntando tudo: funções como ferramentas do atendente
# Programa extraído do texto da unidade (README.md).

# cardapio.py
"""Dados e consultas do cardápio da cantina."""

CARDAPIO = ["café", "pão de queijo", "suco", "coxinha", "bolo"]
PRECOS = [3.50, 4.00, 6.00, 7.50, 5.00]


def mostrar_cardapio() -> None:
    """Mostre o cardápio numerado, com os preços alinhados."""
    for i in range(len(CARDAPIO)):
        print(f"{i + 1}. {CARDAPIO[i]:<15} R$ {PRECOS[i]:5.2f}")


def buscar_item(texto: str) -> list[int]:
    """Retorne as posições dos itens do cardápio citados no texto.

    texto: mensagem do cliente (qualquer capitalização).
    """
    texto = texto.strip().lower()
    encontrados = []
    for i in range(len(CARDAPIO)):
        if CARDAPIO[i] in texto:
            encontrados.append(i)
    return encontrados


if __name__ == "__main__":
    mostrar_cardapio()
    print(buscar_item("Quero um CAFÉ e um bolo"))   # esperado: [0, 4]
    print(buscar_item("oi"))                        # esperado: []
