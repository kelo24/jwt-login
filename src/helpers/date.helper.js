exports.newExpireDate = (nDays) => {
    const dateExpire = new Date(Date.now() + nDays * 24 * 60 * 60 * 1000)

    return dateExpire
}

