---
title: 컬은 단위 넓이당 순환
title_en: Curl as Circulation per Unit Area
aliases: [순환 밀도, 컬의 뜻, 작은 원의 순환과 컬, circulation density, meaning of the curl]
kind: theorem
field: differential-geometry
msc: ["26B20"]
level: undergrad
summary: "한 점을 중심으로 하는 작은 원을 따라 벡터장을 선적분하고 원판의 넓이로 나눈 값은, 원의 반지름이 작으면 그 점의 컬과 원판의 법벡터의 내적에 얼마든지 가깝다. 어림의 크기를 컬의 변화량으로 밝히고, 모든 점과 세 좌표 방향에서 이 성질을 갖는 사상은 컬뿐임을 증명한다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, vector-fields-and-forms, orthonormal-list, cross-product, cube-in-rn, vector-field-and-line-integral, surface-integral-of-a-function, polar-cylindrical-and-spherical-cubes, positively-oriented-orthonormal-basis, boundary-of-a-cube, chain-of-cubes, integrals-over-cubes-and-known-integrals, flux-through-a-surface, classical-stokes-theorem, continuity-in-metric-spaces, cauchy-schwarz-inequality, real-number-arithmetic, order-properties-of-reals, absolute-value, standard-basis, continuous-map]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.5 Divergence and Curl, 첫머리의 설명, 식 (16.5.1)과 그 뒤의 문단, Exercise 16.5.5; 16.8 Stokes's Theorem, Theorem 16.8.1"
    checked: original
    note: "출처는 16.5절에서 컬이 한 점 둘레로 유체가 도는 경향을 잰다고 말로 설명한다. (2)와 (3)은 그 말을 작은 원의 선적분에 대한 부등식으로 적은 것이고, 증명은 16.8절의 정리를 원판에 쓴다. 첫머리는 컬의 크기가 도는 세기를, 방향이 도는 축을 나타낸다고도 적으며, 예시 '한 축을 도는 강체의 속도'가 그 말을 식으로 확인한다. Exercise 16.5.5 는 벡터장 ⟨y, −x⟩ 를 단위원을 따라 선적분하게 하는데, 같은 예시에서 a = −e₃ 인 경우이다. 식 (16.5.1) 뒤의 문단은 영역의 점마다의 작은 회전을 더한 것이 경계를 도는 회전과 같다고 말로 적으며, (1)의 등식을 평면에서 읽은 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^3$에는 [[standard-inner-product|ℝⁿ 의 표준내적]] $\langle \cdot, \cdot \rangle$, 그 노름 $\lVert \cdot \rVert$([[norm-in-inner-product-space|내적공간의 노름]])와 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 닫힌 공 $C(p, r)$은 [[open-ball]]의 것이다. $U$는 $\mathbb{R}^3$의 열린집합([[open-set-in-metric-space]])이고 $F$는 $U$ 위의 연속미분가능한 벡터장이며, $\operatorname{curl} F$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. 정규직교 열은 [[orthonormal-list|직교하는 열과 정규직교 열]], 외적은 [[cross-product|외적]]의 것이다.

**작은 원과 원판.** $p \in \mathbb{R}^3$이고 $u, w$가 $\mathbb{R}^3$의 길이 $2$인 정규직교 열이며 $r > 0$이라 하자. $\nu = u \times w$로 두고
$$
\begin{aligned}
&\zeta_r(t) = p + r(\cos t\,u + \sin t\,w), \\
&d_r(t) = p + t_1(\cos t_2\,u + \sin t_2\,w)
\end{aligned}
$$
로 정한다. $\zeta_r$은 $[0, 2\pi]$ 위의 곡선이고, $d_r$은 $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$에서 정한 $\mathbb{R}^3$의 $2$-입방체([[cube-in-rn|k-입방체]])이다. $\zeta_r$은 $p$를 지나고 $\nu$에 수직인 평면에 놓인, 중심이 $p$이고 반지름이 $r$인 원을 한 바퀴 돈다. $\zeta_r$의 상이 $U$에 포함되면 선적분 $\int_{\zeta_r} F$를 이 원을 도는 $F$의 **순환**(circulation)이라 한다. 글자 $\zeta_r$, $d_r$, $\nu$는 $p$, $u$, $w$에 따라 정해지는, 이 항목 안의 이름이다.

(1)–(3)에서 $p \in U$이다.

1. (원을 도는 선적분) $C(p, r) \subseteq U$이면
   $$
   \int_{\zeta_r} F = \int_{d_r} \langle \operatorname{curl} F(x), \nu \rangle\,dA
   $$
   이다. 왼쪽은 [[vector-field-and-line-integral|벡터장의 선적분]], 오른쪽은 [[surface-integral-of-a-function|함수의 면적분]]이다. $d_r$의 넓이는 $\pi r^2$이고 그 상은 $C(p, r)$에 포함된다.
2. (어림) $C(p, r) \subseteq U$이고 실수 $\beta$가 $C(p, r)$의 모든 점 $x$에서 $|\langle \operatorname{curl} F(x) - \operatorname{curl} F(p), \nu \rangle| \le \beta$를 만족하면
   $$
   \begin{aligned}
   &\Bigl| \frac{1}{\pi r^2}\int_{\zeta_r} F \\
   &\qquad - \langle \operatorname{curl} F(p), \nu \rangle \Bigr| \le \beta
   \end{aligned}
   $$
   이다.
3. (작은 원의 순환) 모든 실수 $\varepsilon > 0$에 대하여 실수 $\delta > 0$이 있어, $C(p, \delta) \subseteq U$이고, 길이 $2$인 모든 정규직교 열 $u, w$와 $0 < r \le \delta$인 모든 $r$에서
   $$
   \begin{aligned}
   &\Bigl| \frac{1}{\pi r^2}\int_{\zeta_r} F \\
   &\qquad - \langle \operatorname{curl} F(p), u \times w \rangle \Bigr| \le \varepsilon
   \end{aligned}
   $$
   이다. $\delta$는 방향 $u, w$에 따르지 않는다.
4. (이 성질이 컬을 정한다) $G : U \to \mathbb{R}^3$이 사상이라 하자. 모든 $p \in U$, 세 열 $(u, w) = (e_2, e_3), (e_3, e_1), (e_1, e_2)$의 각각, 모든 실수 $\varepsilon > 0$에 대하여 실수 $\delta > 0$이 있어, $C(p, \delta) \subseteq U$이고 $0 < r \le \delta$인 모든 $r$에서
   $$
   \begin{aligned}
   &\Bigl| \frac{1}{\pi r^2}\int_{\zeta_r} F \\
   &\qquad - \langle G(p), u \times w \rangle \Bigr| \le \varepsilon
   \end{aligned}
   $$
   이면 $G = \operatorname{curl} F$이다. $G$가 연속이라고 미리 가정하지 않는다.
:::

:::english
Let $U \subseteq \mathbb{R}^3$ be open and $F$ a continuously differentiable vector field on $U$. For $p \in \mathbb{R}^3$, an orthonormal list $u, w$ in $\mathbb{R}^3$ and $r > 0$ put $\nu = u \times w$, $\zeta_r(t) = p + r(\cos t\,u + \sin t\,w)$ for $0 \le t \le 2\pi$, and $d_r(t) = p + t_1(\cos t_2\,u + \sin t_2\,w)$ for $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$. The curve $\zeta_r$ goes once around the circle with centre $p$ and radius $r$ in the plane through $p$ perpendicular to $\nu$; if its image lies in $U$, the line integral $\int_{\zeta_r} F$ is called the **circulation** of $F$ around this circle. In (1)–(3), $p \in U$.

1. (Line integral around the circle) If $C(p, r) \subseteq U$, then $\int_{\zeta_r} F = \int_{d_r} \langle \operatorname{curl} F(x), \nu \rangle\,dA$. The area of $d_r$ is $\pi r^2$ and its image is contained in $C(p, r)$.
2. (Estimate) If $C(p, r) \subseteq U$ and $|\langle \operatorname{curl} F(x) - \operatorname{curl} F(p), \nu \rangle| \le \beta$ for all $x \in C(p, r)$, then $|\frac{1}{\pi r^2}\int_{\zeta_r} F - \langle \operatorname{curl} F(p), \nu \rangle| \le \beta$.
3. (Circulation around small circles) For every $\varepsilon > 0$ there is $\delta > 0$ such that $C(p, \delta) \subseteq U$ and $|\frac{1}{\pi r^2}\int_{\zeta_r} F - \langle \operatorname{curl} F(p), u \times w \rangle| \le \varepsilon$ for all orthonormal lists $u, w$ of length $2$ and all $r$ with $0 < r \le \delta$. Here $\delta$ does not depend on the direction $u, w$.
4. (This property determines the curl) Let $G : U \to \mathbb{R}^3$ be a map. Suppose that for every $p \in U$, each of the three lists $(u, w) = (e_2, e_3), (e_3, e_1), (e_1, e_2)$ and every $\varepsilon > 0$ there is $\delta > 0$ such that $C(p, \delta) \subseteq U$ and $|\frac{1}{\pi r^2}\int_{\zeta_r} F - \langle G(p), u \times w \rangle| \le \varepsilon$ for $0 < r \le \delta$. Then $G = \operatorname{curl} F$. Continuity of $G$ is not assumed.
:::

## 직관

컬의 정의는 편도함수 여섯 개를 짝지어 뺀 식이라 무엇을 재는지 보이지 않습니다. 이 항목은 컬을 눈에 보이는 양으로 읽습니다. 한 점에 작은 고리를 놓고 고리를 따라 벡터장을 선적분하면, 흐름이 고리를 얼마나 돌리는지가 나옵니다. 이 값은 고리가 작아지면 $0$으로 가지만, 고리가 둘러싼 넓이로 나누면 일정한 수에 가까워집니다. 그 수가 고리의 축 방향으로 잰 컬의 성분입니다.

까닭은 고전적 스토크스 정리 하나입니다. 고리의 선적분은 원판 위에서 컬의 $\nu$ 성분을 적분한 것과 같으므로, 넓이로 나누면 컬의 $\nu$ 성분의 평균입니다. 컬이 연속이라 작은 원판 위에서는 거의 변하지 않고, 평균도 한가운데의 값과 거의 같습니다. $F$가 연속미분가능하다는 가정은 컬이 연속이라는 데와 스토크스 정리를 쓰는 데 들어갑니다.

(4)는 방향이 거꾸로입니다. 모든 점에서 세 좌표 평면의 작은 고리만 재어도 컬의 세 성분이 모두 정해집니다. 그러니 좌표로 쓴 식 대신 이 성질을 컬의 정의로 삼아도 같은 벡터장을 얻습니다.

## 증명

:::idea
원판의 입방체를 아핀 사상으로 공간에 옮기고 고전적 스토크스 정리를 쓴다. 원판의 넓이로 나누면 평균이 되고, 컬의 연속으로 어림한다.
:::

:::hint
- $d_r$의 두 편도함수의 외적은 $\nu$의 몇 배인가?
- (4)에서 두 수 $\langle G(p), u \times w \rangle$와 $\langle \operatorname{curl} F(p), u \times w \rangle$의 차를 어림해 보라.
:::

:::proof
**1의 증명.** $\psi(y) = p + y_1u + y_2w$로 정한 $\psi : \mathbb{R}^2 \to \mathbb{R}^3$은 선형사상과 상수의 합이고, $q$를 중심이 $0_{\mathbb{R}^2}$이고 반지름이 $r$인 원판의 입방체 $q_{0,r}$([[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]])라 하면 $d_r = \psi \circ q$이다. 따라서 $d_r$은 두 번 연속미분가능한 $2$-입방체이다(k-입방체의 (4)의 (i)).

(외적과 넓이) 외적의 (1)에 의해
$$
\begin{aligned}
&\partial_1d_r(t) \times \partial_2d_r(t) \\
&\ = (\cos t_2\,u + \sin t_2\,w) \\
&\qquad \times t_1(-\sin t_2\,u + \cos t_2\,w) \\
&\ = t_1\bigl((\cos t_2)^2 + (\sin t_2)^2\bigr)\,u \times w \\
&\ = t_1\nu
\end{aligned}
$$
이다. [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (3)에 의해 $\lVert \nu \rVert = 1$이므로 외적의 노름은 $t_1$이고, 넓이는 $\int_0^{2\pi}\!\int_0^r t_1\,dt_1\,dt_2 = \pi r^2$이다. $u$, $w$가 정규직교이므로 $\lVert d_r(t) - p \rVert = t_1 \le r$이고 상은 $C(p, r)$에 포함된다.

(경계) [[boundary-of-a-cube|입방체의 경계]]의 (7)의 (i)에 의해 $\partial q$와, 원 곡선을 옮긴 $1$-입방체 $q_1^+$의 적분이 같다. 그 항목의 (2)와 [[chain-of-cubes|입방체 사슬]]의 (5)에 의해 $\partial d_r = \psi \circ \partial q$와 $\psi \circ q_1^+$의 적분이 같고, 뒤의 것의 $te_1$에서의 값은 $\zeta_r(t)$이다. 따라서 $\zeta_r$은 연속미분가능한 곡선이고 $\int_{\partial d_r} {\operatorname{wk}_F} = \int_{\zeta_r} F$이다([[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (1)의 (ii)와 (2)).

$N(x) = \nu$인 상수 사상은 [[flux-through-a-surface|벡터장의 유량]]의 (2)의 (ii)의 가정을 만족하므로, [[classical-stokes-theorem|고전적 스토크스 정리]]의 (1)에 의해
$$
\begin{aligned}
\int_{\zeta_r} F &= \int_{d_r} {\operatorname{fl}_{\operatorname{curl} F}} \\
&= \int_{d_r} \langle \operatorname{curl} F(x), \nu \rangle\,dA
\end{aligned}
$$
이다.

**2의 증명.** 함수의 면적분의 (1)의 (iii)에 의해 $\int_{d_r} \langle \operatorname{curl} F(p), \nu \rangle\,dA = \pi r^2\langle \operatorname{curl} F(p), \nu \rangle$이다. (1)에서 이것을 빼고 그 항목의 (2)와 (3)의 (iii)을 쓰면
$$
\begin{aligned}
&\Bigl| \int_{\zeta_r} F - \pi r^2\langle \operatorname{curl} F(p), \nu \rangle \Bigr| \\
&\quad \le \beta\pi r^2
\end{aligned}
$$
이다. $\pi r^2$으로 나눈다.

**3의 증명.** $\varepsilon > 0$이라 하자. $\operatorname{curl} F$는 $U$ 위의 벡터장, 곧 연속인 사상이므로([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (4)) [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해 $\delta' > 0$이 있어 $\lVert x - p \rVert < \delta'$인 모든 $x \in U$에서 $\lVert \operatorname{curl} F(x) - \operatorname{curl} F(p) \rVert < \varepsilon$이다. $U$가 열린집합이므로 $B(p, \delta'') \subseteq U$인 $\delta'' > 0$이 있다. $\delta$를 $\delta'$과 $\delta''$ 가운데 크지 않은 수의 절반으로 둔다. $C(p, \delta) \subseteq U$이고, $0 < r \le \delta$이고 $x \in C(p, r)$이면 $\lVert \nu \rVert = 1$과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|\langle \operatorname{curl} F(x) - \operatorname{curl} F(p), \nu \rangle| \le \varepsilon$이다. (2)를 $\beta = \varepsilon$으로 쓴다. $\delta$를 정할 때 $u$, $w$를 쓰지 않았다.

**4의 증명.** $p \in U$와 세 열 가운데 하나 $(u, w)$를 고정하자. $\varepsilon > 0$마다 (3)의 $\delta$와 가정의 $\delta$ 가운데 크지 않은 것을 $r$로 두면 삼각부등식에 의해
$$
|\langle G(p) - \operatorname{curl} F(p), u \times w \rangle| \le 2\varepsilon
$$
이다. 왼쪽은 $\varepsilon$에 따르지 않으므로 $0$이다. $e_2 \times e_3 = e_1$, $e_3 \times e_1 = e_2$, $e_1 \times e_2 = e_3$이므로(외적의 (8)) $G(p)$와 $\operatorname{curl} F(p)$의 세 성분이 모두 같다.
:::

## 예시와 반례

:::example[한 축을 도는 강체의 속도]
$a \in \mathbb{R}^3$을 고정하고 $F(x) = a \times x$라 합시다. $a$를 축으로 도는 강체의 속도입니다. 성분으로 계산하면 $\operatorname{curl} F = 2a$로 일정합니다. (2)를 $\beta = 0$으로 쓸 수 있어서, 어느 점을 중심으로 하고 어느 방향을 향한 어떤 크기의 원에서도
$$
\frac{1}{\pi r^2}\int_{\zeta_r} F = 2\langle a, u \times w \rangle
$$
입니다. $a \ne 0$이면 이 값은 $u \times w$가 $a$와 같은 방향일 때 가장 크고, $a$에 수직이면 $0$입니다.
:::

:::example[곧게 흐르는데도 컬이 0 이 아닌 벡터장]
$F(x) = (x_2, 0, 0)$은 모든 점에서 $e_1$ 방향으로만 흐릅니다. 그런데 $\operatorname{curl} F = (0, 0, -1)$입니다. 원점을 중심으로 하고 $u = e_1$, $w = e_2$인 원에서
$$
\begin{aligned}
\int_{\zeta_r} F &= \int_0^{2\pi} r\sin t \cdot (-r\sin t)\,dt \\
&= -\pi r^2
\end{aligned}
$$
이므로 넓이로 나눈 값은 $-1$입니다. 고리의 위쪽은 오른쪽으로, 아래쪽은 왼쪽으로 밀려서 고리가 시계 방향으로 돕니다. 컬은 흐르는 길이 휘었는지가 아니라 이웃한 자리의 속도가 어떻게 다른지를 잽니다.
:::

:::counterexample[둥글게 흐르는데도 컬이 0 인 벡터장]
$x_3$축을 뺀 집합에서 $F(x) = (x_1^2 + x_2^2)^{-1}(-x_2, x_1, 0)$은 축을 둘러싼 원을 따라 흐르지만 $\operatorname{curl} F = 0$입니다. 이 집합의 점 $p$를 중심으로 하는 충분히 작은 원에서는 선적분이 모두 $0$입니다. 축 위의 점을 중심으로 축에 수직인 평면에서 도는 원에서는 $u = e_1$, $w = e_2$일 때 선적분이 $2\pi$입니다. 이 원의 중심은 $F$가 정의되지 않은 점이므로 (3)이 말하는 원이 아닙니다.
:::

## 확인 질문

:::check[(3)에서 넓이로 나누지 않으면 무엇을 알게 되는가?]
$\int_{\zeta_r} F$가 $0$에 가까워진다는 것만 알게 됩니다. $C(p, \delta)$에서 $|\langle \operatorname{curl} F(x), \nu \rangle| \le M$이면 (1)에 의해 $|\int_{\zeta_r} F| \le M\pi r^2$이기 때문입니다. 이것은 모든 $F$에서 참이라 컬에 대한 정보가 없습니다.
:::

:::check[(4)에서 세 열 대신 (e₁, e₂) 하나만 쓰면 결론이 어떻게 약해지는가?]
$G$와 $\operatorname{curl} F$의 셋째 성분이 같다는 것만 나옵니다. $e_1 \times e_2 = e_3$이라 이 고리들은 컬의 $e_3$ 성분만 봅니다. 이를테면 $F = 0$이고 $G(x) = e_1$이면 이 조건은 만족하지만 $G \ne \operatorname{curl} F$입니다.
:::
