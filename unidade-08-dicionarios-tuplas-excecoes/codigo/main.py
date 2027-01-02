# unidade-08-dicionarios-tuplas-excecoes | seção: Juntando tudo: o CRUD de pedidos
# Programa extraído do texto da unidade (README.md).
# Salve também o pedidos.py na mesma pasta. Para executar, rode "python main.py".
#
# ATENÇÃO: este programa tem um defeito, deixado de propósito para você encontrar.
# Quando o item não existe no cardápio, o número do pedido é gasto mesmo assim, e o
# pedido seguinte pula um número. O texto da seção mostra o defeito, e o exercício
# resolvido 1 da unidade traz a correção. Corrija antes de usar no seu atendente.

# main.py
import pedidos


def main() -> None:
    lista = []
    proximo = 1
    while True:
        opcao = input("[1] Incluir [2] Listar [3] Alterar [4] Cancelar [0] Sair: ")
        match opcao:
            case "1":
                pedidos.incluir_pedido(lista, proximo)
                proximo += 1
            case "2":
                pedidos.listar_pedidos(lista)
            case "3":
                pedidos.alterar_pedido(lista)
            case "4":
                pedidos.cancelar_pedido(lista)
            case "0":
                print("Até logo!")
                break
            case _:
                print("Opção inválida. Digite um número de 0 a 4.")


if __name__ == "__main__":
    main()
