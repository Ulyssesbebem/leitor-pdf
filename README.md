# 📄 Leitor PDF

Leitor de PDF próprio, sem anúncios e sem cadastro. Os arquivos ficam só no aparelho.

**Abrir:** https://ulyssesbebem.github.io/leitor-pdf/

- Rolagem contínua, zoom com pinça, toque duplo e botões
- Modos claro, sépia e noturno
- Continua da página onde você parou; lista de recentes
- Busca no texto do documento
- Juntar vários PDFs, girar, reordenar e excluir páginas (salva um PDF novo)
- Recebe PDFs pelo menu **Compartilhar** do Android (com o app instalado na tela inicial)
- Funciona sem internet depois de aberto uma vez

Usa [pdf.js](https://github.com/mozilla/pdf.js) e [pdf-lib](https://github.com/Hopding/pdf-lib) (licenças em `vendor/`).

## App Android

A pasta `android/` tem a versão para instalar como app (aparece no **Abrir com** ao tocar num PDF).
O GitHub Actions monta o APK a cada mudança: https://github.com/Ulyssesbebem/leitor-pdf/releases/download/apk/LeitorPDF.apk
