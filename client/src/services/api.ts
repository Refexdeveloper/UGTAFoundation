const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined) ?? '';

function authHeaders(): HeadersInit {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function parseJson(res: Response) {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Invalid response from server');
  }
  return res.json();
}

export type CmsUser = {
  id: string;
  first_name: string;
  last_name?: string;
  email: string;
  user_type: 'SuperAdmin' | 'Admin' | 'Editor';
  is_active: boolean;
  last_login_at?: string | null;
  created_at?: string;
};

export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const body = await parseJson(res);
  if (!res.ok) throw new Error(body.message || 'Login failed');
  return body as { success: boolean; token: string; user: CmsUser };
}

export async function verifyToken() {
  const res = await fetch(`${API_BASE}/api/auth/verify`, {
    headers: authHeaders(),
  });
  const body = await parseJson(res);
  if (!res.ok) throw new Error(body.message || 'Session expired');
  return body as { success: boolean; user: CmsUser };
}

export const usersApi = {
  async list(): Promise<CmsUser[]> {
    const res = await fetch(`${API_BASE}/api/users`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load users');
    return body.data as CmsUser[];
  },
  async create(payload: {
    first_name: string;
    last_name?: string;
    email: string;
    password: string;
    user_type: CmsUser['user_type'];
    is_active?: boolean;
  }) {
    const res = await fetch(`${API_BASE}/api/users`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to create user');
    return body.data as CmsUser;
  },
  async update(
    id: string,
    payload: Partial<{
      first_name: string;
      last_name: string;
      email: string;
      password: string;
      user_type: CmsUser['user_type'];
      is_active: boolean;
    }>,
  ) {
    const res = await fetch(`${API_BASE}/api/users/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to update user');
    return body.data as CmsUser;
  },
  async remove(id: string) {
    const res = await fetch(`${API_BASE}/api/users/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to delete user');
    return body;
  },
};

export async function uploadImage(file: File) {
  const token = localStorage.getItem('auth_token');
  const form = new FormData();
  form.append('image', file);
  const res = await fetch(`${API_BASE}/api/cms/uploads/image`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });
  const body = await parseJson(res);
  if (!res.ok) throw new Error(body.message || 'Upload failed');
  return body.url as string;
}

export const homeApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/home`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load home page');
    return body.data as import('../data/homeContent').HomeContent;
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/home`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load home page');
    return body.data as import('../data/homeContent').HomeContent;
  },
  async save(section: string, payload: unknown) {
    const res = await fetch(`${API_BASE}/api/cms/home/${section}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save');
    return body.data as import('../data/homeContent').HomeContent;
  },
};

export const aboutApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/about`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load about page');
    return body.data as import('../data/aboutContent').AboutContent;
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/about`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load about page');
    return body.data as import('../data/aboutContent').AboutContent;
  },
  async save(section: string, payload: unknown) {
    const res = await fetch(`${API_BASE}/api/cms/about/${section}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save');
    return body.data as import('../data/aboutContent').AboutContent;
  },
};

export const impactPageApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/impact`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load impact page');
    return body.data as import('../data/impactContent').ImpactPageContent;
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/impact`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load impact page');
    return body.data as import('../data/impactContent').ImpactPageContent;
  },
  async save(section: string, payload: unknown) {
    const res = await fetch(`${API_BASE}/api/cms/impact/${section}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save');
    return body.data as import('../data/impactContent').ImpactPageContent;
  },
};

export const reportsApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/reports`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load reports page');
    return body.data as import('../data/reportContent').ReportPageContent;
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/reports`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load reports page');
    return body.data as import('../data/reportContent').ReportPageContent;
  },
  async save(section: string, payload: unknown) {
    const res = await fetch(`${API_BASE}/api/cms/reports/${section}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save');
    return body.data as import('../data/reportContent').ReportPageContent;
  },
};

export const contactPageApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/contact-page`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load contact page');
    return body.data as import('../data/contactContent').ContactPageContent;
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/contact`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load contact page');
    return body.data as import('../data/contactContent').ContactPageContent;
  },
  async save(section: string, payload: unknown) {
    const res = await fetch(`${API_BASE}/api/cms/contact/${section}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save');
    return body.data as import('../data/contactContent').ContactPageContent;
  },
};

export const donateApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/donate`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load donate page');
    return body.data as import('../data/donateContent').DonatePageContent;
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/donate`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load donate page');
    return body.data as import('../data/donateContent').DonatePageContent;
  },
  async save(section: string, payload: unknown) {
    const res = await fetch(`${API_BASE}/api/cms/donate/${section}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save');
    return body.data as import('../data/donateContent').DonatePageContent;
  },
};

export const legalApi = {
  async getPublic(slug: 'privacy' | 'terms') {
    const res = await fetch(`${API_BASE}/api/legal/${slug}`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load page');
    return body.data as import('../data/legalContent').LegalPageContent;
  },
  async getAdmin(slug: 'privacy' | 'terms') {
    const res = await fetch(`${API_BASE}/api/cms/legal/${slug}`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load page');
    return body.data as import('../data/legalContent').LegalPageContent;
  },
  async save(slug: 'privacy' | 'terms', section: string, payload: unknown) {
    const res = await fetch(`${API_BASE}/api/cms/legal/${slug}/${section}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save');
    return body.data as import('../data/legalContent').LegalPageContent;
  },
};

export const headerApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/header`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load header');
    return body.data as { logoUrl: string };
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/header`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load header');
    return body.data as { logoUrl: string };
  },
  async save(logoUrl: string) {
    const res = await fetch(`${API_BASE}/api/cms/header`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ logoUrl }),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save header');
    return body.data as { logoUrl: string };
  },
};

export type MailSettings = {
  host: string;
  port: number;
  secure: boolean;
  username: string;
  passwordSet: boolean;
  fromName: string;
  fromEmail: string;
};

export const mailApi = {
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/mail`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load mail settings');
    return body.data as MailSettings;
  },
  async save(settings: Omit<MailSettings, 'passwordSet'> & { password: string }) {
    const res = await fetch(`${API_BASE}/api/cms/mail`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(settings),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save mail settings');
    return body.data as MailSettings;
  },
};

export const galleryApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/gallery`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load gallery');
    return body.data as import('../data/gallery').GalleryContent;
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/gallery`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load gallery');
    return body.data as import('../data/gallery').GalleryContent;
  },
  async save(cards: import('../data/gallery').GalleryCard[]) {
    const res = await fetch(`${API_BASE}/api/cms/gallery`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ cards }),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save gallery');
    return body.data as import('../data/gallery').GalleryContent;
  },
};

export const programmesApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/programmes`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load programmes');
    return body.data as { areas: import('../data/work').WorkArea[] };
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/programmes`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load programmes');
    return body.data as { areas: import('../data/work').WorkArea[] };
  },
  async save(areas: import('../data/work').WorkArea[]) {
    const res = await fetch(`${API_BASE}/api/cms/programmes`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ areas }),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save programmes');
    return body.data as { areas: import('../data/work').WorkArea[] };
  },
};

export const footerApi = {
  async getPublic() {
    const res = await fetch(`${API_BASE}/api/footer`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load footer');
    return body.data as import('../data/footer').FooterContent;
  },
  async getAdmin() {
    const res = await fetch(`${API_BASE}/api/cms/footer`, { headers: authHeaders() });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load footer');
    return body.data as import('../data/footer').FooterContent;
  },
  async save(footer: import('../data/footer').FooterContent) {
    const res = await fetch(`${API_BASE}/api/cms/footer`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(footer),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save footer');
    return body.data as import('../data/footer').FooterContent;
  },
};

export const cmsApi = {
  async getPublicContent() {
    const res = await fetch(`${API_BASE}/api/content`);
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load content');
    return body.data as Record<string, unknown>;
  },
  async listSections() {
    const res = await fetch(`${API_BASE}/api/cms/sections`, {
      headers: authHeaders(),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load sections');
    return body.data as Array<{
      id: number;
      section_key: string;
      title: string;
      content: unknown;
      is_active: boolean;
    }>;
  },
  async getSection(key: string) {
    const res = await fetch(`${API_BASE}/api/content/${key}`, {
      headers: authHeaders(),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to load section');
    return body.data as { section_key: string; title?: string; content: unknown };
  },
  async saveSection(key: string, content: unknown, title?: string) {
    const res = await fetch(`${API_BASE}/api/cms/sections/${key}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ content, title, is_active: true }),
    });
    const body = await parseJson(res);
    if (!res.ok) throw new Error(body.message || 'Failed to save section');
    return body.data;
  },
};
