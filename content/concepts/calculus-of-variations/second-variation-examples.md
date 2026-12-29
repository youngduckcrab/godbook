---
title: 켤레점의 예
title_en: Examples of Conjugate Points
aliases: [켤레점 계산의 예, 적도의 호와 켤레점, 현수선의 켤레점, examples of conjugate points]
kind: proposition
field: calculus-of-variations
msc: ["49K05", "53C22"]
level: undergrad
summary: 조화진동자, 구면의 적도, 두 점을 지나는 현수선에서 켤레점을 구해 극소인지 아닌지를 가린다. 오른쪽 끝점이 켤레점일 때 엄격한 극소, 엄격하지 않은 극소, 극소가 아닌 경우가 모두 있음도 보인다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, second-variation, legendre-condition, jacobi-equation, conjugate-point, jacobi-sufficient-condition, jacobi-necessary-condition, conjugate-points-from-a-family, dirichlet-wirtinger-inequality, catenaries-through-two-points, hyperbolic-cosine-and-sine, cosine-and-sine, definition-of-pi, inverse-cosine, derivatives-of-cosine-and-sine, chain-rule, derivative-rules, mean-value-theorem]
proof: full
sources:
  - ref: chua-variational-principles
    loc: "The second variation 절, Geodesics on unit sphere 예 (원고 1590–1649행)"
    checked: original
    note: "(3)에서 둘째 변분의 계수와 야코비 방정식을 구하는 데까지가 출처에 있다. 출처는 극점에서 잰 각을 쓰고 이 항목은 적도에서 잰 위도를 쓴다. 길이가 π 이하인 호가 전역 최소라는 것과 그 등호의 증명은 이 항목에서 썼다."
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§6.1 Driven harmonic oscillator (pp.14–15)"
    checked: original
    note: "출처는 감쇠와 외력이 있는 진동자의 야코비 방정식을 풀고, 감쇠가 없을 때 첫 영점이 π 를 진동수로 나눈 값임을 적는다. (1)은 진동수가 1 인 경우이다."
  - ref: hollwieser-altarawneh-catenary
    loc: "III절 THE CATENARY SOLUTION (pp.4–5), 식 (3)–(8) (p.5)"
    checked: original
    note: "(4)와 (5)의 현수선이 나오는 자리이다. 출처는 두 고리의 거리와 반지름의 비가 1.055 와 1.325 사이이면 현수면의 넓이가 두 원판의 넓이보다 커서 현수선이 국소 최소로만 있다고 적는다. 켤레점과 약한 극소에 대한 진술과 증명은 이 항목에서 썼다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1_0[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 변분 문제, 허용함수, $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이며, 전역 최소와 약한 극소, "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]], 강한 르장드르 조건은 [[legendre-condition|르장드르 조건]], 켤레점은 [[conjugate-point|켤레점]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고 $\pi$는 [[definition-of-pi|원주율]]이다.

1. (조화진동자) $b > 0$, $\Omega = \mathbb{R}^3$, $L = \tfrac{1}{2}(p^2 - y^2)$이고 구간 $[0, b]$, 끝점의 값 $0$, $0$의 변분 문제를 생각한다. 상수함수 $0$은 강한 르장드르 조건을 만족하는 극값곡선이고, $0$의 켤레점은 $k\pi \le b$인 양의 정수 $k$에 대한 $k\pi$이다.
   - (i) $b < \pi$이면 상수함수 $0$은 엄격한 전역 최소이다.
   - (ii) $b = \pi$이면 상수함수 $0$은 전역 최소이고, 전역 최소인 함수는 정확히 실수 $C$에 대한 $C\sin x$이다. 상수함수 $0$은 엄격한 약한 극소가 아니다.
   - (iii) $b > \pi$이면 상수함수 $0$은 약한 극소가 아니고, $\mathfrak{J}_L$은 허용함수의 집합에서 아래로 유계가 아니다.
2. (끝점이 켤레점인 세 경우) $\sigma$가 실수이고 $\Omega = \mathbb{R}^3$, $L = \tfrac{1}{2}(p^2 - y^2) + \sigma y^4$이며 구간 $[0, \pi]$, 끝점의 값 $0$, $0$의 변분 문제를 생각한다. $\sigma$가 무엇이든 상수함수 $0$은 강한 르장드르 조건을 만족하는 극값곡선이고 $0$의 켤레점은 $\pi$ 하나이다. 상수함수 $0$은 $\sigma > 0$이면 엄격한 전역 최소이고, $\sigma = 0$이면 전역 최소이지만 엄격한 약한 극소가 아니며, $\sigma < 0$이면 약한 극소가 아니다.
3. (구면의 적도) $b > 0$이고
   $$
   \begin{aligned}
   \Omega &= \{(x, y, p) \in \mathbb{R}^3 : |y| < \pi/2\}, \\
   L &= \sqrt{p^2 + (\cos y)^2}
   \end{aligned}
   $$
   이며 구간 $[0, b]$, 끝점의 값 $0$, $0$의 변분 문제를 생각한다. 상수함수 $0$은 강한 르장드르 조건을 만족하는 극값곡선이고 $\mathfrak{J}_L(0) = b$이며, $0$의 켤레점은 $k\pi \le b$인 양의 정수 $k$에 대한 $k\pi$이다.
   - (i) $b < \pi$이면 상수함수 $0$은 엄격한 전역 최소이다.
   - (ii) $b = \pi$이면 상수함수 $0$은 전역 최소이고, 전역 최소인 함수는 정확히 실수 $C$에 대하여
     $$
     \begin{aligned}
     &y_C(x) = \frac{\pi}{2} \\
     &\quad - \arccos\frac{C\sin x}{\sqrt{1 + C^2(\sin x)^2}}
     \end{aligned}
     $$
     로 정한 $y_C$이다. 상수함수 $0$은 엄격한 약한 극소가 아니다.
   - (iii) $b > \pi$이면 상수함수 $0$은 약한 극소가 아니다.
4. (현수선의 켤레점) $a < b$, $A > 0$이고 $\Omega$, $L = y\sqrt{1 + p^2}$, $Y_\omega$, $\theta(t) = t - \cosh t/\sinh t$는 [[catenaries-through-two-points|두 점을 지나는 현수선]]의 것이다. $\omega$가 실수이면 $[a, b]$로 제한한 $Y_\omega$는 강한 르장드르 조건을 만족하는 극값곡선이다.
   - (i) $\omega \ge 0$이면 $a$의 켤레점이 없다.
   - (ii) $\omega < 0$이면 $\theta(u_1) = \theta(\omega)$인 $u_1 > 0$이 정확히 하나 있고, 이것으로
     $$
     a_* = a + \frac{A(u_1 - \omega)}{\cosh\omega}
     $$
     라 두면 $a$의 켤레점은 $a_* \le b$일 때 $a_*$ 하나이고 $b < a_*$일 때는 없다.
   - (iii) $\omega < 0$이면 $a_*$는, $x > a$이고 $Y_\omega'(x) \ne 0$이며 그래프의 $x$에서의 접선과 $a$에서의 접선이 가로축의 같은 점을 지나는 단 하나의 $x$이다.
5. (두 현수선) $A > 0$, $B > 0$이고, (4)의 $\Omega$, $L$과 구간 $[a, b]$, 끝점의 값 $A$, $B$의 변분 문제를 생각한다. $\beta$, $\omega_*$, $\omega_1$, $\omega_2$는 두 점을 지나는 현수선의 (4)의 것이다.
   - (i) $B > \beta$이면 두 극값곡선 가운데 $Y_{\omega_2}$는 엄격한 약한 극소이고 $Y_{\omega_1}$은 약한 극소가 아니다.
   - (ii) $B = \beta$이면 하나뿐인 극값곡선 $Y_{\omega_*}$를 따른 $a$의 켤레점은 $b$ 하나이다.
   - (iii) $A = B = R$이고 $h = (b - a)/2$라 하자. 두 점을 지나는 현수선의 (5)에서 $s$로 정해지는 현수선은 $0 < s < s_0$이면 엄격한 약한 극소이고, $s > s_0$이면 약한 극소가 아니다.
:::

:::english
(1) For $L=\frac12(p^2-y^2)$ on $\mathbb{R}^3$, the interval $[0,b]$ and boundary values $0,0$, the function $0$ is an extremal satisfying the strengthened Legendre condition, and the conjugate points of $0$ are the $k\pi\le b$ with $k$ a positive integer. If $b<\pi$, $0$ is a strict global minimum; if $b=\pi$, the global minima are exactly the functions $C\sin x$, so $0$ is a global but not a strict weak minimum; if $b>\pi$, $0$ is not a weak minimum and $\mathfrak{J}_L$ is unbounded below. (2) For $L=\frac12(p^2-y^2)+\sigma y^4$ on $[0,\pi]$ with boundary values $0,0$, the only conjugate point of $0$ along $0$ is $\pi$ for every real $\sigma$; the function $0$ is a strict global minimum if $\sigma>0$, a global but not a strict weak minimum if $\sigma=0$, and not a weak minimum if $\sigma<0$. (3) For $L=\sqrt{p^2+(\cos y)^2}$ on $|y|<\pi/2$, the interval $[0,b]$ and boundary values $0,0$ (the equator of the unit sphere), $0$ is an extremal satisfying the strengthened Legendre condition with $\mathfrak{J}_L(0)=b$, and its conjugate points are the $k\pi\le b$. If $b<\pi$ it is a strict global minimum; if $b=\pi$ the global minima are exactly the $y_C(x)=\frac\pi2-\arccos\bigl(C\sin x/\sqrt{1+C^2(\sin x)^2}\bigr)$, so $0$ is a global but not a strict weak minimum; if $b>\pi$ it is not a weak minimum. (4) For $L=y\sqrt{1+p^2}$ on $y>0$ and the catenaries $Y_\omega$ through $(a,A)$: each is an extremal satisfying the strengthened Legendre condition; if $\omega\ge0$ there is no conjugate point of $a$; if $\omega<0$ there is exactly one $u_1>0$ with $\theta(u_1)=\theta(\omega)$, where $\theta(t)=t-\cosh t/\sinh t$, and with $a_*=a+A(u_1-\omega)/\cosh\omega$ the only conjugate point is $a_*$ if $a_*\le b$, and there is none if $b<a_*$. Moreover $a_*$ is the unique $x>a$ with $Y_\omega'(x)\ne0$ at which the tangent line meets the horizontal axis at the same point as the tangent line at $a$. (5) With boundary values $A,B>0$: if $B>\beta$, then $Y_{\omega_2}$ is a strict weak minimum and $Y_{\omega_1}$ is not a weak minimum; if $B=\beta$, the only conjugate point of $a$ along the only extremal is $b$. If $A=B=R$, the catenary given by $s$ is a strict weak minimum for $0<s<s_0$ and not a weak minimum for $s>s_0$.
:::

## 직관

적도를 따라 걷는 사람을 생각해 봅시다. 가는 거리가 반 바퀴보다 짧으면 적도가 가장 짧은 길입니다. 정확히 반 바퀴이면 도착점은 출발점의 정반대이고, 그때는 어느 대원으로 가도 길이가 같습니다. 반 바퀴를 넘고 한 바퀴가 안 되면 반대쪽으로 도는 길이 더 짧습니다. 그뿐 아니라 적도 바로 옆에도 더 짧은 길이 있습니다. (3)이 이 이야기이고, 켤레점 $\pi$가 바로 반 바퀴의 자리입니다. $y_C$의 그래프는 출발점과 그 반대쪽 점을 지나는 대원의 반입니다.

현수선에서는 (4)의 (iii)이 켤레점을 눈으로 보여 줍니다. 왼쪽 끝에서 내려가는 현수선을 생각합시다. 왼쪽 끝의 접선이 가로축과 만나는 점을 찍고, 그 점에서 오른쪽 가지에 접선을 긋습니다. 접하는 자리가 켤레점입니다. 오른쪽 끝이 그 자리보다 앞이면 약한 극소이고, 지나면 아닙니다. 두 현수선이 있을 때는 왼쪽 끝의 기울기가 더 작은 쪽이 이 자리를 지난 것입니다.

## 증명

:::idea
어느 예에서나 $P$, $R$, $T$를 구하고 야코비 방정식을 푼다. 현수선에서는 방정식을 푸는 대신 한 점을 지나는 현수선의 족을 매개변수로 미분한다. 적도에서 $b = \pi$일 때는 켤레점의 정리로 알 수 없으므로, 출발점에서 잰 각거리의 도함수가 $L$ 이하라는 것으로 직접 비교한다.
:::

:::hint
(3)에서 출발점에서 $(x, y(x))$까지의 각거리 $\varphi$는 $\cos\varphi = \cos x\,\cos y(x)$로 정해진다. $\varphi'$과 $L$을 비교하라.
:::

:::hint
(4)에서 $Y_\omega(x) = A\,g_k(\omega)$, $k = (x - a)/A$이다. $\omega$로 미분한 것의 부호는 이미 안다.
:::

:::proof
"충분 (n)", "필요 (n)", "현수선 (n)"은 [[jacobi-sufficient-condition|야코비 충분조건]], [[jacobi-necessary-condition|야코비 필요조건]], [[catenaries-through-two-points|두 점을 지나는 현수선]]의 번호이고, "조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다.

**(1).** $L_y = -y$, $L_p = p$는 상수함수 $0$을 따라 $0$이므로 $0$은 극값곡선이다. $P = 1$, $R = 0$, $T = -1$이므로 [[jacobi-equation|야코비 방정식]]은 $u'' = -u$이고 $u_0(x) = \sin x$이다. 양수인 $x$에서 $\sin x = 0$인 것은 $x$가 $\pi$의 양의 정수배일 때이다. $\eta \in \mathsf{PC}^1_0[0, b]$에 대하여 $\mathfrak{J}_L(\eta) = \tfrac{1}{2}\int_0^b \bigl((\eta')^2 - \eta^2\bigr)$이다. (i)은 [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 (3)에서 $k = 1$로 둔 것이다. (ii)는 그 (1)과 (2)에서 $b = \pi$로 둔 것이다. $C \ne 0$이 작으면 $C\sin x$와 그 도함수는 모두 작고 $\mathfrak{J}_L$의 값은 $0$이므로 엄격한 약한 극소가 아니다. (iii)은 필요 (2)와 끝값이 0인 함수의 비르팅거 부등식의 (4)이다.

**(2).** $L_y = -y + 4\sigma y^3$, $L_p = p$, $L_{yy} = -1 + 12\sigma y^2$이므로 상수함수 $0$은 극값곡선이고 $P = 1$, $R = 0$, $T = -1$이다. 켤레점은 (1)과 같다. $\sigma > 0$이면 $\eta \ne 0$일 때 (1)의 (ii)와 조각 (4)에 의해 $\mathfrak{J}_L(\eta) \ge \sigma\int_0^\pi \eta^4 > 0$이다. $\sigma = 0$이면 (1)의 (ii)이다. $\sigma < 0$이면 $s \ne 0$에서 $\mathfrak{J}_L(s\sin) = \sigma s^4\int_0^\pi (\sin x)^4\,dx < 0$이므로 약한 극소가 아니다.

**(3).** $|y| < \pi/2$이면 $\cos y > 0$이므로 $L > 0$이고 $L$은 두 번 연속미분가능하다. $L_y = -\cos y\,\sin y/L$, $L_p = p/L$이므로 상수함수 $0$을 따라 $L_y = L_p = 0$이고 $0$은 극값곡선이다. $L^2 = p^2 + (\cos y)^2$을 두 번 미분하면 $LL_{pp} + L_p^2 = 1$, $LL_{yp} + L_yL_p = 0$, $LL_{yy} + L_y^2 = (\sin y)^2 - (\cos y)^2$이고, $y = p = 0$을 넣으면 $L = 1$이므로 $P = 1$, $R = 0$, $T = -1$이다. 켤레점은 (1)과 같다. (iii)은 필요 (2)이다.

(i)과 (ii)를 보인다. $b \le \pi$이고 $y$가 허용함수라 하자. $[0, b]$에서
$$
\varphi(x) = \arccos\bigl(\cos x\,\cos y(x)\bigr)
$$
로 둔다. $\varphi$는 연속이고 $\varphi(0) = 0$, $\varphi(b) = \arccos(\cos b) = b$이다. $0 < x < b$이면 $|\cos x| < 1$이고 $0 < \cos y(x) \le 1$이므로 $0 < \varphi(x) < \pi$이다. $x$가 $y$의 꺾인 점이 아니면 [[inverse-cosine|아크코사인]]의 (6)과 [[chain-rule|연쇄법칙]]에 의해 $\varphi$는 $x$에서 미분가능하고, $\cos\varphi = \cos x\,\cos y$를 미분하면
$$
\begin{aligned}
&\sin\varphi \cdot \varphi' \\
&\quad = \sin x\,\cos y + \cos x\,\sin y \cdot y'
\end{aligned}
$$
이다. 한편
$$
\begin{aligned}
(\sin\varphi)^2 &= 1 - (\cos x\,\cos y)^2 \\
&= (\sin x)^2 + (\cos x\,\sin y)^2
\end{aligned}
$$
이다. 네 실수 $q$, $r$, $s$, $t$에서 $(q^2 + r^2)(s^2 + t^2) = (qs + rt)^2 + (qt - rs)^2$이므로, $q = \sin x$, $r = \cos x\,\sin y$, $s = \cos y$, $t = y'$으로 두면
$$
\begin{aligned}
&(\sin\varphi)^2L^2 - (\sin\varphi \cdot \varphi')^2 \\
&\quad = (\sin x \cdot y' - \cos x\,\sin y\,\cos y)^2
\end{aligned}
$$
이다. 이것을 (ㄱ)이라 부른다. $\sin\varphi > 0$이고 $L > 0$이므로 $\varphi' \le L(x, y(x), y'(x))$이다.

$G(x) = \int_0^x L(t, y(t), y'(t))\,dt - \varphi(x)$는 $[0, b]$에서 연속이고, 유한 개의 점을 빼면 미분가능하며 $G' \ge 0$이다. 그 점들로 나눈 닫힌구간마다 [[mean-value-theorem|평균값 정리]]를 쓰면 $G$는 단조증가이다. 따라서 $\mathfrak{J}_L(y) - b = G(b) \ge G(0) = 0$이다. $\mathfrak{J}_L(0) = b$이므로 상수함수 $0$은 전역 최소이다.

$\mathfrak{J}_L(y) = b$라 하자. $G(b) = G(0)$이므로 $G$는 상수함수이고, $0 < x < b$이고 꺾인 점이 아닌 모든 $x$에서 $\varphi' = L$이다. (ㄱ)에 의해 거기서 $\sin x \cdot y' = \cos x\,\sin y\,\cos y$이다. $w = \sin y/\cos y$로 두면 $w' = y'/(\cos y)^2$이므로
$$
\begin{aligned}
\Bigl(\frac{w}{\sin x}\Bigr)' &= \frac{\sin x \cdot y'}{(\sin x)^2(\cos y)^2} \\
&\quad - \frac{\cos x\,\sin y\,\cos y}{(\sin x)^2(\cos y)^2} \\
&= 0
\end{aligned}
$$
이다. $w/\sin x$는 $(0, b)$에서 연속이므로 평균값 정리에 의해 상수 $C$이다. $w$는 $[0, b]$에서 연속이므로 $[0, b]$에서 $w = C\sin x$이다. $b < \pi$이면 $0 = w(b) = C\sin b$이고 $\sin b \ne 0$이므로 $C = 0$이고 $y = 0$이다. 이것이 (i)이다.

$b = \pi$라 하고 $S(x) = \sqrt{1 + C^2(\sin x)^2}$으로 쓴다. $\sin y = C\sin x\,\cos y$이고 $\cos y > 0$이므로 제곱의 합이 $1$이라는 데서 $\cos y = 1/S$, $\sin y = C\sin x/S$이다. $\cos(\pi/2 - y) = \sin y$이고 $0 < \pi/2 - y < \pi$이므로 $y = y_C$이다. 거꾸로 $C$가 실수이면 $|C\sin x/S| < 1$이므로 $y_C$는 연속미분가능하고 $|y_C| < \pi/2$이며 $y_C(0) = y_C(\pi) = 0$이다. $\sin y_C = C\sin x/S$이고 $\cos y_C = 1/S$이므로 $w = C\sin x$이고, 위의 계산을 거꾸로 읽으면 $0 < x < \pi$에서 (ㄱ)의 오른쪽이 $0$이다. 또 $\sin y_C\,\cos y_C = C\sin x/S^2$이므로 $\sin x \cdot y_C' = \cos x \cdot C\sin x/S^2$, 곧 $y_C' = C\cos x/S^2$이고
$$
\begin{aligned}
&\sin x\,\cos y_C + \cos x\,\sin y_C \cdot y_C' \\
&\quad = \frac{\sin x}{S} + \frac{C^2(\cos x)^2\sin x}{S^3} > 0
\end{aligned}
$$
이다. 따라서 $\varphi' > 0$이고 (ㄱ)에 의해 $\varphi' = L$이다. $G$는 $(0, \pi)$에서 도함수가 $0$인 연속함수이므로 상수함수이고 $\mathfrak{J}_L(y_C) = \pi$이다. $|\sin y_C| \le |C|$, $|y_C'| \le |C|$이므로 $C \ne 0$이 작으면 $y_C$와 $y_C'$은 모든 점에서 작다. 그러므로 상수함수 $0$은 엄격한 약한 극소가 아니다. ($|\sin y_C| \le |C|$에서 $|y_C|$가 작다는 것은 $\arccos$가 $0$에서 연속이기 때문이다.)

**(4).** 현수선 (2)에 의해 $Y_\omega$는 극값곡선이고, $L_{pp} = y\bigl(\sqrt{1 + p^2}\bigr)^{-3} > 0$이다. $L$은 두 번 연속미분가능하다.

$Y(x, \omega) = Y_\omega(x)$로 두자. $\cosh$와 $\sinh$로 만든 함수이므로 $Y$와 $Y_x(x, \omega) = \sinh\bigl(\omega + \tfrac{x - a}{A}\cosh\omega\bigr)$는 $\omega$로 미분가능하고, 이 네 함수는 연속이다. 따라서 $Y$는 [[conjugate-points-from-a-family|극값곡선의 족]]이다. 모든 $\omega$에서 $Y(a, \omega) = A$이고 $Y_x(a, \omega) = \sinh\omega$의 도함수는 $\cosh\omega \ne 0$이다. 그 항목의 (2)에 의해, $a < x \le b$인 $x$가 켤레점인 것은 $Y$의 $\omega$에 대한 도함수가 $x$에서 $0$인 것과 같다. $k = (x - a)/A$로 두면 현수선 (3)에 의해 $Y(x, \omega) = A\,g_k(\omega)$이므로 이것은 $g_k'(\omega) = 0$과 같다. 현수선 (3)의 (iii)에 의해 $\omega \ge 0$이면 그런 $k > 0$이 없고, $\omega < 0$이면 $k = k_1 = (u_1 - \omega)/\cosh\omega$ 하나뿐이다. (i)과 (ii)를 얻는다.

(iii). $c = A/\cosh\omega$, $x_0 = a - c\omega$, $t(x) = (x - x_0)/c$로 두면 $Y_\omega(x) = c\cosh t(x)$, $Y_\omega'(x) = \sinh t(x)$이고 $t(a) = \omega$이다. $t = t(x) \ne 0$이면 $x$에서의 접선이 가로축과 만나는 점의 가로 좌표는
$$
\begin{aligned}
&x - \frac{c\cosh t}{\sinh t} \\
&\quad = x_0 + c\Bigl(t - \frac{\cosh t}{\sinh t}\Bigr) \\
&\quad = x_0 + c\,\theta(t)
\end{aligned}
$$
이다. 따라서 두 접선이 가로축의 같은 점을 지나는 것은 $\theta(t(x)) = \theta(\omega)$인 것과 같다. $\theta'(t) = 1 + 1/(\sinh t)^2 > 0$이므로 $\theta$는 음수 전체에서 순증가이고, $\omega < t(x) < 0$에서는 같아지지 않는다. $t(x) > 0$에서는 $t(x) = u_1$, 곧 $x = a + c(u_1 - \omega) = a_*$일 때뿐이다.

**(5).** $k = (b - a)/A$로 둔다. (4)의 증명에서, $a < x \le b$인 $x$가 $Y_\omega$를 따른 켤레점인 것은 $\omega < 0$이고 $(x - a)/A = k_1$인 것과 같다.

(i). $g_k'(\omega_2) > 0$이므로 현수선 (3)의 (iii)에 의해 $\omega_2 \ge 0$이거나 $k < k_1$이다. 어느 경우든 켤레점이 없으므로 충분 (2)에 의해 엄격한 약한 극소이다. $g_k'(\omega_1) < 0$이므로 $\omega_1 < 0$이고 $k_1 < k$이다. 켤레점 $a + Ak_1$이 $a$와 $b$ 사이에 있으므로 필요 (2)에 의해 약한 극소가 아니다.

(ii). $g_k'(\omega_*) = 0$이므로 $\omega_* < 0$이고 $k_1 = k$이다. 켤레점은 $a + Ak = b$이다.

(iii). $s$로 정해지는 현수선은 $y'(a) = -\sinh s$이므로 현수선 (2)에 의해 $\omega = -s$인 $Y_\omega$이다. $0 < s < s_0$이거나 $s > s_0$이면 $h/R = s/\cosh s < \rho_0$이므로 현수선은 두 개이고, 한쪽은 $s_0$보다 작은 $s$, 다른 쪽은 $s_0$보다 큰 $s$의 것이다. $\omega_1 < \omega_2$이므로 작은 $s$의 것이 $Y_{\omega_2}$이고 큰 $s$의 것이 $Y_{\omega_1}$이다. (i)을 쓴다.
:::

## 예시와 반례

:::example[처음 기울기가 $\sinh(-1)$인 현수선의 켤레점]
$a = 0$, $A = 1$, $\omega = -1$이라 합시다. $\theta(-1) = -1 + \cosh 1/\sinh 1 \approx 0.3130$입니다. $\theta(u_1) = 0.3130\dots$인 양수는 $u_1 \approx 1.4336$이고, $a_* \approx 2.4336/1.5431 \approx 1.5771$입니다. 가장 낮은 점은 $x = 1/\cosh 1 \approx 0.6481$에 있으므로, 켤레점은 바닥을 지나 한참 올라간 곳에 있습니다.
:::

:::example[높이가 같은 두 고리]
$a = -\tfrac{1}{2}$, $b = \tfrac{1}{2}$, $R = 1$이면 $h/R = 0.5 < \rho_0$이고 $s/\cosh s = 0.5$의 두 해는 $s \approx 0.589$와 $s \approx 2.127$입니다. 가장 낮은 높이 $c = h/s$는 각각 약 $0.848$과 $0.235$입니다. 앞의 것은 엄격한 약한 극소이고, 가운데가 깊이 파인 뒤의 것은 약한 극소가 아닙니다.
:::

:::counterexample[적도의 긴 호 옆에 있는 더 짧은 곡선]
$b = 4$일 때 적도의 호의 길이는 $4$입니다. 켤레점의 정리는 적도 바로 옆에 더 짧은 곡선이 있다고 말합니다. $y(x) = 0.2\sin(\pi x/4)$로 두면 길이는 약 $3.985$입니다. 한쪽 끝에서 다른 쪽 끝으로 반대로 도는 호의 길이는 $2\pi - 4 \approx 2.283$으로 훨씬 짧지만, 그것은 이 변분 문제의 허용함수가 아닙니다.
:::

## 확인 질문

:::check[(3)의 (ii)에서 $y_C$들이 모두 같은 길이인 까닭을 구면의 그림으로 말하면?]
$y_C$의 그래프는 경도 $0$과 $\pi$인 적도의 두 점을 잇는 대원의 반입니다. 두 점은 서로 정반대에 있고, 정반대인 두 점을 잇는 대원의 반은 모두 길이가 $\pi$입니다.
:::

:::check[(5)의 (ii)에서 $Y_{\omega_*}$가 약한 극소인지 이 단원의 정리로 알 수 있는가?]
알 수 없습니다. 켤레점이 $b$ 하나이므로 충분조건도 필요조건도 쓸 수 없습니다. (2)에서 보듯이 이런 경우에는 극소일 수도 아닐 수도 있어서, 둘째 변분 말고 다른 것을 더 보아야 합니다.
:::
