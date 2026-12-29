import re,glob,hashlib,subprocess,sys,os
S=__import__('os').environ['S']
def sha(p): return hashlib.sha256(open(p,'rb').read()).hexdigest()
idx={}
for r,d,fs in os.walk(S+'/src'):
    for f in fs:
        if f.endswith(('.tex','.lean')): idx.setdefault(f,[]).append(os.path.join(r,f))
def files(ref):
    out=set()
    for p in glob.glob('content/concepts/*/*.md')+glob.glob('content/exercises/*/*.md'):
        t=open(p).read()
        if ref not in t: continue
        fm=t.split('\n---\n')[0]
        for b in re.split(r'\n  - ref: ',fm)[1:]:
            if b.split('\n')[0].strip()==ref: out|=set(re.findall(r'[\w/.\-]+\.(?:tex|lean)\b',b))
    return out
for ref in sys.argv[2:]:
    y=f'content/sources/{ref}.yaml';t=open(y).read()
    add=[]
    for f in sorted(files(ref)):
        b=os.path.basename(f)
        if re.search(r'(?<![\w-])'+re.escape(b)+r' [0-9a-f]{64}',t): continue
        c=idx.get(b,[]); 
        if not c and b.endswith('.tex'):
            c=[p for k,v in idx.items() if k.endswith('-'+b) for p in v]
            if c and all(re.search(re.escape(os.path.basename(p))+r' [0-9a-f]{64}',t) for p in c): continue
        if b.endswith('.lean') and '/' in f: 
            c2=[p for p in c if p.endswith(f.replace('Mathlib/',''))]; c=c2 or c
        hs={sha(p) for p in c}
        add.append((f,hs,[p[len(S)+5:] for p in c][:3]))
    print(ref,len(add))
    for a in add: print('  ',a)
