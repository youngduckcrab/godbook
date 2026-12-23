---
title: 그린 함수로 쓴 표현 공식
title_en: The Green Representation Formula
aliases: [원판의 그린 표현 공식, 그린 함수로 푸는 푸아송 방정식, Green's representation formula, representation of solutions of Poisson's equation on a disc]
kind: theorem
field: partial-differential-equations
msc: ["35J08", "35J05", "31A10"]
level: undergrad
summary: "닫힌 단위원판을 품는 열린집합에서 두 번 연속미분가능한 함수의 원판 안의 값은, 원 위의 값의 푸아송 적분에 그린 함수와 라플라시안의 곱의 적분을 더한 것이다. 이것으로 원판의 푸아송 방정식의 해를 식으로 적는다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, green-function-of-a-disc, vector-fields-and-forms, mean-value-property-of-harmonic-functions, integral-over-a-jordan-measurable-set, one-sided-limit, parametrized-region, poisson-equation-on-a-disc, intermediate-value-theorem, circle-curve, polar-cylindrical-and-spherical-cubes, green-identities, harmonic-function-in-rn, limits-of-exponential-logarithm-and-powers, properties-of-integral-over-jordan-sets, cauchy-criterion-for-limits-of-functions, dirichlet-problem-on-a-disc, x-log-x-function, fubini-theorem-on-a-box, fundamental-theorem-of-calculus-second-form, integration-by-parts, fundamental-theorem-of-calculus-first-form]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Green's Functions 절, laplace.tex:1596–1704 (경계값이 0 인 경우의 정리와 증명), 1747–1763 (경계값이 주어진 경우의 정리), 1769–1945 (그 식을 작은 공을 빼고 확인하는 셈); Dirichlet Problem in a Ball 소절, laplace.tex:2632–2655 (단위공에서의 두 식)"
    checked: original
    note: "단위공에서 경계값이 0 인 푸아송 방정식의 해와 오른쪽이 0 인 디리클레 문제의 해를 따로 적는다. (4)는 n = 2 에서 두 식을 더한 꼴이다. 1769행부터의 셈은 폐포까지 한 번 연속미분가능한 조화함수에 대하여 x 둘레의 작은 공을 뺀 집합에서 그린의 둘째 항등식을 쓰고 반지름을 0 으로 보내는 것으로, (2)의 증명과 같은 길이다. 푸아송 방정식 쪽의 정리는 적분가능한 f 를 르베그 적분과 초함수로 다루고, 이 항목은 그쪽도 작은 원판을 뺀 적분의 극한으로 다룬다."
  - ref: arcozzi-functional-analysis
    loc: "1.5절의 The Poisson kernel via the fundamental solution for the Laplace operator (pp.27–28)"
    checked: original
    note: "유계 영역에서 작은 원판을 빼고 그린의 공식을 쓴 뒤 반지름을 0 으로 보내 조화함수의 값을 경계값의 적분으로 적는다. (2)의 증명이 같은 길이다. 출처는 라플라시안이 0 인 경우만 적고, 이 셈에서 쓰지 않은 조건이 푸아송 방정식을 풀 때 필요해진다고 덧붙인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|유클리드 거리]]를 주고, $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]이다. $\mathfrak{G}$는 [[green-function-of-a-disc|원판의 그린 함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 원 위의 평균 $m_{f,p}(r)$는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]], $\int_S$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], $\lim_{\varepsilon \to 0^+}$은 [[one-sided-limit|한쪽 극한]]의 것이다. $e(\theta) = (\cos\theta, \sin\theta)$로 쓴다.

(1)–(4)에서 $x \in B(0, 1)$이다. $0 < \varepsilon < 1 - \lVert x \rVert$일 때
$$
\begin{aligned}
A_\varepsilon &= \{y \in \mathbb{R}^2 : \lVert y - x \rVert \ge \varepsilon, \\
&\qquad\qquad \lVert y \rVert \le 1\}
\end{aligned}
$$
라 하자.

1. (작은 원판을 뺀 집합) $A_\varepsilon$은 [[parametrized-region|입방체가 매개하는 영역]]이다. $0 \le s \le 1$, $0 \le \theta \le 2\pi$에서
   $$
   \begin{aligned}
   c(s, \theta) &= (1 - s)\bigl(x + \varepsilon e(\theta)\bigr) \\
   &\quad + s\,e(\theta)
   \end{aligned}
   $$
   로 정한 $c$가 $A_\varepsilon$을 매개한다. 따라서 $A_\varepsilon$은 콤팩트이고 조르당 가측이다.
2. (표현 공식) $U$가 $C(0, 1)$을 포함하는 $\mathbb{R}^2$의 열린집합이고 $u : U \to \mathbb{R}$가 두 번 연속미분가능하면
   $$
   \begin{aligned}
   &u(x) = \frac{1}{2\pi}\int_0^{2\pi} \\
   &\quad \frac{1 - \lVert x \rVert^2}{\lVert x - e(\theta) \rVert^2}\,u(e(\theta))\,d\theta \\
   &\ + \lim_{\varepsilon \to 0^+}\int_{A_\varepsilon} \mathfrak{G}(x, y) \\
   &\qquad\qquad\quad \cdot \operatorname{lap} u(y)\,dy
   \end{aligned}
   $$
   이다. 특히 오른쪽의 극한이 있다.
3. (연속함수의 경우) $g : C(0, 1) \to \mathbb{R}$가 연속이고 $|g| \le M$이면 극한
   $$
   \lim_{\varepsilon \to 0^+}\int_{A_\varepsilon} \mathfrak{G}(x, y)\,g(y)\,dy
   $$
   가 있고, 그 절댓값은 $\frac{M}{4}(1 - \lVert x \rVert^2)$ 이하이다.
4. (푸아송 방정식의 해) $W$가 $C(0, 1)$을 포함하는 열린집합이고 $g : W \to \mathbb{R}$가 두 번 연속미분가능하며, $S = \{y : \lVert y \rVert = 1\}$ 위의 함수 $\varphi : S \to \mathbb{R}$가 연속이라 하자. $C(0, 1)$에서 자료 $g$, $\varphi$에 대한 [[poisson-equation-on-a-disc|원판의 푸아송 방정식]]의 해 $u$는
   $$
   \begin{aligned}
   &u(x) = \frac{1}{2\pi}\int_0^{2\pi} \\
   &\quad \frac{1 - \lVert x \rVert^2}{\lVert x - e(\theta) \rVert^2}\,\varphi(e(\theta))\,d\theta \\
   &\ + \lim_{\varepsilon \to 0^+}\int_{A_\varepsilon} \mathfrak{G}(x, y)\,g(y)\,dy
   \end{aligned}
   $$
   를 만족한다.
5. (중심에서의 공식) $p \in \mathbb{R}^2$이고 $R$는 양수이며, $C(p, R)$를 포함하는 열린집합 $U$에서 $u : U \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $q = \operatorname{lap} u$이고, $0 < r \le R$에서 $\kappa(r) = r\ln(R/r)$, $\kappa(0) = 0$이면 $\kappa$는 연속이고
   $$
   \begin{aligned}
   u(p) &= m_{u,p}(R) \\
   &\quad - \int_0^R \kappa(r)\,m_{q,p}(r)\,dr
   \end{aligned}
   $$
   이다.
:::

:::english
Write $e(\theta) = (\cos\theta, \sin\theta)$ and let $\mathfrak{G}$ be the Green function of the unit disc. In (1)–(4) let $x \in B(0, 1)$, and for $0 < \varepsilon < 1 - \lVert x \rVert$ let $A_\varepsilon = \{y : \lVert y - x \rVert \ge \varepsilon,\ \lVert y \rVert \le 1\}$.

1. (The disc without a small disc) The map $c(s, \theta) = (1 - s)(x + \varepsilon e(\theta)) + s\,e(\theta)$ for $0 \le s \le 1$, $0 \le \theta \le 2\pi$ parametrizes $A_\varepsilon$. Hence $A_\varepsilon$ is compact and Jordan measurable.
2. (Representation) If $u$ is twice continuously differentiable on an open set containing $C(0, 1)$, then $u(x) = \frac{1}{2\pi}\int_0^{2\pi} \frac{1 - \lVert x \rVert^2}{\lVert x - e(\theta) \rVert^2}u(e(\theta))\,d\theta + \lim_{\varepsilon \to 0^+}\int_{A_\varepsilon}\mathfrak{G}(x, y)\operatorname{lap} u(y)\,dy$. In particular the limit exists.
3. (Continuous functions) If $g : C(0, 1) \to \mathbb{R}$ is continuous with $|g| \le M$, then $\lim_{\varepsilon \to 0^+}\int_{A_\varepsilon}\mathfrak{G}(x, y)g(y)\,dy$ exists and is at most $\frac{M}{4}(1 - \lVert x \rVert^2)$ in absolute value.
4. (Solution of Poisson's equation) Let $g$ be twice continuously differentiable on an open set containing $C(0, 1)$ and let $\varphi$ be continuous on the unit circle. The solution $u$ on $C(0, 1)$ of $\operatorname{lap} u = g$ with boundary values $\varphi$ satisfies the formula in (2) with $u(e(\theta))$ replaced by $\varphi(e(\theta))$ and $\operatorname{lap} u$ replaced by $g$.
5. (At the centre) Let $u$ be twice continuously differentiable on an open set containing $C(p, R)$, let $q = \operatorname{lap} u$, and let $\kappa(r) = r\ln(R/r)$ for $0 < r \le R$ and $\kappa(0) = 0$. Then $\kappa$ is continuous and $u(p) = m_{u,p}(R) - \int_0^R \kappa(r)\,m_{q,p}(r)\,dr$, where $m$ denotes the mean over a circle about $p$.
:::

## 직관

조화함수의 원판 안의 값은 원 위의 값의 평균입니다. 조화가 아니면 어긋나고, 어긋나는 만큼을 라플라시안이 정합니다. 점 $y$에서의 라플라시안이 점 $x$의 값에 끼치는 영향의 크기가 $\mathfrak{G}(x, y)$입니다. $\mathfrak{G}$가 음수이므로, 라플라시안이 양수인 함수는 원 위의 값의 평균보다 안에서 작습니다. $\lVert y \rVert^2$처럼 가운데가 꺼진 함수를 떠올리면 됩니다.

증명은 그린의 둘째 항등식 하나입니다. 이 식은 $u$의 라플라시안과 $\mathfrak{G}$의 라플라시안을 맞바꾸고 경계의 항을 남깁니다. 그런데 $\mathfrak{G}(x, y)$는 $y = x$에서 정해지지 않으므로 $x$ 둘레의 작은 원판을 빼야 합니다. 그러면 경계가 둘이 됩니다. 바깥 원에서는 $\mathfrak{G} = 0$이어서 $\mathfrak{G}$의 미분, 곧 푸아송 핵만 남습니다. 안쪽의 작은 원에서는 $\frac{1}{2\pi}\ln$의 미분이 원의 둘레와 꼭 맞아 $u$의 평균이 남고, 반지름을 $0$으로 보내면 $u(x)$가 됩니다. $\ln\varepsilon$이 든 항은 둘레의 $\varepsilon$에 눌려 사라집니다.

작은 원판을 뺀 집합은 가운데가 $x$에 치우친 고리입니다. 작은 원의 점과 큰 원의 점을 같은 방향끼리 선분으로 이으면 이 고리를 빠짐없이 한 번씩 지납니다. (1)의 $c$가 그 선분들입니다.

## 증명

:::idea
치우친 고리를 선분으로 매개하고 그린의 둘째 항등식을 $u$와 $\mathfrak{G}(x, \cdot)$에 씁니다. (3)은 (2)를 $u(y) = (\lVert y \rVert^2 - 1)/4$에 쓴 것과 비교합니다. (4)는 특수해에 (2)를, 남은 조화함수에 푸아송 적분을 씁니다. (5)는 한 변수의 부분적분입니다.
:::

:::hint
(1)에서 $c(s, \theta)$는 중심이 $(1 - s)x$이고 반지름이 $(1 - s)\varepsilon + s$인 원 위의 점입니다. 점 $y$를 고정하고 $s$의 함수 $\lVert y - (1 - s)x \rVert - (1 - s)\varepsilon - s$가 순감소하는지 보세요.
:::

:::hint
(2)의 작은 원에서는 $\mathfrak{G}(x, y) = \frac{1}{2\pi}\ln\varepsilon + k_x(y)$입니다.
:::

:::hint
(3)에서 $\varepsilon$을 줄이면 $-\mathfrak{G}$의 적분은 커지고, (2)에 의해 $(1 - \lVert x \rVert^2)/4$로 수렴합니다.
:::

:::proof
**1의 증명.** $\rho(s) = (1 - s)\varepsilon + s$로 쓰면 $c(s, \theta) = (1 - s)x + \rho(s)e(\theta)$이다. $T = \{(s, \theta) : 0 \le s \le 1,\ 0 \le \theta \le 2\pi\}$라 하자. $c$의 식은 $\mathbb{R}^2$ 전체에서 두 번 연속미분가능한 사상을 정한다. $0 \le s \le 1$이면 $\rho(s) \ge \varepsilon > 0$이다.

*상과 $s$의 유일성.* $y \in \mathbb{R}^2$를 고정하고 $0 \le s \le 1$에서
$$
h(s) = \lVert y - (1 - s)x \rVert - \rho(s)
$$
라 하자. $h$는 연속이다. $0 \le s < s_1 \le 1$이면 삼각부등식에 의해
$$
\begin{aligned}
&h(s_1) - h(s) \\
&\quad \le (s_1 - s)\lVert x \rVert \\
&\qquad - (s_1 - s)(1 - \varepsilon) < 0
\end{aligned}
$$
이다. 마지막은 $\varepsilon < 1 - \lVert x \rVert$에서 나온다. 곧 $h$는 순감소한다. 또 $h(0) = \lVert y - x \rVert - \varepsilon$이고 $h(1) = \lVert y \rVert - 1$이다.

$y \in A_\varepsilon$이면 $h(1) \le 0 \le h(0)$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $h(s) = 0$인 $s \in [0, 1]$이 있다. 이때 $y$는 중심이 $(1 - s)x$이고 반지름이 $\rho(s) > 0$인 원 위의 점이므로 [[circle-curve|원 곡선]]의 (1)의 (iii)에 의해 $y = c(s, \theta)$인 $\theta \in [0, 2\pi]$가 있다. 거꾸로 $y = c(s, \theta)$이면 $h(s) = 0$이고, $h$가 감소하므로 $h(1) \le 0 \le h(0)$, 곧 $y \in A_\varepsilon$이다. 따라서 $c(T) = A_\varepsilon$이다.

*단사.* $c(s, \theta) = c(s_1, \theta_1) = y$라 하고 $(s, \theta)$, $(s_1, \theta_1)$이 $\operatorname{Int} T$의 점이라 하자. $h(s) = h(s_1) = 0$이고 $h$가 순감소하므로 $s = s_1$이고, 따라서 $e(\theta) = e(\theta_1)$이다. $0 < \theta, \theta_1 < 2\pi$이므로 $\theta = \theta_1$이다([[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 원판 $q_{0,2}$는 정의역의 내부에서 단사이다. 두 점 $(1, \theta)$, $(1, \theta_1)$에 쓴다).

*행렬식.* $e'(\theta) = (-\sin\theta, \cos\theta)$로 쓰면
$$
\begin{aligned}
\partial_1 c &= (1 - \varepsilon)e(\theta) - x, \\
\partial_2 c &= \rho(s)\,e'(\theta)
\end{aligned}
$$
이다. 첫째 열이 $e(\theta)$이고 둘째 열이 $e'(\theta)$인 행렬의 행렬식은 $1$이고, 첫째 열이 $x$이고 둘째 열이 $e'(\theta)$인 행렬의 행렬식은 $x_1\cos\theta + x_2\sin\theta = \langle x, e(\theta) \rangle$이다. 따라서
$$
\begin{aligned}
&\det\,[Dc(s, \theta)] \\
&\ = \rho(s)\bigl(1 - \varepsilon - \langle x, e(\theta) \rangle\bigr) \\
&\ \ge \varepsilon\bigl(1 - \varepsilon - \lVert x \rVert\bigr) > 0
\end{aligned}
$$
이다. 그러므로 $c$는 $A_\varepsilon$을 매개하고, 나머지는 입방체가 매개하는 영역의 (1)의 (i)이다.

**2의 증명.** $W_x$와 $k_x$는 원판의 그린 함수의 (3)의 것이다. $V = (U \cap W_x) - \{x\}$는 $A_\varepsilon$을 포함하는 열린집합이고, $y$에서의 값이 $v(y) = \mathfrak{G}(x, y)$인 함수 $v : V \to \mathbb{R}$는 조화함수이다. 특히 $v$는 두 번 연속미분가능하고 $\operatorname{lap} v = 0$이다. [[green-identities|그린의 첫째·둘째 항등식]]의 (2)와 벡터장과 형식: 그래디언트, 컬, 발산의 (1)의 (iii)에 의해
$$
\begin{aligned}
&\int_{A_\varepsilon} v\operatorname{lap} u = \int_{\partial c} {\operatorname{fl}_F}, \\
&F = v\operatorname{grad} u - u\operatorname{grad} v
\end{aligned}
$$
이다. $F$는 $V$ 위의 연속인 벡터장이다.

*경계의 항.* 입방체가 매개하는 영역의 (4)의 (ii)에 의해 $c$의 면 벡터는
$$
\begin{aligned}
N^c_1(s, \theta) &= \rho(s)\,e(\theta), \\
N^c_2(s, \theta) &= (-\partial_1c_2,\ \partial_1c_1)(s, \theta)
\end{aligned}
$$
이다. $c$, $\partial_1c$는 $\theta = 0$과 $\theta = 2\pi$에서 같은 값을 가지므로 그 항목의 (4)의 (iii)에서 $i = 2$인 두 항은 서로 지워진다. $c(1, \theta) = e(\theta)$, $\rho(1) = 1$이고 $c(0, \theta) = x + \varepsilon e(\theta)$, $\rho(0) = \varepsilon$이므로
$$
\begin{aligned}
&\int_{\partial c} {\operatorname{fl}_F} \\
&\ = \int_0^{2\pi} \langle F(e(\theta)), e(\theta) \rangle\,d\theta \\
&\quad - \int_0^{2\pi} \varepsilon\,\langle F(x + \varepsilon e(\theta)), \\
&\qquad\qquad\qquad e(\theta) \rangle\,d\theta
\end{aligned}
$$
이다.

*바깥 원.* 원판의 그린 함수의 (2)와 (4)에 의해 $v(e(\theta)) = 0$이고
$$
\begin{aligned}
&\langle \operatorname{grad} v(e(\theta)), e(\theta) \rangle \\
&\quad = \frac{1}{2\pi} \cdot \frac{1 - \lVert x \rVert^2}{\lVert x - e(\theta) \rVert^2}
\end{aligned}
$$
이다. 따라서 첫째 적분은 $-P$이다. 여기서 $P$는 (2)의 오른쪽의 첫 항이다.

*안쪽 원.* $y = x + \varepsilon e(\theta)$에서 $v(y) = \frac{1}{2\pi}\ln\varepsilon + k_x(y)$이고, [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 $\ln\lVert y - x \rVert$의 그래디언트는 $\varepsilon^{-1}e(\theta)$이므로
$$
\begin{aligned}
&\langle \operatorname{grad} v(y), e(\theta) \rangle \\
&\quad = \frac{1}{2\pi\varepsilon} + \langle \operatorname{grad} k_x(y), e(\theta) \rangle
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&-\varepsilon\,\langle F(y), e(\theta) \rangle \\
&\ = \frac{u(y)}{2\pi} + E_\varepsilon(\theta), \\
&E_\varepsilon(\theta) \\
&\ = \varepsilon\,u(y)\,\langle \operatorname{grad} k_x(y), e(\theta) \rangle \\
&\quad - \varepsilon\Bigl(\frac{\ln\varepsilon}{2\pi} + k_x(y)\Bigr) \\
&\qquad\quad \cdot \langle \operatorname{grad} u(y), e(\theta) \rangle
\end{aligned}
$$
이다. $\varepsilon_0 = (1 - \lVert x \rVert)/2$라 하자. $C(x, \varepsilon_0)$은 $U \cap W_x$에 포함되는 콤팩트 집합이므로 거기서 $|u|$, $\lVert \operatorname{grad} u \rVert$, $|k_x|$, $\lVert \operatorname{grad} k_x \rVert$은 모두 어떤 실수 $L$ 이하이다. $0 < \varepsilon \le \varepsilon_0$이면
$$
\begin{aligned}
&|E_\varepsilon(\theta)| \\
&\quad \le 2\varepsilon L^2 + \frac{L}{2\pi}\,\varepsilon\,|\ln\varepsilon|
\end{aligned}
$$
이다.

*극한.* 모으면
$$
\begin{aligned}
&\int_{A_\varepsilon} \mathfrak{G}(x, y)\operatorname{lap} u(y)\,dy \\
&\ = -P + m_{u,x}(\varepsilon) + \int_0^{2\pi} E_\varepsilon(\theta)\,d\theta
\end{aligned}
$$
이다. $\varepsilon$이 오른쪽에서 $0$으로 갈 때 $\varepsilon\ln\varepsilon$은 $0$으로 가고([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)), 조화함수의 평균값 성질의 (1)의 (ii)와 (2)의 (i)에 의해 $m_{u,x}(\varepsilon)$은 $u(x)$로 간다. 따라서 왼쪽의 극한이 있고 그 값은 $u(x) - P$이다.

**3의 증명.** $0 < \varepsilon < 1 - \lVert x \rVert$에서
$$
\nu(\varepsilon) = \int_{A_\varepsilon} \bigl(-\mathfrak{G}(x, y)\bigr)\,dy
$$
라 하자. 원판의 그린 함수의 (2)에 의해 피적분함수는 $0$ 이상이다. $u(y) = (\lVert y \rVert^2 - 1)/4$는 $\operatorname{lap} u = 1$이고 원 위에서 $0$이므로 (2)에 의해 $\nu(\varepsilon)$은 $(1 - \lVert x \rVert^2)/4$로 수렴한다.

$J(\varepsilon) = \int_{A_\varepsilon}\mathfrak{G}(x, y)\,g(y)\,dy$라 하고 $0 < \varepsilon_1 < \varepsilon_2 < 1 - \lVert x \rVert$라 하자. $D = \{y : \varepsilon_1 \le \lVert y - x \rVert \le \varepsilon_2\}$라 하면 $A_{\varepsilon_1} = A_{\varepsilon_2} \cup D$이고, $A_{\varepsilon_2} \cap D$는 중심이 $x$이고 반지름이 $\varepsilon_2$인 원이다. $t = (t_1, t_2)$를 $x + t_1e(t_2)$로 보내는 사상을 $\varepsilon_1 \le t_1 \le \varepsilon_2$, $0 \le t_2 \le 2\pi$에서 정하면 이것이 $D$를 매개하므로 $D$는 조르당 가측이다. 그 원은 (1)의 $c$($\varepsilon = \varepsilon_2$)에서 $s = 0$인 점의 상에 포함되므로 입방체가 매개하는 영역의 (1)의 (iii)에 의해 부피가 $0$이다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (4)에 의해
$$
\begin{aligned}
&J(\varepsilon_1) - J(\varepsilon_2) = \int_D \mathfrak{G}(x, y)\,g(y)\,dy, \\
&\nu(\varepsilon_1) - \nu(\varepsilon_2) \\
&\quad = \int_D \bigl(-\mathfrak{G}(x, y)\bigr)\,dy \ge 0
\end{aligned}
$$
이고, 같은 항목의 (2)와 (3)에 의해
$$
\begin{aligned}
&|J(\varepsilon_1) - J(\varepsilon_2)| \\
&\quad \le M\bigl(\nu(\varepsilon_1) - \nu(\varepsilon_2)\bigr)
\end{aligned}
$$
이다. $\nu$는 $0^+$에서 수렴하므로 [[cauchy-criterion-for-limits-of-functions|함수의 극한에 대한 코시 판정법]]의 (2)에 의해 $0^+$에서 코시 조건을 만족하고, 따라서 $J$도 그렇다. 같은 판정법에 의해 $J$는 $0^+$에서 수렴한다. $|J(\varepsilon)| \le M\nu(\varepsilon)$이므로 극한의 절댓값은 $\frac{M}{4}(1 - \lVert x \rVert^2)$ 이하이다.

**4의 증명.** $w : \mathbb{R}^2 \to \mathbb{R}$를 원판의 푸아송 방정식의 (1)의 함수라 하자($p = 0$, $R = 1$). $C(0, 1)$에서 $\operatorname{lap} w = g$이므로 (2)에 의해 $w(x)$는 $w$의 원 위의 값의 푸아송 적분과 (4)의 극한의 합이다. $h = u - w$는 $C(0, 1)$에서 연속이고 $B(0, 1)$에서 조화이므로 [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (4)의 (i)과 (2)에 의해 $h(x)$는 $\varphi - w$의 푸아송 적분이다. 피적분함수가 $\theta$의 $2\pi$-주기함수이므로 그 항목의 $[-\pi, \pi]$ 위의 적분은 $[0, 2\pi]$ 위의 적분과 같다. 둘을 더하면 (4)이다.

**5의 증명.** $0 < r \le R$에서 $\kappa(r) = r\ln R - r\ln r$이므로 $\kappa$는 [[x-log-x-function|함수 −x ln x]]의 (1)에 의해 연속이다. $m = m_{u,p}$라 하고 $A(r) = r\,m'(r)$라 하자. 조화함수의 평균값 성질의 (2)의 (i)에 의해 $m$은 $[0, R]$에서 연속미분가능하다. $0 < r \le R$이면 그 (2)의 (iii)과 원판, 원기둥, 공, 원환면의 입방체의 (5), [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (5), (6)에 의해
$$
\begin{aligned}
2\pi A(r) &= \int_{C(p, r)} q \\
&= 2\pi\int_0^r s\,m_{q,p}(s)\,ds
\end{aligned}
$$
이고, $A(0) = 0$이므로 $A(r) = \int_0^r s\,m_{q,p}(s)\,ds$는 $r = 0$에서도 성립한다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $A'(r) = r\,m_{q,p}(r)$이다.

$0 < \varepsilon < R$라 하자. $[\varepsilon, R]$에서 $\ln(R/r)$의 도함수는 $-r^{-1}$이므로 [[integration-by-parts|부분적분]]의 (1)과 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
&\int_\varepsilon^R \kappa(r)\,m_{q,p}(r)\,dr \\
&\ = \int_\varepsilon^R \ln(R/r)\,A'(r)\,dr \\
&\ = -\ln(R/\varepsilon)\,A(\varepsilon) + \int_\varepsilon^R m'(r)\,dr \\
&\ = -\ln(R/\varepsilon)\,A(\varepsilon) \\
&\quad + m(R) - m(\varepsilon)
\end{aligned}
$$
이다. $C(p, R)$에서 $|q| \le L$이면 $|A(\varepsilon)| \le L\varepsilon^2/2$이므로 $|\ln(R/\varepsilon)\,A(\varepsilon)| \le \frac{L}{2}\,\varepsilon\,\kappa(\varepsilon)$이고, 이것은 $\varepsilon$이 $0$으로 갈 때 $0$으로 간다. $m(\varepsilon)$은 $m(0) = u(p)$로 가고, 왼쪽은 피적분함수가 $[0, R]$에서 연속이므로 $\int_0^R \kappa\,m_{q,p}$로 간다. 따라서 $\int_0^R \kappa\,m_{q,p} = m(R) - u(p)$이다.
:::

## 예시와 반례

:::example[u(y) = ‖y‖² 으로 셈한 그린 함수의 적분]
$\operatorname{lap} u = 4$이고 원 위에서 $u = 1$이므로 (2)의 첫 항은 $1$입니다. 따라서
$$
\begin{aligned}
&\lim_{\varepsilon \to 0^+}\int_{A_\varepsilon} \mathfrak{G}(x, y)\,dy \\
&\quad = \frac{\lVert x \rVert^2 - 1}{4}
\end{aligned}
$$
입니다. $\mathfrak{G}$의 식을 직접 적분하지 않고 값을 얻었습니다. (3)에서 $g = 1$, $M = 1$이면 어림이 등식입니다.
:::

:::example[중심에서의 공식을 확인하기]
$p = 0$, $R = 1$이고 $u(y) = \lVert y \rVert^4$이라 합니다. $\operatorname{lap} u(y) = 16\lVert y \rVert^2$이므로 $m_{q,0}(r) = 16r^2$이고
$$
\begin{aligned}
&m_{u,0}(1) - \int_0^1 16r^3\ln(1/r)\,dr \\
&\quad = 1 - 16 \cdot \frac{1}{16} = 0
\end{aligned}
$$
입니다. 이것은 $u(0) = 0$과 맞습니다.
:::

:::counterexample[원판 안의 한 점에서 정해지지 않는 함수]
$u(y) = \ln\lVert y \rVert$은 $\mathbb{R}^2 - \{0\}$에서 조화이고 원 위에서 $0$입니다. $x = (1/2, 0)$이라 합니다. $u$의 라플라시안은 정해진 곳에서 모두 $0$이고 원 위의 값도 $0$이므로, (2)의 식을 그대로 믿으면 $u(x) = 0$이어야 합니다. 그런데 $u(x) = -\ln 2$입니다. $u$가 원점에서 두 번 연속미분가능하지 않아 (2)의 가정을 만족하지 않습니다.
:::

:::remark[조화함수인 경우]
$\operatorname{lap} u = 0$이면 (2)의 극한은 $0$이고, 남는 식은 [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (4)의 (i)입니다. 거기서는 닫힌 원판에서 연속이고 안에서 조화이기만 하면 되고, (2)는 닫힌 원판을 포함하는 열린집합에서 두 번 연속미분가능하다고 가정합니다.
:::

## 확인 질문

:::check[x = 0 일 때 (2)와 (5)는 같은 말인가?]
그렇습니다. $x = 0$이면 (2)의 첫 항은 $m_{u,0}(1)$이고, $\mathfrak{G}(0, y) = \frac{1}{2\pi}\ln\lVert y \rVert$입니다. $A_\varepsilon$ 위의 적분을 극좌표로 쓰면 $\int_\varepsilon^1 r\ln r\,m_{q,0}(r)\,dr$이고, $R = 1$이면 $\kappa(r) = -r\ln r$이므로 $\varepsilon$을 $0$으로 보낸 것이 (5)입니다.
:::

:::check[라플라시안이 원판에서 0 이상이면 u(x)와 원 위의 값의 푸아송 적분 가운데 어느 쪽이 큰가?]
푸아송 적분이 $u(x)$ 이상입니다. $\mathfrak{G} \le 0$이고 $\operatorname{lap} u \ge 0$이므로 (2)의 극한은 $0$ 이하입니다. $u(y) = \lVert y \rVert^2$이면 푸아송 적분은 $1$이고 $u(x) = \lVert x \rVert^2 < 1$입니다.
:::
