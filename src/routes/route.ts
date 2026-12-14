import type { IncomingMessage, ServerResponse } from "http";
import productController from "../controllers/product.controller";

const routeHandler = (req: IncomingMessage, res: ServerResponse ) => {

    const url =req.url   // "/" , "/products" , "/courses"
    const method =req.method //METHOD : "GET" , "POST" , "PUT"

    if(url === "/" && method === "GET"){
        //  console.log("This is root route");
        res.writeHead(200, {"Content-Type": "application/json" });
        res.end(JSON.stringify({message: "This is root route !!"}));

    }else if (url?.startsWith("/products")){
       //Product -> GET, PUT , POST
        productController(req,res);

    }
     else{
        //  console.log("This is  route is not define");
        res.writeHead(404, {"Content-Type": "application/json" });
        res.end(JSON.stringify({message:" This root is not define" }));
    }
};


export default routeHandler;