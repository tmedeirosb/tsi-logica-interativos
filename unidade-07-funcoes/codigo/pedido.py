# unidade-07-funcoes | seção: 7.9 Criando os seus próprios módulos
# Programa extraído do texto da unidade (README.md).

# pedido.py
"""Cálculos do pedido da cantina."""

PERCENTUAL_DESCONTO = 10     # %
PEDIDO_MINIMO = 25.00        # regra 1 do v0 (U1)


def calcular_total(precos: list[float]) -> float:
    """Retorne a soma dos preços da lista."""
    total = 0
    for p in precos:
        total += p
    return total


def aplicar_desconto(valor: float, percentual: float = PERCENTUAL_DESCONTO) -> float:
    """Retorne o valor com o desconto aplicado."""
    return valor * (1 - percentual / 100)


def tem_desconto(tipo_cliente: str, total: float) -> bool:
    """Retorne True se o pedido tem direito ao desconto (regra 1 do v0, U1)."""
    tipo_com_direito = tipo_cliente == "estudante" or tipo_cliente == "servidor"
    return tipo_com_direito and total >= PEDIDO_MINIMO
