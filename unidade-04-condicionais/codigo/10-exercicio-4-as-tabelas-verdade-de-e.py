# unidade-04-condicionais | seção: Exercício 4 — As tabelas-verdade de ∧, ∨, → e ↔
# Programa extraído do texto da unidade (README.md).

p = input("p (V/F): ").upper() == "V"
q = input("q (V/F): ").upper() == "V"

e = p and q
ou = p or q
imp = not p or q
bi = p == q

if e:
    print("p ∧ q = V")
else:
    print("p ∧ q = F")
if ou:
    print("p ∨ q = V")
else:
    print("p ∨ q = F")
if imp:
    print("p → q = V")
else:
    print("p → q = F")
if bi:
    print("p ↔ q = V")
else:
    print("p ↔ q = F")
