import sys,re,subprocess
import datetime
note=sys.argv[1] or datetime.date.today().isoformat()+" 자기 검토와 지휘자의 확인. 독립 검토 없음"
for i in sys.argv[2:]:
    fs=subprocess.run(['find','content/concepts','-name',i+'.md'],capture_output=True,text=True).stdout.split()
    assert len(fs)==1,(i,fs)
    t=open(fs[0]).read(); h,b=t[4:].split('\n---\n',1)
    h='\n'.join(l for l in h.split('\n') if not re.match(r'(review_note|updated):',l))
    h=re.sub(r'^status: .*$','status: reviewed\nreview_note: "%s"\nupdated: %s'%(note,datetime.date.today().isoformat()),h,flags=re.M)
    open(fs[0],'w').write('---\n'+h+'\n---\n'+b); print(fs[0])
