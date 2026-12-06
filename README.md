# Mare Tranquillitatis
Personal blog theme powered by [Hugo](https://gohugo.io).
The minimum Hugo version is 0.171.1.

## Installation
You can install the theme either as a clone or submodule.
I recommend the latter. From the root of your Hugo site, type the following:

```
$ git submodule add https://github.com/Fale/hugo-template-mareTranquillitatis themes/mareTranquillitatis
$ git submodule init
$ git submodule update
```

Now you can get updates to mareTranquillitatis in the future by updating the submodule:

```
$ git submodule update --remote themes/mareTranquillitatis
```

# Fonts
This theme uses the following fonts:

* [Cantarell v0.311](https://cantarell.gnome.org/releases/cantarell-fonts-0.311.tar.xz)
  (SIL OFL 1.1), variable font with weights 100-800.
* [Font Awesome Free v7.3.1](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1)
  (fonts: SIL OFL 1.1), Brands, Regular and Solid.

## Changes
Font Awesome files are taken unchanged from the official web distribution.
Cantarell is compressed from the official `prebuilt/Cantarell-VF.otf` without subsetting or changing the font design, using FontTools 4.69.1 and Brotli 1.2.1:

```sh
python3 -m pip install 'fonttools[woff]==4.69.1' 'brotli==1.2.1'
python3 -m fontTools.ttLib.woff2 compress Cantarell-VF.otf -o Cantarell-0.311-VF.woff2
```

The upstream license notices are included alongside the fonts as `Cantarell-0.311-LICENSE.txt` and `Font-Awesome-7.3.1-LICENSE.txt`.
