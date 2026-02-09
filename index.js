import { exec } from "child_process";
import util from "util";

const execPromise = util.promisify(exec);

async function runCommand(cmd) {
  try {
    console.log(`Running: ${cmd}`);
    const { stdout, stderr } = await execPromise(cmd);

    if (stdout) {
      console.log(`Output:\n${stdout}`);
    }
    if (stderr) {
      console.error(`Errors:\n${stderr}`);
    }

    return { stdout, stderr };
  } catch (error) {
    console.error(`Error executing command: ${error.message}`);
    throw error;
  }
}

async function runCommands(commands) {
  for (const cmd of commands) {
    await runCommand(cmd);
    console.log("---\n");
  }
}

async function main() {
  const commands = ["/usr/local/bin/usb-connect.sh"];

  await runCommands(commands);
  console.log("All commands completed!");
}

main();
