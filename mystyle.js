Initialize length ← 0
Initialize words ← 1
Initialize vowels ← 0

Read character c

WHILE c ≠ '.'
    length ← length + 1

    IF c = ' '
        words ← words + 1
    ENDIF

    IF c ∈ {'a','e','i','o','u','A','E','I','O','U'}
        vowels ← vowels + 1
    ENDIF

    Read next character c
ENDWHILE

// Count the point as a character
length ← length + 1

OUTPUT "Length of sentence: ", length
OUTPUT "Number of words: ", words
OUTPUT "Number of vowels: ", vowels