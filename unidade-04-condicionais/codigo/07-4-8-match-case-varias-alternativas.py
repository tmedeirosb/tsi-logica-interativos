# unidade-04-condicionais | seção: 4.8 Escolha caso: o match/case
# Programa extraído do texto da unidade (README.md).

mensagem = input("Você: ").lower()
match mensagem:
    case "oi" | "olá" | "ola" | "bom dia" | "boa tarde":
        print("Atendente: Olá! Em que posso ajudar?")
    case "tchau" | "sair":
        print("Atendente: Até logo!")
    case _:
        print("Atendente: Não entendi. Pode repetir?")
