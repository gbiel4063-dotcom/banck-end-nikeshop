import {db} from "../prisma/db.ts"

export async function crateproduct(req,res) {
    try{
        const {name,description,price,discount}=req.body

        const createproduct = await db.orm.public.product.create({
          
                name,
                description,
                price,
                discount
            
        })
         
        return res.status(201).json(createproduct)

       } catch(error){
         return res.status(501).json({message:"error ao criar produto" , error: error.message})
    }
   
}

export async function getproduct (req,res){
 try{
    const product= await db.orm.public.product.all()

    return res.status(200).json(product)
   }catch(error){
    return res.status(501).json({message:"erro ao lista produtos"})
}
}

export async function getproductbyid(req,res) {
    try{
       const productid = Number( req.params.id)

       const result= await db.orm.public.product.firstOrThrow({id: productid });

if (!result){
    return res.status (400).json({message:"protudo não encontrado "})
}

        return res.status(200).json(result)
}catch(error){
    return res.status(500).json({message:"erro ao busca produto"}).all()
}
}

export async function updateproduct (req,res){
   try{
   
       
        const {name, description, price,discount}= req.body
      
        const uptade = await db.orm.public.product.where({id: Number(req.params.id) }).update({
                name,
                description,
                price,
                discount
   })  
   

 if (!uptade){
    return res.status (400).json({message:"protudo não encontrado "})
 }
          

        return res.status(200).json({uptade})
    }catch(error){
        return res.status(502).json({message: "falha ao atualiza produto", error: error.message})
    }
}

export async function deleteproduct(req,res) {
    try{

 const product = await db.orm.public.product.where({id: Number(req.params.id)}).delete()
      
              
        return res.status(200).json(product)
    }catch(error){
    return res.status(504).json({message: "falha ao deleta produto", error: error.message})
}
}



