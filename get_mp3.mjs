import { ZingMp3 } from "zingmp3-api-full";

async function run() {
    try {
        const info = await ZingMp3.getSong("ZWADZB70");
        console.log(JSON.stringify(info, null, 2));
    } catch (e) {
        console.error(e);
    }
}
run();
