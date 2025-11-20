document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('locForm');
    const cantonInput = document.getElementById('canton');
    const provinciaInput = document.getElementById('provincia');
    const tbody = document.getElementById('locationsBody');

    form.addEventListener('submit', function (ev) {
        ev.preventDefault();

        const canton = cantonInput.value.trim();
        const provincia = provinciaInput.value.trim();
        const tr = document.createElement('tr');
        const tdCanton = document.createElement('td');
        const tdProvincia = document.createElement('td');

        tdCanton.textContent = canton;
        tdProvincia.textContent = provincia;

        tr.appendChild(tdCanton);
        tr.appendChild(tdProvincia);

        tbody.appendChild(tr);

        form.reset();
        cantonInput.focus();
    });
});
