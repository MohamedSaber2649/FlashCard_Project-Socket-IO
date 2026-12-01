import { Server } from "socket.io";
import { type Server as httpServer } from "node:http";
import type { ClientToServerEvents, ServerToClientEvents } from "../shared/types.ts";
export function createSocketServer(httpserver: httpServer) {
    // connect the socketIo with Express server and Events in Client or Server
    const io = new Server<ClientToServerEvents, ServerToClientEvents>(httpserver)
    // to check if socket is okay or not
    io.on("connection", (socket) => {
        console.log("Client Connect :" + socket.id)
        console.log("Total:", io.sockets.sockets.size);
        // emit event and send the count all clients on server
        io.emit("study:presence", {
            // enter to namespace of socke ts and map .size
            count: io.sockets.sockets.size
        })
        // socket.on not io.on because the tragger from client not server
        socket.on("study:finish", (data) => {
            // validate the data
            if (!data || typeof data.accuracy !== "number") return
            if (typeof data.collectionTitle !== "string") return
            // to not accuracy over 100 and less 0
            const accuracy = Math.round(Math.min(100, Math.max(0, data.accuracy)))
            const collectionTitle = data.collectionTitle.trim() || "a deck"
            socket.broadcast.emit("study:activity", {
                text: `A student finished ${collectionTitle} (${accuracy}% accuracy)`
            })
        })
        socket.on("disconnect", () => {
            console.log("Client disconnected:", socket.id)
            io.emit("study:presence", {
                count: io.sockets.sockets.size
            })
        })
    })
    return io;
}