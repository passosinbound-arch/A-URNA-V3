export function GetStateData(){
      let now = new Date();
      let time = `${12 - now.getHours()}:${60 - now.getMinutes()}:${60 - now.getSeconds()}`
      let dataHoje = now.getDate() + "/" + (now.getMonth() + 1) + "/" +now.getFullYear()
    return {time, dataHoje}
}