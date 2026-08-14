import { ScrollView, Text, View } from "react-native";
import { TaskListStyle } from "./TaskListStyle";
import { TaskItem } from "../taskitem/TaskItem";
import { useState } from "react";

export const TaskList = () => {
    const [listaTarefas, setListaTarefas] = useState([
        {id: 123, descricao: "Estudar JavaScript"}, 
        {id: 999, descricao: "Revisar HTM e CSS"}, 
        {id: 2, descricao: "eStudar React JS"}, 
        {id: 4, descricao: "Estudar React Native"}, 

    ])



  return <ScrollView style={TaskListStyle.taskListContainer}>
        {listaTarefas.map( (tarefa) => {
            return (
                <TaskItem id={tarefa.id} descricao={tarefa.descricao}/>
            )
        })}
  </ScrollView>;
};