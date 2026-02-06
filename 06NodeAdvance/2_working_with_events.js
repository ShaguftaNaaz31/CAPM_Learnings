//a module provided by node.js out of the box to work with events
const events = require('events');
const util = require('util');

//define a custom class 
var pokemon  = function(name) {
    this.name = name;
}

//inherit the EventEmitter class/methods
util.inherits(pokemon, events.EventEmitter);

//create instances for pokemon
var pikachu = new pokemon('Pikachu');
var raichu = new pokemon('Raichu');

//add them in an array
var aPokemon = [pikachu, raichu];

//create event handlers (listeners) for each pokemon
aPokemon.forEach( function (pokemon) {
    pokemon.on('attack', function (move) {
        console.log(`${this.name} used ${move} attack!`);
    });
    pokemon.on('jump', function (meter) {
        console.log(`${this.name} jumped ${meter} meters!`);
    });
});

//sony creates controller of the game
raichu.emit('attack', 'Thunder Shock');
pikachu.emit('jump', 5);


// //create instance to EventEmitter class
// const anubhav = new events.EventEmitter();

// //create a event handler (listener)
// anubhav.on('speak', () =>{
//     console.log('Anubhav is Speaking');
// });


// anubhav.on('dance', () =>{
//     console.log('Anubhav is Dancing');
// });

// anubhav.on('walk', () =>{
//     console.log('Anubhav is Walking');
// });

// //raise the events
// anubhav.emit('speak');
// anubhav.emit('walk');
// anubhav.emit('dance');