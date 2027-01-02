# unidade-08-dicionarios-tuplas-excecoes | seção: Exercício 5 — Ranking de filmes
# Programa extraído do texto da unidade (README.md).

filmes = [
    {"titulo": "O Auto da Compadecida", "notas": [10, 9, 10]},
    {"titulo": "Central do Brasil", "notas": [9, 8, 9]},
    {"titulo": "Bacurau", "notas": [9, 10, 8]},
    {"titulo": "Cidade de Deus", "notas": [10, 10, 9]},
]

for f in filmes:
    f["media"] = sum(f["notas"]) / len(f["notas"])


def media_do_filme(filme: dict) -> float:
    """Retorne a média do filme (usada como critério de ordenação)."""
    return filme["media"]


ranking = sorted(filmes, key=media_do_filme, reverse=True)   # do maior para o menor

for posicao, f in enumerate(ranking, start=1):
    print(f"{posicao}º {f['titulo']:<24} {f['media']:.2f}")
