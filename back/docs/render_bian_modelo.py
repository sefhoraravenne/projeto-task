#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Script para gerar a visualização do modelo BIAN atual.
Gera tanto PNG quanto SVG para melhor visualização.
"""

import os
from graphviz import Source

def render_model():
    """
    Renderiza o modelo BIAN em diferentes formatos.
    """
    try:
        # Lê o arquivo DOT
        with open('bian_modelo_atual.dot', 'r', encoding='utf-8') as f:
            dot_content = f.read()

        # Cria o objeto Source
        s = Source(dot_content)

        # Gera PNG
        print("Gerando PNG...")
        s.render('bian_modelo_atual', format='png', cleanup=True)
        print("PNG gerado com sucesso: bian_modelo_atual.png")

        # Gera SVG
        print("Gerando SVG...")
        s.render('bian_modelo_atual', format='svg', cleanup=True)
        print("SVG gerado com sucesso: bian_modelo_atual.svg")

    except Exception as e:
        print(f"Erro ao gerar o modelo: {str(e)}")
        return False

    return True

if __name__ == "__main__":
    print("Iniciando geração do modelo BIAN...")
    if render_model():
        print("Modelo gerado com sucesso!")
    else:
        print("Falha ao gerar o modelo.") 