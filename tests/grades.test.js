const { calculerMoyenne, estAdmis, getMention } = require('../src/utils/grades');

describe('Gestion des notes', () => {
    describe('calculerMoyenne', () => {
        test('calculerMoyenne([10,20]) retourne 15', () => {
            expect(calculerMoyenne([10, 20])).toBe(15);
        });

        test('calculerMoyenne([]) retourne 0', () => {
            expect(calculerMoyenne([])).toBe(0);
        });
    });

    describe('estAdmis', () => {
        test('estAdmis(10) retourne true', () => {
            expect(estAdmis(10)).toBe(true);
        });

        test('estAdmis(9) retourne false', () => {
            expect(estAdmis(9)).toBe(false);
        });
    });

    describe('getMention', () => {
        test('getMention(16) retourne "Très bien"', () => {
            expect(getMention(16)).toBe('Très bien');
        });

        test('getMention(14) retourne "Bien"', () => {
            expect(getMention(14)).toBe('Bien');
        });

        test('getMention(12) retourne "Assez bien"', () => {
            expect(getMention(12)).toBe('Assez bien');
        });

        test('getMention(10) retourne "Passable"', () => {
            expect(getMention(10)).toBe('Passable');
        });

        test('getMention(8) retourne "Refusé"', () => {
            expect(getMention(8)).toBe('Refusé');
        });
    });
});
