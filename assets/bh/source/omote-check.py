"""Verify the saved Omote.blend against both source and output streams."""
import gzip
from pathlib import Path
import struct
import sys
import bpy
import numpy as np


def cages(folder):
    for name in ('bartender','kanpai','chef'):
        packet=gzip.decompress((folder/(name+'.bin')).read_bytes())
        if name=='chef':
            offset=8+struct.unpack_from('<I',packet,4)[0]
            yield packet[8:offset],['Hotaru']
            yield packet[offset:],['Kaede']
        else:
            yield packet,['Bar'] if name=='bartender' else ['Kei','Nao']


def check_bind(obj,match):
    keys=obj.data.shape_keys.key_blocks
    assert len(keys)==(8 if obj.name in ('Nao','Kaede') else 9)
    assert not obj.data.validate(verbose=False)
    assert len(obj.data.vertices)==2365
    obj.modifiers[0].show_viewport=False
    def read():
        geo=obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
        xyz=np.empty((2365,3),dtype='f')
        geo.vertices.foreach_get('co',xyz.ravel())
        return xyz[:,[0,2,1]]*np.array([1000.,1000.,-1000.])
    neutral=read()
    assert abs(neutral-match).max()<.053
    bases=[key.value for key in keys]
    for key in keys[4:]:
        assert key.value==1.
        key.value=0.
        assert (np.linalg.norm(neutral-read(),axis=1)>.075).sum()>10
        key.value=1.
    for index in (2,3):
        keys[index].value=1.
        full=read()
        assert (np.linalg.norm(full-neutral,axis=1)>1.).sum()>10
        keys[index].value=.5
        assert abs(read()-(full+neutral)*.5).max()<.001
        keys[index].value=bases[index]


src,dest=(Path(x).resolve() for x in sys.argv[sys.argv.index('--')+1:])
for (a,roles),(b,_) in zip(cages(src),cages(dest),strict=True):
    n=struct.unpack_from('<H',a,12)[0]
    assert a[:16]==b[:16] and a[16+16*n:]==b[16+16*n:]
    prev,out=[np.frombuffer(raw,'u1',16*n,16).reshape(n,16) for raw in (a,b)]
    assert np.array_equal(prev[:,9:],out[:,9:])
    changed=np.any(out!=prev,axis=1)
    assert not changed[prev[:,10]!=10].any()
    for role in roles:
        sel=np.flatnonzero((out[:,10]==10)&(out[:,9]//16==int(role=='Nao')))
        assert len(sel)==2376 and not changed[sel[2365:]].any()
        sel=sel[:2365]
        p=out[sel,:6].copy().view('<i2')/12.
        if role=='Nao':
            p=((p-[2255.,764.,975.])/[-1.,.93,1.]+[0.,764.,25.])[:,::-1]
        if role=='Kei':
            p=(p-[1353.,764.,940.]+[0.,764.,25.])[:,::-1]
        check_bind(bpy.data.objects[role],p-[0.,1508.,99.])
        chart=changed[sel].reshape(43,55)
        assert not chart[15:21,14:24].any()
        assert not chart[15:21,31:41].any()
        assert not chart[29:32,21:34].any()
        print(role,int(chart.sum()),'packed changes; lid, lip, index and rig bytes preserved')
