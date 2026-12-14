const assert = require('node:assert/strict');
const { test } = require('node:test');
const Playlist = require('../models/playlist-model');
const controller = require('../controllers/playlist-controller');

function response() {
    return {
        statusCode: 200,
        status(code) { this.statusCode = code; return this; },
        json(body) { this.body = body; return this; }
    };
}

for (const name of Object.keys(controller)) {
    test(`${name} completes using promise-based Mongoose operations`, async (t) => {
        const playlist = { _id: '507f1f77bcf86cd799439011', name: 'Test', songs: [] };
        playlist.save = t.mock.fn(async () => playlist);
        for (const method of ['findOne', 'find', 'deleteOne']) {
            t.mock.method(Playlist, method, async (...args) => {
                assert.equal(args.some(arg => typeof arg === 'function'), false);
                if (method === 'find') return [playlist];
                if (method === 'deleteOne') return { acknowledged: true, deletedCount: 1 };
                return playlist;
            });
        }
        t.mock.method(Playlist.prototype, 'save', async function () { return this; });
        const res = response();
        await controller[name]({
            params: { id: playlist._id },
            body: { name: 'Updated', songs: [] }
        }, res);
        assert.equal(res.statusCode, name === 'createPlaylist' ? 201 : 200);
        assert.equal(res.body.success, true);
        if (name === 'getPlaylistPairs') {
            assert.deepEqual(res.body.idNamePairs, [{ _id: playlist._id, name: 'Test' }]);
        }
        if (name === 'updatePlaylist') {
            assert.equal(playlist.name, 'Updated');
            assert.equal(playlist.save.mock.callCount(), 1);
        }
    });
}

test('invalid IDs are reported rather than leaving requests pending', async (t) => {
    const log = t.mock.method(console, 'error', () => {});
    const res = response();
    await controller.getPlaylistById({ params: { id: 'invalid' } }, res);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
    assert.equal(log.mock.callCount(), 1);
});

test('updating a missing playlist returns 404', async (t) => {
    t.mock.method(Playlist, 'findOne', async () => null);
    const res = response();
    await controller.updatePlaylist({ params: { id: 'missing' }, body: { name: 'Test' } }, res);
    assert.equal(res.statusCode, 404);
});
