const {} = window.rxjs;

function run() {
  // Дано:
  const searchInput = document.getElementById('search');
  
  const searchResults = document.getElementById('results');

  // Задача:
  // 1. Создать поток из событий input
  // 2. Добавить дебаунс 300мс
  // 3. Извлекать значение из input
  // 4. Игнорировать пустые строки
  // 5. Отображать результаты в searchResults
  
  const {fromEvent, debounceTime, map, filter} = window.rxjs;
  
  fromEvent(searchInput, 'input')
    .pipe(
      debounceTime(300),
      map(event => event.target.value),
      filter(value => value.trim())
    )
    .subscribe(res => searchResults.innerHTML = res)
}

/**
<h2>Поиск</h2>
<input id="search"/>

<h2>Результаты</h2>
<div id="results"/>

run();
 */
