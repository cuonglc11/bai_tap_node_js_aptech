// ham doi
function waitAndPrint(msg, time) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            console.log(msg)
            resolve(1); 
        }, time)
    })
}

async function test() {
    console.log("start");
    
    var a = await waitAndPrint("Message : Đã đợi 1000ms", 1000)
    await waitAndPrint("Message : Đã đợi tiếp 2000ms", 2000)
    
        await waitAndPrint("Message : Đã đợi tiếp 1500ms", 1500);
        
    console.log("xong!")
}

test()
