//@hand-edited
import fs from 'fs';
import MsgReader from '@kenjiuno/msgreader'
const msgFilePath = "data/test.msg";

  const msgFileBuffer = fs.readFileSync(msgFilePath)
  const testMsg = new MsgReader.default(msgFileBuffer)
  const testMsgInfo = testMsg.getFileData()

  for (const att of testMsgInfo.attachments) {
    const attachment = testMsg.getAttachment(att);
    console.log(attachment.fileName);

    // fs.writeFileSync("save-" + attachment.fileName, attachment.content);

    // Node.js ≧ v0.1.90
    // Buffer.from(attachment.content).toString('base64')

    // Node.js ≧ v25
    // attachment.content.toBase64()
}
