document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada - Nossa Jornada na Programação Web');
    
    
    adicionarEfeitosImagens();
    
    
    animarTextos();
    
    
    efeitoDigitacao();
    

    adicionarInteratividadeAlunos();
    
   
    rolagemSuave();
    
   
    contadorVisitas();
    
  
    adicionarConfeteFooter();
    

    adicionarBarraProgresso();
    

    adicionarBotaoTopo();
    

    generateQRCode();
});


function adicionarEfeitosImagens() {
    const imagens = document.querySelectorAll('.imagem-amizade, .imagem-desafios, .imagem-encerramento');
    
    imagens.forEach((img, index) => {
       
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            img.style.opacity = '1';
        }, 100 * index);
        
    
        if (img.complete) {
            setTimeout(() => {
                img.style.opacity = '1';
            }, 100 * index);
        }
        
        
        img.addEventListener('click', function() {
            this.classList.toggle('zoom');
        });
        

        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });
}


function animarTextos() {
    const textos = document.querySelectorAll('p, h1, h3, h4');
    
    textos.forEach((texto, index) => {
        texto.style.opacity = '0';
        texto.style.transform = 'translateY(20px)';
        texto.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            texto.style.opacity = '1';
            texto.style.transform = 'translateY(0)';
        }, 200 * index);
    });
}


function efeitoDigitacao() {
    const titulo = document.getElementById('mainTitle');
    if (!titulo) return;
    
    const textoOriginal = titulo.textContent;
    titulo.textContent = '';
    
    let i = 0;
    const velocidadeDigitacao = 100;
    
    function digitar() {
        if (i < textoOriginal.length) {
            titulo.textContent += textoOriginal.charAt(i);
            i++;
            setTimeout(digitar, velocidadeDigitacao);
        }
    }
    
    
    setTimeout(digitar, 1000);
}


function adicionarInteratividadeAlunos() {
    const alunos = document.querySelectorAll('.aluno-item');
    
    alunos.forEach(aluno => {
        aluno.addEventListener('click', function() {
            this.classList.toggle('destaque');
        });
        
        aluno.addEventListener('mouseenter', function() {
            if (!this.classList.contains('destaque')) {
                this.style.transform = 'translateY(-5px) scale(1.05)';
            }
        });
        
        aluno.addEventListener('mouseleave', function() {
            if (!this.classList.contains('destaque')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
}


function rolagemSuave() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}


window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.imagem-amizade, .imagem-desafios, .imagem-encerramento');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        const elementTop = element.getBoundingClientRect().top + scrolled;
        const elementHeight = element.offsetHeight;
        
        if (scrolled > elementTop - window.innerHeight && scrolled < elementTop + elementHeight) {
            element.style.transform = `translateY(${(scrolled - elementTop) * speed}px)`;
        }
    });
    
    
    atualizarBarraProgresso();
    
    
    toggleBotaoTopo();
});


function contadorVisitas() {
    let visitas = localStorage.getItem('visitas-jornada');
    
    if (!visitas) {
        visitas = 1;
    } else {
        visitas = parseInt(visitas) + 1;
    }
    
    localStorage.setItem('visitas-jornada', visitas);
    
    
    const contador = document.createElement('div');
    contador.className = 'contador-visitas';
    contador.textContent = `Esta página foi visitada ${visitas} vezes`;
    
    document.body.appendChild(contador);
}


function adicionarConfeteFooter() {
    const footer = document.querySelector('footer');
    if (!footer) return;
    
    footer.addEventListener('mouseenter', function() {
        if (!this.classList.contains('confete-ativo')) {
            this.classList.add('confete-ativo');
            
            
            for (let i = 0; i < 50; i++) {
                criarConfete();
            }
            
            setTimeout(() => {
                this.classList.remove('confete-ativo');
            }, 3000);
        }
    });
}

function criarConfete() {
    const confete = document.createElement('div');
    confete.className = 'confete';
    
    // Posição aleatória
    const left = Math.random() * 100;
    const size = Math.random() * 10 + 5;
    
    // Cor aleatória
    const colors = ['#b8b66bff', '#0066ffff', '#aa0e57ff', '#46d646ff', '#ff00ff', '#00ffff', '#f1c40f', '#e67e22', '#9b59b6'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    // Configurar confete
    confete.style.left = `${left}%`;
    confete.style.width = `${size}px`;
    confete.style.height = `${size}px`;
    confete.style.backgroundColor = color;
    
    
    const duration = Math.random() * 3 + 2;
    confete.style.animationDuration = `${duration}s`;
    
    
    document.body.appendChild(confete);
    
    
    setTimeout(() => {
        if (confete.parentNode) {
            confete.parentNode.removeChild(confete);
        }
    }, duration * 1000);
}


function adicionarBarraProgresso() {
    const progressBar = document.getElementById('progressBar');
    if (!progressBar) return;
    
    function atualizarProgresso() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const progress = (scrollTop / documentHeight) * 100;
        
        progressBar.style.width = `${progress}%`;
    }
    
    window.addEventListener('scroll', atualizarProgresso);
    window.addEventListener('resize', atualizarProgresso);
}


function atualizarBarraProgresso() {
    const progressBar = document.getElementById('progressBar');
    if (!progressBar) return;
    
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const progress = (scrollTop / documentHeight) * 100;
    
    progressBar.style.width = `${progress}%`;
}


function adicionarBotaoTopo() {
    const scrollTopBtn = document.getElementById('scrollTop');
    if (!scrollTopBtn) return;
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


function toggleBotaoTopo() {
    const scrollTopBtn = document.getElementById('scrollTop');
    if (!scrollTopBtn) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}


function generateQRCode() {
    const qrCodeContainer = document.getElementById("qr-code");
    if (!qrCodeContainer) return;
    
    qrCodeContainer.innerHTML = ""; 

    
    const qrImg = document.createElement("img");
    qrImg.src = "frame.png"; 
    qrImg.alt = "QR Code para compartilhar sobre a gente";
    qrImg.style.width = "150px";
    qrImg.style.height = "150px";
    qrImg.style.borderRadius = "10px";
    qrImg.style.border = "2px solid #3498db";

    
    qrCodeContainer.appendChild(qrImg);
}