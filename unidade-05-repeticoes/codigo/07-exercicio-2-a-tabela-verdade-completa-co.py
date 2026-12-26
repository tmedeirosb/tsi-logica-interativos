# unidade-05-repeticoes | seção: Exercício 2 — A tabela-verdade completa, com laços
# Programa extraído do texto da unidade (README.md).

print("p q | p∧q p∨q p→q p↔q")
for p in (True, False):
    for q in (True, False):
        linha = [p, q, p and q, p or q, not p or q, p == q]
        texto = ""
        for valor in linha:
            texto += ("V" if valor else "F") + " "
        print(texto)
