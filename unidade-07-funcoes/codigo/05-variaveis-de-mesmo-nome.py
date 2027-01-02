# unidade-07-funcoes | seção: Variáveis de mesmo nome
# Programa extraído do texto da unidade (README.md).

total = 100

def novo_pedido():
    total = 0          # cria uma variável LOCAL chamada total
    total += 7.50
    print("Dentro da função:", total)

novo_pedido()
print("Fora da função:", total)
