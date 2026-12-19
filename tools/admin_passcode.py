"""Print the hash to put in js/config.js (ADMIN.hash) for a new admin passcode.
Usage: python3 tools/admin_passcode.py "your new passcode"
"""
import hashlib, sys
if len(sys.argv) != 2: sys.exit(__doc__)
print(hashlib.sha256(('supernova-admin:' + sys.argv[1]).encode()).hexdigest())
