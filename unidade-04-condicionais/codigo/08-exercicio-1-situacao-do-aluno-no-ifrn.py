# unidade-04-condicionais | seção: Exercício 1 — Situação do aluno no IFRN
# Programa extraído do texto da unidade (README.md).

n1 = float(input("Nota 1: "))
n2 = float(input("Nota 2: "))
n3 = float(input("Nota 3: "))
media = (4 * n1 + 5 * n2 + 6 * n3) / 15
print(f"Média: {media:.1f}")
if media >= 60:
    situacao = "Aprovado"
elif media >= 20:
    recuperacao = float(input("Nota da recuperação: "))
    media_final = (media + recuperacao) / 2
    print(f"Média final: {media_final:.1f}")
    if media_final >= 60:
        situacao = "Aprovado"
    else:
        situacao = "Reprovado"
else:
    situacao = "Reprovado"
print(f"Situação final: {situacao}")
