var express = require('express')
var app = express()
var port = 3000

app.use(express.json()) 
var list = [
    {id: 1, title: 'NodeJS Cơ bản', duration: 20},
    {id: 2, title: 'ReactJS Nâng cao', duration: 30}
]

app.get('/courses', function(req, res) {
    console.log("co nguoi get danh sach");
    res.json(list)
})

app.get('/courses/:id', (req, res) => {
    var id = req.params.id; 
    var kq = null;
    for(var i=0; i<list.length; i++) {
        if(list[i].id == id) {
            kq = list[i];
            break;
        }
    }
    
    if(kq != null) {
        res.send(kq)
    } else {
        res.status(404).send({msg: "Ko tim thay"})
    }
})

app.post('/courses', function(req, res) {
    var body = req.body;
    var title = body.title;
    var time = body.duration;

    if(title == "" || title == null) {
        res.status(400).send("title không được rỗng")
        return;
    }

    if(typeof time != 'number') {
        res.status(400).send("duration phải là number lớn hơn 0")
        return;
    }
    if(time <= 0) {
        res.status(400).send("duration phải là number lớn hơn 0")
        return
    }

    // tao id moi
    var maxId = 0;
    for(let i=0; i<list.length; i++){
        if(list[i].id > maxId) maxId = list[i].id
    }
    var newId = maxId + 1;

    var newObj = {
        id: newId,
        title: title,
        duration: time
    }
    
    list.push(newObj) 
    console.log(list)
    res.status(201).json(newObj)
})

app.put('/courses/:id', (req, res) => {
    let check = false;
    for(var i=0; i<list.length; i++) {
        if(list[i].id == req.params.id) {
            
            if(req.body.title != undefined) {
                list[i].title = req.body.title
            }
            if(req.body.duration != undefined) {
                list[i].duration = req.body.duration
            }
            
            check = true;
            res.send(list[i])
        }
    }
    if(check == false) {
        res.status(404).send("khong co")
    }
})

app.delete('/courses/:id', function(req, res) {
    var id = req.params.id
    var index = -1
    for(var i=0; i<list.length; i++){
        if(list[i].id == id) {
            index = i
            break
        }
    }
    if(index != -1) {
        list.splice(index, 1)
        res.send("xoa xong")
    } else {
        res.status(404).send("loi xoa")
    }
})

app.listen(port, function() {
    console.log("chay roi port 3000")
})
