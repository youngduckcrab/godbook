---
title: 입체 조화함수 전개
title_en: Solid Harmonic Expansions
aliases: [공의 라플라스 방정식과 구면조화함수, 구면껍질의 디리클레 문제, 공 바깥의 디리클레 문제, 공의 노이만 문제, 공의 로뱅 문제, solid harmonics, expansion in solid harmonics]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "33C55", "31B05"]
level: grad
summary: "ℝ³ 의 공, 공의 바깥, 두 동심구면 사이에서 라플라스 방정식의 해를 경계 자료의 구면조화 성분에 반지름의 거듭제곱을 곱해 더한 급수로 적는다. 공에서 노이만 조건과 로뱅 조건을 준 문제도 같은 급수의 계수를 나누어 풀고, 푸아송 핵을 르장드르 다항식으로 전개한다. 자료가 다항식이면 유한 합으로 끝난다."
requires: [poisson-kernel-of-a-ball, separation-of-variables-for-laplace-equation, maximum-principle-on-a-compact-set, completeness-of-spherical-harmonics, orthogonality-of-spherical-harmonics, addition-theorem-for-spherical-harmonics, harmonic-homogeneous-polynomials, legendre-equation-and-generating-function, legendre-polynomials, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, harmonic-function-in-rn, vector-fields-and-forms, norm-in-inner-product-space, uniform-convergence, open-ball]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "공의 안 laplace.tex:5317–5450, 바깥 laplace.tex:5452–5494, 껍질 laplace.tex:5496–5724, 구면조화함수의 급수로 적은 해 laplace.tex:3377–3492, 푸아송 핵의 전개 laplace.tex:3494–3578"
    checked: original
    note: "출처의 공의 안, 바깥, 껍질의 예는 축에 대칭인 자료를 르장드르 다항식으로 전개해 푼다. 예시 '껍질'은 출처의 반지름이 3 과 4 인 예(laplace.tex:5583–5724)와 같은 종류의 문제를 반지름 1 과 2 에서 푼 것이다. 축에 대칭이 아닌 자료는 출처의 앞 절에 있다. 구면에서 제곱적분가능한 자료를 구면조화함수로 전개한 급수가 안쪽의 더 작은 공에서 절대수렴하고 고르게 수렴한다는 것은 (1)과 겹치고, 푸아송 핵을 띠조화함수로 전개하는 것은 (6)과 겹친다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^3$의 점을 $x = r\omega$, $r = \lVert x \rVert$, $\omega \in \mathbb{S}^2$로 쓴다. 구면 위의 평균 $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 것이고($n = 3$), $\mathscr{Y}_l$은 $l$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]의 공간, $\operatorname{Leg}_l$은 [[legendre-polynomials|르장드르 다항식]]이다. 디리클레 문제와 그 해는 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. $l$은 $0$ 이상인 정수이고 $r^0 = 1$이다.

**성분.** $g : \mathbb{S}^2 \to \mathbb{R}$가 연속일 때, $y$에 대한 평균을 $\mathsf{m}_y$로 써서
$$
\begin{aligned}
&g_l(\omega) \\
&\ = (2l + 1)\,\mathsf{m}_y\bigl(\operatorname{Leg}_l(\langle\omega, y\rangle)\,g(y)\bigr)
\end{aligned}
$$
로 둔다. 이것은 $g$의 $\mathscr{Y}_l$로의 직교사영이고([[completeness-of-spherical-harmonics|구면조화함수의 완비성]]), $g_0 = \mathsf{m}(g)$이며 $|g_l| \le \sqrt{2l + 1}\,\max|g|$이다. $g$가 $N$차 이하인 다항식을 구면으로 제한한 것이면 $g = g_0 + \dots + g_N$이고 $l > N$에서 $g_l = 0$이다. $R$은 양수이다.

1. (**공의 안**) $C(0, R)$에서 경계값이 $u(R\omega) = g(\omega)$인 디리클레 문제의 해는 $0 \le r < R$에서
   $$
   u(r\omega) = \sum_{l=0}^{\infty}\Bigl(\frac{r}{R}\Bigr)^lg_l(\omega)
   $$
   이다.
2. (**공의 바깥**) $\{r \ge R\}$에서 연속이고 $\{r > R\}$에서 조화이며 $u(R\omega) = g(\omega)$이고 $r \to \infty$에서 ($\omega$에 대하여 고르게) $0$으로 가는 함수는 정확히 하나 있고, $r > R$에서
   $$
   u(r\omega) = \sum_{l=0}^{\infty}\Bigl(\frac{R}{r}\Bigr)^{l+1}g_l(\omega)
   $$
   이다.
3. (**두 구면 사이**) $0 < a < b$이고 $g, h : \mathbb{S}^2 \to \mathbb{R}$가 연속이라 하자. $a \le r \le b$에서
   $$
   \begin{aligned}
   \alpha_l(r) &= \frac{(b/r)^{l+1} - (r/b)^l}{(b/a)^{l+1} - (a/b)^l}, \\
   \beta_l(r) &= \frac{(r/a)^l - (a/r)^{l+1}}{(b/a)^l - (a/b)^{l+1}}
   \end{aligned}
   $$
   로 둔다. 둘 다 $r^l$과 $r^{-l-1}$의 일차결합이고 $\alpha_l(a) = \beta_l(b) = 1$, $\alpha_l(b) = \beta_l(a) = 0$이며 $0 \le \alpha_l(r) \le (a/r)^{l+1}$, $0 \le \beta_l(r) \le (r/b)^l$이다. $\{a \le r \le b\}$에서 경계값이 $u(a\omega) = g(\omega)$, $u(b\omega) = h(\omega)$인 디리클레 문제의 해는 정확히 하나 있고 $a < r < b$에서
   $$
   \begin{aligned}
   &u(r\omega) \\
   &\ = \sum_{l=0}^{\infty}\bigl(\alpha_l(r)g_l(\omega) + \beta_l(r)h_l(\omega)\bigr)
   \end{aligned}
   $$
   이다.
4. (**공의 노이만 문제**) $B(0, R)$에서 조화이고, $r \to R$일 때 $r$에 대한 편미분계수 $\partial_ru(r\omega)$가 $g(\omega)$로 $\omega$에 대하여 고르게 수렴하는 $u$가 있는 것은 정확히 $\mathsf{m}(g) = 0$일 때이다. 이때 그런 함수 전체는 $C$가 실수일 때
   $$
   u(r\omega) = C + R\sum_{l=1}^{\infty}\frac{1}{l}\Bigl(\frac{r}{R}\Bigr)^lg_l(\omega)
   $$
   이고, 모두 $C(0, R)$의 연속함수로 늘어난다.
5. (**공의 로뱅 문제**) $\beta > 0$이라 하자. $C(0, R)$에서 연속이고 $B(0, R)$에서 조화이며 $r \to R$일 때 $\partial_ru(r\omega) + \beta u(r\omega)$가 $g(\omega)$로 $\omega$에 대하여 고르게 수렴하는 $u$가 정확히 하나 있고, $r < R$에서
   $$
   u(r\omega) = \sum_{l=0}^{\infty}\Bigl(\frac{r}{R}\Bigr)^l\frac{g_l(\omega)}{l/R + \beta}
   $$
   이며 $|u| \le \frac{1}{\beta}\max|g|$이다. $\beta = -l/R$($l \ge 1$)이면 $g = 0$인 문제에도 $0$이 아닌 해가 있다.
6. (**푸아송 핵의 전개**) $0 \le r < 1$이고 $-1 \le s \le 1$이면
   $$
   \begin{aligned}
   &\frac{1 - r^2}{(1 - 2rs + r^2)^{3/2}} \\
   &\quad = \sum_{l=0}^{\infty}(2l + 1)\,r^l\operatorname{Leg}_l(s)
   \end{aligned}
   $$
   이다.

(1)–(5)의 급수는 절대수렴하고, (1), (4), (5)에서는 $r \le R'$($R' < R$), (2)에서는 $r \ge R'$($R' > R$), (3)에서는 $a' \le r \le b'$($a < a' \le b' < b$)에서 고르게 수렴한다. 부분합을 몇 번이든 편미분한 것은 열린 영역에 포함되는 모든 콤팩트 집합에서 $u$의 같은 편도함수로 고르게 수렴한다.
:::

:::english
Write points of $\mathbb{R}^3$ as $x = r\omega$ with $r = \lVert x \rVert$, $\omega \in \mathbb{S}^2$. Let $\mathsf{m}$ be the mean over the sphere, $\mathscr{Y}_l$ the space of spherical harmonics of degree $l$, and $\operatorname{Leg}_l$ the Legendre polynomials. Here $l$ is a nonnegative integer and $r^0 = 1$.

**Components.** For continuous $g : \mathbb{S}^2 \to \mathbb{R}$ put $g_l(\omega) = (2l + 1)\,\mathsf{m}_y(\operatorname{Leg}_l(\langle\omega, y\rangle)g(y))$. This is the orthogonal projection of $g$ onto $\mathscr{Y}_l$; $g_0 = \mathsf{m}(g)$ and $|g_l| \le \sqrt{2l + 1}\max|g|$. If $g$ is the restriction to the sphere of a polynomial of degree at most $N$, then $g = g_0 + \dots + g_N$ and $g_l = 0$ for $l > N$. Let $R > 0$.

1. (**Inside a ball**) The solution of the Dirichlet problem on $C(0, R)$ with $u(R\omega) = g(\omega)$ is $u(r\omega) = \sum_{l=0}^{\infty}(r/R)^lg_l(\omega)$ for $0 \le r < R$.
2. (**Outside a ball**) There is exactly one function that is continuous on $\{r \ge R\}$, harmonic in $\{r > R\}$, satisfies $u(R\omega) = g(\omega)$ and tends to $0$ as $r \to \infty$, uniformly in $\omega$. For $r > R$ it is $u(r\omega) = \sum_{l=0}^{\infty}(R/r)^{l+1}g_l(\omega)$.
3. (**Between two spheres**) Let $0 < a < b$ and let $g, h : \mathbb{S}^2 \to \mathbb{R}$ be continuous. For $a \le r \le b$ put $\alpha_l(r) = \frac{(b/r)^{l+1} - (r/b)^l}{(b/a)^{l+1} - (a/b)^l}$ and $\beta_l(r) = \frac{(r/a)^l - (a/r)^{l+1}}{(b/a)^l - (a/b)^{l+1}}$. Both are linear combinations of $r^l$ and $r^{-l-1}$, $\alpha_l(a) = \beta_l(b) = 1$, $\alpha_l(b) = \beta_l(a) = 0$, $0 \le \alpha_l(r) \le (a/r)^{l+1}$ and $0 \le \beta_l(r) \le (r/b)^l$. The Dirichlet problem on $\{a \le r \le b\}$ with $u(a\omega) = g(\omega)$, $u(b\omega) = h(\omega)$ has exactly one solution, and for $a < r < b$ it is $u(r\omega) = \sum_{l=0}^{\infty}(\alpha_l(r)g_l(\omega) + \beta_l(r)h_l(\omega))$.
4. (**Neumann problem in a ball**) There is a harmonic function $u$ in $B(0, R)$ whose radial derivative $\partial_ru(r\omega)$ converges to $g(\omega)$ uniformly in $\omega$ as $r \to R$ if and only if $\mathsf{m}(g) = 0$. In that case all such functions are $u(r\omega) = C + R\sum_{l=1}^{\infty}\frac{1}{l}(r/R)^lg_l(\omega)$ with $C$ real, and they all extend continuously to $C(0, R)$.
5. (**Robin problem in a ball**) Let $\beta > 0$. There is exactly one function $u$ that is continuous on $C(0, R)$, harmonic in $B(0, R)$, and such that $\partial_ru(r\omega) + \beta u(r\omega)$ converges to $g(\omega)$ uniformly in $\omega$ as $r \to R$. For $r < R$ it is $u(r\omega) = \sum_{l=0}^{\infty}(r/R)^l\frac{g_l(\omega)}{l/R + \beta}$, and $|u| \le \frac{1}{\beta}\max|g|$. If $\beta = -l/R$ with $l \ge 1$, the problem with $g = 0$ has nonzero solutions.
6. (**Expansion of the Poisson kernel**) For $0 \le r < 1$ and $-1 \le s \le 1$ we have $\frac{1 - r^2}{(1 - 2rs + r^2)^{3/2}} = \sum_{l=0}^{\infty}(2l + 1)r^l\operatorname{Leg}_l(s)$.

The series in (1)–(5) converge absolutely, and uniformly for $r \le R'$ with $R' < R$ in (1), (4), (5), for $r \ge R'$ with $R' > R$ in (2), and for $a' \le r \le b'$ with $a < a' \le b' < b$ in (3). Partial derivatives of any order of the partial sums converge to those of $u$ uniformly on every compact subset of the open domain.
:::

## 직관

평면의 원판에서는 경계 자료의 푸리에 급수 $\sum(a_m\cos m\theta + b_m\sin m\theta)$에 $r^m$을 곱하면 해가 되었습니다. 공에서는 $\cos m\theta$와 $\sin m\theta$의 자리에 구면조화함수가 옵니다. $l$차 조화인 동차다항식 $h$는 $h(r\omega) = r^lh(\omega)$이므로, 구면의 자료가 $\mathscr{Y}_l$의 원소이면 $r^l$을 곱하는 것만으로 안쪽의 해가 됩니다. 바깥에서는 $r^l$ 대신 $r^{-l-1}$입니다. 이것은 $r^l\,Y(\omega)$와 $r^{-l-1}\,Y(\omega)$가 모두 조화라는 사실에서 나오고, 껍질에서는 둘을 섞어 양쪽 구면의 조건을 맞춥니다.

차수 $l$이 클수록 자료는 구면 위에서 잘게 진동하고 $(r/R)^l$은 안으로 가면서 빨리 작아집니다. 중심에서는 $l = 0$만 남아 평균값 성질이 됩니다. 바깥에서는 멀어질수록 $l = 0$의 항 $\mathsf{m}(g)R/r$만 남습니다. 멀리서 보면 전하의 총량만 보인다는 것입니다.

노이만 조건과 로뱅 조건은 새 급수를 만들지 않습니다. $r\partial_r$은 $r^lg_l$에 $l$을 곱할 뿐이므로, 디리클레 문제의 급수를 항마다 $l/R$이나 $l/R + \beta$로 나누면 됩니다. $l = 0$에서 $0$으로 나누게 되는 것이 노이만 문제의 양립 조건입니다.

:::figure{name="solid-harmonic-expansions" alt="위에는 북반구에서 1, 남반구에서 0에 가까운 경계값과, 반지름 0.8에서의 해와 5차까지의 부분합이 북극에서 남극까지의 그래프로 겹쳐 있다. 아래에는 성분의 크기가 차수마다 막대로 서 있다."}
$R = 1$이고, 경계값 $g$는 $s = \omega_3$만의 연속함수로 $s \ge 0.1$에서 $1$, $s \le -0.1$에서 $0$, 그 사이에서 일차식입니다. (1)의 급수를 $L$차까지 더한 것을 반지름 $r$인 구면에서 해와 견줍니다. $r$을 줄이면 막대가 $r^l$배로 짧아져 몇 항만으로 해와 거의 같아집니다. 해는 $260$차까지의 합으로 어림했습니다.
:::

## 증명

:::idea
푸아송 핵을 르장드르 다항식으로 전개하는 (6)을 먼저 보입니다. 그러면 (1)은 푸아송 적분의 적분과 합을 맞바꾸는 것입니다. 바깥의 해는 안쪽의 해를 뒤집어 만들고, 껍질은 유한 합으로 고르게 어림하는 논법을 씁니다. 노이만과 로뱅 문제에서는 $x$ 방향으로 미분한 $\langle x, \operatorname{grad}u\rangle$도 조화라는 것이 존재와 유일성을 모두 줍니다.
:::

:::hint
$G(r) = (1 - 2rs + r^2)^{-1/2}$일 때 $G + 2rG'$을 계산해 보십시오.
:::

:::hint
$w$가 조화이면 $\langle x, \operatorname{grad}w(x)\rangle$의 라플라시안은 얼마입니까?
:::

:::hint
로뱅 문제에서 $r^{\beta R}u(r\omega)$를 $r$로 미분해 보십시오.
:::

:::proof
**성분의 크기.** 직교사영이므로 $\mathsf{m}(g_l^2) \le \mathsf{m}(g^2) \le (\max|g|)^2$이고, [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (4)에 의해 $g_l^2 \le (2l + 1)\mathsf{m}(g_l^2)$이다. 다항식에 관한 말은 구면조화함수와 직교성의 (2)와 (4)의 (i)에서 나온다. $g_l$은 $l$차 [[harmonic-homogeneous-polynomials|조화인 동차다항식]] $H_l$의 제한이고 $H_l(r\omega) = r^lg_l(\omega)$이다.

**(6).** $|s| \le 1$을 고정하고 $0 \le r < 1$에서 $G(r) = (1 - 2rs + r^2)^{-1/2}$라 하자. [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (2)에 의해 $G(r) = \sum_l\operatorname{Leg}_l(s)r^l$이고, 이 멱급수는 $|r| < 1$에서 수렴하므로 항마다 미분해도 된다. 따라서
$$
\begin{aligned}
&\sum_{l=0}^{\infty}(2l + 1)r^l\operatorname{Leg}_l(s) = G + 2rG' \\
&\ = \frac{(1 - 2rs + r^2) + 2r(s - r)}{(1 - 2rs + r^2)^{3/2}} \\
&\ = \frac{1 - r^2}{(1 - 2rs + r^2)^{3/2}}
\end{aligned}
$$
이다.

**(1).** $x = r\omega$, $r < R$, $y \in \mathbb{S}^2$이고 $t = r/R$, $s = \langle\omega, y\rangle$이면 $\lVert x - Ry\rVert^2 = R^2(1 - 2ts + t^2)$이므로 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]은 $n = 3$에서
$$
\operatorname{Poi}_R(x, y) = \frac{1 - t^2}{(1 - 2ts + t^2)^{3/2}}
$$
이다. $|\operatorname{Leg}_l(s)| \le 1$이므로 (6)의 급수는 $y$에 대하여 고르게 수렴하고, 구면 평균의 (1)의 (iii)에 의해 $g$를 곱해 항마다 평균을 내도 된다. 공의 푸아송 핵의 (2)에 의해 $u(r\omega) = \sum_lt^lg_l(\omega)$이다. $r \le R'$이면 $l$번째 항의 크기는 $(R'/R)^l\sqrt{2l + 1}\max|g|$ 이하이므로 고르게 절대수렴한다. 부분합은 조화다항식이므로 도함수의 수렴은 공의 푸아송 핵의 (5)이다.

**(2).** $H \in \operatorname{Har}_l$이라 하자. 원점 밖에서 $\operatorname{lap}\lVert x \rVert^p = p(p + 1)\lVert x \rVert^{p-2}$이고([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)) 오일러의 등식에 의해 $\langle\operatorname{grad}\lVert x \rVert^p, \operatorname{grad}H\rangle = pl\lVert x \rVert^{p-2}H$이므로
$$
\begin{aligned}
&\operatorname{lap}\bigl(\lVert x \rVert^pH\bigr) \\
&\quad = p(p + 1 + 2l)\lVert x \rVert^{p-2}H
\end{aligned}
$$
이다. $p = -2l - 1$이면 $0$이다. 곧 $r^{-l-1}H(\omega)$는 원점 밖에서 조화이다. $\qquad (\mathrm{A})$

(1)의 해를 $v$라 하고 $r \ge R$에서 $u(r\omega) = \frac{R}{r}v\bigl(\frac{R^2}{r}\omega\bigr)$로 둔다. $u$는 연속이고 $u(R\omega) = g(\omega)$이며, 최대 원리에 의해 $|u| \le \frac{R}{r}\max|g|$이므로 $0$으로 간다. $r > R$이면 (1)에 의해 $u(r\omega) = \sum_l(R/r)^{l+1}g_l(\omega)$이고, $r \ge R' > R$에서 고르게 절대수렴한다. (A)에 의해 부분합이 조화이므로 공의 푸아송 핵의 (5)에 의해 $u$는 조화이고 도함수도 수렴한다.

$w$가 두 해의 차이고 $\varepsilon > 0$이면, 큰 $\rho$에서 $\lVert x \rVert = \rho$일 때 $|w| \le \varepsilon$이다. $\{R \le \lVert x \rVert \le \rho\}$에서 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)에 의해 $|w| \le \varepsilon$이다. $\rho$와 $\varepsilon$은 임의이므로 $w = 0$이다.

**(3).** 끝점의 값은 대입으로 나온다. 분자와 분모에서 가장 큰 항을 묶어 내면
$$
\begin{aligned}
\alpha_l(r) &= \Bigl(\frac{a}{r}\Bigr)^{l+1}\frac{1 - (r/b)^{2l+1}}{1 - (a/b)^{2l+1}}, \\
\beta_l(r) &= \Bigl(\frac{r}{b}\Bigr)^l\,\frac{1 - (a/r)^{2l+1}}{1 - (a/b)^{2l+1}}
\end{aligned}
$$
이고, $a \le r \le b$이므로 뒤의 분수는 모두 $0$과 $1$ 사이에 있다.

$K = \{a \le \lVert x \rVert \le b\}$라 하고, $\mathscr{Y}_l$의 정규직교 기저 $\widehat{\mathsf{Y}}_{l,k}$($-l \le k \le l$)를 구면조화함수의 완비성의 것으로 잡는다. (A)에 의해 $\alpha_l(r)\widehat{\mathsf{Y}}_{l,k}(\omega)$와 $\beta_l(r)\widehat{\mathsf{Y}}_{l,k}(\omega)$는 $K$의 내부에서 조화이고 $K$에서 연속이며, 한쪽 구면에서 $\widehat{\mathsf{Y}}_{l,k}$, 다른 쪽에서 $0$이다. $\varphi \in C(\partial K)$를 $\mathsf{m}(\varphi(a\omega)\widehat{\mathsf{Y}}_{l,k}(\omega))$와 $\mathsf{m}(\varphi(b\omega)\widehat{\mathsf{Y}}_{l,k}(\omega))$로 보내는 선형사상은 직교성에 의해 자기 함수의 경계값에서 $1$, 나머지에서 $0$이고, $|\widehat{\mathsf{Y}}_{l,k}| \le \sqrt{2l + 1}$이므로 크기는 $\sqrt{2l + 1}\max|\varphi|$ 이하이다. 완비성의 (2)에 의해 $g$와 $h$는 $\widehat{\mathsf{Y}}_{l,k}$들의 유한 일차결합으로 고르게 어림된다. $a < a' \le r \le b' < b$에서
$$
\begin{aligned}
&\sum_{l=0}^{\infty}(2l + 1)\cdot(2l + 1) \\
&\quad \cdot \Bigl(\Bigl(\frac{a}{a'}\Bigr)^{l+1} + \Bigl(\frac{b'}{b}\Bigr)^l\Bigr) < \infty
\end{aligned}
$$
이므로 [[separation-of-variables-for-laplace-equation|라플라스 방정식의 변수분리]]의 (1)에 의해 해가 있고 급수가 성립한다. $l$마다 $k$에 대한 합을 먼저 하면 $\sum_k\mathsf{m}(g\widehat{\mathsf{Y}}_{l,k})\widehat{\mathsf{Y}}_{l,k} = g_l$이므로 적은 꼴이 된다.

**(4)와 (5)의 준비.** $w$가 $B(0, R)$에서 조화이면 매끄럽고, $(\mathrm{E}w)(x) = \langle x, \operatorname{grad}w(x)\rangle = r\partial_rw(r\omega)$로 두면
$$
\begin{aligned}
&\operatorname{lap}(\mathrm{E}w) \\
&\ = 2\operatorname{lap}w + \langle x, \operatorname{grad}(\operatorname{lap}w)\rangle = 0
\end{aligned}
$$
이므로 $\mathrm{E}w$도 조화이다. 조화함수 $f$가 $r \to R$일 때 $\omega$에 대하여 고르게 $0$으로 가면, 닫힌 공마다 최대 원리를 써서 $f = 0$이다. $\qquad (\mathrm{B})$

(1)의 해를 $v$라 하자. $v$는 $C(0, R)$에서 고르게 연속이므로 $r \to R$에서 $v(r\omega)$는 $g(\omega)$로 고르게 간다.

**(4).** $u$가 그런 함수이면 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (2)에 의해 $0 < r < R$에서 $\mathsf{m}(\partial_ru(r\omega)) = 0$이고, $r \to R$로 보내면 $\mathsf{m}(g) = 0$이다. 거꾸로 $\mathsf{m}(g) = g_0 = 0$이라 하고 적은 급수를 $u$라 하자. 항의 크기가 (1)의 항의 크기의 $R$배 이하이므로 $r \le R'$에서 고르게 절대수렴하고, 공의 푸아송 핵의 (5)에 의해 조화이며 항마다 미분해도 된다. $\mathrm{E}$는 $(r/R)^lg_l$에 $l$을 곱하므로 $\mathrm{E}u = Rv$이고
$$
\partial_ru(r\omega) = \frac{R}{r}v(r\omega) \to g(\omega)
$$
이며 수렴은 고르다. $\partial_ru$가 $\frac{R}{2} \le r < R$에서 유계이므로 평균값 정리에 의해 $r \to R$에서 $u(r\omega)$는 고르게 수렴하고, $u$는 $C(0, R)$의 연속함수로 늘어난다. 두 해의 차 $w$는 $\mathrm{E}w \to 0$이므로 (B)에 의해 $\mathrm{E}w = 0$이다. 원점에서 나가는 반직선마다 $w$가 상수이므로 $w$는 상수 $w(0)$이다.

**(5).** 적은 급수를 $u$라 하자. $\frac{1}{l/R + \beta} \le \frac{1}{\beta}$이므로 (4)처럼 고르게 절대수렴하고 조화이며, $\mathrm{E}$를 항마다 쓰면
$$
\mathrm{E}u + \beta Ru = Rv \qquad (\mathrm{C})
$$
이다. $M = \max|g|$라 하고 $\omega$를 고정하자. $0 < r < R$에서 $r^{\beta R}u(r\omega)$의 $r$에 대한 도함수는 $r^{\beta R - 1}(\mathrm{E}u + \beta Ru) = Rr^{\beta R-1}v(r\omega)$이고, 크기가 $\frac{M}{\beta}r^{\beta R}$의 도함수 $MRr^{\beta R-1}$ 이하이다. 두 함수 모두 $r \to 0$에서 $0$으로 가므로 $|r^{\beta R}u(r\omega)| \le \frac{M}{\beta}r^{\beta R}$, 곧 $|u| \le M/\beta$이다. (C)에 의해
$$
\begin{aligned}
&\partial_ru(r\omega) + \beta u(r\omega) \\
&\ = \frac{R}{r}v(r\omega) - \frac{\beta(R - r)}{r}u(r\omega)
\end{aligned}
$$
이고, $u$가 유계이므로 오른쪽은 $g(\omega)$로 고르게 수렴한다. 이 식에서 $\partial_ru$도 $\frac{R}{2} \le r < R$에서 유계이므로 (4)처럼 $u$는 $C(0, R)$의 연속함수로 늘어난다.

$w$가 두 해의 차이면 $w$는 유계이고, $\mathrm{E}w + \beta Rw = r(\partial_rw + \beta w) + \beta(R - r)w$는 $r \to R$에서 고르게 $0$으로 간다. 왼쪽은 조화이므로 (B)에 의해 $0$이다. 그러면 $r^{\beta R}w(r\omega)$는 $r$에 대하여 상수이고 $r \to 0$에서 $0$으로 가므로 $w = 0$이다.

$\beta = -l/R$, $l \ge 1$이면 $0$이 아닌 $H \in \operatorname{Har}_l$에서 $\partial_rH(r\omega) + \beta H(r\omega) = \bigl(\frac{l}{r} - \frac{l}{R}\bigr)r^lH(\omega) \to 0$이다.
:::

## 예시와 반례

:::example[다항식 자료를 눈으로 풀기]
단위공에서 $u = x_1^2$이라는 경계값을 줍시다. $x_1^2$ 자신은 라플라시안이 $2$라서 해가 아닙니다. 구면에서 $1$인 $\lVert x \rVert^2$을 써서 조화인 부분을 떼어 내면
$$
x_1^2 = \frac{1}{3}\lVert x \rVert^2 + \Bigl(x_1^2 - \frac{1}{3}\lVert x \rVert^2\Bigr)
$$
이고 구면에서 첫 항은 $\frac{1}{3}$입니다. 그래서 $g_0 = \frac{1}{3}$, $g_2 = \omega_1^2 - \frac{1}{3}$이고
$$
u(x) = \frac{1}{3} + x_1^2 - \frac{1}{3}\lVert x \rVert^2
$$
입니다. 적분을 하나도 계산하지 않았습니다. 바깥의 해는 같은 성분에 $r^{-1}$과 $r^{-3}$을 곱한 $\frac{1}{3r} + \frac{1}{r^3}\bigl(\omega_1^2 - \frac{1}{3}\bigr)$입니다.
:::

:::example[껍질]
$1 \le r \le 2$에서 안쪽 구면의 값이 $s = \omega_3$, 바깥쪽 구면의 값이 $s^2$이라 합시다. $s = \operatorname{Leg}_1(s)$이고 $s^2 = \frac{1}{3} + \frac{2}{3}\operatorname{Leg}_2(s)$이므로 필요한 것은 $\alpha_1$, $\beta_0$, $\beta_2$뿐입니다.
$$
\begin{aligned}
\alpha_1(r) &= \frac{4/r^2 - r/2}{4 - 1/2} = \frac{8/r^2 - r}{7}, \\
\beta_0(r) &= \frac{1 - 1/r}{1 - 1/2} = 2 - \frac{2}{r}, \\
\beta_2(r) &= \frac{r^2 - r^{-3}}{4 - 1/8} = \frac{8(r^2 - r^{-3})}{31}
\end{aligned}
$$
이고
$$
\begin{aligned}
u &= \frac{8/r^2 - r}{7}\,s + \frac{1}{3}\Bigl(2 - \frac{2}{r}\Bigr) \\
&\quad + \frac{16(r^2 - r^{-3})}{93}\operatorname{Leg}_2(s)
\end{aligned}
$$
입니다. $r = \frac{3}{2}$, $s = 1$에서 약 $0.8520$입니다.
:::

:::example[위쪽 반구만 1인 공]
$R = 1$이고 위쪽 반구에서 $1$, 아래쪽 반구에서 $0$인 자료는 적도에서 뛰므로, $0$과 $1$ 사이의 연속인 자료가 적도 밖에서 이 자료로 가는 극한으로 읽습니다. 축 위의 점 $(0, 0, z)$, $0 < z < 1$에서는 푸아송 적분이 $s$만의 적분이 되고([[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (7)), 극한의 값은
$$
\begin{aligned}
&\frac{1}{2}\int_0^1\frac{1 - z^2}{(1 - 2zs + z^2)^{3/2}}\,ds \\
&= \frac{1}{2} + \frac{1}{2z}\Bigl(1 - \frac{1 - z^2}{\sqrt{1 + z^2}}\Bigr)
\end{aligned}
$$
입니다. $z = \frac{1}{2}$에서 약 $0.82918$입니다. 급수로는 $\frac{1}{2} + \frac{3}{4}z - \frac{7}{16}z^3 + \frac{11}{32}z^5 - \cdots$이고, $z = \frac{1}{2}$에서 여기 적은 네 항의 합은 약 $0.8311$입니다.
:::

:::counterexample[무한대의 조건을 뺄 때]
$1 - R/r$은 $\{r > R\}$에서 조화이고 $r = R$에서 $0$이며 유계입니다. 그래서 (2)에서 "$0$으로 간다"를 "유계이다"로 바꾸면 해가 하나가 아닙니다. 바깥 문제에서는 무한대의 값이 경계 자료의 하나입니다.
:::

:::counterexample[양립 조건]
단위공에서 $\partial_ru \to 1$인 조화함수는 없습니다. $\mathsf{m}(1) = 1 \ne 0$이기 때문입니다. $\operatorname{lap}u = 3$이면 $u = \frac{1}{2}r^2$이 이 경계 조건을 만족합니다. 표면으로 일정하게 나가는 흐름이 있으려면 안에 샘이 있어야 합니다.
:::

:::remark[중심이 다른 두 구면]
두 구면의 중심이 다르면 한 구면에서는 $r$이 상수이지만 다른 구면에서는 그렇지 않습니다. $r^l$과 $r^{-l-1}$의 계수를 $l$마다 따로 맞출 수 없고, 모든 $l$의 계수가 한꺼번에 얽힙니다. 이 방법을 쓰려면 영역이 중심이 같은 구면으로만 둘러싸여 있어야 합니다.
:::

## 확인 질문

:::check[단위공에서 경계값이 $x_1x_2x_3$이면 해는 무엇입니까? 노이만 자료가 $g = \omega_1\omega_2\omega_3$이면 어떻습니까?]
$x_1x_2x_3$은 이미 조화인 동차다항식이므로 디리클레 문제의 해는 그 자신입니다. $l = 3$인 성분 하나뿐이므로 노이만 문제의 해는 (4)에 의해 $C + \frac{1}{3}x_1x_2x_3$입니다.
:::

:::check[(5)에서 $\beta$가 아주 크거나 $0$에 가까우면 해는 어떻게 됩니까?]
$\frac{1}{l/R + \beta}$이므로 $\beta$가 크면 $\beta u$는 경계값이 $g$인 디리클레 문제의 해에 가까워집니다. $\beta \to 0$이면 $l \ge 1$인 항은 노이만 문제의 항으로 가지만 $l = 0$의 항은 $\mathsf{m}(g)/\beta$입니다. $\mathsf{m}(g) \ne 0$이면 이 항이 한없이 커지고, 이것이 노이만 문제에 해가 없다는 사실의 다른 모습입니다.
:::
