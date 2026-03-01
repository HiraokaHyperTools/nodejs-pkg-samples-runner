//@hand-edited
import fs from 'node:fs';
import { openPst, type IPSTFile } from '@hiraokahypertools/pst-extractor';

async function openPstWithFile(file: File): Promise<IPSTFile> {
  return await openPst(
    {
      readFile: async (buffer: ArrayBuffer, offset: number, length: number, position: number): Promise<number> => {
        const blob = file.slice(position, position + length);
        const arrayBuffer = await blob.arrayBuffer();
        const srcArray = new Uint8Array(arrayBuffer);
        const destArray = new Uint8Array(buffer);
        destArray.set(srcArray, offset);
        return destArray.byteLength;
      },
      close: async (): Promise<void> => {

      }
    }
  );
}

await openPstWithFile(new File([fs.readFileSync("path/to/file.pst")], "file.pst"));