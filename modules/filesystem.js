import fs from "fs";

//synchronously
// read
// fs.readFileSync(,"utf8")
// fs.readFileSync(,"base64")

//write
fs.writeFileSync("myfile.txt","Hello created file");

//update 
fs.appendFileSync("myFile.txt","This is appended")

//DELETE
//unlink/rm(removes only file)
//rmdir(files and folder removes)

//Asyncronously
// fs.read(,"utf8",(error,data)=>{
    if(error){
        console.log(error);
        return;
    }
    else{
      Console.log(data);
    }
    // console.log(result);
    // })