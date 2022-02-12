const bcryptjs = require('bcryptjs')

exports.encrypt = async (string, nSalts) => {
    const hash = bcryptjs.hash(string, nSalts)

    return hash
}

exports.match = async (string, hash) => {
    const response = await bcryptjs.compare(string, hash);

    return response
}

