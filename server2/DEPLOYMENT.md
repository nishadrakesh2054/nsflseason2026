# 1. Install dependencies
npm install

# 2. Build for production
npm run build

# 3. Start with PM2
pm2 start npm --name "nsfl-server2" -- start