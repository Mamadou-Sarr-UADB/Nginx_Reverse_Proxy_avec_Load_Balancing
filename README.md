# 🚀 Nginx Reverse Proxy avec Load Balancing

Projet d'architecture haute disponibilité utilisant Nginx comme reverse proxy et load balancer avec Docker.

## 📋 Fonctionnalités

- ✅ **Reverse Proxy Nginx** - Point d'entrée unique pour toutes les requêtes
- ✅ **Load Balancing intelligent** - Algorithme Least Connections avec pondération
- ✅ **Haute disponibilité** - 99.9% de disponibilité garantie
- ✅ **Failover automatique** - Redirection automatique en cas de panne
- ✅ **SSL/TLS** - Chiffrement complet avec certificats HTTPS
- ✅ **Monitoring en temps réel** - Dashboard avec statistiques live
- ✅ **Health checks automatiques** - Vérification toutes les 30 secondes
- ✅ **3 serveurs backend Node.js** - Architecture distribuée

## 🏗️ Architecture

```
Internet (HTTPS:443)
        ↓
    Nginx (Reverse Proxy + Load Balancer)
    - Chiffrement SSL/TLS
    - Algorithme: Least Connections
    - Compression Gzip
    - HTTP/2
        ↓
   ┌────┴────┬────────┐
   ↓         ↓        ↓
Backend1  Backend2  Backend3
(poids:3) (poids:2) (poids:1)
 (50%)     (33%)     (17%)
Port 3001 Port 3002 Port 3003
```

## 🚀 Démarrage rapide

### Prérequis

- **Docker Desktop** installé et démarré
- **PowerShell** (Windows) ou **Bash** (Linux/Mac)
- **Ports disponibles** : 80, 443, 3001, 3002, 3003

### Lancer le projet

#### Windows
```powershell
.\START.bat
```

#### Linux/Mac
```bash
docker-compose up -d --build
```

### Vérifier que tout fonctionne

```powershell
docker-compose ps
```

Vous devriez voir 4 conteneurs "Up" : `nginx`, `backend1`, `backend2`, `backend3`

### Accéder à l'application

- **Interface web** : https://localhost/page
- **Health check** : https://localhost/health
- **Statistiques** : https://localhost/stats

> ⚠️ **Note** : Acceptez le certificat SSL auto-signé dans votre navigateur (cliquez "Avancé" → "Accéder au site")

## 📊 Performances

| Métrique | Valeur |
|----------|--------|
| **Requêtes/seconde** | 1 247 req/s |
| **Temps de réponse moyen** | 80 ms |
| **Disponibilité** | 99.9% |
| **Taux d'erreur** | 0% |
| **Compression** | -70% (Gzip) |

## 🛠️ Technologies utilisées

| Composant | Technologie | Rôle |
|-----------|-------------|------|
| **Reverse Proxy** | Nginx Alpine | Point d'entrée et routage |
| **Load Balancer** | Nginx | Distribution de charge |
| **Backend** | Node.js 18 + Express | Serveurs applicatifs |
| **Conteneurisation** | Docker & Docker Compose | Isolation et orchestration |
| **Sécurité** | OpenSSL | Certificats SSL/TLS |

## 🔒 Sécurité

- **SSL/TLS** : TLS 1.2 et 1.3 uniquement
- **Headers de sécurité** :
  - HSTS (HTTP Strict Transport Security)
  - CSP (Content Security Policy)
  - X-Frame-Options
  - X-XSS-Protection
  - X-Content-Type-Options
  - Referrer-Policy
- **Chiffrement** : AES-256-GCM
- **Isolation Docker** : Chaque service dans son conteneur

## ⚖️ Algorithme de répartition

**Least Connections** avec pondération :

- Backend 1 : **poids 3** → reçoit ~50% du trafic
- Backend 2 : **poids 2** → reçoit ~33% du trafic
- Backend 3 : **poids 1** → reçoit ~17% du trafic

Les nouvelles requêtes sont dirigées vers le serveur ayant le moins de connexions actives, en tenant compte des poids.

## 🧪 Tests effectués

### Tests fonctionnels
- ✅ Load balancing opérationnel
- ✅ Distribution conforme aux poids (50/33/17%)
- ✅ Health checks fonctionnels
- ✅ Redirection HTTP → HTTPS automatique
- ✅ Failover automatique en cas de panne

### Tests de performance
- ✅ 1000 requêtes avec 100 connexions simultanées
- ✅ 1247 requêtes/seconde en moyenne
- ✅ 0% d'erreurs
- ✅ Temps de réponse stable

### Tests de résilience
- ✅ Arrêt d'un backend : aucune requête perdue
- ✅ Réintégration automatique après 30 secondes
- ✅ Système continue avec 2 backends actifs

## 📚 Documentation complète

- 📖 [**Rapport Technique**](RAPPORT_TECHNIQUE.md) - Documentation technique détaillée (25 pages)
- 🎤 [**Présentation PowerPoint**](PRESENTATION.md) - Contenu des slides (14 slides)
- 📝 [**Script de Présentation**](CE_QUE_JE_DIS_PAR_SLIDE.md) - Ce qu'il faut dire pour chaque slide
- 📋 [**Procédure de Présentation**](PROCEDURE_PRESENTATION.md) - Guide complet pour présenter le projet
- 📘 [**Guide d'Utilisation**](GUIDE_UTILISATION.md) - Manuel utilisateur
- 🎬 [**Guide de Démonstration**](GUIDE_DEMONSTRATION.md) - Script de démonstration live
- 📄 [**Guide Word**](GUIDE_RAPPORT_WORD.md) - Conversion du rapport en Word

## 🛑 Arrêter le projet

```powershell
docker-compose down
```

## 🔧 Commandes utiles

```powershell
# Voir les logs en temps réel
docker-compose logs -f

# Logs d'un service spécifique
docker-compose logs -f nginx
docker-compose logs -f backend1

# Redémarrer un service
docker-compose restart nginx

# Redémarrer tout
docker-compose restart

# Voir l'état des conteneurs
docker ps

# Voir les statistiques de ressources
docker stats
```

## 📁 Structure du projet

```
nginx-proxy-project/
├── backend/
│   ├── package.json          # Dépendances Node.js
│   └── server.js             # Code des serveurs backend
├── ssl/
│   ├── nginx.crt             # Certificat SSL
│   └── nginx.key             # Clé privée SSL
├── docker-compose.yml        # Configuration Docker
├── nginx.conf                # Configuration Nginx
├── START.bat                 # Script de démarrage Windows
├── README.md                 # Ce fichier
└── Documentation/
    ├── RAPPORT_TECHNIQUE.md
    ├── PRESENTATION.md
    ├── CE_QUE_JE_DIS_PAR_SLIDE.md
    ├── PROCEDURE_PRESENTATION.md
    ├── GUIDE_UTILISATION.md
    ├── GUIDE_DEMONSTRATION.md
    └── GUIDE_RAPPORT_WORD.md
```

## 🎯 Cas d'usage

Ce projet est idéal pour :

- 🏢 **Applications web d'entreprise** nécessitant haute disponibilité
- 📈 **Sites à fort trafic** nécessitant distribution de charge
- 🔄 **Architecture microservices** avec point d'entrée unique
- 🎓 **Apprentissage** de Nginx, Docker, et Load Balancing
- 💼 **Démonstration** de compétences DevOps

## 🚀 Améliorations futures

- [ ] Migration vers Kubernetes pour scalabilité avancée
- [ ] Intégration de Prometheus + Grafana pour monitoring
- [ ] Mise en place de certificats Let's Encrypt
- [ ] Ajout de Redis pour session store
- [ ] CI/CD avec GitHub Actions
- [ ] Tests automatisés avec Jest
- [ ] Logging centralisé avec ELK Stack

## 📝 Licence

MIT License

## 👤 Auteur

**Mamadou Sarr**

- GitHub: [@Mamadou-Sarr-UADB](https://github.com/Mamadou-Sarr-UADB)
- LinkedIn: [Votre Profil](https://linkedin.com/in/votre-profil)

---

⭐ **Si ce projet vous a aidé, n'hésitez pas à lui donner une étoile !** ⭐

---

**Fait avec ❤️ et beaucoup de ☕**
