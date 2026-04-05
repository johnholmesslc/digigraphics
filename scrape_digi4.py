import os
import requests

def download_wp_media_api(base_url, download_folder="digigraphics_api_assets"):
    """
    Bypasses the frontend entirely and hits the WordPress REST API 
    to download the original, uncompressed source images.
    """
    if not os.path.exists(download_folder):
        os.makedirs(download_folder)

    # The standard endpoint for WordPress media
    api_endpoint = f"{base_url.rstrip('/')}/wp-json/wp/v2/media"
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
    }

    print(f"Connecting directly to WordPress API at: {api_endpoint}\n")
    
    page = 1
    total_downloaded = 0

    while True:
        print(f"Fetching page {page} of media library...")
        
        try:
            # We request 100 items per page (the WP maximum)
            response = requests.get(f"{api_endpoint}?per_page=100&page={page}", headers=headers, timeout=15)
            
            # If we get a 400 error, it usually means we've hit a page that doesn't exist (we are at the end)
            if response.status_code == 400:
                print("Reached the end of the media library.")
                break
                
            response.raise_for_status()
            media_items = response.json()
            
            if not media_items:
                break # Empty page, we are done

            for item in media_items:
                # The API provides the direct link to the original source file
                img_url = item.get("source_url")
                
                if not img_url:
                    continue
                
                # We only want images, not PDFs or document uploads
                if not any(img_url.lower().endswith(ext) for ext in ['.jpg', '.jpeg', '.png', '.gif', '.webp']):
                    continue

                filename = os.path.basename(img_url)
                filepath = os.path.join(download_folder, filename)

                if os.path.exists(filepath):
                    continue

                try:
                    img_data = requests.get(img_url, headers=headers).content
                    with open(filepath, "wb") as f:
                        f.write(img_data)
                    total_downloaded += 1
                    print(f"  -> Downloaded: {filename}")
                except Exception as e:
                    print(f"  [!] Failed to download {img_url}: {e}")

            page += 1

        except requests.exceptions.RequestException as e:
            print(f"API access failed or endpoint is closed: {e}")
            break

    print(f"\nAPI Extraction Complete! Downloaded {total_downloaded} source files.")

if __name__ == "__main__":
    target_website = "https://www.digigraphics.ca/"
    download_wp_media_api(target_website)