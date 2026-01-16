document.getElementById('login-btn').addEventListener('click', function() {
    window.location.href = 'read.html';
});


document.getElementById('login').addEventListener('submit', function(event) {
event.preventDefault(); // 阻止表单默认提交行为

const name = document.getElementById('name').value;
const phone = document.getElementById('number').value;

// 在这里处理姓名和电话号码，例如发送到服务器或显示在页面上
console.log('姓名:', name);
console.log('电话号码:', phone);
});
