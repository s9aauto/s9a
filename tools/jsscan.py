# 자바스크립트 리터럴 끝 찾기(문자열·주석·템플릿 고려)
def match_end(s, i):
    """s[i] 는 [ 또는 { ; 짝이 맞는 닫는 괄호 다음 위치 반환"""
    depth=0; n=len(s); j=i
    while j<n:
        c=s[j]
        if c in '"\'`':
            q=c; j+=1
            while j<n and s[j]!=q:
                if s[j]=='\\': j+=1
                j+=1
        elif c=='/' and s[j+1]=='/':
            j=s.index('\n',j)
        elif c=='/' and s[j+1]=='*':
            j=s.index('*/',j)+1
        elif c in '[{(':
            depth+=1
        elif c in ']})':
            depth-=1
            if depth==0: return j+1
        j+=1
    raise ValueError('no end')

def strip_block_comments(s):
    """문자열 밖의 /* */ 주석을 지움(정규식 리터럴 안의 /* 는 드물어 고려하지 않음 — 결과는 node 로 문법 확인)"""
    out=[]; n=len(s); j=0; k=0
    while j<n:
        c=s[j]
        if c in '"\'`':
            q=c; j+=1
            while j<n and s[j]!=q:
                if s[j]=='\\': j+=1
                j+=1
            j+=1; continue
        if c=='/' and j+1<n and s[j+1]=='/':
            e=s.find('\n',j); j=n if e<0 else e; continue
        if c=='/' and j+1<n and s[j+1]=='*':
            e=s.index('*/',j+2)+2
            out.append(s[k:j]); k=e; j=e; continue
        j+=1
    out.append(s[k:]); return ''.join(out)
