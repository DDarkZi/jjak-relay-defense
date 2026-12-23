#!/usr/bin/env python3
"""index.html의 js·css 주소 뒤에 ?v=버전을 붙임(업데이트 직후 옛 파일과 새 파일이 섞이지 않게).
버전은 업데이트 내역 맨 위 <li><b>vX.Y</b>에서 읽음. 새 버전 줄을 쓴 뒤 한 번 실행: python3 tools/ver.py"""
import re,os
p=os.path.join(os.path.dirname(__file__),'..','index.html')
s=open(p,encoding='utf-8').read()
v=re.search(r'<li><b>v([0-9.]+)</b>',s).group(1)
s,n=re.subn(r'((?:src|href)=")((?:js|css)/[^"?]+\.(?:js|css))(?:\?v=[^"]*)?"',lambda m:f'{m[1]}{m[2]}?v={v}"',s)
open(p,'w',encoding='utf-8').write(s);print('v'+v,n,'개 주소')
