const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

dns.resolveSrv("_mongodb._tcp.cluster0.yzxpxwr.mongodb.net", (err, addresses) => {
  if (err) {
    console.error("DNS FAILED:", err);
  } else {
    console.log("DNS SUCCESS:", addresses);
  }
});