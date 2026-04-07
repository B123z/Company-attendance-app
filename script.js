document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("video");
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");
    const captureBtn = document.getElementById("capture");
    const output = document.getElementById("output");
    
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            video.srcObject = stream;
        })
        .catch(err => {
            alert("Camera access denied or not available.");
        });

    captureBtn.addEventListener("click", () => {
        const time = new Date().toLocaleString();
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0);

        const imageData = canvas.toDataURL("image/png");
        const dept = document.getElementById("dept_select").value;
        const work = document.querySelector('input[name="work"]:checked')?.parentElement.textContent || "Not selected";

        output.innerHTML = "Getting location...";

        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            fetch(`https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lon}&key=YOUR_API_KEY`)
                .then(res => res.json())
                .then(data => {
                    const address = data.results.length > 0 ? data.results[0].formatted : "Address not found";

                    output.innerHTML = `
                        <p><strong>Department:</strong> ${dept}</p>
                        <p><strong>Work:</strong> ${work}</p>
                        <p><strong>Location:</strong> ${address}</p>
                        <p><strong>Latitude:</strong> ${lat.toFixed(5)}</p>
                        <p><strong>Longitude:</strong> ${lon.toFixed(5)}</p>
                        <p><strong>Time:</strong> ${time}</p>
                    `;
                });

        }, (error) => {
            output.innerHTML = "Location access denied ❌";
        });
    });
});