# Setting up the VPS

One-time setup for [`deploy.yml`](../.github/workflows/deploy.yml), which copies the built site to
the server after every merge to `main`. Written for Ubuntu or Debian with nginx installed directly.
Run the commands on the VPS, as a user with `sudo`.

## 1. Create the site folder and a deploy user

The user has no password, and its key can only write to this one folder.

```sh
sudo apt-get install -y rsync
sudo adduser --disabled-password --gecos "" deploy
sudo install -d -o deploy -g deploy -m 755 /var/www/fullstackchef

ssh-keygen -q -t ed25519 -N "" -C github-deploy -f ~/github-deploy
sudo install -d -o deploy -g deploy -m 700 /home/deploy/.ssh
echo "restrict,command=\"$(command -v rrsync) -wo /var/www/fullstackchef\" $(cat ~/github-deploy.pub)" |
  sudo tee /home/deploy/.ssh/authorized_keys > /dev/null
sudo chown deploy:deploy /home/deploy/.ssh/authorized_keys
sudo chmod 600 /home/deploy/.ssh/authorized_keys
```

`command -v rrsync` must print a path. It comes with the `rsync` package.

## 2. Add the secrets to GitHub

In the repository, open **Settings > Environments**, create `production`, limit its deployment
branches to `main`, and add these as environment secrets:

| Secret               | Value                                                               |
| -------------------- | ------------------------------------------------------------------- |
| `DEPLOY_HOST`        | The VPS's own IP address. Not the domain, which leads to Cloudflare |
| `DEPLOY_USER`        | `deploy`                                                            |
| `DEPLOY_SSH_KEY`     | All of `cat ~/github-deploy`, including the BEGIN and END lines     |
| `DEPLOY_KNOWN_HOSTS` | The line printed by the command below                               |
| `DEPLOY_PORT`        | Only if SSH is not on port 22                                       |

Put the same IP address in this command. If SSH is not on port 22, write it as `[IP]:PORT`.

```sh
VPS_IP=203.0.113.10
echo "$VPS_IP $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)"
```

Then delete the server's copy of the private key:

```sh
rm ~/github-deploy ~/github-deploy.pub
```

The firewall has to accept SSH from anywhere, because GitHub's addresses change. If `sshd_config`
has an `AllowUsers` line, add `deploy` to it.

## 3. Point nginx at the folder

```sh
curl -fsSL https://raw.githubusercontent.com/CookingMeister/vue-portfolio-app/main/deploy/nginx.conf |
  sed -e 's#root /usr/share/nginx/html;#root /var/www/fullstackchef;#' \
    -e 's#server_name _;#server_name fullstackchef.dev www.fullstackchef.dev;#' |
  sudo tee /etc/nginx/sites-available/fullstackchef > /dev/null
sudo ln -sf /etc/nginx/sites-available/fullstackchef /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

The site shows an error until the first deploy fills the folder. Start one by merging to `main`, or
from **Actions > Test and deploy > Run workflow**.

## 4. HTTPS between Cloudflare and the VPS

The config above answers on port 80, which is what Cloudflare's **Flexible** mode uses. **Full
(strict)** is better, because it encrypts that last hop too. First check that nothing else is using
port 443:

```sh
sudo ss -tlnp | grep ':443 ' || echo "port 443 is free"
```

If another program has it, such as Traefik or a tunnel, add the site there instead of following the
rest of this step. Otherwise:

1. In Cloudflare, open **SSL/TLS > Origin Server** and create a certificate.
2. Save it as `/etc/ssl/fullstackchef.pem`, and its key as `/etc/ssl/private/fullstackchef.key`
   with mode 600.
3. In `/etc/nginx/sites-available/fullstackchef`, add this below `listen [::]:80;`:

   ```nginx
   listen 443 ssl;
   listen [::]:443 ssl;
   ssl_certificate /etc/ssl/fullstackchef.pem;
   ssl_certificate_key /etc/ssl/private/fullstackchef.key;
   ```

4. Run `sudo nginx -t && sudo systemctl reload nginx`, then switch Cloudflare to Full (strict). The
   mode covers the whole domain, so check any other subdomains that Cloudflare proxies.
