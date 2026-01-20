async function chechPromise() {
    

    try {
        const message = await behaviorPromise(true);
        console.log("mother's promise fulfilled: " + message);
    } catch (error) {
        console.log("mother's promise failed: " + error);
    } finally {
                console.log("promise has been settled.");
            }
}
        chechPromise()
        
    
    
