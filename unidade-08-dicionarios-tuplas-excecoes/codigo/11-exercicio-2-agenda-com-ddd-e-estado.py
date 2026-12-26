# unidade-08-dicionarios-tuplas-excecoes | seção: Exercício 2 — Agenda com DDD e estado
# Programa extraído do texto da unidade (README.md).

DDD_ESTADOS = (
    (84, "RN"), (83, "PB"), (81, "PE"), (85, "CE"),
    (11, "SP"), (21, "RJ"), (61, "DF"), (68, "AC"),
)


def estado_do_ddd(ddd: int) -> str:
    """Retorne a sigla do estado do DDD, ou 'Desconhecido'."""
    for codigo, estado in DDD_ESTADOS:
        if codigo == ddd:
            return estado
    return "Desconhecido"          # FORA do for: só depois de olhar todos


agenda = {
    "84999990000": {"nome": "Ana", "email": "ana@exemplo.com"},
    "11988887777": {"nome": "Bruno"},
    "99912345678": {"nome": "Carla"},
}

for telefone, dados in agenda.items():
    ddd = int(telefone[:2])
    email = dados.get("email", "sem e-mail")
    print(f"{dados['nome']:<6} ({ddd}) {estado_do_ddd(ddd):<12} {email}")
