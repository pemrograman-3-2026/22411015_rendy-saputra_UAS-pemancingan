import { NextRequest, NextResponse } from "next/server";

export type IRole = 'ADMIN' | 'PELANGGAN'
export interface IUser {
    id: number
    username: string
    role: IRole,
    noTelp: string
}

export function proxy(request: NextRequest) {
    const userCookie = request.cookies.get("user")?.value;

    const { pathname } = request.nextUrl;

    const toUserPage = pathname.startsWith("/pelanggan")
    const toAdminPage = pathname.startsWith("/admin")
    const isNeedSession = toUserPage || toAdminPage

    if (isNeedSession) {

        if (!userCookie) {
            return NextResponse.redirect(new URL("/", request.url));
        }
        const user = JSON.parse(userCookie) as IUser

        if (toAdminPage && user.role !== 'ADMIN') {
            return NextResponse.redirect(new URL("/", request.url));
        }
        if (toUserPage && user.role !== 'PELANGGAN') {
            return NextResponse.redirect(new URL("/", request.url));
        }

    }

    return NextResponse.next()
}
