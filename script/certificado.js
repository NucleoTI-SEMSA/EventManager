 async function gerarCertificado() {
            const url = 'https://script.google.com/macros/s/AKfycbz2wGwmng5unDNzx32djbtyZlc98cG1XPPOTU81rKnFVmN9sLz448GA_AMJlnEaBBP1/exec'; // Substitua pela sua URL de implantação
            const statusElement = document.getElementById('status');

            const bot = document.getElementById('enviar');
            const btn = bot.querySelector('button[type="button"]');

            

            try {
                statusElement.style.display = 'none';
                btn.disabled = true;
                btn.innerHTML = 'Enviando <span class="spinner"></span>';
                const response = await fetch(url);
                

                if (response.ok) {
                    const text = await response.text();
                    statusElement.textContent = '🎉 Sucesso: ' + text;
                    statusElement.className = 'success-message success';
                } else {
                    statusElement.textContent = 'Erro na requisição: ' + response.status;
                    statusElement.className = 'success-message error';
                }
                statusElement.style.display = 'block';
            } catch (error) {
                statusElement.textContent = 'Erro de rede: ' + error.message;
                statusElement.className = 'success-message error';
                statusElement.style.display = 'block';
            }

            btn.disabled = false;
            btn.textContent = 'Certificado Gerado';
        }