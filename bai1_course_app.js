var express = require('express')
var app = express()

app.use(express.static('public'))
app.use(express.urlencoded({extended: true}))

var dem = 0
app.use(function(req, res, next) {
    dem++
    next()
})

const courses = [
  { id: 1, name: "HTML & CSS", price: 1500000 },
  { id: 2, name: "JavaScript", price: 2500000 },
  { id: 3, name: "Node.js", price: 3000000 }
];

app.get('/', (req, res) => {
    res.send("<html><head><link rel='stylesheet' href='/style.css'></head><body><h1>Trang chu</h1><a href='/courses'>Xem khoa hoc</a><br><a href='/stats'>Xem thong ke</a></body></html>")
})

app.get('/courses', function(req, res) {
    var html = "<html><head><link rel='stylesheet' href='/style.css'></head><body><h1>Danh sach khoa hoc</h1><ul>"
    for(var i=0; i<courses.length; i++) {
        html += "<li><a href='/courses/" + courses[i].id + "'>" + courses[i].name + "</a></li>"
    }
    html += "</ul><br><a href='/register'>Dang ky ngay</a></body></html>"
    res.send(html)
})

app.get("/courses/:id", (req, res) => {
    var id = Number(req.params.id)
    var kq = null
    for(var i=0; i<courses.length; i++){
        if(courses[i].id == id){
            kq = courses[i]
        }
    }
    if(kq == null) {
        res.status(404).send("Khong tim thay")
        return
    }
    res.send(`
      <html><head><link rel='stylesheet' href='/style.css'></head><body>
      <h1>${kq.name}</h1>
      <p>Price: ${kq.price}</p>
      <a href='/courses'>Quay lai</a>
      </body></html>
    `)
  })

app.get("/register", (req, res) => {
    res.send(`
      <html><head><link rel='stylesheet' href='/style.css'></head><body>
      <h1>Register Course</h1>
      <form action="/register" method="post">
        <input name="name" placeholder="Your name">
        <input name="email" placeholder="Your email">
        <select name="course">
          <option value="HTML & CSS">HTML & CSS</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Node.js">Node.js</option>
        </select>
        <button type="submit">Register</button>
      </form>
      </body></html>
    `)
  })

app.post('/register', function(req, res){
    var body = req.body
    res.send(`
    <html><head><link rel='stylesheet' href='/style.css'></head><body>
        <h1>Dang ky thanh cong</h1>
        <p>Ten: ${body.name}</p>
        <p>Email: ${body.email}</p>
        <p>Khoa hoc: ${body.course}</p>
        <a href='/'>Ve trang chu</a>
    </body></html>
    `)
})

app.get('/stats', (req, res) => {
    res.send("<html><head><link rel='stylesheet' href='/style.css'></head><body><h1>Tong request: " + dem + "</h1><a href='/'>ve trang chu</a></body></html>")
})

app.use(function(req, res){
    res.status(404).send("<html><head><link rel='stylesheet' href='/style.css'></head><body><h1>Loi 404 khong thay trang</h1></body></html>")
})

app.listen(3000, () => {
    console.log("chay port 3000")
})
