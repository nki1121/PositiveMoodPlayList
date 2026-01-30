import path from 'path';
import HtmlWebpackPlugin from "html-webpack-plugin";

module.exports = {
    //設定
    // mode: 'production',
    mode: 'development', // 開発用

    devServer: {
        static: {
            directory: path.join(__dirname, 'public'),
        },
        hot: true,
        port: 8081, // 現在使っているポートに合わせる
        client: {
            overlay: {
                errors: true,    // エラーは表示する
                warnings: false,  // 警告（サイズ制限など）は非表示にする
            },
        },
    },

    // パフォーマンス警告自体を無効にする設定
    performance: {
        hints: false,
    },

    //エントリーポイント
    entry: './src/index.tsx',

    // jsファイルの出力先
    output: {
        path: path.resolve(__dirname, '../static/playlist/js'),
        filename: 'bundle.js',
        // assetModuleFilename: 'asset/[name][ext]'
    },

    // importで読み込むファイルの種類
    resolve: {
        extensions: ['.js', '.json', '.ts', '.tsx']
    },

    devtool: 'source-map',

    module: {
        rules: [
            {
                test: /\.tsx?$/,
                exclude: /node-modules/,
                use: 'ts-loader',
            }
        ]
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html'
        })
    ]
};