# unidade-08-dicionarios-tuplas-excecoes | seção: A estrutura completa: try, except, else, finally
# Programa extraído do texto da unidade (README.md).

PRECOS = {"café": 3.50, "suco": 6.00, "coxinha": 7.50}

for tentativa in range(3):
    try:
        item = input("Item: ").strip().lower()
        preco = PRECOS[item]                      # pode dar KeyError
        qtd = int(input("Quantidade: "))          # pode dar ValueError
    except KeyError:
        print(f"Não temos '{item}'. Opções: {', '.join(PRECOS)}.")
    except ValueError:
        print("A quantidade deve ser um número inteiro.")
    else:
        print(f"{qtd} x {item} = R$ {qtd * preco:.2f}")
        break
    finally:
        print("--")
