import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('usuarios')
export class UsuariosController {
    /*
        http://localhost:3000/usuarios
        http://127.0.0.1:3000/usuarios
        http://192.168.1.67:3000/usuarios
    */
    //GET-listado de todos los usuarios
    @Get()
    findAll(){
        return[
            {id:1, nombre:"Pedro", materia:"Programación", docente:"Efrain"},
            {id:2, nombre:"Zaid", materia:"Cálculo", docente:"Panayotis"},
            {id:3, nombre:"Diego", materia:"Analisis y diseo de algoritmos", docente:"Julia"},

        ];
    }
    //GET - un usuario - id
    /*
        http://localhost:3000/usuarios/Pedro
        http://127.0.0.1:3000/usuarios/Zaid
        http://192.168.1.67:3000/usuarios/Diego
    */
    @Get(':nombre')
    findById(@Param('nombre') nombre:string){
            return{ nombre }
    }
    /*
        http://localhost:3000/usuarios
        http://127.0.0.1:3000/usuarios
        http://192.168.1.67:3000/usuarios
    */
    @Post()
    create(@Body() usuario:{}){
        return usuario;
    }
    /*
        http://localhost:3000/usuarios/2
        http://127.0.0.1:3000/usuarios/1
        http://192.168.1.67:3000/usuarios/3
    */
    @Put(':id')
    update(@Param('id') id:string, @Body() Updateusuario:{}){
         return Updateusuario;
    }
    /*
        http://localhost:3000/usuarios/Pedro
        http://127.0.0.1:3000/usuarios/Zaid
        http://192.168.1.67:3000/usuarios/Diego
    */
    @Delete(':nombre') 
    delete(@Param('nombre') nombre:string, ){
            return {nombre};
    }

}
