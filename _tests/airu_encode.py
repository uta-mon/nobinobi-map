"""Encode the 48 kHz mono prompts from airu_lines.mjs to gapless MP3."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from subprocess import run
from sys import argv

def encode(source):
    output = source.with_suffix('.mp3')
    if output.exists() and output.stat().st_mtime > source.stat().st_mtime:
        return
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '48000', '-ac', '1',
         '-i', str(source), '-filter_threads', '1', '-ar', '24000',
         '-c:a', 'libmp3lame', '-b:a', '64k', '-metadata', 'artist=Airu (chibi-tts / mio)',
         str(output)], check=True)

if __name__ == '__main__':
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(encode, Path(argv[1]).glob('*.f32')))
