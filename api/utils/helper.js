import fs from "fs";

// json dosyasının içeriğini alıp js formatına çevirip döndüren 
const readData = ()=>{
    try{
const jsonData =  fs.readFileSync("./data/db.json","utf-8");
  const jsData = JSON.parse(jsonData);
  return jsData;
    }catch(error){
        console.log(error);

    }  
}

// veriyi parametre olarak alıp json fromatına çevirip json dosyasını güncelleyen 
const writeData = (data)=>{
    try{
        fs.writeFileSync("./data/db.json", JSON.stringify(data))
    }catch(error){
        console.log(error)
    }

}
const requiredFields = [
  "name",
  "ingredients",
  "time",
  "instructions",
  "category",
  "serving",
  "difficulty",
  "country"
];

// Tek satırda, hata vermeyen ve sonucu döndüren versiyon:
const isvalid = (body) => { 
if (!body) return false; // body yoksa geçersiz
// return requiredFields.every((field) => body[field] && body[field].toString().trim() !== "");
return true;
};      

export {
    writeData,
    readData,
    isvalid
}