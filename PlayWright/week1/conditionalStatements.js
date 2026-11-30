
// Function- launchBrowser

function launchBrowser(browserName) {

    // Check whether the browser name is Chrome
    if (browserName === "Chrome") {
        console.log("Chrome browser is launched");
    } 
    else {

        // If the browser is anything other than Chrome,
        // execute this block
        console.log(browserName + " browser is launched");

    }

}


// Function - runTests

function runTests(testType) {

    // Switch checks the value of testType directly in case itself, it will not go to evry case as if-else 

    switch (testType) {

        // If testType is "smoke"
        case "smoke":
            console.log("Executing Smoke Testing");
            break;

        case "sanity":
            console.log("Executing Sanity Testing");
            break;

        case "regression":
            console.log("Executing Regression Testing");
            break;

        // If none of the above cases match,
        // execute the default block (Smoke Testing)
        default:
            console.log("Executing Smoke Testing");
            break;
    }

}

// Calling launchBrowser function and passing browser names
launchBrowser("Chrome");
launchBrowser("Firefox");


// Calling runTests function and passing test types
runTests("smoke");
runTests("sanity");
runTests("regression");
runTests("random");
