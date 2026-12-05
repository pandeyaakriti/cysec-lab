## ceaser cipher is shift encryption algorith where each letter in plaintext 
## is replaced by a letter some fixed number of positions down the alphabet.
##backend/ceaser_cipher.py
def caesar_encrypt(message, shift, verbose=False):
    result = ""
    message = message.replace(" ", "").upper()

    for char in message:
        if "A" <= char <= "Z":
            encrypted_char = chr((ord(char) - ord("A") + shift) % 26 + ord("A"))
            result += encrypted_char

            if verbose:
                print(f"{char} -> {format(ord(char), '08b')} -> "
                      f"{encrypted_char} -> {format(ord(encrypted_char), '08b')}")
        else:
            result += char

    return result


def caesar_decrypt(ciphertext, shift):
    result = ""
    ciphertext = ciphertext.replace(" ", "").upper()

    for char in ciphertext:
        if "A" <= char <= "Z":
            result += chr((ord(char) - ord("A") - shift) % 26 + ord("A"))
        else:
            result += char  # keep digits/punctuation, matching encrypt

    return result


if __name__ == "__main__":
    message = input("Enter your message: ")
    shift = int(input("Enter shift value: "))
    encrypted = caesar_encrypt(message, shift, verbose=True)
    print("\nEncrypted message:", encrypted)
    print("Decrypted message:", caesar_decrypt(encrypted, shift))