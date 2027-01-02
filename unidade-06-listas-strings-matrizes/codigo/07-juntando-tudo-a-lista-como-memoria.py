# unidade-06-listas-strings-matrizes | seção: Juntando tudo: a lista como memória do atendente
# Programa extraído do texto da unidade (README.md).

CARDAPIO = ["café", "pão de queijo", "suco", "coxinha", "bolo"]
PRECOS = [3.50, 4.00, 6.00, 7.50, 5.00]

historico = []
pedido = []
while True:
    mensagem = input("Você: ")
    historico.append("Cliente: " + mensagem)
    texto = mensagem.strip().lower()
    if texto == "sair":
        break
    encontrados = []
    for i in range(len(CARDAPIO)):
        if CARDAPIO[i] in texto:
            pedido.append(i)
            encontrados.append(CARDAPIO[i])
    if len(encontrados) > 0:
        resposta = "Anotado: " + ", ".join(encontrados) + "."
    else:
        resposta = "Não encontrei itens do cardápio na sua mensagem."
    print("Atendente:", resposta)
    historico.append("Atendente: " + resposta)

total = 0
for i in pedido:
    total += PRECOS[i]
print(f"Total do pedido: R$ {total:.2f}")
print(f"A conversa teve {len(historico)} mensagens:")
for linha in historico:
    print("  " + linha)
