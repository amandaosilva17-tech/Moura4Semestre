import { useEffect, useState } from "react";
import "./App.css";
import penIcon from "./assets/edit-icon.svg";
import trashIcon from "./assets/trash-icon.svg";
import axios from "axios"; 

function App() {
  // States / Variáveis
 const [tasklist, setTasklist] = useState([]);
 const [tasklist, setTaskValue] = useState("");
 const [editMode, setEditMode] = useState(false);
 const [idEdit, setIdMode] = useState(0);


  // Funções





//put atualiza a tarefa 
const confirmPutTask  = async (e) => {
  e.preventDefault(); 

  //valida o formulario 
  if(taskValue.trim().leght == 0) {
    alert("Preencha o texto da tarefa");
    return false;
  }
  try {
    const APIReturn = await axios.put(
      'http://localhost:3000//taskpoint/${idToEdit}'
    );
    //limpa o formulario 
    setIdToEdit(0)
  } catch (error) {
    
  }



  alert ('Funcao putskats em desenvolvimentos$ ${item.id}'),
};

  //delete - apaga uma tarefa
  const deleteTask = async (id) {
    // perguntar ao usuario se quer exlcuir? 
    const querExcluir = confirm("Atencao: Quer realmente excluir os registros?")
    if (!querExcluir) return false;
  }
    try {
      const APIReturn = await axios.delete ('http://localhost:3000/taskpoint/${id}'),
    );
      getTask();
      alert("Tarefa")
    } catch (error) {
      console.log(error); 

      alert("Erro ao excluir a tarefa");
    }
  }

  // Effects e ciclos de vida componente

  //onMut - quando o componente for montado 
  useEffect(()=>{

  }, [])
  // JSX
  return (
    <>
      <header className="header-section">
        <h1 className="header-seciton__title">React List</h1>
      </header>

      <main className="body-section">
        {/* formulario de cadastro de tarefa - cadastra ou edita  */}
        <form className="cad-task" onSubmit={()=>{postTask}}>
          <input
            className="card-task__entry"
            type="text"
            placeholder="Adicione uma tarefa"
            value={(e)=>}
            onChange={(e).target.value}
            //atualiza o valor do state 
            setTasklist()
          />
          <p>{taskValue}</p>
          <button className="card-task__btn-confirm">Adicionar</button>
        </form>

        <section className="cardlist">
          {tasklist.map((t) => {
            return (
              <article className="cardtask" key={t.id}>
                <p className="cardtask__tasc-text">
                  {t.description}
                </p>

                <div className="cardtask__icon-box">
                  <div className="cardlist__icon">
                    <img src={penIcon} className="cardlist__edit-icon" alt="" />
                  </div>

                  <div className="cardlist__icon">
                    <img
                      src={trashIcon}
                      alt=""
                      className="cardlist__delete-icon"
                      alt="imagem e um lápis. Função de editar a tarefa"
                      onClick={()=> {
                        //variavel t é o item/objeto completo 
                        putTansk(e.target.value)
                      }}
                     />
                     
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      <footer className="footer-list">
        <p className="footer-list__right-text">
          2026, React List - Todos os direitos reservados
        </p>
      </footer>
    </>
  );
}

export default App;