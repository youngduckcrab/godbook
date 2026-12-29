---
title: 해밀턴 방정식과 보존량의 예
title_en: Examples of Hamiltonian Systems and Conserved Quantities
aliases: [정준방정식의 예, 조화진동자의 해밀토니안, 중심력과 각운동량, 갈릴레이 변환의 보존량, 평면 중심력 운동, harmonic oscillator, central force motion, angular momentum]
kind: proposition
field: calculus-of-variations
msc: ["49-01", "70H05", "70H33"]
level: undergrad
summary: 자유 입자, 조화진동자, 평면의 중심력, 회전면의 넓이에 나오는 라그랑지언에서 해밀토니안과 정준방정식을 계산하고, 갈릴레이 변환과 회전에서 나오는 보존량을 구한다. 중심력 운동의 에너지는 각운동량을 써서 원점까지의 거리만의 식으로 적힌다.
requires: [hamiltonian-and-canonical-equations, noether-theorem, legendre-transform, euler-lagrange-equation, euler-lagrange-for-several-functions, k-times-continuously-differentiable-curve, derivative-and-monotonicity, hyperbolic-cosine-and-sine, derivatives-of-cosine-and-sine, maximal-solution]
proof: full
sources:
  - ref: chua-variational-principles
    loc: "해밀턴의 원리 절의 중심력 부분 (원고 1055–1096행), 해밀토니안과 뇌터 정리 소절 (원고 1097–1287행)"
    checked: original
    note: "중심력에서 각운동량이 일정하고 거리만의 식을 얻는 계산이 있는 자리이다. 출처는 구면좌표로 계산하고, 이 항목은 평면에서 직교좌표로 계산해 (3)의 (iii)을 얻는다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.5절 The Kepler problem, 식 (8.82)–(8.88) (pp.247–248)"
    checked: original
    note: "출처는 뇌터 정리(Theorem 8.9)를 써서 두 물체의 라그랑지언이 평행이동과 회전에 불변이라는 것에서 전체 운동량과 각운동량이 제일적분이라는 것을 얻는다. (3)의 (ii)는 물체 하나를 평면에서 본 경우이다."
  - ref: soga-tonelli-calculus-of-variations
    loc: "식 (2.1) (p.4)과 그 뒤의 관계식 (p.5)"
    checked: original
    note: "해밀토니안의 정의와 ∂H/∂p = ξ 를 대조했다. (4)의 라그랑지언은 기울기에 대해 초선형으로 커지지 않으므로 이 출처의 가정에 들지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
해밀토니안 $H$, $\Omega^*$, 정준방정식은 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 것이고, 무한소 대칭과 보존량은 [[noether-theorem|뇌터 정리]]의 것이다. 미지함수가 하나일 때의 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이고, 여럿일 때의 극값곡선은 [[euler-lagrange-for-several-functions|미지함수가 여럿일 때의 오일러–라그랑주 방정식]]의 것이다. $a < b$이다.

1. (자유 입자와 갈릴레이 변환) $\Omega = \mathbb{R}^3$, $L = \tfrac{1}{2}p^2$이면 $\Omega^* = \mathbb{R}^3$, $H = \tfrac{1}{2}z^2$이고 $[a, b]$ 위의 극값곡선은 일차함수 $y = cx + d$ 전체이다($c$, $d$는 실수). $X = x$, $Y = y + sx$는 $g(x, y) = y$까지의 무한소 대칭이고 보존량은 $xy' - y$이다.
2. (조화진동자) $k > 0$이고 $\Omega = \mathbb{R}^3$, $L = \tfrac{1}{2}p^2 - \tfrac{1}{2}k^2y^2$이면 $\Omega^* = \mathbb{R}^3$이고 $H = \tfrac{1}{2}z^2 + \tfrac{1}{2}k^2y^2$이다. 정준방정식은 $y' = z$, $z' = -k^2y$이고, $y(0) = y_0$, $z(0) = z_0$인 최대 해는 $\mathbb{R}$ 위의
   $$
   \begin{aligned}
   y(x) &= y_0\cos kx + \frac{z_0}{k}\sin kx, \\
   z(x) &= -ky_0\sin kx + z_0\cos kx
   \end{aligned}
   $$
   이다. 해를 따라 $z^2 + k^2y^2$은 일정하다.
3. (평면의 중심력) $V : (0, \infty) \to \mathbb{R}$가 $2$번 미분가능하고 이계도함수가 연속이라 하자. $\Omega = \{(x, y, p) \in \mathbb{R}^{5} : y \ne 0\}$에서
   $$
   L = \tfrac{1}{2}\lVert p \rVert^2 - V(\lVert y \rVert)
   $$
   라 하고($y$, $p \in \mathbb{R}^2$), $y : [a, b] \to \mathbb{R}^2 - \{0\}$이 연속미분가능한 곡선이라 하자.
   - (i) $y$가 $L$의 극값곡선인 것은 정확히 $y$가 [[k-times-continuously-differentiable-curve|2번 연속미분가능]]하고
     $$
     y'' = -V'(\lVert y \rVert)\,\frac{y}{\lVert y \rVert}
     $$
     일 때이다.
   - (ii) $y$가 극값곡선이면
     $$
     \begin{aligned}
     \ell &= y_1y_2' - y_2y_1', \\
     E &= \tfrac{1}{2}\lVert y' \rVert^2 + V(\lVert y \rVert)
     \end{aligned}
     $$
     는 상수이다. $\ell$을 **각운동량**(angular momentum), $E$를 이 운동의 **에너지**라 한다.
   - (iii) $y$가 극값곡선이면 $r = \lVert y \rVert$은 $2$번 연속미분가능하고
     $$
     \begin{aligned}
     E &= \tfrac{1}{2}(r')^2 + \frac{\ell^2}{2r^2} \\
     &\quad + V(r)
     \end{aligned}
     $$
     이다.
4. (회전면의 넓이의 라그랑지언) $\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$, $L = y\sqrt{1 + p^2}$이면 $\Omega^* = \{(x, y, z) : y > 0,\ |z| < y\}$이고
   $$
   H = -\sqrt{y^2 - z^2}
   $$
   이다. $[a, b]$ 위의 극값곡선은 $c > 0$과 실수 $x_0$에 대한
   $$
   y(x) = c\cosh\frac{x - x_0}{c}
   $$
   전체이고, 그 운동량은 $z(x) = c\sinh\dfrac{x - x_0}{c}$, $H$의 값은 $-c$이다.
:::

:::english
Let $a < b$.

1. (Free particle and Galilean transformation) If $\Omega = \mathbb{R}^3$ and $L = \tfrac{1}{2}p^2$, then $\Omega^* = \mathbb{R}^3$, $H = \tfrac{1}{2}z^2$, and the extremals on $[a, b]$ are exactly the functions $y = cx + d$ ($c$, $d$ real). $X = x$, $Y = y + sx$ is an infinitesimal symmetry up to $g(x, y) = y$, with conserved quantity $xy' - y$.
2. (Harmonic oscillator) If $k > 0$, $\Omega = \mathbb{R}^3$ and $L = \tfrac{1}{2}p^2 - \tfrac{1}{2}k^2y^2$, then $\Omega^* = \mathbb{R}^3$ and $H = \tfrac{1}{2}z^2 + \tfrac{1}{2}k^2y^2$. The canonical equations are $y' = z$, $z' = -k^2y$, and the maximal solution with $y(0) = y_0$, $z(0) = z_0$ is, on $\mathbb{R}$, $y(x) = y_0\cos kx + \frac{z_0}{k}\sin kx$, $z(x) = -ky_0\sin kx + z_0\cos kx$. Along a solution $z^2 + k^2y^2$ is constant.
3. (Central force in the plane) Let $V : (0, \infty) \to \mathbb{R}$ be twice differentiable with continuous second derivative. On $\Omega = \{(x, y, p) \in \mathbb{R}^{5} : y \ne 0\}$ let $L = \tfrac{1}{2}\lVert p \rVert^2 - V(\lVert y \rVert)$ (with $y, p \in \mathbb{R}^2$), and let $y : [a, b] \to \mathbb{R}^2 - \{0\}$ be a continuously differentiable curve.
   - (i) $y$ is an extremal of $L$ exactly when $y$ is twice continuously differentiable and $y'' = -V'(\lVert y \rVert)\,y / \lVert y \rVert$.
   - (ii) If $y$ is an extremal, then $\ell = y_1y_2' - y_2y_1'$ and $E = \tfrac{1}{2}\lVert y' \rVert^2 + V(\lVert y \rVert)$ are constant. We call $\ell$ the *angular momentum* and $E$ the *energy* of this motion.
   - (iii) If $y$ is an extremal, then $r = \lVert y \rVert$ is twice continuously differentiable and $E = \tfrac{1}{2}(r')^2 + \frac{\ell^2}{2r^2} + V(r)$.
4. (The Lagrangian of the area of a surface of revolution) If $\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$ and $L = y\sqrt{1 + p^2}$, then $\Omega^* = \{(x, y, z) : y > 0,\ |z| < y\}$ and $H = -\sqrt{y^2 - z^2}$. The extremals on $[a, b]$ are exactly the functions $y(x) = c\cosh\frac{x - x_0}{c}$ with $c > 0$ and $x_0$ real. The momentum is $z(x) = c\sinh\frac{x - x_0}{c}$, and the value of $H$ is $-c$.
:::

## 직관

네 예는 저마다 다른 것을 보여 줍니다. 자유 입자에서는 해가 직선이라 이미 다 알고 있지만, 갈릴레이 변환의 보존량이 범함수를 그대로 두지 않는 대칭에서도 나온다는 것을 볼 수 있습니다. $xy' - y$가 일정하다는 말은 직선의 $y$절편이 일정하다는 말입니다.

조화진동자의 상수가 아닌 해는 $(y, z)$ 평면에서 타원 $z^2 + k^2y^2 = \text{상수}$를 돕니다. 미지함수가 둘인 중심력에서는 보존량이 둘이어서, 각운동량으로 회전하는 몫을 떼어 내면 거리 $r$만의 한 변수 문제가 됩니다. $\ell \ne 0$이면 $\ell^2/(2r^2)$은 $r$가 작아질수록 커지는 퍼텐셜처럼 움직입니다.

마지막 예에서는 $L$의 정준방정식이 비선형이지만, $H$가 일정하다는 것을 먼저 쓰면 선형방정식 $y' = z/c$, $z' = y/c$로 바뀝니다.

## 증명

:::idea
해밀토니안은 $z = L_p$를 $p$에 대해 풀어 계산한다. (3)은 회전과 독립 변수의 이동에 뇌터 정리를 쓴다. (4)는 $y + z$와 $y - z$의 방정식으로 나눈다.
:::

:::hint
(3)의 (iii)에서는 평면의 두 벡터에 대한 등식 $\lVert u \rVert^2\lVert v \rVert^2 = \langle u, v \rangle^2 + (u_1v_2 - u_2v_1)^2$을 쓴다.
:::

:::proof
"정준 (n)"은 해밀토니안과 정준방정식의, "뇌터 (n)"은 뇌터 정리의 번호이다.

**(1).** $L_p = p$이므로 $\theta = z$이고 $H = z^2 - \tfrac{1}{2}z^2$이다. $H_y = 0$이므로 정준 (3)에 의해 극값곡선은 $z' = 0$, $y' = z$인 $y$, 곧 일차함수 전체이다. 변환에서 $\xi = 0$, $\phi = x$, $\dot{\phi} = 1$이므로 뇌터 (2)의 왼쪽은 $L_p = p$이고 $g(x, y) = y$이면 $\dot{g} = p$이다. 뇌터 (3)의 보존량은 $xL_p - y = xy' - y$이다.

**(2).** $L_p = p$이므로 $\theta = z$이고 $H = z^2 - L(x, y, z)$는 진술의 식이다. 정준방정식은 $H_z = z$, $H_y = k^2y$에서 나온다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 진술의 두 함수는 $\mathbb{R}$ 위에서 이 방정식을 만족하고 $0$에서의 값은 $y_0$, $z_0$이다. 정의역이 $\mathbb{R}$이므로 이것이 [[maximal-solution|최대 해]]이다. $H$가 $x$에 무관하므로 정준 (4)에 의해 $z^2 + k^2y^2 = 2H$는 일정하다.

**(3).** (i). $L_{p_j} = p_j$이고, $y \ne 0$에서 $\lVert y \rVert$의 $j$번째 편도함수는 $y_j/\lVert y \rVert$이므로 $L_{y_j} = -V'(\lVert y \rVert)\,y_j/\lVert y \rVert$이다. 이 함수들은 연속이므로 $L$은 연속미분가능하다. 미지함수가 여럿일 때의 오일러–라그랑주 방정식의 (2)에 의해, $y$가 극값곡선인 것은 정확히 $y_1'$, $y_2'$이 미분가능하고 $y_j'' = -V'(\lVert y \rVert)\,y_j/\lVert y \rVert$일 때이다. 이때 오른쪽이 연속이므로 $y$는 $2$번 연속미분가능하다.

(ii). $L_{y_j}$는 $y_j$에 $j$와 무관한 수를 곱한 것이고 $L_{p_j} = p_j$이므로
$$
\begin{aligned}
&y_1L_{y_2} - y_2L_{y_1} \\
&\quad + p_1L_{p_2} - p_2L_{p_1} = 0
\end{aligned}
$$
이다. (i)에 의해 $y$는 $2$번 연속미분가능하므로 뇌터 (4)의 (iii)에 의해 $y_1L_{p_2} - y_2L_{p_1} = \ell$이 상수이다. $L_x = 0$이므로 뇌터 (4)의 (i)에 의해 $L - \lVert y' \rVert^2 = -E$도 상수이다.

(iii). $y \ne 0$이므로 k번 연속미분가능한 곡선의 (2)의 (iii)에 의해 $r$은 $2$번 연속미분가능하고 $rr' = \langle y, y' \rangle$이다. 평면의 두 벡터 $u$, $v$에서
$$
\begin{aligned}
&\langle u, v \rangle^2 + (u_1v_2 - u_2v_1)^2 \\
&\quad = (u_1^2 + u_2^2)(v_1^2 + v_2^2)
\end{aligned}
$$
이므로 $u = y$, $v = y'$을 넣으면 $r^2(r')^2 + \ell^2 = r^2\lVert y' \rVert^2$이다. $r^2$으로 나누어 $E$의 식에 넣는다.

**(4).** $L_p = yp/\sqrt{1 + p^2}$이고 $L_{pp} = y(1 + p^2)^{-3/2} > 0$이다. $y > 0$을 고정하면 [[legendre-transform|르장드르 변환]]의 (6)에서처럼 $L_p$의 값 전체는 $|z| < y$인 $z$ 전체이고, $\theta = z/\sqrt{y^2 - z^2}$이다. $1 + \theta^2 = y^2/(y^2 - z^2)$이므로
$$
\begin{aligned}
H &= \frac{z^2}{\sqrt{y^2 - z^2}} - \frac{y^2}{\sqrt{y^2 - z^2}} \\
&= -\sqrt{y^2 - z^2}
\end{aligned}
$$
이다.

$y$가 $[a, b]$ 위의 극값곡선이고 $z$가 그 운동량이라 하자. $L_x = 0$이므로 정준 (4)에 의해 $H$는 해를 따라 상수이고, 그 값은 음수이므로 $c > 0$이 있어 $\sqrt{y^2 - z^2} = c$이다. 정준방정식은
$$
\begin{aligned}
y' &= H_z = \frac{z}{c}, \\
z' &= -H_y = \frac{y}{c}
\end{aligned}
$$
이다. 따라서 $(y + z)' = (y + z)/c$이고 $(y - z)' = -(y - z)/c$이다. $(y + z)\exp(-x/c)$와 $(y - z)\exp(x/c)$의 도함수가 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 실수 $\alpha$, $\beta$가 있어
$$
\begin{aligned}
y + z &= \alpha\exp(x/c), \\
y - z &= \beta\exp(-x/c)
\end{aligned}
$$
이다. $|z| < y$이므로 $\alpha$, $\beta > 0$이고, 두 식을 곱하면 $\alpha\beta = y^2 - z^2 = c^2$이다. $\alpha = c\exp(-x_0/c)$인 실수 $x_0$을 잡으면 $\beta = c\exp(x_0/c)$이다. 두 식을 더하고 빼서 $2$로 나누면 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 정의에 의해 진술의 $y$와 $z$이다.

거꾸로 $y = c\cosh((x - x_0)/c)$, $z = c\sinh((x - x_0)/c)$라 하자. 쌍곡코사인과 쌍곡사인의 (2), (3), (4)에 의해 $y > 0$, $|z| < y$, $\sqrt{y^2 - z^2} = c$이고 $y' = z/c$, $z' = y/c$이다. 곧 정준방정식을 만족하므로 정준 (3)의 (ii)에 의해 $y$는 극값곡선이다.
:::

## 예시와 반례

:::example[원을 도는 운동]
$V(r) = -1/r$이면 $V'(r) = 1/r^2$입니다. 곡선 $y = (\cos x, \sin x)$는 $\lVert y \rVert = 1$이고 $y'' = -y$이므로 (3)의 (i)의 방정식을 만족합니다. $\ell = \cos^2 x + \sin^2 x = 1$이고 $E = \tfrac{1}{2} - 1 = -\tfrac{1}{2}$입니다. $r' = 0$이므로 (iii)의 오른쪽도 $0 + \tfrac{1}{2} - 1 = -\tfrac{1}{2}$입니다.
:::

:::example[각운동량이 0인 운동]
같은 $V$에서 $y = \bigl((\tfrac{9}{2})^{1/3}x^{2/3},\ 0\bigr)$을 $x \ge 1$에서 봅시다. $r = (\tfrac{9}{2})^{1/3}x^{2/3}$이고 $r'' = -\tfrac{2}{9}(\tfrac{9}{2})^{1/3}x^{-4/3} = -1/r^2$입니다. 원점에서 똑바로 멀어지므로 $\ell = 0$이고, $\tfrac{1}{2}(r')^2 = 1/r$이므로 $E = 0$입니다.
:::

:::counterexample[중심력이 아닌 예]
$L = \tfrac{1}{2}\lVert p \rVert^2 - y_1$은 회전에 불변이 아닙니다. 극값곡선 $y = (1 - \tfrac{1}{2}x^2, x)$에서 $y_1y_2' - y_2y_1' = 1 - \tfrac{1}{2}x^2 + x^2 = 1 + \tfrac{1}{2}x^2$은 상수가 아닙니다. 에너지 $\tfrac{1}{2}(x^2 + 1) + 1 - \tfrac{1}{2}x^2 = \tfrac{3}{2}$은 상수입니다.
:::

:::counterexample[상수함수는 (4)의 극값곡선이 아니다]
$y = c$, $z = 0$이면 $H = -c$는 상수이고 $y' = 0 = H_z$입니다. 그러나 $-H_y = 1$이고 $z' = 0$이므로 둘째 정준방정식이 깨집니다. $H$가 일정하다는 것만 풀면 이런 함수가 섞입니다.
:::

## 확인 질문

:::check[(3)의 (iii)에서 $\ell \ne 0$이고 $V(r) = -1/r$이면 입자가 원점에 얼마든지 가까이 갈 수 있는가?]
갈 수 없습니다. $(r')^2 \ge 0$이므로 $\dfrac{\ell^2}{2r^2} - \dfrac{1}{r} \le E$입니다. $r$가 $0$에 가까워지면 왼쪽이 끝없이 커지므로 $r$의 값은 어떤 양수 아래로 내려가지 않습니다.
:::

:::check[(2)에서 $(y, z)$가 처음 자리로 돌아오는 데 걸리는 $x$의 길이는 얼마인가?]
$(y_0, z_0) \ne (0, 0)$이면 $2\pi/k$입니다. 진폭에 무관합니다. $(0, 0)$에서는 움직이지 않습니다.
:::
