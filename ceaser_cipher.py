## ceaser cipher is shift encryption algorith where each letter in plaintext 
## is replaced by a letter some fixed number of positions down the alphabet.

def caesar_encrypt(message, shift):
    result = ""

    # Remove whitespace
    message = message.replace(" ", "").upper()

    for char in message:
        if char.isalpha():
            # Map letter to number (A=0, B=1, ...)
            number = ord(char) - ord('A') ##ord gets ASCII value of character

            # Apply Caesar shift
            encrypted_number = (number + shift) % 26

            # Convert number back to letter
            encrypted_char = chr(encrypted_number + ord('A'))

            result += encrypted_char

            # Binary representation
            binary = format(ord(char), '08b') ## fromat converts ASCII value to 8 bit binary string
            encrypted_binary = format(ord(encrypted_char), '08b')

            print(f"{char} -> {binary} -> {encrypted_char} -> {encrypted_binary}")

        else:
            result += char

    return result


def caesar_decrypt(ciphertext, shift):
    result = ""

    for char in ciphertext:
        if char.isalpha():
            number = ord(char) - ord('A')
            decrypted_number = (number - shift) % 26
            result += chr(decrypted_number + ord('A'))

    return result


message = input("Enter your message: ")
shift = int(input("Enter shift value: "))

encrypted = caesar_encrypt(message, shift)

print("\nEncrypted message:", encrypted)
print("Decrypted message:", caesar_decrypt(encrypted, shift))
