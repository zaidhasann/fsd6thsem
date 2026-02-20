function getRemoteData() {
    return fetch("https://dummyjson.com/products")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }
            return response.json();
        })
        .then(jsondata => {
            return jsondata;
        })
        .catch(error => {
            console.error("API Error:", error.message);
            return { error: "Unable to fetch data" };
        });
}

module.exports = getRemoteData;