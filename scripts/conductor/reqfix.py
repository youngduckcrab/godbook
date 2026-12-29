import sys,re,glob,yaml,os
os.chdir('/home/user/godbook')
c=sys.argv[1]
fm=lambda p: yaml.safe_load(open(p).read().split('\n---',1)[0].lstrip('-'))
home={}
for f in glob.glob('content/courses/*/[0-9]*.md'):
    for i in fm(f).get('concepts') or []: home.setdefault(i,f.split('/')[2])
P={os.path.basename(p)[:-3]:p for p in glob.glob('content/concepts/*/*.md')}
need={}
for i,h in home.items():
    if h==c and i in P:
        for r in fm(P[i]).get('requires') or []:
            if home.get(r)!=c: need.setdefault(home.get(r),[]).append(i+'<-'+r)
R=set(fm(f'content/courses/{c}/index.md').get('requires') or [])

if len(sys.argv)>2:
    p=f'content/courses/{c}/index.md'; x=open(p).read(); m=[k for k in need if k and k not in R]; x=x.replace('requires: [','requires: ['+''.join(k+', ' for k in m),1); open(p,'w').write(x)
print('missing:',{k:v[:3] for k,v in need.items() if k not in R}); print('unused:',R-set(need))
