# test_conta.py
"""Testes da HU "Dividir a conta": um teste (ou mais) para cada critério de aceitação."""

import pytest

from conta import (
    MSG_PESSOAS,
    MSG_SEM_VALOR,
    converter_pessoas,
    dividir_conta,
    formatar_reais,
    montar_resposta,
)


# CA01: a soma das partes é sempre igual ao total.
def test_ca01_soma_das_partes_igual_ao_total():
    assert sum(dividir_conta(3000, 3)) == 3000
    assert sum(dividir_conta(2000, 3)) == 2000
    assert sum(dividir_conta(1001, 7)) == 1001
    assert sum(dividir_conta(5, 10)) == 5


# CA02: as partes diferem em no máximo 1 centavo, e as maiores vêm primeiro.
def test_ca02_partes_iguais_quando_a_divisao_e_exata():
    assert dividir_conta(3000, 3) == [1000, 1000, 1000]


def test_ca02_centavos_que_sobram_vao_para_os_primeiros():
    assert dividir_conta(2000, 3) == [667, 667, 666]
    partes = dividir_conta(1001, 7)
    assert max(partes) - min(partes) <= 1


# CA03: número de pessoas fora de 1 a 10 é recusado com a mensagem da RN02.
def test_ca03_recusa_zero_pessoas():
    with pytest.raises(ValueError) as erro:
        dividir_conta(2000, 0)
    assert str(erro.value) == MSG_PESSOAS


def test_ca03_recusa_onze_pessoas():
    with pytest.raises(ValueError) as erro:
        dividir_conta(2000, 11)
    assert str(erro.value) == MSG_PESSOAS


def test_ca03_aceita_os_limites_1_e_10():
    assert dividir_conta(2000, 1) == [2000]
    assert len(dividir_conta(2000, 10)) == 10


def test_ca03_texto_no_lugar_do_numero_e_recusado():
    with pytest.raises(ValueError) as erro:
        converter_pessoas("três")
    assert str(erro.value) == MSG_PESSOAS


# CA04: um pedido sem valor não é dividido.
def test_ca04_total_zero_nao_e_dividido():
    with pytest.raises(ValueError) as erro:
        dividir_conta(0, 3)
    assert str(erro.value) == MSG_SEM_VALOR


def test_ca04_total_zero_vale_mesmo_com_pessoas_invalidas():
    with pytest.raises(ValueError) as erro:
        dividir_conta(0, 0)
    assert str(erro.value) == MSG_SEM_VALOR


# CA05: os valores aparecem no formato R$ 6,67.
def test_ca05_formato_em_reais():
    assert formatar_reais(667) == "R$ 6,67"
    assert formatar_reais(5) == "R$ 0,05"
    assert formatar_reais(1000) == "R$ 10,00"


# Cenário 2 de ponta a ponta: o que o cliente vê na tela.
def test_cenario2_resposta_completa():
    esperado = (
        "Total: R$ 20,00 para 3 pessoa(s).\n"
        "Pessoa 1: R$ 6,67\n"
        "Pessoa 2: R$ 6,67\n"
        "Pessoa 3: R$ 6,66"
    )
    assert montar_resposta(2000, 3) == esperado
