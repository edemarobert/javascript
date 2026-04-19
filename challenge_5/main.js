import express, { urlencoded } from 'express';
import cors from 'cors';
import PromptSync from 'prompt-sync';

const weather = [
    {
        city: 'Oslo',
        weather: {
            wind: {
                speed: 8,
                deg: 170
            },
            clouds: 0,
            temp: 0,
            precipitation: 0
        }
    },
    {
        city: 'Edinburg',
        weather: {
            wind: {
                speed: 4,
                deg: 85
            },
            clouds: 60,
            temp: 3,
            precipitation: 0
        }
    },
    {
        city: "Berlin",
        weather: {
            wind: {
                speed: 16,
                deg: 117
            },
            clouds: 70,
            temp: 2,
            precipitation: 30
        }
    },
    {
        city: "Amsterdam",
        weather: {
            wind: {
                speed: 7,
                deg: 160
            },
            clouds: 80,
            temp: 5,
            precipitation: 10
        }
    },
    {
        city: "Yakutsk",
        weather: {
            wind: {
                speed: 0,
                deg: 0
            },
            clouds: 0,
            temp: -40,
            precipitation: 0
        }
    }
];

let app = express();
let prompt = PromptSync();

app.use(express.urlencoded({extended: true}));
app.use(cors({origin: '*'}));
app.use(express.json());

app.get('/', (req, res, next) => {
    res.send("Sample site");
})

app.get('/weather', (req, res, next) => {
    try {
        const {city, info} = req.query;
        const return_value = weather.find(e => e.city === city);
        if (!return_value) {
            return res.json({city})
        }
        if (!info || !return_value.weather[info]) {
            return res.json(return_value);
        }
        res.json({
            city: return_value.city,
            weather: {
                [info]: return_value.weather[info]
            }
        });
    } catch (error) {
      console.log(`error: ${error.message}`);  
    }
})

app.listen(3000, () => {console.log("Server running on port 3000")});

console.log("Check Weather in city: \n 1. Oslo \n 2. Edinburgh \n 3. Berlin \n 4. Amsterdam \n 5. Yakutsk");


let city = prompt("Enter city: ");

async function getWeather(city) {
    const response = await fetch(`http://localhost:3000/weather?city=${city}`);
    const data = await response.json();
    console.log(data);
}

getWeather(city);