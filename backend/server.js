const express = require('express');
const app = express();

const PORT = process.env.PORT || 3001;
const SERVER_NAME = process.env.SERVER_NAME || 'Backend-1';
const COLOR = process.env.COLOR || '#3498db';

// Statistiques du serveur
let stats = {
    requests: 0,
    startTime: Date.now(),
    lastRequest: null
};

// Middleware pour compter les requêtes
app.use((req, res, next) => {
    stats.requests++;
    stats.lastRequest = new Date().toISOString();
    next();
});

// API JSON
app.get('/', (req, res) => {
    res.json({
        server: SERVER_NAME,
        port: PORT,
        timestamp: new Date().toISOString(),
        color: COLOR
    });
});

// Health Check
app.get('/health', (req, res) => {
    const uptime = Math.floor((Date.now() - stats.startTime) / 1000);
    res.json({
        status: 'healthy',
        server: SERVER_NAME,
        port: PORT,
        uptime: `${uptime}s`,
        requests: stats.requests,
        memory: process.memoryUsage(),
        timestamp: new Date().toISOString()
    });
});

// Statistiques
app.get('/stats', (req, res) => {
    const uptime = Math.floor((Date.now() - stats.startTime) / 1000);
    res.json({
        server: SERVER_NAME,
        port: PORT,
        color: COLOR,
        requests: stats.requests,
        uptime: uptime,
        lastRequest: stats.lastRequest
    });
});

// Page HTML avec design moderne
app.get('/page', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${SERVER_NAME} - Load Balancer Demo</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, ${COLOR} 0%, #2c3e50 100%);
                    color: white;
                    min-height: 100vh;
                    transition: all 0.3s ease;
                }
                
                body.dark-mode {
                    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
                }
                
                /* Header */
                header {
                    background: rgba(0, 0, 0, 0.3);
                    backdrop-filter: blur(10px);
                    padding: 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
                }
                
                .logo {
                    font-size: 1.5em;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                
                .theme-toggle {
                    background: rgba(255, 255, 255, 0.2);
                    border: none;
                    padding: 10px 20px;
                    border-radius: 25px;
                    color: white;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .theme-toggle:hover {
                    background: rgba(255, 255, 255, 0.3);
                    transform: scale(1.05);
                }
                
                /* Container principal */
                .container {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: calc(100vh - 200px);
                    padding: 20px;
                }
                
                .main-box {
                    text-align: center;
                    padding: 60px;
                    background: rgba(0, 0, 0, 0.3);
                    backdrop-filter: blur(10px);
                    border-radius: 25px;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
                    animation: fadeInUp 0.6s ease;
                    max-width: 800px;
                    width: 100%;
                }
                
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                h1 {
                    font-size: 4em;
                    margin-bottom: 20px;
                    animation: pulse 2s infinite;
                }
                
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.8; }
                }
                
                .server-info {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin: 30px 0;
                }
                
                .info-card {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 20px;
                    border-radius: 15px;
                    transition: all 0.3s ease;
                }
                
                .info-card:hover {
                    background: rgba(255, 255, 255, 0.2);
                    transform: translateY(-5px);
                }
                
                .info-label {
                    font-size: 0.9em;
                    opacity: 0.8;
                    margin-bottom: 5px;
                }
                
                .info-value {
                    font-size: 1.5em;
                    font-weight: bold;
                }
                
                .refresh-btn {
                    background: rgba(255, 255, 255, 0.2);
                    border: 2px solid white;
                    color: white;
                    padding: 15px 40px;
                    font-size: 1.2em;
                    border-radius: 50px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-top: 20px;
                }
                
                .refresh-btn:hover {
                    background: white;
                    color: ${COLOR};
                    transform: scale(1.05);
                }
                
                /* Stats en temps réel */
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                    gap: 15px;
                    margin-top: 30px;
                }
                
                .stat-box {
                    background: rgba(255, 255, 255, 0.15);
                    padding: 15px;
                    border-radius: 10px;
                    border-left: 4px solid white;
                }
                
                .stat-number {
                    font-size: 2em;
                    font-weight: bold;
                    display: block;
                }
                
                .stat-label {
                    font-size: 0.9em;
                    opacity: 0.8;
                }
                
                /* Footer */
                footer {
                    background: rgba(0, 0, 0, 0.3);
                    padding: 20px;
                    text-align: center;
                    position: fixed;
                    bottom: 0;
                    width: 100%;
                    backdrop-filter: blur(10px);
                }
                
                .footer-stats {
                    display: flex;
                    justify-content: center;
                    gap: 30px;
                    flex-wrap: wrap;
                }
                
                /* Loader */
                .loader {
                    border: 3px solid rgba(255, 255, 255, 0.3);
                    border-top: 3px solid white;
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
                    animation: spin 1s linear infinite;
                    margin: 20px auto;
                    display: none;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            </style>
        </head>
        <body>
            <!-- Header -->
            <header>
                <div class="logo">
                    <span>🚀</span>
                    <span>Nginx Load Balancer</span>
                </div>
                <button class="theme-toggle" onclick="toggleTheme()">
                    🌙 Dark Mode
                </button>
            </header>
            
            <!-- Contenu principal -->
            <div class="container">
                <div class="main-box">
                    <h1>${SERVER_NAME}</h1>
                    
                    <div class="server-info">
                        <div class="info-card">
                            <div class="info-label">Port</div>
                            <div class="info-value">${PORT}</div>
                        </div>
                        <div class="info-card">
                            <div class="info-label">Couleur</div>
                            <div class="info-value" style="color: ${COLOR}">⬤</div>
                        </div>
                        <div class="info-card">
                            <div class="info-label">Statut</div>
                            <div class="info-value">✅ Actif</div>
                        </div>
                    </div>
                    
                    <div class="stats-grid" id="statsGrid">
                        <div class="stat-box">
                            <span class="stat-number" id="requests">0</span>
                            <span class="stat-label">Requêtes</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-number" id="uptime">0s</span>
                            <span class="stat-label">Uptime</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-number" id="visits">1</span>
                            <span class="stat-label">Visites</span>
                        </div>
                    </div>
                    
                    <button class="refresh-btn" onclick="location.reload()">
                        🔄 Recharger pour changer de serveur
                    </button>
                    
                    <div class="loader" id="loader"></div>
                </div>
            </div>
            
            <!-- Footer -->
            <footer>
                <div class="footer-stats">
                    <span>⚡ Load Balancing: Least Connections</span>
                    <span>🔒 SSL/TLS Activé</span>
                    <span>📊 3 Backends Actifs</span>
                </div>
            </footer>
            
            <script>
                // Theme Toggle
                function toggleTheme() {
                    document.body.classList.toggle('dark-mode');
                    const btn = document.querySelector('.theme-toggle');
                    btn.textContent = document.body.classList.contains('dark-mode') 
                        ? '☀️ Light Mode' 
                        : '🌙 Dark Mode';
                }
                
                // Compteur de visites (localStorage)
                let visits = parseInt(localStorage.getItem('visits') || '0') + 1;
                localStorage.setItem('visits', visits);
                document.getElementById('visits').textContent = visits;
                
                // Récupérer les stats en temps réel
                async function updateStats() {
                    try {
                        const response = await fetch('/stats');
                        const data = await response.json();
                        
                        document.getElementById('requests').textContent = data.requests;
                        document.getElementById('uptime').textContent = data.uptime + 's';
                    } catch (error) {
                        console.error('Erreur stats:', error);
                    }
                }
                
                // Mettre à jour toutes les 2 secondes
                setInterval(updateStats, 2000);
                updateStats();
                
                // Animation au chargement
                window.addEventListener('load', () => {
                    document.querySelector('.main-box').style.opacity = '0';
                    setTimeout(() => {
                        document.querySelector('.main-box').style.opacity = '1';
                    }, 100);
                });
            </script>
        </body>
        </html>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ ${SERVER_NAME} démarré sur le port ${PORT}`);
});
