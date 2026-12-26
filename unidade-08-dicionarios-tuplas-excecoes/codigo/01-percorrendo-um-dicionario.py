# unidade-08-dicionarios-tuplas-excecoes | seção: Percorrendo um dicionário
# Programa extraído do texto da unidade (README.md).

cliente = {"nome": "Ana", "telefone": "84999990000", "estudante": True}

for chave in cliente:                    # percorre as CHAVES
    print(chave, end=" ")
print()

for chave, valor in cliente.items():     # percorre os PARES (chave, valor)
    print(f"{chave}: {valor}")
