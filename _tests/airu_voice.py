"""Verify the embedded recordings, worker, sound controls and a v22 offline upgrade."""
from base64 import b64decode
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
from shutil import which
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def recordings(name):
    with (ROOT / name).open() as f:
        data = next(line for line in f if line.startswith(' const sounds='))
    return json.loads(data.split('=', 1)[1].rstrip(';\n'))


def check(browser, url, mobile, upgrade=False):
    desktop = recordings('teyvat-091.js')
    voice = recordings('mobile-098a.js') if mobile else desktop
    assert len(voice) == (54 if mobile else 502)
    assert all(clip == desktop[key] and b'chibi-tts / mio' in b64decode(clip)[:128]
               for key, clip in voice.items())
    page = browser.new_page(**(dict(is_mobile=True, has_touch=True, viewport=dict(width=390,height=844),
                                   user_agent='Mozilla/5.0 (Linux; Android 12) Mobile') if mobile else {}))
    issues = []
    page.on('pageerror', lambda e: issues.append(str(e)))
    page.set_default_timeout(90000)
    if upgrade:
        page.goto(url+'manifest.webmanifest')
        page.evaluate("""async () => {
          const c = await caches.open('teyvat-navi-081-offline');
          await c.put('./teyvat-091.js?v=22',new Response('old'));
        }""")
    page.add_init_script("""
        localStorage.setItem('tn70.walkthrough','1');
        localStorage.setItem('airSound1','off');
        const play=HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play=function() {
          if (this instanceof HTMLAudioElement) window.lastClip=this;
          return play.call(this);
        };
        const start=AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start=function(...args) {
          window.lastTTS=this.buffer;
          return start.apply(this,args);
        };
    """)
    page.goto(url, wait_until='domcontentloaded')
    page.wait_for_function('window.navApp81?.airu && !document.querySelector("#voyage")')
    def click(id):
        page.locator('#'+id).evaluate('e=>e.click()')

    def expect(key):
        page.wait_for_function("""data => window.lastClip?.src === 'data:audio/mpeg;base64,' + data
          && !lastClip.paused && !lastClip.muted && lastClip.currentTime > 0""", arg=voice[key], timeout=8000)

    click('airSound')
    expect('hi')
    click('airSound')
    assert page.evaluate('lastClip.paused')
    click('airSound')
    click('airGuide')
    expect('hi')
    page.locator('#guideDialog').evaluate('d=>d.close()')
    if not mobile:
        click('navTools')
        click('voice117')
        expect('airReady')
        page.select_option('#navCue',value='speech')
        expect('start')
        page.select_option('#navCue',value='chibi')
        page.wait_for_function('window.lastTTS?.sampleRate === 48000 && lastTTS.length > 24000')
        assert page.evaluate('localStorage.airCue1') == 'chibi'
    if upgrade:
        page.wait_for_function("""async () => {
          const c = await caches.open('teyvat-navi-081-offline');
          return !await c.match('./teyvat-091.js?v=22') && !!await c.match('./teyvat-091.js?v=23')
            && !!await c.match('./') && !!await c.match('./manifest.webmanifest')
        }""")
        page.context.set_offline(True)
        page.reload(wait_until='domcontentloaded')
        page.wait_for_function('window.navApp81?.airu && !document.querySelector("#voyage")')
        click('airSound')
        expect('hi')
    assert not issues,issues
    print('OK', 'light' if mobile else 'standard',len(voice),'migration',upgrade, flush=True)
    page.close()


if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=which('chromium'),args=['--autoplay-policy=no-user-gesture-required'])
            for mobile in (True,False):
                check(browser,'http://127.0.0.1:%d/'%server.server_port,mobile,not mobile)
            browser.close()
        server.shutdown()
