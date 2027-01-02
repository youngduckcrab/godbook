---
title: 슈뢰딩거 방정식의 영상법
title_en: The Method of Images for the Schrödinger Equation
aliases: [슈뢰딩거 방정식의 반사법, 벽에 부딪치는 파동묶음, 반공간의 전파핵, method of images for the Schrödinger equation, half-space propagator, wave packet reflection]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "81Q05", "35C15"]
level: grad
summary: "벽이 평면인 영역의 자유 입자를, 처음 상태를 벽에 비추어 늘이고 벽이 없는 공간의 해를 써서 푼다. 반공간의 유니터리 군과 핵, 구간에서 영상의 합과 고유함수 급수가 같다는 것을 증명하고, 핵의 영상 급수가 수렴하지 않는 것과 벽에 부딪친 파동묶음의 간섭무늬를 계산한다."
requires: [free-schrodinger-equation, free-schrodinger-propagator, gaussian-wave-packets, particle-in-a-box, schrodinger-equation-by-eigenfunctions, unitary-groups-and-their-generators, complex-l2-and-sobolev-spaces, fourier-transform-on-l2-of-rn, restriction-and-zero-extension-in-l2, complex-valued-integrals-over-open-sets, weierstrass-m-test, error-function-and-step-data, image-method-for-the-heat-equation, particle-in-a-uniform-field, schrodinger-equation-and-probability-current]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[39.1] Hard walls, 식 (39.1)–(39.4)와 그 뒤의 문단 (p.188)"
    checked: original
    note: "벽에서 파동함수가 0이라는 조건의 근거로만 쓴다. 영상으로 해를 만드는 (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.2절 The heat equation on a finite interval, 식 (739), (740)과 그 뒤의 문단 (p.209); 11.2.1절 The heat equation on a semi-infinite interval, 식 (692)–(695) (pp.201–202)"
    checked: original
    note: "열방정식에서 구간의 핵을 영상의 합과 사인 급수의 두 꼴로 적는다. (2)는 슈뢰딩거 방정식에서 이에 대응하는 등식을, 핵이 아니라 처음값이 C_c^∞ 인 해에 대하여 증명한 것이다. (3)이 그렇게 하는 까닭이다. 예시 '영상을 쓸까, 급수를 쓸까'는 출처가 같은 문단에서 시각이 작을 때와 클 때 어느 꼴이 나은지 견주는 것과 같은 발상이다. 11.2.1절의 핵 G(x − s, t) − G(x + s, t) 는 끝의 온도가 0 인 반직선의 것이고, n = 1 일 때 (1)의 q_− 의 핵과 같은 꼴이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
퍼텐셜이 $0$인 입자를 다룬다. $U_0$은 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 군이고 $A_0$은 그 생성작용소, $K_t$는 [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 핵이다.

**쓸 수 있는 때.** 영역이 반공간이거나 구간이고, 벽마다 조건이 값이 $0$(디리클레)이거나 벽에 수직인 미분계수가 $0$(노이만)일 때이다. 구간에서는 아래에서 두 끝이 모두 디리클레인 경우만 증명한다.

**절차.**

- (단계 1) 처음 상태를 벽에 대하여 디리클레 조건이면 홀로, 노이만 조건이면 짝으로 늘인다. 벽이 둘이면 되풀이하여 늘인다.
- (단계 2) 늘인 처음 상태를 벽이 없는 공간에서 푼다.
- (단계 3) 영역으로 제한한다. 벽의 조건은 대칭에서 저절로 나온다.

**안 되는 때.** 벽이 휘어 있거나, 비친 점이 영역 안에 떨어지는 구석에서는 쓸 수 없다. 퍼텐셜이 있으면 벽에 대하여 짝으로 늘인 퍼텐셜의 문제를 공간 전체에서 풀 수 있어야 한다. 벽이 둘일 때 핵의 영상을 더하는 것은 안 되고((3)), 해의 영상을 더해야 한다((2)).

이 방법은 다음 사실에 기댄다.

1. (**반공간**) $\Omega = \{x \in \mathbb{R}^n : x_n > 0\}$이고 $x^* = (x_1, \dots, x_{n-1}, -x_n)$이라 하자. $\rho$는 $f(x)$를 $f(x^*)$로 바꾸는 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$의 사상이다. $w \in \mathbf{L}^2(\Omega; \mathbb{C})$에 대하여 $W_\mp w = \operatorname{ext}w \mp \rho\operatorname{ext}w$로 두고(위의 부호가 홀, 아래의 부호가 짝)
   $$
   U_\mp(t)w = \operatorname{res}_\Omega U_0(t)W_\mp w
   $$
   라 하자.
   - (i) $U_-$와 $U_+$는 $\mathbf{L}^2(\Omega; \mathbb{C})$의 유니터리 군이고 $W_\mp U_\mp(t) = U_0(t)W_\mp$이다. 생성작용소 $A_\mp$의 정의역은 $W_\mp w \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$인 $w$ 전체이고 $A_\mp w = \operatorname{res}_\Omega A_0W_\mp w$이다.
   - (ii) $g \in C_c(\Omega; \mathbb{C})$이고 $t \ne 0$이면
     $$
     \begin{aligned}
     &q_\mp(x) = \int_\Omega\bigl(K_t(x - y) \\
     &\quad \mp K_t(x - y^*)\bigr)g(y)\,dy
     \end{aligned}
     $$
     는 $\mathbb{R}^n$에서 연속미분가능하고 $U_\mp(t)Jg$는 $q_\mp$를 $\Omega$로 제한한 함수가 준다. $x_n = 0$인 점에서 $q_- = 0$이고 $\partial_nq_+ = 0$이다.
   - (iii) $g \in C_c^\infty(\Omega; \mathbb{C})$이면 $\mathbb{R}^{n+1}$에서 매끄러운 자유 슈뢰딩거 방정식의 해 $u_\mp$가 있어, 모든 $t$에서 $U_\mp(t)Jg$는 $u_\mp(\cdot, t)$의 제한이 주고, $x_n = 0$인 점에서 $u_- = 0$, $\partial_nu_+ = 0$이다.

2. (**구간: 영상의 합과 고유함수 급수**) $\ell > 0$, $f \in C_c^\infty((0, \ell); \mathbb{C})$이고, $u : \mathbb{R}^2 \to \mathbb{C}$가 $f$를 밖에서 $0$으로 늘인 처음값을 갖는 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (2)의 (i)의 해라 하자. 급수
   $$
   \begin{aligned}
   &S(x, t) = \sum_{m \in \mathbb{Z}}\bigl(u(x + 2m\ell, t) \\
   &\qquad - u(-x + 2m\ell, t)\bigr)
   \end{aligned}
   $$
   와 이것을 $x$와 $t$에 대하여 몇 번이든 항마다 편미분한 급수는 $\mathbb{R}$의 유계 구간 둘의 곱마다 그 위에서 고르게 절대수렴한다. $S$는 $\mathbb{R}^2$에서 매끄러운 자유 슈뢰딩거 방정식의 해이고 $S(0, t) = S(\ell, t) = 0$이며, $[0, \ell]$에서 $S(x, 0) = f(x)$이다($f(0) = f(\ell) = 0$으로 본다). 모든 $t$에서 $S(\cdot, t)$를 $(0, \ell)$로 제한한 것은 [[particle-in-a-box|상자 안의 입자]]의 군이 $Jf$를 시각 $t$까지 보낸 것을 준다. 곧 $\mathbf{L}^2((0, \ell); \mathbb{C})$에서
   $$
   \begin{aligned}
   &S(x, t) = \sum_{k=1}^{\infty}b_k\sin\frac{k\pi x}{\ell} \\
   &\qquad\quad \cdot e^{-ik^2\pi^2t/(2\ell^2)}, \\
   &b_k = \frac2\ell\int_0^\ell f(y)\sin\frac{k\pi y}{\ell}\,dy
   \end{aligned}
   $$
   이다.

3. (**핵의 영상은 더할 수 없다**) $n = 1$, $\ell > 0$, $t \ne 0$이고 $x, y \in \mathbb{R}$라 하자. 정수 $m$마다 $|K_t(x - y + 2m\ell)| = (2\pi|t|)^{-1/2}$이고
   $$
   \begin{aligned}
   &|K_t(x - y + 2m\ell) \\
   &\quad - K_t(-x - y + 2m\ell)| \\
   &\ = \frac{2}{\sqrt{2\pi|t|}}\Bigl|\sin\frac{x(2m\ell - y)}{t}\Bigr|
   \end{aligned}
   $$
   이다. $m$이 커질 때 뒤의 수가 $0$으로 가는 것은 정확히 $\frac{2x\ell}{t}$과 $\frac{xy}{t}$가 모두 $\pi$의 정수배일 때이고, 그때에는 모든 $m$에서 $0$이다. 따라서 그 경우가 아니면 $m$에 대한 영상의 합은 둘씩 묶어 더해도 수렴하지 않는다.

4. (**벽에 부딪친 파동묶음**) $s, p, x_0 > 0$이고, $u$는 [[gaussian-wave-packets|가우스 파동묶음의 퍼짐]]에서 운동량이 $-p$인 해를 $x_0$만큼 오른쪽으로 민 것이라 하자. $\varphi(x, t) = u(x, t) - u(-x, t)$로 두면, $x > 0$에서 $\varphi(\cdot, t)$는 (1)의 $n = 1$인 $U_-$로 움직이는 해이고 $\varphi(0, t) = 0$이다. 처음에 반직선 위에서 $u$와 다른 정도는
   $$
   \int_0^\infty|u(-x, 0)|^2dx = \frac12\operatorname{erfc}\frac{x_0}{s}
   $$
   이다. 파동묶음의 가운데가 벽에 닿는 시각 $t_* = \frac{x_0}{p}$에는
   $$
   |\varphi(x, t_*)|^2 = 4|u(x, t_*)|^2\sin^2(px)
   $$
   이므로, $x \ge 0$에서 확률밀도는 정확히 $x = \frac{j\pi}{p}$($j = 0, 1, 2, \dots$)에서 $0$이다.
:::

:::english
We treat a particle with zero potential. $U_0$ is the free Schrödinger group, $A_0$ its generator and $K_t$ the free propagator.

**When it applies.** The region is a half-space or an interval, and on each wall either the value is $0$ (Dirichlet) or the normal derivative is $0$ (Neumann). For intervals only the case of two Dirichlet ends is proved below.

**Procedure.** (Step 1) Extend the initial state oddly across a Dirichlet wall and evenly across a Neumann wall; with two walls, repeat. (Step 2) Solve in the whole space without walls. (Step 3) Restrict to the region. The boundary condition follows from the symmetry.

**When it fails.** Curved walls, and corners for which a mirror point falls inside the region. With a potential, one must be able to solve the whole-space problem for the evenly extended potential. With two walls one cannot add the images of the kernel (3); one must add the images of the solution (2).

The method rests on the following facts.

1. (**Half-space**) Let $\Omega = \{x \in \mathbb{R}^n : x_n > 0\}$, $x^* = (x_1, \dots, x_{n-1}, -x_n)$, and let $\rho$ be the map of $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ replacing $f(x)$ by $f(x^*)$. For $w \in \mathbf{L}^2(\Omega; \mathbb{C})$ put $W_\mp w = \operatorname{ext}w \mp \rho\operatorname{ext}w$ (upper sign odd, lower sign even) and $U_\mp(t)w = \operatorname{res}_\Omega U_0(t)W_\mp w$.
   - (i) $U_-$ and $U_+$ are unitary groups on $\mathbf{L}^2(\Omega; \mathbb{C})$ and $W_\mp U_\mp(t) = U_0(t)W_\mp$. The domain of the generator $A_\mp$ is the set of $w$ with $W_\mp w \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$, and $A_\mp w = \operatorname{res}_\Omega A_0W_\mp w$.
   - (ii) If $g \in C_c(\Omega; \mathbb{C})$ and $t \ne 0$, then $q_\mp(x) = \int_\Omega\bigl(K_t(x - y) \mp K_t(x - y^*)\bigr)g(y)\,dy$ is continuously differentiable on $\mathbb{R}^n$ and $U_\mp(t)Jg$ is given by the restriction of $q_\mp$ to $\Omega$. At points with $x_n = 0$ we have $q_- = 0$ and $\partial_nq_+ = 0$.
   - (iii) If $g \in C_c^\infty(\Omega; \mathbb{C})$, there are smooth solutions $u_\mp$ of the free Schrödinger equation on $\mathbb{R}^{n+1}$ such that $U_\mp(t)Jg$ is given by the restriction of $u_\mp(\cdot, t)$ for all $t$, and $u_- = 0$, $\partial_nu_+ = 0$ where $x_n = 0$.

2. (**Interval: image sum and eigenfunction series**) Let $\ell > 0$, $f \in C_c^\infty((0, \ell); \mathbb{C})$, and let $u : \mathbb{R}^2 \to \mathbb{C}$ be the smooth solution on the line whose initial value is $f$ extended by zero. The series $S(x, t) = \sum_{m \in \mathbb{Z}}\bigl(u(x + 2m\ell, t) - u(-x + 2m\ell, t)\bigr)$ and all its termwise partial derivatives converge absolutely and uniformly on every product of two bounded intervals. $S$ is a smooth solution of the free equation on $\mathbb{R}^2$ with $S(0, t) = S(\ell, t) = 0$ and $S(x, 0) = f(x)$ on $[0, \ell]$ (with $f(0) = f(\ell) = 0$). For every $t$ the restriction of $S(\cdot, t)$ to $(0, \ell)$ gives the image of $Jf$ at time $t$ under the group of the particle in a box, that is, in $\mathbf{L}^2((0, \ell); \mathbb{C})$ we have $S(x, t) = \sum_{k=1}^{\infty}b_k\sin\frac{k\pi x}{\ell}\,e^{-ik^2\pi^2t/(2\ell^2)}$ with $b_k = \frac2\ell\int_0^\ell f(y)\sin\frac{k\pi y}{\ell}\,dy$.

3. (**The images of the kernel cannot be added**) Let $n = 1$, $\ell > 0$, $t \ne 0$ and $x, y \in \mathbb{R}$. For every integer $m$ we have $|K_t(x - y + 2m\ell)| = (2\pi|t|)^{-1/2}$ and
   $$
   \begin{aligned}
   &|K_t(x - y + 2m\ell) \\
   &\quad - K_t(-x - y + 2m\ell)| \\
   &\ = \frac{2}{\sqrt{2\pi|t|}}\Bigl|\sin\frac{x(2m\ell - y)}{t}\Bigr|.
   \end{aligned}
   $$
   The latter tends to $0$ as $m$ grows exactly when $\frac{2x\ell}{t}$ and $\frac{xy}{t}$ are both integer multiples of $\pi$, and then it is $0$ for all $m$. Hence, except in that case, the sum of images over $m$ does not converge even when the terms are paired.

4. (**A wave packet hitting the wall**) Let $s, p, x_0 > 0$ and let $u$ be the Gaussian wave packet of momentum $-p$ shifted to the right by $x_0$. Put $\varphi(x, t) = u(x, t) - u(-x, t)$. On $x > 0$ the function $\varphi(\cdot, t)$ evolves by the group $U_-$ of (1) with $n = 1$, and $\varphi(0, t) = 0$. Its initial difference from $u$ on the half-line is $\int_0^\infty|u(-x, 0)|^2dx = \frac12\operatorname{erfc}\frac{x_0}{s}$. At the time $t_* = \frac{x_0}{p}$ when the centre reaches the wall, $|\varphi(x, t_*)|^2 = 4|u(x, t_*)|^2\sin^2(px)$, so on $x \ge 0$ the probability density vanishes exactly at $x = \frac{j\pi}{p}$, $j = 0, 1, 2, \dots$.
:::

## 직관

벽을 거울이라 생각하고, 거울 속에 부호를 바꾼 상태를 하나 둡니다. 둘이 벽 없이 퍼지면 거울 면에서는 언제나 서로 지워져 $0$입니다. 거울 앞에 있는 사람이 보기에는 벽이 있는 것과 같습니다. 부호를 바꾸지 않으면 거울 면에서 두 기울기가 지워져 노이만 조건이 됩니다. 자유 슈뢰딩거 방정식이 뒤집어도 그대로인 것이 이 방법의 전부입니다.

벽이 둘이면 거울 속의 거울이 생겨 영상이 끝없이 많아집니다. [[image-method-for-the-heat-equation|열방정식의 영상법]]에서는 먼 영상의 열핵이 매우 작아 핵을 그대로 더할 수 있었습니다. 여기서는 핵의 절댓값이 거리에 상관없이 같으므로 먼 영상도 가까운 영상만큼 큽니다. 더할 수 있는 것은 매끄러운 처음값에서 나온 해입니다. 그런 상태에는 아주 빠른 몫이 거의 없어서 먼 영상이 정해진 시각 안에 도착하지 못합니다.

같은 까닭에서 어느 식을 쓸지도 정해집니다. 짧은 시간이면 벽에 몇 번 부딪치지 않으므로 영상 몇 개로 충분합니다. 오랜 시간이면 영상이 많이 필요하지만 고유함수 급수의 항의 수는 시간이 지나도 늘지 않습니다.

(4)는 벽에 부딪치는 순간의 모습입니다. 들어오는 파동과 되돌아 나가는 파동이 겹쳐 서 있는 무늬를 만듭니다. 무늬의 간격 $\pi/p$는 파장 $2\pi/p$의 절반입니다.

## 증명

:::idea
홀함수와 짝함수의 공간을 $U_0$이 보존한다는 것을 푸리에 변환으로 본다. 구간에서는 해가 $x^{-2}$의 빠르기로 작아지는 것을 먼저 보이고, 사인 계수를 직선 위의 적분 하나로 모은다.
:::

:::hint
(2)의 사인 계수에서 $y = x + 2m\ell$과 $y = -x + 2m\ell$로 바꾸면 모든 조각이 합쳐져 $\mathbb{R}$ 전체가 된다.
:::

:::proof
**1의 (i)의 증명.** $\rho$는 대각성분이 $1, \dots, 1, -1$인 직교행렬로 변수를 바꾸는 사상이다. [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (4)에 의해 $\mathbf{F}\rho = \rho\mathbf{F}$이고, $e^{-2\pi^2it\lVert \xi \rVert^2}$은 $\xi$를 $\xi^*$로 바꾸어도 같으므로 $\rho U_0(t) = U_0(t)\rho$이다. $X_\mp = \{z : \rho z = \mp z\}$로 두면 $U_0(t)$는 $X_\mp$를 자신으로 보낸다.

$\rho\rho$가 항등사상이므로 $W_\mp w \in X_\mp$이다. $\operatorname{ext}w$와 $\rho\operatorname{ext}w$는 벽의 서로 다른 쪽에만 있으므로 $\langle W_\mp w, W_\mp w' \rangle = 2\langle w, w' \rangle$이고 $\operatorname{res}_\Omega W_\mp w = w$이다. 초평면 $x_n = 0$은 뺄 수 있는 집합이므로 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)에 의해 $z \in X_\mp$는 두 쪽의 제한으로 나뉘고, 아래쪽의 몫은 위쪽의 몫을 뒤집어 $\mp$를 붙인 것이다. 곧 $z = W_\mp\operatorname{res}_\Omega z$이다.

$z = U_0(t)W_\mp w$에 쓰면 $W_\mp U_\mp(t)w = U_0(t)W_\mp w$이다. 여기서 $U_\mp(0)w = w$, $U_\mp(t)U_\mp(r) = \operatorname{res}_\Omega U_0(t)U_0(r)W_\mp = U_\mp(t + r)$, $2\lVert U_\mp(t)w \rVert^2 = \lVert W_\mp w \rVert^2 = 2\lVert w \rVert^2$이 나온다. $t$에 대한 연속성은 $U_0$의 것이다. 따라서 $U_\mp$는 유니터리 군이다. 또
$$
\begin{aligned}
&W_\mp\Bigl(\frac ih(U_\mp(h)w - w)\Bigr) \\
&\ = \frac ih\bigl(U_0(h)W_\mp w - W_\mp w\bigr)
\end{aligned}
$$
이다. $W_\mp$는 노름을 $\sqrt2$배 하고 $X_\mp$는 닫힌집합이므로, 왼쪽 괄호 안이 $h \to 0$에서 수렴하는 것은 정확히 오른쪽이 수렴할 때, 곧 $W_\mp w \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$일 때이다. 그때 $W_\mp A_\mp w = A_0W_\mp w$이고 $\operatorname{res}_\Omega$를 취하면 된다.

**1의 (ii)와 (iii)의 증명.** $G(x)$를 $x_n > 0$에서 $g(x)$, $x_n < 0$에서 $\mp g(x^*)$, $x_n = 0$에서 $0$이라 하자. $g$의 서포트가 $\Omega$의 콤팩트 집합이므로 $G \in C_c(\mathbb{R}^n; \mathbb{C})$이고 $W_\mp Jg = JG$이다. [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (2)에 의해 $U_0(t)JG$는 $\int K_t(x - y)G(y)dy$가 주고, $x_n < 0$인 쪽의 적분에서 $y$를 $y^*$로 바꾸면 이것이 $q_\mp$이다. $K_t$는 매끄럽고 $g$의 서포트가 콤팩트이므로 적분 안에서 미분할 수 있고([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (iv)) $q_\mp$는 연속미분가능하다. $K_t(x^* - y) = K_t(x - y^*)$이므로 $q_\mp(x^*) = \mp q_\mp(x)$이다. 홀함수는 $x_n = 0$에서 $0$이고, 짝인 연속미분가능 함수는 거기에서 $\partial_n$이 $0$이다.

$g$가 매끄러우면 $G \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$이고, [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (2)의 (i)에서 처음값이 $G$인 해를 $u_\mp$로 잡는다. 그 적분식에서 $\mathsf{F}G(\xi^*) = \mp\mathsf{F}G(\xi)$이므로 $u_\mp(x^*, t) = \mp u_\mp(x, t)$이고 벽의 조건은 앞과 같이 나온다.

**2의 증명.** $a, b \ge 0$인 정수와 $T > 0$마다 실수 $C$가 있어 $|t| \le T$이면
$$
|\partial_x^a\partial_t^bu(x, t)| \le \frac{C}{1 + x^2}
$$
임을 먼저 보인다. $\partial_x^a\partial_t^bu(x, t) = \int_{\mathbb{R}}h_t(\xi)e^{2\pi ix\xi}d\xi$이고 $h_t(\xi) = (2\pi i\xi)^a(-2\pi^2i\xi^2)^b\,\mathsf{F}f(\xi)e^{-2\pi^2it\xi^2}$이다. $\mathsf{F}f \in \mathcal{S}(\mathbb{R})$이므로 $|t| \le T$이면 $|h_t|$와 $|h_t''|$은 $t$와 상관없는 수 $C'$에 대하여 $\frac{C'}{1 + \xi^2}$ 이하이다. 부분적분을 두 번 하면 $-4\pi^2x^2$을 곱한 적분은 $\int h_t''(\xi)e^{2\pi ix\xi}d\xi$이므로 주장이 나온다.

따라서 $|x| \le R$, $|m|\ell \ge R$이면 급수의 $m$번째 항과 그 편도함수는 $\frac{2C}{1 + m^2\ell^2}$ 이하이고, [[weierstrass-m-test|바이어슈트라스 M 판정법]]에 의해 모두 고르게 절대수렴한다. 그래서 $S$는 매끄럽고 항마다 미분할 수 있으므로 해이다. $x$를 $-x$로 바꾸면 $S(-x, t) = -S(x, t)$이고, $m$을 하나 밀면 $S(x + 2\ell, t) = S(x, t)$이다. 그래서 $S(0, t) = 0$이고 $S(\ell, t) = S(-\ell, t) = -S(\ell, t)$에서 $S(\ell, t) = 0$이다. $x \in [0, \ell]$이면 $x + 2m\ell$($m \ne 0$)과 $-x + 2m\ell$은 $(0, \ell)$에 들지 않으므로 $S(x, 0) = f(x)$이다.

$\sigma_k(x) = \sin\frac{k\pi x}{\ell}$라 하자. 항마다 적분하고 $y = x + 2m\ell$, $y = -x + 2m\ell$로 바꾸면 $\sigma_k(-y + 2m\ell) = -\sigma_k(y)$이므로
$$
\begin{aligned}
&\int_0^\ell S(x, t)\sigma_k(x)\,dx \\
&\ = \sum_{m \in \mathbb{Z}}\Bigl(\int_{2m\ell}^{(2m+1)\ell}u(y, t)\sigma_k(y)\,dy \\
&\qquad + \int_{(2m-1)\ell}^{2m\ell}u(y, t)\sigma_k(y)\,dy\Bigr) \\
&\ = \int_{\mathbb{R}}u(y, t)\sigma_k(y)\,dy
\end{aligned}
$$
이다. $\sigma_k$는 $e^{\pm ik\pi y/\ell}$의 일차결합이고, $\mathsf{F}u(\cdot, t)$는 $\mathsf{F}f$에 $e^{-2\pi^2it\xi^2}$을 곱한 것이며 이 수는 $\xi = \pm\frac{k}{2\ell}$에서 모두 $e^{-ik^2\pi^2t/(2\ell^2)}$이다. 따라서 위의 적분은 $e^{-ik^2\pi^2t/(2\ell^2)}\int_0^\ell f\sigma_k$이다. 이것은 [[particle-in-a-box|상자 안의 입자]]의 (1)이 주는 계수와 같으므로 두 원소가 같다.

**3의 증명.** $|K_t|$의 값은 정의에서 바로 나온다. $r = 2m\ell - y$라 하면 두 지수의 차는 $\frac{(r + x)^2 - (r - x)^2}{2t} = \frac{2rx}{t}$이고, $|e^{i\alpha} - e^{i\beta}| = 2\bigl|\sin\frac{\alpha - \beta}{2}\bigr|$이므로 등식이 나온다. $\alpha = \frac{2x\ell}{t}$, $\beta = -\frac{xy}{t}$로 두고 $m$이 커질 때 $\sin(m\alpha + \beta)$가 $0$으로 간다고 하자. $\sin((m + 1)\alpha + \beta) = \sin(m\alpha + \beta)\cos\alpha + \cos(m\alpha + \beta)\sin\alpha$이고 $|\cos(m\alpha + \beta)|$는 $1$로 가므로 $\sin\alpha = 0$이다. 그러면 $|\sin(m\alpha + \beta)| = |\sin\beta|$이므로 $\sin\beta = 0$이다. 거꾸로 $\alpha$와 $\beta$가 $\pi$의 정수배이면 모든 $m$에서 $0$이다. 수렴하는 급수의 항은 $0$으로 가므로 마지막 주장이 나온다.

**4의 증명.** $u(\cdot, 0)$은 $\mathcal{S}(\mathbb{R})$의 원소이고 $U_0(t)$는 옮기기와 바꾸어도 되므로 $Ju(\cdot, t) = U_0(t)Ju(\cdot, 0)$이다. $\varphi(\cdot, 0)$은 홀함수이므로 그 반직선 위의 제한을 $w$라 하면 $W_-w = J\varphi(\cdot, 0)$이고, (1)에 의해 $U_-(t)w$는 $U_0(t)J\varphi(\cdot, 0) = J\varphi(\cdot, t)$의 제한이다. $|u(x, 0)|^2 = \frac{1}{\sqrt\pi s}e^{-(x - x_0)^2/s^2}$이므로
$$
\begin{aligned}
&\int_0^\infty|u(-x, 0)|^2dx \\
&\ = \frac{1}{\sqrt\pi}\int_{x_0/s}^{\infty}e^{-y^2}dy
\end{aligned}
$$
이고, 이것은 [[error-function-and-step-data|오차함수와 계단 자료]]의 (1)에 의해 $\frac12\operatorname{erfc}\frac{x_0}{s}$이다.

시각 $t_*$에는 가운데 $x_0 - pt_*$가 $0$이므로, [[gaussian-wave-packets|가우스 파동묶음의 퍼짐]]의 식에서 $u(x, t_*) = v(x)e^{-ipx}$이고 $v$는 짝함수이다. 따라서 $\varphi(x, t_*) = v(x)(e^{-ipx} - e^{ipx}) = -2iv(x)\sin(px)$이고 $|v| = |u(\cdot, t_*)|$는 어디에서도 $0$이 아니다.
:::

## 예시와 반례

:::example[벽 앞에 생기는 줄무늬]
$s = 1$, $p = 10$, $x_0 = 4$라 합시다. 처음에 영상 때문에 생기는 차이는 $\frac12\operatorname{erfc}4 = 7.7 \times 10^{-9}$이므로 처음 상태는 파동묶음과 거의 같습니다. 가운데가 벽에 닿는 시각은 $0.4$이고, 그때 벽이 없었다면 위치의 분산은 $\frac12(1 + 0.16) = 0.58$입니다.

줄무늬의 간격은 $\frac{\pi}{10} = 0.314$입니다. 벽에서 가장 가까운 밝은 곳은 $x = 0.157$ 가까이에 있고 그곳의 확률밀도는 약 $2.05$입니다. 벽이 없을 때의 $0.51$의 네 배입니다. 두 파동의 값이 더해져 두 배가 되고, 제곱해서 네 배가 되었습니다.
:::

:::example[영상을 쓸까, 급수를 쓸까]
$\ell = 1$이고 처음 상태에 들어 있는 운동량이 거의 모두 $-50$과 $50$ 사이라고 합시다. 시각 $t$까지 입자가 가는 거리는 $50t$쯤입니다. $t = 0.01$이면 $0.5$이므로 $m = -1, 0, 1$의 영상으로 충분합니다. $t = 1$이면 $50$이므로 $|m|$이 $25$쯤 되는 영상까지 필요합니다.

고유함수 급수에서는 $k\pi \le 50$인 $k$, 곧 $16$개쯤의 항이면 되고 이 수는 시각에 상관없습니다. 정확한 오차의 한계가 아니라 어느 쪽이 나은지 가늠하는 셈입니다.
:::

:::counterexample[열방정식처럼 핵을 먼저 더하면 된다]
$\ell = 1$, $x = y = \frac12$, $t = \frac{1}{\pi}$이라 합시다. (3)의 수는 $\sqrt2\,\bigl|\sin\bigl(\pi m - \frac\pi4\bigr)\bigr| = 1$입니다. $m$을 아무리 키워도 항이 작아지지 않으므로 급수는 수렴하지 않습니다. 열핵에서 이 자리의 항은 $e^{-cm^2}$의 빠르기로 작아졌습니다. 열방정식의 식에서 $t$를 허수로 바꾸어 적는 것만으로는 뜻이 있는 식이 되지 않습니다.
:::

:::counterexample[벽 쪽으로 당기는 고른 힘이 있을 때]
반직선 $x > 0$에서 $V(x) = Fx$($F > 0$)이고 벽에서 $0$인 문제를 생각합시다. 바닥에서 튀는 공입니다. 처음 상태를 홀로 늘이고 [[particle-in-a-uniform-field|고른 힘을 받는 입자]]의 해를 쓰면 될 것 같지만 틀립니다. $Fx$는 뒤집으면 $-Fx$가 되므로 홀함수가 홀함수로 남지 않고 벽에서 $0$이 깨집니다. 짝으로 늘인 퍼텐셜은 $F|x|$이고, 이것은 고른 힘이 아닙니다.
:::

## 확인 질문

:::check[노이만 벽에 부딪친 (4)의 파동묶음은 시각 $t_*$에 어떤 무늬를 만드는가?]
$u(x, t) + u(-x, t)$를 쓰므로 확률밀도는 $4|u(x, t_*)|^2\cos^2(px)$입니다. 간격은 똑같이 $\frac\pi p$이지만 벽에서는 $0$이 아니라 가장 밝습니다.
:::

:::check[$n = 1$이고 $w(x) = e^{-x}$($x > 0$)이면 $U_-(t)w$는 $t$에 대하여 C¹인가?]
아닙니다. 홀로 늘인 함수는 $0$에서 $-1$에서 $1$로 뛰므로 $\mathbf{H}^2(\mathbb{R}; \mathbb{C})$에 들지 않고, (1)의 (i)에 의해 $w$는 생성작용소의 정의역에 들지 않습니다. 짝으로 늘인 $e^{-|x|}$도 $0$에서 꺾여 있으므로 $U_+(t)w$도 C¹이 아닙니다. 군이 정해지는 것과 미분가능한 해가 되는 것은 다릅니다.
:::
