"""Озвучує список фраз голосом Kokoro: python voice_make.py <list.json> <тека для mp3>
Можна перервати й запустити знову: готові записи пропускаються. Працює на процесорі, у 2 потоки, з низьким пріоритетом."""
import os, re, sys, json, time, pathlib, warnings
warnings.filterwarnings('ignore'); os.environ['HF_HUB_OFFLINE'] = '1'; sys.stdout.reconfigure(encoding='utf-8')
if os.name == 'nt':
    import ctypes; ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x4000)
import numpy as np, torch, soundfile as sf
torch.set_num_threads(2)
from kokoro import KPipeline
SR, VOICE = 24000, {'a': 'af_heart', 'b': 'am_michael'}
SAY = {'close': 'klˈOz', 'house': 'hˈWs', 'live': 'lˈɪv', 'use': 'jˈuz', 'minute': 'mˈɪnət', 'present': 'pɹˈɛzᵊnt', 'record': 'ɹəkˈɔɹd', 'read': 'ɹˈid', 'tear': 'tˈɪɹ', 'wind': 'wˈɪnd', 'excuse': 'ɪkskjˈuz', 'estimate': 'ˈɛstəmˌAt', 'lead': 'lˈid', 'refuse': 'ɹəfjˈuz', 'project': 'pɹˈɑʤˌɛkt', 'desert': 'dˈɛzəɹt', 'contract': 'kˈɑntɹˌækt'}
# фрази, які голос сам читає неправильно: (шукати, вимова)
FIX = [(r'\bAnna\b', 'ˈænə'), (r'\bLviv\b', 'ləvˈiv'), (r'\bOlena\b', 'ɔlˈɛnə'), (r'(?<=[Hh]ave you )read\b', 'ɹˈɛd'), (r'\bused(?= to\b)', 'jˈust'), (r'(?:(?<=id you )|(?<=n.t ))use(?= to\b)', 'jˈus')]


def tidy(a):
    """обрізати тишу по краях, вирівняти гучність"""
    w = 240; e = np.sqrt(np.convolve(a * a, np.ones(w) / w, 'same')); on = np.where(e > 0.012 * max(e.max(), 1e-6) + 0.0006)[0]
    a = a[max(0, on[0] - int(.05 * SR)):on[-1] + int(.14 * SR)].copy()
    act = a[np.abs(a) > 0.01]; g = 0.11 / (np.sqrt(np.mean(act ** 2)) + 1e-9); a *= min(g, 0.95 / np.abs(a).max())
    n = int(.01 * SR); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n); return a


def main(lst, out):
    items = json.loads(pathlib.Path(lst).read_text(encoding='utf-8')); out = pathlib.Path(out); out.mkdir(parents=True, exist_ok=True)
    todo = [x for x in items if not (out / (x['id'] + '.mp3')).exists()]; print('разом', len(items), 'лишилось', len(todo), flush=True)
    if not todo: return
    pipe = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M', device='cpu'); t0, sec = time.time(), 0
    for n, x in enumerate(todo, 1):
        t = x['t'].lstrip('— ').strip(); word = len(t.split()) < 3 and t[-1] not in '.?!'
        if t in SAY: t = f'[{t}](/{SAY[t]}/)'
        else:
            for a, b in FIX: t = re.sub(a, lambda m: f'[{m[0]}](/{b}/)', t)
        if t[-1] not in '.?!': t += '.'
        r = list(pipe(t, voice=VOICE[x['v']], speed=x.get('speed') or (.85 if word else .93)))
        a = tidy(np.concatenate([p.audio.numpy() for p in r])); sec += len(a) / SR; tmp = out / (x['id'] + '.part')
        sf.write(tmp, a, SR, format='MP3', subtype='MPEG_LAYER_III', bitrate_mode='CONSTANT', compression_level=.79); tmp.replace(out / (x['id'] + '.mp3'))
        if n in (1, 10) or n % 100 == 0: print(n, 'із', len(todo), f'звуку {sec:.0f} с за {time.time() - t0:.0f} с', flush=True)
    print('готово', flush=True)


if __name__ == '__main__': main(sys.argv[1], sys.argv[2])
