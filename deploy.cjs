const FtpDeploy = require("ftp-deploy");
const ftpDeploy = new FtpDeploy();
require('dotenv').config({ path: '.env.deploy' });

const config = {
    user: process.env.DEPLOY_USER,
    password: process.env.DEPLOY_PASS,
    host: process.env.DEPLOY_HOST,
    port: 21,
    localRoot: __dirname + "/dist",
    remoteRoot: process.env.DEPLOY_PATH || "/public_html/sistecmanager",
    include: ["*", "**/*"],
    exclude: [],
    deleteRemote: false,
    forcePasv: true,
    sftp: false
};

console.log("🚀 Iniciando deploy do Sistec Manager...");
console.log(`📡 Conectando a ${config.host}...`);
console.log(`📁 Destino: ${config.remoteRoot}`);

ftpDeploy
    .deploy(config)
    .then((res) => {
        console.log("\n✅ DEPLOY CONCLUÍDO COM SUCESSO!");
        console.log(`📁 dist/ sincronizado com '${config.remoteRoot}'`);
        console.log(`🌐 Acesse: https://raphagomes.com.br/sistecmanager/`);
    })
    .catch((err) => {
        console.error("\n❌ ERRO NO DEPLOY:");
        console.log(err);
        if (!config.user || !config.password || !config.host) {
            console.log("\n⚠️ Verifique as credenciais no arquivo .env.deploy.");
        }
    });

ftpDeploy.on("uploading", function (data) {
    process.stdout.write(`\r📤 Enviando: ${data.transferredFileCount} de ${data.totalFilesCount} arquivos...`);
});

ftpDeploy.on("upload-error", function (data) {
    console.log(`\n⚠️ Erro no arquivo: ${data.filename}`);
    console.log(data.err);
});
