"""Execute Lua tests with a system Lua 5.4 library in the build environment.
Does not assert that the game client is Lua 5.4; implementation uses 5.1 syntax.
"""
import ctypes, ctypes.util, pathlib
lib=ctypes.CDLL(ctypes.util.find_library('lua5.4') or 'liblua5.4.so.0')
lib.luaL_newstate.restype=ctypes.c_void_p
lib.luaL_openlibs.argtypes=[ctypes.c_void_p]
lib.luaL_loadfilex.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_char_p]
lib.lua_pcallk.argtypes=[ctypes.c_void_p,ctypes.c_int,ctypes.c_int,ctypes.c_int,ctypes.c_longlong,ctypes.c_void_p]
lib.lua_tolstring.argtypes=[ctypes.c_void_p,ctypes.c_int,ctypes.c_void_p];lib.lua_tolstring.restype=ctypes.c_char_p
lib.lua_close.argtypes=[ctypes.c_void_p]
def run(path):
    state=lib.luaL_newstate(); lib.luaL_openlibs(state)
    try:
        rc=lib.luaL_loadfilex(state,str(path).encode(),None) or lib.lua_pcallk(state,0,0,0,0,None)
        if rc: raise RuntimeError(lib.lua_tolstring(state,-1,None).decode())
    finally: lib.lua_close(state)
if __name__=='__main__':
    run('tests/test_engine.lua');run('tests/test_client.lua')
