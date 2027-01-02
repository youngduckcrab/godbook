---
title: 고른 장 속의 원판
title_en: A Disc in a Uniform Field
aliases: [원판의 보정 함수, 고른 장과 원판, 쌍극자 보정, disc in a uniform field, corrector for a disc, dipole corrector]
kind: lemma
field: partial-differential-equations
msc: ["35J25", "35B25"]
level: undergrad
summary: "기울기가 고른 장에 전도율이 다른 원판을 놓으면 원판 안의 기울기는 다시 고르고 크기만 2/(1+k) 배가 된다. 그때 더해야 하는 보정 함수를 식으로 적고, 잘라 내어 경계에서 0이게 만든 것이 만족하는 약한 꼴의 등식과 크기의 어림을 증명한다."
requires: [conductivity-inclusion-problem, transmission-conditions, weak-solution-of-the-dirichlet-problem, smooth-bump-functions, vector-fields-and-forms, harmonic-function-in-rn, vanishing-boundary-values-criterion, sobolev-space-h1-zero, l2-space-of-an-open-set, area-of-a-disc, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: ammari-kang-voltage-potential-expansions
    loc: "3절, 분극 텐서의 정의에 쓰는 문제 (p.11)"
    checked: original
    note: "출처는 일반의 물체에서 맞닿은 면의 조건과 무한히 먼 곳의 조건으로 함수 ψ_j 를 정하고 층 퍼텐셜로 나타낸다. 물체가 반지름 1 인 원판이면 ψ_j 의 k − 1 배가 이 항목의 m T 에 해당한다. 잘라 내는 함수를 곱하는 것과 (4), (5)의 등식은 이 항목에서 직접 증명한다."
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "6절, 식 (95)–(96), Proposition 8 (p.41)"
    checked: original
    note: "출처는 타원의 분극 행렬을 다른 책에서 인용하고 증명하지 않는다. 원판의 분극 행렬은 단위행렬의 2|ω|(k − 1)/(k + 1) 배이고, 이것은 식 (95)대로 k − 1 에 넓이와 이 항목의 (2)의 비율 2/(1 + k)를 곱한 값이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$, $k$, $B_\varepsilon$, $\operatorname{res}_\varepsilon$, $a$, $a_\varepsilon$은 [[conductivity-inclusion-problem|전도율이 다른 원판의 문제]]의 것이고 $0 < \varepsilon \le \frac{\rho_0}{2}$라 하자. $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], 범프 함수는 [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다. $m = \frac{1 - k}{1 + k}$로 쓴다. $-1 < m < 1$이고 $k = 1$이면 $m = 0$이다.

**보정 함수.** $b \in \mathbb{R}^2$에 대하여 $T_b : \mathbb{R}^2 \to \mathbb{R}$를
$$
\begin{aligned}
&(\lVert x - z \rVert \le \varepsilon) \\
&\quad T_b(x) = \langle b, x - z \rangle, \\
&(\lVert x - z \rVert > \varepsilon) \\
&\quad T_b(x) = \frac{\varepsilon^2\langle b, x - z \rangle}{\lVert x - z \rVert^2}
\end{aligned}
$$
로 정한다. $T_b$는 $\varepsilon$에도 의존한다. $\eta$는 $C(z, \frac{\rho_0}{2})$와 $B(z, \rho_0)$의 범프 함수이고
$$
Y_b = J_\Omega(\eta T_b)
$$
로 둔다. $\lVert x - z \rVert > \varepsilon$인 $\Omega$의 점에서 $g_b(x) = -\operatorname{lap}(\eta T_b)(x)$, $C(z, \varepsilon)$에서 $g_b = 0$인 함수 $g_b : \Omega \to \mathbb{R}$가 주는 원소를 $G_b = J_\Omega g_b$로 쓴다. $\eta$는 $\varepsilon$, $k$, $b$와 관계없이 하나를 정해 둔다.

1. (모양과 크기) $T_b$는 연속이고, $\lVert x - z \rVert < \varepsilon$인 곳과 $\lVert x - z \rVert > \varepsilon$인 곳에서 조화함수이다. 모든 $x$에서 $|T_b(x)| \le \lVert b \rVert\varepsilon$이다. $\lVert x - z \rVert < \varepsilon$이면 $\operatorname{grad} T_b(x) = b$이고, $\lVert x - z \rVert > \varepsilon$이면
   $$
   \begin{aligned}
   |T_b(x)| &\le \frac{\lVert b \rVert\varepsilon^2}{\lVert x - z \rVert}, \\
   \lVert \operatorname{grad} T_b(x) \rVert &= \frac{\lVert b \rVert\varepsilon^2}{\lVert x - z \rVert^2}
   \end{aligned}
   $$
   이다.
2. (고른 장 속의 원판) $w(x) = \langle b, x - z \rangle + m\,T_b(x)$라 하자. $\lVert x - z \rVert < \varepsilon$이면
   $$
   \operatorname{grad} w(x) = \frac{2}{1 + k}\,b
   $$
   이다. $\lVert y \rVert = 1$이고 $x = z + \varepsilon y$일 때, 원판 안쪽의 식과 바깥쪽의 식을 $y$ 방향으로 미분한 값을 각각 $p_{\mathrm{i}}$, $p_{\mathrm{e}}$라 하면 $k\,p_{\mathrm{i}} = p_{\mathrm{e}}$이다.
3. (잘라 낸 보정 함수) $Y_b \in \mathbf{H}^1_0(\Omega)$이고, $\mathsf{D}_jY_b$는 원 $\{x : \lVert x - z \rVert = \varepsilon\}$ 밖에서의 편도함수 $\partial_j(\eta T_b)$가 주는 원소이다. $\operatorname{res}_\varepsilon\mathsf{D}Y_b$는 값이 $b$인 상수함수가 주는 원소 $J_{B_\varepsilon}b$이다. 또
   $$
   \lVert Y_b \rVert^2 \le \pi(1 + \rho_0^2)\lVert b \rVert^2\varepsilon^3
   $$
   이다.
4. (약한 꼴의 등식) 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \begin{aligned}
   &a_\varepsilon(v, Y_b) \\
   &\quad = (1 + k)\langle \operatorname{res}_\varepsilon\mathsf{D}v, J_{B_\varepsilon}b \rangle \\
   &\qquad + \langle v, G_b \rangle
   \end{aligned}
   $$
   이다. $\rho_0$과 $\eta$만으로 정해지는 실수 $C_1$이 있어 $\lVert G_b \rVert \le C_1\lVert b \rVert\varepsilon^2$이다. $k = 1$이면 왼쪽은 $a(v, Y_b)$이다.
5. (에너지) $b, b' \in \mathbb{R}^2$이면
   $$
   \begin{aligned}
   &\bigl|a(Y_b, Y_{b'}) - 2\pi\varepsilon^2\langle b, b' \rangle\bigr| \\
   &\quad \le C_2\lVert b \rVert\,\lVert b' \rVert\,\varepsilon^3
   \end{aligned}
   $$
   이다. $C_2$도 $\rho_0$과 $\eta$만으로 정해진다.
:::

:::english
Let $\Omega$, $z$, $\rho_0$, $k$, $B_\varepsilon$, $\operatorname{res}_\varepsilon$, $a$, $a_\varepsilon$ be as in the entry on the problem with a disc of different conductivity, and let $0 < \varepsilon \le \frac{\rho_0}{2}$. The operators $\operatorname{grad}$ and $\operatorname{lap}$ are as in the entry on vector fields and forms, harmonic functions as in the entry on harmonic functions on $\mathbb{R}^n$, bump functions as in the entry on smooth bump functions and finite partitions of unity, $J_\Omega$ as in the entry on the $\mathbf{L}^2$ space of an open set, and $\mathbf{H}^1_0(\Omega)$ as in its own entry. Write $m = \frac{1 - k}{1 + k}$. Then $-1 < m < 1$, and $m = 0$ if $k = 1$.

**The corrector.** For $b \in \mathbb{R}^2$ define $T_b : \mathbb{R}^2 \to \mathbb{R}$ by
$$
\begin{aligned}
&(\lVert x - z \rVert \le \varepsilon) \\
&\quad T_b(x) = \langle b, x - z \rangle, \\
&(\lVert x - z \rVert > \varepsilon) \\
&\quad T_b(x) = \frac{\varepsilon^2\langle b, x - z \rangle}{\lVert x - z \rVert^2}.
\end{aligned}
$$
The function $T_b$ also depends on $\varepsilon$. Let $\eta$ be the bump function of $C(z, \frac{\rho_0}{2})$ and $B(z, \rho_0)$ and put
$$
Y_b = J_\Omega(\eta T_b).
$$
Let $g_b : \Omega \to \mathbb{R}$ be the function with $g_b(x) = -\operatorname{lap}(\eta T_b)(x)$ at points of $\Omega$ with $\lVert x - z \rVert > \varepsilon$ and $g_b = 0$ on $C(z, \varepsilon)$, and write $G_b = J_\Omega g_b$ for the element it gives. One function $\eta$ is fixed, independent of $\varepsilon$, $k$ and $b$.

1. (Shape and size) $T_b$ is continuous, and it is harmonic where $\lVert x - z \rVert < \varepsilon$ and where $\lVert x - z \rVert > \varepsilon$. For all $x$ we have $|T_b(x)| \le \lVert b \rVert\varepsilon$. If $\lVert x - z \rVert < \varepsilon$, then $\operatorname{grad} T_b(x) = b$, and if $\lVert x - z \rVert > \varepsilon$, then
   $$
   \begin{aligned}
   |T_b(x)| &\le \frac{\lVert b \rVert\varepsilon^2}{\lVert x - z \rVert}, \\
   \lVert \operatorname{grad} T_b(x) \rVert &= \frac{\lVert b \rVert\varepsilon^2}{\lVert x - z \rVert^2}.
   \end{aligned}
   $$
2. (The disc in a uniform field) Let $w(x) = \langle b, x - z \rangle + m\,T_b(x)$. If $\lVert x - z \rVert < \varepsilon$, then
   $$
   \operatorname{grad} w(x) = \frac{2}{1 + k}\,b.
   $$
   For $\lVert y \rVert = 1$ and $x = z + \varepsilon y$, let $p_{\mathrm{i}}$ and $p_{\mathrm{e}}$ be the derivatives in the direction $y$ of the formula inside the disc and of the formula outside. Then $k\,p_{\mathrm{i}} = p_{\mathrm{e}}$.
3. (The corrector cut off) $Y_b \in \mathbf{H}^1_0(\Omega)$, and $\mathsf{D}_jY_b$ is the element given by the partial derivative $\partial_j(\eta T_b)$ off the circle $\{x : \lVert x - z \rVert = \varepsilon\}$. The element $\operatorname{res}_\varepsilon\mathsf{D}Y_b$ is $J_{B_\varepsilon}b$, given by the constant function with value $b$. Moreover
   $$
   \lVert Y_b \rVert^2 \le \pi(1 + \rho_0^2)\lVert b \rVert^2\varepsilon^3.
   $$
4. (The identity in weak form) For all $v \in \mathbf{H}^1_0(\Omega)$
   $$
   \begin{aligned}
   &a_\varepsilon(v, Y_b) \\
   &\quad = (1 + k)\langle \operatorname{res}_\varepsilon\mathsf{D}v, J_{B_\varepsilon}b \rangle \\
   &\qquad + \langle v, G_b \rangle.
   \end{aligned}
   $$
   There is a real number $C_1$ determined by $\rho_0$ and $\eta$ alone with $\lVert G_b \rVert \le C_1\lVert b \rVert\varepsilon^2$. If $k = 1$, the left-hand side is $a(v, Y_b)$.
5. (Energy) If $b, b' \in \mathbb{R}^2$, then
   $$
   \begin{aligned}
   &\bigl|a(Y_b, Y_{b'}) - 2\pi\varepsilon^2\langle b, b' \rangle\bigr| \\
   &\quad \le C_2\lVert b \rVert\,\lVert b' \rVert\,\varepsilon^3.
   \end{aligned}
   $$
   The number $C_2$ is also determined by $\rho_0$ and $\eta$ alone.
:::

## 직관

넓은 판에서 열이 한 방향으로 고르게 흐르고 있습니다. 여기에 전도율이 다른 원판을 놓으면 흐름이 원판 가까이에서 휩니다. 원판의 전도율이 작으면 흐름은 원판을 비켜 가고, 크면 원판으로 모여듭니다. 놀라운 것은 원판 안입니다. 안에서는 기울기가 여전히 고르고, 방향도 그대로이며, 크기만 $\frac{2}{1 + k}$배가 됩니다.

온도에 더해야 하는 것은 $T_b$의 $m$배입니다. 바깥에서 $T_b$는 거리에 반비례해 작아지고 그 기울기는 거리의 제곱에 반비례해 작아집니다. 원판에서 멀리 떨어진 곳에서는 거의 보이지 않는다는 뜻입니다. 그래서 멀리서 $\eta$로 잘라 내어 경계에서 $0$이게 만들어도 (4)의 오차 $G_b$는 $\varepsilon^2$의 상수배 이하로 작습니다.

## 증명

:::idea
원 위에서 $T_b$의 안쪽 법선 도함수는 $\langle b, y \rangle$이고 바깥쪽은 $-\langle b, y \rangle$이다. $k = 3$인 경우의 $\langle b, x - z \rangle - \frac{1}{2}T_b$를 잘라 내어 맞닿은 면의 조건에 넣으면 (4)가 $k = 3$에서 나오고, 다른 $k$로는 원판 위의 내적을 더하거나 빼서 옮긴다.
:::

:::hint
$\eta$는 원 $\{x : \lVert x - z \rVert = \varepsilon\}$에서 값이 $1$이고 기울기가 $0$이다.
:::

:::hint
(3)의 마지막 부등식에서는 $\lVert x - z \rVert < \sqrt{\varepsilon}$인 곳과 아닌 곳을 나누어라.
:::

:::proof
$L(x) = \langle b, x - z \rangle$로 쓰고, $T^{\mathrm{e}}(x) = \varepsilon^2L(x)\lVert x - z \rVert^{-2}$을 $\mathbb{R}^2 - \{z\}$ 위의 매끄러운 함수라 하자. $S = \{x : \lVert x - z \rVert = \varepsilon\}$이다.

**(1).** $S$에서 $L = T^{\mathrm{e}}$이므로 $T_b$는 연속이다. $L$은 조화함수이고 기울기가 $b$이다. $L(x)\lVert x - z \rVert^{-2}$은 $\ln\lVert x - z \rVert$의 두 편도함수를 $b$의 성분으로 일차결합한 것이다. ℝⁿ 의 조화함수의 (5)에 의해 $\ln\lVert x - z \rVert$는 조화함수이고 매끄러우므로, 편미분의 순서를 바꾸면 그 편도함수도 조화함수이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|L(x)| \le \lVert b \rVert\,\lVert x - z \rVert$이므로 안에서 $|T_b| \le \lVert b \rVert\varepsilon$, 밖에서 $|T_b| \le \lVert b \rVert\varepsilon^2\lVert x - z \rVert^{-1} \le \lVert b \rVert\varepsilon$이다. $r = \lVert x - z \rVert > \varepsilon$이고 $y = r^{-1}(x - z)$이면
$$
\operatorname{grad} T^{\mathrm{e}}(x) = \frac{\varepsilon^2}{r^2}\bigl(b - 2\langle b, y \rangle y\bigr)
$$
이고
$$
\begin{aligned}
&\lVert b - 2\langle b, y \rangle y \rVert^2 \\
&\quad = \lVert b \rVert^2 - 4\langle b, y \rangle^2 + 4\langle b, y \rangle^2 \\
&\quad = \lVert b \rVert^2
\end{aligned}
$$
이다.

**(2).** 안쪽에서 $w = (1 + m)L$이고 $1 + m = \frac{2}{1 + k}$이다. $s > 0$에서 안쪽의 식은 $w(z + sy) = (1 + m)s\langle b, y \rangle$, 바깥쪽의 식은 $\bigl(s + \frac{m\varepsilon^2}{s}\bigr)\langle b, y \rangle$이다. $s = \varepsilon$에서 미분하면 $p_{\mathrm{i}} = (1 + m)\langle b, y \rangle$, $p_{\mathrm{e}} = (1 - m)\langle b, y \rangle$이고, $1 - m = \frac{2k}{1 + k} = k(1 + m)$이다.

**(3).** $\eta T_b$는 $\Omega$에서 연속이고 $\Omega$에 포함되는 콤팩트 집합 $C(z, \rho_0)$ 밖에서 $0$이며, $S$ 밖에서 연속미분가능하고 거기서 편도함수가 유계이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (4)에 의해 첫 문장이 성립한다. $B_\varepsilon$에서 $\eta = 1$이므로 $\eta T_b = L$이고 그 기울기는 $b$이다. 마지막 부등식을 보이자. $0 \le \eta \le 1$이다. $\lVert x - z \rVert < \sqrt{\varepsilon}$인 점에서는 $|\eta T_b| \le \lVert b \rVert\varepsilon$이고 이런 점들의 원판의 넓이는 $\pi\varepsilon$이다. $B(z, \rho_0)$의 점으로서 $\lVert x - z \rVert \ge \sqrt{\varepsilon}$이고 $\lVert x - z \rVert > \varepsilon$인 점에서는 (1)에 의해 $|\eta T_b| \le \lVert b \rVert\varepsilon^{3/2}$이다. $\lVert x - z \rVert \ge \sqrt{\varepsilon}$이면서 $\lVert x - z \rVert \le \varepsilon$인 점이 있으면 $\varepsilon \ge 1$이므로 그런 점에서도 $|\eta T_b| \le \lVert b \rVert\varepsilon \le \lVert b \rVert\varepsilon^{3/2}$이다. 그러므로 $(\eta T_b)^2$의 적분은 $\lVert b \rVert^2\varepsilon^2\cdot\pi\varepsilon + \lVert b \rVert^2\varepsilon^3\cdot\pi\rho_0^2$ 이하이다([[area-of-a-disc|원판의 넓이]]).

**(4).** 먼저 $G_b$를 어림한다. $\varepsilon < \lVert x - z \rVert < \frac{\rho_0}{2}$인 곳에서 $\eta = 1$이므로 (1)에 의해 $g_b = 0$이고, $\lVert x - z \rVert > \rho_0$이면 $\eta T_b = 0$이므로 $g_b = 0$이다. $\frac{\rho_0}{2} \le \lVert x - z \rVert \le \rho_0$이고 $\lVert x - z \rVert > \varepsilon$이면 $T_b$가 조화함수이므로
$$
\begin{aligned}
g_b = {}&-T_b\operatorname{lap}\eta \\
&- 2\langle \operatorname{grad} \eta, \operatorname{grad} T_b \rangle
\end{aligned}
$$
이다. $|\operatorname{lap}\eta|$와 $\lVert \operatorname{grad} \eta \rVert$가 $M_\eta$ 이하이면 (1)에 의해
$$
|g_b| \le M_\eta\Bigl(\frac{2}{\rho_0} + \frac{8}{\rho_0^2}\Bigr)\lVert b \rVert\varepsilon^2
$$
이다. $g_b$는 넓이가 $\pi\rho_0^2$인 원판 밖에서 $0$이므로 $C_1 = \sqrt{\pi}\,M_\eta\bigl(2 + \frac{8}{\rho_0}\bigr)$로 둘 수 있다. $g_b$는 유계이고 $S$ 밖에서 연속이므로 $G_b$는 뜻이 있다($\varepsilon = \frac{\rho_0}{2}$이면 $S$에서만 불연속일 수 있다).

이제 $k = 3$일 때의 형식을 $a^{(3)}$으로 쓰자. $W$는 $C(z, \varepsilon)$에서 $\frac{1}{2}L$, 그 밖의 $\Omega$의 점에서 $\eta\bigl(L - \frac{1}{2}T^{\mathrm{e}}\bigr)$인 함수이다. 안쪽의 식은 $\mathbb{R}^2$에서, 바깥쪽의 식은 $\mathbb{R}^2 - \{z\}$에서 매끄럽고, $S$에서 $\eta = 1$이므로 두 식의 값이 같다. $\eta$는 $S$의 점에서 가장 큰 값 $1$을 가지므로 거기서 $\operatorname{grad} \eta = 0$이다. 그래서 (2)에서 $k = 3$, $m = -\frac{1}{2}$로 둔 것에 의해 $S$의 점에서 $3$을 곱한 안쪽의 법선 도함수와 바깥쪽의 법선 도함수가 같다. 바깥쪽의 식과 그 편도함수는 $\Omega - C(z, \varepsilon)$에서 유계이고 $\Omega$가 유계이므로 제곱적분가능하다. $f_0$을 $B_\varepsilon$에서 $0$, $\Omega - C(z, \varepsilon)$에서 $-\operatorname{lap}\bigl(\eta L - \frac{1}{2}\eta T_b\bigr)$인 함수라 하면, [[transmission-conditions|두 물질이 맞닿은 면의 조건]]의 (1)과 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)에 의해 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
a^{(3)}(v, J_\Omega W) = \langle v, J_\Omega f_0 \rangle
$$
이다. 곱 $\eta L$은 매끄러운 시험함수이고 $C(z, \frac{\rho_0}{2})$에서 $L$과 같으므로, $J_\Omega W = J_\Omega(\eta L) - \frac{1}{2}Y_b$이고 $\operatorname{res}_\varepsilon\mathsf{D}J_\Omega(\eta L) = J_{B_\varepsilon}b$이다. 전도율이 다른 원판의 문제의 (1)과 공간 𝐇¹₀(Ω)의 (5)에 의해
$$
\begin{aligned}
&a^{(3)}(v, J_\Omega(\eta L)) \\
&\quad = -\langle v, J_\Omega(\operatorname{lap}(\eta L)) \rangle \\
&\qquad + 2\langle \operatorname{res}_\varepsilon\mathsf{D}v, J_{B_\varepsilon}b \rangle
\end{aligned}
$$
이다. $B_\varepsilon$에서 $\operatorname{lap}(\eta L) = 0$이므로 $f_0 + \operatorname{lap}(\eta L)$은 $S$ 밖에서 $-\frac{1}{2}g_b$이다. 앞의 식에서 이 식을 빼면 $-\frac{1}{2}a^{(3)}(v, Y_b) = -\frac{1}{2}\langle v, G_b \rangle - 2\langle \operatorname{res}_\varepsilon\mathsf{D}v, J_{B_\varepsilon}b \rangle$이고, $-2$를 곱하면 $k = 3$일 때의 (4)이다. 일반의 $k$에서는 전도율이 다른 원판의 문제의 (1)과 이 항목의 (3)에 의해
$$
\begin{aligned}
&a_\varepsilon(v, Y_b) - a^{(3)}(v, Y_b) \\
&\quad = (k - 3)\langle \operatorname{res}_\varepsilon\mathsf{D}v, J_{B_\varepsilon}b \rangle
\end{aligned}
$$
이므로 더하면 계수가 $4 + (k - 3) = 1 + k$이다. $G_b$는 $k$에 관계없다.

**(5).** (4)에 $k = 1$, $v = Y_b$를 넣고 $b$의 자리에 $b'$을 넣으면 첫째 항은 $2\langle J_{B_\varepsilon}b, J_{B_\varepsilon}b' \rangle = 2\pi\varepsilon^2\langle b, b' \rangle$이다. $|\eta T_b| \le \lVert b \rVert\varepsilon$이고 $\eta T_b$는 $B(z, \rho_0)$ 밖에서 $0$이므로 $\lVert Y_b \rVert \le \sqrt{\pi}\,\rho_0\lVert b \rVert\varepsilon$이다. 그래서 둘째 항의 절댓값은 $\sqrt{\pi}\,\rho_0C_1\lVert b \rVert\,\lVert b' \rVert\varepsilon^3$ 이하이다.
:::

## 예시와 반례

:::example[$b = (1, 0)$일 때 원판 안의 기울기]
$w$의 안쪽 기울기는 $\bigl(\frac{2}{1 + k}, 0\bigr)$입니다.

- $k = 1$이면 $(1, 0)$이고 아무것도 바뀌지 않습니다.
- $k = 3$이면 $(\frac{1}{2}, 0)$이고, $k$를 곱한 값 $\frac{3}{2}$은 $1$보다 큽니다. 기울기는 줄지만 원판을 지나는 열은 늘어납니다.
- $k = \frac{1}{3}$이면 $(\frac{3}{2}, 0)$이고 $k$를 곱한 값은 $\frac{1}{2}$입니다.
- $k$가 아무리 작아도 안쪽 기울기는 $2$를 넘지 않고, $k$가 끝없이 커지면 $0$에 가까워집니다.
:::

:::counterexample[기울기 대신 열의 흐름이 그대로라고 여기기]
구간에서는 전도율이 다른 토막 안에서도 흐름 $\gamma w'$이 그대로이므로 기울기가 $\frac{1}{k}$배가 됩니다. 원판에서 같은 셈을 하면 안쪽 기울기가 $\frac{1}{k}b$가 되는데, $k \ne 1$이고 $b \ne 0$이면 이것은 (2)의 $\frac{2}{1 + k}b$와 다릅니다. $k = \frac{1}{100}$이면 앞의 것의 길이는 $100\lVert b \rVert$이고 뒤의 것의 길이는 $2\lVert b \rVert$보다 작습니다. 평면에서는 흐름이 원판의 옆으로 돌아갈 수 있기 때문입니다.
:::

## 확인 질문

:::check[(4)에서 $v$의 기울기가 $B_\varepsilon$에서 $0$이면 $a_\varepsilon(v, Y_b)$의 크기는 얼마인가?]
원판 위의 내적이 사라지고 $\langle v, G_b \rangle$만 남습니다. 그 절댓값은 $C_1\lVert b \rVert\varepsilon^2\lVert v \rVert$ 이하입니다.
:::

:::check[$T_b$ 자신이 아니라 $\eta T_b$를 쓰는 까닭은 무엇인가?]
$b \ne 0$이면 $T_b$는 $z$에서 먼 점에서도 작을 뿐 $0$이 아닌 값을 갖습니다. $\mathbf{H}^1_0(\Omega)$의 원소를 얻으려고 $z$에서 먼 곳의 값을 잘라 냅니다. $z$의 가까이에서는 $\eta = 1$이므로 바뀌는 것이 없습니다.
:::
