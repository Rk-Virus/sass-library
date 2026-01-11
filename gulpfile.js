'use strict';

const gulp = require('gulp');
const sass = require('gulp-sass/legacy')(require('sass'));

function buildStyles() {
  return gulp.src('./sass/**/*.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(gulp.dest('./css'));
};

// exports.buildStyles = buildStyles;
const watch = function () {
  gulp.watch('./sass/**/*.scss', buildStyles);
};

exports.default = gulp.series(buildStyles, watch);
