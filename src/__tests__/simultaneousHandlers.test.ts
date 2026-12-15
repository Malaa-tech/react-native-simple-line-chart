import type {SimultaneousHandlers} from '../simultaneousHandlers';

// what JS callers, or callers with an `any`, can still pass
const untyped = (value: unknown) => value as SimultaneousHandlers;

const single = untyped({handlerTag: 1, gestureRelations: {}});
const composed = untyped({handlerTags: [1, 2]});
const ref = untyped({current: null});
const v2Gesture = untyped({handlerTag: 3, handlers: {}});

describe('getValidSimultaneousHandlers', () => {
    let getValid: (handlers: SimultaneousHandlers) => SimultaneousHandlers;
    let warn: jest.SpyInstance;

    beforeEach(() => {
        // the warning fires once per module instance
        jest.resetModules();
        getValid =
            require('../simultaneousHandlers').getValidSimultaneousHandlers;
        warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => warn.mockRestore());

    it('returns v3 gestures unchanged', () => {
        const list = untyped([single, composed]);

        expect(getValid(single)).toBe(single);
        expect(getValid(composed)).toBe(composed);
        expect(getValid(list)).toBe(list);
        expect(getValid(undefined)).toBeUndefined();
        expect(warn).not.toHaveBeenCalled();
    });

    it('ignores refs and v2 gestures, warning once', () => {
        expect(getValid(ref)).toBeUndefined();
        expect(getValid(v2Gesture)).toBeUndefined();
        expect(warn).toHaveBeenCalledTimes(1);
    });

    it('keeps the valid gestures of a mixed array', () => {
        expect(getValid(untyped([ref, single]))).toEqual([single]);
    });
});
