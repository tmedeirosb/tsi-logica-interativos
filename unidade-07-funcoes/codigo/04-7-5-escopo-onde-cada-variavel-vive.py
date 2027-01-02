# unidade-07-funcoes | seção: 7.5 Escopo: onde cada variável vive
# Programa extraído do texto da unidade (README.md).

TAXA = 0.10            # global

def calcular_desconto(valor):
    desconto = valor * TAXA    # 'valor' e 'desconto' são locais; TAXA é lida do escopo global
    return desconto

print(calcular_desconto(50))
print(TAXA)
# print(desconto)  -> NameError: name 'desconto' is not defined
