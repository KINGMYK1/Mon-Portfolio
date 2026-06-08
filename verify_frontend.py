from playwright.sync_api import sync_playwright
import time

def run(playwright):
    browser = playwright.chromium.launch()
    context = browser.new_context(record_video_dir="/home/jules/verification/videos/")
    page = context.new_page()

    page.goto("http://localhost:5173/AboutMe")
    time.sleep(3) # Wait for animations and icons to load

    page.screenshot(path="/home/jules/verification/screenshots/AboutMe.png", full_page=True)

    context.close()
    browser.close()

with sync_playwright() as playwright:
    run(playwright)
