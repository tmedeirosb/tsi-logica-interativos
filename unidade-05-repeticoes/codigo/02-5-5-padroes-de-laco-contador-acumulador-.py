# unidade-05-repeticoes | seção: 5.5 Padrões de laço: contador, acumulador, maior e menor
# Programa extraído do texto da unidade (README.md).

n = int(input("Quantos alunos? "))
soma = 0
aprovados = 0
for i in range(1, n + 1):
    nota = float(input(f"Nota do aluno {i}: "))
    soma = soma + nota            # acumulador
    if nota >= 60:
        aprovados = aprovados + 1 # contador
    if i == 1:
        maior = nota              # o primeiro valor é o maior até agora
        menor = nota
    else:
        if nota > maior:
            maior = nota
        if nota < menor:
            menor = nota
media = soma / n
print(f"Média: {media:.1f} | Aprovados: {aprovados} | Maior: {maior} | Menor: {menor}")
