/* Lima Virtual Cursos — adaptador de progresso, matrícula e certificado.
   Este arquivo é carregado antes do script inline de cursos/programação. */
(function (global) {
  'use strict';
  const cfg = global.LVC_PLATFORM_CONFIG || {};
  let client = null;

  function getClient() {
    if (client) return client;
    if (!global.supabase || !cfg.supabaseUrl || !cfg.supabasePublishableKey) {
      throw new Error('Supabase ou configuração pública indisponível.');
    }
    client = global.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    return client;
  }

  async function getUser() {
    const c = getClient();
    const { data, error } = await c.auth.getUser();
    if (error) {
      const message = String(error.message || '');
      if (error.status === 401 || /session missing|no session|auth session/i.test(message)) return null;
      throw error;
    }
    return data && data.user ? data.user : null;
  }

  async function getEnrollment(courseSlug) {
    const c = getClient();
    const user = await getUser();
    if (!user) return null;
    const { data, error } = await c.from('lvc_enrollments')
      .select('id,course_slug,status,expires_at,activated_at')
      .eq('user_id', user.id).eq('course_slug', courseSlug).maybeSingle();
    if (error) throw error;
    return data || null;
  }

  async function canAccess(courseSlug) {
    const user = await getUser();
    if (!user) return false;
    if (courseSlug === 'inteligencia-artificial-estendida') {
      const { data, error } = await getClient().rpc('iae_my_access');
      if (error) return false;
      if (Array.isArray(data)) return data.some(x => x && (x.active || x.has_access || x.status === 'active'));
      return !!(data && (data.active || data.has_access || data.status === 'active'));
    }
    const enrollment = await getEnrollment(courseSlug);
    return !!enrollment && ['active', 'completed'].includes(enrollment.status) &&
      (!enrollment.expires_at || new Date(enrollment.expires_at).getTime() > Date.now());
  }

  async function requestEnrollment(courseSlug) {
    if (courseSlug === 'inteligencia-artificial-estendida' && await canAccess(courseSlug)) {
      return { course_slug: courseSlug, status: 'active', source: 'iae_entitlement' };
    }
    const { data, error } = await getClient().rpc('lvc_request_enrollment', { p_course_slug: courseSlug });
    if (error) throw error;
    return Array.isArray(data) ? (data[0] || null) : data;
  }

  async function loadProgress(courseSlug) {
    const user = await getUser();
    if (!user) return null;
    const { data, error } = await getClient().from('lvc_progress')
      .select('state,completion_percent,revision,updated_at')
      .eq('user_id', user.id).eq('course_slug', courseSlug).maybeSingle();
    if (error) throw error;
    return data || null;
  }

  async function saveProgress(courseSlug, state, percent) {
    const normalized = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
    const { data, error } = await getClient().rpc('lvc_save_progress', {
      p_course_slug: courseSlug,
      p_state: state,
      p_completion_percent: normalized
    });
    if (error) throw error;
    return Array.isArray(data) ? (data[0] || null) : data;
  }

  async function requestCertificate(courseSlug, fullName) {
    const { data, error } = await getClient().rpc('lvc_request_certificate', {
      p_course_slug: courseSlug,
      p_full_name: String(fullName || '').trim()
    });
    if (error) throw error;
    return Array.isArray(data) ? (data[0] || {}) : (data || {});
  }

  async function verifyCertificate(code) {
    const { data, error } = await getClient().rpc('lvc_verify_certificate', {
      p_code: String(code || '').trim()
    });
    if (error) throw error;
    return Array.isArray(data) ? (data[0] || null) : (data || null);
  }

  async function showCourseGuard(courseSlug) {
    if (!cfg.requireEnrollment) return { enforced: false, allowed: true };
    const allowed = await canAccess(courseSlug);
    if (allowed) return { enforced: true, allowed: true };
    const id = 'lvc-access-block';
    if (!document.getElementById(id)) {
      const dialog = document.createElement('div');
      dialog.id = id;
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.style.cssText = 'position:fixed;inset:0;z-index:999999;background:#071a2eef;color:#fff;display:grid;place-items:center;padding:22px;font:16px/1.6 system-ui';
      dialog.innerHTML = '<div style="max-width:520px;background:#102b45;border:1px solid #3e718d;border-radius:22px;padding:28px;text-align:center"><h2>Acesso ao curso</h2><p>Entre com sua conta Lima Virtual Cursos e aguarde a confirmação da matrícula.</p><a href="' + (cfg.portalUrl || '../index.html') + '" style="display:inline-block;background:#e7c16f;color:#10243a;border-radius:12px;padding:12px 18px;font-weight:800;text-decoration:none">Ir ao portal Lima Virtual</a></div>';
      document.body.appendChild(dialog);
    }
    return { enforced: true, allowed: false };
  }

  global.LVCPlatform = {
    getClient, getUser, requestEnrollment, getEnrollment, canAccess,
    loadProgress, saveProgress, requestCertificate, verifyCertificate,
    showCourseGuard, config: cfg
  };
})(window);
