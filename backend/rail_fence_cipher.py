## rail fence cipher is a form of transposition cipher where plaintext is 
## written in zigzag pattern on an imaginary fence (rearranges letters) and then 
## read off row by row to create ciphertext. 
##backend/rail_fence_cipher.py
def rail_fence_encrypt(message):
    # Remove whitespace
    message = message.replace(" ", "")

    row1 = ""
    row2 = ""

    # Distribute characters into two rows
    for i in range(len(message)):
        if i % 2 == 0:   ## check if index is even or odd to determine which row to put character in
            row1 += message[i]
        else:
            row2 += message[i]

    # Combine rows
    return row1 + row2


def rail_fence_decrypt(ciphertext):
    length = len(ciphertext)

    # Find the number of characters in each row
    row1_length = (length + 1) // 2

    row1 = ciphertext[:row1_length]
    row2 = ciphertext[row1_length:]

    result = ""

    # Reconstruct original message
    for i in range(length):
        if i % 2 == 0:
            result += row1[i // 2] ##integer division to get correct index for row1 and row2
        else:
            result += row2[i // 2]

    return result

if __name__ == "__main__":
    while True:
        print("\n RAIL FENCE CIPHER (2 ROWS) \n")
        print("1. Encrypt")
        print("2. Decrypt")
        print("3. Exit\n")

        choice = input("Enter your choice: ")

        if choice == '1':
            message = input("Enter message: ")
            encrypted = rail_fence_encrypt(message)
            print("\n Encrypted message:", encrypted)

        elif choice == '2':
            ciphertext = input("Enter encrypted message: ")
            decrypted = rail_fence_decrypt(ciphertext)
            print("\n Decrypted message:", decrypted)

        elif choice == '3':
            print("\n Exiting program...")
            break

        else:
            print("\n Invalid choice! Try again.")
