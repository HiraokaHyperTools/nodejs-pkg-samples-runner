//@hand-edited
import { MsgReader } from "@kenjiuno/msgreader-web-ng";

import fs from 'node:fs';
const arrayBuffer = fs.readFileSync("test.msg");
const ansiEncoding = "latin1";
const includeRawProps = true;

const testMsg = new MsgReader(arrayBuffer);
testMsg.parserConfig = {
    ansiEncoding: ansiEncoding,
    includeRawProps: includeRawProps,
};
const testMsgInfo = testMsg.getFileData();
// ...