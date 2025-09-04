const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
    if(document.body.classList.contains('dark-theme')) document.body.className = 'light-theme';
    else if(document.body.classList.contains('light-theme')) document.body.className = 'gradient-theme';
    else document.body.className = 'dark-theme';
});

const gallery = document.getElementById('gallery');
const albums = [
    {name: "Natureza", photos: ["uploads/nature1.jpg","uploads/nature2.jpg"]},
    {name: "Retratos", photos: ["uploads/portrait1.jpg","uploads/portrait2.jpg"]}
];

function loadGallery() {
    gallery.innerHTML = '';
    albums.forEach(album => {
        album.photos.forEach(photo => {
            const card = document.createElement('div');
            card.className = 'photo-card';
            const img = document.createElement('img');
            img.src = photo;
            card.appendChild(img);
            gallery.appendChild(card);
        });
    });
}

loadGallery();