const age = require('../functions/age.js');


describe('Age', () => {
    describe('each age has a group', () => {
        test('1 has to be дитинство', () => {
            expect(age(1)).toBe('Дитинство')
        })
        test('30 has to be молодість', () => {
            expect(age(30)).toBe('Молодість')
        })
        test('54 has to be зрілість', () => {
            expect(age(54)).toBe('Зрілість')
        })
        test('66 has to be старість', () => {
            expect(age(66)).toBe('Старість')
        })
        test('90 has to be довголіття', () => {
            expect(age(90)).toBe('Довголіття')
        })
        test('рекорд has to be 100', () => {
            expect('Рекорд').toEqual(age(100))
        })
        test('120 has to be рекорд', () => {
            expect(age(120)).toBe('Рекорд')
        })
    });

    describe('there are no people under 0 or over 122', () => {
        test('-0.00001 has to be null', () => {
            expect(age(-0.00001)).toBeNull()
        })
        test('-2 has to be null', () => {
            expect(age(-2)).toBeNull()
        })
        test('122.01 has to be null', () => {
            expect(age(122.01)).toBeNull()
        })
        test('160 has to be null', () => {
            expect(age(160)).toBeNull()
        })
    });
}
)
