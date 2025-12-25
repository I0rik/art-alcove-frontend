import type { User } from '$domain/user';
import HTTPClient from './HTTPClient';
import { API_PATH } from '$lib';

export interface LoginPayload {
	username: string;
	password: string;
}

export interface RefreshPayload {
	id: number;
}

const client = new HTTPClient({ baseURL: API_PATH });

export async function login(payload: LoginPayload): Promise<User> {
	return client.post(`/login`, payload);
}

export async function refresh(payload: RefreshPayload) {
	return client.post(`/refresh`, payload);
}

export async function logout(): Promise<void> {
	return client.post(`/logout`);
}

export async function fetchCurrentUser(): Promise<User> {
	return client.get(`/current-user`);
}
