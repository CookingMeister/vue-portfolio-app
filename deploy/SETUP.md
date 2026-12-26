# Setting up the VPS

One-time setup for [`deploy.yml`](../.github/workflows/deploy.yml), which copies the built site to
the server after every merge to `main`.

It expects Ubuntu with nginx installed directly and a Let's Encrypt certificate from certbot. `vps`
below is the server's name in your SSH config. Run every command on your own computer, in Git Bash,
from this repository's folder.

## 1. Run the setup script

```sh
scp deploy/setup-vps.sh deploy/nginx.conf vps:
ssh -t vps sudo bash setup-vps.sh
```

[`setup-vps.sh`](setup-vps.sh):

- creates a `deploy` user whose SSH key can only write to `/var/www/fullstackchef`
- adds an nginx site from [`nginx.conf`](nginx.conf), using the existing certificate
- switches off the stock `default` site, which stays in `sites-available`
- puts everything in nginx back if the new config is not valid

It ends by printing the values for the next step.

Then check that the certificate can still renew itself:

```sh
ssh -t vps sudo certbot renew --dry-run
```

## 2. Add the secrets to GitHub

In the repository, open **Settings > Environments** and create `production`. Limit its deployment
branches to `main`, then add these environment secrets:

| Secret               | Value                                                                          |
| -------------------- | ------------------------------------------------------------------------------ |
| `DEPLOY_HOST`        | Printed by the script. The server's IP, because the domain leads to Cloudflare |
| `DEPLOY_USER`        | `deploy`                                                                       |
| `DEPLOY_KNOWN_HOSTS` | Printed by the script. The whole line after the name                           |
| `DEPLOY_SSH_KEY`     | The private key. The first command below puts it on the clipboard              |
| `DEPLOY_PORT`        | Only if SSH is not on port 22                                                  |

```sh
ssh vps cat github-deploy | clip
```

Once it is saved in GitHub, delete the server's copies:

```sh
ssh vps rm github-deploy setup-vps.sh nginx.conf
```

## 3. Deploy

Merge to `main`, or use **Actions > Test and deploy > Run workflow**.

If the deploy cannot connect, a firewall is probably limiting SSH to certain addresses. GitHub's
addresses change, so port 22 has to be open to all, both in `ufw` and in any Hetzner Cloud firewall.

## Going back

```sh
ssh -t vps 'sudo rm /etc/nginx/sites-enabled/fullstackchef &&
  sudo ln -s /etc/nginx/sites-available/default /etc/nginx/sites-enabled/default &&
  sudo nginx -t && sudo systemctl reload nginx'
```

To make a new key, delete `/home/deploy/.ssh/authorized_keys` on the server and start again from
step 1.
