#!/usr/bin/env bash
# One-time VPS setup for .github/workflows/deploy.yml. See SETUP.md.
#
# Expects Ubuntu with nginx, a Let's Encrypt certificate from certbot, and nginx.conf
# from this folder beside the script. Safe to run again. Run with sudo.
set -euo pipefail

domain=fullstackchef.dev
root=/var/www/fullstackchef
site=/etc/nginx/sites-available/fullstackchef
enabled=/etc/nginx/sites-enabled
cert=/etc/letsencrypt/live/$domain
source_conf=$(dirname "$(readlink -f "$0")")/nginx.conf

fail() { echo "Stopped: $1" >&2; exit 1; }

[ "$(id -u)" = 0 ] || fail "run this with sudo."
[ -f "$source_conf" ] || fail "nginx.conf must be in the same folder as this script."
[ -f "$cert/fullchain.pem" ] || fail "no certificate in $cert."
rrsync=$(command -v rrsync) || fail "rrsync is missing. Install the rsync package."

admin=${SUDO_USER:-root}
key=$(getent passwd "$admin" | cut -d: -f6)/github-deploy

# ---- A user that can only write to the site's folder.
id deploy > /dev/null 2>&1 || adduser --quiet --disabled-password --gecos "" deploy
# "*" still means no password can work. The default, "!", also marks the account as locked,
# and sshd then refuses its key when sshd_config has "UsePAM no".
usermod -p "*" deploy
install -d -o deploy -g deploy -m 755 "$root"
chown -R deploy:deploy "$root"
install -d -o deploy -g deploy -m 700 /home/deploy/.ssh

if [ ! -s /home/deploy/.ssh/authorized_keys ]; then
  rm -f "$key" "$key.pub"
  ssh-keygen -q -t ed25519 -N "" -C github-deploy -f "$key"
  echo "restrict,command=\"$rrsync -wo $root\" $(cat "$key.pub")" > /home/deploy/.ssh/authorized_keys
  rm "$key.pub"
  chown "$admin:" "$key"
fi
chown deploy:deploy /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys

# ---- The nginx site: this repository's config, served over the existing certificate.
new=$(mktemp)
trap 'rm -f "$new"' EXIT
{
  sed -e "s#root /usr/share/nginx/html;#root $root;#" \
    -e "s#server_name _;#server_name $domain;#" \
    -e "/listen \[::\]:80;/d" \
    -e "s#listen 80;#listen 443 ssl;\n    listen [::]:443 ssl;\n    ssl_certificate $cert/fullchain.pem;\n    ssl_certificate_key $cert/privkey.pem;\n    include /etc/letsencrypt/options-ssl-nginx.conf;\n    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;#" \
    <(tr -d "\r" < "$source_conf")
  cat << CONF

# One address for the site: https, without www.
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name www.$domain;
    ssl_certificate $cert/fullchain.pem;
    ssl_certificate_key $cert/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
    return 301 https://$domain\$request_uri;
}

# In a location, so certbot can still answer its renewal check over http.
server {
    listen 80;
    listen [::]:80;
    server_name $domain www.$domain;

    location / {
        return 301 https://$domain\$request_uri;
    }
}
CONF
} > "$new"

for expected in "root $root;" "server_name $domain;" "ssl_certificate $cert"; do
  grep -qF "$expected" "$new" || fail "could not adapt nginx.conf (missing: $expected)."
done

# The stock "default" site answers for the same names, so it has to be switched off. It
# stays in sites-available. If nginx rejects the result, everything goes back as it was.
backup=$(mktemp -d)
cp -a "$enabled" "$backup/enabled"
[ ! -f "$site" ] || cp -a "$site" "$backup/site"
install -m 644 "$new" "$site"
rm -f "$enabled/default"
ln -sfn "$site" "$enabled/fullstackchef"

if ! nginx -t; then
  rm -f "$enabled/fullstackchef" "$site"
  cp -a "$backup/enabled/." "$enabled/"
  [ ! -f "$backup/site" ] || cp -a "$backup/site" "$site"
  rm -r "$backup"
  fail "nginx rejected the new site. The old one is back and still running."
fi
rm -r "$backup"
systemctl reload nginx

# ---- What GitHub needs.
ip=$(ip -4 route get 1.1.1.1 | sed -n 's/.* src \([0-9.]*\).*/\1/p')
echo
echo "Done. The site shows an error until the first deploy."
echo
echo "DEPLOY_HOST         $ip"
echo "DEPLOY_USER         deploy"
echo "DEPLOY_KNOWN_HOSTS  $ip $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)"
if [ -f "$key" ]; then
  echo "DEPLOY_SSH_KEY      in $key. Copy it as SETUP.md shows, then delete it."
fi
echo
echo "Firewall rules for SSH, which GitHub needs open to any address:"
ufw status 2> /dev/null | grep -E '^(22|OpenSSH)' || echo "  none found"
