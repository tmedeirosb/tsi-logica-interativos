# atendente.py - versão 2 (Unidade 3)
#
# Pergunta o nome e o pedido, calcula o total e diz se o cliente tem
# direito ao desconto da regra 1 da cantina.
#
# Explicação da escolha: o preço foi convertido com float porque pode ter
# centavos (3.50). A quantidade foi convertida com int porque é uma contagem:
# não existe meia coxinha.

# ---------------------------------------------------------------- constantes
# Regras da Dona Francisca (desafio v0). Se uma regra mudar, muda só aqui.
NOME_CANTINA = "Cantina Sabor do Campus"
PERCENTUAL_DESCONTO = 0.10     # 10%
PEDIDO_MINIMO = 25.00          # o desconto vale a partir deste valor

# ---------------------------------------------------- saudação e cardápio
print(f"=== {NOME_CANTINA} ===")
nome = input("Olá! Qual é o seu nome? ")
print(f"Prazer, {nome}! O cardápio de hoje:")

# :<15 alinha o nome à esquerda, em 15 espaços: os preços ficam em coluna
print(f"- {'Café':<15} R$ {3.50:.2f}")
print(f"- {'Pão de queijo':<15} R$ {4.00:.2f}")
print(f"- {'Suco':<15} R$ {6.00:.2f}")
print(f"- {'Coxinha':<15} R$ {7.50:.2f}")
print(f"- {'Bolo':<15} R$ {5.00:.2f}")

# ------------------------------------------------------------------- entrada
item = input("O que vai querer? ")
preco = float(input("Preço unitário: R$ "))
quantidade = int(input("Quantidade: "))

# A comparação com "s" já produz True ou False: não é preciso converter
estudante = input("É estudante? (s/n) ") == "s"
servidor = input("É servidor? (s/n) ") == "s"

# ------------------------------------------------------------- processamento
total = preco * quantidade

# Regra 1 do v0: (e ∨ s) ∧ t. Os parênteses são necessários, porque o Python
# avalia o and antes do or.
tem_desconto = (estudante or servidor) and total >= PEDIDO_MINIMO

# Tirar 10% é ficar com 90%, ou seja, multiplicar por (1 - 0.10)
total_com_desconto = total * (1 - PERCENTUAL_DESCONTO)

# --------------------------------------------------------------------- saída
print()
print(f"Pedido: {quantidade} x {item}")
print(f"Total: R$ {total:.2f}")
print("Tem direito a desconto?", tem_desconto)
# O valor abaixo aparece mesmo para quem não tem direito: decidir é assunto da U4
print(f"Com desconto, ficaria: R$ {total_com_desconto:.2f}")
