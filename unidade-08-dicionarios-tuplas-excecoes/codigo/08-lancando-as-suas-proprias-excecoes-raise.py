# unidade-08-dicionarios-tuplas-excecoes | seção: Lançando as suas próprias exceções: raise
# Programa extraído do texto da unidade (README.md).

def aplicar_desconto(valor: float, percentual: float = 10) -> float:
    """Retorne o valor com o desconto aplicado.

    Levanta ValueError se o percentual estiver fora da faixa de 0 a 100.
    """
    if not 0 <= percentual <= 100:
        raise ValueError(f"percentual inválido: {percentual}")
    return valor * (1 - percentual / 100)

try:
    print(aplicar_desconto(50, 10))
    print(aplicar_desconto(50, 150))
except ValueError as erro:
    print("Não foi possível aplicar o desconto:", erro)
