# NEW PARFUMS - Deployment Guide

## 🚀 Step 1: Prepare Backend

### 1.1 Install Node.js
Download from: https://nodejs.org (v16+)

### 1.2 Setup Project
```bash
cd newparfums-backend
npm install
```

### 1.3 Configure Environment
```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/newparfums
JWT_SECRET=your-super-secret-key
MYFATOORAH_API_KEY=your-api-key
MYFATOORAH_TEST_MODE=false
FRONTEND_URL=https://yourdomain.com
```

## 🗄️ Step 2: Setup MongoDB

### Option A: MongoDB Atlas (Cloud - Free)
1. Create account: https://mongodb.com/atlas
2. Create cluster (Free tier)
3. Get connection string
4. Add to `.env`

### Option B: Local MongoDB
```bash
# Install MongoDB Community Server
# Start service
mongod
```

## 🌐 Step 3: Deploy Backend

### Option A: Render (Recommended - Free)
1. Push code to GitHub
2. Create account: https://render.com
3. New Web Service → Connect GitHub
4. Settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Set all variables
5. Deploy

### Option B: Railway
1. Create account: https://railway.app
2. New Project → Deploy from GitHub
3. Add MongoDB plugin
4. Set environment variables
5. Deploy

### Option C: VPS (DigitalOcean, AWS, etc.)
```bash
# SSH into server
git clone https://github.com/yourusername/newparfums-backend.git
cd newparfums-backend
npm install
npm install -g pm2
pm2 start server.js --name "newparfums"
pm2 save
pm2 startup
```

## 🎨 Step 4: Deploy Frontend

### Option A: Netlify
1. Create account: https://netlify.com
2. Drag & drop frontend folder
3. Set environment variables
4. Deploy

### Option B: Vercel
```bash
npm install -g vercel
vercel --prod
```

## 🔗 Step 5: Connect Domain

### Buy Domain
- Namecheap: https://namecheap.com
- GoDaddy: https://godaddy.com

### Configure DNS
1. Add A record → Server IP
2. Add CNAME → www → yourdomain.com

### SSL Certificate
- Render: Auto SSL
- Netlify: Auto SSL
- Manual: Use Certbot

## 💳 Step 6: Configure MyFatoorah

1. Create account: https://myfatoorah.com
2. Get API keys (Test + Live)
3. Add to `.env`
4. Set callback URLs in dashboard
5. Test with sandbox mode first

## ✅ Step 7: Test Everything

```bash
# Test API
curl https://yourdomain.com/api/health

# Test Auth
curl -X POST https://yourdomain.com/api/auth/register   -H "Content-Type: application/json"   -d '{"firstName":"Test","lastName":"User","email":"test@test.com","password":"123456"}'
```

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| MongoDB connection failed | Check URI in .env |
| CORS errors | Update FRONTEND_URL |
| Payment failed | Check MyFatoorah keys |
| 500 errors | Check server logs |

## 📞 Support

For help: admin@newparfums.com
