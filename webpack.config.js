import path from 'path'; 
    import HtmlWebpackPlugin from 'html-webpack-plugin';
    import MiniCssExtractPlugin from 'mini-css-extract-plugin';
    import { fileURLToPath } from 'url';


    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    export default {
      mode: 'development', 
      entry: './src/js/index.js', 
      output: {
        filename: 'bundle.js', 
        path: path.resolve(__dirname, 'dist'), 
        clean: true, 
      },
      devServer: {
        static: './dist', 
        open: true,
        hot: true, 
      },
      module: {
        rules: [
          {
            test: /\.js$/, 
            exclude: /node_modules/, 
            use: {
              loader: 'babel-loader',
              options: {
                presets: ['@babel/preset-env'], 
              },
            },
          },
          {
            test: /\.css$/, 
            use: [
              MiniCssExtractPlugin.loader, 
              'css-loader', 
            ],
          },
        ],
      },
      plugins: [
        new HtmlWebpackPlugin({
          template: './src/index.html',
          filename: 'index.html',
        }),
        new MiniCssExtractPlugin({
          filename: 'style.css',
        }),
      ],
    };
