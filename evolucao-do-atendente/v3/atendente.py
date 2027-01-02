# atendente.py - versão 3 (Unidade 4)
#
# O atendente agora decide: confere o horário, responde ao menu e aplica o
# desconto. As regras são as que a Dona Francisca atualizou no desafio v0.

# ---------------------------------------------------------------- constantes
NOME_CANTINA = "Cantina Sabor do Campus"

# Regra 1: desconto
PERCENTUAL_DESCONTO = 0.10     # 10%
PEDIDO_MINIMO = 25.00

# Regra 2: horário. A hora de fechamento não entra: às 21h em ponto, já fechou.
HORA_ABERTURA = 7
HORA_FECHAMENTO = 21
SABADO_ABERTURA = 8
SABADO_FECHAMENTO = 12

print(f"=== {NOME_CANTINA} ===")

# ----------------------------------------------------- a cantina está aberta?
# lower() deixa tudo em minúsculas: "Terça" e "TERÇA" viram "terça"
dia = input("Dia da semana (segunda, terça, ..., domingo): ").lower()
hora = int(input("Hora atual (0 a 23): "))

# motivo começa vazio e só é preenchido se a cantina estiver fechada
motivo = ""
match dia:
    case "segunda" | "terça" | "terca" | "quarta" | "quinta" | "sexta":
        # De Morgan: a negação de "7 <= hora < 21" é "hora < 7 ou hora >= 21"
        if hora < HORA_ABERTURA or hora >= HORA_FECHAMENTO:
            motivo = f"nos dias úteis, atendemos das {HORA_ABERTURA}h às {HORA_FECHAMENTO}h."
    case "sábado" | "sabado":
        if hora < SABADO_ABERTURA or hora >= SABADO_FECHAMENTO:
            motivo = f"aos sábados, atendemos das {SABADO_ABERTURA}h às {SABADO_FECHAMENTO}h."
    case "domingo":
        motivo = "não abrimos aos domingos."
    case _:
        motivo = f'não reconheci o dia "{dia}".'

# ------------------------------------------------------------------- conversa
if motivo != "":
    # Fechada: mostra o motivo, e o programa chega ao fim sem entrar no else
    print(f"Estamos fechados: {motivo}")
else:
    print()
    print("1 - Ver o cardápio")
    print("2 - Fazer um pedido")
    print("3 - Falar com um atendente humano")
    opcao = input("Escolha uma opção: ")

    match opcao:
        case "1":
            print("Cardápio de hoje:")
            print(f"- {'Café':<15} R$ {3.50:.2f}")
            print(f"- {'Pão de queijo':<15} R$ {4.00:.2f}")
            print(f"- {'Suco':<15} R$ {6.00:.2f}")
            print(f"- {'Coxinha':<15} R$ {7.50:.2f}")
            print(f"- {'Bolo':<15} R$ {5.00:.2f}")

        case "2":
            item = input("O que vai querer? ")
            preco = float(input("Preço unitário: R$ "))
            quantidade = int(input("Quantidade: "))
            tipo = input("Você é estudante, servidor ou outro? ").lower()

            total = preco * quantidade

            # Regra 1: (e ∨ s) ∧ t. Sem os parênteses, um estudante ganharia
            # desconto em qualquer valor, porque o and é avaliado antes do or.
            if (tipo == "estudante" or tipo == "servidor") and total >= PEDIDO_MINIMO:
                total = total * (1 - PERCENTUAL_DESCONTO)
                # :.0f mostra o número sem casas decimais: 0.10 * 100 aparece como 10
                print(f"Desconto de {PERCENTUAL_DESCONTO * 100:.0f}% aplicado!")
            else:
                print("Pedido sem desconto.")

            print(f"Pedido: {quantidade} x {item}")
            print(f"Total a pagar: R$ {total:.2f}")

            # Regra 3 (opcional): b ∧ (c ⊻ s) ∧ ¬g
            if input("Quer conferir se o pedido é um combo lanche doce? (s/n) ").lower() == "s":
                bolo = input("Tem bolo? (s/n) ").lower() == "s"
                cafe = input("Tem café? (s/n) ").lower() == "s"
                suco = input("Tem suco? (s/n) ").lower() == "s"
                salgado = input("Tem salgado? (s/n) ").lower() == "s"
                # cafe != suco é o ou exclusivo: um dos dois, mas não ambos
                if bolo and (cafe != suco) and not salgado:
                    print("É um combo lanche doce válido!")
                else:
                    print("Não forma um combo lanche doce.")

        case "3":
            print("Um momento, vou chamar alguém da equipe.")

        case _:
            print("Não entendi. Digite 1, 2 ou 3.")

    print("Obrigado pela visita!")
