<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'welcome');
Route::view('/login', 'welcome')->name('login');
Route::view('/login/admin', 'welcome')->name('login.admin');
Route::view('/login/superadmin', 'welcome')->name('login.superadmin');
Route::view('/dashboard', 'welcome')->name('dashboard');
