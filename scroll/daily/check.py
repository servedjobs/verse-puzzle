import sys,glob,re
sys.dont_write_bytecode=True
sys.path.insert(0,'scenes')
from scenes import S
def load():
    D={}
    for f in sorted(glob.glob('scroll/daily/*.txt')):
        for l in open(f,encoding='utf-8'):
            if l.startswith('#') or not l.strip(): continue
            p=l.rstrip('\n').split('|'); assert len(p)==6,(f,l[:80],len(p)); assert p[0] not in D,p[0]; D[p[0]]=p[1:]
    return D
if __name__=='__main__':
    D=load(); ids=[x[0] for x in S]; print(len(D),'missing',[i for i in ids if i not in D],'extra',[i for i in D if i not in ids])
