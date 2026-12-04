import json, urllib.request, time

LIBROS = {
  1:50,2:40,3:27,4:36,5:34,6:24,7:21,8:4,9:31,10:24,
  11:22,12:25,13:29,14:36,15:10,16:13,17:10,18:42,19:150,
  20:31,21:12,22:8,23:66,24:52,25:5,26:48,27:12,28:14,
  29:3,30:9,31:1,32:4,33:7,34:3,35:3,36:3,37:2,38:14,39:4,
  40:28,41:16,42:24,43:21,44:28,45:16,46:16,47:13,48:6,
  49:6,50:4,51:3,52:1,53:1,54:2,55:1,56:1,57:2,58:13,
  59:5,60:5,61:3,62:5,63:1,64:1,65:1,66:22
}

biblia = {}
errores = 0
for libro, caps in LIBROS.items():
    biblia[libro] = {}
    for cap in range(1, caps+1):
        url = f"https://api.getbible.net/v2/valera/{libro}/{cap}.json"
        try:
            req = urllib.request.Request(url, headers={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"})
            with urllib.request.urlopen(req, timeout=15) as r:
                data = json.loads(r.read())
            biblia[libro][cap] = [v["text"] for v in data["verses"]]
            print(f"OK {libro}:{cap} ({len(biblia[libro][cap])} vs)")
        except Exception as e:
            print(f"ERROR {libro}:{cap} — {e}")
            biblia[libro][cap] = []
            errores += 1
        time.sleep(0.05)

js = "const BIBLIA=" + json.dumps(biblia, ensure_ascii=False, separators=(",",":")) + ";"
with open(r"C:\ce19\biblia_rvr1960.js", "w", encoding="utf-8") as f:
    f.write(js)
print(f"\nListo! {errores} errores — {os.path.getsize(r'C:\ce19\biblia_rvr1960.js')//1024} KB")
