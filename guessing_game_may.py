#a game where the player has to guess the correct number
import random
guess = False
attempts = 5
y = random.randrange(1,100)
def amount_check(x, y, attempts):
    if x == y:
        print("that's correct!")
        return True
    else:    
        hint = random.randrange(1,4)
        if 3 >= attempts > 0:
            if x % 5 == 0:
                if y % 5 == 0: 
                    print("Hint: the number is divisable by 5")
                    return False
                else:
                    print("Hint: the number is NOT divisable by 5")
                    return False
            elif x % 3 == 0:
                if y % 3 == 0:
                    print("Hint: the number is divisable by 3")
                    return False
                else:
                    print("Hint: the number is NOT divisable by 3")
                    return False
            else:
                if y % 2 == 0:
                    print("Hint: it is an even number")
                    return False
                else:
                    print("Hint: the number is odd")
                    return False
        else:
            if x > y:
                print(str(x) + "! that's to large.")
                return False
            else:
                print(str(x) + "! that's to little.")
                return False

def guessing_game(y, attempts, guess):
    while not guess and attempts > 0:
        try:
            x = int(input("guess a number between 1 and 100: "))
            if 1 <= x <= 100:
                guess = amount_check(x, y, attempts)
                if not guess: 
                    attempts -= 1
                    print(f'{attempts} attempts left')
            else:
                print("Number must be between 1 and 100.")
                attempts -= 1
                print(f'{attempts} attempts left')  

        except:
            print("please enter a number")
            attempts -= 1
            print(f'{attempts} attempts left')  
    if guess:
        print("You won!")
    else:
        print("the answer was " + str(y))
        print("Out of attempts. You lost.")
    print("thanks for playing")
start = input("would you like to play a guessing game? (Y/N): ")
if start.upper() == "Y":
    print("OKAY, lets begin!")
    guessing_game(y, attempts, guess)
else:
    print("OKAY... have a nice day. ")