    const getRandomHash = (length: number): string => {
    return Math.random()
        .toString()
        .substr(2, 2 + length)
}

export const randomHash = getRandomHash(10)