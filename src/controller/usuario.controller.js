
import usuarioModel from "../models/usuario.model.js"

export const getUsuario = async(req,res)=>{
    const data = await usuarioModel.getUsuarioModel();
    return res.status(200).json({"msn":"Hello getuser"})
}

export const postUsuario = (req,res)=>{
    
}

export const putUsuario = (req,res)=>{
    
}


export const deleteUsuario = (req,res)=>{
    
}


//para hacer mas usable: 
export default{
    getUsuario,
    postUsuario,
    putUsuario,
    deleteUsuario
}