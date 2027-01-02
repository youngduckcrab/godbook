---
title: 헬름홀츠 방정식의 변수분리
title_en: Separation of Variables for the Helmholtz Equation
aliases: [헬름홀츠 방정식의 변수 나누기, 헬름홀츠 방정식의 급수해, separation of variables for the Helmholtz equation, modal expansion]
kind: method
field: partial-differential-equations
msc: ["35J05", "35C10", "33C10"]
level: grad
summary: 상자, 원판, 공, 띠처럼 좌표마다 나뉘는 영역의 헬름홀츠 문제를 한 변수의 방정식들로 바꾸어 급수로 푸는 절차이다. 나눈 해의 목록, 직사각형의 문제의 풀이, 계수가 만족하는 식, 급수가 수렴하는 까닭을 증명하고 분모가 0 이 되어 막히는 곳을 밝힌다.
requires: [time-harmonic-waves, analyticity-of-helmholtz-solutions, interior-helmholtz-problem-and-resonance, dirichlet-eigenvalues-of-a-bounded-open-set, bessel-function, zeros-of-bessel-functions, laplacian-eigenvalues-on-a-disc, plane-wave-expansion, orthogonality-of-spherical-harmonics, spherical-hankel-functions, spherical-mean-in-rn, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, reflection-principle-in-rn, fourier-cosine-and-sine-series, uniqueness-of-fourier-coefficients, uniform-convergence-for-c1-periodic-functions, weierstrass-m-test, separation-on-boxes-discs-and-balls]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Laplace Equation 장, Separation of Variables 절, Cartesian Coordinates 소절과 Cylindrical and Spherical Coordinates 소절, laplace.tex:4259–5744; Eigenvalue Problems for the Laplacian Operator 절, laplace.tex:5745–6337; Wave Equation in Rⁿ 장, Separation of Variables 절, wave_equ_Rn.tex:1226–1633"
    checked: original
    note: "k = 0 인 라플라스 방정식을 직사각형과 공에서 변수분리로 푸는 예들이 있고, 출처는 이 절의 설명이 형식적이라고 적는다. 첫 예(4269–4436)는 직사각형의 한 변에만 값이 주어진 문제를 사인 급수로 푸는 것으로, (2)의 (i)에서 k = 0 으로 둔 것과 같은 급수이다. 둘째 위치에서는 −Δu = λu 를 직사각형, 원판, 공에서, 셋째 위치에서는 파동방정식을 직사각형과 원판에서 같은 방법으로 나눈다. λ = k² 으로 읽으면 사인의 곱, 베셀 함수와 각의 삼각함수의 곱, 반정수 차수의 베셀 함수와 구면조화함수의 곱이 나오며 (1)의 나뉜 해와 같은 대상이다. 그 두 위치의 경계값은 모두 0 이다. k > 0 일 때의 (2)와 번호가 큰 항의 크기 (5), 그리고 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k > 0$이다. 공간의 차원은 항목마다 적는다. $\mathbb{R}^n$의 열린집합 $\Omega$에서 방정식
$$
\operatorname{lap} u + k^2u = 0
$$
의 **해**는 이것을 만족하는 두 번 연속미분가능한 $u : \Omega \to \mathbb{C}$이다. $\operatorname{J}_m$은 [[bessel-function|베셀 함수]], $b_l$은 [[plane-wave-expansion|평면파의 르장드르 전개]]의 계수이고 $b_0(0) = 1$, $l \ge 1$이면 $b_l(0) = 0$으로 둔다. $\mathscr{Y}_l$은 [[orthogonality-of-spherical-harmonics|구면조화함수]]의 공간이고 $\mathsf{m}$은 [[spherical-mean-in-rn|구면 위의 평균]]이다.

**헬름홀츠 방정식의 변수분리**는 다음 절차이다.

- **쓸 수 있는 때.** 영역이 상자, 원판, 고리, 공, 구껍질, 띠, 쐐기나 원판과 공의 바깥처럼 좌표마다의 구간의 곱으로 적히고, 계수가 상수이거나 나뉘는 한 변수만의 함수이며, 좌표가 일정한 면마다 경계 조건이 한 종류일 때.
- **첫째 단계.** 경계 조건이 $0$인 변수를 골라 그 변수의 고유함수를 적는다. 길이가 $a$인 구간의 양 끝이 $0$이면 $\sin\frac{m\pi x}{a}$, 각이면 $e^{im\varphi}$, 구면이면 $\mathscr{Y}_l$의 원소이다.
- **둘째 단계.** 남은 변수의 방정식을 푼다. 직교좌표에서는 $v'' + (k^2 - \mu^2)v = 0$이고, 답은 $k^2 - \mu^2$이 양수이면 사인과 코사인, $0$이면 일차함수, 음수이면 쌍곡사인과 쌍곡코사인이다. 평면의 반지름에서는 베셀 함수, 공간의 반지름에서는 $b_l$과 [[spherical-hankel-functions|구면 한켈 함수]]이다.
- **셋째 단계.** 남은 조건으로 해를 고른다. 원점에서는 유계, 먼 곳에서는 밖으로 나가는 것, $0$인 경계에서는 $0$인 것이다.
- **넷째 단계.** 남은 면의 자료를 첫째 단계의 고유함수로 펼쳐 계수를 맞춘다. 이때 그 면에서의 값으로 나눈다. 나누는 수가 $0$인지 확인한다.
- **다섯째 단계.** 급수가 수렴하고 경계값이 맞는지 확인한다.
- **안 되는 때.** 나누는 수가 $0$일 때(공명), 경계가 좌표가 일정한 면이 아닐 때, 한 면의 일부에서는 값이 주어지고 나머지에서는 법선도함수가 주어질 때, 계수가 나뉘지 않는 함수일 때. 파수와 영역의 크기의 곱이 크면 답은 맞지만 항이 많이 필요하다.

다음이 성립한다.

1. (**나뉜 해**)
   - (i) $n$이 자연수이고 $\zeta_1, \dots, \zeta_n$이 $\zeta_1^2 + \dots + \zeta_n^2 = k^2$인 복소수이면, $x$에서의 값이 $e^{i\zeta_1x_1}\cdots e^{i\zeta_nx_n}$인 함수는 $\mathbb{R}^n$에서 해이다.
   - (ii) ($n = 2$) $m$이 $0$ 이상인 정수이면, $x = (r\cos\varphi, r\sin\varphi)$에서의 값이 $\operatorname{J}_m(kr)e^{im\varphi}$인 함수와 $\operatorname{J}_m(kr)e^{-im\varphi}$인 함수는 $\mathbb{R}^2$에서 매끄러운 해이다.
   - (iii) ($n = 3$) $l$이 $0$ 이상인 정수이고 $Y \in \mathscr{Y}_l$이면, $x \ne 0$에서의 값이 $b_l(k\lVert x \rVert)\,Y(x/\lVert x \rVert)$이고 $0$에서의 값이 $b_l(0)Y$인 함수는 $\mathbb{R}^3$에서 매끄러운 해이다. $l \ge 1$이면 $0$에서의 값은 $0$이고, $l = 0$이면 $Y$는 상수함수이다.
2. (**직사각형**, $n = 2$) $a, b > 0$, $Q = (0, a) \times (0, b)$이고 $g : [0, a] \to \mathbb{C}$는 두 번 연속미분가능하며 $g(0) = g(a) = 0$이라 하자. 자연수 $m$마다 $\mu_m = \frac{m\pi}{a}$,
   $$
   g_m = \frac2a\int_0^a g(s)\sin(\mu_ms)\,ds
   $$
   이고, $s_m(y)$는 $k > \mu_m$이면 $\sin(\sqrt{k^2 - \mu_m^2}\,y)$, $k = \mu_m$이면 $y$, $k < \mu_m$이면 $\sinh(\sqrt{\mu_m^2 - k^2}\,y)$라 하자. $\overline{Q}$에서 연속이고 $Q$에서 해이며, $x_2 = b$인 변에서 $g(x_1)$, 나머지 세 변에서 $0$인 $u$를 찾는다.
   - (i) 모든 $m$에서 $s_m(b) \ne 0$이면 그런 $u$는 정확히 하나이고
     $$
     \begin{aligned}
     u(x) &= \sum_{m=1}^\infty g_m\sin(\mu_mx_1) \\
     &\qquad \cdot \frac{s_m(x_2)}{s_m(b)}
     \end{aligned}
     $$
     이며 급수는 $\overline{Q}$에서 고르게 수렴한다.
   - (ii) $s_m(b) = 0$이고 $g_m \ne 0$인 $m$이 있으면 그런 $u$는 없다.
   - (iii) $s_m(b) = 0$인 $m$이 있는 것은 정확히 $k^2$이 $Q$의 디리클레 고윳값일 때이다.
3. (한 항으로 끝나는 예, $n = 2$) (2)에서 $a = b = 1$, $k = 4$, $g(s) = \sin\pi s$이면 $p = \sqrt{16 - \pi^2}$에 대하여 $u(x) = \sin(\pi x_1)\frac{\sin(px_2)}{\sin p}$이고, $\overline{Q}$에서 $u$의 최댓값은 경계에서의 최댓값 $1$보다 큰 $\frac{1}{\sin p}$이다.
4. (**성분의 방정식**)
   - (i) ($n = 2$) $I$가 열린구간이고 $u : [0, a] \times I \to \mathbb{C}$가 연속이며 $(0, a) \times I$에서 해이고 $u(0, y) = u(a, y) = 0$이면, $y \in I$에서 $U_m(y) = \frac2a\int_0^a u(s, y)\sin(\mu_ms)\,ds$로 정한 $U_m$은 두 번 연속미분가능하고 $U_m'' + (k^2 - \mu_m^2)U_m = 0$이다.
   - (ii) ($n = 2$) $u$가 $B(0, R)$에서 해이고 $m$이 정수이면 복소수 $c$가 있어, $0 < r < R$인 모든 $r$에서
     $$
     \begin{aligned}
     &\frac{1}{2\pi}\int_0^{2\pi} u(r\cos\varphi, r\sin\varphi) \\
     &\qquad \cdot e^{-im\varphi}\,d\varphi \\
     &\quad = c\operatorname{J}_{|m|}(kr)
     \end{aligned}
     $$
     이다.
   - (iii) ($n = 3$) $u$가 $B(0, R)$에서 해이고 $Y \in \mathscr{Y}_l$이면 복소수 $c$가 있어, $0 < r < R$인 모든 $r$에서 $\mathsf{m}_\omega\bigl(u(r\omega)Y(\omega)\bigr) = c\,b_l(kr)$이다.
5. (**번호가 큰 항의 크기**) $R > 0$이고 $0 \le r \le R$이라 하자. $0$ 이상인 정수 $m$이 $m + 1 \ge (kR)^2$을 만족하면 $\operatorname{J}_m(kR) > 0$이고, $0$ 이상인 정수 $l$이 $l + \frac32 \ge (kR)^2$을 만족하면 $b_l(kR) > 0$이며
   $$
   \begin{aligned}
   \left|\frac{\operatorname{J}_m(kr)}{\operatorname{J}_m(kR)}\right| &\le 2\Bigl(\frac rR\Bigr)^m, \\
   \left|\frac{b_l(kr)}{b_l(kR)}\right| &\le 2\Bigl(\frac rR\Bigr)^l
   \end{aligned}
   $$
   이다. $0$의 $0$제곱은 $1$로 읽는다.
6. (**반지름 부분의 방정식**) $n \ge 2$이고 $H : \mathbb{R}^n \to \mathbb{C}$는 실수부와 허수부가 $l$차 동차다항식이며 $\operatorname{lap} H = 0$이라 하자. $I \subseteq (0, \infty)$가 열린구간이고 $v : I \to \mathbb{C}$가 두 번 연속미분가능하면, $r = \lVert x \rVert \in I$에서 $u(x) = v(r)\,r^{-l}H(x)$로 정한 $u$에 대하여
   $$
   \begin{aligned}
   &\operatorname{lap} u(x) = \Bigl(v'' + \frac{n - 1}{r}v' \\
   &\quad - \frac{l(l + n - 2)}{r^2}v\Bigr)(r)\,\frac{H(x)}{r^l}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $k > 0$. A **solution** of $\operatorname{lap} u + k^2u = 0$ in an open set $\Omega \subseteq \mathbb{R}^n$ is a twice continuously differentiable $u : \Omega \to \mathbb{C}$ satisfying it. $\operatorname{J}_m$ is the Bessel function and $b_l$ the coefficient of the plane wave expansion, with $b_0(0) = 1$ and $b_l(0) = 0$ for $l \ge 1$.

**Separation of variables for the Helmholtz equation** is the following procedure.

- **When it applies.** The domain is a product of intervals in suitable coordinates (box, disc, ring, ball, shell, strip, wedge, exterior of a disc or ball), the coefficient is constant or depends on one separated variable, and each coordinate face carries one kind of boundary condition.
- **Step 1.** For the variables with zero boundary conditions write down the eigenfunctions.
- **Step 2.** Solve the equation in the remaining variable. In Cartesian coordinates it is $v'' + (k^2 - \mu^2)v = 0$.
- **Step 3.** Select by the remaining conditions: bounded at the origin, outgoing at infinity, zero on a face.
- **Step 4.** Expand the data on the remaining face and match coefficients. This divides by the value on that face. Check whether it is $0$.
- **Step 5.** Check convergence and the boundary values.
- **When it fails.** A divisor is $0$ (resonance), the boundary is not a coordinate surface, one face carries mixed conditions, or the coefficient does not separate. If the wavenumber times the size is large, many terms are needed.

The following hold.

1. (**Product solutions**) (i) If $\zeta_1^2 + \dots + \zeta_n^2 = k^2$ with $\zeta_j \in \mathbb{C}$, then $e^{i\zeta_1x_1}\cdots e^{i\zeta_nx_n}$ is a solution in $\mathbb{R}^n$. (ii) ($n = 2$) $\operatorname{J}_m(kr)e^{\pm im\varphi}$, $m \ge 0$, are smooth solutions in $\mathbb{R}^2$. (iii) ($n = 3$) For $Y \in \mathscr{Y}_l$ the function $b_l(k\lVert x \rVert)Y(x/\lVert x \rVert)$, with value $b_l(0)Y$ at $0$, is a smooth solution in $\mathbb{R}^3$.
2. (**Rectangle**, $n = 2$) Let $Q = (0, a) \times (0, b)$, let $g : [0, a] \to \mathbb{C}$ be twice continuously differentiable with $g(0) = g(a) = 0$, $\mu_m = m\pi/a$, $g_m = \frac2a\int_0^a g(s)\sin(\mu_ms)\,ds$, and let $s_m(y)$ be $\sin(\sqrt{k^2 - \mu_m^2}\,y)$, $y$, $\sinh(\sqrt{\mu_m^2 - k^2}\,y)$ according as $k > \mu_m$, $k = \mu_m$, $k < \mu_m$. We look for $u$ continuous on $\overline{Q}$, a solution in $Q$, equal to $g(x_1)$ on the side $x_2 = b$ and $0$ on the other three sides. (i) If $s_m(b) \ne 0$ for all $m$, there is exactly one, $u(x) = \sum_m g_m\sin(\mu_mx_1)s_m(x_2)/s_m(b)$, and the series converges uniformly on $\overline{Q}$. (ii) If $s_m(b) = 0$ and $g_m \ne 0$ for some $m$, there is none. (iii) Some $s_m(b)$ is $0$ exactly when $k^2$ is a Dirichlet eigenvalue of $Q$.
3. (An example with one term) In (2) take $a = b = 1$, $k = 4$, $g(s) = \sin\pi s$ and $p = \sqrt{16 - \pi^2}$. Then $u(x) = \sin(\pi x_1)\sin(px_2)/\sin p$, and its maximum on $\overline{Q}$ is $1/\sin p$, larger than the maximum $1$ on the boundary.
4. (**Equations for the components**) (i) ($n = 2$) If $I$ is an open interval and $u : [0, a] \times I \to \mathbb{C}$ is continuous, a solution in $(0, a) \times I$ and $0$ for $x_1 \in \{0, a\}$, then $U_m(y) = \frac2a\int_0^a u(s, y)\sin(\mu_ms)\,ds$ is twice continuously differentiable and $U_m'' + (k^2 - \mu_m^2)U_m = 0$. (ii) ($n = 2$) If $u$ is a solution in $B(0, R)$ and $m$ an integer, there is $c \in \mathbb{C}$ with $\frac{1}{2\pi}\int_0^{2\pi}u(r\cos\varphi, r\sin\varphi)e^{-im\varphi}\,d\varphi = c\operatorname{J}_{|m|}(kr)$ for $0 < r < R$. (iii) ($n = 3$) If $u$ is a solution in $B(0, R)$ and $Y \in \mathscr{Y}_l$, there is $c \in \mathbb{C}$ with $\mathsf{m}_\omega(u(r\omega)Y(\omega)) = c\,b_l(kr)$ for $0 < r < R$.
5. (**Size of late terms**) Let $0 \le r \le R$. If $m + 1 \ge (kR)^2$, then $\operatorname{J}_m(kR) > 0$ and $|\operatorname{J}_m(kr)/\operatorname{J}_m(kR)| \le 2(r/R)^m$. If $l + \frac32 \ge (kR)^2$, then $b_l(kR) > 0$ and $|b_l(kr)/b_l(kR)| \le 2(r/R)^l$.
6. (**Equation of the radial factor**) Let $n \ge 2$ and let $H : \mathbb{R}^n \to \mathbb{C}$ be harmonic with real and imaginary parts homogeneous polynomials of degree $l$. If $I \subseteq (0, \infty)$ is an open interval and $v : I \to \mathbb{C}$ is twice continuously differentiable, then $u(x) = v(r)r^{-l}H(x)$, $r = \lVert x \rVert \in I$, satisfies $\operatorname{lap} u(x) = (v'' + \frac{n-1}{r}v' - \frac{l(l+n-2)}{r^2}v)(r)\,r^{-l}H(x)$.
:::

## 직관

네모난 북 위의 떨림을 가로 모양과 세로 모양으로 나누어 보는 것이 변수분리입니다. 가로 모양을 정하면 가로 방향이 파수의 제곱 가운데 $\mu^2$만큼을 쓰고, 세로 방향에는 $k^2 - \mu^2$이 남습니다. 남은 몫이 양수이면 세로로도 물결치고, 음수이면 물결치지 못하고 경계에서 멀어질수록 잦아듭니다. 라플라스 방정식을 [[separation-on-boxes-discs-and-balls|상자와 원판과 공에서 변수분리로]] 풀 때에는 남은 몫이 늘 음수였습니다. 헬름홀츠 방정식에서는 처음 몇 개의 모양만 물결치고 나머지는 잦아듭니다.

잦아드는 항 덕분에 급수는 잘 수렴합니다. 번호가 큰 항은 자료가 놓인 경계 가까이에서만 보입니다. (5)는 원판과 공에서 그것이 정확히 어디부터인지를 적습니다. 번호가 $(kR)^2$을 넘으면 $k = 0$일 때의 항 $(r/R)^m$의 두 배를 넘지 못합니다.

물결치는 항에는 위험이 있습니다. 경계에서 그 항의 값이 우연히 $0$이면 어떤 계수를 곱해도 경계 자료를 만들 수 없습니다. [[interior-helmholtz-problem-and-resonance|유계 영역의 헬름홀츠 방정식과 공명]]에서 본 공명이 급수에서는 $0$으로 나누기로 나타납니다.

## 왜 올바른가

:::idea
(1)의 원판과 공의 함수는 이미 배운 고유함수와 평면파의 평균에서 나온다. (4)는 해에 나뉜 해를 곱해 그린 항등식을 쓰면 반지름의 함수 둘 사이의 1계 방정식이 되는 것에서 나온다. (2)와 (5)는 이것과 급수의 크기 비교이고, (6)은 곱의 라플라시안을 펼친 것이다.
:::

:::hint[1]
$e^{kt}u(x)$는 변수가 하나 더 많은 조화함수이다. 이것으로 (4)의 (i)에서 벽까지의 매끄러움을 얻을 수 있는가?
:::

:::hint[2]
(5)에서 $\operatorname{J}_m(x)$의 멱급수의 첫 항으로 나누고 나머지의 합을 어림하라.
:::

:::proof
**1의 증명.** (i) $e^{i\zeta_jx_j}$의 이계 도함수는 $-\zeta_j^2$배이므로 $\operatorname{lap}$은 $-k^2$배이다.

(ii) $j = j_{m,1}$을 $\operatorname{J}_m$의 첫째 양의 [[zeros-of-bessel-functions|영점]]이라 하자. [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 (1)에 의해 $\Phi(x) = \operatorname{J}_m(jr)\cos m\varphi$와, $m \ge 1$일 때 $\operatorname{J}_m(jr)\sin m\varphi$는 $\mathbb{R}^2$에서 매끄럽고 $-\operatorname{lap}\Phi = j^2\Phi$이다. $x$를 $\frac kjx$로 바꾸면 $\operatorname{J}_m(kr)\cos m\varphi$와 $\operatorname{J}_m(kr)\sin m\varphi$가 해이다. 두 함수를 일차결합한다.

(iii) 평면파의 르장드르 전개의 (4)에 의해 $x \ne 0$에서 적은 함수의 값은
$$
i^{-l}\,\mathsf{m}_w\bigl(e^{ik\langle x, w \rangle}Y(w)\bigr)
$$
이다. $x = 0$에서 이 식의 값은 $i^{-l}\mathsf{m}(Y)$인데, $l = 0$이면 상수 $Y$이고 $l \ge 1$이면 구면조화함수와 직교성의 (2)에 의해 $0$이므로 그때도 같다. 구면 위의 평균의 (5)의 (iii)을 실수부와 허수부에 쓰면 이 함수는 매끄럽고 평균 안에서 미분할 수 있다. $\lVert w \rVert = 1$이므로 $\operatorname{lap}_xe^{ik\langle x, w \rangle} = -k^2e^{ik\langle x, w \rangle}$이고, 따라서 해이다.

**4의 증명.** 실수부와 허수부를 따로 보아 $u$가 실숫값이라 해도 된다.

(i) $v(x, t) = e^{kt}u(x)$는 $(0, a) \times I \times \mathbb{R}$에서 조화이고 $x_1 = 0$까지 연속이며 거기서 $0$이다. 좌표의 이름을 바꾸어 [[reflection-principle-in-rn|ℝⁿ 의 반사 원리]]의 (4)를 $(-a, a) \times I \times \mathbb{R}$에 쓰면 $v$의 모든 편도함수는 $x_1 = 0$까지 연속으로 늘어난다. $x_1$ 대신 $a - x_1$을 쓰면 $x_1 = a$에서도 그렇다. 그러므로 $u$의 2계까지의 편도함수는 $[0, a] \times I$의 연속함수로 늘어나고, 적분 안에서 $y$로 미분할 수 있다. $S(s) = \sin(\mu_ms)$라 하면
$$
\begin{aligned}
&\int_0^a \partial_2\partial_2u(s, y)\,S(s)\,ds \\
&= -\int_0^a \bigl(\partial_1\partial_1u + k^2u\bigr)(s, y)\,S(s)\,ds \\
&= (\mu_m^2 - k^2)\int_0^a u(s, y)\,S(s)\,ds
\end{aligned}
$$
이다. 마지막 등식은 두 번 부분적분한 것이고, $S$와 $u(\cdot, y)$가 양 끝에서 $0$이므로 끝의 항은 없다. 여기에 $\frac2a$를 곱하면 결론이다.

(ii)와 (iii) $n = 2$이면 $w(x) = \operatorname{J}_{|m|}(kr)e^{-im\varphi}$, $Z(\omega) = e^{-im\varphi}$, $\beta = \operatorname{J}_{|m|}$으로, $n = 3$이면 $w(x) = b_l(kr)Y(x/r)$, $Z = Y$, $\beta = b_l$로 둔다. (1)에 의해 $w$는 해이다. $h(r) = \mathsf{m}_\omega(u(r\omega)Z(\omega))$라 하면 구면 위의 평균의 (4)의 (ii)에 의해 $n = 2$에서 $h(r)$는 (ii)의 왼쪽이고, 그 (5)의 (ii)에 의해 $h$는 $(0, R)$에서 연속미분가능하며 $h'(r) = \mathsf{m}_\omega(\partial_ru(r\omega)Z(\omega))$이다. $0 < r < R$에서 공 $B(0, r)$에 [[divergence-theorem-on-smooth-domains|그린의 둘째 항등식]] (4)를 쓰면, $u$와 $w$가 모두 해이므로
$$
\begin{aligned}
0 &= \int_{\partial B(0, r)}\bigl(w\,\partial_\nu u - u\,\partial_\nu w\bigr)\,d\sigma
\end{aligned}
$$
이다. [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (4)에 의해 이것은
$$
\beta(kr)h'(r) - k\beta'(kr)h(r) = 0 \qquad (*)
$$
과 같은 말이다. $\beta(x)$는 $n = 2$이면 $\operatorname{J}_{|m|}(x)$이고 $n = 3$이면 $\sqrt{\pi/(2x)}\,\operatorname{J}_{l+1/2}(x)$이므로, 베셀 함수의 영점의 (1)에 의해 $\beta$의 양의 영점은 $\beta' \ne 0$인 점이고 유계인 범위에 유한 개이다. 이웃한 두 영점 사이에서, 또 $0$과 첫 영점 사이에서 $(*)$는 $(h(r)/\beta(kr))' = 0$이라는 뜻이므로 $h(r) = c\,\beta(kr)$이고 $c$는 그 구간마다의 상수이다. 영점 $kr_0$의 양쪽 상수를 $c_-$, $c_+$라 하면 $h'$의 연속성에서 $c_-k\beta'(kr_0) = c_+k\beta'(kr_0)$이므로 $c_- = c_+$이다. 영점에서는 $(*)$와 $\beta'(kr_0) \ne 0$에서 $h(r_0) = 0$이다. 그러므로 $c$ 하나로 모든 $r$에서 성립한다.

**2의 증명.** (iii) $k \le \mu_m$이면 $s_m(b) > 0$이다. $k > \mu_m$이면 $s_m(b) = 0$인 것은 정확히 $k^2 = \bigl(\frac{m\pi}{a}\bigr)^2 + \bigl(\frac{q\pi}{b}\bigr)^2$인 자연수 $q$가 있을 때이다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (iii)에 의해 이런 수가 $Q$의 디리클레 고윳값이다.

(ii)와 유일성. $u$가 적은 조건을 만족하면 $U_m$을 (4)의 (i)처럼 $[0, b]$에서 정할 때 $U_m$은 $[0, b]$에서 연속이고 $(0, b)$에서 $U_m'' + (k^2 - \mu_m^2)U_m = 0$이며 $U_m(0) = 0$, $U_m(b) = g_m$이다. 이 방정식의 해 가운데 $0$에서의 극한이 $0$인 것은 $s_m$의 상수배뿐이므로 $U_m = c_ms_m$이고 $c_ms_m(b) = g_m$이다. $s_m(b) = 0$이고 $g_m \ne 0$이면 이런 $c_m$이 없다. 모든 $s_m(b) \ne 0$이면 $c_m$이 모두 정해진다. 연속함수 $u(\cdot, y)$는 양 끝에서 $0$이므로 [[fourier-cosine-and-sine-series|사인 급수]]의 계수 $U_m(y)$로 정해진다([[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)). 그러므로 $u$는 많아야 하나이다.

(i)의 존재. 두 번 부분적분하면 $g$가 양 끝에서 $0$이므로
$$
g_m = -\frac{2}{a\mu_m^2}\int_0^a g''(s)\sin(\mu_ms)\,ds
$$
이고 $|g_m| \le \frac{2a}{\pi^2m^2}\int_0^a|g''|$이다. 따라서 $\sum|g_m| < \infty$이다. $\mu_m \ge k$인 $m$에서는 $s_m$이 $[0, b]$에서 $0$ 이상이고 증가하므로 $0 \le s_m(x_2)/s_m(b) \le 1$이다. 나머지 $m$은 유한 개이고 그때 이 비는 유계이다. 그러므로 [[weierstrass-m-test|바이어슈트라스 판정법]]에 의해 급수는 $\overline{Q}$에서 고르게 수렴하고 합 $u$는 연속이다. 항은 (1)의 (i)의 함수의 일차결합이거나, $k = \mu_m$일 때 $x_2\sin(kx_1)$이므로 모두 해이고, [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (3)에 의해 $u$는 $Q$에서 해이다. 세 변에서 모든 항이 $0$이다. $x_2 = b$에서는 합이 $\sum g_m\sin(\mu_mx_1)$인데, $g$를 홀함수로, 다시 주기 $2a$로 넓힌 함수는 $g(0) = g(a) = 0$이므로 연속미분가능하고, 길이를 $\pi$로 바꾸어 [[uniform-convergence-for-c1-periodic-functions|연속미분가능한 주기함수의 고른 수렴]]의 (1)을 쓰면 합은 $g(x_1)$이다.

**3의 증명.** $k = 4 > \pi = \mu_1$이고 $g_1 = 1$, $m \ge 2$이면 $g_m = 0$이다. $m \ge 2$이면 $\mu_m = m\pi > 4$이므로 $s_m(1) > 0$이고, $0 < p < \pi$이므로 $s_1(1) = \sin p > 0$이다. (2)의 (i)에 의해 적은 식이 그 해이다. $16 - \pi^2 > \frac{\pi^2}{4}$이므로 $\frac\pi2 < p < \pi$이고, $x_1 = \frac12$, $x_2 = \frac{\pi}{2p} < 1$에서 $u = \frac{1}{\sin p}$이 가장 크다. $\sin p < 1$이므로 이 값은 $1$보다 크다.

**5의 증명.** $\nu = m$ 또는 $\nu = l + \frac12$이라 하고 $x > 0$에서 $\operatorname{J}_\nu(x) = \bigl(\frac x2\bigr)^\nu\mathcal{C}_\nu\bigl(-\frac{x^2}{4}\bigr)$의 급수를 첫 항으로 나눈 것을 $\theta(x)$라 하자. 베셀 함수의 (1)의 (iv)에 의해, $0 < x \le kR$이면
$$
\begin{aligned}
|\theta(x) - 1| &\le \sum_{q=1}^\infty\frac{1}{q!}\Bigl(\frac{x^2}{4(\nu + 1)}\Bigr)^q \\
&\le e^{1/4} - 1 < 0.285
\end{aligned}
$$
이다. 가정에서 $x^2 \le \nu + 1$이기 때문이다. 그러므로 $\theta(kR) > 0.715$이고 $|\theta(kr)| < 1.285$이며 둘의 비는 $2$보다 작다. $\operatorname{J}_m(kr)/\operatorname{J}_m(kR) = (r/R)^m\theta(kr)/\theta(kR)$이고, $b_l(x) = \sqrt{\pi/(2x)}\,\operatorname{J}_{l+1/2}(x)$이므로 $b_l(kr)/b_l(kR) = (r/R)^l\theta(kr)/\theta(kR)$이다. $r = 0$에서는 $m, l \ge 1$이면 왼쪽이 $0$이고, $m = 0$이나 $l = 0$이면 $\theta$를 $1$로 읽어 같은 어림을 얻는다.

**6의 증명.** $\phi(r) = r^{-l}v(r)$로 쓰면 $u = \phi(r)H$이다. $\operatorname{grad}\phi(r) = \phi'(r)\frac xr$이고 $\operatorname{lap}\phi(r) = \phi'' + \frac{n-1}{r}\phi'$이다. $H$가 $l$차 동차이므로 $H(tx) = t^lH(x)$를 $t = 1$에서 미분하여 $\langle x, \operatorname{grad} H \rangle = lH$이다. 그러므로
$$
\begin{aligned}
\operatorname{lap} u &= H\operatorname{lap}\phi + 2\langle \operatorname{grad}\phi, \operatorname{grad} H \rangle \\
&\quad + \phi\operatorname{lap} H \\
&= \Bigl(\phi'' + \frac{n - 1 + 2l}{r}\phi'\Bigr)H
\end{aligned}
$$
이다. $v = r^l\phi$를 두 번 미분하여 진술의 괄호에 넣으면 $\phi$의 계수가 $l(l - 1) + (n - 1)l - l(l + n - 2) = 0$이므로 그 괄호는 $r^l\bigl(\phi'' + \frac{n - 1 + 2l}{r}\phi'\bigr)$이다.
:::

## 예시와 반례

:::example[최대원리는 첫 고윳값보다 먼저 깨진다]
(3)에서 $p \approx 2.47596$이고 $\sin p \approx 0.61755$이므로 $u$의 최댓값은 약 $1.6193$이고 $x_2 \approx 0.6344$에서 나옵니다. 경계에서의 값은 $0$과 $1$ 사이입니다. 여기서 $k^2 = 16$은 정사각형의 첫 디리클레 고윳값 $2\pi^2 \approx 19.74$보다 작습니다. 그러니 공명에 이르지 않아도, 안쪽의 값이 경계의 값보다 커질 수 있습니다. 조화함수에서 통하던 최대원리는 헬름홀츠 방정식에서는 쓸 수 없습니다.
:::

:::example[물결치는 항과 잦아드는 항]
$a = 1$, $k = 10$이라 합니다. $\mu_m = m\pi$이므로 $m = 1, 2, 3$에서는 $\mu_m < 10$이고 $m \ge 4$에서는 $\mu_m > 10$입니다. $m = 4$의 항은 $\sinh(\sqrt{16\pi^2 - 100}\,x_2)$로 자라고 $\sqrt{16\pi^2 - 100} \approx 7.61$입니다. 자료가 있는 변에서 $0.3$만큼 떨어지면 이 항의 크기는 $e^{-7.61 \cdot 0.3} \approx 0.102$배를 넘지 않습니다. 그래서 변에서 떨어진 곳에서는 처음 세 항이 답의 모양을 거의 정합니다.
:::

:::counterexample[한 변의 일부에서만 값이 주어질 때]
(2)의 직사각형에서 아래 변 $x_2 = 0$의 왼쪽 절반에서는 $u = 0$, 오른쪽 절반에서는 $\partial_2u = 0$이라 합시다. $\sin(\mu_mx_1)v(x_2)$를 넣으면 왼쪽 절반에서는 $v(0) = 0$, 오른쪽 절반에서는 $v'(0) = 0$이 되어야 하고, 둘을 함께 만족하는 해는 $v = 0$뿐입니다. 항마다 조건을 맞출 수 없으므로 이 절차로는 시작할 수 없습니다. 문제가 풀리지 않는다는 뜻이 아니라 이 방법이 맞지 않는다는 뜻입니다.
:::

:::counterexample[나누는 수가 0 인 경우]
$a = b = 1$이고 $k = \sqrt2\,\pi$이면 $s_1(1) = \sin\pi = 0$입니다. $g(s) = \sin\pi s$이면 (2)의 (ii)에 의해 해가 없습니다. $g(s) = \sin 2\pi s$이면 $g_1 = 0$이므로 $\sin(2\pi x_1)\frac{\sinh(\sqrt2\,\pi x_2)}{\sinh(\sqrt2\,\pi)}$가 해이고, 여기에 $\sin(\pi x_1)\sin(\pi x_2)$의 상수배를 더한 것도 모두 해입니다.
:::

## 확인 질문

:::check[네 변에 모두 0 이 아닌 자료가 있으면 어떻게 하는가?]
방정식이 선형이므로 한 변에만 자료가 있는 문제 넷으로 나누어 풀고 더합니다. 자료가 네 꼭짓점에서 $0$이면 (2)를 변마다 쓸 수 있습니다. 꼭짓점에서 $0$이 아니면 먼저 꼭짓점의 값을 맞춘 해를 하나 빼야 합니다. 예를 들어 (1)의 (i)의 함수 넷을 섞어 꼭짓점 네 곳의 값을 맞춥니다. 이때도 네 함수의 꼭짓점 값이 일차독립이 되게 골라야 합니다.
:::

:::check[파수가 커지면 왜 항이 많이 필요한가?]
물결치는 항은 $\mu_m < k$인 것이고 그 수는 $\frac{ka}{\pi}$쯤입니다. 이 항들은 안쪽 어디에서도 작아지지 않으므로 하나도 버릴 수 없습니다. 영역의 한 변에 물결이 백 번 들어가면 적어도 그만한 수의 항을 더해야 합니다. 원판과 공에서도 $kR$보다 번호가 작은 항들이 그런 몫을 합니다.
:::
