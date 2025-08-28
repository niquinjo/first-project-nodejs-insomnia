
import { Router, Request, Response, NextFunction } from "express";

const router = Router();

// Example route: http://localhost:3333/tarefas

//Query Params = ?teste=123
//Route Params = /users/1 (Identificar um recurso)  
//Request Body = { "name": "Niquinjo", "email": "

/*
    middlewares = Interceptadores - Tem a funcao de intercepar uma requisicao, podendo alterar dados da requisicao ou ate mesmo finalizar uma requisicao.
    Exemplo: Autenticacao, validacao de dados, upload de arquivos, etc.
*/


// router.get("/tarefas",(req: Request, res: Response) =>{
    
//     //res.send("Lista de tarefas");
    
//     //Query Params = ?nome=123
//     const nome = req.query.nome;
    
//     const idade = req.query.idade;
    
//     res.json({ tarefa: nome, idade: idade });
// });

/*
router.get("/tarefas/:id",(req: Request, res: Response) =>{
    
    //Route Params = /users/1 (Identificar um recurso)  
    const id = req.params.id;

    
    res.json({ tarefa: `Tarefa com id: ${id}` });
});*/

//middleware de exemplo

router.use((req: Request, res: Response, next: NextFunction) => {

    console.log("Middleware executado");
    return  next();
});

function checkTarefa(req: Request, res: Response, next: NextFunction){
    const { tarefa } = req.body;

    if(!tarefa){
        res.status(400).json({error: "Tarefa nao pode ser vazia"});
        return;
    }

    return next();
}

function checkIndex(req: Request, res: Response, next: NextFunction){
    const tarefa = tarefas [Number(req.params.index)];

    if(!tarefa){
        res.status(400).json({error: "Tarefa nao existe"});
        return;
    }

    return next();
};

//LISTAR TAREFAS
const tarefas = ["Estudar NodeJS", "Estudar TypeScript", "Estudar ReactJS"];

router.get("/tarefas",(req: Request, res: Response) =>{

    res.json(tarefas)
    
});


//LISTAR TAREFA ESPECIFICA PELO INDEX DAS TAREFAS QUE ESTAO NO ARRAY QUE CRIAMOS
router.get("/tarefa/:index",(req: Request, res: Response) =>{
    const index = Number(req.params.index);

    res.json(tarefas[index]);


});


//CADASTRAR NOVA TAREFA
router.post("/tarefa", checkTarefa, (req: Request, res: Response) =>{
    const { tarefa } = req.body;


    tarefas.push(tarefa);

    res.json(tarefas)
});

//ATUALIZAR TAREFA
router.put("/tarefa/:index", checkTarefa, checkIndex, (req: Request, res: Response) =>{

    const index = Number(req.params.index);
    const { tarefa } = req.body;


    tarefas[index] = tarefa;

    res.json(tarefas)
})

//DELETAR TAREFA
router.delete("/tarefa/:index", checkIndex, (req: Request, res: Response) =>{

    const { index } = req.params;

    tarefas.splice(Number (index), 1);

    res.json({message: "Tarefa deletada com sucesso"});
});


export { router };