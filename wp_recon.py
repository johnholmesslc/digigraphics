import requests
import re
from bs4 import BeautifulSoup

def extract_wp_footprint(url):
    """
    Scans a WordPress website's HTML source to extract the active theme 
    and a list of visible plugins based on file paths.
    """
    print(f"Scanning {url} for WordPress architecture...\n")
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        # We parse the raw text instead of the DOM because we are looking for string patterns in URLs
        html_content = response.text
        
        # Regex patterns to find standard WordPress directory structures
        theme_pattern = r'/wp-content/themes/([a-zA-Z0-9_-]+)/'
        plugin_pattern = r'/wp-content/plugins/([a-zA-Z0-9_-]+)/'
        
        # Using sets automatically removes duplicates
        themes = set(re.findall(theme_pattern, html_content))
        plugins = set(re.findall(plugin_pattern, html_content))
        
        print("=== Target Architecture Report ===")
        print(f"Target: {url}\n")
        
        print("[Active Theme]")
        if themes:
            for theme in themes:
                print(f" - {theme}")
        else:
            print(" - No standard theme path detected.")
            
        print("\n[Visible Plugins]")
        if plugins:
            for plugin in sorted(plugins):
                print(f" - {plugin}")
        else:
            print(" - No standard plugin paths detected.")
            
        print("\n==================================")
        
    except requests.exceptions.RequestException as e:
        print(f"Failed to scan website: {e}")

if __name__ == "__main__":
    target_website = "https://www.digigraphics.ca/"
    extract_wp_footprint(target_website)