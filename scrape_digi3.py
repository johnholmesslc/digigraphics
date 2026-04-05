import os
import re
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse

def scrape_wp_images(base_url, download_folder="digigraphics_all_assets"):
    """
    An aggressive crawler that searches an entire site for images, 
    bypassing WordPress lazy-loading and CSS background images.
    """
    
    if not os.path.exists(download_folder):
        os.makedirs(download_folder)

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    }

    visited = set()
    to_visit = [base_url]
    downloaded_urls = set() # Keep track so we don't download the logo 50 times

    print(f"Starting advanced extraction on: {base_url}...\n")

    while to_visit:
        current_url = to_visit.pop(0)
        
        if current_url in visited:
            continue
            
        visited.add(current_url)
        print(f"Scanning page: {current_url}")
        
        try:
            response = requests.get(current_url, headers=headers)
            response.raise_for_status()
            soup = BeautifulSoup(response.text, "html.parser")
            
            found_image_urls = []

            # 1. Hunt for <img> tags (including lazy loaded ones)
            for img in soup.find_all("img"):
                # Check for common WordPress lazy-load attributes first
                img_url = img.get("data-src") or img.get("data-lazy-src") or img.get("src")
                if img_url:
                    found_image_urls.append(img_url)

            # 2. Hunt for CSS Background Images (Inline Styles)
            for tag in soup.find_all(style=True):
                style_text = tag.get("style")
                # Use regex to find url('...') inside the style attribute
                match = re.search(r'url\([\'"]?(.*?)[\'"]?\)', style_text)
                if match:
                    found_image_urls.append(match.group(1))

            # 3. Process and Download the Images found on this page
            for img_url in found_image_urls:
                # Skip base64 encoded strings (not real file URLs)
                if img_url.startswith("data:image"):
                    continue

                full_img_url = urljoin(current_url, img_url)
                
                if full_img_url in downloaded_urls:
                    continue # Skip duplicates
                
                parsed_url = urlparse(full_img_url)
                filename = os.path.basename(parsed_url.path)
                
                if not filename:
                    continue

                filepath = os.path.join(download_folder, filename)
                
                # Download it
                try:
                    img_data = requests.get(full_img_url, headers=headers).content
                    with open(filepath, "wb") as f:
                        f.write(img_data)
                    downloaded_urls.add(full_img_url)
                    print(f"  -> Saved: {filename}")
                except Exception as e:
                    print(f"  [!] Failed to download image {full_img_url}: {e}")

            # 4. Find internal links to crawl the rest of the site
            for link in soup.find_all('a', href=True):
                next_url = urljoin(base_url, link['href'])
                parsed_next = urlparse(next_url)
                parsed_base = urlparse(base_url)
                
                # Stay on the exact same domain, ignore anchors and emails
                if parsed_next.netloc == parsed_base.netloc and not next_url.startswith('mailto:'):
                    clean_url = next_url.split('#')[0]
                    if clean_url not in visited and clean_url not in to_visit:
                        to_visit.append(clean_url)

        except Exception as e:
            print(f"Failed to process page {current_url}: {e}")

    print(f"\nExtraction Complete! Found {len(downloaded_urls)} unique images across the entire site.")

if __name__ == "__main__":
    target_website = "https://www.digigraphics.ca/"
    scrape_wp_images(target_website)