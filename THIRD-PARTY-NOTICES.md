# Third-party software

See licenses.txt for bundled licenses. The browser assets incorporate unmodified third-party packages combined into a minified bundle. Source entry of that bundle:

```js
export * from 'mediabunny'
export {registerMp3Encoder} from '@mediabunny/mp3-encoder'
export {zipSync,unzipSync,strToU8,strFromU8} from 'fflate'
export {jsPDF} from 'jspdf'
```

Package source distributions (versions used in the original build):
- Mediabunny 1.66.8, MPL-2.0: https://www.npmjs.com/package/mediabunny/v/1.66.8
- Mediabunny MP3 encoder 1.66.8, MPL-2.0: https://www.npmjs.com/package/@mediabunny/mp3-encoder/v/1.66.8
- Mediabunny source repository: https://github.com/Vanilagy/mediabunny
- fflate 0.8.4, MIT: https://www.npmjs.com/package/fflate/v/0.8.4
- jsPDF 4.2.1, MIT: https://www.npmjs.com/package/jspdf/v/4.2.1
- PDF.js 4.10.38, Apache-2.0: https://www.npmjs.com/package/pdfjs-dist/v/4.10.38

The fonts are distributed under their respective licenses included in licenses.txt. The decorative image was supplied by the site owner.

The portable copy does not modify the original library code; it only adds deployment documentation and the .nojekyll marker.

## MOD conversion
@ffmpeg/core 0.12.10 (GPL-2.0-or-later, see FFmpeg-GPL.txt). Project and build scripts: https://github.com/ffmpegwasm/ffmpeg.wasm . Distribution: https://www.npmjs.com/package/@ffmpeg/core/v/0.12.10 . The two mod-core-* parts concatenate in numerical order to form the unmodified UMD ffmpeg-core.wasm.
