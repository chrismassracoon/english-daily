"""Перевіряє записи розпізнаванням мовлення: python voice_check.py <list.json> <тека mp3> <звіт.json> [лише слова|речення]
Записує, що почула програма, і схожість із текстом. Можна перервати й продовжити."""
import os, sys, json, re, time, difflib, pathlib, warnings
warnings.filterwarnings('ignore'); os.environ['HF_HUB_OFFLINE'] = '1'; sys.stdout.reconfigure(encoding='utf-8')
if os.name == 'nt':
    import ctypes; ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x4000)
from faster_whisper import WhisperModel
import soundfile as sf, numpy as np
from num2words import num2words
items = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')); D = pathlib.Path(sys.argv[2]); R = pathlib.Path(sys.argv[3])
rep = json.loads(R.read_text(encoding='utf-8')) if R.exists() else {}
norm = lambda s: re.sub(r'[^a-z0-9 ]', '', re.sub(r'\d+', lambda m: ' ' + num2words(int(m[0])).replace('-', ' ') + ' ', s.lower().replace(',000', '000').replace('é', 'e').replace('-', ' '))).split()
todo = [x for x in items if (D / (x['id'] + '.mp3')).exists() and x['id'] not in rep and len(x['t'].split()) > 2]
print('перевірити', len(todo), flush=True); m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=2); t0 = time.time()
GAP = np.zeros(8000, np.float32)
for n, x in enumerate(todo, 1):
    a, sr = sf.read(D / (x['id'] + '.mp3'), dtype='float32'); a = np.interp(np.arange(0, len(a), sr / 16000), np.arange(len(a)), a).astype(np.float32)
    seg, _ = m.transcribe(np.concatenate([GAP, a, GAP]), beam_size=1, language='en', condition_on_previous_text=False); h = ' '.join(s.text for s in seg).strip()
    rep[x['id']] = [round(difflib.SequenceMatcher(None, ''.join(norm(x['t'])), ''.join(norm(h))).ratio(), 2), x['t'], h]
    if n % 50 == 0 or n == len(todo): R.write_text(json.dumps(rep, ensure_ascii=False, indent=0), encoding='utf-8'); print(n, round(time.time() - t0), 'с', flush=True)
