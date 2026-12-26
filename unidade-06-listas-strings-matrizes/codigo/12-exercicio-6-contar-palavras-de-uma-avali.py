# unidade-06-listas-strings-matrizes | seção: Exercício 6 — Contar palavras de uma avaliação
# Programa extraído do texto da unidade (README.md).

avaliacao = "O café é bom, o suco é bom e a coxinha é muito boa. Atendimento bom!"
texto = avaliacao.lower()
for sinal in [",", ".", "!", "?"]:
    texto = texto.replace(sinal, "")    # remove a pontuação
palavras = texto.split()
positivas = 0
for p in palavras:
    if p == "bom" or p == "boa":
        positivas += 1
print(f"{len(palavras)} palavras, {positivas} elogios")
