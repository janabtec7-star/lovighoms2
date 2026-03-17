
document.addEventListener('DOMContentLoaded', function() {
    console.log('مرحباً بكم في لوفينغ هومز - فندق الكلاب المتميز في هونج كونج');

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (name && email && message) {
                formStatus.innerText = 'شكراً لك يا ' + name + '! لقد تم استلام رسالتك بنجاح وسنتواصل معك قريباً جداً عبر البريد الإلكتروني لتأكيد حجزك وتوفير كافة سبل الراحة لأليفك المفضل في لوفينغ هومز المتميز '; 
                contactForm.reset(); 
            } else {
                                formStatus.innerText = 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح قبل إرسال الرسالة لضمان وصولها لفريقنا '; 
                formStatus.style.color = 'red';
            }
        });
    }
});


const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-theme');
    themeToggle.textContent = 'الوضع النهاري ☀️';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = 'الوضع النهاري ☀️';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = 'الوضع الليلي 🌙';
    }
});

let size = 16; 

document.getElementById('zoom-in').onclick = function() {
    size = size + 2; 
    document.body.style.fontSize = size + "px";
};

document.getElementById('zoom-out').onclick = function() {
    size = size - 2; 
    document.body.style.fontSize = size + "px";
};