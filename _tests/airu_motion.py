"""Run with Python, Playwright and Chromium. Uses isolated local browser storage."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Event, Thread

from playwright.sync_api import sync_playwright


ready = Event()


class LocalMap(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        # Exercise the typing loop without slowing down the real app.
        if self.path.startswith('/mobile-098a.js'):
            ready.wait(timeout=20)
        super().do_GET()


def check_map(browser, base, mobile):
    options = dict(viewport={'width': 1440, 'height': 900})
    if mobile:
        options = dict(viewport={'width': 390, 'height': 844}, has_touch=True,
                       is_mobile=True, user_agent='Mozilla/5.0 (Linux; Android 12) Mobile')
    page = browser.new_page(**options)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(msg.text)
            if msg.type == 'error' and 'integrity' in msg.text.lower() else None)

    def click(selector):
        page.locator(selector).first.evaluate('button => button.click()')

    def expect(pose, selector='#airGuide img'):
        page.wait_for_function("""([selector, pose]) => {
            const img = document.querySelector(selector)
            return img?.dataset.expression === pose && img.complete && img.naturalWidth > 0
        }""", arg=[selector, pose], timeout=6000)

    page.goto(base, wait_until='domcontentloaded')
    if mobile:
        page.wait_for_selector('#voyage img[data-motion=loading]')
        page.wait_for_selector('#voyage img[data-motion=typing]')
        ready.set()
    page.wait_for_selector('#tour71[open]')
    assert page.evaluate('!!window.navApp81.airu'), 'Unpatched map bundle loaded'
    expect('hello', '#face71 img')
    click('#next71')
    expect('idea', '#face71 img')
    click('#next71')
    expect('atlas', '#face71 img')
    click('#skip71')
    click('#airSound')
    expect('talk')
    expect('talk', '#talk91 img')
    click('#airSound')
    click('#airGuide')
    expect('hello', '#airGreeting')
    click('#airPlan')
    click('[data-plan=ore]')
    click('#startPlan')
    click('#goPoint')
    expect('right')
    click('#goBack')
    expect('left')
    click('#planAdvance')
    expect('clear')
    click('#goBack')
    assert '取り消す' in page.locator('#axMark').inner_text()
    click('#axMark')
    assert page.locator('#airGuide img').get_attribute('data-expression') != 'clear'
    page.emulate_media(reduced_motion='reduce')
    expect('smile')
    click('#goPoint')
    expect('smile')
    page.emulate_media(reduced_motion='no-preference')
    # Advance the app's idle clock. The normal idleTick still decides whether to sleep.
    page.evaluate("""() => {
        const now = performance.now.bind(performance)
        performance.now = () => now() + 91000
    }""")
    expect('nap')
    page.keyboard.press('Shift')
    page.wait_for_function("document.querySelector('#airGuide img').dataset.expression !== 'nap'")
    # Provide sample turn instructions without requiring live game capture.
    for text, key in [('右上へ　あと約 20 m', 'right'), ('左へ', 'left'),
                      ('右へ　水辺に注意', 'alert'), ('現在地を確認中', 'think'),
                      ('目的地に到着しました', 'clear')]:
        page.evaluate("""msg => {
            const panel = document.getElementById('turnInfo')
            panel.hidden = false
            panel.replaceChildren(document.querySelector('#airGuide img').cloneNode())
            window.navApp81.airu.route(msg)
        }""", text)
        expect(key, '#turnInfo img')
    page.context.set_offline(True)
    expect('smile')
    assert not errors, errors
    page.close()


if __name__ == '__main__':
    root = Path(__file__).resolve().parents[1]
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(LocalMap, directory=str(root))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=which('chromium'),
                                         args=['--autoplay-policy=no-user-gesture-required'])
            for lite in (True, False):
                check_map(browser, 'http://127.0.0.1:%d/' % server.server_port, lite)
                print('mobile OK' if lite else 'desktop OK')
            browser.close()
        server.shutdown()
