import os
import json
import re

def is_french(text):
    # Regex to detect French text
    french_pattern = re.compile(r"""
        (?:[àâäéèêëïîôùûüçœæÀÂÄÉÈÊËÏÎÔÙÛÜÇŒÆ])|  # French diacritics
        (?:^|[\s([«"“])(?:l|d|n|j|m|t|s|c|qu)['’][A-Za-zÀ-ÿ]|  # French elision
        (?:chantier|chantiers|devis|ouvrier|ouvriers|sous-traitant|enregistrer|veuillez|aucun|aucune|facture|métré|magasinier|supprimer|ajouter|annuler|erreur|chargement|réception|tâche|quantité|montant)  # French keywords
    """, re.VERBOSE)
    return bool(french_pattern.search(text))

def check_i18n():
    root = os.path.dirname(os.path.abspath(__file__))
    phrases = json.load(open(os.path.join(root, 'src/lib/i18n/phrases.en.json')))
    failures = []

    # Check for empty translations
    for key, value in phrases.items():
        if not isinstance(value, str) or not value.strip():
            failures.append(f"Empty translation for {key}")

    # Check for French strings in code files
    code_files = [f for f in os.listdir(root) if f.endswith('.ts') or f.endswith('.tsx')]
    for file in code_files:
        file_path = os.path.join(root, file)
        try:
            with open(file_path, 'r') as f:
                text = f.read()
                if any(is_french(line) for line in text.split('\n')):
                    failures.append(f"French string found in {file}")
        except Exception as e:
            failures.append(f"Error reading {file}: {str(e)}")

    # Check for French strings in JSX
    jsx_files = [f for f in os.listdir(root) if f.endswith('.jsx') or f.endswith('.tsx')]
    for file in jsx_files:
        file_path = os.path.join(root, file)
        try:
            with open(file_path, 'r') as f:
                text = f.read()
                if any(is_french(line) for line in text.split('\n')):
                    failures.append(f"French string found in JSX {file}")
        except Exception as e:
            failures.append(f"Error reading JSX {file}: {str(e)}")

    # Check for French strings in API responses
    api_files = [f for f in os.listdir(root) if f.startswith('api/')]
    for file in api_files:
        file_path = os.path.join(root, file)
        try:
            with open(file_path, 'r') as f:
                text = f.read()
                if any(is_french(line) for line in text.split('\n')):
                    failures.append(f"French string found in API {file}")
        except Exception as e:
            failures.append(f"Error reading API {file}: {str(e)}")

    # Check for French strings in Markdown files
    md_files = [f for f in os.listdir(root) if f.endswith('.md')]
    for file in md_files:
        file_path = os.path.join(root, file)
        try:
            with open(file_path, 'r') as f:
                text = f.read()
                if any(is_french(line) for line in text.split('\n')):
                    failures.append(f"French string found in Markdown {file}")
        except Exception as e:
            failures.append(f"Error reading Markdown {file}: {str(e)}")

    # Check for French strings in SQL files
    sql_files = [f for f in os.listdir(root) if f.endswith('.sql')]
    for file in sql_files:
        file_path = os.path.join(root, file)
        try:
            with open(file_path, 'r') as f:
                text = f.read()
                if any(is_french(line) for line in text.split('\n')):
                    failures.append(f"French string found in SQL {file}")
        except Exception as e:
            failures.append(f"Error reading SQL {file}: {str(e)}")

    # Check for French strings in JSON files
    json_files = [f for f in os.listdir(root) if f.endswith('.json')]
    for file in json_files:
        file_path = os.path.join(root, file)
        try:
            with open(file_path, 'r') as f:
                text = f.read()
                if any(is_french(line) for line in text.split('\n')):
                    failures.append(f"French string found in JSON {file}")
        except Exception as e:
            failures.append(f"Error reading JSON {file}: {str(e)}")

    # Check for French strings in HTML files
    html_files = [f for f in os.listdir(root) if f.endswith('.html')]
    for file in html_files:
        file_path = os.path.join(root, file)
        try:
            with open(file_path, 'r') as f:
                text = f.read()
                if any(is_french(line) for line in text.split('\n')):
                    failures.append(f"French string found in HTML {file}")
        except Exception as e:
            failures.append(f"Error reading HTML {file}: {str(e)}")

    # Check for French strings in CSS files
    css_files = [f for f in os.listdir(root) if f.endswith('.css')]
    for file in css_files:
        file_path = os.path.join(root, file)
        try:
            with open(file_path, 'r') as f:
                text = f.read()
                if any(is_french(line) for line in text.split('\n')):
                    failures.append(f"French string found in CSS {file}")
        except Exception as e:
            failures