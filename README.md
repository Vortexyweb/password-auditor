# 🔐 Password Auditor

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

> 🔍 Check passwords against the HaveIBeenPwned API using k-anonymity model — your password never leaves your device!

## 📋 Description

Password Auditor is a command-line tool that checks if your passwords have been exposed in known data breaches. It uses the HaveIBeenPwned API with the **k-anonymity model**, meaning only a hash prefix of your password is sent to the API — the full password never leaves your machine.

## ✨ Features

- 🔒 **K-Anonymity Model** — Only 5 characters of the SHA-1 hash are sent to the API
- 📊 **Password Strength Analysis** — Local strength checking without sending data
- 📁 **Batch Processing** — Check multiple passwords from a file
- 🖥️ **Interactive Mode** — Check passwords one-by-one in real-time
- 🎨 **Beautiful Terminal UI** — Color-coded output with visual indicators
- ⚡ **Rate Limiting** — Built-in API rate limit handling
- 🛡️ **Privacy First** — Your passwords are never transmitted

## 🛠️ Technologies

- **Node.js** — Runtime environment
- **Commander.js** — CLI framework
- **Axios** — HTTP client
- **Chalk** — Terminal styling
- **HaveIBeenPwned API** — Breach database

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/password-auditor.git

# Navigate to directory
cd password-auditor

# Install dependencies
npm install

# Make executable (optional)
chmod +x index.js
```

## 🚀 Usage

### Check a Single Password

```bash
# Basic check
node index.js check "mypassword123"

# With detailed strength analysis
node index.js check "mypassword123" --verbose
```

### Check Passwords from a File

```bash
# Create a file with passwords (one per line)
echo -e "password1\n123456\nqwerty" > passwords.txt

# Check all passwords
node index.js file passwords.txt

# With verbose output
node index.js file passwords.txt --verbose
```

### Interactive Mode

```bash
# Start interactive session
node index.js interactive

# Type passwords to check, 'quit' to exit
```

### Example Output

```
🔐 Password Auditor - HaveIBeenPwned Checker

─────────────────────────────────────────
Password: ********
Strength: Strong (5/6 checks passed)

✓ Not found in any known data breaches

─────────────────────────────────────────
Password: ******
Strength: Weak (2/6 checks passed)

⚠️  BREACHED: Found in 12,345 data breaches!
   This password is compromised and should NOT be used.
```

## 📁 Project Structure

```
password-auditor/
├── index.js          # Main CLI application
├── package.json      # Dependencies and scripts
└── README.md         # This file
```

## 🔐 How K-Anonymity Works

1. Your password is hashed with SHA-1
2. Only the **first 5 characters** of the hash are sent to the API
3. The API returns all hashes that start with those 5 characters
4. Your client checks if the full hash appears in the results
5. **Your complete password hash is never transmitted**

## ⚠️ Security Notes

- This tool checks against **publicly known** breaches only
- New breaches may not be immediately available
- Always use unique, strong passwords for each service
- Consider using a password manager

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

<p align="center">
  Made with ❤️ for security-conscious developers
</p>
