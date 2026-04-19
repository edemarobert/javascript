function Image(title, artist, date) {
   this.title = title;
   this.artist = artist;
   this.date = date;
};



let images = [
    {
        contains: function(title) {
            return images.some(img => img.title === title);
        },
        add: function(title, artist,date) {
            for (let img of images) {
                if (img.title !== title && img.artist !== artist && img.date !== date) {
                    images.push(new Image(img.title, img.artist, img.date))
                }
            }  
        },
        show: function() {
            for (i = 0; i < images.length; i++) {
                console.log(`title: ${images[i].title} artist: ${images[i].artist} date: ${images[i].date}`);
            }
        },
        clear: function() {
            images.pop();
        }
    }
]

images[0].add("Monalisa", "Leonardo da Vinci", 1503);
images[0].add("The Last Supper", "Leonardo da Vinci", 1495);
images[0].add("The Stray Night", "Vincent van Gogh", 1889);
images[0].add("Monalisa", "Leonardo da Vinci", 1503);

images[0].show();

images[0].clear();
images[0].show();