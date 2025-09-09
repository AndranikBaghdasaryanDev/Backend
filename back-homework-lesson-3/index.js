
import { mkdir, readdir, rm, writeFile } from "fs/promises";
const extensions = ["jpg","png","mp3"];
if(process.argv[2] == "create"){
    function randomExtension(){

        let randomNumber = Math.floor(Math.random() * extensions.length)
        return extensions[randomNumber]
    }

    (async () => {

        await mkdir("test",{ recursive: true })
        for(let i = 1; i < 151; ++i){
            let extension = randomExtension()
            await writeFile(`./test/${i}.${extension}`,"")
        }
    })()
}
if(process.argv[2] == "organize"){

    await mkdir("result",{recursive:true})
    for(let i = 0; i< extensions.length; ++i){
        await mkdir(`./result/${extensions[i]}`,{recursive:true})
    }
    ;(async () => {
        let x = await readdir("test")
        for(let i = 0; i < x.length; ++i){
            if(x[i].split(".")[1] == 'png'){
                await writeFile(`./result/png/${x[i]}`,"")
                await rm(`./test/${x[i]}`,{force:true})
            }
            else if(x[i].split(".")[1] == 'jpg'){
                await writeFile(`./result/jpg/${x[i]}`,"")
                await rm(`./test/${x[i]}`,{force:true})
            }
            else if(x[i].split(".")[1] == 'mp3'){
                await writeFile(`./result/mp3/${x[i]}`,"")
                await rm(`./test/${x[i]}`,{force:true})
            }
        }
    })() 
}