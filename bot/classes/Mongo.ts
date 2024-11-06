import mongoose from "mongoose"

export default class Mongo {
    private Mongoose;

    constructor() {
        this.Mongoose = mongoose
    }

    async connect(MongoConnectionURI: string) {
        await this.Mongoose.connect(MongoConnectionURI, { dbName: "" })
    }

    async close() {
        await this.Mongoose.connection.close(true)
    }
}