import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';

export interface HTTPClientOptions {
	baseURL?: string;
	getAuthToken?: () => string | null;
	onUnauthorized?: (error: unknown) => void;
}

class HTTPClient {
	private axios: AxiosInstance | null = null;
	private getAuthToken?: () => string | null;
	private onUnauthorized?: (error: unknown) => void;

	private instance: HTTPClient | null = null;
	constructor(options: HTTPClientOptions = {}) {
		if (this.instance === null) {
			this.getAuthToken = options.getAuthToken;
			this.onUnauthorized = options.onUnauthorized;

			this.axios = axios.create({ baseURL: options.baseURL });

			// Attach auth token to requests when available
			this.axios.interceptors.request.use(
				(config) => {
					const token = this.getAuthToken?.();
					if (token) {
						config.headers = config.headers || {};
						(config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
					}
					return config;
				},
				(error) => Promise.reject(error)
			);

			// Handle 401 responses centrally
			this.axios.interceptors.response.use(
				(res) => res,
				(error) => {
					const status = error?.response?.status;
					if (status === 401) {
						if (this.onUnauthorized) {
							try {
								this.onUnauthorized(error);
							} catch (e) {
								console.error(e);
							}
						}
					}
					return Promise.reject(error);
				}
			);

			this.instance = this;
		}

		return this.instance;
	}

	public getInstance(): AxiosInstance {
		return this.axios!;
	}

	public async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		const res = await this.axios!.get<T>(url, config);
		return res.data;
	}

	public async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
		const res = await this.axios!.post<T>(url, data, config);
		return res.data;
	}

	public async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
		const res = await this.axios!.put<T>(url, data, config);
		return res.data;
	}

	public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		const res = await this.axios!.delete<T>(url, config);
		return res.data;
	}
}

export default HTTPClient;
