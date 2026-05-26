#!/usr/bin/env node
const fs = require("fs");
const command =process.argv[2];
const task =process.argv[3];
const data =fs.readFileSync("tasks.json","utf-8");
const tasks = JSON.parse(data);
if(command === "add") {

    if(!task) {
        console.log("Task name is missing");
    } else {

        const exists = tasks.some(
            item => item.toLowerCase() === task.toLowerCase()
        );

        if(exists) {
            console.log("Task already exists");
        } else {

            tasks.push(task);

            fs.writeFileSync(
                "tasks.json",
                JSON.stringify(tasks, null, 2)
            );

            console.log("Task added");
        }
    }
}
if(command ==="list"){
    if(tasks.length === 0){
        console.log("No tasks available");
    }else{
        tasks.forEach((item,index) => {
            console.log(`${index+1}.${item}`);
        });
    }

}
if(command ==="delete"){
  const newtasks=tasks.filter(item => item !==task);
  if(tasks.length === newtasks.length){
    console.log("Task is not in list");
  }else{
    fs.writeFileSync("tasks.json",JSON.stringify(newtasks));
  console.log("Task deleted")
  }
  
}
