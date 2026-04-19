// constructor
function Image(title, artist, date) {
    this.title = title;
    this.artist = artist;
    this.date = date
}

// factory
const getImage = (title, artist, date) => {
    return {
        title: title, artist: artist, date: date
    };
}

let images = [
    {title: "Monalisa", artist: "Leonardo_da_Vinci", date_of_creation: 1503 },
    {title: "The_last_supper", artist: " Leonardo_da_Vinci", date_of_creation: 1495 },
    {title: "Starry_night", artist: "Vincent_van_Gogh", date_of_creation: 1889 },
    {title: " Guernica", artist:" Pablo_picaso", date_of_creation: 1937 },
    {title: "The_kiss", artist: " Gustav_Klimt", date_of_creation: 1907 },
    {title: " The_Birth_of_venus", artist: "Sandro_Botticelli", date_of_creation: 1485 }
];

let image_1 = [];

images.forEach(img => (
    image_1.push(new Image(img.title, img.artist, img.date)
)));

let image_2 = [];
image_1.forEach(img => (
    image_2.push(getImage(img.title, img.artist, img.date))
));

console.log(image_1[0] instanceof Image);
console.log(image_2[0] instanceof Image);