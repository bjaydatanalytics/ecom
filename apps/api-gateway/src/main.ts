
import express from 'express';
import cors from "cors";
import proxy from "express-http-proxy"
import morgan from "morgan";
import rateLimit from 'express-rate-limit';
import initializeSiteConfig from './libs/initializeSiteConfig';


const app = express();
app.use(cors({
  origin: ["http://localhost:3000"],
  allowedHeaders: ["Authorization", "content-Type"],
  credentials:true,
})
);

app.use(morgan("dev"));
app.use(express.json({limit:"100mb"}));
app.use(express.urlencoded({limit:"100mb",extended:true}));
app.set("trust proxy",1);

// Apply rate limiting
const limiter =rateLimit({
  windowMs:15*60*1000,
  max: (req:any) =>(req.user ? 1000 : 100),
  message: {error: "Too many requests, please try again later!"},
  standardHeaders: true,
  legacyHeaders: true,
  keyGenerator: (req:any) => 
    req.ip,
});

app.use(limiter);

app.get('/api', (req, res) => {
  res.send({ message: 'Welcome to api-gateway!' });
});
const forwardProxy = (target: string) =>
  proxy(target, {
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
      // Ensure cookies and auth headers are forwarded to downstream services
      proxyReqOpts.headers = {
        ...proxyReqOpts.headers,
        ...srcReq.headers,
      };
      return proxyReqOpts;
    },
    userResHeaderDecorator: (headers, userReq, userRes, proxyReq, proxyRes) => {
      // Preserve Set-Cookie headers from downstream services
      const setCookie = proxyRes.headers["set-cookie"];
      if (setCookie) {
        headers["set-cookie"] = setCookie;
      }
      return headers;
    },
  });

app.use("/product", forwardProxy("http://localhost:6002"));
app.use("/", forwardProxy("http://localhost:6001"));


const port = process.env.PORT || 8080;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
  try {
     initializeSiteConfig();
     console.log("Site config initialized successfully!")
  } catch (error) {
    console.error("Failed to initialize site config:", error);

  }
});
server.on('error', console.error); 
