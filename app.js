// Portal membaca tools.json. Untuk menambah tool: tambahkan satu entri di tools.json.
const grid = document.getElementById('grid');
const tagsEl = document.getElementById('tags');
const input = document.getElementById('q');
const empty = document.getElementById('empty');

let tools = [];
let activeTag = null;

function render() {
  const q = input.value.trim().toLowerCase();
  const list = tools.filter((t) => {
    const hay = `${t.name} ${t.description} ${(t.tags || []).join(' ')}`.toLowerCase();
    return hay.includes(q) && (!activeTag || (t.tags || []).includes(activeTag));
  });

  grid.replaceChildren(
    ...list.map((t) => {
      const a = document.createElement('a');
      a.className = 'card';
      a.href = t.url;
      const title = document.createElement('strong');
      title.textContent = t.name;
      const desc = document.createElement('span');
      desc.textContent = t.description;
      const tg = document.createElement('small');
      tg.textContent = (t.tags || []).join(' · ');
      a.append(title, desc, tg);
      return a;
    })
  );
  empty.hidden = list.length > 0;
}

function renderTags() {
  const all = [...new Set(tools.flatMap((t) => t.tags || []))].sort();
  tagsEl.replaceChildren(
    ...all.map((tag) => {
      const b = document.createElement('button');
      b.textContent = tag;
      b.className = 'chip' + (tag === activeTag ? ' on' : '');
      b.onclick = () => {
        activeTag = activeTag === tag ? null : tag;
        renderTags();
        render();
      };
      return b;
    })
  );
}

input.addEventListener('input', render);

fetch('tools.json')
  .then((r) => r.json())
  .then((data) => {
    tools = data;
    renderTags();
    render();
  })
  .catch(() => {
    empty.hidden = false;
    empty.textContent = 'Gagal memuat tools.json';
  });
