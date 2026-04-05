import os
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse

def download_images(base_url, download_folder="digigraphics_assets"):
    """
    Scrapes a website for all <img> tags and downloads the source files 
    into a specified local directory.
    """
    
    # 1. Create the download directory if it doesn't exist
    if not os.path.exists(download_folder):
        os.makedirs(download_folder)
        print(f"Created directory: {download_folder}")

    # 2. Use a standard User-Agent header to prevent basic server blocking
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36"
    }

    print(f"Connecting to {base_url} ...")
    
    try:
        # 3. Fetch the HTML content
        response = requests.get(base_url, headers=headers)
        response.raise_for_status() 
        soup = BeautifulSoup(response.text, "html.parser")
        
        # 4. Find all image tags on the page
        img_tags = soup.find_all("img")
        print(f"Found {len(img_tags)} image tags. Starting download...\n")

        download_count = 0

        # 5. Process and download each image
        for img in img_tags:
            img_url = img.get("src")
            
            # Skip if the tag doesn't have a source
            if not img_url:
                continue
            
            # Convert relative URLs (e.g., /assets/pic.jpg) to absolute URLs
            img_url = urljoin(base_url, img_url)
            
            # Extract the filename from the URL
            parsed_url = urlparse(img_url)
            filename = os.path.basename(parsed_url.path)
            
            # Catch edge cases where the URL doesn't end in a standard filename
            if not filename:
                filename = f"scraped_image_{download_count}.jpg"

            filepath = os.path.join(download_folder, filename)

            # Skip downloading if the file already exists locally
            if os.path.exists(filepath):
                continue

            try:
                # 6. Request the actual image binary and save it
                img_data = requests.get(img_url, headers=headers).content
                with open(filepath, "wb") as file_handler:
                    file_handler.write(img_data)
                    
                print(f"Downloaded: {filename}")
                download_count += 1
                
            except Exception as e:
                print(f"Failed to download {img_url}: {e}")

        print(f"\nExtraction Complete! Saved {download_count} new images to the '{download_folder}' folder.")

    except requests.exceptions.RequestException as e:
        print(f"Error fetching the target website: {e}")

# Execute the scraper
if __name__ == "__main__":
    # You can change this to scrape specific subpages like /portfolio later
    target_website = "https://www.digigraphics.ca/"
    download_images(target_website)