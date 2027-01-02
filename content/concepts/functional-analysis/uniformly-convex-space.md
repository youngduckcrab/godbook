---
title: 고르게 볼록한 공간
title_en: Uniformly Convex Spaces
aliases: [고른 볼록성, 고르게 볼록한 노름공간, 균등볼록공간, 바나흐 공간의 가장 가까운 점, 클락슨 부등식, uniformly convex space, uniform convexity, Clarkson inequality, nearest point in a uniformly convex space]
kind: definition
field: functional-analysis
msc: ["46B20", "46B25", "41A65"]
level: grad
summary: 단위 공의 두 점이 떨어져 있으면 가운데 점이 그만큼 고르게 공의 안쪽에 드는 노름공간을 고르게 볼록하다고 한다. 내적공간과 지수가 2 이상인 수열공간이 그렇다. 고르게 볼록한 바나흐 공간에서는 아무 가정 없이 닫힌 볼록집합에 가장 가까운 점이 하나 있고, 범함수마다 노름을 이루는 점이 하나 있다.
requires: [normed-space, banach-space, cantor-complete-metric-space, norm-preserving-extension-theorem, separation-of-convex-sets-in-a-normed-space, bounded-linear-operator, distance-to-a-set, convex-set, jordan-von-neumann-theorem, lp-space-on-a-set, sum-of-nonnegative-terms-over-a-set, finitely-supported-and-null-functions, space-of-bounded-functions-is-banach, convexity-by-derivatives]
sources:
  - ref: acosta-babb-exploring-convexity
    loc: "Definition 4 와 그 뒤의 글, Corollary 5, Proposition 6 (p.3), Example 7, Theorem 8, Example 9 (p.4), Corollary 30 과 증명 (p.12)"
    checked: original
    note: "정의, 내적공간이 고르게 볼록하다는 것, 엄격하게 볼록하지만 고르게 볼록하지 않은 노름, 유계 수열의 공간이 그렇지 않다는 것이 있다. 반례 '엄격하게 볼록하지만 고르게 볼록하지 않은 노름'의 노름과 두 벡터는 Example 7 의 것과 같은 대상이다. Theorem 8 은 지수가 1 보다 크고 유한한 모든 L^p 를 말하고 증명은 다른 책을 가리킨다. (2)는 지수가 2 이상인 수열공간만 말하고 직접 증명한다. 출처의 정의에서 두 점의 거리가 정해진 수보다 크다는 조건은 이 항목에서 그 수 이상이라는 조건으로 바꾸었고, 두 정의는 같은 공간을 정한다. Corollary 30 은 지수가 1 보다 크고 유한한 L^p 의 닫힌 부분공간에 가장 가까운 점이 하나 있다는 것을 반사성에서 얻는다. (3)은 닫힌 볼록집합에서 완비만으로 얻는다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "UniformConvexSpace, exists_forall_closed_ball_dist_add_le_two_sub, UniformConvexSpace.toStrictConvexSpace, Analysis/Convex/Uniform/Space.lean:39, 55, 120"
    checked: original
    note: "단위벡터 두 개로 적은 정의에서 닫힌 단위 공의 두 점으로 적은 꼴과 엄격한 볼록성을 얻는다. 이 항목은 처음부터 닫힌 단위 공의 두 점으로 적는다."
  - ref: zhou-characterizations-of-reflexive-spaces
    loc: "1절 Definition 1.1 (p.1), 1.1절 Proposition 1.6 (p.2)"
    checked: original
    note: "닫힌 단위 공의 두 점으로 적은 정의이고, 두 점의 거리가 정해진 수보다 크다는 조건을 쓴다. Proposition 1.6 은 두 점의 노름 가운데 큰 것으로 적은 꼴이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$, $\operatorname{Re}$, 노름공간, 내적공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 거리 $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]]의 것이다. 노름공간의 부분집합이 볼록이라는 것은 [[separation-of-convex-sets-in-a-normed-space|노름공간의 볼록집합의 분리]]에서처럼 스칼라를 실수로 보아 [[convex-set|볼록집합]]이라는 뜻이다.

**고르게 볼록한 공간.** $\mathbb{K}$ 위의 노름공간 $X$가 **고르게 볼록하다**(uniformly convex)는 것은 정확히, $0 < \varepsilon \le 2$인 모든 실수 $\varepsilon$에 대하여 실수 $\delta > 0$이 있어 $\lVert x \rVert_X \le 1$, $\lVert y \rVert_X \le 1$, $\lVert x - y \rVert_X \ge \varepsilon$인 모든 $x, y \in X$에서
$$
\Bigl\lVert \frac{x + y}{2} \Bigr\rVert_X \le 1 - \delta
$$
일 때이다.

다음이 성립한다. 어디에도 정렬 가분을 가정하지 않는다.

1. (기본 성질) $X$가 고르게 볼록하다고 하자.
   - (i) $X$의 부분공간은 고르게 볼록하다.
   - (ii) (엄격한 볼록성) $\lVert x \rVert_X \le 1$, $\lVert y \rVert_X \le 1$이고 $x \ne y$이면 $\lVert (x + y)/2 \rVert_X < 1$이다.
   - (iii) (반지름 바꾸기) $\varepsilon$과 $\delta$가 정의의 수이고 $R > 0$이 실수라 하자. $\lVert x \rVert_X \le R$, $\lVert y \rVert_X \le R$, $\lVert x - y \rVert_X \ge \varepsilon R$이면 $\lVert (x + y)/2 \rVert_X \le (1 - \delta)R$이다.
2. (고르게 볼록한 공간)
   - (i) $\mathbb{K}$ 위의 모든 내적공간은 고르게 볼록하고, $\delta = 1 - \sqrt{1 - \varepsilon^2/4}$로 둘 수 있다.
   - (ii) $I$가 아무 집합이고 $2 \le p < \infty$이면 [[lp-space-on-a-set|공간]] $\ell^p(I)$는 고르게 볼록하고, $\delta = 1 - \bigl(1 - (\varepsilon/2)^p\bigr)^{1/p}$로 둘 수 있다.
3. (가장 가까운 점) $X$가 고르게 볼록한 바나흐 공간이고 $C$가 $X$의 공집합이 아닌 닫힌 볼록집합이며 $x \in X$이면, $\lVert x - y \rVert_X = \operatorname{dist}(x, C)$인 $y \in C$가 정확히 하나 있다.
4. (노름을 이루는 점) $X$가 고르게 볼록한 바나흐 공간이고 $\varphi \in X'$, $\varphi \ne o$이면, $\lVert x \rVert_X \le 1$이고 $\varphi(x) = \lVert \varphi \rVert_{\mathrm{op}}$인 $x \in X$가 정확히 하나 있다.
5. (고르게 볼록하지 않은 공간) $I$의 원소가 둘 이상이면 $\ell^1(I)$, $\ell^\infty(I)$, $\mathrm{c}_0(I)$는 고르게 볼록하지 않다. $a < b$이면 고른 노름을 준 $C([a, b], \mathbb{K})$도 고르게 볼록하지 않다.
:::

:::english
$\mathbb{K}$, $\operatorname{Re}$, normed spaces, inner product spaces, Banach spaces, the distance $\operatorname{dist}$ and the dual space $X'$ are as in their entries. A subset of a normed space is convex if it is convex with the scalars restricted to the reals, as in the entry on separation of convex sets in a normed space.

**Uniformly convex spaces.** A normed space $X$ over $\mathbb{K}$ is **uniformly convex** exactly when for every real $\varepsilon$ with $0 < \varepsilon \le 2$ there is a real $\delta > 0$ such that
$$
\Bigl\lVert \frac{x + y}{2} \Bigr\rVert_X \le 1 - \delta
$$
for all $x, y \in X$ with $\lVert x \rVert_X \le 1$, $\lVert y \rVert_X \le 1$ and $\lVert x - y \rVert_X \ge \varepsilon$.

The following hold. Well-orderable separability is assumed nowhere.

1. (Basic properties) Let $X$ be uniformly convex.
   - (i) Subspaces of $X$ are uniformly convex.
   - (ii) (Strict convexity) If $\lVert x \rVert_X \le 1$, $\lVert y \rVert_X \le 1$ and $x \ne y$, then $\lVert (x + y)/2 \rVert_X < 1$.
   - (iii) (Changing the radius) Let $\varepsilon$ and $\delta$ be as in the definition and let $R > 0$ be real. If $\lVert x \rVert_X \le R$, $\lVert y \rVert_X \le R$ and $\lVert x - y \rVert_X \ge \varepsilon R$, then $\lVert (x + y)/2 \rVert_X \le (1 - \delta)R$.
2. (Uniformly convex spaces)
   - (i) Every inner product space over $\mathbb{K}$ is uniformly convex, and one can take $\delta = 1 - \sqrt{1 - \varepsilon^2/4}$.
   - (ii) If $I$ is any set and $2 \le p < \infty$, then $\ell^p(I)$ is uniformly convex, and one can take $\delta = 1 - \bigl(1 - (\varepsilon/2)^p\bigr)^{1/p}$.
3. (Nearest points) If $X$ is a uniformly convex Banach space, $C$ is a nonempty closed convex set of $X$ and $x \in X$, then there is exactly one $y \in C$ with $\lVert x - y \rVert_X = \operatorname{dist}(x, C)$.
4. (Points attaining the norm) If $X$ is a uniformly convex Banach space and $\varphi \in X'$, $\varphi \ne o$, then there is exactly one $x \in X$ with $\lVert x \rVert_X \le 1$ and $\varphi(x) = \lVert \varphi \rVert_{\mathrm{op}}$.
5. (Spaces that are not uniformly convex) If $I$ has at least two elements, then $\ell^1(I)$, $\ell^\infty(I)$ and $\mathrm{c}_0(I)$ are not uniformly convex. If $a < b$, then $C([a, b], \mathbb{K})$ with the uniform norm is not uniformly convex either.
:::

## 직관

노름공간의 단위 공은 모두 볼록하지만 둥근 정도가 다릅니다. 평면에서 유클리드 노름의 공은 원판이고, 좌표의 절댓값의 합을 노름으로 하면 마름모, 큰 쪽을 노름으로 하면 정사각형입니다. 원판의 가장자리에서 떨어진 두 점을 잡으면 가운데 점은 반드시 안쪽으로 들어갑니다. 마름모나 정사각형에서는 한 변 위의 두 점을 잡으면 가운데 점이 여전히 가장자리에 있습니다.

고르게 볼록하다는 것은 가운데 점이 안으로 들어가는 깊이가 두 점 사이의 거리만으로 보장된다는 말입니다. 무한차원에서는 방향이 무한히 많으므로, 두 점마다 안으로 들어가더라도 깊이가 끝없이 얕아질 수 있습니다. 그래서 "고르게"가 필요합니다.

이 성질의 쓸모는 (3)에 있습니다. 어떤 점까지의 거리가 거의 최소인 점들을 모으면, 그 가운데 멀리 떨어진 두 점이 있을 때 가운데 점이 최소보다 더 가까워지므로 모순입니다. 거의 최소인 점들은 저절로 한곳에 모입니다. [[closest-point-in-a-hilbert-space|힐베르트 공간의 가장 가까운 점]]에서 평행사변형 법칙이 하던 일을 여기서는 고른 볼록성이 합니다. 고를 것이 없으므로 선택에 대한 가정도 필요 없습니다.

$1 < p < 2$인 $\ell^p(I)$도 고르게 볼록하다고 알려져 있으나 부등식이 더 까다로우므로 여기서는 증명하지 않고 쓰지도 않습니다.

## 증명

:::idea
내적공간에서는 평행사변형 법칙이, $\ell^p$에서는 그것을 $p$제곱으로 바꾼 부등식이 깊이를 준다. 가장 가까운 점은 지름이 $0$으로 가는 닫힌집합의 공통점으로 찾는다.
:::

:::hint
스칼라 $a$, $b$에서 $|(a+b)/2|^p + |(a-b)/2|^p \le (|a|^p + |b|^p)/2$를 먼저 보이라. $p = 2$이면 등식이다.
:::

:::proof
**(1).** (i) 노름이 제한이므로 같은 $\delta$를 쓴다. (ii) $\varepsilon = \lVert x - y \rVert_X$로 두면 $0 < \varepsilon \le 2$이다. (iii) $R^{-1}x$와 $R^{-1}y$에 정의를 쓴다.

**(2).** (i) [[jordan-von-neumann-theorem|요르단–폰 노이만 정리]]의 (1)에 의해 내적공간에서는 평행사변형 법칙이 성립하므로
$$
\begin{aligned}
&\Bigl\lVert \frac{x + y}{2} \Bigr\rVert^2 \\
&\quad = \frac{\lVert x \rVert^2 + \lVert y \rVert^2}{2} - \frac{\lVert x - y \rVert^2}{4} \\
&\quad \le 1 - \frac{\varepsilon^2}{4}
\end{aligned}
$$
이다. $0 < \varepsilon \le 2$이므로 $\delta = 1 - \sqrt{1 - \varepsilon^2/4}$은 양수이다.

(ii) *스칼라의 부등식.* $a, b \in \mathbb{K}$이면
$$
\begin{aligned}
&\Bigl| \frac{a + b}{2} \Bigr|^p + \Bigl| \frac{a - b}{2} \Bigr|^p \\
&\quad \le \frac{|a|^p + |b|^p}{2}
\end{aligned}
$$
임을 보인다. 먼저 $0$ 이상인 실수 $s$, $t$에서 $s^p + t^p \le (s^2 + t^2)^{p/2}$이다. $s^2 + t^2 = 0$이면 양쪽이 $0$이다. 그렇지 않으면 $u = s^2/(s^2 + t^2)$은 $0 \le u \le 1$이고 $p/2 \ge 1$이므로 $u^{p/2} + (1 - u)^{p/2} \le u + (1 - u) = 1$이고, 양변에 $(s^2 + t^2)^{p/2}$을 곱하면 된다. $s = |a + b|/2$, $t = |a - b|/2$로 두면 평행사변형 법칙에 의해 $s^2 + t^2 = (|a|^2 + |b|^2)/2$이다.

다음으로 $0$ 이상인 실수 $v$, $w$에서
$$
\Bigl(\frac{v + w}{2}\Bigr)^{p/2} \le \frac{v^{p/2} + w^{p/2}}{2}
$$
이다. $v$와 $w$가 양수이면 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iii)이고, $w = 0$이면 $2^{-p/2} \le 2^{-1}$에서 나온다. $v = |a|^2$, $w = |b|^2$로 두어 앞의 부등식과 이으면 된다.

*합하기.* $x, y \in \ell^p(I)$의 노름이 $1$ 이하이고 $\lVert x - y \rVert_{\ell^p} \ge \varepsilon$이라 하자. 스칼라의 부등식을 $a = x(s)$, $b = y(s)$에 쓰고 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3)과 (4)로 $s \in I$에 대하여 더하면
$$
\begin{aligned}
&\Bigl\lVert \frac{x + y}{2} \Bigr\rVert_{\ell^p}^p + \Bigl\lVert \frac{x - y}{2} \Bigr\rVert_{\ell^p}^p \\
&\quad \le \frac{\lVert x \rVert_{\ell^p}^p + \lVert y \rVert_{\ell^p}^p}{2} \le 1
\end{aligned}
$$
이다. 따라서 $\lVert (x + y)/2 \rVert_{\ell^p}^p \le 1 - (\varepsilon/2)^p$이고, $0 < (\varepsilon/2)^p \le 1$이므로 $\delta$는 양수이다.

**(3).** $d = \operatorname{dist}(x, C)$라 하자. $d = 0$이면 $C$가 닫힌집합이므로 $x \in C$이고 $y = x$ 하나뿐이다. $d > 0$이라 하자. 자연수 $n$에 대하여
$$
\begin{aligned}
&A_n = \{y \in C : \\
&\qquad\qquad \lVert x - y \rVert_X \le d + 1/n\}
\end{aligned}
$$
은 공집합이 아니고 유계인 닫힌집합이며 감소한다. 지름이 $0$으로 가는 것을 보인다. $0 < \varepsilon \le 2$라 하고 $\delta$를 정의의 수라 하자. $1/n < \delta d$인 $n$을 잡고 $R = d + 1/n$으로 둔다. $y, y' \in A_n$이 $\lVert y - y' \rVert_X \ge \varepsilon R$이면 (1)의 (iii)을 $x - y$와 $x - y'$에 써서
$$
\begin{aligned}
&\Bigl\lVert x - \frac{y + y'}{2} \Bigr\rVert_X \\
&\quad \le (1 - \delta)(d + 1/n) \\
&\quad \le (1 - \delta) d + 1/n < d
\end{aligned}
$$
이다. $(y + y')/2 \in C$이므로 이것은 $d$의 정의에 어긋난다. 따라서 $\operatorname{diam} A_n \le \varepsilon R \le \varepsilon(d + 1)$이다. $X$가 칸토어 완비이므로 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (1)의 (i)에 의해 $\bigcap_n A_n$은 한 점 집합이다. 이 집합은 $\lVert x - y \rVert_X = d$인 $y \in C$ 전체이다.

**(4).** $C = \{x \in X : \varphi(x) = \lVert \varphi \rVert_{\mathrm{op}}\}$는 닫힌 볼록집합이다. $x \in C$이면 $\lVert \varphi \rVert_{\mathrm{op}} \le \lVert \varphi \rVert_{\mathrm{op}} \lVert x \rVert_X$이므로 $\lVert x \rVert_X \ge 1$이다. $0 < \eta < 1$이면 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (3)에 의해 $|\varphi(u)| > (1 - \eta)\lVert \varphi \rVert_{\mathrm{op}}$인 단위벡터 $u$가 있고, $x = \varphi(u)^{-1} \lVert \varphi \rVert_{\mathrm{op}}\,u$는 $C$의 점이며 $\lVert x \rVert_X < (1 - \eta)^{-1}$이다. 따라서 $C \ne \emptyset$이고 $\operatorname{dist}(0_X, C) = 1$이다. 진술의 조건을 만족하는 $x$는 정확히 $C$에서 $0_X$에 가장 가까운 점이므로 (3)에 의해 하나이다.

**(5).** $\varepsilon = 2$에서 정의의 $\delta$가 없음을 보인다. 그러려면 $\lVert x \rVert \le 1$, $\lVert y \rVert \le 1$, $\lVert x - y \rVert = 2$이고 $\lVert (x + y)/2 \rVert = 1$인 두 벡터를 찾으면 된다. $s \ne t$가 $I$의 원소이면 $\ell^1(I)$에서는 $x = e_s$, $y = e_t$, $\ell^\infty(I)$와 $\mathrm{c}_0(I)$에서는 $x = e_s + e_t$, $y = e_s - e_t$이다. $C([a, b], \mathbb{K})$([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (5))에서는 $x$가 상수함수 $1$이고 $y(r) = 1 - 2(r - a)/(b - a)$이다. $x - y$는 $b$에서 $2$이고 $(x + y)/2$는 $a$에서 $1$이다.
:::

## 예시와 반례

:::example[원판과 정사각형]
$\mathbb{R}^2$의 유클리드 노름에서 $x = (0.6, 0.8)$, $y = (-0.6, 0.8)$을 잡으면 두 점의 거리는 $1.2$이고 가운데 점 $(0, 0.8)$의 노름은 $0.8$입니다. $\varepsilon = 1.2$일 때 (2)의 (i)의 $1 - \delta$는 $\sqrt{1 - 0.36} = 0.8$이므로 이 두 점에서 등호가 성립합니다. 큰 쪽의 절댓값을 노름으로 하면 $(1, 1)$과 $(-1, 1)$의 거리가 $2$인데 가운데 점 $(0, 1)$의 노름은 여전히 $1$입니다.
:::

:::example[가장 가까운 점이 하나가 아닌 공간]
$\mathbb{R}^2$에 큰 쪽의 절댓값을 노름으로 주고 $C = \{(t, 1) : t \in \mathbb{R}\}$, $x = (0, 0)$이라 합시다. $|t| \le 1$인 모든 $(t, 1)$의 노름이 $1$이므로 가장 가까운 점이 무한히 많습니다. 닫힌 볼록집합까지의 거리는 어느 노름에서나 있지만, 그것을 이루는 점이 하나라는 것은 공이 둥글 때의 일입니다.
:::

:::counterexample[엄격하게 볼록하지만 고르게 볼록하지 않은 노름]
$\ell^1(\mathbb{N})$에 $\lVert x \rVert = \lVert x \rVert_{\ell^1} + \lVert x \rVert_{\ell^2}$를 노름으로 줍시다. 노름이 $1$ 이하인 두 점의 가운데 점의 노름이 $1$이면 두 점의 노름은 모두 $1$이고 $\ell^2$ 노름에서 삼각부등식의 등호가 성립합니다. 그러면 두 벡터는 같은 방향이고 크기도 같으므로 같은 점입니다. 곧 (1)의 (ii)의 결론이 성립합니다. 그러나 처음 $N$개의 좌표가 같고 나머지가 $0$인 노름 $1$의 벡터와, 그다음 $N$개의 좌표가 같고 나머지가 $0$인 노름 $1$의 벡터를 잡으면, $N$이 커질 때 두 점의 거리는 $2$로, 가운데 점의 노름은 $1$로 갑니다. 좌표가 많아질수록 $\ell^2$ 쪽의 몫이 작아지기 때문입니다.
:::

## 확인 질문

:::check[$X = \{0_X\}$이거나 $X$가 1차원이면 고르게 볼록한가?]
그렇습니다. $X = \{0_X\}$이면 $\lVert x - y \rVert_X \ge \varepsilon > 0$인 두 점이 없으므로 조건이 저절로 성립합니다. 1차원이면 단위벡터 $u$로 $x = \alpha u$라 적어 $\langle \alpha u, \beta u \rangle = \alpha \overline{\beta}$로 두면 노름이 내적에서 오므로 (2)의 (i)에 의해 그렇습니다.
:::

:::check[고르게 볼록한 노름과 동치인 노름도 고르게 볼록한가?]
그렇지 않을 수 있습니다. $\mathbb{R}^2$의 두 노름은 모두 동치인데, 유클리드 노름은 고르게 볼록하고 좌표의 절댓값의 합은 (5)에 의해 그렇지 않습니다. 고른 볼록성은 위상이 아니라 노름의 성질입니다.
:::
