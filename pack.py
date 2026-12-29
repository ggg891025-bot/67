from pathlib import Path
from base64 import b64encode
folder=Path(__file__).resolve().parent
def read(name):
    return (folder/name).read_text(encoding='utf-8')
def bundle():
    code=read('game.js')
    for name,mime in [('title.webp','image/webp'),('arena.webp','image/webp'),('ice.webp','image/webp'),('forge.webp','image/webp'),('tide.webp','image/webp'),('shrine.webp','image/webp'),('sand.webp','image/webp'),('storm.webp','image/webp'),('theme.mp3','audio/mpeg')]:
        encoded=b64encode((folder/name).read_bytes()).decode()
        code=code.replace("'"+name+"'", "'data:"+mime+";base64,"+encoded+"'")
    html=read('index.html')
    return html[:html.index('<script src="game.js')]+'<script>'+code+'</script>'+html.split('</script>',1)[1]
if __name__=='__main__':
    (folder/'Moonscar.html').write_text(bundle(),encoding='utf-8')
