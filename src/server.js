import app from "./app.js";
import connectDB from "./config/db.js";
import { envVars } from "./config/env.js";


let server;


const startServer = async () => {
    try {
       connectDB();

        server = app.listen(envVars.PORT, () => {
            console.log(`Server is listening to port ${envVars.PORT}`);
        });
    } catch (error) {
        console.log(error);
    }
}

(async () => {
    await startServer()
})()

