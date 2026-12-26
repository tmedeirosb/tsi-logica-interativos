# unidade-07-funcoes | seção: Exercício 1 — Média e situação com funções
# Programa extraído do texto da unidade (README.md).

def media_ponderada(n1: float, n2: float, n3: float) -> float:
    """Retorne a média ponderada das três notas, com pesos 4, 5 e 6."""
    return (4 * n1 + 5 * n2 + 6 * n3) / 15


def situacao(media: float) -> str:
    """Retorne a situação do aluno conforme a média (regras do IFRN)."""
    if media >= 60:
        return "Aprovado"
    if media >= 20:
        return "Recuperação"
    return "Reprovado"


n1 = float(input("Nota 1: "))
n2 = float(input("Nota 2: "))
n3 = float(input("Nota 3: "))
m = media_ponderada(n1, n2, n3)
print(f"Média {m:.1f}: {situacao(m)}")
