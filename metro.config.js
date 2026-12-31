const { withTradersPost } = require('@traderspost/react-native/metro')
const { getDefaultConfig } = require('expo/metro-config')

module.exports = withTradersPost(getDefaultConfig(__dirname))
