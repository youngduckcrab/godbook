---
title: 단위 공의 극점
title_en: Extreme Points of Unit Balls
aliases: [수열공간의 단위 공의 극점, 연속함수 공간의 단위 공의 극점, 쌍대공간이 아닌 공간, c₀ 는 쌍대공간이 아니다, extreme points of the unit ball, spaces that are not duals, c0 is not a dual space]
kind: proposition
field: functional-analysis
msc: ["46B20", "46B25", "46B04"]
level: grad
summary: 수열공간과 닫힌구간 위의 연속함수의 공간에서 닫힌 단위 공의 극점을 모두 구한다. 0으로 가는 함수의 공간의 단위 공에는 극점이 없고, 실수값 연속함수의 공간에는 두 개뿐이다. 그래서 두 공간은 정렬 가분 노름공간의 쌍대공간과 노름을 지키며 같아질 수 없다.
requires: [krein-milman-theorem, banach-alaoglu-theorem, extreme-point, convex-hull-of-a-set, normed-space, inner-product-space, lp-space-on-a-set, finitely-supported-and-null-functions, space-of-bounded-functions-is-banach, norm-preserving-extension-theorem, well-orderably-separable-space, weak-and-weak-star-topology, intermediate-value-theorem, convexity-by-derivatives, convex-function, real-power, convex-set, compact-subset-of-hausdorff-is-closed, continuous-image-of-compact, linear-maps-over-a-field, duals-of-lp-spaces]
proof: full
sources:
  - ref: karagila-zornian-functional-analysis
    loc: "4.2절 Theorem 58 과 증명 (pp.26–27)"
    checked: original
    note: "출처는 여러 집합에 걸친 절댓값의 합의 상한을 노름으로 하는 쌍대공간에서 단위 공의 극점이 묶음마다 꼭 한 좌표에서만 0 이 아니라는 것을 보인다. 묶음이 하나이면 (3)의 공간이고, 0 이 아닌 좌표가 둘이면 극점이 아니라는 계산이 (3)의 증명과 같은 생각이다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Analysis/Convex/KreinMilman.lean:95 (closure_convexHull_extremePoints)"
    checked: original
    note: "(6)에서 쓰는 크레인–밀만 정리의 형식 증명이다."
  - ref: acosta-babb-exploring-convexity
    loc: "Definition 2 (p.2), Proposition 6 (p.3), p.3 의 평면의 예, Theorem 8, Example 9 (p.4)"
    checked: original
    note: "단위 구면에 선분이 없는 노름공간을 엄격 볼록이라 부른다. 내적공간과 1 < p < ∞ 인 Lᵖ 공간이 고르게 볼록하다는 진술이 (5)의 배경이고, Lᵖ 의 경우의 증명은 다른 책을 가리킨다. ℓ^∞ 가 엄격 볼록이 아니라는 Example 9 와, 평면에서 노름을 바꾸면 단위 공이 정사각형이 된다는 p.3 의 설명은 '평면에서 보는 세 공'과 같은 대상을 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], $\ell^p(I)$와 한 점의 함수 $e_s$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], $\mathrm{c}_0(I)$는 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]], 고른 노름을 준 $C([0, 1], \mathbb{R})$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]], 쌍대공간은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. 노름공간 $Y$의 닫힌 단위 공을 $B_Y = \{y \in Y : \lVert y \rVert_Y \le 1\}$로 쓴다. [[extreme-point|극점]]은 스칼라를 실수로 보아 말한다. $I$는 공집합이 아닌 집합이다. 다음이 성립한다.

1. ($0$으로 가는 함수) $I$가 무한집합이면 $\operatorname{ext} B_{\mathrm{c}_0(I)} = \emptyset$이다.
2. (연속함수) $\operatorname{ext} B_{C([0, 1], \mathbb{R})}$의 원소는 값이 $1$인 상수함수와 값이 $-1$인 상수함수 둘뿐이다.
3. ($p = 1$) $\operatorname{ext} B_{\ell^1(I)} = \{\lambda e_s : s \in I,\ \lambda \in \mathbb{K},\ |\lambda| = 1\}$이다.
4. ($p = \infty$) $\operatorname{ext} B_{\ell^\infty(I)}$는 모든 $s \in I$에서 $|x(s)| = 1$인 $x$ 전체의 집합이다.
5. (단위 구면 전체) $Y$가 영공간이 아닌 [[inner-product-space|내적공간]]이거나 $1 < p < \infty$이고 $Y = \ell^p(I)$이면 $\operatorname{ext} B_Y = \{y \in Y : \lVert y \rVert_Y = 1\}$이다.
6. (쌍대공간이 아닌 공간) $X$가 정렬 가분 노름공간이면, $X'$에서 $I$가 무한집합인 $\mathrm{c}_0(I)$로 가는 노름을 보존하는 전단사 선형사상은 없다. $X$가 $\mathbb{R}$ 위의 정렬 가분 노름공간이면 $X'$에서 $C([0, 1], \mathbb{R})$로 가는 그런 사상도 없다. $X$가 가분이면 정렬 가분이므로 두 결론이 그대로 성립한다.
:::

:::english
$\mathbb{K}$, normed spaces, $\ell^p(I)$ with the functions $e_s$, $\mathrm{c}_0(I)$, $C([0, 1], \mathbb{R})$ with the uniform norm, duals and well-orderable separability are as in their entries. Write $B_Y = \{y \in Y : \lVert y \rVert_Y \le 1\}$ for the closed unit ball of a normed space $Y$. Extreme points refer to real scalars. $I$ is a nonempty set. The following hold.

1. (Null functions) If $I$ is infinite, $\operatorname{ext} B_{\mathrm{c}_0(I)} = \emptyset$.
2. (Continuous functions) The only elements of $\operatorname{ext} B_{C([0, 1], \mathbb{R})}$ are the constant functions $1$ and $-1$.
3. ($p = 1$) $\operatorname{ext} B_{\ell^1(I)} = \{\lambda e_s : s \in I,\ \lambda \in \mathbb{K},\ |\lambda| = 1\}$.
4. ($p = \infty$) $\operatorname{ext} B_{\ell^\infty(I)}$ is the set of all $x$ with $|x(s)| = 1$ for every $s \in I$.
5. (The whole unit sphere) If $Y$ is a nonzero inner product space, or $1 < p < \infty$ and $Y = \ell^p(I)$, then $\operatorname{ext} B_Y = \{y \in Y : \lVert y \rVert_Y = 1\}$.
6. (Spaces that are not duals) If $X$ is a well-orderably separable normed space, there is no norm-preserving linear bijection from $X'$ onto $\mathrm{c}_0(I)$ with $I$ infinite. If $X$ is a well-orderably separable normed space over $\mathbb{R}$, there is none onto $C([0, 1], \mathbb{R})$ either. A separable $X$ is well-orderably separable, so both conclusions apply to it as they stand.
:::

## 직관

단위 공의 점이 극점인지 알려면 그 점을 살짝 흔들어 봅니다. 어떤 방향으로 앞뒤로 똑같이 흔들어도 공 밖으로 나가지 않는 방향이 있으면 극점이 아닙니다. 그런 여유가 있는지는 노름을 재는 방식에 달려 있습니다.

상한으로 재는 노름에서는 값이 $1$보다 작은 자리가 여유입니다. $0$으로 가는 함수에는 그런 자리가 늘 있으므로 극점이 하나도 없습니다. 연속함수에서는 모든 자리에서 값의 크기가 $1$이어야 하는데, 이어져 있는 함수는 $1$에서 $-1$로 뛰지 못합니다. 그래서 상수 둘만 남습니다.

합으로 재는 노름에서는 한 자리의 무게를 덜어 다른 자리로 옮기는 것이 여유입니다. 무게가 한 자리에 모두 몰려 있을 때만 옮길 수 없습니다. 지수가 $1$과 $\infty$ 사이이면 공이 둥글어서 표면의 점마다 여유가 없습니다.

(6)은 이 계산을 공간을 구별하는 데 씁니다. 쌍대공간의 단위 공은 극점들로 되살아나야 하는데, 극점이 너무 적은 공은 그럴 수 없습니다.

## 증명

:::idea
극점의 판정 "$x + v$와 $x - v$가 공에 들면 $v = 0$"을 노름마다 쓴다. (6)은 바나흐–알라오글루 정리와 크레인–밀만 정리에서 나온다.
:::

:::hint
(3)에서 $x(s)$와 $x(t)$가 둘 다 $0$이 아니면 $s$의 무게를 조금 늘리고 $t$의 무게를 그만큼 줄여 본다.
:::

:::proof
볼록집합의 극점의 (1)에 의해, $x \in B_Y$가 극점인 것은 정확히 $x + v, x - v \in B_Y$인 $v$가 $0_Y$뿐일 때이다. $Y \ne \{0_Y\}$이고 $\lVert x \rVert_Y < 1$이면 노름이 $1 - \lVert x \rVert_Y$인 $v$가 있으므로 $x$는 극점이 아니다. 또 $|\lambda| = 1$인 $\lambda \in \mathbb{K}$와 $w \in \mathbb{K}$에서
$$
\begin{aligned}
&|\lambda + w|^2 + |\lambda - w|^2 \\
&\quad = 2 + 2|w|^2
\end{aligned}
$$
이므로, $|\lambda + w| \le 1$이고 $|\lambda - w| \le 1$이면 $w = 0$이다. 이것을 (가)라 하자.

**(1).** $x \in B_{\mathrm{c}_0(I)}$이면 $|x(s)| \le \frac{1}{2}$인 $s \in I$가 있다. 그렇지 않으면 $|x(s)| > \frac{1}{2}$인 $s$가 무한히 많기 때문이다. $v = \frac{1}{2}e_s$로 둔다.

**(2).** $f \in B_{C([0,1],\mathbb{R})}$라 하자. $v = 1 - |f|$는 연속이고 $|f| + |v| = 1$이므로 $f + v$와 $f - v$가 공에 든다. $f$가 극점이면 $v = 0$, 곧 모든 $t$에서 $|f(t)| = 1$이다. [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $f$가 $1$과 $-1$을 모두 값으로 가지면 $0$도 값으로 가지므로 $f$는 상수함수이다. 거꾸로 $f$가 값이 $\lambda = \pm 1$인 상수함수이면 점마다 (가)를 써서 극점임을 안다.

**(3).** $\lVert x \rVert_{\ell^1} = 1$이고 $x(s) \ne 0$, $x(t) \ne 0$, $s \ne t$라 하자. $\delta = \min\{|x(s)|, |x(t)|\}$이고
$$
v = \delta\, \frac{x(s)}{|x(s)|}\, e_s - \delta\, \frac{x(t)}{|x(t)|}\, e_t
$$
이면 $x \pm v$의 $s$와 $t$에서의 절댓값은 $|x(s)| \pm \delta$와 $|x(t)| \mp \delta$이므로 노름이 $1$이다. $v \ne 0$이므로 $x$는 극점이 아니다. 따라서 극점은 $0$이 아닌 좌표를 하나만 갖고 노름이 $1$이다. 거꾸로 $|\lambda| = 1$이고 $\lambda e_s + v$와 $\lambda e_s - v$가 공에 든다고 하자. $s$번째 좌표에 (가)를 쓰면 $v(s) = 0$이다. 그러면 $1 + \sum_{t \ne s} |v(t)| \le 1$이므로 $v = 0$이다.

**(4).** 모든 $s$에서 $|x(s)| = 1$이면 좌표마다 (가)를 쓴다. $|x(s)| < 1$인 $s$가 있으면 $v = (1 - |x(s)|)e_s$로 두어 극점이 아님을 안다.

**(5).** 노름이 $1$보다 작은 점은 극점이 아니다. $\lVert x \rVert_Y = 1$이고 $x + v, x - v \in B_Y$라 하자. 내적공간에서는 평행사변형 법칙에 의해 $2 + 2\lVert v \rVert_Y^2 \le 2$이므로 $v = 0_Y$이다.

$Y = \ell^p(I)$라 하자. $a, b \in \mathbb{K}$이면
$$
\begin{aligned}
\Bigl| \frac{a + b}{2} \Bigr|^p &\le \Bigl( \frac{|a| + |b|}{2} \Bigr)^p \\
&\le \frac{|a|^p + |b|^p}{2}
\end{aligned}
$$
이다. 둘째 부등식은 $0$ 이상인 실수에서 $p$제곱이 순볼록이라는 것에서 나오고, 등호는 $|a| = |b|$일 때만 성립한다([[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iii). 한쪽이 $0$이고 다른 쪽이 $w > 0$이면 $2^{-p}w^p < 2^{-1}w^p$이다). 두 등호가 모두 성립하면 $|a| = |b|$이고 $|a + b| = |a| + |b| = 2|a|$이므로 $|a - b|^2 = 2|a|^2 + 2|b|^2 - |a + b|^2 = 0$, 곧 $a = b$이다. $a = x(s) + v(s)$, $b = x(s) - v(s)$로 두고 $s$에 대하여 더하면
$$
\begin{aligned}
1 &= \sum_{s \in I} |x(s)|^p \\
&\le \frac{\lVert x + v \rVert_{\ell^p}^p + \lVert x - v \rVert_{\ell^p}^p}{2} \le 1
\end{aligned}
$$
이므로 모든 $s$에서 등호가 성립하고 $v(s) = 0$이다.

**(6).** $U : X' \to Y$가 노름을 보존하는 전단사 선형사상이면 $U(B_{X'}) = B_Y$이고 $U(\operatorname{ext} B_{X'}) = \operatorname{ext} B_Y$이다. [[banach-alaoglu-theorem|바나흐–알라오글루 정리]]의 (1)에 의해 $B_{X'}$은 약\*콤팩트 볼록집합이고, [[krein-milman-theorem|크레인–밀만 정리]]의 (2)의 (i)에 의해 $\operatorname{conv}(\operatorname{ext} B_{X'})$의 약\*폐포이다.

$Y = \mathrm{c}_0(I)$이면 (1)에 의해 $\operatorname{ext} B_{X'} = \emptyset$이므로 $B_{X'} = \emptyset$이 되어 모순이다. $Y = C([0, 1], \mathbb{R})$이면 (2)에 의해 $\operatorname{ext} B_{X'} = \{\varphi, -\varphi\}$인 $\varphi$가 있다. $\operatorname{conv}\{\varphi, -\varphi\} = \{t\varphi : -1 \le t \le 1\}$은 $[-1, 1]$의 연속 상이므로 약\*콤팩트이고 약\*닫힌집합이다. 따라서 $B_{X'} = \{t\varphi : -1 \le t \le 1\}$이고 $X'$은 한 벡터로 생성된다. $C([0, 1], \mathbb{R})$에는 일차독립인 함수 $1$과 $t$가 있으므로 모순이다.
:::

## 예시와 반례

:::example[평면에서 보는 세 공]
$I = \{1, 2\}$이고 $\mathbb{K} = \mathbb{R}$이면 $\ell^1(I)$의 단위 공은 꼭짓점이 $\pm e_1$, $\pm e_2$인 마름모, $\ell^\infty(I)$의 단위 공은 꼭짓점이 네 개인 정사각형, $\ell^2(I)$의 단위 공은 원판입니다. (3), (4), (5)가 말하는 극점은 마름모와 정사각형의 꼭짓점과 원 전체입니다.
:::

:::counterexample[유한집합에서의 (1)]
$I$가 원소가 $n$개인 유한집합이면 $\mathrm{c}_0(I) = \ell^\infty(I)$이고 실수 스칼라에서 극점이 $2^n$개 있습니다. (1)에서 무한집합이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[노름만 바꾸면 쌍대공간이 될 수 있는가]
(6)은 노름을 보존하는 사상이 없다는 말입니다. 유한집합 $I$에서는 $\mathrm{c}_0(I)$가 $\ell^1(I)$의 쌍대공간과 노름을 지키며 같습니다. 그래서 (6)에서도 무한집합이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$I$의 원소가 하나이면 (3), (4), (5)가 말하는 극점은 같은가?]
같습니다. 세 공간이 모두 $\mathbb{K}$이고 극점은 절댓값이 $1$인 스칼라입니다.
:::

:::check[$I$가 공집합이면 (3)은 왜 성립하지 않는가?]
$\ell^1(\emptyset)$은 영벡터 하나뿐인 공간이고 그 단위 공의 극점은 영벡터입니다. 그런데 (3)의 오른쪽은 공집합입니다.
:::
