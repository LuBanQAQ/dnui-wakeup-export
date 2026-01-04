// ==UserScript==
// @name         DNUI -> WakeUp 课程表 CSV 导出
// @namespace    https://github.com/LuBanQAQ/dnui-wakeup-export
// @version      1.0.0
// @description  从 DNUI 课表页面一键导出 WakeUp 课程表 CSV（修复 scheduleList 获取问题）
// @author       Luban
// @license      MIT
// @match        https://xk.neusoft.edu.cn/xsxk/web/curriculum
// @run-at       document-end
// @grant        GM_addStyle
// @grant        GM_download
// @grant        unsafeWindow
// ==/UserScript==

(function () {
  'use strict';

  /* ===== UI ===== */
  GM_addStyle(`
    #wakeupExportBtn{
      position:fixed;
      right:16px;
      bottom:16px;
      z-index:999999;
      padding:10px 14px;
      border-radius:10px;
      border:0;
      background:#00c853;
      color:#fff;
      font-size:14px;
      cursor:pointer;
      box-shadow:0 6px 20px rgba(0,0,0,.2);
    }
  `);

  const btn = document.createElement('button');
  btn.id = 'wakeupExportBtn';
  btn.innerText = '导出 WakeUp CSV';
  btn.onclick = exportCSV;
  document.body.appendChild(btn);

  /* ===== 主逻辑 ===== */
  function exportCSV() {
    const list = getScheduleList();

    if (!list || !list.length) {
      alert(
        '❌ 未获取到课表数据\n\n' +
        '请确认：\n' +
        '1️⃣ 当前页面是「我的课表」\n' +
        '2️⃣ 页面已完全加载完成\n' +
        '3️⃣ 刷新页面后再试一次'
      );
      return;
    }

    const rows = [];
    rows.push(['课程名称','星期','开始节数','结束节数','老师','地点','周数']);

    list.forEach(item => {
      rows.push([
        item.KCM || '',
        String(item.SKXQ),
        String(item.KSJC),
        String(item.JSJC),
        parseTeacher(item.SKJS),
        item.YPSJDD?.trim() || '无',
        parseWeeks(item.SKZCMC || item.SKZC)
      ]);
    });

    downloadCSV(rows, guessTerm(list));
  }

  /* ===== 关键修复：多方式获取 scheduleList ===== */
  function getScheduleList() {

    // ✅ 方式一：unsafeWindow（最稳）
    if (unsafeWindow.scheduleList && unsafeWindow.scheduleList.length) {
      return unsafeWindow.scheduleList;
    }

    // ✅ 方式二：从 script 标签里正则扒
    const scripts = document.querySelectorAll('script');
    for (const s of scripts) {
      const txt = s.textContent || '';
      if (txt.includes('var scheduleList')) {
        const m = txt.match(/var\s+scheduleList\s*=\s*(\[[\s\S]*?\]);/);
        if (m) {
          try {
            return JSON.parse(m[1]);
          } catch (e) {
            console.warn('scheduleList JSON 解析失败', e);
          }
        }
      }
    }

    return [];
  }

  /* ===== 字段处理 ===== */
  function parseTeacher(v) {
    if (!v) return '无';
    const m = String(v).match(/\](.+)$/);
    return m ? m[1] : v;
  }

  function parseWeeks(v) {
    if (!v) return '';
    let s = String(v);
    return s.replace(/周/g, '');
  }

  function guessTerm(list) {
    return list[0]?.XNXQ || '课表';
  }

  /* ===== CSV 下载 ===== */
  function downloadCSV(data, term) {
    const csv = data
      .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    GM_download({
      url,
      name: `WakeUp课表-${term}.csv`,
      saveAs: true
    });

    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

})();
