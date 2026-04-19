let circle = {
    radius: 100,
    center : {
        x: 10,
        y: 10,
        show(){
            console.log(`${circle.center.x}, ${circle.center.y}`);
        }
    }
}
circle.center.show();