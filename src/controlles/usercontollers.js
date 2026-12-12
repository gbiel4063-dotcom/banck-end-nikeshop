import { error } from "node:console"
import {db} from "../prisma/db.ts"
import { json } from "node:stream/consumers"


export async function createusers(req,res) {
    try{
        const {name,email,password,}= req.body
    const users = await db.orm.public.User.create({
        name,
        email,
        password
    })
   return res.status(200).json(users)
}catch(error){
    return res.status(500).json({message:"falha ao criar o usuario",error: error.message})
}
}


export async function getusers(req,res) {
    try{

        const users = await db.orm.public.User.all()

        return res.status(200).json(users)
    }catch(error){
        return res.status(501).json({message: "falha ao lista usuarios",error: error.message})
    }
}

export async function getuserbyid(req,res){
    try{
        const id = Number(req.params.id)
        const userid = await db.orm.public.User.firstOrThrow({id: id})

        if (!userid){
            return req.status(404).json({message: "usuario nao encotrado" , error: error.message})
        }
        return res.status(200).json(userid)
    }catch(error){
        return res.status(500).json({message:"usuario nao existi",error: error.message})
    }
}

export async function userupdate(req,res) {
    try{

        const {name,password}= req.body
        const update = await db.orm.public.User.where({id: Number(req.params.id)}).update({
            name,
            password
        })
        return res.status(200).json(update)
    }catch(error){
        return res.status(500).json({message:"falha ao atualiza usuario",error: error.message})
    }
}

export async function deleteuser(req,res) {
    try{
        const userdelete = await db.orm.public.User.where({id: Number(req.params.id)}).delete()
        return res.status(200).json({userdelete ,message: "excluido com ssucesso"})
    }catch(error){
          return res.status(500).json({message: "falha ao excluir usuario", error: error.message})
    }
}
