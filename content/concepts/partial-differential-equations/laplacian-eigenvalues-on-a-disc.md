---
title: 원판 위의 라플라시안의 고윳값
title_en: Eigenvalues of the Laplacian on a Disc
aliases: [원판 위의 디리클레 고윳값, "Dirichlet eigenvalues of the Laplacian on a disc", "Bessel eigenfunctions on a disc"]
kind: theorem
field: partial-differential-equations
msc: ["35P05", "35J05", "33C10"]
level: undergrad
summary: "반지름이 1 인 원판에서 −lap f = λf 이고 원에서 0 인, 영함수가 아닌 f 가 있는 실수 λ 는 정수 차수의 베셀 함수의 양의 영점의 제곱과 정확히 같다. 고유함수를 모두 구하고 서로 직교한다는 것을 보인다. 가장 작은 고윳값의 고유함수만 안쪽에서 부호가 바뀌지 않는다."
requires: [euclidean-metric-on-rn, open-ball, second-partial-derivatives, vector-fields-and-forms, integral-over-a-jordan-measurable-set, real-function-space, bessel-function, zeros-of-bessel-functions, fourier-series-and-dirichlet-problem, basis, dimension, chain-rule-along-a-curve, symmetry-of-mixed-partial-derivatives, rules-for-k-times-continuously-differentiable-maps, bessel-differential-equation, continuity-of-parameter-integral, leibniz-integral-rule, integration-by-parts, fourier-coefficients, uniqueness-of-fourier-coefficients, orthogonality-of-complex-exponentials, integral-in-spherical-coordinates, orthogonality-of-bessel-functions, interlacing-of-bessel-zeros, uniqueness-for-the-dirichlet-problem, fourier-bessel-expansion]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 2, Two dimensions, 2. Disk (p.17); Spectral features in 2 dim 의 i (p.18); 1. Rectangle (pp.16–17)"
    checked: original
    note: "반지름이 R 인 원판의 디리클레 고윳값과 고유함수를 극좌표의 변수분리로 적는다. 증명은 싣지 않는다. 출처는 차수가 1 이상인 고윳값의 중복도를 2 라고 적는데, 이 항목은 차원을 같은 값을 주는 짝 (m, k) 전체로 적는다. 짝이 하나뿐이면 출처의 말과 같다. 예시 '반지름이 $R$인 원판'의 배율은 p.18 의 첫 항목에, 예시 '정사각형과 견주기'에 쓰는 한 변이 π 인 정사각형의 고윳값은 p.17 에 있다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 $D = C(0, 1)$, $B = B(0, 1)$을 중심이 원점이고 반지름이 $1$인 닫힌 공과 열린 공([[open-ball]])이라 한다. 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $D$ 위의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], $D$에서 $\mathbb{R}$로의 함수 전체의 벡터공간 $\mathbb{R}^D$는 [[real-function-space|실숫값 함수의 공간]]의 것이다. $\operatorname{J}_m$과 $\mathcal{C}_m$은 [[bessel-function|베셀 함수]], 영점 $j_{m,k}$는 [[zeros-of-bessel-functions|베셀 함수의 영점]], 다항식 $\operatorname{hc}_m$, $\operatorname{hs}_m$은 [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 것이다. 이 항목에서 $m$은 $0$ 이상인 정수, $k$는 자연수이다.

**고윳값과 고유함수.** $\lambda$를 실수라 하자. 연속함수 $f : D \to \mathbb{R}$ 가운데 $\lVert x \rVert = 1$인 모든 $x$에서 $f(x) = 0$이고, $B$에서 두 번 연속미분가능하며, $B$의 모든 점에서
$$
-\operatorname{lap} f = \lambda f
$$
인 것 전체의 집합을 $\mathsf{V}_\lambda(D)$로 쓴다. 영함수는 언제나 그 원소이다. $\mathsf{V}_\lambda(D)$에 영함수가 아닌 함수가 있을 때 $\lambda$를 $D$ 위의 **라플라시안의 고윳값**이라 하고, 그런 함수를 $\lambda$에 속하는 **고유함수**라 한다. 원에서 $0$이라는 조건을 포함하는 말이다.

**함수 $\Phi^{\mathrm{c}}_{m,k}$와 $\Phi^{\mathrm{s}}_{m,k}$.** $j = j_{m,k}$로 쓰고 $x \in \mathbb{R}^2$에서
$$
\begin{aligned}
&\Phi^{\mathrm{c}}_{m,k}(x) = \Bigl(\frac{j}{2}\Bigr)^m \\
&\quad \cdot \mathcal{C}_m\Bigl(-\frac{j^2\lVert x \rVert^2}{4}\Bigr)\operatorname{hc}_m(x)
\end{aligned}
$$
로 둔다. $m \ge 1$이면 $\operatorname{hc}_m$을 $\operatorname{hs}_m$으로 바꾼 것을 $\Phi^{\mathrm{s}}_{m,k}$로 쓴다. 두 꼴을 $D$로 제한한 함수 전체의 집합을 $\mathcal{F}$라 한다. 다음이 성립한다.

1. (극좌표) $r \ge 0$이고 $\theta$가 실수이며 $x = (r\cos\theta, r\sin\theta)$이면
   $$
   \begin{aligned}
   \Phi^{\mathrm{c}}_{m,k}(x) &= \operatorname{J}_m(j_{m,k}r)\cos(m\theta), \\
   \Phi^{\mathrm{s}}_{m,k}(x) &= \operatorname{J}_m(j_{m,k}r)\sin(m\theta)
   \end{aligned}
   $$
   이다. 이 함수들은 모든 자연수 $q$에서 $\mathbb{R}^2$ 위에서 $q$번 연속미분가능하고, $\mathbb{R}^2$에서 $-\operatorname{lap}\Phi = j_{m,k}^2\,\Phi$이며, $\lVert x \rVert = 1$이면 $\Phi(x) = 0$이다.
2. (**고윳값**) $D$ 위의 라플라시안의 고윳값 전체의 집합은 $\{j_{m,k}^2 : m \ge 0,\ k \ge 1\}$이다.
3. (**고유함수 전체**) $\lambda$를 고윳값이라 하고 $N_\lambda$를 $j_{m,k}^2 = \lambda$인 짝 $(m, k)$ 전체의 집합이라 하자.
   - (i) $N_\lambda$는 유한집합이고, $m$마다 $(m, k) \in N_\lambda$인 $k$는 많아야 하나이다.
   - (ii) $(m, k) \in N_\lambda$인 $\Phi^{\mathrm{c}}_{m,k}$와, 그 가운데 $m \ge 1$인 짝의 $\Phi^{\mathrm{s}}_{m,k}$를 $D$로 제한한 것들은 $\mathsf{V}_\lambda(D)$의 [[basis|기저]]이다. 따라서 [[dimension|차원]]은 $N_\lambda$의 원소마다 $m = 0$이면 $1$, $m \ge 1$이면 $2$를 더한 수이다.
   - (iii) $\mathsf{V}_\lambda(D)$의 차원이 홀수인 것은 정확히 $\lambda = j_{0,k}^2$인 $k$가 있을 때이다.
4. (**직교와 크기**) $\mathcal{F}$의 서로 다른 두 함수 $\Phi$, $\Psi$에서 $\int_D \Phi\Psi = 0$이다. 또
   $$
   \int_D (\Phi^{\mathrm{c}}_{0,k})^2 = \pi\operatorname{J}_1(j_{0,k})^2
   $$
   이고, $m \ge 1$이면
   $$
   \begin{aligned}
   &\int_D (\Phi^{\mathrm{c}}_{m,k})^2 = \int_D (\Phi^{\mathrm{s}}_{m,k})^2 \\
   &\quad = \frac{\pi}{2}\operatorname{J}_{m+1}(j_{m,k})^2
   \end{aligned}
   $$
   이다. $f$와 $g$가 서로 다른 고윳값에 속하는 고유함수이면 $\int_D fg = 0$이다.
5. (가장 작은 고윳값과 부호) 가장 작은 고윳값은 $j_{0,1}^2$이고 $5.76$과 $5.81$ 사이에 있다. $\mathsf{V}_{j_{0,1}^2}(D)$는 $\Phi^{\mathrm{c}}_{0,1}$의 상수배 전체이고 $B$에서 $\Phi^{\mathrm{c}}_{0,1} > 0$이다. 다른 고윳값에 속하는 고유함수는 $B$에서 양수인 값과 음수인 값을 모두 갖는다.
6. (**빠진 것이 없다**) $f : D \to \mathbb{R}$가 연속이고 모든 $\Phi \in \mathcal{F}$에서 $\int_D f\Phi = 0$이면 $f$는 영함수이다.
:::

:::english
Give $\mathbb{R}^2$ the Euclidean metric, and let $D = C(0, 1)$ and $B = B(0, 1)$ be the closed and open balls with centre the origin and radius $1$. Twice continuously differentiable functions, $\operatorname{lap}$, integrals over $D$, and the vector space $\mathbb{R}^D$ of all functions $D \to \mathbb{R}$ are those of their entries, as are $\operatorname{J}_m$ and $\mathcal{C}_m$, the zeros $j_{m,k}$, and the polynomials $\operatorname{hc}_m$, $\operatorname{hs}_m$. In this entry $m$ is an integer at least $0$ and $k$ is a natural number.

**Eigenvalues and eigenfunctions.** Let $\lambda$ be real. Write $\mathsf{V}_\lambda(D)$ for the set of all continuous $f : D \to \mathbb{R}$ such that $f(x) = 0$ whenever $\lVert x \rVert = 1$, $f$ is twice continuously differentiable on $B$, and at every point of $B$
$$
-\operatorname{lap} f = \lambda f .
$$
The zero function always belongs to it. If $\mathsf{V}_\lambda(D)$ contains a function other than zero, then $\lambda$ is called an **eigenvalue of the Laplacian** on $D$, and such a function an **eigenfunction** belonging to $\lambda$. These words include the condition of being $0$ on the circle.

**The functions $\Phi^{\mathrm{c}}_{m,k}$ and $\Phi^{\mathrm{s}}_{m,k}$.** Write $j = j_{m,k}$ and for $x \in \mathbb{R}^2$ put
$$
\begin{aligned}
&\Phi^{\mathrm{c}}_{m,k}(x) = \Bigl(\frac{j}{2}\Bigr)^m \\
&\quad \cdot \mathcal{C}_m\Bigl(-\frac{j^2\lVert x \rVert^2}{4}\Bigr)\operatorname{hc}_m(x) .
\end{aligned}
$$
For $m \ge 1$ write $\Phi^{\mathrm{s}}_{m,k}$ for the same with $\operatorname{hs}_m$ in place of $\operatorname{hc}_m$. Let $\mathcal{F}$ be the set of the restrictions to $D$ of all functions of these two forms. The following hold.

1. (Polar coordinates) If $r \ge 0$, $\theta$ is real and $x = (r\cos\theta, r\sin\theta)$, then
   $$
   \begin{aligned}
   \Phi^{\mathrm{c}}_{m,k}(x) &= \operatorname{J}_m(j_{m,k}r)\cos(m\theta), \\
   \Phi^{\mathrm{s}}_{m,k}(x) &= \operatorname{J}_m(j_{m,k}r)\sin(m\theta) .
   \end{aligned}
   $$
   These functions are $q$ times continuously differentiable on $\mathbb{R}^2$ for every natural number $q$, satisfy $-\operatorname{lap}\Phi = j_{m,k}^2\,\Phi$ on $\mathbb{R}^2$, and $\Phi(x) = 0$ if $\lVert x \rVert = 1$.
2. (**Eigenvalues**) The set of all eigenvalues of the Laplacian on $D$ is $\{j_{m,k}^2 : m \ge 0,\ k \ge 1\}$.
3. (**All eigenfunctions**) Let $\lambda$ be an eigenvalue and let $N_\lambda$ be the set of all pairs $(m, k)$ with $j_{m,k}^2 = \lambda$.
   - (i) $N_\lambda$ is finite, and for each $m$ there is at most one $k$ with $(m, k) \in N_\lambda$.
   - (ii) The restrictions to $D$ of the $\Phi^{\mathrm{c}}_{m,k}$ with $(m, k) \in N_\lambda$, and of the $\Phi^{\mathrm{s}}_{m,k}$ for those pairs with $m \ge 1$, form a basis of $\mathsf{V}_\lambda(D)$. Hence its dimension is the sum over $N_\lambda$ of $1$ if $m = 0$ and $2$ if $m \ge 1$.
   - (iii) The dimension of $\mathsf{V}_\lambda(D)$ is odd exactly when $\lambda = j_{0,k}^2$ for some $k$.
4. (**Orthogonality and size**) For two different functions $\Phi$, $\Psi$ of $\mathcal{F}$ we have $\int_D \Phi\Psi = 0$. Moreover
   $$
   \int_D (\Phi^{\mathrm{c}}_{0,k})^2 = \pi\operatorname{J}_1(j_{0,k})^2 ,
   $$
   and for $m \ge 1$
   $$
   \begin{aligned}
   &\int_D (\Phi^{\mathrm{c}}_{m,k})^2 = \int_D (\Phi^{\mathrm{s}}_{m,k})^2 \\
   &\quad = \frac{\pi}{2}\operatorname{J}_{m+1}(j_{m,k})^2 .
   \end{aligned}
   $$
   If $f$ and $g$ are eigenfunctions belonging to different eigenvalues, then $\int_D fg = 0$.
5. (The smallest eigenvalue and signs) The smallest eigenvalue is $j_{0,1}^2$, which lies between $5.76$ and $5.81$. The space $\mathsf{V}_{j_{0,1}^2}(D)$ consists of all scalar multiples of $\Phi^{\mathrm{c}}_{0,1}$, and $\Phi^{\mathrm{c}}_{0,1} > 0$ on $B$. An eigenfunction belonging to any other eigenvalue takes both positive and negative values on $B$.
6. (**Nothing is missing**) If $f : D \to \mathbb{R}$ is continuous and $\int_D f\Phi = 0$ for every $\Phi \in \mathcal{F}$, then $f$ is the zero function.
:::

## 직관

정사각형에서는 $\sin(mx_1)\sin(nx_2)$처럼 두 좌표를 나눈 함수가 고유함수의 전부를 만들었습니다. 원판에서는 가로와 세로가 아니라 반지름과 각으로 나누어야 경계 조건이 간단해집니다. 각의 방향으로는 한 바퀴 돌면 제자리이므로 $\cos(m\theta)$와 $\sin(m\theta)$가 나오고, 남은 반지름의 함수는 차수가 $m$인 베셀 방정식을 만족합니다. 원점에서 유계이므로 $\operatorname{J}_m$이 골라지고, 원에서 $0$이라는 조건이 $\lambda$를 영점의 제곱으로 정합니다.

극좌표는 원점에서 좌표로 쓸 수 없습니다. $\frac{x_1}{\lVert x \rVert}$ 같은 함수는 원점에서 연속이 아니므로, $\operatorname{J}_m(jr)\cos(m\theta)$가 원점에서도 매끄러운지는 따로 보아야 합니다. 위의 정의가 정함수 $\mathcal{C}_m$과 다항식 $\operatorname{hc}_m$의 곱인 까닭이 이것입니다. $r^m\cos(m\theta)$가 다항식이고 나머지는 $\lVert x \rVert^2$의 매끄러운 함수입니다.

고유함수에는 $B$ 안에서만 두 번 연속미분가능하고 원까지 연속일 것을 요구했습니다. 정사각형 항목의 정의보다 약한 조건인데, (3)에 의해 그런 함수는 저절로 $\mathbb{R}^2$ 전체에서 매끄러운 함수를 제한한 것이 됩니다.

차원을 말할 때에는 조심할 것이 있습니다. 서로 다른 차수 $m$과 $n$의 영점이 같은 수일 수 있는지를 이 사이트는 다루지 않습니다. 그래서 $m \ge 1$인 고윳값의 차원을 $2$라고 단정하지 않고, $N_\lambda$의 원소를 모두 세는 꼴로 적었습니다.

## 증명

:::idea
$f \in \mathsf{V}_\lambda(D)$를 반지름이 $r$인 원 위의 함수로 보고 푸리에 계수를 구한다. 계수는 $r$의 함수로서 베셀 방정식의 유계인 해이고 $r = 1$에서 $0$이다. 그런 해가 $0$이 아니려면 $\lambda$가 영점의 제곱이어야 한다.
:::

:::hint
극좌표로 쓴 함수 $F(r, \theta)$의 편도함수로 $\operatorname{lap} f$를 적어 보자.
:::

:::hint
$\int_0^{2\pi} \partial_2\partial_2F(r, \theta)\cos(m\theta)\,d\theta$를 두 번 부분적분하면 무엇이 남는가?
:::

:::hint
(5)에서는 부호가 바뀌지 않는 고유함수와 $\Phi^{\mathrm{c}}_{0,1}$의 곱을 적분하자.
:::

:::proof
**1단계: 극좌표의 라플라시안.** $G \subseteq \mathbb{R}^2$이 열린집합이고 $f : G \to \mathbb{R}$가 두 번 연속미분가능하며, $(r\cos\theta, r\sin\theta) \in G$인 점 $(r, \theta)$에서 $F(r, \theta) = f(r\cos\theta, r\sin\theta)$라 하자. $\mathsf{c} = \cos\theta$, $\mathsf{s} = \sin\theta$로 쓰고 $f$의 편도함수는 $(r\mathsf{c}, r\mathsf{s})$에서의 값이라 하면, [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해
$$
\begin{aligned}
\partial_1F &= \mathsf{c}\,\partial_1f + \mathsf{s}\,\partial_2f, \\
\partial_2F &= -r\mathsf{s}\,\partial_1f + r\mathsf{c}\,\partial_2f
\end{aligned}
$$
이다. 한 번 더 미분하고 $\partial_1\partial_2f = \partial_2\partial_1f$([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2))를 쓰면
$$
\begin{aligned}
\partial_1\partial_1F &= \mathsf{c}^2\,\partial_1\partial_1f + 2\mathsf{c}\mathsf{s}\,\partial_1\partial_2f \\
&\quad + \mathsf{s}^2\,\partial_2\partial_2f, \\
\partial_2\partial_2F &= r^2\bigl(\mathsf{s}^2\,\partial_1\partial_1f \\
&\quad - 2\mathsf{c}\mathsf{s}\,\partial_1\partial_2f + \mathsf{c}^2\,\partial_2\partial_2f\bigr) \\
&\quad - r\,\partial_1F
\end{aligned}
$$
이다. $\mathsf{c}^2 + \mathsf{s}^2 = 1$이므로 $r > 0$이면
$$
\begin{aligned}
&\partial_1\partial_1F + \frac{1}{r}\partial_1F + \frac{1}{r^2}\partial_2\partial_2F \\
&\quad = (\operatorname{lap} f)(r\cos\theta, r\sin\theta)
\end{aligned}
$$
이다.

**2단계: (1).** $\operatorname{hc}_m(r\cos\theta, r\sin\theta) = r^m\cos(m\theta)$이고 $\operatorname{hs}_m$은 $r^m\sin(m\theta)$이다(푸리에 급수와 원판의 디리클레 문제의 (2)). $\operatorname{J}_m(w) = \bigl(\frac{w}{2}\bigr)^m\mathcal{C}_m\bigl(-\frac{w^2}{4}\bigr)$이므로 (1)의 두 식이 나온다. $\mathcal{C}_m$을 실수로 제한한 함수는 베셀 함수의 (1)의 (i)에 의해 실숫값이고 몇 번이든 미분가능하며, $\lVert x \rVert^2$과 $\operatorname{hc}_m$, $\operatorname{hs}_m$은 다항식이므로 $\Phi$는 $q$번 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)와 (6)).

$y(r) = \operatorname{J}_m(jr)$은 [[bessel-differential-equation|베셀 방정식]]의 (1)에 의해 $r > 0$에서 $y'' + \frac{1}{r}y' - \frac{m^2}{r^2}y = -j^2y$를 만족하고, $\cos(m\theta)$와 $\sin(m\theta)$의 이계도함수는 자신의 $-m^2$배이다. 1단계에 의해 원점이 아닌 점에서 $\operatorname{lap}\Phi = -j^2\Phi$이다. 양변이 $\mathbb{R}^2$에서 연속이므로 원점에서도 성립한다. $r = 1$이면 $\operatorname{J}_m(j) = 0$이다.

**3단계: 계수의 방정식.** $\lambda$가 실수이고 $f \in \mathsf{V}_\lambda(D)$라 하자. $0 \le r \le 1$에서
$$
\begin{aligned}
&a_m(r) = \int_0^{2\pi} \\
&\quad f(r\cos\theta, r\sin\theta)\cos(m\theta)\,d\theta
\end{aligned}
$$
로 두고, $m \ge 1$이면 $\cos(m\theta)$를 $\sin(m\theta)$로 바꾼 것을 $b_m(r)$로 둔다. [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (3)에 의해 이들은 $[0, 1]$에서 연속이고, 따라서 유계이다. $f$가 원에서 $0$이므로 $a_m(1) = b_m(1) = 0$이다.

$0 < r < 1$이라 하자. $r$을 품는 닫힌구간 $[r_1, r_2] \subseteq (0, 1)$에서 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)을 두 번 쓰면 $a_m$은 두 번 미분가능하고, 1단계와 $\operatorname{lap} f = -\lambda f$에 의해
$$
\begin{aligned}
&r^2a_m''(r) + ra_m'(r) + \lambda r^2a_m(r) \\
&\quad = -\int_0^{2\pi} \partial_2\partial_2F(r, \theta)\cos(m\theta)\,d\theta
\end{aligned}
$$
이다. $F(r, \theta)$는 $\theta$에 대해 $2\pi$-주기이므로 [[integration-by-parts|부분적분]]을 두 번 하면 경계항이 지워지고 오른쪽은 $m^2a_m(r)$이다. 그러므로 $a_m$은 $(0, 1)$ 위에서 $(\lambda, m)$의 베셀 방정식의 해이다. $b_m$도 같다.

두 해는 유계이므로 베셀 방정식의 (3)에 의해 $(0, 1)$에서 $a_m = \alpha u_{m,\lambda}$인 실수 $\alpha$가 있고, $1$에서의 연속성에 의해 $\alpha u_{m,\lambda}(1) = 0$이다. $b_m$에서도 그렇다. 따라서 $a_m$이나 $b_m$이 영함수가 아니면 $u_{m,\lambda}(1) = 0$이고, 베셀 방정식의 (3)에 의해 $\lambda > 0$이다. 이때 $s = \sqrt{\lambda}$로 쓰면 그 (1)에 의해 $\operatorname{J}_m(s) = s^mu_{m,\lambda}(1) = 0$이므로 $s = j_{m,k}$인 $k$가 있다. 정리하면 다음과 같다.

- (가) $(m, k) \in N_\lambda$인 $k$가 없으면 $a_m$은 영함수이고, $m \ge 1$이면 $b_m$도 그렇다.
- (나) $(m, k) \in N_\lambda$이면 $a_m$과 $b_m$은 $[0, 1]$에서 $\operatorname{J}_m(j_{m,k}r)$의 상수배이다.

(나)의 $r = 0$에서는 양변이 연속이라는 것을 썼다. 여기서 $N_\lambda$는 $\lambda$가 고윳값이 아니어도 같은 식으로 정한다.

**4단계: 계수가 모두 $0$이면 영함수이다.** $f : D \to \mathbb{R}$가 연속이고 모든 $m$에서 $a_m$과 $b_m$이 $(0, 1]$에서 $0$이라 하자. $0 < r \le 1$이면 $\theta$의 함수 $f(r\cos\theta, r\sin\theta)$는 연속인 $2\pi$-주기함수이고 [[fourier-coefficients|푸리에 계수]]의 (1)과 (4)에 의해 그 푸리에 계수가 모두 $0$이다. [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)에 의해 이 함수는 $0$이다. $f$가 원점에서 연속이므로 $f = 0$이다.

**5단계: (2).** (1)에 의해 $\Phi^{\mathrm{c}}_{m,k}$를 $D$로 제한한 것은 $\mathsf{V}_{j_{m,k}^2}(D)$의 원소이다. $\operatorname{J}_m(j_{m,k}r)$은 $r$이 작은 양수이면 $0$이 아니므로 영함수가 아니다. 거꾸로 $f \ne 0$이 $\mathsf{V}_\lambda(D)$의 원소이면 4단계에 의해 $a_m$이나 $b_m$ 가운데 영함수가 아닌 것이 있고, (가)에 의해 $N_\lambda$는 공집합이 아니다.

**6단계: (3).** $j_{m,1} > 2\sqrt{m + 1}$이므로(베셀 함수의 영점의 (2)의 (i)) $(m, k) \in N_\lambda$이면 $4(m + 1) < \lambda$이다. 이런 $m$은 유한 개이고, $k$가 다르면 $j_{m,k}$가 다르므로 (i)이 성립한다.

$\mathsf{V}_\lambda(D)$가 $\mathbb{R}^D$의 부분공간이라는 것은 $\operatorname{lap}$의 선형성에서 나온다. $(m, k) \in N_\lambda$일 때 $\Phi^{\mathrm{c}}_{m,k}$의 계수는 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (6)의 (i)에 의해 $a_m$만 영함수가 아니고, 그것은 $m = 0$이면 $2\pi\operatorname{J}_0(j_{0,k}r)$, $m \ge 1$이면 $\pi\operatorname{J}_m(j_{m,k}r)$이다. $\Phi^{\mathrm{s}}_{m,k}$에서는 $b_m = \pi\operatorname{J}_m(j_{m,k}r)$만 영함수가 아니다. 그러므로 이 함수들의 일차결합이 영함수이면 계수는 모두 $0$이다. $f \in \mathsf{V}_\lambda(D)$이면 (가)와 (나)에 의해 이 함수들의 일차결합 $g$를 $f - g$의 $a_m$과 $b_m$이 모두 영함수가 되게 고를 수 있고, 4단계에 의해 $f = g$이다. 이로써 (ii)가 나온다. 차원이 홀수인 것은 $m = 0$인 짝이 $N_\lambda$에 있을 때이고 그런 짝은 많아야 하나이므로 (iii)이 나온다.

**7단계: (4).** $\mathcal{F}$의 원소 $\Phi$, $\Psi$에 대하여 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)를 쓰면 $\int_D \Phi\Psi$는
$$
\begin{aligned}
&\int_0^1 \rho\operatorname{J}_m(j_{m,k}\rho)\operatorname{J}_n(j_{n,l}\rho)\,d\rho \\
&\quad \text{와}\quad \int_0^{2\pi} A(\theta)\,A'(\theta)\,d\theta
\end{aligned}
$$
의 곱이다. 여기서 $A$와 $A'$은 $\cos(m\theta)$, $\sin(m\theta)$와 $\cos(n\theta)$, $\sin(n\theta)$ 가운데 하나씩이다. $m \ne n$이거나 한쪽이 코사인이고 다른 쪽이 사인이면 둘째 적분이 $0$이다. $m = n$이고 종류가 같으며 $k \ne l$이면 첫째 적분이 $0$이다([[orthogonality-of-bessel-functions|베셀 함수의 직교성]]의 (3)). $\Phi = \Psi$이면 첫째 적분은 $\frac{1}{2}\operatorname{J}_{m+1}(j_{m,k})^2$이고 둘째는 $m = 0$이면 $2\pi$, $m \ge 1$이면 $\pi$이다. 서로 다른 고윳값의 고유함수는 (3)에 의해 $\mathcal{F}$의 서로 겹치지 않는 부분의 일차결합이므로 직교한다.

**8단계: (5).** $m \ge 1$이면 [[interlacing-of-bessel-zeros|베셀 함수의 영점의 엇갈림]]의 (4)에 의해 $j_{m,k} \ge j_{m,1} > j_{0,1}$이고, $k \ge 2$이면 $j_{0,k} > j_{0,1}$이다. 따라서 가장 작은 고윳값은 $j_{0,1}^2$이고 그 짝은 $(0, 1)$뿐이다. $2.40 < j_{0,1} < 2.41$이므로(베셀 함수의 영점의 (4)) $5.76 < j_{0,1}^2 < 5.81$이다. 공간은 (3)에서 나온다. $\lVert x \rVert < 1$이면 $\Phi^{\mathrm{c}}_{0,1}(x) = \operatorname{J}_0(j_{0,1}\lVert x \rVert)$이고, 원점에서는 $1$, 다른 점에서는 베셀 함수의 영점의 (2)의 (ii)에 의해 양수이다.

$f$가 다른 고윳값에 속하는 고유함수이고 $B$에서 음수인 값이 없다고 하자. $f\Phi^{\mathrm{c}}_{0,1}$은 $D$에서 $0$ 이상인 연속함수이고 (4)에 의해 적분이 $0$이다. [[uniqueness-for-the-dirichlet-problem|경계값이 조화함수를 정한다]]의 (1)에 의해 이 곱은 $0$이고, $B$에서 $\Phi^{\mathrm{c}}_{0,1} > 0$이므로 $f = 0$이 되어 어긋난다. 양수인 값이 없다고 하면 $-f$에 같은 논법을 쓴다.

**9단계: (6).** $m \ge 0$이라 하고 $a_m$을 3단계의 식으로 정하자. 모든 $k$에서
$$
\begin{aligned}
0 &= \int_D f\,\Phi^{\mathrm{c}}_{m,k} \\
&= \int_0^1 \rho\,a_m(\rho)\operatorname{J}_m(j_{m,k}\rho)\,d\rho
\end{aligned}
$$
이다. 곧 $[0, 1]$의 연속함수 $\sqrt{\rho}\,a_m(\rho)$와 모든 $e_{m,k}$의 내적이 $0$이므로 [[fourier-bessel-expansion|푸리에–베셀 전개]]의 (1)에 의해 이 함수는 영함수이고, $(0, 1]$에서 $a_m = 0$이다. $b_m$도 같다. 4단계에 의해 $f = 0$이다.
:::

## 예시와 반례

:::example[작은 고윳값]
$j_{0,1} < j_{1,1} < j_{2,1} < j_{0,2}$이고 그 제곱은 대략 $5.78$, $14.68$, $26.37$, $30.47$입니다. 첫째의 고유함수 $\operatorname{J}_0(j_{0,1}r)$은 가운데가 솟은 모양 하나이고, 둘째에 속하는 $\operatorname{J}_1(j_{1,1}r)\cos\theta$는 지름을 사이에 두고 한쪽은 올라가고 한쪽은 내려간 모양입니다. 그것을 $90$도 돌린 것이 $\operatorname{J}_1(j_{1,1}r)\sin\theta$입니다.
:::

:::example[반지름이 $R$인 원판]
$R > 0$이고 $C(0, R)$에서 같은 문제를 생각합시다. $f$가 $C(0, R)$의 함수이면 $g(x) = f(Rx)$는 $D$의 함수이고 $\operatorname{lap} g(x) = R^2(\operatorname{lap} f)(Rx)$입니다. 그러므로 고윳값은 $\bigl(\frac{j_{m,k}}{R}\bigr)^2$들입니다. 원판이 작을수록 고윳값이 큽니다.
:::

:::example[정사각형과 견주기]
넓이가 $\pi$로 같은 정사각형은 한 변이 $\sqrt{\pi}$입니다. 한 변이 $\pi$인 정사각형의 가장 작은 고윳값 $2$에 $\bigl(\frac{\pi}{\sqrt{\pi}}\bigr)^2 = \pi$를 곱하면 $2\pi > 6.28$이고, 원판의 $j_{0,1}^2 < 5.81$보다 큽니다. 넓이가 같은 둘 가운데 원판 쪽이 가장 작은 고윳값이 작습니다.
:::

:::counterexample[원점에서 유계가 아닌 해]
$f(x) = \ln\lVert x \rVert$는 $0 < \lVert x \rVert < 1$에서 $\operatorname{lap} f = 0$이고 원에서 $0$입니다. 그러나 $0$은 $D$ 위의 라플라시안의 고윳값이 아닙니다. 이 함수는 원점에서 연속이 되게 값을 정할 수 없어 $\mathsf{V}_0(D)$의 원소가 아닙니다. 3단계에서 계수가 유계라는 것을 쓴 자리가 이런 해를 없앱니다.
:::

## 확인 질문

:::check[돌려도 고유함수인가]
$f \in \mathsf{V}_\lambda(D)$를 원점을 중심으로 각 $\alpha$만큼 돌린 함수도 $\mathsf{V}_\lambda(D)$의 원소입니까? $\Phi^{\mathrm{c}}_{m,k}$를 돌린 것을 $\mathcal{F}$의 함수로 적으십시오.

**답.** 그렇습니다. $m \ge 1$이면 $\cos(m(\theta - \alpha)) = \cos(m\alpha)\cos(m\theta) + \sin(m\alpha)\sin(m\theta)$이므로 돌린 함수는 $\cos(m\alpha)\,\Phi^{\mathrm{c}}_{m,k} + \sin(m\alpha)\,\Phi^{\mathrm{s}}_{m,k}$입니다. $m = 0$이면 돌려도 같은 함수입니다.
:::

:::check[음의 정수 차수]
$\operatorname{J}_{-m}$의 영점은 왜 (2)에 따로 나오지 않습니까?

**답.** $j_{-m,k} = j_{m,k}$이므로 새 고윳값을 주지 않습니다. 고유함수도 $\operatorname{J}_{-m} = (-1)^m\operatorname{J}_m$이라 같은 것의 상수배입니다. $\cos$과 $\sin$ 두 가지를 세면 $m$과 $-m$의 몫이 모두 들어 있습니다.
:::
