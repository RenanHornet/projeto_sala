function selecionaHoras() {
    const check = document.getElementById("dia_todo");
    const inicio = document.getElementById("hora_inicio");
    const fim = document.getElementById("hora_fim");

    if (check.checked) {
        inicio.disabled = true;
        fim.disabled = true;
    } else {
        inicio.disabled = false;
        fim.disabled = false;
    }
}

// Ativa a função quando o checkbox for clicado
document.getElementById("dia_todo").addEventListener("change", selecionaHoras);
