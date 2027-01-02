# unidade-05-repeticoes | seção: Juntando tudo: o laço de conversa
# Programa extraído do texto da unidade (README.md).

MAX_TURNOS = 10

print("Atendente: Olá! Digite 1 para o cardápio, 2 para pedir ou 'sair'.")
mensagem = ""
turno = 0
while mensagem != "sair" and turno < MAX_TURNOS:
    mensagem = input("Você: ").strip().lower()
    turno += 1
    match mensagem:
        case "1":
            print("Atendente: Café R$ 3,50 | Pão de queijo R$ 4,00 | Suco R$ 6,00")
        case "2":
            print("Atendente: Ótimo! O que vai querer?")
        case "oi" | "olá" | "ola":
            print("Atendente: Olá de novo! Em que posso ajudar?")
        case "sair":
            print("Atendente: Até logo!")
        case _:
            print("Atendente: Não entendi. Digite 1, 2 ou 'sair'.")

if mensagem != "sair":
    print("Atendente: Atingimos o limite de mensagens. Vou chamar alguém da equipe.")
