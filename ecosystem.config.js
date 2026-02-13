module.exports = {
    apps: [
        {
            name: "skylab-backend",
            cwd: "./backend",
            script: "index.js",
            env: {
                NODE_ENV: "production",
                PORT: 3001,
                // Add DATABASE_URL here or in .env
            }
        },
        {
            name: "skylab-frontend",
            cwd: "./frontend",
            script: "npm",
            args: "start", // Runs 'next start'
            env: {
                NODE_ENV: "production",
                PORT: 3000
            }
        }
    ]
};
