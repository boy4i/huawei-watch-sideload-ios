import fetch from '@system.fetch';

const PROXY_HOST = '192.168.0.102';
const PROXY_PORT = '8000';
const PROXY_URL = 'http://' + PROXY_HOST + ':' + PROXY_PORT + '/ask';

export default {
  data: {
    answer: 'Нажми кнопку'
  },
  sendPreset(q) {
    this.answer = 'Думаю...';
    fetch.fetch({
      url: PROXY_URL,
      method: 'POST',
      header: { 'Content-Type': 'application/json' },
      data: JSON.stringify({ q }),
      success: (res) => {
        try {
          const parsed = JSON.parse(res.data);
          this.answer = parsed.answer || 'Пустой ответ';
        } catch (e) {
          this.answer = String(res.data).slice(0, 220);
        }
      },
      fail: (err, code) => {
        this.answer = 'Ошибка сети: ' + code;
      }
    });
  }
};
