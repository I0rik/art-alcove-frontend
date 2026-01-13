export interface HTTPClientOptions {
	baseURL?: string;
	getAuthToken?: () => string | null;
	onUnauthorized?: (error: unknown) => void;
}

type _Error = Error & { status?: number };

class HTTPClient {
	private baseURL?: string;
	private getAuthToken?: () => string | null;
	private onUnauthorized?: (error: unknown) => void;

	private static instance: HTTPClient | null = null;

	constructor(options: HTTPClientOptions = {}) {
		if (HTTPClient.instance) return HTTPClient.instance;

		this.baseURL = options.baseURL;
		this.getAuthToken = options.getAuthToken;
		this.onUnauthorized = options.onUnauthorized;

		HTTPClient.instance = this;
		return this;
	}

	public getInstance(): typeof fetch {
		return fetch;
	}

	private buildUrl(url: string): string {
		if (!this.baseURL) return url;
		return `${this.baseURL.replace(/\/$/, '')}/${url.replace(/^\//, '')}`;
	}

	private normalizeHeaders(init?: RequestInit['headers']): Record<string, string> {
		const out: Record<string, string> = {};
		if (!init) return out;
		if (init instanceof Headers) {
			init.forEach((v, k) => (out[k] = v));
			return out;
		}
		if (Array.isArray(init)) {
			init.forEach(([k, v]) => (out[k] = String(v)));
			return out;
		}
		return { ...(init as Record<string, string>) };
	}

	private async request<T>(
		method: string,
		url: string,
		data?: unknown,
		config?: RequestInit
	): Promise<T> {
		const fullUrl = this.buildUrl(url);

		const headers = this.normalizeHeaders(config?.headers);

		const token = this.getAuthToken?.();
		if (token) headers.Authorization = `Bearer ${token}`;

		const init: RequestInit = {
			method,
			...config,
			headers
		};

		if (data != null && method !== 'GET' && method !== 'HEAD') {
			if (!headers['Content-Type']) headers['Content-Type'] = 'application/json';
			if (headers['Content-Type'].includes('application/json')) init.body = JSON.stringify(data);
			else init.body = data as BodyInit | null | undefined;
		}

		const res = await fetch(fullUrl, init);

		if (res.status === 401) {
			try {
				this.onUnauthorized?.(res);
			} catch (e) {
				console.error(e);
			}
		}

		if (!res.ok) {
			const text = await res.text().catch(() => undefined);
			const err: _Error = new Error(text || res.statusText || `HTTP ${res.status}`);
			err.status = res.status;
			throw err;
		}

		if (res.status === 204) return undefined as unknown as T;

		const ct = res.headers.get('content-type') || '';
		if (ct.includes('application/json')) {
			return res.json() as Promise<T>;
		}

		const text = await res.text();
		return JSON.parse(text) as unknown as T;
	}

	public async get<T>(url: string, config?: RequestInit): Promise<T> {
		return this.request<T>('GET', url, undefined, config);
	}

	public async post<T>(url: string, data?: unknown, config?: RequestInit): Promise<T> {
		return this.request<T>('POST', url, data, config);
	}

	public async put<T>(url: string, data?: unknown, config?: RequestInit): Promise<T> {
		return this.request<T>('PUT', url, data, config);
	}

	public async delete<T>(url: string, config?: RequestInit): Promise<T> {
		return this.request<T>('DELETE', url, undefined, config);
	}
}

export default HTTPClient;
