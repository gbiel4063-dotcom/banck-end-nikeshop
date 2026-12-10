/*import { db } from "./src/prisma/db.js";

async function main() {
  const created = await db.orm.public.User.create({
   name: "gabriel",
   email: "odevmaistop@gmail.com",
   password: 'nikeshop'
  });
  console.log("Created:", created);

  const orderuser = await db.orm.public.Order.create({
   
    total: "900.00",
    userId: created.id
  });
console.log(orderuser)
  const createproduct = await db.orm.public.product.create({
       name: "nikezera",
       description: "baita nike",
       price: "299.99",
       discount: "20"
  });
  console.log("create:", createproduct);
 const variação = await db.orm.public.variation.create({  
   productId: createproduct.id,
   size  :  34,
   color:   "vermelho,roxo",
  stock:    7
 })
 console.log(variação)
  
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});*/