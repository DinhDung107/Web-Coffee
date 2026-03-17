import { ZingMp3 } from "zingmp3-api-full";
import fs from "fs";
import https from "https";

async function run() {
    try {
        const info = await ZingMp3.getSong("ZWADZB70");
        const url = info.data["128"];
        if (url === "VIP") {
            console.error("This is a VIP song, cannot download directly.");
            return;
        }
        console.log("Fetching:", url);
        
        const response = await fetch(url, {
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
            }
        });
        
        if (!response.ok) {
            throw new Error(`unexpected response ${response.statusText}`);
        }
        
        const buffer = await response.arrayBuffer();
        fs.writeFileSync("public/saigon_dep_lam.mp3", Buffer.from(buffer));
        console.log("Download complete, size:", buffer.byteLength);
    } catch (e) {
        console.error("Error downloading:", e);
    }
}
run();
