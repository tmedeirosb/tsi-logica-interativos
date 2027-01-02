# atendente.py - versão 4 (Unidade 5)
#
# O atendente agora conversa: o menu fica dentro de um laço, o pedido aceita
# vários itens, e um número fora da faixa faz a pergunta se repetir.

# ---------------------------------------------------------------- constantes
NOME_CANTINA = "Cantina Sabor do Campus"
PERCENTUAL_DESCONTO = 0.10       # regra 1: 10%
PEDIDO_MINIMO = 25.00            # regra 1: a partir de R$ 25,00
HORA_ABERTURA = 7                # regra 2: dias úteis
HORA_FECHAMENTO = 21
SABADO_ABERTURA = 8              # regra 2: sábado
SABADO_FECHAMENTO = 12
MAX_NAO_ENTENDI = 3              # regra 4: três seguidas chamam uma pessoa
MAX_TURNOS = 10                  # limite de segurança da conversa

print(f"=== {NOME_CANTINA} ===")

# ----------------------------------------------------- a cantina está aberta?
dia = input("Dia da semana (segunda, terça, ..., domingo): ").strip().lower()

# Repete a pergunta até receber uma hora de 0 a 23
while True:
    hora = int(input("Hora atual (0 a 23): "))
    if 0 <= hora <= 23:
        break
    print("A hora vai de 0 a 23.")

motivo = ""                      # continua vazio se a cantina estiver aberta
match dia:
    case "segunda" | "terça" | "terca" | "quarta" | "quinta" | "sexta":
        if hora < HORA_ABERTURA or hora >= HORA_FECHAMENTO:
            motivo = f"nos dias úteis, atendemos das {HORA_ABERTURA}h às {HORA_FECHAMENTO}h."
    case "sábado" | "sabado":
        if hora < SABADO_ABERTURA or hora >= SABADO_FECHAMENTO:
            motivo = f"aos sábados, atendemos das {SABADO_ABERTURA}h às {SABADO_FECHAMENTO}h."
    case "domingo":
        motivo = "não abrimos aos domingos."
    case _:
        motivo = f'não reconheci o dia "{dia}".'

if motivo != "":
    print(f"Estamos fechados: {motivo}")
else:
    # --------------------------------------------------------------- conversa
    # O que precisa ser lembrado de um turno para o outro começa aqui, fora do laço
    mensagem = ""
    turno = 0
    nao_entendi = 0              # respostas "não entendi" SEGUIDAS
    total_gasto = 0              # soma de todos os pedidos da conversa

    # Três motivos para parar: o cliente saiu, o limite chegou, ou não nos entendemos
    while mensagem != "sair" and turno < MAX_TURNOS and nao_entendi < MAX_NAO_ENTENDI:
        print()
        print("1 - Cardápio | 2 - Pedido | 3 - Atendente humano | sair")
        mensagem = input("Você: ").strip().lower()
        turno += 1

        match mensagem:
            case "sair":
                nao_entendi = 0
                print("Atendente: Até logo!")

            case "1":
                nao_entendi = 0                  # opção válida zera a contagem
                print("Atendente: Café R$ 3.50 | Pão de queijo R$ 4.00 | Suco R$ 6.00")
                print("           Coxinha R$ 7.50 | Bolo R$ 5.00")

            case "2":
                nao_entendi = 0
                tipo = input("Você é estudante, servidor ou outro? ").strip().lower()
                total = 0                        # acumulador DESTE pedido

                # Um item por volta, até o preço 0
                while True:
                    preco = float(input("Preço do item (0 para terminar): R$ "))
                    if preco == 0:
                        break                    # sentinela: acabou o pedido
                    if preco < 0:
                        print("O preço não pode ser negativo.")
                        continue

                    # Repete só a pergunta da quantidade, sem perder o preço
                    while True:
                        quantidade = int(input("Quantidade: "))
                        if quantidade > 0:
                            break                # sai do laço da quantidade
                        print("A quantidade deve ser maior que zero.")

                    total += preco * quantidade
                    print(f"Subtotal: R$ {total:.2f}")

                # O desconto é calculado uma vez, com o pedido completo
                if (tipo == "estudante" or tipo == "servidor") and total >= PEDIDO_MINIMO:
                    total = total * (1 - PERCENTUAL_DESCONTO)
                    # :.0f mostra o número sem casas decimais: 0.10 * 100 aparece como 10
                    print(f"Atendente: Desconto de {PERCENTUAL_DESCONTO * 100:.0f}% aplicado!")
                print(f"Atendente: Total do pedido: R$ {total:.2f}")
                total_gasto += total

            case "3":
                nao_entendi = 0
                print("Atendente: Avisei a equipe. Alguém já vem. Posso ajudar em algo mais?")

            case _:
                nao_entendi += 1
                print("Atendente: Não entendi. Digite 1, 2, 3 ou sair.")

    # O laço terminou. Aqui se descobre por qual motivo.
    if nao_entendi == MAX_NAO_ENTENDI:
        print("Atendente: Não estou conseguindo ajudar. Vou chamar um atendente humano.")
    elif mensagem != "sair":
        print("Atendente: Chegamos ao limite de mensagens. Obrigado pela conversa!")

    # ----------------------------------------------------------------- resumo
    print()
    print("--- Resumo do atendimento ---")
    print(f"Turnos: {turno}")
    print(f"Total gasto: R$ {total_gasto:.2f}")
