# 항목의 한국어 진술·증명·예·확인만 출력 (영문 블록과 idea/hint 제외)
import sys,re,glob
for i in sys.argv[1:]:
    f=glob.glob(f'/home/user/godbook/content/concepts/*/{i}.md')[0]
    t=open(f).read(); h,b=t[4:].split('\n---\n',1)
    b=re.sub(r':::english\n.*?\n:::\n','',b,flags=re.S); b=re.sub(r':::(idea|hint)\n.*?\n:::\n','',b,flags=re.S)
    print('=====',i,re.search(r'status: (.*)',h).group(1)); print(b)
