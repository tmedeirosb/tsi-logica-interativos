# unidade-07-funcoes | seção: 7.1 Por que modularizar
# Programa extraído do texto da unidade (README.md).

def mostrar(rotulo, valor):
    if valor:
        print(f"{rotulo} = V")
    else:
        print(f"{rotulo} = F")

p = True
q = False
mostrar("p ∧ q", p and q)
mostrar("p ∨ q", p or q)
mostrar("p → q", not p or q)
mostrar("p ↔ q", p == q)
