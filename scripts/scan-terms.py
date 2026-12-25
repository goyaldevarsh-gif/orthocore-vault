import re,sys,glob,collections
files=glob.glob('src/content/**/*.ts',recursive=True)
files=[f for f in files if not re.search(r'test|references|types|taxonomy|courtesy|whatsnew',f)]
strre=re.compile(r"'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`")
cap=re.compile(r"\b[A-Z][A-Za-z]{0,2}[A-Z0-9]{1,6}\b|\b\d\s?[CPDSRFAT]s\b|\b[A-Z]{2,7}\b")
STOP=set('OK II III IV VI VII VIII IX XI XII XIII XIV TKR THR AND OR NOT AP PA UK USA'.split())
res=collections.defaultdict(lambda: collections.defaultdict(int))
for f in files:
    t=open(f).read()
    for m in strre.finditer(t):
        s=m.group(1) or m.group(2) or ''
        if len(s)<4 or s.startswith(('figures/','/','http')) or '/' in s[:2]: continue
        for c in cap.findall(s):
            if c in STOP or re.fullmatch(r'[IVX]+',c): continue
            res[c][f]+=1
# defined in file if "(TOKEN" patterns or "TOKEN (" or expansion initials
def defined(tok,f,txt):
    return bool(re.search(r'\b'+re.escape(tok)+r'\s*[\(=:–-]\s*[A-Za-z]|\([^)]*\b'+re.escape(tok)+r'\)',txt))
out=[]
for tok,fs in res.items():
    und=[f for f in fs if not defined(tok,f,open(f).read())]
    if und: out.append((tok,sum(fs.values()),len(und),und))
out.sort(key=lambda x:-x[1])
for tok,n,u,und in out: print(tok,n,u,und[:3] if u<4 else '')
