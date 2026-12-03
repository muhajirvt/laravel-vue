<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(LoginRequest $request)
    {
        return $this->authenticate($request, true);
    }

    public function customerLogin(LoginRequest $request)
    {
        return $this->authenticate($request, false);
    }

    public function logout(Request $request)
    {
        $request->user()->token()->revoke();

        return response()->json([
            'message' => 'Logged out successfully.',
        ]);
    }

    public function currentUser(Request $request)
    {
        $user = $request->user();

        return response()->json([
            'data' => $user,
            'user_type' => $user->is_superadmin ? 'admin' : 'customer',
        ]);
    }

    private function authenticate(LoginRequest $request, bool $superadmin)
    {
        $credentials = $request->validated();
        $user = User::where('email', $credentials['email'])->first();

        if (
            ! $user
            || ! Hash::check($credentials['password'], $user->password)
            || $user->is_superadmin !== $superadmin
        ) {
            return response()->json([
                'message' => 'The provided credentials are incorrect.',
            ], 401);
        }

        $token = $user->createToken($superadmin ? 'superadmin-web' : 'customer-web');

        return response()->json([
            'access_token' => $token->accessToken,
            'token_type' => 'Bearer',
            'user_type' => $superadmin ? 'admin' : 'customer',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
        ]);
    }
}
