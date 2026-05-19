/*
========================================
ELEMENTS
========================================
*/

const batchContainer =
    document.getElementById("batchContainer");

const searchInput =
    document.getElementById("searchInput");

/*
========================================
INIT
========================================
*/

init();

async function init() {

    showLoader();

    const batches = await getAllBatches();

    console.log("BATCHES:", batches);

    window.allBatches = batches || [];

    renderBatches(window.allBatches);
}

/*
========================================
SEARCH
========================================
*/

searchInput.addEventListener(
    "input",
    handleSearch
);

function handleSearch() {

    const query =
        searchInput.value
        .trim()
        .toLowerCase();

    // EMPTY QUERY

    if (!query) {

        renderBatches(window.allBatches);

        return;
    }

    /*
    ========================================
    FILTER
    ========================================
    */

    const filtered =
        window.allBatches.filter(batch => {

            const name =
                (batch.name || "")
                .toLowerCase();

            const teacher =
                (batch.teacher || "")
                .toLowerCase();

            const subject =
                (batch.subject || "")
                .toLowerCase();

            return (

                name.includes(query) ||

                teacher.includes(query) ||

                subject.includes(query)
            );
        });

    renderBatches(filtered);
}

/*
========================================
RENDER
========================================
*/

function renderBatches(batches) {

    batchContainer.innerHTML = "";

    // EMPTY

    if (!batches || batches.length === 0) {

        batchContainer.innerHTML = `
            <div class="empty">
                No batches found
            </div>
        `;

        return;
    }

    /*
    ========================================
    LOOP
    ========================================
    */

    batches.forEach(batch => {

        /*
        ========================================
        SAFE VALUES
        ========================================
        */

        const batchId =
            batch._id ||
            batch.id ||
            "";

        const title =
            batch.name ||
            "Untitled Batch";

        const teacher =
            batch.teacher ||
            "Unknown Teacher";

        const subject =
            batch.subject ||
            "Subject";

        const image =
            batch.thumbnail ||
            batch.image ||
            "https://placehold.co/600x400?text=Batch";

        /*
        ========================================
        CARD
        ========================================
        */

        const card =
            document.createElement("div");

        card.className = "batch-card";

        card.innerHTML = `

            <img src="${image}" alt="${title}">

            <div class="batch-content">

                <h2 class="batch-title">
                    ${title}
                </h2>

                <p class="batch-teacher">
                    ${teacher}
                </p>

                <p class="batch-subject">
                    ${subject}
                </p>

            </div>
        `;

        /*
        ========================================
        CLICK
        ========================================
        */

        card.addEventListener("click", () => {

            openBatch(batchId);
        });

        batchContainer.appendChild(card);
    });
}

/*
========================================
OPEN BATCH
========================================
*/

function openBatch(batchId) {

    if (!batchId) return;

    window.location.href =
        `subjects.html?batchId=${batchId}`;
}

/*
========================================
LOADER
========================================
*/

function showLoader() {

    batchContainer.innerHTML = `

        <div class="empty">
            Loading batches...
        </div>

    `;
}