
import {db} from "../prisma/db.ts"

export async function variationcreate(req,res) {
    try{
        const {size,color,stock}=req.body

    const variation = await db.orm.public.product

    .where({id: Number(req.params.id)})
    .update({
        variation: (v)=> v.create([{size, color, stock}]),
    })
    
    return res.status(200).json({ message:"variação criada com sucesso!",variation:{ size, color, stock}})
}catch(error){
    return res.status(500).json({message: "erro ao adiciona a variação",
        error: error.message
    })
}
}

export async function getvariations(req,res) {
    try{
        const variation = await db.orm.public.variation
        .where({productId: Number(req.params.productId)}).all()
        return res.status(200).json(variation)
    }catch(error){
        return res.status(500)
        .json({message: "erro ao lista variações",error: error.message})
    }

}

export async function variationbyId(req,res) {
    try{
        const variationid = await db.orm.public.variation
        .where({id: Number(req.params.id)}).firstOrThrow()

        return res.status(200).json(variationid)

    }catch(error){
        return res.status(500).json({message:"erro ao procura variação", error: error.message})

    }
}

export async function updatevariation(req,res) {
    try{
     
        const {size,color,stock} = req.body

        const updatevariation = await db.orm.public.variation
        .where({id: Number( req.params.id)})
        .update({
            size,color,stock
    })
        return res.status(200)
        .json({updatevariation})
    }catch(error){
        return res.status(500).json({message:"erro ao atualiza produto", error: error.message})
    }
}

export async function deletevariation(req,res ) {
    try{
      
        const variationdelete= await db.orm.public.variation
        .where({id: Number(req.params.id)}).delete()
        return res.status(200).json({message:"variação excluida com sucesso", variationdelete})
    }catch(error){
        return res.status(500).json({message:"falha ao deleta produto", error: error.message})
    }
}
