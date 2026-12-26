# unidade-05-repeticoes | seção: 5.9 O coração de um agente: o laço de conversa
# Programa extraído do texto da unidade (README.md).

MAX_TURNOS = 10

print("Atendente: Olá! Digite 1 para o cardápio, 2 para pedir ou 'sair'.")
for turno in range(1, MAX_TURNOS + 1):
    mensagem = input("Você: ").strip().lower()
    if mensagem == "sair":
        print("Atendente: Até logo!")
        break
    match mensagem:
        case "1":
            print("Atendente: Café R$ 3,50 | Pão de queijo R$ 4,00 | Suco R$ 6,00")
        case "2":
            print("Atendente: Ótimo! O que vai querer?")
        case "oi" | "olá" | "ola":
            print("Atendente: Olá de novo! Em que posso ajudar?")
        case _:
            print("Atendente: Não entendi. Digite 1, 2 ou 'sair'.")
else:
    print("Atendente: Atingimos o limite de mensagens. Vou chamar alguém da equipe.")
