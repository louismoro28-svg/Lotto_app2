let trendChartInstance = null;
let backtestChartInstance = null;

function loadPredictions() {
    let game = document.getElementById('gameFilter').value;
    fetch(`/predictions_data?game=${encodeURIComponent(game)}`)
        .then(res => res.json())
        .then(data => {
            let panel = document.getElementById("predictionsPanel");
            panel.innerHTML = "";
            data.forEach(g => {
                panel.innerHTML += `
                    <h3>${g.game} (Hot: ${g.hot_number}, Mirror: ${g.mirror_number}, Accuracy: ${(g.model_accuracy*100).toFixed(2)}%)</h3>
                    <table>
                        <tr><th>Combo</th><th>Score</th></tr>
                        ${g.predictions.map(p => `<tr><td>${p.combo}</td><td>${p.final_score}</td></tr>`).join("")}
                    </table>
                `;
            });
        });
}

function downloadPredictions() {
    let game = document.getElementById('gameFilter').value;
    window.location.href = `/predictions_csv?game=${encodeURIComponent(game)}`;
}

function loadWeeklyReport() {
    fetch(`/weekly_report_data`)
        .then(res => res.json())
        .then(data => {
            let tbody = document.querySelector("#reportTable tbody");
            tbody.innerHTML = "";
            data.report_data.forEach(row => {
                tbody.innerHTML += `<tr>
                    <td>${row.game}</td>
                    <td>${row.predictions}</td>
                    <td>${row.hits}</td>
                    <td>${row.hit_rate}</td>
                </tr>`;
            });

            let labels = [];
            let datasets = [];
            Object.keys(data.chart_data).forEach(gameName => {
                let weeks = data.chart_data[gameName].map(d => d.week);
                let rates = data.chart_data[gameName].map(d => d.hit_rate);
                labels = weeks;
                datasets.push({
                    label: gameName,
                    data: rates,
                    borderWidth: 2,
                    fill: false
                });
            });
            if (trendChartInstance) trendChartInstance.destroy();
            trendChartInstance = new Chart(document.getElementById('trendChart'), {
                type: 'line',
                data: { labels: labels, datasets: datasets },
                options: { responsive: true }
            });

            document.getElementById("weeklyDownloads").innerHTML = `
                <a href="/${data.csv_file}" download>Download Weekly CSV</a> |
                <a href="/${data.chart_file}" download>Download Trend Chart PNG</a>
            `;
        });
}

function loadArchivedPredictions() {
    let dateVal = document.getElementById('historyDate').value;
    if (!dateVal) {
        alert("Please select a date");
        return;
    }
    fetch(`/view_predictions?date=${dateVal}`)
        .then(res => res.json())
        .then(data => {
            let panel = document.getElementById("archivedPanel");
            if (data.error) {
                panel.innerHTML = `<p>${data.error}</p>`;
                return;
            }
            let html = "<table><tr><th>Game</th><th>Hot</th><th>Mirror</th><th>Accuracy</th><th>Combo</th><th>Score</th></tr>";
            data.forEach(row => {
                html += `<tr>
                    <td>${row.game}</td>
                    <td>${row.hot_number}</td>
                    <td>${row.mirror_number}</td>
                    <td>${(row.model_accuracy*100).toFixed(2)}%</td>
                    <td>${row.combo}</td>
                    <td>${row.final_score}</td>
                </tr>`;
            });
            html += "</table>";
            panel.innerHTML = html;
        });
}

function runBacktest() {
    let start = document.getElementById('backtestStart').value;
    let end = document.getElementById('backtestEnd').value;
    let game = document.getElementById('backtestGame').value;

    fetch(`/backtest_data?start_date=${start}&end_date=${end}&game=${encodeURIComponent(game)}`)
        .then(res => res.json())
        .then(data => {
            let tableHtml = "<table><tr><th>Date</th><th>Game</th><th>Predictions</th><th>Hits</th><th>Hit Rate (%)</th></tr>";
            data.hit_data.forEach(row => {
                tableHtml += `<tr>
                    <td>${row.date}</td>
                    <td>${row.game}</td>
                    <td>${row.predictions}</td>
                    <td>${row.hits}</td>
                    <td>${row.hit_rate}</td>
                </tr>`;
            });
            tableHtml += "</table>";
            document.getElementById("backtestTable").innerHTML = tableHtml;

            let datasets = [];
            let labels = [];
            Object.keys(data.trend_data).forEach(gameName => {
                let trend = data.trend_data[gameName];
                let rates = trend.map(t => t.hit_rate);
                labels = trend.map(t => t.date);
                datasets.push({
                    label: gameName,
                    data: rates,
                    borderWidth: 2,
                    fill: false
                });
            });
            if (backtestChartInstance) backtestChartInstance.destroy();
            backtestChartInstance = new Chart(document.getElementById('backtestChart'), {
                type: 'line',
                data: { labels: labels, datasets: datasets },
                options: { responsive: true }
            });
        });
}

function generateHistoricalReport() {
    let startDate = document.getElementById("historicalWeekStart").value;
    if (!startDate) {
        alert("Please select a start date");
        return;
    }
    fetch(`/weekly_report_for_week?start_date=${startDate}`)
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                document.getElementById("historicalReportDownloads").innerHTML = `<p>${data.error}</p>`;
                return;
            }
            document.getElementById("historicalReportDownloads").innerHTML = `
                <p>Report for ${data.start_date} to ${data.end_date} generated.</p>
                <a href="/${data.csv_file}" download>Download Weekly CSV</a> |
                <a href="/${data.chart_file}" download>Download Trend Chart PNG</a>
            `;
        });
}

window.onload = function() {
    loadPredictions();
    loadWeeklyReport();
};