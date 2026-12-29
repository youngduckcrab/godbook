import sys,re,glob
for i in sys.argv[1:]:
    p=glob.glob(f'content/concepts/*/{i}.md')[0]; b=open(p).read().split('\n---\n',1)[1]
    st=re.search(r':::statement\n(.*?)\n:::',b,re.S); pr=re.findall(r':::proof.*?\n(.*?)\n:::',b,re.S)
    print('=====',i); print(st.group(1) if st else b[:3000]); print('--- 증명'); print('\n'.join(pr))
