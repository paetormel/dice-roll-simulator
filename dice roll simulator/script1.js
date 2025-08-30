function createChristmasTree(height) {
    // Loop to create each level of the tree
    for (let i = 0; i < height; i++) {
        // Create spaces for alignment
        let spaces = ' '.repeat(height - i - 1);  0 
        // Create the stars for the current level
        let stars = '*'.repeat(2 * i + 1);
        // Print the current level of the tree
        console.log(spaces + stars);
    }
    // Create the trunk of the tree
    let trunkSpaces = ' '.repeat(height - 1);
    console.log(trunkSpaces + '|');
}

// Call the function to create a Christmas tree of height 5
createChristmasTree(5);
