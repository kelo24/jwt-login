const bcryptjs = require('bcryptjs')

exports.encrypt = async (string, nSalts) => {
    const hash = bcryptjs.hash(string, nSalts)

    return hash
}

exports.notSame = async (string, hash) => {
    const response = await bcryptjs.compare(string, hash);

    if (response == true) return  false;
    if (response == false) return true;
}

