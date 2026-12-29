# usage: ucommit.py <course> "<msg>" NN NN...  : 단원 파일의 항목(모두 reviewed)과 새 출처, index.md 를 커밋·푸시
import sys,re,subprocess as sp,glob,os
S=__import__('os').environ['S']
def sh(c,**k): return sp.run(c,shell=True,capture_output=True,text=True,**k)
c,msg,units=sys.argv[1],sys.argv[2],sys.argv[3:]
fs=[f'content/courses/{c}/index.md']
for u in units:
    f=glob.glob(f'content/courses/{c}/{u}-*.md')[0]; fs.append(f)
    h=open(f).read().split('\n---\n')[0]; ids=re.findall(r'^\s+- ([a-z0-9-]+)$',h,re.M)
    for i in ids:
        g=glob.glob(f'content/concepts/*/{i}.md'); assert len(g)==1,(i,g)
        t=open(g[0]).read()
        if 'status: reviewed' not in t: print('NOT REVIEWED',i); sys.exit(1)
        if g[0] not in fs: fs.append(g[0])
        for s in re.findall(r'^\s+- (?:id|source|ref): ([a-z0-9-]+)$',t.split('\n---\n')[0],re.M):
            p=f'content/sources/{s}.yaml'
            if p not in fs and os.path.exists(p): fs.append(p)
fs+=[x for x in os.environ.get('EXTRA','').split() if x]
print(sh('git add '+' '.join(fs)).stderr, sh('git diff --cached --shortstat').stdout)
idx=sh(f'git diff --cached content/courses/{c}/index.md').stdout; print('\n'.join(l for l in idx.split('\n') if l.startswith('-')))
open(S+'/staged.patch','w').write(sh('git diff --cached --binary').stdout)
W=S+'/wt-chk'; sh(f'rm -rf {W}; git worktree prune; git worktree add -q --detach {W} HEAD'); 
r=sh(f'ln -s /home/user/godbook/node_modules node_modules; git apply {S}/staged.patch; node scripts/check.mjs 2>&1 | tail -12',cwd=W); sh(f'git worktree remove --force {W}'); print(r.stdout,r.stderr)
if '검사 통과' not in r.stdout: print('FAIL'); sys.exit(1)
m=msg+'\n\n'+open(S+'/trailer.txt').read()
r=sp.run(['git','commit','-q','-m',m],capture_output=True,text=True)
if r.returncode: print('커밋 실패',r.stdout,r.stderr); sys.exit(1)
r=sh('git push -q -u origin HEAD')
if r.returncode: print('푸시 실패(커밋은 되었다)',r.stderr); sys.exit(1)
print(sh('git log --oneline -1').stdout)
