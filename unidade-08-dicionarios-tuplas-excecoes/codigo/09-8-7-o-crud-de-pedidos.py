# unidade-08-dicionarios-tuplas-excecoes | seção: 8.7 O CRUD de pedidos
# Programa extraído do texto da unidade (README.md).
#
# ATENÇÃO: este programa tem um defeito, deixado de propósito para você encontrar.
# Quando o item não existe no cardápio, o número do pedido é gasto mesmo assim, e o
# pedido seguinte pula um número. A seção 8.7 mostra o defeito, e o exercício
# resolvido 1 da unidade traz a correção. Corrija antes de usar no seu atendente.

CARDAPIO = (("café", 3.50), ("pão de queijo", 4.00), ("suco", 6.00), ("coxinha", 7.50))
PRECOS = dict(CARDAPIO)


def ler_inteiro(mensagem: str) -> int:
    """Leia um inteiro positivo, repetindo até o usuário digitar um válido."""
    while True:
        try:
            valor = int(input(mensagem))
        except ValueError:
            print("Digite um número inteiro.")
            continue
        if valor > 0:
            return valor
        print("Digite um número maior que zero.")


def buscar_pedido(pedidos: list[dict], numero: int) -> dict:
    """Retorne o pedido com o número informado. Levanta KeyError se não existir."""
    for p in pedidos:
        if p["numero"] == numero:
            return p
    raise KeyError(numero)


def incluir_pedido(pedidos: list[dict], proximo_numero: int) -> None:
    """Leia os dados de um pedido e inclua-o na lista."""
    cliente = input("Cliente: ").strip().title()
    item = input("Item: ").strip().lower()
    if item not in PRECOS:
        print(f"Não temos '{item}'. Opções: {', '.join(PRECOS)}.")
        return
    qtd = ler_inteiro("Quantidade: ")
    pedidos.append({"numero": proximo_numero, "cliente": cliente,
                    "item": item, "qtd": qtd, "preco": PRECOS[item]})
    print(f"Pedido {proximo_numero} incluído.")


def listar_pedidos(pedidos: list[dict]) -> None:
    """Mostre todos os pedidos e o total geral."""
    if len(pedidos) == 0:
        print("Nenhum pedido.")
        return
    total = 0
    for p in pedidos:
        subtotal = p["qtd"] * p["preco"]
        total += subtotal
        print(f"#{p['numero']} {p['cliente']:<15} {p['qtd']} x {p['item']:<14} R$ {subtotal:6.2f}")
    print(f"Total geral: R$ {total:.2f}")


def alterar_pedido(pedidos: list[dict]) -> None:
    """Altere a quantidade de um pedido existente."""
    numero = ler_inteiro("Número do pedido: ")
    try:
        p = buscar_pedido(pedidos, numero)
    except KeyError:
        print(f"Pedido {numero} não encontrado. Use a opção 2 para ver os números.")
        return
    p["qtd"] = ler_inteiro("Nova quantidade: ")
    print(f"Pedido {numero} alterado.")


def cancelar_pedido(pedidos: list[dict]) -> None:
    """Remova um pedido da lista."""
    numero = ler_inteiro("Número do pedido: ")
    try:
        p = buscar_pedido(pedidos, numero)
    except KeyError:
        print(f"Pedido {numero} não encontrado. Use a opção 2 para ver os números.")
        return
    pedidos.remove(p)
    print(f"Pedido {numero} cancelado.")


def main() -> None:
    pedidos = []
    proximo = 1
    while True:
        opcao = input("[1] Incluir [2] Listar [3] Alterar [4] Cancelar [0] Sair: ")
        match opcao:
            case "1":
                incluir_pedido(pedidos, proximo)
                proximo += 1
            case "2":
                listar_pedidos(pedidos)
            case "3":
                alterar_pedido(pedidos)
            case "4":
                cancelar_pedido(pedidos)
            case "0":
                print("Até logo!")
                break
            case _:
                print("Opção inválida. Digite um número de 0 a 4.")


if __name__ == "__main__":
    main()
