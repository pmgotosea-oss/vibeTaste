// Deterministic ZIP with stored UTF-8 entries. Files are small and built locally.
function crc32(bytes){
  let value=0xffffffff;
  for(const byte of bytes){
    value^=byte;
    for(let i=0;i<8;i++)value=(value>>>1)^((value&1)?0xedb88320:0);
  }
  return (~value)>>>0;
}

module.exports=function kit(files){
  const entries=[],directory=[];
  let offset=0;
  for(const [path,text] of Object.entries(files)){
    const name=Buffer.from(path), bytes=Buffer.from(text);
    const header=Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50);
    header.writeUInt16LE(20,4);
    header.writeUInt16LE(0x800,6);
    header.writeUInt16LE(33,12); // January 1, 1980
    header.writeUInt32LE(crc32(bytes),14);
    header.writeUInt32LE(bytes.length,18);
    header.writeUInt32LE(bytes.length,22);
    header.writeUInt16LE(name.length,26);
    const record=Buffer.alloc(46);
    record.writeUInt32LE(0x02014b50);
    record.writeUInt16LE(20,4);
    header.copy(record,6,4);
    record.writeUInt32LE(offset,42);
    entries.push(header,name,bytes);
    directory.push(record,name);
    offset+=header.length+name.length+bytes.length;
  }
  const index=Buffer.concat(directory);
  const end=Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(directory.length/2,8);
  end.writeUInt16LE(directory.length/2,10);
  end.writeUInt32LE(index.length,12);
  end.writeUInt32LE(offset,16);
  return Buffer.concat([...entries,index,end]);
};
