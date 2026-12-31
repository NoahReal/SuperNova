import re,sys
f,n=sys.argv[1],sys.argv[2]
old=open(f).read(); new=open(n).read()
head,_=old.split('\n---\n',1); src,body=new.split('\n',1)
head=re.sub(r'\nsources:.*','',head)+'\n'+src.strip()
open(f,'w').write(head+'\n---\n\n'+body.strip()+'\n')
