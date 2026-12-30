# 진술과 증명만 출력한다. 정의 항목은 증명을 :::remark[…증명] 에 두므로 그것도 낸다. NOST=1 이면 진술을 뺀다
import sys,re,glob,os
for i in sys.argv[1:]:
    p=glob.glob(f'content/concepts/*/{i}.md')[0]; b=open(p).read().split('\n---\n',1)[1]
    st=re.search(r':::statement\n(.*?)\n:::',b,re.S); pr=re.findall(r':::(?:proof|remark\[[^\n]*증명[^\n]*\]).*?\n(.*?)\n:::',b,re.S)
    print('=====',i)
    if not os.environ.get('NOST'): print(st.group(1) if st else b[:3000])
    print('--- 증명'); print('\n'.join(pr))
