# unidade-04-condicionais | seção: 4.8 Escolha caso: o match/case
# Programa extraído do texto da unidade (README.md).

print("1 - Ver o cardápio")
print("2 - Fazer um pedido")
print("3 - Falar com um atendente humano")
opcao = input("Escolha uma opção: ")

match opcao:
    case "1":
        print("Café R$ 3,50 | Pão de queijo R$ 4,00 | Suco R$ 6,00")
    case "2":
        print("Ótimo! O que vai querer?")
    case "3":
        print("Um momento, vou chamar alguém da equipe.")
    case _:
        print("Desculpe, não entendi. Digite 1, 2 ou 3.")
