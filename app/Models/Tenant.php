<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Foundation\Auth\User as Authenticatable;


class Tenant extends Authenticatable
{
    use HasUuids;

    protected $fillable = ['name','email','password','database'];

    protected static function booted()
    {
        static::creating(function($tenant){
            if(empty($tenant->database)){
                $tenant->database = 'tenant_' . str_replace('-', '_', $tenant->id);
            }
        });
    }
}
