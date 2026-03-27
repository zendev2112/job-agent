import axios from 'axios';
import { normalizeRemoteOk } from '../normalizers/remoteok.js';
import { log } from '../config/index.js';

const REMOTEOK_URL = 'https://remoteok.com/api';

export const fetchRemoteOk = async () => {
  try {
    const res = await axios.get(REMOTEOK_URL, {
      headers: { 'User-Agent': 'remote-job-agent/0.1' },
      timeout: 15000
    });
    const jobs = Array.isArray(res.data) ? res.data.slice(1) : res.data?.jobs || [];
    return jobs.map(normalizeRemoteOk);
  } catch (err) {
    log.warn('RemoteOK fetch failed', err.message);
    return [];
  }
};
