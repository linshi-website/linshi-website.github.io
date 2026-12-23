const filter = document.querySelector('.filter');
const groups = document.querySelectorAll('.archive section');
const empty = document.querySelector('.nothing');
filter.hidden = false;
filter.querySelector('input').addEventListener('input', function () {
  const query = this.value.trim().toLowerCase();
  let matches = 0;
  for (const group of groups) {
    const year = group.querySelector('h2').textContent;
    let visible = 0;
    for (const paper of group.querySelectorAll('li')) {
      const text = (year + ' ' + paper.textContent).toLowerCase().replace(/\s+/g, ' ');
      paper.hidden = !text.includes(query);
      if (!paper.hidden) visible++;
    }
    group.hidden = visible === 0;
    matches += visible;
  }
  empty.hidden = matches > 0;
});
