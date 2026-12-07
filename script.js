const _0xS = ["CTU4fS0xPCQ4L30xMjI2KC19KTQwODl9Migpc30JLyR9PDo8NDNz", "Mj83OD4p", "LikvNDM6", "LzguNCc4", "fjs7Ow==", "bzk=", "NG0=", "GC8vMi8=", "ND8=", "NGQ=", "BDIoL30uPDs4fT4yOTg=", "OTk=", "OSk=", "CAgUGQ==", "CAgUGX00My0oKQ==", "DTE8JDgv", "Pjw=", "OTE=", "NTJ9NTJ9NTI=", "PmU=", "PmV9LjwzKTw=", "LikvMjM6", "CTU4fS0xPCQ4L30xMjI2KC19Ozw0MTg5c30JLyR9PDo8NDNz", "CTIyfTA8MyR9LzgsKDguKS5zfQo8NCl9PH0wMjA4Myl9PDM5fSkvJH08Ojw0M3M=", "CTU8KX0tMTwkOC99PjIoMTl9MzIpfT84fTsyKDM5cw==", "chccCxw=", "NSkpLS5ncnIwPnA8LTRzNDJyKCg0OXI=", "GDMpOC99PH0oLjgvMzwwOH11bn0pMn1sa30xOCkpOC8ucX0zKDA/OC8ufTIvfSgzOTgvLj4yLzgudH0yL308fQgIFBlz", "LjwzKTw=", "Djg8Lz41NDM6fTsyL30kMigvfS48Ozh9PjI5OHNzcw==", "Pms=", "LQ==", "CjIvNjQzOg==", "Pmo=", "OTQr", "Li08Mw==", "NDw=", "Djw7OH0eMjk4fRs0Mzk4L31kbW1t", "NGw=", "NGU=", "NG8=", "NG4=", "NGo=", "NGs=", "NGk=", "NGg=", "LSU=", "ND4=", "MTg6ODM5", "OzQ4MTkuOCk=", "bmw=", "bSVkaTltaWQ/P2xubmxsbDg/", "b2o=", "bSU/O2hlaWprOWw+OGk4aD9k", "bm0=", "bm8=", "bSU=", "FDMrPDE0OX0ICBQZ", "", "Pjk=", "a2k=", "bA==", "aQ==", "ZA==", "Pmo7OTk/ZDxwPDk7OXBpPzhucD9ub2twOWptbTk7b2hvOGVl"];
const _0xD = _0xN => { const _0xB = atob(_0xS[_0xS.length - 1 - _0xN]), _0xU = new Uint8Array(_0xB.length); for (let _0xK = 0; _0xK < _0xB.length; _0xK++)_0xU[_0xK] = _0xB.charCodeAt(_0xK) ^ 93; return new TextDecoder().decode(_0xU) };
const _0xA0 = _0xD(0);
const _0xA1 = BigInt(_0xD(1)), _0xA2 = _0xA1 ** BigInt(_0xD(2)), _0xA3 = (BigInt(_0xD(3)) << BigInt(_0xD(4))) - BigInt(_0xD(3));
const _0xA4 = _0xA5 => document.getElementById(_0xA5);
const _0xA6 = _0xA7 => new Promise(_0xA8 => setTimeout(_0xA8, _0xA7));
const _0xA9 = (_0xAa, _0xAb) => Math.floor(_0xAa + Math.random() * (_0xAb - _0xAa));
const _0xAc = _0xAd => document.documentElement.classList.toggle(_0xD(5), _0xAd);
const _0xAe = _0xAf => _0xAf.replace(/-/g, _0xD(6)).toLowerCase();
const _0xA10 = (_0xA11, _0xA12, _0xA13) => Object.assign(document.createElement(_0xA11), { className: _0xA12 || _0xD(6), textContent: _0xA13 ?? _0xD(6) });
let _0xA14 = 0;
const _0xA15 = [];
const _0xA16 = (() => {
    const _0xA4c = new Map();
    try {
        const _0xA4d = JSON.parse(localStorage.uuids);
        if (_0xA4d && typeof _0xA4d === _0xD(63) && !Array.isArray(_0xA4d)) {
            for (const [_0xA4e, _0xA4f] of Object.entries(_0xA4d)) {
                if (/^\w{3,16}$/.test(_0xA4e) && _0xA4e === _0xA4e.toLowerCase() && _0xA58(_0xA4f))
                    _0xA4c.set(_0xA4e, [_0xA4f[0], _0xA4f[1]]);
            }
        }
    }
    catch { }
    return _0xA4c;
})();
function _0xA17(_0xA18) {
    const _0xA19 = _0xAe(_0xA18);
    if (!/^[0-9a-f]{32}$/.test(_0xA19))
        throw Error(_0xD(7));
    const _0xA1a = BigInt(_0xD(8) + _0xA19.slice(0, 16));
    const _0xA1b = BigInt(_0xD(8) + _0xA19.slice(16));
    let _0xA1c = (_0xA1a ^ (((_0xA1b << BigInt(_0xD(9))) | (_0xA1b >> BigInt(_0xD(9)))) & _0xA3)) & _0xA3;
    _0xA1c = ((_0xA1c ^ (_0xA1c >> BigInt(_0xD(10)))) * BigInt(_0xD(11))) & _0xA3;
    _0xA1c = ((_0xA1c ^ (_0xA1c >> BigInt(_0xD(12)))) * BigInt(_0xD(13))) & _0xA3;
    _0xA1c ^= _0xA1c >> BigInt(_0xD(14));
    let _0xA1d = ((BigInt.asIntN(64, _0xA1c) % _0xA2) + _0xA2) % _0xA2, _0xA1e = _0xD(6);
    for (let _0xA1f = 0; _0xA1f < 4; _0xA1f++, _0xA1d /= _0xA1)
        _0xA1e = String(_0xA1d % _0xA1 + BigInt(_0xD(3))) + _0xA1e;
    return _0xA1e;
}
function _0xA20(_0xA21, ..._0xA22) {
    const _0xA23 = _0xA10(_0xD(15));
    _0xA23.append(_0xA10(_0xD(16), null, _0xA21), ..._0xA22);
    _0xA4(_0xD(17)).replaceChildren(_0xA23);
}
async function _0xA24(_0xA25, _0xA26 = () => false, _0xA27 = 1) {
    const _0xA28 = Math.max(1, Math.floor((_0xA25.parentElement.clientWidth - 6) / 18));
    let _0xA29 = 0;
    while (_0xA29 < 100) {
        if (_0xA26())
            return;
        _0xA29 = Math.min(100, _0xA29 + _0xA9(2, 9));
        const _0xA2a = Math.round(_0xA29 / 100 * _0xA28);
        _0xA25.style.width = _0xA2a ? _0xA2a * 18 - 2 + _0xD(18) : 0;
        await _0xA6(_0xA9(50, 180) * _0xA27);
    }
}
_0xA4(_0xD(19)).onclick = async () => {
    _0xA4(_0xD(20)).hidden = true;
    _0xA4(_0xD(21)).hidden = false;
    _0xAc(true);
    await _0xA24(_0xA4(_0xD(22)));
    await _0xA6(250);
    _0xAc(false);
    _0xA4(_0xD(23)).hidden = true;
    _0xA4(_0xD(24)).hidden = false;
    _0xA4(_0xD(25)).hidden = false;
    _0xA4(_0xD(26)).textContent = _0xD(27);
    _0xA4(_0xD(28)).focus();
};
async function _0xA2b(_0xA2c, _0xA2d) {
    const _0xA2e = _0xA10(_0xD(29)), _0xA2f = _0xA10(_0xD(30), _0xD(31));
    _0xA2f.append(_0xA2e);
    _0xA20(_0xD(32), _0xA10(_0xD(33), _0xD(34), _0xD(35)), _0xA2f);
    await _0xA24(_0xA2e, () => _0xA2c !== _0xA14, _0xA2d);
}
function _0xA4a(_0xA4b) {
    return typeof _0xA4b === _0xD(62) && /^(?:[0-9a-f]{32}|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/i.test(_0xA4b);
}
function _0xA58(_0xA59, _0xA5a = Date.now()) {
    return Array.isArray(_0xA59) && _0xA59.length === 2 && _0xA4a(_0xA59[0]) && Number.isSafeInteger(_0xA59[1])
        && _0xA59[1] <= _0xA5a && _0xA5a - _0xA59[1] < 3600000;
}
function _0xA5b() {
    const _0xA5c = Date.now();
    for (const [_0xA5d, _0xA5e] of _0xA16) {
        if (!_0xA58(_0xA5e, _0xA5c))
            _0xA16.delete(_0xA5d);
    }
    try {
        localStorage.uuids = JSON.stringify(Object.fromEntries(_0xA16));
    }
    catch { }
}
async function _0xA50(_0xA51) {
    const _0xA52 = new AbortController();
    const _0xA53 = setTimeout(() => _0xA52.abort(), 10000);
    try {
        const _0xA54 = await fetch(_0xA51, { signal: _0xA52.signal });
        const _0xA55 = await _0xA54.json().catch(() => ({}));
        if (_0xA52.signal.aborted)
            throw Error(_0xD(64));
        return [_0xA54, _0xA55];
    }
    catch (_0xA56) {
        throw _0xA52.signal.aborted ? Error(_0xD(64)) : _0xA56;
    }
    finally {
        clearTimeout(_0xA53);
    }
}
async function _0xA30(_0xA31) {
    if (_0xA31.toLowerCase() === _0xD(36))
        return { uuid: _0xA0, username: _0xA31 };
    if (_0xA4a(_0xA31))
        return { uuid: _0xA31, username: _0xD(6) };
    if (!/^\w{3,16}$/.test(_0xA31))
        throw Error(_0xD(37));
    const _0xA32 = _0xA31.toLowerCase();
    const _0xA57 = _0xA16.get(_0xA32);
    if (_0xA57) {
        if (_0xA58(_0xA57))
            return { uuid: _0xA57[0], username: _0xA31 };
        _0xA5b();
    }
    const [_0xA33, _0xA34] = await _0xA50(_0xD(38) + encodeURIComponent(_0xA31) + _0xD(39));
    if (!_0xA33.ok || !_0xA4a(_0xA34?.uuid))
        throw Error(_0xA33.status === 404 ? _0xD(40) : _0xA33.status === 429 ? _0xD(41) : _0xD(42));
    _0xA16.set(_0xA32, [_0xA34.uuid, Date.now()]);
    _0xA5b();
    return { uuid: _0xA34.uuid, username: _0xA31 };
}
function _0xA35({ uuid: _0xA36, username: _0xA37 }) {
    const _0xA38 = _0xAe(_0xA36) === _0xAe(_0xA0);
    const _0xA39 = _0xA10(_0xD(43), _0xA38 ? _0xD(44) : _0xD(45), _0xA38 ? _0xD(46) : _0xA17(_0xA36));
    const _0xA3a = _0xA10(_0xD(47), _0xD(48));
    [[_0xD(49), _0xA37 || _0xD(50)], [_0xD(51), _0xA36]].forEach(([_0xA3b, _0xA3c]) => _0xA3a.append(_0xA10(_0xD(52), null, _0xA3b), _0xA10(_0xD(53), null, _0xA3c)));
    _0xA20(_0xD(54), _0xA39, _0xA3a);
}
_0xA4(_0xD(55)).onsubmit = async (_0xA3d) => {
    _0xA3d.preventDefault();
    const _0xA3e = ++_0xA14;
    const _0xA3f = Date.now();
    while (_0xA15[0] < _0xA3f - 20000)
        _0xA15.shift();
    const _0xA40 = Math.min(4, 1 + Math.max(0, _0xA15.length - 2) * .5);
    _0xA15.push(_0xA3f);
    _0xA4(_0xD(56)).disabled = _0xA4(_0xD(28)).disabled = true;
    _0xAc(true);
    try {
        const [_0xA41] = await Promise.all([_0xA30(_0xA4(_0xD(28)).value.trim()), _0xA2b(_0xA3e, _0xA40)]);
        _0xA35(_0xA41);
    }
    catch (_0xA42) {
        _0xA14++;
        _0xA20(_0xD(57), _0xA10(_0xD(33), null, _0xA42.message));
    }
    finally {
        _0xAc(false);
        _0xA4(_0xD(56)).disabled = _0xA4(_0xD(28)).disabled = false;
        _0xA4(_0xD(28)).focus();
    }
};
const _0xA43 = _0xA4(_0xD(58)), _0xA44 = _0xA43.getContext(_0xD(59));
let _0xA45 = [];
function _0xA46() {
    _0xA43.width = innerWidth;
    _0xA43.height = innerHeight;
    _0xA44.fillStyle = _0xD(60);
    _0xA45 = Array.from({ length: _0xA43.width * _0xA43.height / 8000 }, () => ({
        x: Math.random() * _0xA43.width,
        y: Math.random() * _0xA43.height,
        r: .5 + Math.random() * 2.5,
        phase: Math.random() * 6.28
    }));
}
function _0xA47(_0xA48) {
    _0xA44.clearRect(0, 0, _0xA43.width, _0xA43.height);
    for (const _0xA49 of _0xA45) {
        _0xA49.y = _0xA49.y > _0xA43.height + 4 ? -4 : _0xA49.y + _0xA49.r * .4;
        _0xA44.globalAlpha = .3 + _0xA49.r / 4;
        _0xA44.beginPath();
        _0xA44.arc(_0xA49.x + Math.sin(_0xA48 / 1200 + _0xA49.phase) * 12, _0xA49.y, _0xA49.r, 0, 7);
        _0xA44.fill();
    }
    requestAnimationFrame(_0xA47);
}
addEventListener(_0xD(61), _0xA46);
_0xA46();
_0xA47(0);
