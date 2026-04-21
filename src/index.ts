import * as keytar from 'keytar';

const SERVICE_NAME = 'my-app';
const ACCOUNT_NAME = 'default';

async function main(): Promise<void> {
  const password = process.argv[2];

  if (!password) {
    console.error('Usage: npx ts-node src/index.ts <password>');
    process.exit(1);
  }

  try {
    await keytar.setPassword(SERVICE_NAME, ACCOUNT_NAME, password);
    console.log(`Password stored successfully for service="${SERVICE_NAME}", account="${ACCOUNT_NAME}".`);

    const retrieved = await keytar.getPassword(SERVICE_NAME, ACCOUNT_NAME);
    if (retrieved === password) {
      console.log('Verification: password retrieved successfully and matches.');
    } else {
      console.error('Verification failed: retrieved password does not match.');
      process.exit(1);
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Failed to store password: ${message}`);
    process.exit(1);
  }
}

main();
