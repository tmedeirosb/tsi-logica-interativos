# unidade-06-listas-strings-matrizes | seção: Exercício 1 — Inverter um texto e retirar as vogais
# Programa extraído do texto da unidade (README.md).

frase = input("Frase: ")
print("Invertida:", frase[::-1])

VOGAIS = "aeiouáéíóúâêôãõàAEIOUÁÉÍÓÚÂÊÔÃÕÀ"
sem_vogais = ""
for letra in frase:
    if letra not in VOGAIS:
        sem_vogais += letra
print("Sem vogais:", sem_vogais)
