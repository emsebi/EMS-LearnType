import os, sqlite3, secrets, sys, getpass, math
from flask import Flask, request, session, jsonify, send_from_directory
from werkzeug.security import generate_password_hash, check_password_hash

app=Flask(__name__, static_folder="static")
DATA=os.environ.get("EMS_DATA_DIR","/data")
os.makedirs(DATA,exist_ok=True)
key=os.path.join(DATA,"session.key")
if not os.path.exists(key):
    try:
        with open(key,"x") as f: f.write(secrets.token_hex(32))
        os.chmod(key,0o600)
    except FileExistsError: pass
app.secret_key=open(key).read()
app.config.update(SESSION_COOKIE_HTTPONLY=True,SESSION_COOKIE_SAMESITE="Strict",SESSION_COOKIE_SECURE=os.getenv("HTTPS")=="1",MAX_CONTENT_LENGTH=65536)

def db():
    c=sqlite3.connect(os.path.join(DATA,"typing.db"),timeout=10)
    c.row_factory=sqlite3.Row
    return c

with db() as c:
    c.executescript("CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, username TEXT UNIQUE, name TEXT, password TEXT); CREATE TABLE IF NOT EXISTS progress(uid INTEGER, lang TEXT, lesson INTEGER, wpm REAL, accuracy REAL, PRIMARY KEY(uid,lang,lesson));")
    cols={r["name"] for r in c.execute("PRAGMA table_info(users)")}
    for col,definition in [("role","TEXT NOT NULL DEFAULT 'user'"),("enabled","INTEGER NOT NULL DEFAULT 1"),("session_token","TEXT NOT NULL DEFAULT ''")]:
        if col not in cols: c.execute("ALTER TABLE users ADD COLUMN "+col+" "+definition)
    c.execute("UPDATE users SET session_token=lower(hex(randomblob(24))) WHERE session_token=''")

def error(message,status): return jsonify(error=message),status
def payload():
    d=request.get_json(silent=True)
    return d if isinstance(d,dict) else {}
def credentials(d):
    u=d.get("username",""); p=d.get("password",""); n=d.get("name","")
    return (u.strip(),p,n.strip()) if all(isinstance(x,str) for x in (u,p,n)) else ("","","")
def valid_password(p): return isinstance(p,str) and 8<=len(p)<=256
def valid_credentials(u,p,n=None):
    return bool(u) and len(u)<=64 and valid_password(p) and (n is None or bool(n) and len(n)<=100)
def add_user(c,u,p,n,role="user"):
    return c.execute("INSERT INTO users(username,name,password,role,enabled,session_token) VALUES(?,?,?,?,1,?)",(u,n,generate_password_hash(p),role,secrets.token_hex(24))).lastrowid
def current(c):
    return c.execute("SELECT id,username,name,role,enabled FROM users WHERE id=? AND session_token=? AND enabled=1",(session.get("uid"),session.get("token"))).fetchone()
def signin(c,uid):
    r=c.execute("SELECT session_token FROM users WHERE id=?",(uid,)).fetchone()
    session.clear()
    session["uid"]=uid
    session["token"]=r["session_token"]
def setup_state(c):
    if c.execute("SELECT 1 FROM users WHERE role='admin' AND enabled=1 LIMIT 1").fetchone(): return "ready"
    if c.execute("SELECT 1 FROM users LIMIT 1").fetchone(): return "recovery"
    return "new"

@app.get("/")
def home(): return send_from_directory("static","index.html",max_age=0)
@app.get("/api/setup")
def setup_status():
    with db() as c: return jsonify(state=setup_state(c))
@app.post("/api/setup")
def setup():
    u,p,n=credentials(payload())
    if not valid_credentials(u,p,n): return error("نام کاربری، نام کامل و رمز حداقل ۸ کاراکتر لازم است / Invalid account details",400)
    with db() as c:
        c.execute("BEGIN IMMEDIATE")
        if setup_state(c)!="new": return error("راه‌اندازی اولیه مجاز نیست / Setup unavailable",409)
        uid=add_user(c,u,p,n,"admin")
        signin(c,uid)
    return jsonify(ok=True)

@app.post("/api/auth")
def auth():
    d=payload(); u,p,n=credentials(d)
    if not valid_credentials(u,p): return error("نام کاربری و رمز حداقل ۸ کاراکتر / Invalid credentials",400)
    with db() as c:
        if d.get("register") is True:
            c.execute("BEGIN IMMEDIATE")
            if setup_state(c)!="ready": return error("ابتدا مدیر سامانه را فعال کنید / Administrator setup required",409)
            if not valid_credentials(u,p,n): return error("نام کامل لازم است / Full name required",400)
            try: uid=add_user(c,u,p,n)
            except sqlite3.IntegrityError: return error("نام کاربری تکراری / Username already exists",409)
        else:
            r=c.execute("SELECT * FROM users WHERE username=?",(u,)).fetchone()
            if not r or not r["enabled"] or not check_password_hash(r["password"],p): return error("نام کاربری یا رمز اشتباه است، یا حساب غیرفعال است / Sign-in failed",401)
            uid=r["id"]
        signin(c,uid)
    return jsonify(ok=True)

@app.post("/api/logout")
def logout(): session.clear(); return jsonify(ok=True)
@app.get("/api/me")
def me():
    with db() as c:
        u=current(c)
        if not u: return error("login",401)
        return jsonify(user=dict(u),progress=[dict(r) for r in c.execute("SELECT lang,lesson,wpm,accuracy FROM progress WHERE uid=?",(u["id"],))])

@app.get("/api/admin/users")
def admin_users():
    with db() as c:
        admin=current(c)
        if not admin or admin["role"]!="admin": return error("دسترسی مدیر لازم است / Admin required",403)
        return jsonify(users=[dict(r) for r in c.execute("SELECT u.id,u.username,u.name,u.role,u.enabled,(SELECT count(*) FROM progress p WHERE p.uid=u.id AND p.lang='fa' AND p.lesson<16) AS fa,(SELECT count(*) FROM progress p WHERE p.uid=u.id AND p.lang='en' AND p.lesson<14) AS en FROM users u ORDER BY u.id")])

@app.post("/api/admin/users")
def admin_manage():
    d=payload(); action=d.get("action")
    with db() as c:
        c.execute("BEGIN IMMEDIATE")
        admin=current(c)
        if not admin or admin["role"]!="admin": return error("دسترسی مدیر لازم است / Admin required",403)
        if action=="create":
            u,p,n=credentials(d)
            if not valid_credentials(u,p,n): return error("اطلاعات نامعتبر / Invalid account details",400)
            try: add_user(c,u,p,n)
            except sqlite3.IntegrityError: return error("نام کاربری تکراری / Username already exists",409)
        else:
            uid=d.get("id")
            if type(uid) is not int: return error("Invalid user ID",400)
            target=c.execute("SELECT id,role FROM users WHERE id=?",(uid,)).fetchone()
            if not target: return error("کاربر یافت نشد / User not found",404)
            if target["role"]=="admin": return error("حساب مدیر از این بخش قابل تغییر نیست / Protected admin account",403)
            if action=="delete":
                c.execute("DELETE FROM progress WHERE uid=?",(uid,))
                c.execute("DELETE FROM users WHERE id=?",(uid,))
            elif action=="password":
                p=d.get("password")
                if not valid_password(p): return error("رمز حداقل ۸ کاراکتر / Password: 8 characters minimum",400)
                c.execute("UPDATE users SET password=?,session_token=? WHERE id=?",(generate_password_hash(p),secrets.token_hex(24),uid))
            elif action in ("enable","disable"):
                c.execute("UPDATE users SET enabled=?,session_token=? WHERE id=?",(int(action=="enable"),secrets.token_hex(24),uid))
            else: return error("Invalid action",400)
    return jsonify(ok=True)

@app.post("/api/admin/profile")
def admin_profile():
    d=payload()
    username=d.get("username",""); name=d.get("name",""); old=d.get("current_password",""); new=d.get("new_password","")
    if not all(isinstance(v,str) for v in (username,name,old,new)): return error("Invalid account details",400)
    username=username.strip(); name=name.strip()
    if not username or len(username)>64 or not name or len(name)>100 or (new and not valid_password(new)): return error("اطلاعات نامعتبر / Invalid account details",400)
    with db() as c:
        c.execute("BEGIN IMMEDIATE")
        admin=current(c)
        if not admin or admin["role"]!="admin": return error("دسترسی مدیر لازم است / Admin required",403)
        row=c.execute("SELECT password FROM users WHERE id=?",(admin["id"],)).fetchone()
        if not check_password_hash(row["password"],old): return error("رمز فعلی اشتباه است / Incorrect current password",401)
        try:
            c.execute("UPDATE users SET username=?,name=?,password=?,session_token=? WHERE id=?",(username,name,generate_password_hash(new) if new else row["password"],secrets.token_hex(24),admin["id"]))
        except sqlite3.IntegrityError: return error("نام کاربری تکراری / Username already exists",409)
        signin(c,admin["id"])
    return jsonify(ok=True)

@app.post("/api/progress")
def progress():
    d=payload()
    try:
        l=d["lang"]; i=int(d["lesson"]); w=float(d["wpm"]); a=float(d["accuracy"])
        if l not in ("fa","en") or not 0<=i<(16 if l=="fa" else 14) or not math.isfinite(w) or not 0<=w<=350 or not 90<=a<=100: raise ValueError()
    except (ValueError,TypeError,KeyError,OverflowError): return error("invalid result",400)
    with db() as c:
        c.execute("BEGIN IMMEDIATE")
        u=current(c)
        if not u: return error("login",401)
        c.execute("INSERT INTO progress VALUES(?,?,?,?,?) ON CONFLICT(uid,lang,lesson) DO UPDATE SET wpm=max(wpm,excluded.wpm),accuracy=max(accuracy,excluded.accuracy)",(u["id"],l,i,w,a))
    return jsonify(ok=True)

def recover_admin(username):
    if not sys.stdin.isatty(): sys.exit("Interactive terminal required; never pass passwords on the command line.")
    username=username.strip()
    if not username or len(username)>64: sys.exit("Invalid username")
    with db() as c:
        existing=c.execute("SELECT id FROM users WHERE username=?",(username,)).fetchone()
    if not existing: sys.exit("Account not found. Use first-run setup for an empty database or choose an existing username.")
    p=getpass.getpass("New administrator password: ")
    if not valid_password(p) or p!=getpass.getpass("Repeat password: "): sys.exit("Passwords differ or length is invalid (8–256).")
    with db() as c:
        c.execute("BEGIN IMMEDIATE")
        changed=c.execute("UPDATE users SET role='admin',enabled=1,password=?,session_token=? WHERE username=?",(generate_password_hash(p),secrets.token_hex(24),username)).rowcount
        if changed!=1: sys.exit("Account no longer exists.")
    print("Administrator password reset. Account and lesson progress preserved.")

def initialize_admin():
    if not sys.stdin.isatty(): sys.exit("Interactive terminal required.")
    with db() as c:
        state=setup_state(c)
    if state=="ready":
        print("Administrator already configured; keeping existing account.")
        return
    if state=="recovery":
        sys.exit("Existing accounts found. Run python app.py admin USERNAME to recover an existing account.")
    username=input("Administrator username [admin]: ").strip() or "admin"
    name=input("Administrator display name [Administrator]: ").strip() or "Administrator"
    p=getpass.getpass("Administrator password (minimum 8 characters): ")
    if not valid_credentials(username,p,name) or p!=getpass.getpass("Repeat password: "): sys.exit("Invalid account details or passwords do not match.")
    with db() as c:
        c.execute("BEGIN IMMEDIATE")
        if setup_state(c)!="new": sys.exit("Setup state changed; no account was modified.")
        add_user(c,username,p,name,"admin")
    print("Administrator created.")

if __name__=="__main__":
    if len(sys.argv)==3 and sys.argv[1]=="admin":
        recover_admin(sys.argv[2])
    elif len(sys.argv)==2 and sys.argv[1]=="init-admin":
        initialize_admin()
    else:
        sys.exit("Usage: python app.py init-admin | admin USERNAME")
