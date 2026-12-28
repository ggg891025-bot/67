from pathlib import Path
from base64 import b64encode
folder=Path(__file__).resolve().parent
def read(name):
    return (folder/name).read_text(encoding='utf-8')
def bundle():
    code=read('game.js')
    for name,mime in [('title.png','image/png'),('arena.png','image/png'),('theme.mp3','audio/mpeg')]:
        encoded=b64encode((folder/name).read_bytes()).decode()
        code=code.replace("'"+name+"'", "'data:"+mime+";base64,"+encoded+"'")
    return read('index.html').replace('<script src="game.js"></script>', '<script>'+code+'</script>')
if __name__=='__main__':
    (folder/'Moonscar.html').write_text(bundle(),encoding='utf-8')
