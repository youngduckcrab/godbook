---
title: 원기둥의 디리클레 문제와 베셀 함수
title_en: The Dirichlet Problem in a Cylinder and Bessel Functions
aliases: [원기둥의 라플라스 방정식, 원기둥과 베셀 함수, 원기둥좌표의 변수분리, Laplace equation in a cylinder, Dirichlet problem in a cylinder]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35C10", "33C10"]
level: grad
summary: "길이가 유한한 원기둥에서 라플라스 방정식의 디리클레 문제를 푼다. 윗면에 자료가 있으면 원판의 고유함수와 쌍곡사인의 급수가, 옆면에 자료가 있으면 사인과 변형 베셀 함수의 급수가 해이다. 원판의 고유함수의 유한 합으로 자료를 고르게 어림할 수 있다는 것을 원판의 그린 함수로 보이고, 두 급수가 자료가 있는 면을 떠나면 지수로 수렴한다는 것을 증명한다."
requires: [separation-of-variables-for-laplace-equation, laplacian-eigenvalues-on-a-disc, zeros-of-bessel-functions, bessel-function, fourier-bessel-expansion, integrals-of-bessel-functions, fourier-series-and-dirichlet-problem, green-function-of-a-bounded-domain, classical-solvability-of-the-poisson-problem, representation-by-green-functions, maximum-principle-on-a-compact-set, divergence-theorem-on-balls-in-rn, polar-coordinates-in-rn, stone-weierstrass-theorem, square-integrable-functions-on-an-open-set, dini-theorem, second-derivative-test, local-extremum-and-partial-derivatives, harmonic-function-in-rn, hyperbolic-cosine-and-sine, absolutely-summable-scalar-function, uniform-limit-of-continuous-maps, trigonometric-polynomial, integral-on-an-open-set, norm-in-inner-product-space, compact-space, interior-and-closure, boundary, open-ball]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "원기둥좌표의 라플라시안과 나뉜 해 laplace.tex:5726–5743, 원판의 고유함수와 베셀 함수 laplace.tex:5897–6062"
    checked: original
    note: "출처의 앞의 곳은 원기둥좌표의 라플라시안을 적고 z 에 기대지 않는 나뉜 해와 중심에서의 거리에만 기대는 해를 적는다. 뒤의 곳은 원판의 고유함수를 베셀 함수로 적는다. 이 항목은 길이가 유한한 원기둥에서 z 에도 기대는 나뉜 해를 쓰고, 그 급수의 수렴과 옆면의 자료를 다루는 (4)의 어림을 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$, $L$은 양수이고 $\mathbb{R}^3$의 점을 $(x', z)$, $x' \in \mathbb{R}^2$, $z \in \mathbb{R}$로 쓴다. $\rho = \lVert x' \rVert$이고
$$
D = \{(x', z) : \rho < R,\ 0 < z < L\}
$$
이다. $D$의 경계는 밑면 $z = 0$, 윗면 $z = L$, 옆면 $\rho = R$로 이루어진다. $B = B(0, 1)$은 $\mathbb{R}^2$의 [[open-ball|열린 공]]이다. 디리클레 문제와 그 해는 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]], 집합 위의 합은 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수와 유한 부분합]]의 것이다.

**윗면의 함수들.** $0$ 이상인 정수 $m$과 자연수 $k$에 대하여 $j_{m,k}$는 [[zeros-of-bessel-functions|베셀 함수의 영점]], $\Phi^{\mathrm{c}}_{m,k}$와 $\Phi^{\mathrm{s}}_{m,k}$($m \ge 1$)는 [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 것이다. 극좌표로 $\operatorname{J}_m(j_{m,k}r)\cos(m\theta)$와 $\operatorname{J}_m(j_{m,k}r)\sin(m\theta)$이다. 이 함수들을 한 줄로 번호 붙이기 위해, 세 쌍 $(m, k, \mathrm{c})$와 $m \ge 1$인 $(m, k, \mathrm{s})$ 전체의 집합을 $\mathcal{I}$라 하고, $\alpha \in \mathcal{I}$의 함수를 $\Phi_\alpha$, 영점 $j_{m,k}$를 $j_\alpha$로 쓴다. $N_\alpha = \int_B\Phi_\alpha^2$은 그 항목의 (4)의 수이다. 유계이고 연속인 $g : B(0, R) \to \mathbb{R}$에 대하여
$$
\begin{aligned}
&c_\alpha(g) \\
&\ = \frac{1}{R^2N_\alpha}\int_{B(0, R)} g(x')\,\Phi_\alpha(x'/R)\,dx'
\end{aligned}
$$
으로 둔다.

**옆면의 함수들.** $0$ 이상인 정수 $m$과 $s \ge 0$에서
$$
\operatorname{I}_m(s) = \sum_{i=0}^{\infty}\frac{1}{i!\,(i + m)!}\Bigl(\frac{s}{2}\Bigr)^{2i+m}
$$
으로 정하고 **변형 베셀 함수**(modified Bessel function)라 한다. [[bessel-function|베셀 함수]]의 $\mathcal{C}_m$으로 $\operatorname{I}_m(s) = (s/2)^m\mathcal{C}_m(s^2/4)$이고, $s > 0$이면 $\operatorname{I}_m(s) > 0$이다. 이 기호는 이 항목에서 쓴다.

다음이 성립한다.

1. (**윗면의 자료**) $g : C(0, R) \to \mathbb{R}$가 연속이고 $\rho = R$에서 $0$이라 하자. 경계값이 윗면에서 $g(x')$이고 나머지에서 $0$인 $\overline{D}$의 디리클레 문제의 해 $u$는 정확히 하나 있고, $0 \le z < L$인 $\overline{D}$의 모든 점에서
   $$
   \begin{aligned}
   u(x', z) = \sum_{\alpha \in \mathcal{I}} &c_\alpha(g)\,\Phi_\alpha(x'/R) \\
   &\cdot \frac{\sinh(j_\alpha z/R)}{\sinh(j_\alpha L/R)}
   \end{aligned}
   $$
   이다. $0 < \delta \le L$이면 이 합은 $z \le L - \delta$에서 고르게 절대수렴한다. $j_\alpha \le M$인 항의 부분합을 몇 번이든 편미분한 것은 $M$이 커질 때 $D$에 포함되는 모든 콤팩트 집합에서 $u$의 같은 편도함수로 고르게 수렴한다.
2. (**중심에서의 거리만의 자료**) (1)에서 $g(x') = \gamma(\rho)$이면 $m = 0$인 항만 남고, $j_k = j_{0,k}$로 쓸 때
   $$
   \begin{aligned}
   u &= \sum_{k=1}^{\infty} c_k\operatorname{J}_0\Bigl(\frac{j_k\rho}{R}\Bigr) \\
   &\qquad \cdot \frac{\sinh(j_kz/R)}{\sinh(j_kL/R)}, \\
   c_k &= \frac{2}{R^2\operatorname{J}_1(j_k)^2} \\
   &\qquad \cdot \int_0^R r\gamma(r)\operatorname{J}_0\Bigl(\frac{j_kr}{R}\Bigr)dr
   \end{aligned}
   $$
   이다.
3. (**윗면에서 1**) $g_i : C(0, R) \to \mathbb{R}$가 연속이고 $\rho = R$에서 $0$이며 $0 \le g_i \le g_{i+1} \le 1$이고, $\rho < R$인 모든 $x'$에서 $g_i(x') \to 1$이라 하자. $g_i$에 대한 (1)의 해는 $z < L$인 $\overline{D}$의 모든 점에서
   $$
   \begin{aligned}
   &U(x', z) = \sum_{k=1}^{\infty}\frac{2\operatorname{J}_0(j_k\rho/R)}{j_k\operatorname{J}_1(j_k)} \\
   &\qquad\qquad \cdot \frac{\sinh(j_kz/R)}{\sinh(j_kL/R)}
   \end{aligned}
   $$
   로 수렴한다.
4. (**옆면의 자료**) $h$가 옆면 $\{\rho = R,\ 0 \le z \le L\}$에서 연속이고 $z = 0$과 $z = L$에서 $0$이라 하자. 옆면의 점을 $(R\cos\theta, R\sin\theta, z)$로 쓰고
   $$
   \begin{aligned}
   a_{m,k} &= \frac{2}{\pi L}\int_0^{2\pi}\!\!\int_0^L h\cos(m\theta) \\
   &\qquad\qquad \cdot \sin\frac{\pi kz}{L}\,dz\,d\theta, \\
   b_{m,k} &= \frac{2}{\pi L}\int_0^{2\pi}\!\!\int_0^L h\sin(m\theta) \\
   &\qquad\qquad \cdot \sin\frac{\pi kz}{L}\,dz\,d\theta
   \end{aligned}
   $$
   라 하자. 경계값이 옆면에서 $h$이고 밑면과 윗면에서 $0$인 $\overline{D}$의 디리클레 문제의 해는 정확히 하나 있고, $\rho < R$인 점 $(\rho\cos\theta, \rho\sin\theta, z)$에서의 값은
   $$
   \begin{aligned}
   &\sum_{k=1}^{\infty}\Bigl(\frac{a_{0,k}}{2}\,\frac{\operatorname{I}_0(\pi k\rho/L)}{\operatorname{I}_0(\pi kR/L)} \\
   &\ + \sum_{m=1}^{\infty}\frac{\operatorname{I}_m(\pi k\rho/L)}{\operatorname{I}_m(\pi kR/L)} \\
   &\quad \cdot \bigl(a_{m,k}\cos(m\theta) \\
   &\qquad + b_{m,k}\sin(m\theta)\bigr)\Bigr) \sin\frac{\pi kz}{L}
   \end{aligned}
   $$
   이다. 이 합은 $0 < \delta < R$일 때 $\rho \le R - \delta$에서 고르게 절대수렴한다. 또 모든 $m$과 $s > 0$, $0 \le t \le 1$에서
   $$
   0 \le \frac{\operatorname{I}_m(ts)}{\operatorname{I}_m(s)} \le 2t^{m/2}e^{-(1-t)s/4}
   $$
   이다($m = 0$이면 $t^{m/2} = 1$로 읽는다).
:::

:::english
Let $R, L > 0$, write points of $\mathbb{R}^3$ as $(x', z)$ with $x' \in \mathbb{R}^2$, $\rho = \lVert x' \rVert$, and let $D = \{\rho < R,\ 0 < z < L\}$. Its boundary consists of the bottom $z = 0$, the top $z = L$ and the lateral surface $\rho = R$. Let $B$ be the open unit disc of $\mathbb{R}^2$.

**Functions for the top.** For integers $m \ge 0$, $k \ge 1$ let $j_{m,k}$ be the zeros of Bessel functions and let $\Phi^{\mathrm{c}}_{m,k}$, $\Phi^{\mathrm{s}}_{m,k}$ ($m \ge 1$) be the eigenfunctions of the entry on the Laplacian on a disc, in polar coordinates $\operatorname{J}_m(j_{m,k}r)\cos(m\theta)$ and $\operatorname{J}_m(j_{m,k}r)\sin(m\theta)$. Let $\mathcal{I}$ be the set of all triples $(m, k, \mathrm{c})$ and $(m, k, \mathrm{s})$ with $m \ge 1$; for $\alpha \in \mathcal{I}$ write $\Phi_\alpha$ for the function, $j_\alpha$ for the zero, and $N_\alpha = \int_B\Phi_\alpha^2$. For bounded continuous $g$ on $B(0, R)$ put $c_\alpha(g) = \frac{1}{R^2N_\alpha}\int_{B(0, R)} g(x')\Phi_\alpha(x'/R)\,dx'$.

**Functions for the lateral surface.** For integers $m \ge 0$ and $s \ge 0$ let $\operatorname{I}_m(s) = \sum_{i=0}^{\infty}\frac{1}{i!(i + m)!}(\frac{s}{2})^{2i+m}$, the **modified Bessel function**. In terms of the functions $\mathcal{C}_m$ of the entry on Bessel functions, $\operatorname{I}_m(s) = (s/2)^m\mathcal{C}_m(s^2/4)$, and $\operatorname{I}_m(s) > 0$ for $s > 0$.

The following hold.

1. (**Data on the top**) Let $g : C(0, R) \to \mathbb{R}$ be continuous and zero for $\rho = R$. The Dirichlet problem on $\overline{D}$ with boundary values $g(x')$ on the top and $0$ elsewhere has exactly one solution $u$, and $u(x', z) = \sum_{\alpha \in \mathcal{I}} c_\alpha(g)\Phi_\alpha(x'/R)\frac{\sinh(j_\alpha z/R)}{\sinh(j_\alpha L/R)}$ at every point of $\overline{D}$ with $0 \le z < L$. For $0 < \delta \le L$ the sum converges absolutely and uniformly for $z \le L - \delta$. Partial derivatives of any order of the partial sums over $j_\alpha \le M$ converge, as $M$ grows, to those of $u$ uniformly on every compact subset of $D$.
2. (**Data depending on the distance from the centre**) If $g(x') = \gamma(\rho)$ in (1), only the terms with $m = 0$ remain, and with $j_k = j_{0,k}$ we have $u = \sum_{k=1}^{\infty} c_k\operatorname{J}_0(\frac{j_k\rho}{R})\frac{\sinh(j_kz/R)}{\sinh(j_kL/R)}$, where $c_k = \frac{2}{R^2\operatorname{J}_1(j_k)^2}\int_0^R r\gamma(r)\operatorname{J}_0(\frac{j_kr}{R})\,dr$.
3. (**The top equal to 1**) Let $g_i : C(0, R) \to \mathbb{R}$ be continuous and zero for $\rho = R$, $0 \le g_i \le g_{i+1} \le 1$, and $g_i(x') \to 1$ whenever $\rho < R$. The solutions in (1) for $g_i$ converge at every point of $\overline{D}$ with $z < L$ to $U(x', z) = \sum_{k=1}^{\infty}\frac{2\operatorname{J}_0(j_k\rho/R)}{j_k\operatorname{J}_1(j_k)}\cdot\frac{\sinh(j_kz/R)}{\sinh(j_kL/R)}$.
4. (**Data on the lateral surface**) Let $h$ be continuous on $\{\rho = R,\ 0 \le z \le L\}$ and zero for $z = 0$ and $z = L$. Writing points of this surface as $(R\cos\theta, R\sin\theta, z)$, put $a_{m,k} = \frac{2}{\pi L}\int_0^{2\pi}\int_0^L h\cos(m\theta)\sin\frac{\pi kz}{L}\,dz\,d\theta$ and $b_{m,k} = \frac{2}{\pi L}\int_0^{2\pi}\int_0^L h\sin(m\theta)\sin\frac{\pi kz}{L}\,dz\,d\theta$. The Dirichlet problem on $\overline{D}$ with boundary values $h$ on the lateral surface and $0$ on the top and bottom has exactly one solution; its value at $(\rho\cos\theta, \rho\sin\theta, z)$ with $\rho < R$ is $\sum_{k=1}^{\infty}\bigl(\frac{a_{0,k}}{2}\frac{\operatorname{I}_0(\pi k\rho/L)}{\operatorname{I}_0(\pi kR/L)} + \sum_{m=1}^{\infty}\frac{\operatorname{I}_m(\pi k\rho/L)}{\operatorname{I}_m(\pi kR/L)}(a_{m,k}\cos(m\theta) + b_{m,k}\sin(m\theta))\bigr)\sin\frac{\pi kz}{L}$. The sum converges absolutely and uniformly for $\rho \le R - \delta$ when $0 < \delta < R$. Moreover $0 \le \operatorname{I}_m(ts)/\operatorname{I}_m(s) \le 2t^{m/2}e^{-(1-t)s/4}$ for all $m$, $s > 0$ and $0 \le t \le 1$, where $t^{m/2}$ is read as $1$ if $m = 0$.
:::

## 직관

원기둥은 원판과 구간의 곱입니다. 그래서 $u = \Phi(x')Z(z)$로 나누면 $\operatorname{lap}'\Phi = -\lambda\Phi$와 $Z'' = \lambda Z$가 됩니다. $\operatorname{lap}'$은 $x'$의 두 좌표에 대한 라플라시안입니다. 이다음은 자료가 어디에 있는지에 달렸습니다.

**윗면에 자료가 있으면** 옆면의 조건이 $0$이므로 원판 방향이 고유값 문제입니다. 원판의 고유함수 $\operatorname{J}_m(j_{m,k}\rho/R)\cos(m\theta)$가 직사각형의 사인 자리에 오고, $z$ 방향은 쌍곡사인입니다. 방사 방향으로는 진동하고 $z$ 방향으로는 지수로 줄어듭니다.

**옆면에 자료가 있으면** 밑면과 윗면의 조건이 $0$이므로 $z$ 방향이 고유값 문제입니다. 거기서 $\sin(\pi kz/L)$이 나오고 $\lambda = -(\pi k/L)^2$의 부호가 바뀝니다. 그러면 방사 방향의 베셀 방정식도 부호가 바뀌어, 진동하는 $\operatorname{J}_m$ 대신 늘 양수이고 커지기만 하는 $\operatorname{I}_m$이 나옵니다. 사인과 쌍곡사인의 관계와 같습니다. 이번에는 $z$ 방향으로 진동하고 안쪽으로 가면서 줄어듭니다.

증명에서 새로 필요한 것은 하나입니다. 가장자리에서 $0$인 연속함수를 원판의 고유함수의 유한 합으로 고르게 어림할 수 있을까요? 직사각형에서는 삼각함수의 곱 공식으로 되었지만 베셀 함수에는 그런 공식이 없습니다. 대신 $(1 - \rho^2)$에 다항식을 곱한 함수부터 봅니다. 이런 함수는 라플라시안이 다시 다항식이라 계수가 $\lambda^{-1}$만큼 작고, 고유함수의 크기는 그린 함수로 $\lambda$의 상수배로 눌립니다. 둘을 곱하면 급수가 고르게 수렴합니다.

## 증명

:::idea
원판의 고유함수 $\Psi$는 $\Psi(x) = -\lambda\int\mathfrak{G}_B(x, y)\Psi(y)\,dy$이므로 $\Psi(x)/\lambda$는 그린 함수의 푸리에 계수입니다. 베셀 부등식으로 이 계수들의 제곱의 합을 모든 $x$에서 한꺼번에 누를 수 있습니다. 나머지는 변수분리 항목의 (1)에 넣을 재료를 모으는 일입니다.
:::

:::hint
$F = -\operatorname{lap}u$일 때 $\int_Bu\Psi = \lambda^{-1}\int_BF\Psi$입니다.
:::

:::hint
원판에서 $0$인 연속함수를 먼저 원 둘레에서 $0$이 되게 고친 뒤 $1 - \lVert x \rVert^2$으로 나누어 보십시오.
:::

:::hint
(4)의 지수 어림은 $\cosh(\lambda\rho/2)$와 견주면 나옵니다. 이 함수의 라플라시안은 $\lambda^2$배보다 작습니다.
:::

:::proof
**1단계: 원판의 고유함수의 크기.** $\alpha \in \mathcal{I}$에 대하여 $\lambda_\alpha = j_\alpha^2$, $\Psi_\alpha = N_\alpha^{-1/2}\Phi_\alpha$로 둔다. 원판 위의 라플라시안의 고윳값의 (1)과 (4)에 의해 $\Psi_\alpha$는 $\mathbb{R}^2$에서 매끄럽고 $-\operatorname{lap}\Psi_\alpha = \lambda_\alpha\Psi_\alpha$이며 원 $\lVert x \rVert = 1$에서 $0$이고, $\int_B\Psi_\alpha\Psi_\beta$는 $\alpha = \beta$이면 $1$, 아니면 $0$이다. $B$는 볼록하므로 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)에 의해 [[green-function-of-a-bounded-domain|그린 함수]] $\mathfrak{G}_B$가 있다. 그 (2)에 의해 $x \ne y$이면
$$
0 \le -\mathfrak{G}_B(x, y) \le \frac{1}{2\pi}\ln\frac{2}{\lVert x - y \rVert}
$$
이고, $B \subseteq B(x, 2)$이므로 [[polar-coordinates-in-rn|극좌표 적분]]의 (3)에 의해
$$
\begin{aligned}
&\int_{B - \{x\}}\mathfrak{G}_B(x, y)^2\,dy \\
&\ \le \frac{1}{4\pi^2}\cdot 2\pi\int_0^2r\ln^2\frac{2}{r}\,dr \\
&\ = \frac{2}{\pi}\int_0^1s\ln^2s\,ds = \frac{1}{2\pi}
\end{aligned}
$$
이다. $\Psi_\alpha$에 [[representation-by-green-functions|그린 함수로 적은 해]]의 (1)을 $f = -\lambda_\alpha\Psi_\alpha$로 쓰면
$$
\frac{\Psi_\alpha(x)}{\lambda_\alpha} = -\int_B\mathfrak{G}_B(x, y)\Psi_\alpha(y)\,dy
$$
이다. 유한집합 $E \subseteq \mathcal{I}$와 $t_\alpha = \Psi_\alpha(x)/\lambda_\alpha$에 대하여 $B - \{x\}$에서 $(\mathfrak{G}_B(x, \cdot) + \sum_{\alpha \in E}t_\alpha\Psi_\alpha)^2$을 적분하면([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (1)) $0$ 이상이므로, 모든 $x \in B$에서
$$
\sum_{\alpha \in E}\Bigl(\frac{\Psi_\alpha(x)}{\lambda_\alpha}\Bigr)^2 \le \frac{1}{2\pi} \qquad (\mathrm{A})
$$
이다. 특히 $\overline{B}$에서 $|\Psi_\alpha| \le \lambda_\alpha/\sqrt{2\pi}$이다.

**2단계: 다항식이 주는 함수.** $P$가 두 변수의 다항식이고 $w(x) = (1 - \lVert x \rVert^2)P(x)$라 하자. $F = -\operatorname{lap}w$도 다항식이다. $w$와 $\Psi_\alpha$가 원에서 $0$이므로 벡터장 $w\operatorname{grad}\Psi_\alpha - \Psi_\alpha\operatorname{grad}w$에 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (1)을 쓰면 $\int_Bw\Psi_\alpha = \lambda_\alpha^{-1}\int_BF\Psi_\alpha$이다. $f_\alpha = \int_BF\Psi_\alpha$로 쓰면 1단계의 끝과 같은 논법으로 유한집합마다 $\sum f_\alpha^2 \le \int_BF^2$이다. 코시–슈바르츠 부등식과 (A)에 의해 유한집합 $E$와 $x \in \overline{B}$에서
$$
\sum_{\alpha \in E}\frac{|f_\alpha|}{\lambda_\alpha}|\Psi_\alpha(x)| \le \frac{1}{\sqrt{2\pi}}\Bigl(\sum_{\alpha \in E}f_\alpha^2\Bigr)^{1/2}
$$
이다. 오른쪽은 $x$에 상관없고, $\sum_\alpha f_\alpha^2 < \infty$이므로 $E$가 어떤 유한집합과 서로소이면 얼마든지 작다. 따라서 $\sum_\alpha\lambda_\alpha^{-1}f_\alpha\Psi_\alpha$는 $\overline{B}$에서 고르게 절대수렴하고 합 $S$는 연속이며, $\int_BS\Psi_\alpha = \lambda_\alpha^{-1}f_\alpha = \int_Bw\Psi_\alpha$이다. 원판 위의 라플라시안의 고윳값의 (6)에 의해 $S = w$이다. 곧 $w$는 $\Phi_\alpha$들의 유한 일차결합으로 고르게 어림된다.

**3단계: 가장자리에서 0 인 함수.** $g : \overline{B} \to \mathbb{R}$가 연속이고 원에서 $0$이며 $\varepsilon > 0$이라 하자. $g_\varepsilon = \max(g - \varepsilon, 0) + \min(g + \varepsilon, 0)$은 $|g - g_\varepsilon| \le \varepsilon$이고 원의 둘레에서 $0$이므로, $g_\varepsilon(x)/(1 - \lVert x \rVert^2)$을 원에서 $0$으로 둔 함수는 연속이다. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)에 의해 이것과 $\varepsilon$ 이하로 다른 다항식 $P$가 있고, $|g_\varepsilon - (1 - \lVert x \rVert^2)P| \le \varepsilon$이다. 2단계와 합하면 $g$는 $\Phi_\alpha$들의 유한 일차결합으로 고르게 어림된다.

**4단계: (1).** $v_\alpha(x', z) = \Phi_\alpha(x'/R)\sinh(j_\alpha z/R)/\sinh(j_\alpha L/R)$로 둔다. $x'$에 대한 라플라시안은 $-j_\alpha^2/R^2$배, $z$에 대한 이계 편도함수는 $j_\alpha^2/R^2$배이므로 $v_\alpha$는 조화이고, 윗면에서 $\Phi_\alpha(x'/R)$, 나머지 경계에서 $0$이다. $\overline{D}$의 내부는 $D$이다. $\varphi \in C(\partial D)$에 대하여 $L_\alpha(\varphi)$를 윗면의 값의 $c_\alpha$라 하면, $x' = Ry$로 바꾸어 1단계의 직교성에서 $v_\beta$의 경계값에서의 값은 $\beta = \alpha$일 때만 $1$이고 나머지는 $0$이며, 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
|L_\alpha(\varphi)| &\le \frac{1}{N_\alpha}\max|\varphi|\int_B|\Phi_\alpha| \\
&\le \sqrt{\frac{\pi}{N_\alpha}}\,\max|\varphi|
\end{aligned}
$$
이다. 자료는 3단계에 의해($R$만큼 늘여서) $v_\alpha$들의 경계값의 유한 일차결합으로 고르게 어림된다. 따라서 [[separation-of-variables-for-laplace-equation|라플라스 방정식의 변수분리]]의 (1)의 (ii)에 의해 해가 있고, 유일성은 최대 원리의 (4)이다.

$0 < \delta \le L$이고 $z \le L - \delta$라 하자. $0 \le a \le b$, $b > 0$이면 $\sinh a/\sinh b \le e^{-(b-a)}$이므로 $|v_\alpha| \le \sqrt{N_\alpha}\,\frac{j_\alpha^2}{\sqrt{2\pi}}e^{-j_\alpha\delta/R}$이다. $s > 0$에서 $s^6e^{-s} \le 6!$이므로, $c_\alpha = \sqrt{\pi/N_\alpha}$로 둘 때
$$
\begin{aligned}
c_\alpha\sup_{z \le L - \delta}|v_\alpha| &\le \frac{j_\alpha^2}{\sqrt{2}}e^{-j_\alpha\delta/R} \\
&\le \frac{720}{\sqrt{2}}\Bigl(\frac{R}{\delta}\Bigr)^6\frac{1}{j_\alpha^4} \qquad (\mathrm{B})
\end{aligned}
$$
이다. [[fourier-bessel-expansion|푸리에–베셀 전개]]의 (3)에 의해
$$
\begin{aligned}
\sum_{\alpha \in \mathcal{I}}\frac{1}{j_\alpha^4} &\le 2\sum_{m=0}^{\infty}\frac{1}{16(m + 1)^2(m + 2)} \\
&< \infty
\end{aligned}
$$
이므로 변수분리 항목의 (1)의 (ii)의 $T_D$가 유한하고 급수의 말이 모두 나온다. $j_{m,k} \ge j_{m,1} > 2\sqrt{m + 1}$이고 $m$마다 $j_{m,k}$는 $k$가 커지며 $\infty$로 가므로(베셀 함수의 영점의 (1), (2)) $j_\alpha \le M$인 $\alpha$는 유한 개이다. 도함수에 관한 말은 그 항목의 (1)의 (iii)이다.

**5단계: (2)와 (3).** $g(x') = \gamma(\rho)$이면 극좌표로 적분할 때 $m \ge 1$인 $c_\alpha(g)$에 $\int_0^{2\pi}\cos(m\theta)\,d\theta = 0$이나 $\int_0^{2\pi}\sin(m\theta)\,d\theta = 0$이 곱해진다. $m = 0$이면 $N_\alpha = \pi\operatorname{J}_1(j_k)^2$이므로 (2)의 $c_k$가 된다. $\gamma = 1$이면 [[integrals-of-bessel-functions|베셀 함수가 든 적분]]의 (1)에 의해 $\int_0^Rr\operatorname{J}_0(j_kr/R)\,dr = \frac{R^2}{j_k}\operatorname{J}_1(j_k)$이므로 $c_k = \frac{2}{j_k\operatorname{J}_1(j_k)}$이다.

(3)에서 $\eta_i = \bigl(\frac{1}{R^2}\int_{B(0,R)}(1 - g_i)^2\bigr)^{1/2}$이라 하자. 코시–슈바르츠 부등식에 의해 $|c_\alpha(g_i) - c_\alpha(1)| \le N_\alpha^{-1/2}\eta_i$이고, (B)에서 $z \le L - \delta$이면
$$
\sum_\alpha|c_\alpha(g_i) - c_\alpha(1)||v_\alpha| \le \frac{\eta_i}{\sqrt{\pi}}\,T_D
$$
이다. $r < R$일 때 $C(0, r)$에서 [[dini-theorem|디니 정리]]에 의해 $g_i$는 $1$로 고르게 수렴하고, 나머지 고리의 넓이는 $r$을 $R$에 가깝게 하면 얼마든지 작다. $0 \le 1 - g_i \le 1$이므로 $\eta_i \to 0$이다. 방사형이 아닌 $g_i$여도 $c_\alpha(1)$은 $m \ge 1$이면 $0$이므로 극한은 (3)의 식이다.

**6단계: 변형 베셀 함수의 함수들.** $\lambda > 0$이라 하고 $x' \in \mathbb{R}^2$에서
$$
E_m(x') = \Bigl(\frac{\lambda}{2}\Bigr)^m\mathcal{C}_m\Bigl(\frac{\lambda^2\rho^2}{4}\Bigr)\operatorname{hc}_m(x')
$$
로 둔다. $\operatorname{hc}_m$은 [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 조화다항식이고 $\rho^m\cos(m\theta)$이므로 $E_m = \operatorname{I}_m(\lambda\rho)\cos(m\theta)$이다. $\omega = \lambda^2\rho^2/4$로 쓰면 $\lVert\operatorname{grad}\omega\rVert^2 = \lambda^2\omega$, $\operatorname{lap}\omega = \lambda^2$이고, 그 항목의 (2)의 편도함수에서 $\langle x', \operatorname{grad}\operatorname{hc}_m\rangle = m\operatorname{hc}_m$이므로 $\langle\operatorname{grad}\omega, \operatorname{grad}\operatorname{hc}_m\rangle = \frac{\lambda^2m}{2}\operatorname{hc}_m$이다. 베셀 함수의 (1)의 (i)과 (ii)에 의해
$$
\begin{aligned}
&\operatorname{lap}\bigl(\mathcal{C}_m(\omega)\operatorname{hc}_m\bigr) \\
&= \lambda^2\bigl(\omega\,\mathcal{C}_{m+2}(\omega) \\
&\qquad + (m + 1)\mathcal{C}_{m+1}(\omega)\bigr)\operatorname{hc}_m \\
&= \lambda^2\,\mathcal{C}_m(\omega)\operatorname{hc}_m
\end{aligned}
$$
이다. 곧 $\mathbb{R}^2$에서 $\operatorname{lap}E_m = \lambda^2E_m$이고, $\operatorname{hc}_m$을 $\operatorname{hs}_m$으로 바꾸어도 같다.

**7단계: (4)의 어림.** $0 \le t \le 1$, $s > 0$이라 하자. 급수의 항마다 $(ts/2)^{2i+m} \le t^m(s/2)^{2i+m}$이므로 $\operatorname{I}_m(ts) \le t^m\operatorname{I}_m(s)$이다. 다음으로
$$
\begin{aligned}
\frac{\operatorname{I}_m(ts)}{\operatorname{I}_m(s)} &\le \frac{\cosh(ts/2)}{\cosh(s/2)} \\
&\le 2e^{-(1-t)s/2} \qquad (\mathrm{C})
\end{aligned}
$$
를 보인다. 뒤의 부등식은 $\frac{1}{2}e^a \le \cosh a \le e^a$($a \ge 0$)에서 나온다. 앞의 부등식을 위해 6단계의 $E_m$을 $\lambda = s$로 두고, $\overline{B}$에서
$$
\begin{aligned}
b(x') &= \frac{\cosh(s\rho/2)}{\cosh(s/2)}, \\
w &= b - \frac{E_m}{\operatorname{I}_m(s)}
\end{aligned}
$$
라 하자. $\cosh(s\rho/2)$는 $\rho^2$의 멱급수이므로 $b$는 $\mathbb{R}^2$에서 매끄럽다. $\rho > 0$에서 $\sinh a \le a\cosh a$($a \ge 0$)를 쓰면
$$
\begin{aligned}
&\operatorname{lap}\cosh\frac{s\rho}{2} \\
&= \frac{s^2}{4}\cosh\frac{s\rho}{2} + \frac{s}{2\rho}\sinh\frac{s\rho}{2} \\
&\le \frac{s^2}{2}\cosh\frac{s\rho}{2}
\end{aligned}
$$
이고, 연속이므로 원점에서도 그렇다. 따라서 $B$에서 $\operatorname{lap}w \le \frac{s^2}{2}b - s^2\frac{E_m}{\operatorname{I}_m(s)} = s^2w - \frac{s^2}{2}b < s^2w$이다. 원에서 $w = 1 - \cos(m\theta) \ge 0$이다. $w$의 최솟값이 음수라면 그것은 $B$의 점 $p$에서 나오고 $\operatorname{lap}w(p) < s^2w(p) < 0$이므로 어떤 $i$에서 $\partial_i\partial_iw(p) < 0$이다. [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (2)에 의해 $\partial_iw(p) = 0$이므로 [[second-derivative-test|이계도함수 판정법]]의 (3)에 의해 $w$는 $p$를 지나 $x_i$축에 나란한 직선에서 $p$에서 엄격한 극대이고, 이것은 최솟값이라는 것에 어긋난다. 그러므로 $w \ge 0$이고, $\theta = 0$에서 (C)의 앞부분을 얻는다.

두 어림의 기하평균은 $\sqrt{2}\,t^{m/2}e^{-(1-t)s/4}$이므로 (4)의 어림이 성립한다.

**8단계: (4).** $\lambda_k = \pi k/L$로 두고 $m \ge 0$, $k \ge 1$에 대하여
$$
\begin{aligned}
v^{\mathrm{c}}_{m,k} &= \frac{\operatorname{I}_m(\lambda_k\rho)}{\operatorname{I}_m(\lambda_kR)}\cos(m\theta) \\
&\qquad \cdot \sin(\lambda_kz), \\
v^{\mathrm{s}}_{m,k} &= \frac{\operatorname{I}_m(\lambda_k\rho)}{\operatorname{I}_m(\lambda_kR)}\sin(m\theta) \\
&\qquad \cdot \sin(\lambda_kz) \quad (m \ge 1)
\end{aligned}
$$
라 하자. 6단계에 의해 $\mathbb{R}^3$에서 매끄럽고 조화이다. 밑면과 윗면에서 $0$이고 옆면에서 $\cos(m\theta)\sin(\lambda_kz)$나 $\sin(m\theta)\sin(\lambda_kz)$이다. $\varphi \in C(\partial D)$의 옆면의 값으로 계산한 $\frac{1}{2}a_{0,k}$, $a_{m,k}$, $b_{m,k}$($m \ge 1$)를 선형사상으로 잡으면, 삼각함수의 직교성에 의해 자기 함수에서 $1$, 나머지에서 $0$이고, 크기는 $4\max|\varphi|$ 이하이다.

어림을 확인하자. 옆면의 집합 $\Gamma$는 콤팩트이다. $h$를 3단계처럼 $z = 0$, $z = L$의 둘레에서 $0$인 $h_\varepsilon$으로 바꾸면 $h_\varepsilon/\sin(\pi z/L)$은($z = 0, L$에서 $0$으로 두어) $\Gamma$에서 연속이다. $x_1$, $x_2$, $\cos(\pi z/L)$의 다항식으로 주어지는 $\Gamma$ 위의 함수 전체는 곱에 닫혀 있고 $1$을 포함하며 점을 가르므로, 스톤–바이어슈트라스 정리의 (3)에 의해 그런 함수 하나가 이것과 $\varepsilon$ 이하로 다르다. 거기에 $\sin(\pi z/L)$을 곱한 것을 본다. $x_1 = R\cos\theta$, $x_2 = R\sin\theta$의 다항식은 $\cos(m\theta)$, $\sin(m\theta)$들의 유한 일차결합이고, $\sin(\pi z/L)\cos^i(\pi z/L)$은 $\sin(\lambda_kz)$들의 유한 일차결합이다. 그래서 자료는 위의 함수들의 경계값의 유한 일차결합으로 고르게 어림된다.

$0 < \delta < R$, $t = (R - \delta)/R$이라 하자. $\operatorname{I}_m$은 증가하므로 $\rho \le R - \delta$에서 7단계에 의해
$$
|v_{m,k}| \le 2t^{m/2}e^{-\pi k\delta/(4L)}
$$
이고, $m \ge 0$과 $k \ge 1$에 걸친 합은 등비급수 둘의 곱이어서 유한하다. 변수분리 항목의 (1)의 (ii)를 쓰면 (4)의 나머지가 모두 나온다.
:::

## 예시와 반례

:::example[윗면만 1도인 원기둥의 가운데]
$R = L = 1$이고 윗면에서 $1$, 나머지에서 $0$이라 합시다. 축의 가운데 $(0, 0, \frac{1}{2})$에서 (3)의 급수는
$$
\sum_{k=1}^{\infty}\frac{1}{j_k\operatorname{J}_1(j_k)\cosh(j_k/2)}
$$
입니다. $j_1 \approx 2.4048$, $j_2 \approx 5.5201$을 넣으면 처음 네 항은 약 $0.44148$, $-0.06712$, $0.01124$, $-0.00201$이고 합은 약 $0.38391$로 갑니다. 항이 셋만 있어도 소수 둘째 자리까지 맞습니다.
:::

:::example[옆면에 사인 하나]
옆면의 자료가 $h = \sin(\pi z/L)$이면 (4)에서 $a_{0,1} = 2$이고 나머지 계수는 $0$이므로
$$
u = \frac{\operatorname{I}_0(\pi\rho/L)}{\operatorname{I}_0(\pi R/L)}\sin\frac{\pi z}{L}
$$
입니다. $R = L = 1$이면 가운데의 값은 $1/\operatorname{I}_0(\pi) \approx 0.1826$입니다. 옆면에서 준 봉우리의 높이 $1$이 축에서는 다섯 가운데 하나도 남지 않습니다.
:::

:::example[중심각에 따라 변하는 자료]
윗면의 자료가 $g(x') = \operatorname{J}_1(j_{1,1}\rho/R)\cos\theta$이면 급수는 한 항으로 끝나고
$$
u = \operatorname{J}_1\Bigl(\frac{j_{1,1}\rho}{R}\Bigr)\cos\theta\,\frac{\sinh(j_{1,1}z/R)}{\sinh(j_{1,1}L/R)}
$$
입니다. $j_{1,1} \approx 3.8317$이 $j_{0,1} \approx 2.4048$보다 크므로 방사형인 자료보다 빨리 사라집니다.
:::

:::counterexample[푸리에–베셀 전개의 고른 수렴을 그대로 쓰기]
푸리에–베셀 전개의 (4)는 $e_{m,k}(r)$, 곧 $\sqrt{r}\operatorname{J}_m(j_{m,k}r)$의 상수배로 적은 급수가 고르게 수렴한다는 것입니다. 여기서 $\sqrt{r}$로 나누면 $r = 0$ 가까이에서 오차가 커질 수 있습니다. 오차의 크기가 $\varepsilon$이어도 나눈 뒤에는 $\varepsilon/\sqrt{r}$까지밖에 보장되지 않기 때문입니다. 축 위의 온도가 궁금한 문제에서 이 틈은 사소하지 않습니다. 증명의 1단계가 그린 함수를 쓴 까닭입니다.
:::

:::remark[어느 쪽에 진동을 둘지]
한 면의 자료를 다룰 때 진동은 늘 자료가 있는 면을 **따라** 일어나고, 그 면에서 멀어지는 방향으로는 지수로 줄어듭니다. 윗면의 자료에는 원판의 고유함수와 쌍곡사인, 옆면의 자료에는 사인과 $\operatorname{I}_m$입니다. 거꾸로 짝지으면 조건이 $0$인 면을 맞출 수 없습니다.
:::

## 확인 질문

:::check[$R = L = 1$에서 옆면이 $1$이고 밑면과 윗면이 $0$에 가까워지게 하면 가운데의 값은 얼마로 갑니까?]
(3)의 $g_i$에 대하여 윗면과 밑면에서 $1 - g_i$, 옆면에서 $1$인 연속 자료를 생각합니다. 그 해는 상수 $1$에서 윗면의 자료 $g_i$의 해와 밑면의 자료 $g_i$의 해를 뺀 것입니다. $i$를 키우면 가운데의 값은 $1 - 2 \cdot 0.38391 \approx 0.2322$로 갑니다. (4)의 계수 $\frac{1}{2}a_{0,k} = \frac{4}{\pi k}$($k$는 홀수)를 형식적으로 넣은 급수도 같은 수를 줍니다.
:::

:::check[$L$이 $R$에 비해 아주 크고 윗면의 자료가 방사형이면, 밑면 쪽에서 $u$는 대략 어떤 모양입니까?]
$j_{m,k}$ 가운데 가장 작은 $j_{0,1} \approx 2.405$의 항이 남습니다. $c_1 \ne 0$이면
$$
u \approx c_1\operatorname{J}_0\Bigl(\frac{j_{0,1}\rho}{R}\Bigr)\frac{\sinh(j_{0,1}z/R)}{\sinh(j_{0,1}L/R)}
$$
이고, 윗면에서 $R$만큼 내려갈 때마다 크기가 약 $e^{-2.405} \approx 0.09$배가 됩니다.
:::
