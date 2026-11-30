import os, sqlite3, secrets
from flask import Flask, request, session, jsonify, send_from_directory
from werkzeug.security import generate_password_hash, check_password_hash
app=Flask(__name__, static_folder="static")
os.makedirs("/data",exist_ok=True)
key="/data/session.key"
if not os.path.exists(key):
    with open(key,"w") as f: f.write(secrets.token_hex(32))
app.secret_key=open(key).read()
app.config.update(SESSION_COOKIE_HTTPONLY=True,SESSION_COOKIE_SAMESITE="Strict",SESSION_COOKIE_SECURE=os.getenv("HTTPS")=="1",MAX_CONTENT_LENGTH=65536)
def db():
    c=sqlite3.connect("/data/typing.db")
    c.row_factory=sqlite3.Row
    return c
with db() as c:
    c.executescript("CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, username TEXT UNIQUE, name TEXT, password TEXT); CREATE TABLE IF NOT EXISTS progress(uid INTEGER, lang TEXT, lesson INTEGER, wpm REAL, accuracy REAL, PRIMARY KEY(uid,lang,lesson));")
@app.get("/")
def home(): return send_from_directory("static","index.html")
@app.post("/api/auth")
def auth():
    d=request.get_json(); u=str(d.get("username","")).strip(); p=str(d.get("password","")); n=str(d.get("name","")).strip()
    if not u or len(u)>64 or len(p)<8 or len(p)>256: return jsonify(error="نام کاربری و رمز حداقل ۸ کاراکتر"),400
    with db() as c:
        if d.get("register"):
            if not n or len(n)>100: return jsonify(error="نام کامل لازم است"),400
            try: c.execute("INSERT INTO users(username,name,password) VALUES(?,?,?)",(u,n,generate_password_hash(p)))
            except sqlite3.IntegrityError: return jsonify(error="نام کاربری تکراری"),409
        r=c.execute("SELECT * FROM users WHERE username=?",(u,)).fetchone()
        if not r or not check_password_hash(r["password"],p): return jsonify(error="ورود ناموفق"),401
        session.clear(); session["uid"]=r["id"]
    return jsonify(ok=True)
@app.post("/api/logout")
def logout(): session.clear(); return jsonify(ok=True)
@app.get("/api/me")
def me():
    if "uid" not in session: return jsonify(error="login"),401
    with db() as c:
        u=c.execute("SELECT name,username FROM users WHERE id=?",(session["uid"],)).fetchone()
        if not u: return jsonify(error="login"),401
        return jsonify(user=dict(u),progress=[dict(r) for r in c.execute("SELECT lang,lesson,wpm,accuracy FROM progress WHERE uid=?",(session["uid"],))])
@app.post("/api/progress")
def progress():
    if "uid" not in session: return jsonify(error="login"),401
    d=request.get_json()
    try:
        l=d["lang"]; i=int(d["lesson"]); w=float(d["wpm"]); a=float(d["accuracy"])
        if l not in ("fa","en") or not 0<=i<(16 if l=="fa" else 14) or not 0<=w<=350 or not 90<=a<=100: raise ValueError()
    except (ValueError,TypeError,KeyError): return jsonify(error="invalid result"),400
    with db() as c:
        c.execute("INSERT INTO progress VALUES(?,?,?,?,?) ON CONFLICT(uid,lang,lesson) DO UPDATE SET wpm=max(wpm,excluded.wpm),accuracy=max(accuracy,excluded.accuracy)",(session["uid"],l,i,w,a))
    return jsonify(ok=True)
