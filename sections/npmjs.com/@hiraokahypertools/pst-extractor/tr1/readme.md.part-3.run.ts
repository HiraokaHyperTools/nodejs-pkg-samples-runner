//@hand-edited
import { Consts, PSTAttachment, type IPSTFolder } from '@hiraokahypertools/pst-extractor';

import { openPstFile } from '@hiraokahypertools/pst-extractor';
const pstFile = await openPstFile("path/to/file.pst");

async function traverseFolder(folder: IPSTFolder) {
    console.log(folder.displayName);

    const messages = await folder.getEmails();
    for (const message of messages) {
        console.log(message.messageClass, message.displayName);

        const recipients = await message.getRecipients();
        for (const recipient of recipients) {
            if (recipient.recipientType == Consts.MAPI_TO) { }
            if (recipient.recipientType == Consts.MAPI_CC) { }
            if (recipient.recipientType == Consts.MAPI_BCC) { }

            console.log(
                recipient.addrType, // "EX", "SMTP"
                recipient.emailAddress,
                recipient.displayName
            );
        }

        const attachments = await message.getAttachments();
        for (const att of attachments) {
            console.log(
                att.attachMethod,
                att.displayName,
                att.filename
            );

            if (att.attachMethod === PSTAttachment.ATTACHMENT_METHOD_BY_VALUE) {
                console.log(att.fileData);
            }

            if (att.attachMethod === PSTAttachment.ATTACHMENT_METHOD_EMBEDDED) {
                const embeddedMessage = await att.getEmbeddedPSTMessage();
                console.log(embeddedMessage);
            }
        }
    }

    const subFolders = await folder.getSubFolders();
    for (const subFolder of subFolders) {
        await traverseFolder(subFolder);
    }
}

const rootFolder = await pstFile.getRootFolder();
traverseFolder(rootFolder);