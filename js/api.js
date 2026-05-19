/*
========================================
GLOBAL STATE
========================================
*/

window.allBatches = [];

/*
========================================
FETCH JSON
========================================
*/

async function fetchJSON(url, options = {}) {

    try {

        const response = await fetch(url, options);

        if (!response.ok) {

            throw new Error(
                `HTTP Error: ${response.status}`
            );
        }

        return await response.json();

    } catch (error) {

        console.error("API ERROR:", error);

        return null;
    }
}

/*
========================================
GET ALL BATCHES
========================================
*/

async function getAllBatches() {

    const data = await fetchJSON(
        CONFIG.BATCHES_URL
    );

    if (!data) return [];

    return data;
}

/*
========================================
GET BATCH DETAILS
========================================
*/

async function getBatchDetails(batchId) {

    const url =
        `${CONFIG.API_BASE}/v3/batches/${batchId}/details`;

    const data = await fetchJSON(url, {

        method: "GET",

        headers: CONFIG.HEADERS

    });

    return data;
}

/*
========================================
GET TODAY SCHEDULE
========================================
*/

async function getBatchSchedule(batchId) {

    const url =
        `${CONFIG.API_BASE}/v1/batches/${batchId}/todays-schedule`;

    const data = await fetchJSON(url, {

        method: "GET",

        headers: CONFIG.HEADERS

    });

    return data;
}

/*
========================================
GET CHAPTER VIDEOS
========================================
*/

async function getChapterVideos(chapterId, page = 1) {

    const url =
        `${CONFIG.API_BASE}/v1/videos?page=${page}&contentType=videos&tag=${chapterId}`;

    const data = await fetchJSON(url, {

        method: "GET",

        headers: CONFIG.HEADERS

    });

    return data;
}

/*
========================================
GET NOTES
========================================
*/

async function getChapterNotes(chapterId, page = 1) {

    const url =
        `${CONFIG.API_BASE}/v1/notes?page=${page}&tag=${chapterId}`;

    const data = await fetchJSON(url, {

        method: "GET",

        headers: CONFIG.HEADERS

    });

    return data;
}