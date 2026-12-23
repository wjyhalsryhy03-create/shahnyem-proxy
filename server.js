const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.get('/', (req,res)=>{
  res.send(`
  <html dir="rtl" style="font-family:Tahoma;text-align:center;padding:40px;background:#050014;color:#fff">
  <h1>🎫 نفق شبكة المحترف</h1>
  <p>اكتب الموقع اللي تشتيه</p>
  <form action="/go">
  <input name="url" placeholder="مثال: google.com" style="padding:12px;width:80%;border-radius:10px">
  <br><br>
  <button style="padding:12px 30px;background:#00f0ff;border:none;border-radius:10px;font-weight:900">دخول</button>
  </form>
  </html>`);
});

app.get('/go', (req,res)=>{
  let url = req.query.url;
  if(!url) return res.redirect('/');
  if(!url.startsWith('http')) url = 'https://' + url;
  res.redirect('/proxy/' + url);
});

app.use('/proxy', createProxyMiddleware({
  changeOrigin: true,
  target: 'https://google.com',
  router: (req)=>{
    let u = req.url.replace('/proxy/','');
    return u;
  },
  pathRewrite: (path)=> path.replace('/proxy/','/')
}));

const PORT = process.env.PORT || 8080;
app.listen(PORT, ()=> console.log('Running on '+PORT));
