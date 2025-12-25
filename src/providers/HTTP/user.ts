import type { User } from '$domain/user';
import HTTPClient from './HTTPClient';
import { API_PATH } from '$lib';

export interface CreateUserPayload {
	username: string;
	email: string;
	password: string;
	password_confirmation: string;
}

const client = new HTTPClient({ baseURL: API_PATH });

export async function getUser(id: number) {
	return client.get<User>(`/user/${id}`);
}

export async function createUser(payload: CreateUserPayload) {
	return client.post<User>(`/user`, payload);
}

export async function updateUser(user: User) {
	return client.put<User>(`/user/${user.id}`, user);
}

export async function deleteUser(id: number) {
	return client.delete(`/user/${id}`);
}
