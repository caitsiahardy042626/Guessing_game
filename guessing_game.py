#a game where the player has to guess the correct number
import random
guess = False
attempts = 5
y = random.randrange(1,100)
def amount_check(x, y, attempts):
        if x > y:
            print(str(x) + "! that's to large.")
            print(str(attempts) + " attempts left")
            return False
        elif x < y:
            print(str(x) + "! that's to little.")
            print(str(attempts) + " attempts left")
            return False
        else:
            print(str(x) + "! that's just right")
            return True
while not guess and attempts > 0:
    
    try:
        x = int(input("guess a number between 1 and 100: "))
        if 1 <= x <= 100:
            attempts -= 1
            guess = amount_check(x, y)
            if 3 >= attempts > 0:
                if y % 5 == 0: 
                    print("Hint: the number is divisable by 5")
                elif y % 3 == 0:
                    print("Hint: the number is divisable by 3")
                elif y % 2 == 0:
                    print("Hint: it is an even number")
                else:
                    print("Hint: the number is odd")

        else:
            print("Number must be between 1 and 100.")
        
    except:
        print("please enter a number")
        attempts -= 1
        print(str(attempts) + " attempts left")
    
    

if guess:
    print("You won!")
else:
    print("the answer was " + str(y))
    print("Out of attempts. You lost.")
print("thanks for playing")