# unidade-02-algoritmos | seção: 2.9 Um problema, três estilos: paradigmas de programação
# Programa extraído do texto da unidade (README.md).

pedido = [("café", 3.50), ("pão de queijo", 4.00), ("suco", 6.00)]

# 1. Imperativo: passo a passo, mudando o valor de uma variável
total = 0
for item, preco in pedido:
    total = total + preco
print(total)

# 2. Funcional: descreve O QUE calcular, compondo funções
total = sum(map(lambda par: par[1], pedido))
print(total)

# 3. Orientado a objetos: dados e comportamento juntos num objeto
class Pedido:
    def __init__(self):
        self.itens = []

    def adicionar(self, item, preco):
        self.itens.append((item, preco))

    def total(self):
        return sum(preco for _, preco in self.itens)

p = Pedido()
for item, preco in pedido:
    p.adicionar(item, preco)
print(p.total())
