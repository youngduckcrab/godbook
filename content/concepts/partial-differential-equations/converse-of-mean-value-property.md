---
title: 평균값 성질의 역
title_en: Converse of the Mean Value Property
aliases: [평균값 성질로 보는 조화함수, 조화함수의 반사 원리, converse of the mean value property, inverse mean value property, reflection principle for harmonic functions]
kind: theorem
field: partial-differential-equations
msc: ["31A05", "35J05", "35B50"]
level: undergrad
summary: "연속함수가 점마다 얼마든지 작은 반지름의 원에서 평균값 성질을 가지면 그 함수는 조화함수이다. 닫힌 원판에서 연속인 함수에 대한 최대 원리를 평균값 성질만으로 증명하고, 원판의 디리클레 문제의 해와 견주어 결론을 얻는다. 닫힌 원판까지 연속이면 점마다 반지름 하나로 충분하다. 직선 위에서 0 인 조화함수를 반대쪽으로 넓히는 반사도 이 판정으로 얻는다."
requires: [real-function-space, real-number-arithmetic, order-properties-of-reals, absolute-value, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-ball-is-open, open-set-in-metric-space, connected-space, continuous-map, continuity-in-metric-spaces, continuity-criteria, continuity-of-maps-into-rn, continuity-of-sum-and-product, compact-space, closed-subset-of-compact, compact-metric-closed-and-bounded, heine-borel-in-rn, cosine-and-sine, circle-curve, periodic-function, riemann-integral, linearity-of-the-integral, integral-of-periodic-function, intermediate-value-theorem, natural-logarithm, laws-of-logarithm, zero-derivative-on-connected-open-set, mean-value-property-of-harmonic-functions, maximum-principle-for-harmonic-functions, maximum-principle-on-a-compact-set, dirichlet-problem-on-a-disc]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.2.2소절 Mean-value property, Theorem 7.2.5 (p.177), Exercise 7.2.12 (p.178), Exercise 7.2.17, Exercise 7.2.18 (p.179); 7.3.2소절 Schwarz reflection principle, Theorem 7.3.3 (p.186)"
    checked: original
    note: "Theorem 7.2.5 는 점마다 R_p 가 있어 R_p 보다 작은 모든 반지름에서 평균값 성질이 성립한다는 것과 조화가 같은 말이라는 정리이다. 이 항목의 (2)의 (다)는 얼마든지 작은 반지름이 있다는 것만 가정한다. 증명은 출처와 같은 길이다. 디리클레 문제의 해와의 차를 잡고, 최댓값을 가지는 점 가운데 원에 가장 가까운 것에서 모순을 얻는다. 출처는 이 논법을 정리의 증명 안에서 하고, 이 항목은 (1)로 떼어 놓았다. Exercise 7.2.12 는 평균값 성질에서 최대 원리를 바로 얻게 하고, Exercise 7.2.17 은 원 대신 원판 위의 평균을 쓴 판정이다. Exercise 7.2.18 은 열린 단위 원판에서 연속인 함수에 대해 점마다 반지름 하나만 가정한다. 이 항목의 (3)은 반지름을 하나만 가정하는 대신 닫힌 원판에서 연속이라고 가정한다. Theorem 7.3.3 은 실수축에 대칭인 연결 열린집합에서의 반사 원리이고, 실수축 위의 점에서 평균이 0 임을 바로 셈하고 Theorem 7.2.5 를 쓰는 증명이 (5)와 같다."
  - ref: dionne-partial-differential-equations
    loc: "Harmonic Functions 절, laplace.tex:121–135 (정의), laplace.tex:181–307 (평균값 정리의 역); Reflection Principle 절, laplace.tex:3580–3674"
    checked: original
    note: "출처는 ℝⁿ 에서 다루고, 연속이고 평균값 성질을 가진 함수를 조화함수라고 정의한다. 그래서 이 항목의 (2)에 해당하는 정리는 그런 함수가 무한 번 미분가능하고 라플라시안이 0 이라는 꼴로 적혀 있다. 증명은 매끄러운 핵과의 합성곱으로 매끄러움을 먼저 얻는 다른 길이다. 반사 원리는 ℝⁿ 의 초평면에 대한 것이고 n = 2 이면 이 항목의 (5)이다. 출처는 공의 디리클레 문제의 해가 홀함수임을 푸아송 적분으로 셈하고, 이 항목은 직선 위의 점에서 평균값 성질을 바로 확인한다."
  - ref: arcozzi-functional-analysis
    loc: "1.4절 Basic theory of harmonic functions, (v) (p.18), (x) (pp.22–23), (xi) (p.23)"
    checked: original
    note: "(v)는 연결 열린집합에서 연속이고 평균값 성질을 가지며 최댓값을 갖는 함수가 상수라는 것으로 (4)에 해당한다. (x)는 평균값 성질의 역이고, 디리클레 문제의 해와의 차에 (v)를 쓴다. (xi)는 반사 원리이며, 직선 위의 점에서 대칭으로 평균값 성질을 확인하는 것이 (5)의 증명과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
조화함수와 원 위의 평균 $m_{u,p}$는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 것이다. $\mathbb{R}^2$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|유클리드 거리]]를 주고, $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]이다. 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이다.

**평균의 기호.** $A \subseteq \mathbb{R}^2$이고 $w : A \to \mathbb{R}$가 연속이며, $a = (a_1, a_2) \in \mathbb{R}^2$이고 $r$가 양수이며 원 $\{y : \lVert y - a \rVert = r\}$가 $A$에 포함된다고 하자. 이 항목에서는
$$
\begin{aligned}
m(w; a, r) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} w(a_1 + r\cos t, \\
&\qquad\qquad a_2 + r\sin t)\,dt
\end{aligned}
$$
로 쓴다. $A$가 열린집합이고 $C(a, r) \subseteq A$이면 이 수는 $m_{w,a}(r)$이다.

다음이 성립한다.

1. (평균값 성질만으로 하는 최대 원리) $p \in \mathbb{R}^2$이고 $R$는 양수이며 $w : C(p, R) \to \mathbb{R}$는 연속이라 하자. $B(p, R)$의 점 $a$마다 $0 < r < R - \lVert a - p \rVert$이고 $w(a) = m(w; a, r)$인 실수 $r$가 적어도 하나 있다고 하자. 그러면 $\lVert b - p \rVert = \lVert b' - p \rVert = R$인 점 $b$, $b'$이 있어 $C(p, R)$의 모든 점 $x$에서 $w(b') \le w(x) \le w(b)$이다.
2. (평균값 성질의 역) $G$가 $\mathbb{R}^2$의 열린집합이고 $u : G \to \mathbb{R}$가 연속이면 다음 셋은 서로 같은 말이다. $G$는 연결이 아니어도 된다.
   - (가) $u$는 $G$ 위의 조화함수이다.
   - (나) $a \in G$이고 $C(a, r) \subseteq G$인 모든 점 $a$와 모든 양수 $r$에서 $u(a) = m(u; a, r)$이다.
   - (다) $G$의 모든 점 $a$와 모든 양수 $\varepsilon$에 대하여, $0 < r < \varepsilon$이고 $C(a, r) \subseteq G$이며 $u(a) = m(u; a, r)$인 실수 $r$가 적어도 하나 있다.
3. (닫힌 원판까지 연속이면 반지름 하나로 충분하다) (1)의 가정을 만족하는 $w$는 $B(p, R)$에서 조화이다.
4. (연결 열린집합에서) $G$가 연결 열린집합이고 연속함수 $u : G \to \mathbb{R}$가 (2)의 (다)를 만족한다고 하자. $q \in G$가 있어 $G$의 모든 점 $x$에서 $u(x) \le u(q)$이거나, $G$의 모든 점 $x$에서 $u(q) \le u(x)$이면, $u$는 상수함수이다.
5. (반사) $x = (x_1, x_2)$에 대하여 $x^* = (x_1, -x_2)$로 쓰자. $G$가 $\mathbb{R}^2$의 열린집합이고 $G$의 모든 점 $x$에서 $x^* \in G$라 하자. $G_0 = \{x \in G : x_2 \ge 0\}$이고 $u : G_0 \to \mathbb{R}$가 연속이며, $\{x \in G : x_2 > 0\}$에서 조화이고 $x_2 = 0$인 $G$의 모든 점 $x$에서 $u(x) = 0$이라 하자. $x \in G_0$이면 $\tilde{u}(x) = u(x)$, $x \in G - G_0$이면 $\tilde{u}(x) = -u(x^*)$로 정한 함수 $\tilde{u} : G \to \mathbb{R}$는 $G$ 위의 조화함수이다.
:::

:::english
For $A \subseteq \mathbb{R}^2$, a continuous $w : A \to \mathbb{R}$, a point $a$ and $r > 0$ such that the circle $\{y : \lVert y - a \rVert = r\}$ lies in $A$, write
$$
\begin{aligned}
m(w; a, r) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} w(a_1 + r\cos t, \\
&\qquad\qquad a_2 + r\sin t)\,dt.
\end{aligned}
$$
If $A$ is open and $C(a, r) \subseteq A$, this is the circular mean $m_{w,a}(r)$.

1. (Maximum principle from the mean value property alone) Let $w : C(p, R) \to \mathbb{R}$ be continuous, $R > 0$. Suppose that for each $a \in B(p, R)$ there is at least one $r$ with $0 < r < R - \lVert a - p \rVert$ and $w(a) = m(w; a, r)$. Then there are points $b$, $b'$ with $\lVert b - p \rVert = \lVert b' - p \rVert = R$ and $w(b') \le w \le w(b)$ on $C(p, R)$.
2. (Converse of the mean value property) Let $G \subseteq \mathbb{R}^2$ be open, not necessarily connected, and let $u : G \to \mathbb{R}$ be continuous. The following are equivalent.
   - (a) $u$ is harmonic on $G$.
   - (b) $u(a) = m(u; a, r)$ for all $a \in G$ and all $r > 0$ with $C(a, r) \subseteq G$.
   - (c) For every $a \in G$ and every $\varepsilon > 0$ there is at least one $r$ with $0 < r < \varepsilon$, $C(a, r) \subseteq G$ and $u(a) = m(u; a, r)$.
3. (One radius suffices up to the closed disc) A function $w$ as in (1) is harmonic in $B(p, R)$.
4. (On a connected open set) Let $G$ be open and connected and let the continuous $u : G \to \mathbb{R}$ satisfy (c) of (2). If there is $q \in G$ with $u(x) \le u(q)$ for all $x \in G$, or with $u(q) \le u(x)$ for all $x \in G$, then $u$ is constant.
5. (Reflection) Write $x^* = (x_1, -x_2)$. Let $G \subseteq \mathbb{R}^2$ be open with $x^* \in G$ for all $x \in G$, and let $G_0 = \{x \in G : x_2 \ge 0\}$. Let $u : G_0 \to \mathbb{R}$ be continuous, harmonic on $\{x \in G : x_2 > 0\}$, and zero at the points of $G$ with $x_2 = 0$. Then the function $\tilde{u} : G \to \mathbb{R}$ with $\tilde{u}(x) = u(x)$ on $G_0$ and $\tilde{u}(x) = -u(x^*)$ on $G - G_0$ is harmonic on $G$.
:::

## 직관

조화함수의 정의에는 편도함수가 들어 있습니다. 그런데 이 정리에 따르면 미분을 전혀 말하지 않고도 조화함수를 알아볼 수 있습니다. 연속이고, 점마다 그 점의 값이 작은 원 위의 값의 평균과 같으면 됩니다. 편도함수가 있다는 것은 가정이 아니라 결론입니다.

증명은 비교입니다. 원판 하나를 잡고, 그 원 위에서 $u$와 값이 같은 조화함수 $h$를 푸아송 적분으로 만듭니다. $u$와 $h$는 둘 다 평균값 성질을 가지므로 차 $u - h$도 그렇고, 원 위에서는 $0$입니다. 그러면 (1)에 의해 안에서도 $0$이어서 $u$는 $h$와 같습니다. $h$는 조화함수이므로 $u$도 그렇습니다.

(1)이 왜 성립하는지는 가장 큰 값을 가지는 점들을 보면 알 수 있습니다. 그런 점이 모두 원의 안쪽에 있다고 하고, 그 가운데 중심에서 가장 먼 점 $a$를 잡습니다. $a$ 둘레의 작은 원에는 $a$보다 중심에서 더 먼 점이 있고, 그곳의 값은 가장 큰 값보다 작습니다. 그러면 원 위의 평균도 가장 큰 값보다 작아서 평균값 성질과 어긋납니다. 이 논법은 점 $a$ 하나에서 반지름 하나만 씁니다.

연결은 (4)에서만 쓰입니다. (1)–(3)과 (5)는 원판이나 아무 열린집합에서 성립하고, 최댓값을 안에서 가지면 상수라는 (4)는 떨어진 조각이 있으면 거짓이 됩니다.

## 증명

:::idea
(1)은 최댓값을 가지는 점 가운데 중심에서 가장 먼 점에서 모순을 얻습니다. (2)는 디리클레 문제의 해와의 차에 (1)을 씁니다. (5)는 (2)의 (다)를 점의 자리에 따라 확인합니다.
:::

:::hint
$w$가 최댓값을 가지는 점 전체의 집합은 콤팩트 집합입니다. 그 위에서 $\lVert x - p \rVert$가 가장 큰 점을 잡아 보세요.
:::

:::hint
(5)에서 $x_2 = 0$인 점을 중심으로 하는 원에서는 $\tilde{u}$의 값이 위쪽 반원과 아래쪽 반원에서 서로 부호만 다릅니다.
:::

:::proof
**평균의 기호.** $w$와 원 곡선의 연장의 합성은 [[circle-curve|원 곡선]]의 (1)의 (i)과 (2)의 (ii)에 의해 연속이고 $2\pi$-주기이므로 적분이 정해진다. $A$가 열린집합이고 $C(a, r) \subseteq A$이면 $m_{w,a}(r)$는 같은 함수를 $[0, 2\pi]$에서 적분한 것이고, [[integral-of-periodic-function|주기함수의 적분]]의 (1)과 (5)에 의해 두 수는 같다. 적분의 선형성에 의해 $m(w - h; a, r) = m(w; a, r) - m(h; a, r)$이다([[linearity-of-the-integral|적분의 선형성]]).

**1의 증명.** $C(p, R)$는 콤팩트이고 $w$는 연속이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)과 (4)에 의해 $w$는 $C(p, R)$에서 최댓값 $M$을 갖는다. 집합
$$
T = \{x \in C(p, R) : w(x) = M\}
$$
은 공집합이 아니고 $C(p, R)$의 닫힌 부분집합이므로 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)). $x$에서의 값이 $\lVert x - p \rVert$인 함수는 연속이므로([[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (3)) $T$에서 최댓값을 갖는다. 그것을 갖는 점을 $a$라 하자. $\lVert a - p \rVert = R$임을 보이면 $b = a$로 충분하다.

$\lVert a - p \rVert < R$라고 가정하자. 가정에 의해 $0 < r < R - \lVert a - p \rVert$이고 $w(a) = m(w; a, r)$인 $r$가 있다. $a \ne p$이면
$$
z = a + \frac{r}{\lVert a - p \rVert}(a - p)
$$
로, $a = p$이면 $z = (p_1 + r, p_2)$로 둔다. 두 경우 모두 $\lVert z - a \rVert = r$이고 $\lVert z - p \rVert = \lVert a - p \rVert + r$이다. 따라서 $\lVert a - p \rVert < \lVert z - p \rVert < R$이고, $a$를 잡은 방법에 의해 $z \notin T$, 곧 $w(z) < M$이다. $z = (a_1 + r\cos t_0, a_2 + r\sin t_0)$인 $t_0 \in [-\pi, \pi]$가 있다(원 곡선의 (1)의 (iii)에 의해 그런 $t_0$이 $[0, 2\pi]$에 있고, $t_0 > \pi$이면 $2\pi$를 뺀다).

$t$에서의 값이 $M - w(a_1 + r\cos t, a_2 + r\sin t)$인 함수는 $[-\pi, \pi]$에서 연속이고 $0$ 이상이며 $t_0$에서 양수이다. [[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]의 (1)의 (i)에 의해 그 적분은 양수이고, 따라서 $M - m(w; a, r) > 0$이다. 이것은 $m(w; a, r) = w(a) = M$과 모순이다.

그러므로 $\lVert a - p \rVert = R$이다. $-w$도 (1)의 가정을 만족하므로, $-w$에 같은 것을 쓰면 $b'$을 얻는다.

**2의 증명.** (가)이면 (나)라는 것은 조화함수의 평균값 성질의 (3)이다. (나)라 하자. $a \in G$이고 $\varepsilon > 0$이면 $G$가 열린집합이므로 $B(a, s) \subseteq G$인 양수 $s$가 있고, $r = \min(s, \varepsilon)/2$로 두면 $0 < r < \varepsilon$이고 $C(a, r) \subseteq G$이다. (나)에 의해 이 $r$에서 등식이 성립하므로 (다)이다.

(다)라 하고 (가)를 보이자. $q \in G$라 하고 $C(q, R) \subseteq G$인 양수 $R$를 잡는다. [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (2)에 의해, $C(q, R)$에서 연속이고 $B(q, R)$에서 조화이며 $\lVert y - q \rVert = R$인 점 $y$에서 $h(y) = u(y)$인 함수 $h$가 있다. $C(q, R)$에서 $w = u - h$라 하자. $w$는 연속이다.

$a \in B(q, R)$라 하자. $\varepsilon = R - \lVert a - q \rVert$에 (다)를 쓰면 $0 < r < R - \lVert a - q \rVert$이고 $u(a) = m(u; a, r)$인 $r$가 있다. 이때 $C(a, r) \subseteq B(q, R)$이고 $h$는 $B(q, R)$에서 조화이므로, 조화함수의 평균값 성질의 (3)에 의해 $h(a) = m(h; a, r)$이다. 빼면 $w(a) = m(w; a, r)$이다. 그러므로 $w$는 $C(q, R)$에서 (1)의 가정을 만족하고, $\lVert y - q \rVert = R$인 모든 점 $y$에서 $w(y) = 0$이다. (1)에 의해 $C(q, R)$에서 $w = 0$이고, $u$는 $B(q, R)$에서 $h$와 같다.

따라서 $u$는 $B(q, R)$에서 두 번 연속미분가능하고 라플라스 방정식을 만족한다. $q$는 $G$의 아무 점이고, 편도함수의 존재와 연속은 점의 둘레에서 정해지므로 $u$는 $G$ 위의 조화함수이다.

**3의 증명.** 원판의 디리클레 문제의 (2)에 의해 $C(p, R)$에서 연속이고 $B(p, R)$에서 조화이며 $\lVert y - p \rVert = R$인 점에서 $w$와 같은 함수 $h$가 있다. $a \in B(p, R)$이고 $r$가 (1)의 가정의 것이면 $C(a, r) \subseteq B(p, R)$이므로 $h(a) = m(h; a, r)$이고, $w - h$도 (1)의 가정을 만족한다. $w - h$는 원 위에서 $0$이므로 (1)에 의해 $C(p, R)$에서 $w = h$이다.

**4의 증명.** (2)에 의해 $u$는 $G$ 위의 조화함수이다. 조화함수의 최대 원리의 (3)과 (4)가 결론이다.

**5의 증명.** 먼저 $\tilde{u}$가 연속임을 보이자. $a \in G$라 하자. $a_2 > 0$이면 $a$의 둘레에서 $\tilde{u} = u$이고, $a_2 < 0$이면 $a$의 둘레에서 $\tilde{u}(x) = -u(x^*)$이고 $x$에서의 값이 $x^*$인 사상은 연속이므로, 두 경우 $\tilde{u}$는 $a$에서 연속이다. $a_2 = 0$이라 하고 $\varepsilon > 0$이라 하자. $u$는 $a$에서 연속이고 $u(a) = 0$이므로 양수 $\delta$가 있어, $\lVert x - a \rVert < \delta$인 $G_0$의 점 $x$에서 $|u(x)| < \varepsilon$이다. $\lVert x^* - a \rVert = \lVert x - a \rVert$이므로 $\lVert x - a \rVert < \delta$인 $G$의 모든 점 $x$에서 $|\tilde{u}(x)| < \varepsilon$이고, $\tilde{u}$는 $a$에서 연속이다.

(2)의 (다)를 확인하자. $a \in G$라 하자.

- $a_2 > 0$이면 $r$가 충분히 작은 모든 양수일 때 $C(a, r)$는 열린집합 $G_+ = \{x \in G : x_2 > 0\}$에 포함된다. $u$는 $G_+$에서 조화이므로 $\tilde{u}(a) = u(a) = m(u; a, r) = m(\tilde{u}; a, r)$이다.
- $a_2 < 0$이면 $a^* \in G_+$이다. $r$가 충분히 작은 모든 양수일 때 $C(a^*, r) \subseteq G_+$이고
  $$
  \begin{aligned}
  &m(\tilde{u}; a, r) \\
  &= -\frac{1}{2\pi}\int_{-\pi}^{\pi} u(a_1 + r\cos t, \\
  &\qquad\qquad -a_2 - r\sin t)\,dt
  \end{aligned}
  $$
  이다. 피적분함수는 $t$ 대신 $-t$를 넣으면 $u(a_1 + r\cos t, -a_2 + r\sin t)$가 되므로, 주기함수의 적분의 (3)과 (5)에 의해 오른쪽은 $-m(u; a^*, r) = -u(a^*) = \tilde{u}(a)$이다.
- $a_2 = 0$이면 $C(a, r) \subseteq G$인 모든 양수 $r$에서 $g(t) = \tilde{u}(a_1 + r\cos t, r\sin t)$로 둔다. $\sin t \ne 0$이면 $\tilde{u}$의 정의에 의해 $g(-t) = -g(t)$이고, $\sin t = 0$이면 $g(t) = g(-t) = 0$이다. 주기함수의 적분의 (3)과 (5)에 의해 $\int_{-\pi}^{\pi}g(t)\,dt = \int_{-\pi}^{\pi}g(-t)\,dt = -\int_{-\pi}^{\pi}g(t)\,dt$이므로 적분은 $0$이고, $m(\tilde{u}; a, r) = 0 = \tilde{u}(a)$이다.

세 경우 모두 충분히 작은 모든 양수 $r$에서 등식이 성립한다. (2)에 의해 $\tilde{u}$는 $G$ 위의 조화함수이다.
:::

## 예시와 반례

:::example[반사로 넓힌 조화함수]
$G = \mathbb{R}^2$이고 $x_2 \ge 0$에서 $u(x) = x_1x_2$라 합니다. $u$는 연속이고 $x_2 > 0$에서 조화이며 $x_2 = 0$에서 $0$입니다. $x_2 < 0$이면 $\tilde{u}(x) = -u(x_1, -x_2) = -x_1 \cdot (-x_2) = x_1x_2$이므로 반사한 함수는 $\mathbb{R}^2$ 전체에서 $x_1x_2$입니다. 부호를 바꾸지 않고 $u(x^*)$로 넓히면 $x_1|x_2|$가 되고, 이것은 $x_1 \ne 0$인 점 $(x_1, 0)$에서 $x_2$에 대해 편미분할 수 없습니다.
:::

:::counterexample[한 직선 위의 점에서만 평균값 성질이 깨지는 함수]
$u(x) = |x_1|$은 $\mathbb{R}^2$에서 연속입니다. $a_1 \ne 0$이면 $0 < r < |a_1|$인 모든 $r$에서 원 위의 $u$는 $x_1$이거나 $-x_1$이므로 $u(a) = m(u; a, r)$입니다. $a_1 = 0$이면 $u(a) = 0$인데 $m(u; a, r) = \frac{r}{2\pi}\int_{-\pi}^{\pi}|\cos t|\,dt = 2r/\pi > 0$입니다. $u$는 조화함수가 아닙니다. (2)의 (다)는 모든 점에서 성립해야 합니다.
:::

:::counterexample[점마다 큰 반지름에서만 평균과 같은 함수]
$q = \lVert x \rVert^2$이라 하고 $\mathbb{R}^2$에서 $u(x) = q\sin(\ln(1 + q))$라 합니다. $u$는 두 번 연속미분가능하고 조화함수가 아닙니다. $u(0, 0) = 0$인데 $0 < \lVert x \rVert \le 1$이면 $u(x) > 0$이어서 $0 < r \le 1$인 반지름의 평균이 $u(0, 0)$보다 크기 때문입니다. 그래도 점 $a$와 수 $N$마다 $r > N$이고 $u(a) = m(u; a, r)$인 $r$가 있습니다. 까닭은 다음과 같습니다.

$r \ge 8\lVert a \rVert$이고 $r > 0$이라 합니다. $\lVert x - a \rVert = r$이면 $\frac{7}{8}r \le \lVert x \rVert \le \frac{9}{8}r$이므로 $\frac{1 + q}{1 + r^2}$는 $(\frac{7}{8})^2$과 $(\frac{9}{8})^2$ 사이에 있고, $\ln(1 + q)$와 $\ln(1 + r^2)$의 차는 $2\ln\frac{8}{7} < \frac{2}{7}$보다 크지 않습니다. $k$가 자연수일 때 $\ln(1 + r^2) = \frac{\pi}{2} + 2\pi k$인 $r$를 잡으면 원 위에서 $\sin(\ln(1 + q)) \ge \cos\frac{2}{7} > \frac{1}{2}$이어서 평균은 $\frac{1}{2}(\frac{7}{8}r)^2$보다 큽니다. $\ln(1 + r^2) = \frac{3\pi}{2} + 2\pi k$인 $r$에서는 평균이 $-\frac{1}{2}(\frac{7}{8}r)^2$보다 작습니다. $k$가 크면 두 수 사이에 $u(a)$가 있고, $r$에 대한 평균은 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 그 사이의 어떤 $r$에서 평균이 $u(a)$와 같습니다. 그래서 (2)의 (다)에서 "얼마든지 작은 $r$"를 "어떤 $r$"로 바꿀 수 없습니다.
:::

:::counterexample[떨어진 두 원판 위의 함수]
$G = B((0, 0), 1) \cup B((3, 0), 1)$이고 $u$가 첫 원판에서 $0$, 둘째 원판에서 $1$이라 합니다. $u$는 연속이고 (2)의 (다)를 만족하며 $(3, 0)$에서 최댓값을 갖지만 $G$에서 상수가 아닙니다. (4)에는 $G$가 연결이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[(1)의 증명에서 a = p 인 경우는 어떻게 다루는가?]
$a = p$이면 $a - p$의 방향이 없으므로 $z$를 $p$에서 거리가 $r$인 아무 점, 예컨대 $(p_1 + r, p_2)$로 잡습니다. $T$의 점 가운데 $p$에서 가장 먼 점이 $p$ 자신이므로 $T = \{p\}$이고, 원 위의 모든 점에서 $w < M$입니다. 평균은 $M$보다 작아서 $w(p) = M$과 어긋납니다.
:::

:::check[점마다 반지름 1/2, 1/4, 1/8, … 가운데 충분히 작은 것에서만 평균값 성질을 확인했다면 연속함수 u 는 조화인가?]
그렇습니다. $\varepsilon > 0$이 주어지면 $2^{-k} < \varepsilon$이고 확인한 범위에 드는 $k$가 있으므로 (2)의 (다)가 성립합니다. 모든 작은 반지름을 확인하지 않아도 됩니다.
:::
