#!/usr/bin/env node

const { Command } = require('commander');
const axios = require('axios');
const chalk = require('chalk');
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const crypto = require('crypto');

const program = new Command();

program
  .name('password-auditor')
  .description('Check passwords against HaveIBeenPwned API using k-anonymity')
  .version('1.0.0');

/**
 * Hash password with SHA-1 and return prefix + suffix
 */
function hashPassword(password) {
  const sha1 = crypto.createHash('sha1').update(password).digest('hex').toUpperCase();
  return {
    prefix: sha1.substring(0, 5),
    suffix: sha1.substring(5)
  };
}

/**
 * Check password against HIBP API using k-anonymity model
 * Only sends first 5 chars of hash - password never leaves your device
 */
async function checkPassword(password) {
  const { prefix, suffix } = hashPassword(password);
  
  try {
    const response = await axios.get(`https://api.pwnedpasswords.com/range/${prefix}`, {
      headers: {
        'Add-Padding': 'true'
      },
      timeout: 10000
    });
    
    const lines = response.data.split('\n');
    for (const line of lines) {
      const [hashSuffix, count] = line.split(':');
      if (hashSuffix.trim() === suffix) {
        return parseInt(count.trim(), 10);
      }
    }
    return 0;
  } catch (error) {
    throw new Error(`API request failed: ${error.message}`);
  }
}

/**
 * Analyze password strength locally
 */
function analyzeStrength(password) {
  const checks = {
    length: password.length >= 12,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numbers: /[0-9]/.test(password),
    special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    noCommon: !/(password|123456|qwerty|admin|letmein|welcome|monkey|dragon)/i.test(password)
  };
  
  const score = Object.values(checks).filter(Boolean).length;
  let strength = 'Weak';
  let color = chalk.red;
  
  if (score >= 5) {
    strength = 'Strong';
    color = chalk.green;
  } else if (score >= 3) {
    strength = 'Medium';
    color = chalk.yellow;
  }
  
  return { score, strength, color, checks };
}

async function processPassword(password, verbose = false) {
  const { color, strength, checks } = analyzeStrength(password);
  
  console.log(chalk.gray('\n─────────────────────────────────────────'));
  console.log(chalk.white(`Password: ${'*'.repeat(Math.min(password.length, 20))}`));
  console.log(`Strength: ${color(strength)} (${Object.values(checks).filter(Boolean).length}/6 checks passed)`);
  
  if (verbose) {
    console.log(chalk.gray('\nChecks:'));
    console.log(`  ${checks.length ? '✓' : '✗'} Length >= 12 chars`);
    console.log(`  ${checks.uppercase ? '✓' : '✗'} Uppercase letters`);
    console.log(`  ${checks.lowercase ? '✓' : '✗'} Lowercase letters`);
    console.log(`  ${checks.numbers ? '✓' : '✗'} Numbers`);
    console.log(`  ${checks.special ? '✓' : '✗'} Special characters`);
    console.log(`  ${checks.noCommon ? '✓' : '✗'} Not a common password`);
  }
  
  try {
    const breachCount = await checkPassword(password);
    
    if (breachCount > 0) {
      console.log(chalk.red.bold(`\n⚠️  BREACHED: Found in ${breachCount.toLocaleString()} data breaches!`));
      console.log(chalk.red('   This password is compromised and should NOT be used.'));
    } else {
      console.log(chalk.green.bold('\n✓ Not found in any known data breaches'));
    }
  } catch (error) {
    console.log(chalk.yellow(`\n⚠ Could not check breach status: ${error.message}`));
  }
  
  return { strength, breachCount: await checkPassword(password).catch(() => -1) };
}

program
  .command('check')
  .description('Check a single password')
  .argument('<password>', 'Password to check')
  .option('-v, --verbose', 'Show detailed strength analysis')
  .action(async (password, options) => {
    console.log(chalk.cyan.bold('\n🔐 Password Auditor - HaveIBeenPwned Checker\n'));
    await processPassword(password, options.verbose);
  });

program
  .command('file')
  .description('Check passwords from a file (one per line)')
  .argument('<filepath>', 'Path to file containing passwords')
  .option('-v, --verbose', 'Show detailed strength analysis')
  .action(async (filepath, options) => {
    console.log(chalk.cyan.bold('\n🔐 Password Auditor - Batch Checker\n'));
    
    const resolvedPath = path.resolve(filepath);
    if (!fs.existsSync(resolvedPath)) {
      console.log(chalk.red(`Error: File not found: ${resolvedPath}`));
      process.exit(1);
    }
    
    const content = fs.readFileSync(resolvedPath, 'utf-8');
    const passwords = content.split('\n').filter(p => p.trim().length > 0);
    
    console.log(chalk.white(`Found ${passwords.length} passwords to check\n`));
    
    let breachedCount = 0;
    let safeCount = 0;
    
    for (let i = 0; i < passwords.length; i++) {
      const password = passwords[i].trim();
      console.log(chalk.gray(`[${i + 1}/${passwords.length}]`));
      const result = await processPassword(password, options.verbose);
      
      if (result.breachCount > 0) breachedCount++;
      else if (result.breachCount === 0) safeCount++;
      
      // Rate limiting - wait between requests
      if (i < passwords.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 600));
      }
    }
    
    console.log(chalk.cyan.bold('\n═══════════════════════════════════════════'));
    console.log(chalk.white('📊 Summary:'));
    console.log(chalk.red(`   Breached: ${breachedCount}`));
    console.log(chalk.green(`   Safe: ${safeCount}`));
    console.log(chalk.cyan.bold('═══════════════════════════════════════════\n'));
  });

program
  .command('interactive')
  .description('Interactive mode - check passwords one by one')
  .option('-v, --verbose', 'Show detailed strength analysis')
  .action(async (options) => {
    console.log(chalk.cyan.bold('\n🔐 Password Auditor - Interactive Mode\n'));
    console.log(chalk.gray('Type a password to check, or "quit" to exit\n'));
    
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    const prompt = () => {
      rl.question(chalk.white('Enter password: '), async (password) => {
        if (password.toLowerCase() === 'quit' || password.toLowerCase() === 'exit') {
          console.log(chalk.cyan('\nGoodbye! Stay secure! 🔒\n'));
          rl.close();
          return;
        }
        
        await processPassword(password, options.verbose);
        prompt();
      });
    };
    
    prompt();
  });

program.parse();
