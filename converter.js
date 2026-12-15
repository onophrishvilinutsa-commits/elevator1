const target = 16;

for (let floor = 1; floor <= 20; floor++) {
    if (floor === 13) {
        continue;
    }

    console.log(`სართული ${floor}`);

    if (floor === target) {
        console.log('მივედით!');
        break;
    }
}