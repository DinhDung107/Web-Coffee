import { ZingMp3 } from "zingmp3-api-full";

async function run() {
    try {
        const info = await ZingMp3.getSong("ZWADZB70");
        console.log(info.data["128"]);
    } catch (e) {
        console.error(e);
    }
}
run();
