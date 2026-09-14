// Immediately Invoked Function Expression(IIFE)

(function chai(){
    // names iife
    console.log(`DB CONNECTED`);
})();

// ()() = function, execution


( (name) => {
    //unnamed iife
    console.log(`DB CONNECTED TWO ${name}`);
})('hitesh')
