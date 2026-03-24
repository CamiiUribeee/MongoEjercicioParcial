import {connectionTornament} from "../services/mongo.service.js"

export const getUsuarioModel = async()=>{
    const connection = await connectionTornament();
    const result = await connection.collection("usuario").find({}).toArray();
    return result
}

export const postUsarioModelUnico = ()=>{

}

export const postUsuarioModelMultiple = ()=>{

}


export default{
    getUsuarioModel,
    postUsarioModelUnico,
    postUsuarioModelMultiple
}