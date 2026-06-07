from playwright.sync_api import sync_playwright
import time
import os

def run(playwright):
    browser = playwright.chromium.launch(headless=True)

    # Configure video recording path
    context = browser.new_context(
        record_video_dir="/home/jules/verification/videos/",
        record_video_size={"width": 1280, "height": 720}
    )
    page = context.new_page()

    try:
        # Navigate to the About page where Skills are usually located based on context
        page.goto('http://localhost:5173/AboutMe')

        # Wait for the skills container to load
        page.wait_for_selector('.skills-container', timeout=10000)

        # Scroll to skills section
        skills_section = page.locator('.skills-container')
        skills_section.scroll_into_view_if_needed()

        # Wait a bit to ensure animations start and to capture some glowing effects in the video
        time.sleep(3)

        # Take a screenshot
        os.makedirs('/home/jules/verification/screenshots', exist_ok=True)
        skills_section.screenshot(path='/home/jules/verification/screenshots/skills_verification.png')
        print("Screenshot saved to /home/jules/verification/screenshots/skills_verification.png")

    except Exception as e:
        print(f"Error during verification: {e}")
    finally:
        # Close context and browser to finalize the video
        context.close()
        browser.close()
        print("Video saved to /home/jules/verification/videos/")

if __name__ == "__main__":
    with sync_playwright() as playwright:
        run(playwright)
