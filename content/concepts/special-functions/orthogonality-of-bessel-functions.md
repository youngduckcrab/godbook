---
title: 베셀 함수의 직교성
title_en: Orthogonality of Bessel Functions
aliases: [로멜 적분, 푸리에–베셀 계의 직교성, "Lommel's integrals", "orthogonality of Bessel functions"]
kind: theorem
field: special-functions
msc: ["33C10", "42C05"]
level: undergrad
summary: "차수 ν 가 −1 보다 클 때 구간 (0, 1] 에서 xJ_ν(λx)J_ν(μx) 의 적분을 끝점 1 에서의 값으로 적는다. 그 결과로 J_ν 의 서로 다른 양의 영점 j, k 로 만든 J_ν(jx) 와 J_ν(kx) 가 가중치 x 에 대하여 직교한다는 것과 제곱의 적분의 값을 얻는다."
requires: [bessel-function, zeros-of-bessel-functions, derivative, square-root-exists, improper-integral, absolute-convergence-of-improper-integrals, normed-space-examples, orthonormal-family, chain-rule, limits-of-exponential-logarithm-and-powers, calculus-of-complex-valued-improper-integrals, bessel-differential-equation, bessel-recurrence-relations, interlacing-of-bessel-zeros, improper-and-riemann-integral]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "Problem 4.12 (p.127)"
    checked: original
    note: "(2)를 구간의 길이 a 로 적은 식이고 차수가 0 이상일 때의 연습문제이다. 베셀 방정식에 도함수를 곱하라는 도움말도 이 출처의 것이다. 이 항목은 차수가 −1 보다 클 때 증명한다."
  - ref: langowski-nowak-bessel-zeros
    loc: "2절, 식 (9)와 2.3소절, Theorem 2.1 바로 앞의 단락 (p.3)"
    checked: original
    note: "(3)의 직교성과 정규화 상수가 로멜의 적분에서 나온다고 적고 다른 책의 공식을 가리킨다. 증명은 싣지 않는다. 출처의 함수 ψ 가 (4)의 함수이다. J_1 의 영점으로 늘인 J_0 의 직교(예시 '영점이 아닌 수에서도 직교할 수 있다')는 출처의 푸리에–디니 계에서 차수와 H 가 0 인 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
베셀 함수 $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$는 [[bessel-function|베셀 함수]], 영점 $j_{\nu,n}$은 [[zeros-of-bessel-functions|베셀 함수의 영점]]의 것이다. 도함수는 [[derivative]], 제곱근은 [[square-root-exists]], $(0, 1]$ 위의 이상적분과 절대수렴은 [[improper-integral]], [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 것이다. $C([0, 1], \mathbb{R})$의 내적 $\langle f, g \rangle = \int_0^1 f(x)\,g(x)\,dx$는 [[normed-space-examples|노름공간의 예]], 정규직교 집합은 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 것이다. 이 항목에서 $\int_0^1$은 따로 적지 않으면 $(0, 1]$ 위의 이상적분이다.

$\nu > -1$인 실수 $\nu$를 고정한다. $\lambda$와 $\mu$는 양수이고 $m$과 $n$은 자연수이다. $\int_0^1 x\operatorname{J}_\nu(\lambda x)\operatorname{J}_\nu(\mu x)\,dx$는 절대수렴하고, 다음이 성립한다.

1. (**두 함수의 곱**)
   $$
   \begin{aligned}
   &(\lambda^2 - \mu^2) \\
   &\quad \cdot \int_0^1 x\operatorname{J}_\nu(\lambda x)\operatorname{J}_\nu(\mu x)\,dx \\
   &= \mu\operatorname{J}_\nu(\lambda)\operatorname{J}_\nu'(\mu) \\
   &\quad - \lambda\operatorname{J}_\nu'(\lambda)\operatorname{J}_\nu(\mu)
   \end{aligned}
   $$
   이다.
2. (**제곱**)
   $$
   \begin{aligned}
   &2\int_0^1 x\operatorname{J}_\nu(\lambda x)^2\,dx \\
   &\quad = \operatorname{J}_\nu'(\lambda)^2 \\
   &\qquad + \Bigl(1 - \frac{\nu^2}{\lambda^2}\Bigr)\operatorname{J}_\nu(\lambda)^2
   \end{aligned}
   $$
   이다.
3. (**영점에서의 직교**) $m \ne n$이면
   $$
   \int_0^1 x\operatorname{J}_\nu(j_{\nu,m}x)\operatorname{J}_\nu(j_{\nu,n}x)\,dx = 0
   $$
   이고
   $$
   \begin{aligned}
   &\int_0^1 x\operatorname{J}_\nu(j_{\nu,n}x)^2\,dx \\
   &\quad = \frac{\operatorname{J}_{\nu+1}(j_{\nu,n})^2}{2} > 0
   \end{aligned}
   $$
   이다.
4. (정규직교 집합) $\nu \ge 0$이라 하자. $e_{\nu,n}(0) = 0$과
   $$
   \begin{gathered}
   e_{\nu,n}(x) = \frac{\sqrt{2x}\,\operatorname{J}_\nu(j_{\nu,n}x)}{|\operatorname{J}_{\nu+1}(j_{\nu,n})|} \\
   (0 < x \le 1)
   \end{gathered}
   $$
   로 정한 함수 $e_{\nu,n} : [0, 1] \to \mathbb{R}$는 연속이고 $e_{\nu,n}(1) = 0$이다. $m \ne n$이면 $\langle e_{\nu,m}, e_{\nu,n} \rangle = 0$이고 $\langle e_{\nu,n}, e_{\nu,n} \rangle = 1$이다. 곧 $\{e_{\nu,n} : n \in \mathbb{N}\}$은 $C([0, 1], \mathbb{R})$의 정규직교 집합이다.
:::

:::english
The Bessel functions $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$ and their zeros $j_{\nu,n}$ are those of their entries. Derivatives, square roots, improper integrals on $(0, 1]$ and absolute convergence are those of their entries, as are the inner product $\langle f, g \rangle = \int_0^1 f(x)\,g(x)\,dx$ on $C([0, 1], \mathbb{R})$ and orthonormal sets. Unless stated otherwise $\int_0^1$ is an improper integral on $(0, 1]$.

Fix a real $\nu > -1$. Here $\lambda$ and $\mu$ are positive and $m$ and $n$ are natural numbers. The integral $\int_0^1 x\operatorname{J}_\nu(\lambda x)\operatorname{J}_\nu(\mu x)\,dx$ converges absolutely, and the following hold.

1. (**Product of two functions**)
   $$
   \begin{aligned}
   &(\lambda^2 - \mu^2) \\
   &\quad \cdot \int_0^1 x\operatorname{J}_\nu(\lambda x)\operatorname{J}_\nu(\mu x)\,dx \\
   &= \mu\operatorname{J}_\nu(\lambda)\operatorname{J}_\nu'(\mu) \\
   &\quad - \lambda\operatorname{J}_\nu'(\lambda)\operatorname{J}_\nu(\mu) .
   \end{aligned}
   $$
2. (**Square**)
   $$
   \begin{aligned}
   &2\int_0^1 x\operatorname{J}_\nu(\lambda x)^2\,dx \\
   &\quad = \operatorname{J}_\nu'(\lambda)^2 \\
   &\qquad + \Bigl(1 - \frac{\nu^2}{\lambda^2}\Bigr)\operatorname{J}_\nu(\lambda)^2 .
   \end{aligned}
   $$
3. (**Orthogonality at the zeros**) If $m \ne n$, then
   $$
   \int_0^1 x\operatorname{J}_\nu(j_{\nu,m}x)\operatorname{J}_\nu(j_{\nu,n}x)\,dx = 0 ,
   $$
   and
   $$
   \begin{aligned}
   &\int_0^1 x\operatorname{J}_\nu(j_{\nu,n}x)^2\,dx \\
   &\quad = \frac{\operatorname{J}_{\nu+1}(j_{\nu,n})^2}{2} > 0
   \end{aligned} .
   $$
4. (An orthonormal set) Let $\nu \ge 0$. The function $e_{\nu,n} : [0, 1] \to \mathbb{R}$ given by $e_{\nu,n}(0) = 0$ and
   $$
   \begin{gathered}
   e_{\nu,n}(x) = \frac{\sqrt{2x}\,\operatorname{J}_\nu(j_{\nu,n}x)}{|\operatorname{J}_{\nu+1}(j_{\nu,n})|} \\
   (0 < x \le 1)
   \end{gathered}
   $$
   is continuous and $e_{\nu,n}(1) = 0$. If $m \ne n$ then $\langle e_{\nu,m}, e_{\nu,n} \rangle = 0$, and $\langle e_{\nu,n}, e_{\nu,n} \rangle = 1$. That is, $\{e_{\nu,n} : n \in \mathbb{N}\}$ is an orthonormal set in $C([0, 1], \mathbb{R})$.
:::

## 직관

함수 $\sin(n\pi x)$들이 $[0, 1]$에서 직교하는 까닭은 모두 끝점에서 $0$이고 $y'' = -\lambda^2y$를 서로 다른 $\lambda$로 만족하기 때문입니다. 두 방정식을 엇갈려 곱해 빼고 적분하면 안쪽 항은 지워지고 끝점의 값만 남습니다. 베셀 함수도 같습니다. $y(x) = \operatorname{J}_\nu(\lambda x)$는
$$
(xy')' = \frac{\nu^2}{x}y - \lambda^2xy
$$
를 만족하는데, $\frac{\nu^2}{x}y$는 $\lambda$에 따라 달라지지 않으므로 지워지고 $\lambda^2xy$만 남습니다. 그래서 적분에 가중치 $x$가 붙습니다.

그림으로는 모두 같은 그래프 $\operatorname{J}_\nu$를 가로로 줄인 것들입니다. $n$번째 함수는 $\operatorname{J}_\nu$의 $n$번째 영점이 $x = 1$에 오도록 줄인 것입니다. 가중치 $x$는 평면의 극좌표에서 넓이를 잴 때 나오는 $r$와 같은 것입니다.

(1)은 $\lambda = \mu$이면 $0 = 0$이라 아무것도 알려 주지 않습니다. 그래서 제곱의 적분 (2)는 따로 구합니다. 방정식에 도함수를 곱하는 것은 역학에서 운동방정식에 속도를 곱해 에너지를 얻는 것과 같은 방법입니다.

$-1 < \nu < 0$이면 $\operatorname{J}_\nu(\lambda x)$는 $0$ 근처에서 유계가 아닙니다. 그래도 제곱에 $x$를 곱한 것의 크기는 $x^{2\nu+1}$ 정도이고 $2\nu + 1 > -1$이므로 적분은 수렴합니다.

## 증명

:::idea
적분할 식을 어떤 함수의 도함수로 적는다. 끝점 $1$에서의 값이 오른쪽 식이고, 끝점 $0$에서의 극한은 $0$이다. 뒤의 것을 보이려면 도함수를 점화식으로 바꾸어 크기가 $x^{2\nu+2}$의 상수배 이하임을 드러낸다.
:::

:::hint
$y(x) = \operatorname{J}_\nu(\lambda x)$, $z(x) = \operatorname{J}_\nu(\mu x)$일 때 $x(yz' - y'z)$를 미분해 보자.
:::

:::hint
$\nu < 0$이면 $x\,y\,z'$과 $x\,y'z$는 저마다 $0^+$에서 $0$으로 가지 않을 수 있다. $xy' = \nu y - \lambda x\operatorname{J}_{\nu+1}(\lambda x)$를 넣으면 나쁜 항이 지워진다.
:::

:::hint
(2)에서는 $(xy')^2 + (\lambda^2x^2 - \nu^2)y^2$을 미분해 보자.
:::

:::proof
$x > 0$에서 $y(x) = \operatorname{J}_\nu(\lambda x)$, $z(x) = \operatorname{J}_\nu(\mu x)$로 둔다.

**1단계: $0$ 근처의 크기.** [[bessel-function|베셀 함수]]의 (4)의 (i)에 의해 $x^{-\nu}y(x)$, $x^{-\nu}z(x)$, $x^{-\nu}\,xy'(x)$와 $x^{-\nu-1}\operatorname{J}_{\nu+1}(\lambda x)$, $x^{-\nu-1}\operatorname{J}_{\nu+1}(\mu x)$는 모두 $0^+$에서 실수로 수렴한다($y'(x) = \lambda\operatorname{J}_\nu'(\lambda x)$는 [[chain-rule]]의 (2)에서 나온다). 그러므로 $0^+$ 가까이에서 $|xyz| \le Mx^{2\nu+1}$인 실수 $M$이 있다. $2\nu + 2 > 0$이므로 $\frac{x^{2\nu+2}}{2\nu + 2}$는 $0^+$에서 $0$으로 수렴하고([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)), [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 그 도함수 $x^{2\nu+1}$의 이상적분은 수렴한다. [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 (4)에 의해 $xyz$의 이상적분은 절대수렴한다. $\mu = \lambda$인 경우가 $xy^2$이다.

**2단계: (1).** [[bessel-differential-equation|베셀 방정식]]의 (1)에 의해
$$
\begin{aligned}
(xy')' &= -\Bigl(\lambda^2x - \frac{\nu^2}{x}\Bigr)y, \\
(xz')' &= -\Bigl(\mu^2x - \frac{\nu^2}{x}\Bigr)z
\end{aligned}
$$
이다. $W = x(yz' - y'z)$로 두면
$$
\begin{aligned}
W' &= y(xz')' - z(xy')' \\
&= (\lambda^2 - \mu^2)\,xyz
\end{aligned}
$$
이다. [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (2)에 의해
$$
\begin{aligned}
xy' &= \nu y - \lambda x\operatorname{J}_{\nu+1}(\lambda x), \\
xz' &= \nu z - \mu x\operatorname{J}_{\nu+1}(\mu x)
\end{aligned}
$$
이므로
$$
\begin{aligned}
W(x) &= \lambda x\,z(x)\operatorname{J}_{\nu+1}(\lambda x) \\
&\quad - \mu x\,y(x)\operatorname{J}_{\nu+1}(\mu x)
\end{aligned}
$$
이다. 1단계에 의해 오른쪽은 $x^{2\nu+2}$과 $0^+$에서 수렴하는 함수의 곱이므로 $W$는 $0^+$에서 $0$으로 수렴한다. 이상적분의 치환과 부분적분의 (4)에 의해
$$
\begin{aligned}
&(\lambda^2 - \mu^2)\int_0^1 xyz\,dx = W(1) \\
&\quad = y(1)z'(1) - y'(1)z(1)
\end{aligned}
$$
이고, $z'(1) = \mu\operatorname{J}_\nu'(\mu)$, $y'(1) = \lambda\operatorname{J}_\nu'(\lambda)$를 넣으면 (1)이다.

**3단계: (2).** $E = (xy')^2 + (\lambda^2x^2 - \nu^2)y^2$으로 두자. $(xy')' = -(\lambda^2x^2 - \nu^2)\frac{y}{x}$이므로
$$
\begin{aligned}
E' &= 2xy'(xy')' + 2\lambda^2xy^2 \\
&\quad + 2(\lambda^2x^2 - \nu^2)yy' \\
&= 2\lambda^2xy^2
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
E &= (xy' - \nu y)(xy' + \nu y) \\
&\quad + \lambda^2x^2y^2
\end{aligned}
$$
이고 $xy' - \nu y = -\lambda x\operatorname{J}_{\nu+1}(\lambda x)$이므로, 1단계에 의해 두 항은 모두 $x^{2\nu+2}$과 $0^+$에서 수렴하는 함수의 곱이다. 따라서 $E$는 $0^+$에서 $0$으로 수렴하고
$$
\begin{aligned}
&2\lambda^2\int_0^1 xy^2\,dx = E(1) \\
&\quad = \lambda^2\operatorname{J}_\nu'(\lambda)^2 + (\lambda^2 - \nu^2)\operatorname{J}_\nu(\lambda)^2
\end{aligned}
$$
이다. $\lambda^2$으로 나누면 (2)이다.

**4단계: (3).** $\lambda = j_{\nu,m}$, $\mu = j_{\nu,n}$으로 두면 (1)의 오른쪽은 $0$이고, $m \ne n$이면 $\lambda^2 \ne \mu^2$이므로 적분은 $0$이다. (2)에 $\lambda = j_{\nu,n}$을 넣으면 적분의 두 배는 $\operatorname{J}_\nu'(j_{\nu,n})^2$이고, [[interlacing-of-bessel-zeros|베셀 함수의 영점의 엇갈림]]의 (3)에 의해 이것은 $\operatorname{J}_{\nu+1}(j_{\nu,n})^2 > 0$이다.

**5단계: (4).** $\nu \ge 0$이면 베셀 함수의 (4)의 (ii)에 의해 $\operatorname{J}_\nu(j_{\nu,n}x)$는 $0^+$에서 실수로 수렴하므로 $\sqrt{x}\operatorname{J}_\nu(j_{\nu,n}x)$는 $0^+$에서 $0$으로 수렴한다. 따라서 $e_{\nu,n}$은 $[0, 1]$에서 연속이다. $e_{\nu,m}e_{\nu,n}$의 닫힌구간 위의 적분은 $(0, 1]$ 위의 이상적분과 같고([[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (1)의 (ii)), 뒤의 것은 (3)의 적분에 $\frac{2}{|\operatorname{J}_{\nu+1}(j_{\nu,m})\operatorname{J}_{\nu+1}(j_{\nu,n})|}$를 곱한 것이다.
:::

## 예시와 반례

:::example[$\nu = \frac{1}{2}$이면 사인이다]
$j_{1/2,n} = n\pi$이고 $|\operatorname{J}_{3/2}(n\pi)| = \sqrt{\frac{2}{\pi \cdot n\pi}}$이므로
$$
\begin{aligned}
&e_{1/2,n}(x) \\
&= \frac{\sqrt{2x}\,\sqrt{\frac{2}{\pi n\pi x}}\,\sin(n\pi x)}{\sqrt{\frac{2}{\pi \cdot n\pi}}} \\
&= \sqrt{2}\,\sin(n\pi x)
\end{aligned}
$$
입니다. (4)는 $[0, 1]$에서 $\sqrt{2}\,\sin(n\pi x)$들이 정규직교라는 잘 아는 사실이 됩니다.
:::

:::example[영점이 아닌 수에서도 직교할 수 있다]
(1)의 오른쪽은 $\lambda\operatorname{J}_\nu'(\lambda)$와 $\operatorname{J}_\nu(\lambda)$의 비가 $\mu$에서의 비와 같기만 하면 $0$입니다. 예를 들어 $\operatorname{J}_0' = -\operatorname{J}_1$이므로 $\lambda = j_{1,m}$, $\mu = j_{1,n}$($m \ne n$)이면 $\operatorname{J}_0(j_{1,m}x)$와 $\operatorname{J}_0(j_{1,n}x)$도 가중치 $x$에 대하여 직교합니다. $x = 1$에서 값이 $0$인 대신 기울기가 $0$인 함수들입니다.
:::

:::counterexample[아무 두 수에서나 직교하지는 않는다]
$\nu = \frac{1}{2}$, $\lambda = \pi$, $\mu = \frac{\pi}{2}$이면 $x\operatorname{J}_{1/2}(\pi x)\operatorname{J}_{1/2}\bigl(\frac{\pi x}{2}\bigr)$는 $\sin(\pi x)\sin\bigl(\frac{\pi x}{2}\bigr)$의 양의 상수배입니다. $0 < x < 1$에서 이것은 양수이므로 적분은 $0$이 아닙니다. $\lambda$만 영점이고 $\mu$는 영점이 아니기 때문에 (1)의 오른쪽에 $\lambda\operatorname{J}_\nu'(\lambda)\operatorname{J}_\nu(\mu)$가 남습니다.
:::

:::counterexample[차수가 $-1$보다 작을 때]
$\nu = -\frac{3}{2}$이면 $\operatorname{J}_{-3/2}(x)$를 $x^{-3/2}$으로 나눈 것은 $0^+$에서 $0$이 아닌 수로 수렴합니다. 그러면 $x\operatorname{J}_{-3/2}(\lambda x)^2$은 $0$ 근처에서 $x^{-2}$의 양의 상수배보다 크고, 그 이상적분은 수렴하지 않습니다.
:::

## 확인 질문

:::check[길이가 $R$인 구간]
$\nu > -1$이고 $R > 0$일 때 $\int_0^R x\operatorname{J}_\nu\bigl(\frac{j_{\nu,n}x}{R}\bigr)^2\,dx$의 값은 무엇입니까?

**답.** $x = Rt$로 치환하면 $R^2\int_0^1 t\operatorname{J}_\nu(j_{\nu,n}t)^2\,dt$이므로 $\frac{R^2}{2}\operatorname{J}_{\nu+1}(j_{\nu,n})^2$입니다.
:::

:::check[$\nu = -\frac{1}{2}$인 경우]
$\nu = -\frac{1}{2}$일 때 (4)처럼 $\sqrt{x}$를 곱한 함수는 무엇입니까? $x = 0$에서 값을 $0$으로 정해도 연속입니까?

**답.** $j_{-1/2,n} = \bigl(n - \frac{1}{2}\bigr)\pi$이고, 정규화하면 $\sqrt{2}\cos\bigl(\bigl(n - \frac{1}{2}\bigr)\pi x\bigr)$입니다. $0^+$에서의 극한은 $\sqrt{2}$이므로 $0$에서의 값을 $0$으로 정하면 연속이 아닙니다. 값을 $\sqrt{2}$로 정하면 연속입니다.
:::
