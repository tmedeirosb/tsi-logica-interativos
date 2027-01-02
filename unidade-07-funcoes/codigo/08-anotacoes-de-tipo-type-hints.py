# unidade-07-funcoes | seção: Anotações de tipo (type hints)
# Programa extraído do texto da unidade (README.md).

def aplicar_desconto(valor: float, percentual: float = 10) -> float:
    """Retorne o valor com o desconto aplicado."""
    return valor * (1 - percentual / 100)

def extremos(precos: list[float]) -> tuple[float, float]:
    """Retorne o menor e o maior preço da lista."""
    return min(precos), max(precos)

print(aplicar_desconto(30), extremos([3.5, 7.5, 4.0]))
