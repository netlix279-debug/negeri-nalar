# Membuat server/database.rules.json dari daftar nama di bawah. Daftar ini harus sama dengan HEWAN dan SIFAT di prototipe/index.html.
import json,os,re
h=open(os.path.join(os.path.dirname(__file__),'..','prototipe','index.html')).read()
daftar=lambda n:re.findall(r"'([A-Za-z]+)'",re.search(n+r"=\[([^\]]*)\]",h).group(1))
nama="/^(%s) (%s) [1-9][0-9]$/"%('|'.join(daftar('HEWAN')),'|'.join(daftar('SIFAT')))
milik="auth != null && auth.uid === $uid"
cocok="auth.token.email === newData.val().replace(' ', '').toLowerCase() + '@kcc.invalid'"
teks=lambda p:{".validate":f"newData.isString() && newData.val().length <= {p}"}
angka=lambda a,b:{".validate":f"newData.isNumber() && newData.val() >= {a} && newData.val() <= {b}"}
tolak={".validate":False}
aturan={"rules":{".read":False,".write":False,
 "pemain":{"$uid":{".read":milik,".write":milik,".validate":"!newData.exists() || newData.hasChildren(['nama','simpanan','waktu'])",
   "nama":{".validate":f"newData.isString() && newData.val().matches({nama}) && {cocok}"},
   "simpanan":teks(40000),
   "belajar":{"$komp":{".validate":"$komp.matches(/^[A-Z][0-9]$/)","benar":angka(0,100000),"salah":angka(0,100000),"petunjuk":angka(0,100000),"$lain":tolak}},
   "waktu":{".validate":"newData.val() === now"},
   "$lain":tolak}},
 "ruang":{"$kode":{".read":"auth != null && $kode.matches(/^[BCDFGHJKLMNPQRSTVWXZ]{5}$/)",
   "$uid":{".write":milik+" && $kode.matches(/^[BCDFGHJKLMNPQRSTVWXZ]{5}$/)",".validate":"!newData.exists() || newData.hasChildren(['n','t','m','x','y','w'])",
     "n":{".validate":f"newData.isString() && newData.val().matches({nama}) && {cocok}"},
     "t":{".validate":"newData.val().matches(/^(dara|sinta|raka|aji)$/)"},
     "k":teks(60),"m":{".validate":"newData.val().matches(/^(hutan|pustaka|niaga|alam|taman|nusa|balai)$/)"},
     "x":angka(0,100),"y":angka(0,100),"a":angka(0,3),"p":angka(-1,7),
     "w":{".validate":"newData.val() === now"},
     "$lain":tolak}}}}}
open(os.path.join(os.path.dirname(__file__),'database.rules.json'),'w').write(json.dumps(aturan,indent=1)+'\n')
