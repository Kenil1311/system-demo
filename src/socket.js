import { io } from "socket.io-client";

let socket;

export const initiateSocket = () => {
  if (!socket) {
    socket = io("http://195.250.30.165", {
      path: "/demo/socket/socket.io",
      transports: ["websocket"]
    });

    socket.on("connect", () => {
      console.log("Connected with id:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected");
    });

  }
  return socket;
};

export const getSocket = () => socket;
