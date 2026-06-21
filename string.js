  
        var str = prompt("Enter a string:");

        for (var i = 0; i < str.length; i++) {
            if (str[i] === " ") continue;

            var count = 1;

            for (var j = i + 1; j < str.length; j++) {
                if (str[i] === str[j]) {
                    count++;
                }
            }

            if (count > 1 && str.slice(0, i).indexOf(str[i]) === -1) {
                console.log(str[i] + " appears " + count + " times");
            }
        }