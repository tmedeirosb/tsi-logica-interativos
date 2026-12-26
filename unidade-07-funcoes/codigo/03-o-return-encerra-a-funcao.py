# unidade-07-funcoes | seção: O return encerra a função
# Programa extraído do texto da unidade (README.md).

def situacao(media):
    if media >= 60:
        return "Aprovado"
    if media >= 20:
        return "Recuperação"
    return "Reprovado"

print(situacao(75), situacao(45), situacao(10))
