"""Print a hash for js/config.js (ADMIN).
  python3 tools/admin_passcode.py "new passcode"           -> ADMIN.hash
  python3 tools/admin_passcode.py --email "you@example.com" -> ADMIN.emailHash
"""
import hashlib, sys
a = sys.argv[1:]
if len(a) == 2 and a[0] == '--email': print(hashlib.sha256(('supernova-admin-email:' + a[1].strip().lower()).encode()).hexdigest())
elif len(a) == 1: print(hashlib.sha256(('supernova-admin:' + a[0]).encode()).hexdigest())
else: sys.exit(__doc__)
