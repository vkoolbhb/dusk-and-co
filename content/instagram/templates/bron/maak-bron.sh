#!/bin/sh
# Maakt de bronuitsnedes opnieuw (vanuit de projectmap uitvoeren).
# hero-fles.jpg en hero-lamp.jpg: hero.webp ZONDER de paarse stof rechtsonder (die leest als dekbed).
set -e
A=docs/assets; B=content/instagram/templates/bron
ffmpeg -v error -y -i $A/hero.webp -vf "crop=860:700:560:0" -q:v 2 $B/hero-fles.jpg
ffmpeg -v error -y -i $A/hero.webp -vf "crop=674:550:1100:0" -q:v 2 $B/hero-lamp.jpg
ffmpeg -v error -y -ss 9.5 -i $A/spray-reel.mp4 -frames:v 1 -vf "crop=1080:960:0:420" -q:v 2 $B/spray-packshot.jpg
