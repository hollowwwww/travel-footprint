(function () {
  'use strict';

  var data = window.TRAVEL_DATA;
  var mapEl = document.getElementById('map');

  if (!data || !Array.isArray(data.places) || !Array.isArray(data.scopes)) {
    mapEl.textContent = '数据文件加载失败：请检查 data/travel.js';
    mapEl.style.cssText += 'display:grid;place-items:center;color:#a9b4b8;';
    return;
  }

  var chart = echarts.init(mapEl, null, { renderer: 'canvas' });
  var state = { scopeId: data.scopes[0].id, activeId: null, filterKey: null };
  var collator = typeof Intl !== 'undefined' && Intl.Collator
    ? new Intl.Collator('zh-Hans-CN')
    : null;

  var els = {
    tabs: document.getElementById('scope-tabs'),
    reset: document.getElementById('reset-view'),
    list: document.getElementById('place-list'),
    groupNav: document.getElementById('group-nav'),
    listCount: document.getElementById('list-count'),
    listHint: document.getElementById('list-hint'),
    regionCount: document.getElementById('region-count'),
    scopeCount: document.getElementById('scope-count'),
    updatedAt: document.getElementById('updated-at'),
    selection: document.getElementById('selection')
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function pick(place) {
    var args = Array.prototype.slice.call(arguments, 1);
    for (var i = 0; i < args.length; i++) {
      var value = place[args[i]];
      if (value !== undefined && value !== null && value !== '') return value;
    }
    return '';
  }

  function scope() {
    return data.scopes.filter(function (s) { return s.id === state.scopeId; })[0] || data.scopes[0];
  }

  function places() {
    return data.places.filter(function (p) { return p.scope === state.scopeId; });
  }

  function listPlaces() {
    var all = places();
    if (scope().filterable && state.filterKey) {
      return all.filter(function (p) { return groupKeyOf(p) === state.filterKey; });
    }
    return all;
  }

  function labelOf(place) {
    return pick(place, 'label', 'displayName', 'name');
  }

  function regionOf(place) {
    return pick(place, 'region', 'province', 'country', 'area');
  }

  function mapNameOf(place) {
    return pick(place, 'mapName', 'regionName', 'province', 'country') || place.name;
  }

  function coordOf(place) {
    if (Array.isArray(place.coord)) return place.coord;
    if (Array.isArray(place.value)) return place.value;
    return [place.lng, place.lat];
  }

  function colorOf(place) {
    return place.color || scope().accent || '#8ad2c5';
  }

  function compareText(a, b) {
    var left = String(a == null ? '' : a);
    var right = String(b == null ? '' : b);
    return collator ? collator.compare(left, right) : left.localeCompare(right);
  }

  function groupKeyOf(place) {
    var current = scope();
    if (current.groupBy === 'continent') {
      return pick(place, 'continent', 'region') || '未分类';
    }
    if (current.groupBy === 'country') {
      return pick(place, 'country', 'label', 'name') || '未分类';
    }
    return regionOf(place) || '未分类';
  }

  function groupLabel(name) {
    var current = scope();
    var suffix = current.groupSuffix || '';
    var exceptions = current.groupExceptions || [];
    if (suffix && exceptions.indexOf(name) < 0 && name.indexOf(suffix) < 0) return name + suffix;
    return name;
  }

  function comparePlaces(a, b) {
    var plateA = pick(a, 'plate');
    var plateB = pick(b, 'plate');
    if (plateA && plateB && plateA !== plateB) return compareText(plateA, plateB);
    if (plateA && !plateB) return -1;
    if (!plateA && plateB) return 1;
    return compareText(labelOf(a), labelOf(b));
  }

  function groupedPlaces(source) {
    var grouped = {};
    (source || listPlaces()).forEach(function (place) {
      var key = groupKeyOf(place);
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(place);
    });

    var preferred = scope().groupOrder || [];
    var keys = Object.keys(grouped);
    keys.sort(function (a, b) {
      var ai = preferred.indexOf(a);
      var bi = preferred.indexOf(b);
      if (ai >= 0 && bi >= 0) return ai - bi;
      if (ai >= 0) return -1;
      if (bi >= 0) return 1;
      return compareText(a, b);
    });

    return keys.map(function (key) {
      grouped[key].sort(comparePlaces);
      return { name: key, items: grouped[key] };
    });
  }

  function renderGroupNav(groups) {
    var current = scope();
    var chips = groups.map(function (group) {
      var active = current.filterable
        ? state.filterKey === group.name
        : (!state.filterKey && group === groups[0]);
      return '<button type="button" class="group-chip' + (active ? ' is-active' : '') + '"' +
        ' data-group="' + escapeHtml(group.name) + '">' +
        escapeHtml(groupLabel(group.name)) + '</button>';
    });

    if (current.filterable) {
      chips.unshift('<button type="button" class="group-chip' + (!state.filterKey ? ' is-active' : '') + '"' +
        ' data-group="__all__">全部</button>');
    }

    els.groupNav.innerHTML = chips.join('');
  }

  function syncGroupNav() {
    var chips = els.groupNav.querySelectorAll('.group-chip');
    var groups = els.list.querySelectorAll('.group');
    if (!groups.length || !chips.length) return;

    var listTop = els.list.getBoundingClientRect().top + 2;
    var activeKey = groups[0].getAttribute('data-group');
    for (var i = 0; i < groups.length; i++) {
      if (groups[i].getBoundingClientRect().top <= listTop) {
        activeKey = groups[i].getAttribute('data-group');
      }
    }

    for (var j = 0; j < chips.length; j++) {
      chips[j].classList.toggle('is-active', chips[j].getAttribute('data-group') === activeKey);
    }
  }

  function scrollToGroup(key) {
    var groups = els.list.querySelectorAll('.group');
    for (var i = 0; i < groups.length; i++) {
      if (groups[i].getAttribute('data-group') !== key) continue;
      if (els.list.scrollTo) {
        els.list.scrollTo({ top: groups[i].offsetTop, behavior: 'smooth' });
      } else {
        els.list.scrollTop = groups[i].offsetTop;
      }
      return;
    }
  }

  function renderTabs() {
    els.tabs.innerHTML = data.scopes.map(function (s) {
      var active = s.id === state.scopeId;
      return '<button type="button" class="tab' + (active ? ' is-active' : '') + '"' +
        ' data-scope="' + escapeHtml(s.id) + '" role="tab" aria-selected="' + active + '">' +
        escapeHtml(s.label) + '</button>';
    }).join('');

    els.tabs.onclick = function (event) {
      var btn = event.target.closest('[data-scope]');
      if (!btn || btn.dataset.scope === state.scopeId) return;
      state.scopeId = btn.dataset.scope;
      state.activeId = null;
      state.filterKey = null;
      render();
    };
  }

  function renderList() {
    var scrollTop = els.list.scrollTop;
    var index = 0;

    els.list.innerHTML = groupedPlaces().map(function (group) {
      var head = '<div class="group-head" data-group="' + escapeHtml(group.name) + '">' +
        '<span>' + escapeHtml(groupLabel(group.name)) + '</span>' +
        '<span>' + group.items.length + '</span></div>';

      var items = group.items.map(function (place) {
        index += 1;
        var date = pick(place, 'visitedAt', 'date');
        var plate = pick(place, 'plate');
        var subregion = pick(place, 'subregion');
        var meta = [plate, subregion, date].filter(Boolean).join(' · ');
        var active = place.id === state.activeId;
        return '<button type="button" class="place-item' + (active ? ' is-active' : '') + '"' +
          ' data-id="' + escapeHtml(place.id) + '" title="' + escapeHtml(labelOf(place)) + '">' +
          '<span class="idx">' + String(index).padStart(2, '0') + '</span>' +
          '<span class="place-body">' +
          '<span class="place-name">' + escapeHtml(labelOf(place)) + '</span>' +
          '<span class="place-meta">' + escapeHtml(meta) + '</span>' +
          '</span><span class="place-arrow"></span></button>';
      }).join('');

      return '<div class="group" data-group="' + escapeHtml(group.name) + '">' + head + items + '</div>';
    }).join('');

    els.list.scrollTop = scrollTop;

    els.list.onclick = function (event) {
      var btn = event.target.closest('[data-id]');
      if (!btn) return;
      state.activeId = btn.dataset.id;
      renderList();
      renderSelection();
      renderMap();
    };
  }

  function renderSelection() {
    var selected = places().filter(function (p) { return p.id === state.activeId; })[0];
    if (!selected) {
      els.selection.textContent = '选择一个地点查看详情';
      return;
    }
    var date = pick(selected, 'visitedAt', 'date');
    var note = pick(selected, 'note', 'summary');
    els.selection.innerHTML = '<strong>' + escapeHtml(labelOf(selected)) + '</strong>' +
      '<span>' + escapeHtml(regionOf(selected) + (date ? ' · ' + date : '')) + '</span>' +
      (note ? '<span>' + escapeHtml(note) + '</span>' : '');
  }

  function tooltipFormatter(params) {
    var place = params.data && params.data.meta;
    if (!place) return escapeHtml(params.name);

    var date = pick(place, 'visitedAt', 'date');
    var note = pick(place, 'note', 'summary');
    var link = pick(place, 'link', 'url');
    var html = '<div class="tip">' +
      '<div class="tip-title">' + escapeHtml(labelOf(place)) + '</div>' +
      '<div class="tip-sub">' + escapeHtml(regionOf(place) + (date ? ' · ' + date : '')) + '</div>';
    if (note) html += '<div class="tip-note">' + escapeHtml(note) + '</div>';
    if (link) html += '<a href="' + escapeHtml(link) + '" target="_blank" rel="noopener">查看详情</a>';
    html += '</div>';
    return html;
  }

  function renderMap() {
    var current = scope();
    var list = places();
    var selected = list.filter(function (p) { return p.id === state.activeId; })[0];

    var seen = {};
    var regions = [];
    list.forEach(function (place) {
      var name = mapNameOf(place);
      if (name && !seen[name]) {
        seen[name] = true;
        regions.push({ name: name, value: 1 });
      }
    });

    var points = list.map(function (place) {
      return {
        name: labelOf(place),
        value: coordOf(place),
        meta: place,
        itemStyle: { color: colorOf(place) }
      };
    });

    var series = [
      {
        name: '已记录区域',
        type: 'map',
        map: current.map,
        geoIndex: 0,
        silent: true,
        z: 1,
        data: regions,
        itemStyle: {
          areaColor: current.regionColor,
          borderColor: current.regionBorder,
          borderWidth: 0.8
        },
        emphasis: { disabled: true }
      },
      {
        name: '足迹点',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        z: 5,
        data: points,
        symbolSize: 7,
        showEffectOn: 'render',
        rippleEffect: { scale: 4.2, period: 5, brushType: 'stroke' },
        itemStyle: { shadowBlur: 14, shadowColor: 'rgba(0, 0, 0, 0.55)' },
        label: {
          show: true,
          position: 'right',
          distance: 6,
          formatter: function (params) {
            return params.data && params.data.meta ? labelOf(params.data.meta) : params.name;
          },
          color: 'rgba(255, 255, 255, 0.86)',
          fontSize: 10,
          textBorderColor: 'rgba(11, 17, 32, 0.9)',
          textBorderWidth: 3,
          textShadowBlur: 6,
          textShadowColor: 'rgba(0, 0, 0, 0.55)'
        },
        labelLayout: { moveOverlap: 'shiftY' },
        emphasis: { scale: 1.6, label: { show: true, color: '#ffffff' } },
        tooltip: {
          show: true,
          formatter: tooltipFormatter,
          backgroundColor: 'rgba(15, 23, 42, 0.86)',
          borderColor: 'rgba(255, 255, 255, 0.18)',
          borderWidth: 1,
          padding: [10, 12],
          extraCssText: 'backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 18px 44px rgba(0,0,0,.42);border-radius:12px;'
        }
      }
    ];

    if (selected) {
      series.push({
        name: '选中地点',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        silent: true,
        z: 7,
        data: [{ name: labelOf(selected), value: coordOf(selected), meta: selected }],
        symbolSize: 12,
        rippleEffect: { scale: 3.4, period: 3.2, brushType: 'stroke' },
        itemStyle: {
          color: '#f9a8d4',
          shadowBlur: 18,
          shadowColor: 'rgba(249, 168, 212, 0.5)'
        },
        label: { show: false },
        tooltip: { show: false }
      });
    }

    chart.setOption({
      animationDuration: 420,
      animationEasing: 'cubicOut',
      backgroundColor: 'transparent',
      geo: {
        map: current.map,
        silent: true,
        roam: true,
        scaleLimit: { min: 1, max: 8 },
        layoutCenter: ['50%', '52%'],
        layoutSize: '94%',
        itemStyle: {
          areaColor: 'rgba(15, 23, 42, 0.58)',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          borderWidth: 0.8
        },
        emphasis: { label: { show: false }, itemStyle: { areaColor: 'rgba(30, 41, 59, 0.72)' } }
      },
      series: series
    }, true);
  }

  function renderStats() {
    var list = places();
    var regions = {};
    list.forEach(function (p) { regions[mapNameOf(p)] = true; });

    els.listCount.textContent = String(list.length).padStart(2, '0');
    els.scopeCount.textContent = list.length + ' ' + (scope().unit || '地点');
    els.regionCount.textContent = Object.keys(regions).length + ' 个区域';
    els.listHint.textContent = scope().label + ' · 按' + (scope().groupName || '区域') + '分组';
    els.updatedAt.textContent = 'UPDATED ' + (pick(data.meta || {}, 'updated') || '—');
  }

  function render() {
    renderTabs();
    renderStats();
    renderGroupNav(groupedPlaces(places()));
    renderList();
    renderSelection();
    renderMap();
  }

  chart.on('click', function (params) {
    if (params.seriesName !== '足迹点' || !params.data || !params.data.meta) return;
    var id = params.data.meta.id;
    state.activeId = id;
    renderList();
    renderSelection();
    renderMap();

    var item = els.list.querySelector('[data-id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
    if (item && item.scrollIntoView) item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });

  els.groupNav.onclick = function (event) {
    var btn = event.target.closest('.group-chip');
    if (!btn) return;
    var key = btn.getAttribute('data-group');

    if (scope().filterable) {
      state.filterKey = key === '__all__' ? null : key;
      state.activeId = null;
      els.list.scrollTop = 0;
      renderGroupNav(groupedPlaces(places()));
      renderList();
      renderSelection();
      renderMap();
      return;
    }

    var chips = els.groupNav.querySelectorAll('.group-chip');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('is-active', chips[i] === btn);
    }
    scrollToGroup(key);
  };

  els.list.addEventListener('scroll', function () {
    if (!scope().filterable) syncGroupNav();
  });

  els.reset.onclick = function () {
    state.activeId = null;
    renderList();
    renderSelection();
    renderMap();
  };

  var resizeTimer;
  function scheduleResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { chart.resize(); }, 80);
  }

  window.addEventListener('resize', scheduleResize);
  window.addEventListener('load', scheduleResize);

  if (window.ResizeObserver) {
    var observer = new ResizeObserver(scheduleResize);
    observer.observe(mapEl);
  }

  render();
  requestAnimationFrame(scheduleResize);
})();
