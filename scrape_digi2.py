import os
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse

def scrape_site_content(base_url, output_file="digigraphics_content.md"):
    """
    Crawls a website, follows internal links, and extracts structured text
    into a Markdown file to preserve information architecture.
    """
    
    # Track visited URLs to prevent infinite loops
    visited = set()
    to_visit = [base_url]
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    }

    print(f"Starting content extraction for: {base_url}...\n")

    # Open a markdown file to save the structure and text
    with open(output_file, "w", encoding="utf-8") as f:
        f.write(f"# Content Master Document: {base_url}\n\n")
        
        while to_visit:
            current_url = to_visit.pop(0)
            
            if current_url in visited:
                continue
                
            visited.add(current_url)
            print(f"Scraping: {current_url}")
            
            try:
                response = requests.get(current_url, headers=headers)
                response.raise_for_status()
                soup = BeautifulSoup(response.text, "html.parser")
                
                # 1. Document the Page Title and URL
                page_title = soup.title.string.strip() if soup.title else "Untitled Page"
                f.write(f"## Page: {page_title}\n")
                f.write(f"**Source URL:** {current_url}\n\n")
                
                # 2. Extract Text logically (Headings, Paragraphs, Lists)
                # We target specific structural tags to avoid scraping navigation menus and footers repeatedly
                main_content = soup.find('body')
                if main_content:
                    for element in main_content.find_all(['h1', 'h2', 'h3', 'p', 'ul', 'ol']):
                        text = element.get_text(strip=True)
                        if not text:
                            continue
                            
                        # Preserve Heading Hierarchy
                        if element.name.startswith('h'):
                            level = "#" * (int(element.name[1]) + 2) 
                            f.write(f"{level} {text}\n\n")
                        
                        # Preserve Paragraphs
                        elif element.name == 'p':
                            f.write(f"{text}\n\n")
                        
                        # Preserve Bulleted/Numbered Lists
                        elif element.name in ['ul', 'ol']:
                            for li in element.find_all('li'):
                                li_text = li.get_text(strip=True)
                                if li_text:
                                    f.write(f"* {li_text}\n")
                            f.write("\n")
                
                f.write("---\n\n") # Page divider
                
                # 3. Find internal links to map the site structure
                for link in soup.find_all('a', href=True):
                    next_url = urljoin(base_url, link['href'])
                    parsed_next = urlparse(next_url)
                    parsed_base = urlparse(base_url)
                    
                    # Only follow links within the exact same domain
                    # Ignore external links, mailto:, and anchor tags
                    if parsed_next.netloc == parsed_base.netloc and not next_url.startswith('mailto:'):
                        clean_url = next_url.split('#')[0] # Remove on-page jump links
                        if clean_url not in visited and clean_url not in to_visit:
                            to_visit.append(clean_url)
                            
            except Exception as e:
                print(f"  [!] Failed to process {current_url}: {e}")
                
    print(f"\nExtraction complete! Site structure and copy saved to '{output_file}'.")

if __name__ == "__main__":
    target_website = "https://www.digigraphics.ca/"
    scrape_site_content(target_website)