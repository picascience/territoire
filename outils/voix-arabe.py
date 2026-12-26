# Voix des territoires en arabe, en turc et en japonais (Chatterbox Multilingual) : python voix-arabe.py <travail>/voix
import sys, torch, torchaudio, os
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
D = sys.argv[1]; m = ChatterboxMultilingualTTS.from_pretrained(device='cpu'); C0 = m.conds
T = {'dylan': ('ar', 'تَوْسِيعُ المَجَالِ! المُبَرْهَنَةُ الأَخِيرَةُ!'), 'lucas': ('ar', 'تَوْسِيعُ المَجَالِ! مَمْلَكَةُ الرَّايَتَيْنِ!'), 'vatsan': ('ja', '領域展開！究極アリーナ！'), 'kenan': ('tr', 'Alan genişletme! Büyük Döner Meclisi!'), 'houssam': ('ja', '領域展開！無限サーバー！')}
P = {'dylan': [None, 'sied', 'karim'], 'lucas': [None, 'piston', 'karim'], 'vatsan': ['lame', None], 'kenan': [None, 'piston', 'sied'], 'houssam': [None, 'lame', 'givre']}
for g in (7, 21):
    for k, (l, t) in T.items():
        for r in P[k]:
            f = f'{D}/{k}-{r or "defaut"}-{g}.wav'
            if os.path.exists(f): continue
            m.conds = C0; torch.manual_seed(g); a = {} if r is None else {'audio_prompt_path': f'{D}/ref-{r}.wav'}
            w = m.generate(t, language_id=l, exaggeration=.75, cfg_weight=.35, **a) ; torchaudio.save(f, w, m.sr); print(f, w.shape[-1] / m.sr, flush=True)

