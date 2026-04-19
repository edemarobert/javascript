const images = [
    {title: "Monalisa", artist: "Leonardo_da_Vinci", date_of_creation: 1503 },
    {title: "The_last_supper", artist: " Leonardo_da_Vinci", date_of_creation: 1495 },
    {title: "Starry_night", artist: "Vincent_van_Gogh", date_of_creation: 1889 },
    {title: " Guernica", artist:" Pablo_picaso", date_of_creation: 1937 },
    {title: "The_kiss", artist: " Gustav_Klimt", date_of_creation: 1907 },
    {title: " The_Birth_of_venus", artist: "Sandro_Botticelli", date_of_creation: 1485 }
];

for (i = 0; i < images.length; i++) {
    console.log(`title: ${images[i].title} artist: ${images[i].artist} date of creation: ${images[i].date_of_creation}`);
}