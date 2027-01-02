# conta.py
"""Dividir a conta: implementa a HU "Dividir a conta" do atendente."""

LIMITE_PESSOAS = 10
MSG_SEM_VALOR = "Não há valor a dividir."
MSG_PESSOAS = "Informe um número de pessoas entre 1 e 10."


def para_centavos(valor: float) -> int:
    """Converte um valor em reais (ex.: 20.0) para centavos (ex.: 2000)."""
    return round(valor * 100)


def formatar_reais(centavos: int) -> str:
    """RN04: escreve o valor no formato R$ 6,67."""
    reais = centavos // 100
    resto = centavos % 100
    return f"R$ {reais},{resto:02d}"


def converter_pessoas(texto: str) -> int:
    """RN02-b: converte o que o cliente digitou em número de pessoas.

    Levanta ValueError com a mensagem da RN02 se o texto não for um número inteiro.
    """
    try:
        return int(texto)
    except ValueError:
        raise ValueError(MSG_PESSOAS)


def validar_total(total_centavos: int) -> None:
    """RN03: levanta ValueError com a mensagem da regra se não houver valor a dividir."""
    if total_centavos <= 0:
        raise ValueError(MSG_SEM_VALOR)


def validar_divisao(total_centavos: int, pessoas: int) -> None:
    """RN02 e RN03: levanta ValueError com a mensagem da regra se a divisão não for possível."""
    validar_total(total_centavos)  # primeiro o total: é o que manda a RN03-c
    if pessoas < 1 or pessoas > LIMITE_PESSOAS:
        raise ValueError(MSG_PESSOAS)


def dividir_conta(total_centavos: int, pessoas: int) -> list[int]:
    """RN01: divide o total em partes, em centavos.

    Os centavos que sobram vão, um para cada, às primeiras pessoas.
    Levanta ValueError (RN02 e RN03) se a divisão não for possível.
    """
    validar_divisao(total_centavos, pessoas)
    parte = total_centavos // pessoas
    sobra = total_centavos % pessoas
    partes = []
    for i in range(pessoas):
        if i < sobra:
            partes.append(parte + 1)
        else:
            partes.append(parte)
    return partes


def montar_resposta(total_centavos: int, pessoas: int) -> str:
    """Monta o texto que o atendente mostra ao cliente (cenários 1 e 2)."""
    partes = dividir_conta(total_centavos, pessoas)
    linhas = [f"Total: {formatar_reais(total_centavos)} para {pessoas} pessoa(s)."]
    for i in range(len(partes)):
        linhas.append(f"Pessoa {i + 1}: {formatar_reais(partes[i])}")
    return "\n".join(linhas)


def main() -> None:
    precos = [4.00, 4.00, 6.00, 6.00]  # dois pães de queijo e dois sucos
    total = para_centavos(sum(precos))
    try:
        validar_total(total)  # RN03: sem valor, nem pergunta o número de pessoas
        texto = input("Quantas pessoas vão dividir a conta? ")
        pessoas = converter_pessoas(texto)
        print(montar_resposta(total, pessoas))
    except ValueError as erro:
        print(erro)  # cenários 3 e 4: mostra a mensagem da regra


if __name__ == "__main__":
    main()
