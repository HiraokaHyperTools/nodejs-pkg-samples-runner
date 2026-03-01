import { convertToMsg } from '@hiraokahypertools/pst_to_msg';
import { openPstFile } from '@hiraokahypertools/pst-extractor';
import { writeFileSync } from 'fs';

async function convertSingleMessage() {
  const pstFile = await openPstFile('example.pst', { ansiEncoding: "ms932" });

  try {
    const unnamedFolder = await pstFile.getRootFolder();
    const topFolder = await unnamedFolder.getSubFolder(0);
    const message = await topFolder.getEmail(0); // Get first message

    const msgBuffer = await convertToMsg(message, pstFile);
    writeFileSync('output.msg', msgBuffer);

    console.log('Message converted successfully!');
  } finally {
    pstFile.close();
  }
}

await convertSingleMessage();
