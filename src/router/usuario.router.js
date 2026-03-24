// necesito el enrutador de express
import {Router} from 'express'
import usuarioController from '../controller/usuario.controller.js'
const router = Router()

// yo puedo poner "/" en todos los metodos porque cada uno es diferente 
router.get("/", usuarioController.getUsuario)
router.post("/", usuarioController.postUsuario)
router.delete("/", usuarioController.deleteUsuario)
router.put("/", usuarioController.putUsuario)

//necesitamos el controlador y el modelo (los creamos)

export default router; 