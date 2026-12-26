# unidade-08-dicionarios-tuplas-excecoes | seção: 8.6 JSON: o dicionário em forma de texto
# Programa extraído do texto da unidade (README.md).

import json

mensagem = {"papel": "cliente", "texto": "Quero um café"}
texto_json = json.dumps(mensagem, ensure_ascii=False)   # dicionário → texto
print(texto_json, type(texto_json))

de_volta = json.loads(texto_json)                        # texto → dicionário
print(de_volta["texto"], type(de_volta))
