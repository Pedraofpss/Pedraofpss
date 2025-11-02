# Como Adicionar a Música do YouTube

## Música Atual: https://www.youtube.com/watch?v=WVZ6r-ld52k

Para integrar a música do YouTube no seu site, você tem algumas opções:

### Opção 1: Converter para MP3 (Recomendado)
1. Use um conversor online como:
   - https://ytmp3.cc/
   - https://www.y2mate.com/
   - https://mp3download.to/

2. Baixe o áudio em formato MP3
3. Coloque o arquivo na pasta `assets/` com o nome `valorant-music.mp3`
4. O player já está configurado para usar este arquivo

### Opção 2: Usar um Serviço de Streaming
- Spotify Web API
- SoundCloud API
- YouTube Music API (requer chaves de API)

### Opção 3: Hospedar em um CDN
1. Faça upload do arquivo MP3 para um serviço como:
   - Google Drive (público)
   - Dropbox (público)
   - GitHub (como asset)

2. Substitua a URL no arquivo `index.html`:
```html
<source src="SUA_URL_AQUI.mp3" type="audio/mpeg">
```

## Funcionalidades do Player K7

✅ **Implementado:**
- Design retrô de fita cassete
- Controles play/pause/stop
- Animação dos rolos da fita
- Autoplay (se permitido pelo navegador)
- Volume controlado (30%)
- Loop automático
- Responsivo para mobile

✅ **Controles:**
- **Play/Pause**: Inicia ou pausa a música
- **Stop**: Para a música e volta ao início
- **Rolos animados**: Giram quando a música está tocando

## Notas Importantes

⚠️ **Direitos Autorais**: Certifique-se de ter permissão para usar a música
⚠️ **Autoplay**: Alguns navegadores bloqueiam autoplay por política
⚠️ **Formato**: MP3 é o mais compatível entre navegadores