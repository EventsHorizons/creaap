import { io, Socket } from 'socket.io-client';

import { API_URL } from '../config/api';

import { getAccessToken } from './api';

import type { Message } from '@creaap/types';



const WS_URL = API_URL.replace('/api/v1', '');



let socket: Socket | null = null;



export async function getSocket(): Promise<Socket> {

  if (socket?.connected) return socket;



  const token = await getAccessToken();

  socket = io(`${WS_URL}/realtime`, {

    auth: { token },

    transports: ['websocket'],

  });



  return new Promise((resolve, reject) => {

    socket!.on('connect', () => resolve(socket!));

    socket!.on('connect_error', reject);

  });

}



export async function joinConversation(conversationId: string) {

  const s = await getSocket();

  return new Promise<void>((resolve, reject) => {

    s.emit('joinConversation', { conversationId }, (response: { joined?: string; error?: string }) => {

      if (response?.error) reject(new Error(response.error));

      else resolve();

    });

  });

}



export async function sendSocketMessage(conversationId: string, body: string) {

  const s = await getSocket();

  return new Promise<Message>((resolve, reject) => {

    s.emit('sendMessage', { conversationId, body }, (response: Message | { error: string }) => {

      if ('error' in response) reject(new Error(response.error));

      else resolve(response);

    });

  });

}



export async function subscribeToNewMessages(cb: (msg: Message) => void) {

  const s = await getSocket();

  s.on('newMessage', cb);

  return () => s.off('newMessage', cb);

}



export function disconnectSocket() {

  socket?.disconnect();

  socket = null;

}


