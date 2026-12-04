const API_URL =
"http://localhost:5678/webhook/7db5d9cc-0e5d-4ca8-95e1-8d10af2b1de8";

const AI_URL =
"http://localhost:5678/webhook/0e110055-f37a-4344-8fe9-7199cb0f8397";

const ANALYSIS_URL =
"http://localhost:5678/webhook/464beb2a-13f9-455f-8aa3-bcc54a3eed9a";



let industryChart;
let statusChart;
let salespersonChart;

loadDashboard();

async function loadDashboard() {

    try {

        const response =
            await fetch(API_URL);

        const data =
            await response.json();

        console.log(
            "Dashboard Data:",
            data
        );

        if (!data.success) {

            throw new Error(
                "Invalid API response"
            );

        }

        renderKPIs(
            data.kpi
        );

        renderIndustryChart(
            data.industryRevenue
        );

        renderStatusChart(
            data.kpi.wonDeals,
            data.kpi.lostDeals
        );

        renderSalespersonChart(
            data.salespersonRevenue
        );

        renderTable(
            data.sales
        );

    }
    catch (error) {

        console.error(error);

        alert(
            "Failed to load dashboard: " +
            error.message
        );

    }
}

/* =========================
   KPI
========================= */

function renderKPIs(kpi) {

    document.getElementById(
        "totalRevenue"
    ).innerText =
        "$" +
        Number(
            kpi.totalRevenue
        ).toLocaleString();

    document.getElementById(
        "totalDeals"
    ).innerText =
        kpi.totalDeals;

    document.getElementById(
        "wonDeals"
    ).innerText =
        kpi.wonDeals;

    document.getElementById(
        "lostDeals"
    ).innerText =
        kpi.lostDeals;
}

/* =========================
   REVENUE BY INDUSTRY
========================= */

function renderIndustryChart(data) {

    if (industryChart) {
        industryChart.destroy();
    }

    industryChart =
        new Chart(
            document.getElementById(
                "industryChart"
            ),
            {
                type: "bar",

                data: {
                    labels:
                        Object.keys(
                            data
                        ),

                    datasets: [{
                        label:
                            "Revenue",

                        data:
                            Object.values(
                                data
                            ),

                        backgroundColor:
                            "#0078ff"
                    }]
                },

                options: {

                    responsive: true,

                    plugins: {

                        legend: {
                            display: false
                        }

                    }
                }
            }
        );
}

/* =========================
   WON VS LOST
========================= */

function renderStatusChart(
    won,
    lost
) {

    if (statusChart) {
        statusChart.destroy();
    }

    statusChart =
        new Chart(
            document.getElementById(
                "statusChart"
            ),
            {
                type: "pie",

                data: {

                    labels: [
                        "Won",
                        "Lost"
                    ],

                    datasets: [{
                        data: [
                            won,
                            lost
                        ],

                        backgroundColor: [
                            "#28a745",
                            "#dc3545"
                        ]
                    }]
                },

                options: {
                    responsive: true
                }
            }
        );
}

/* =========================
   SALESPERSON REVENUE
========================= */

function renderSalespersonChart(
    data
) {

    if (
        salespersonChart
    ) {

        salespersonChart.destroy();

    }

    salespersonChart =
        new Chart(
            document.getElementById(
                "salespersonChart"
            ),
            {
                type: "bar",

                data: {

                    labels:
                        Object.keys(
                            data
                        ),

                    datasets: [{
                        label:
                            "Revenue",

                        data:
                            Object.values(
                                data
                            ),

                        backgroundColor:
                            "#17a2b8"
                    }]
                },

                options: {

                    responsive: true
                }
            }
        );
}

/* =========================
   SALES TABLE
========================= */

function renderTable(data) {

    const table =
        document.getElementById(
            "salesTable"
        );

    table.innerHTML = "";

    data
        .slice(0, 20)
        .forEach(item => {

            table.innerHTML += `
            <tr>

                <td>
                    ${
                        item.sales_person ||
                        item.salesperson
                    }
                </td>

                <td>
                    ${item.customer}
                </td>

                <td>
                    ${item.industry}
                </td>

                <td class="revenue-cell">
					$${Number(item.revenue).toLocaleString()}
				</td>

                <td>
					<span class="
						${item.status === "Won"
							? "status-won"
							: "status-lost"}
					">
						${item.status}
					</span>
				</td>

            </tr>
            `;
        });
}

/* =========================
   TABS
========================= */

function showTab(
    tabId,
    button
) {

    document
        .querySelectorAll(
            ".tab-content"
        )
        .forEach(
            tab =>
                tab.classList.remove(
                    "active"
                )
        );

    document
        .querySelectorAll(
            ".tab-btn"
        )
        .forEach(
            btn =>
                btn.classList.remove(
                    "active"
                )
        );

    document
        .getElementById(
            tabId
        )
        .classList.add(
            "active"
        );

    button.classList.add(
        "active"
    );
}

/* =========================
   AI ASSISTANT
========================= */

document
.getElementById("askButton")
.addEventListener(
    "click",
    askAI
);

async function askAI() {

    const question =
        document
        .getElementById(
            "question"
        )
        .value
        .trim();

    if(!question){

        document
        .getElementById(
            "answer"
        )
        .innerHTML =
            "Please enter a question.";

        return;
    }

    const response =
        await fetch(
            AI_URL,
            {
                method:"POST",

                headers:{
                    "Content-Type":
                    "application/json"
                },

                body:
                JSON.stringify({
                    question
                })
            }
        );

    const data =
        await response.json();

    document
    .getElementById(
        "answer"
    )
    .innerHTML =
        data.answer;
}


/* =========================
   ANALYTIC AGENT
========================= */

const analyzeButton =
document.getElementById(
    "analyzeButton"
);

if (analyzeButton) {

    analyzeButton.addEventListener(
        "click",
        generateAnalysis
    );

}

async function generateAnalysis() {

    const result =
    document.getElementById(
        "analysisResult"
    );

    result.innerHTML =
    "Generating business analysis...";

    try {

        const response =
        await fetch(
            ANALYSIS_URL,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body:
                JSON.stringify({
                    question:
                    "Analyze my business performance"
                })
            }
        );

        const data =
        await response.json();

        console.log(
            "Analytics Response:",
            data
        );

        result.innerHTML =
            data.analysis;

    }
    catch(error){

        console.error(error);

        result.innerHTML =
            error.message;

    }
}