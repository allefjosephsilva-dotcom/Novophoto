const albums = [];
const selectAlbum = document.getElementById('select-album');
const miniatures = document.getElementById('miniatures');

document.getElementById('add-album').addEventListener('click', () => {
    const name = document.getElementById('album-name').value;
    if(name) {
        albums.push({name, photos: []});
        const option = document.createElement('option');
        option.value = albums.length - 1;
        option.textContent = name;
        selectAlbum.appendChild(option);
        document.getElementById('album-name').value = '';
        alert('Álbum adicionado!');
    }
});

document.getElementById('upload-photos').addEventListener('click', () => {
    const files = document.getElementById('photo-upload').files;
    const albumIndex = selectAlbum.value;
    if(albumIndex === "" || files.length === 0) return alert('Selecione álbum e fotos!');
    for(let file of files){
        const url = URL.createObjectURL(file);
        albums[albumIndex].photos.push(url);
        const img = document.createElement('img');
        img.src = url;
        img.style.width = '100px';
        miniatures.appendChild(img);
    }
});

document.getElementById('apply-bg').addEventListener('click', () => {
    const color = document.getElementById('bg-color-picker').value;
    document.body.style.background = color;
});