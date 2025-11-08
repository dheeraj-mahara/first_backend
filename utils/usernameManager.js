
function Uniquenames(fullname) {
    // let username = fullname.split(" ")[0] + Math.floor(Math.random() * 111 + 987)

    // return username



    const base = fullname.trim().split(" ")[0].toLowerCase();
    let username;

    for (let i = 0; i < 10; i++) {
    const readnum = String(Math.floor(Math.random()*10000)).padStart(4,"0");
    username = `${base}${readnum}`;
    return username;    
    }
 

}


module.exports={Uniquenames}