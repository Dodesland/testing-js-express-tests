const { isPresent, countAbsences, canTakeExam } = require('../src/utils/attendance');

describe('Gestion des absences', () => {
    describe('isPresent', () => {
        test('present retourne true', () => {
            expect(isPresent('present')).toBe(true);
        });

        test('absent retourne false', () => {
            expect(isPresent('absent')).toBe(false);
        });
    });

    describe('countAbsences', () => {
        test('2 absences retourne 2', () => {
            const attendances = ['present', 'absent', 'present', 'absent'];
            expect(countAbsences(attendances)).toBe(2);
        });

        test('0 absences retourne 0', () => {
            const attendances = ['present', 'present'];
            expect(countAbsences(attendances)).toBe(0);
        });
    });

    describe('canTakeExam', () => {
        test('3 absences autorise examen', () => {
            expect(canTakeExam(3)).toBe(true);
        });

        test('4 absences interdit examen', () => {
            expect(canTakeExam(4)).toBe(false);
        });
    });
});
