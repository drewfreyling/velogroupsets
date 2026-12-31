#!/usr/bin/env python3
"""Send configured credentials to Wrangler over stdin, without public artifacts."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys

NAMES = ('GOOGLE_CLIENT_SECRET', 'TURNSTILE_SECRET', 'MODERATOR_GOOGLE_SUBS', 'PHOTO_CACHE_PURGE_TOKEN')

def activation_errors(config, values):
    settings = config.get('vars', {})
    production = settings.get('ENVIRONMENT') == 'production'
    uploads = settings.get('UPLOADS_ENABLED') == 'true'
    if not production and not uploads:
        return []
    missing = [name for name in NAMES if not values.get(name, '').strip()]
    if production and settings.get('UPLOADS_ENABLED') != 'false':
        missing.append('production upload lock')
    subjects = values.get('MODERATOR_GOOGLE_SUBS', '')
    if subjects.strip() and any(not re.fullmatch(r'[A-Za-z0-9_-]{1,255}', item.strip()) for item in subjects.split(',')):
        missing.append('MODERATOR_GOOGLE_SUBS')
    for name in ('PUBLIC_SITE_OPERATOR', 'GOOGLE_CLIENT_ID', 'TURNSTILE_SITE_KEY', 'PHOTOS_BASE_URL'):
        if not settings.get(name, '').strip():
            missing.append(name)
    if not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+', settings.get('PUBLIC_CONTACT_EMAIL', '')):
        missing.append('PUBLIC_CONTACT_EMAIL')
    if settings.get('CONTACT_READY') != 'true':
        missing.append('CONTACT_READY')
    if uploads and settings.get('CSAM_SCANNING_CONFIRMED') != 'true':
        missing.append('CSAM_SCANNING_CONFIRMED')
    if 'EVIDENCE' not in {b['binding'] for b in config.get('r2_buckets', [])}:
        missing.append('EVIDENCE binding')
    return missing


def main():
    values = {name: os.environ[name] for name in NAMES if os.environ.get(name)}
    config = json.loads(Path('wrangler.generated.json').read_text())
    if config.get('vars', {}).get('COMMUNITY_ENABLED') == 'false':
        print('Community features are disabled; no community credentials are configured.')
        return 0
    missing = activation_errors(config, values)
    if missing:
        print('Community deployment setup is incomplete: ' + ', '.join(missing), file=sys.stderr)
        return 1
    if sys.argv[1:] == ['--check']:
        return 0
    # Wrangler bulk updates retain omitted secrets. Explicitly clear stale grants.
    values.setdefault('MODERATOR_GOOGLE_SUBS', '[]')
    result = subprocess.run(['npx', '--no-install', 'wrangler', 'secret', 'bulk', '--config', 'wrangler.generated.json'],
                            input=json.dumps(values), text=True, capture_output=True)
    if result.returncode:
        print('Worker credential configuration failed. Check the Cloudflare token and existing Worker.', file=sys.stderr)
        return 1
    print('Updated configured Worker credentials without printing their values.')
    return 0

if __name__ == '__main__':
    sys.exit(main())
