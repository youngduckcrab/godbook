---
title: 부분기울기의 존재와 크기
title_en: Existence and Size of Subgradients
aliases: [부분기울기의 존재, 부분기울기의 존재와 크기, 가장 짧은 부분기울기, existence of subgradients, bounded subdifferential, minimal norm subgradient]
kind: theorem
field: optimization
msc: ["90C25", "52A41"]
level: undergrad
summary: 볼록함수는 정의역의 내부의 모든 점에서 부분기울기를 가지고, 그 전체는 콤팩트 볼록집합이다. 립시츠 상수는 부분기울기의 크기의 상계이며, 열린 볼록집합에서는 역도 성립한다. 내부의 점마다 가장 짧은 부분기울기가 하나로 정해진다. 내부에 들지 않는 점의 부분기울기 전체는 공집합이거나 유계가 아니다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, convex-function, subgradient, interior-and-closure, open-ball, lipschitz-map, first-order-optimality-and-normal-cone, projection-onto-a-closed-convex-set, compact-metric-closed-and-bounded, minimizers-of-closed-convex-functions, supporting-hyperplane-theorem, rn-identifications-and-concatenation, epigraph-and-closed-convex-function, convex-functions-are-locally-lipschitz, heine-borel-in-rn, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "3 Subgradients, Example 3.4 의 (i) p.31, Theorem 3.8 p.33 과 증명 pp.35–36, Theorem 3.11 p.35"
    checked: original
    note: "Theorem 3.8 은 정의역의 내부의 점마다 부분기울기가 있다는 것으로, (1)의 첫 부분이다. 에피그래프를 받치는 초평면에서 부분기울기를 얻고 마지막 성분이 0 이 아님을 내부의 점이라는 것에서 끌어내는 길이 이 항목과 같다. (4)와 (5)는 이 사이트의 가장 가까운 점과 법선 뿔에서 얻는다. 예시 '절댓값의 합'은 Example 3.4 의 (i)에 있는 것과 같은 대상이다."
  - ref: chewi-lectures-on-optimization
    loc: "6.1 Convex analysis, Theorem 6.9 p.43 과 증명 pp.43–44, Exercise 6.3 p.56"
    checked: original
    note: "Theorem 6.9 는 닫힌 볼록함수의 정의역의 내부의 점에서 부분기울기 전체가 공집합이 아니고 유계이며 볼록이고 닫힌집합이라는 것이다. (1)은 에피그래프가 닫힌집합이라고 가정하지 않는다. Exercise 6.3 은 연속인 볼록함수가 볼록집합에서 L-립시츠라는 것과 내부의 점의 부분기울기의 크기가 모두 L 이하라는 것이 같다는 문제이며, 풀이는 없다. (3)은 열린 볼록집합의 경우이다."
  - ref: bubeck-convex-optimization
    loc: "1.2 Basic properties of convexity, Proposition 1.1 과 증명 pp.235–236, 3.1 Projected subgradient descent for Lipschitz functions, p.264"
    checked: original
    note: "Proposition 1.1 의 둘째 문장이 (1)의 첫 부분이고 증명의 길이 같다. p.264 는 부분기울기의 크기가 L 이하이면 L-립시츠라는 것을 코시–슈바르츠 부등식으로 적는다. (3)의 증명에서 (다)로부터 (가)를 얻는 부분이 같은 논증이다."
  - ref: optlib-lean
    loc: "Optlib/Convex/Subgradient.lean:244(존재)"
    checked: original
    note: "내부에서 연속인 볼록함수가 내부의 점에서 부분기울기를 가진다는 정리이다. 이 항목에서 내부에서의 연속은 가정이 아니라 볼록에서 나온다."
  - ref: khademi-azarshab-duality-zoo
    loc: "Appendix C, Example C.7 p.54"
    checked: original
    note: "반례 '가장자리의 점에서는 부분기울기가 없을 수 있다'는 이 예의 함수와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 [[convex-set|볼록집합]]이고 $f : K \to \mathbb{R}$는 함수이며 $p \in K$이다. 볼록은 [[convex-function|볼록함수]]의 것이고, $\partial f(p)$는 [[subgradient|부분기울기]] 전체의 집합이다. 내부 $\operatorname{Int} K$는 [[interior-and-closure|내부와 폐포]]의 것이고, 열린 공 $B(p, r)$는 [[open-ball|열린 공]]의 것이며, $L$-립시츠는 [[lipschitz-map|립시츠 사상]]의 것이다. $N_K(p)$는 [[first-order-optimality-and-normal-cone|법선 뿔]]이고, $\operatorname{near}_C(x)$는 닫힌 볼록집합 $C$에서 $x$에 [[projection-onto-a-closed-convex-set|가장 가까운 점]]이다. 유계 집합은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이다. 다음이 성립한다.

1. (내부에서의 존재) $f$가 볼록이고 $p \in \operatorname{Int} K$이면 $\partial f(p)$는 공집합이 아닌 콤팩트 볼록집합이다.
2. (립시츠이면 크기가 막힌다) $r$가 양수이고 $B(p, r) \subseteq K$이며 $L \ge 0$이고 $f|_{B(p, r)}$가 $L$-립시츠이면, 모든 $z \in \partial f(p)$에서 $\lVert z \rVert \le L$이다. $f$가 볼록이라고 가정하지 않는다.
3. (열린 볼록집합에서는 역도 성립한다) $K$가 열린집합이고 $f$가 볼록이며 $L \ge 0$이라 하자. 다음 셋은 서로 같은 말이다.
   - (가) $f$는 $L$-립시츠이다.
   - (나) 모든 $x \in K$와 모든 $z \in \partial f(x)$에서 $\lVert z \rVert \le L$이다.
   - (다) 모든 $x \in K$에서 $\lVert z \rVert \le L$인 $z \in \partial f(x)$가 있다.
4. (가장 짧은 부분기울기) $f$가 볼록이고 $p \in \operatorname{Int} K$라 하고 $g = \operatorname{near}_{\partial f(p)}(0_{\mathbb{R}^n})$이라 하자. $g$는 모든 $z \in \partial f(p)$에서 $\lVert g \rVert \le \lVert z \rVert$인 하나뿐인 $\partial f(p)$의 원소이고, 모든 $z \in \partial f(p)$에서 $\langle g, z \rangle \ge \lVert g \rVert^2$이다. $g = 0_{\mathbb{R}^n}$인 것은 정확히 $p$가 $f$의 [[minimizers-of-closed-convex-functions|최소점]]일 때이다.
5. (내부가 아닌 점) $f$가 볼록이라고 가정하지 않는다.
   - (i) $z \in \partial f(p)$이고 $w \in N_K(p)$이면 $z + w \in \partial f(p)$이다.
   - (ii) $p \notin \operatorname{Int} K$이면 $\partial f(p)$는 공집합이거나 유계가 아니다. $K$의 내부가 공집합이면 모든 $p \in K$가 그렇다.

   따라서 $f$가 볼록이면, $\partial f(p)$가 공집합이 아니고 유계인 것은 정확히 $p \in \operatorname{Int} K$일 때이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$, the Euclidean metric and its topology. Let $K \subseteq \mathbb{R}^n$ be a nonempty convex set, $f : K \to \mathbb{R}$ a function and $p \in K$. Convexity is as defined earlier, and $\partial f(p)$ is the set of all subgradients. The interior $\operatorname{Int} K$, open balls $B(p, r)$ and $L$-Lipschitz maps are as defined earlier. $N_K(p)$ is the normal cone, and $\operatorname{near}_C(x)$ is the point of the closed convex set $C$ nearest to $x$. Bounded sets are as defined earlier. The following hold.

1. (Existence in the interior) If $f$ is convex and $p \in \operatorname{Int} K$, then $\partial f(p)$ is a nonempty compact convex set.
2. (A Lipschitz constant bounds the size) If $r > 0$, $B(p, r) \subseteq K$, $L \ge 0$ and $f|_{B(p, r)}$ is $L$-Lipschitz, then $\lVert z \rVert \le L$ for all $z \in \partial f(p)$. Convexity of $f$ is not assumed.
3. (On an open convex set the converse holds) Let $K$ be open, $f$ convex and $L \ge 0$. The following three are equivalent.
   - (a) $f$ is $L$-Lipschitz.
   - (b) $\lVert z \rVert \le L$ for all $x \in K$ and all $z \in \partial f(x)$.
   - (c) For all $x \in K$ there is $z \in \partial f(x)$ with $\lVert z \rVert \le L$.
4. (The shortest subgradient) Let $f$ be convex, $p \in \operatorname{Int} K$ and $g = \operatorname{near}_{\partial f(p)}(0_{\mathbb{R}^n})$. Then $g$ is the only element of $\partial f(p)$ with $\lVert g \rVert \le \lVert z \rVert$ for all $z \in \partial f(p)$, and $\langle g, z \rangle \ge \lVert g \rVert^2$ for all $z \in \partial f(p)$. One has $g = 0_{\mathbb{R}^n}$ if and only if $p$ is a minimizer of $f$.
5. (Points outside the interior) Convexity of $f$ is not assumed.
   - (i) If $z \in \partial f(p)$ and $w \in N_K(p)$, then $z + w \in \partial f(p)$.
   - (ii) If $p \notin \operatorname{Int} K$, then $\partial f(p)$ is empty or unbounded. If the interior of $K$ is empty, this is so for all $p \in K$.

   Consequently, if $f$ is convex, then $\partial f(p)$ is nonempty and bounded if and only if $p \in \operatorname{Int} K$.
:::

## 직관

볼록함수의 그래프와 그 위쪽을 모두 모으면 볼록집합이 됩니다. 그래프 위의 점은 이 집합의 가장자리에 있으므로, 볼록한 덩어리 옆에 판자를 기대듯이 그 점에서 집합을 받치는 초평면을 놓을 수 있습니다. 이 판자가 부분기울기를 줍니다. 다만 판자가 똑바로 서 버리면 기울기를 읽을 수 없습니다. $p$가 정의역의 내부에 있으면 판자가 설 자리가 없습니다. 똑바로 선 판자는 정의역을 한쪽으로 몰아야 하는데, $p$의 둘레에는 모든 쪽에 정의역의 점이 있기 때문입니다.

부분기울기의 길이는 그 판이 얼마나 가파른지를 말합니다. 함수가 거리 $1$마다 많아야 $L$만큼 변한다면, 정의역의 내부의 점을 받치는 판은 $L$보다 가파를 수 없습니다. 판이 가장 빨리 올라가는 쪽으로 조금 가 보면 함수도 적어도 그만큼 올라가 있어야 하기 때문입니다.

부분기울기가 여럿일 때 하나를 골라야 하는 일이 자주 있습니다. 이때 영벡터에 가장 가까운 것을 쓰면 규칙 하나로 내부의 모든 점에서 한꺼번에 정해집니다. 정의역의 가장자리에서는 사정이 다릅니다. 판자가 똑바로 서야만 해서 부분기울기가 하나도 없을 수 있고, 하나라도 있으면 판자를 바깥쪽으로 얼마든지 더 기울일 수 있어서 부분기울기의 길이에 끝이 없습니다.

## 증명

:::idea
에피그래프는 볼록집합이고 그래프의 점은 그 내부에 들지 않으므로 [[supporting-hyperplane-theorem|받침 초평면 정리]]를 쓸 수 있다. 얻은 벡터의 마지막 성분이 $0$이 아니면 그것으로 나누어 부분기울기를 얻는다. 나머지는 정의의 부등식에 $p$에서 $z$ 쪽으로 조금 간 점을 넣거나, 두 점의 자리를 바꾸어 넣어서 얻는다.
:::

:::hint
$p \frown f(p)e_1$에서 마지막 성분만 조금 줄인 점은 에피그래프에 들지 않는다. 그래서 $p \frown f(p)e_1$은 에피그래프의 내부의 점이 아니다.
:::

:::hint
받침 초평면의 벡터를 $a \frown (-\alpha)e_1$로 쓰자. $\alpha = 0$이면 $a$는 $K$의 $p$에서의 법선 뿔에 든다. $p$가 내부의 점이면 법선 뿔은 무엇인가?
:::

:::hint
(2)는 $x = p + \tfrac{r}{2}\lVert z \rVert^{-1}z$를 정의에 넣는다. (4)는 가장 가까운 점의 내적 판정에 $x = 0_{\mathbb{R}^n}$을 넣는다.
:::

:::proof
"이어 붙이기 (4)"는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)이다.

**(2).** $z \in \partial f(p)$라 하자. $z = 0_{\mathbb{R}^n}$이면 $\lVert z \rVert = 0 \le L$이다. $z \ne 0_{\mathbb{R}^n}$이면 $x = p + \tfrac{r}{2}\lVert z \rVert^{-1}z$로 두자. $\lVert x - p \rVert = \tfrac{r}{2}$이므로 $x \in B(p, r)$이고
$$
\begin{aligned}
\tfrac{r}{2}\lVert z \rVert &= \langle z, x - p \rangle \\
&\le f(x) - f(p) \le \tfrac{r}{2}L
\end{aligned}
$$
이다. 따라서 $\lVert z \rVert \le L$이다.

**(1).** $E = \operatorname{epi} f \subseteq \mathbb{R}^{n+1}$이라 하자. [[epigraph-and-closed-convex-function|에피그래프]]의 (1)에 의해 $E$는 볼록집합이다. $P = p \frown f(p)e_1$로 두자. 모든 양수 $r$에서 $p \frown (f(p) - \tfrac{r}{2})e_1$은 $E$에 들지 않고, 이어 붙이기 (4)의 (ii), (iii)에 의해 $P$와의 거리가 $\tfrac{r}{2}$이다. 따라서 $P \notin \operatorname{Int} E$이다.

받침 초평면 정리의 (2)와 이어 붙이기 (4)의 (i)에 의해, 영벡터가 아닌 $a \frown (-\alpha)e_1$($a \in \mathbb{R}^n$, $\alpha$는 실수)이 있어 $E$의 모든 원소와의 내적이 $P$와의 내적 이하이다. 이어 붙이기 (4)의 (iii)으로 풀어 쓰면, $x \in K$이고 $t \ge f(x)$인 모든 $x$, $t$에서
$$
\langle a, x \rangle - \alpha t \le \langle a, p \rangle - \alpha f(p)
$$
이다. $x = p$, $t = f(p) + 1$을 넣으면 $\alpha \ge 0$이다. $\alpha = 0$이라 하면 모든 $x \in K$에서 $\langle a, x - p \rangle \le 0$이므로 $a \in N_K(p)$이다. $p \in \operatorname{Int} K$이므로 일계 최적성 조건과 법선 뿔의 (3)에 의해 $a = 0_{\mathbb{R}^n}$이고, $a \frown (-\alpha)e_1$이 영벡터가 되어 모순이다. 그러므로 $\alpha > 0$이다. $t = f(x)$를 넣고 $\alpha$로 나누면 모든 $x \in K$에서
$$
f(x) \ge f(p) + \langle \alpha^{-1}a, x - p \rangle
$$
이다. 곧 $\alpha^{-1}a \in \partial f(p)$이고 $\partial f(p) \ne \emptyset$이다.

$\partial f(p)$는 부분기울기의 (1)에 의해 닫힌 볼록집합이다. [[convex-functions-are-locally-lipschitz|볼록함수의 국소 립시츠]]의 (2)에 의해, 거기의 $\rho$에 대하여 $B(p, \rho/2) \subseteq K$이고 $f|_{B(p, \rho/2)}$가 $L$-립시츠인 $L \ge 0$이 있다. (2)에 의해 $\partial f(p)$는 유계이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 $\partial f(p)$는 콤팩트이다.

**(3).** (가)이면 (나)이다. $K$가 열린집합이므로 $x \in K$마다 $B(x, r) \subseteq K$인 양수 $r$가 있고, $f|_{B(x, r)}$도 $L$-립시츠이다. (2)를 쓴다. (나)이면 (다)인 것은, $K = \operatorname{Int} K$이므로 (1)에 의해 모든 $x \in K$에서 $\partial f(x) \ne \emptyset$이기 때문이다. (다)이면 (가)인 것을 보이자. $x, y \in K$라 하고 $\lVert z \rVert \le L$인 $z \in \partial f(x)$를 하나 잡는다. $f(y) \ge f(x) + \langle z, y - x \rangle$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
f(x) - f(y) &\le \langle z, x - y \rangle \\
&\le \lVert z \rVert\lVert x - y \rVert \\
&\le L\lVert x - y \rVert
\end{aligned}
$$
이다. $x$와 $y$의 자리를 바꾸면 $f(y) - f(x) \le L\lVert x - y \rVert$이다. 따라서 $|f(x) - f(y)| \le L\lVert x - y \rVert$이다.

**(4).** (1)에 의해 $\partial f(p)$는 공집합이 아닌 닫힌 볼록집합이므로 $g$가 정해지고, 가장 가까운 점의 (1)에 의해 $g$는 모든 $z \in \partial f(p)$에서 $\lVert g \rVert \le \lVert z \rVert$인 하나뿐인 원소이다. 가장 가까운 점의 (2)에 의해 $\langle 0_{\mathbb{R}^n} - g, z - g \rangle \le 0$, 곧 $\langle g, z \rangle \ge \lVert g \rVert^2$이다. 가장 가까운 점의 (3)에 의해 $g = 0_{\mathbb{R}^n}$인 것은 정확히 $0_{\mathbb{R}^n} \in \partial f(p)$일 때이고, 부분기울기의 (2)의 (i)에 의해 이것은 $p$가 최소점이라는 것과 같다.

**(5)의 (i).** 모든 $x \in K$에서 $f(x) \ge f(p) + \langle z, x - p \rangle$이고 $0 \ge \langle w, x - p \rangle$이다. 두 부등식을 더한다.

**(5)의 (ii).** $p \notin \operatorname{Int} K$이면 일계 최적성 조건과 법선 뿔의 (3)에 의해 영벡터가 아닌 $w \in N_K(p)$가 있고, $N_K(p)$는 볼록 뿔이므로 모든 양수 $s$에서 $sw \in N_K(p)$이다. $z \in \partial f(p)$가 있으면 (i)에 의해 모든 양수 $s$에서 $z + sw \in \partial f(p)$이고, $\lVert z + sw \rVert \ge s\lVert w \rVert - \lVert z \rVert$이므로 $\partial f(p)$는 유계가 아니다. 마지막 문장은 이것과 (1)을 합친 것이다.
:::

## 예시와 반례

:::example[절댓값의 합]
$\mathbb{R}^2$에서 $f(x) = |x_1| + |x_2|$라 합시다. $m_1, m_2 \in [-1, 1]$이면 $|x_1| + |x_2| \ge m_1x_1 + m_2x_2$이므로 $(m_1, m_2) \in \partial f(0_{\mathbb{R}^2})$입니다. 거꾸로 $x = \pm e_1$과 $x = \pm e_2$를 넣으면 $|m_1| \le 1$, $|m_2| \le 1$입니다. $\partial f(0_{\mathbb{R}^2})$은 꼭짓점이 $(\pm 1, \pm 1)$인 정사각형이고, 가장 긴 원소의 노름은 $\sqrt{2}$입니다. $|x_1| + |x_2| \le \sqrt{2}\lVert x \rVert$에서 $f$는 $\sqrt{2}$-립시츠이므로 (2)와 맞습니다.
:::

:::example[가장 짧은 부분기울기]
$\mathbb{R}$에서 $f(x) = \max\{x, 3x\}$라 합시다. 모든 $x$에서 $f(x) \ge mx$인 것은 $1 \le m \le 3$일 때이므로 $\partial f(0) = [1, 3]$이고 가장 짧은 부분기울기는 $1$입니다. $0$이 아니므로 $0$은 $f$의 최소점이 아닙니다.
:::

:::counterexample[가장자리의 점에서는 유계가 아닐 수 있다]
$[0, 1]$에서 값이 $0$인 함수 $f$의 $0$에서의 부분기울기는 모든 $x \in [0, 1]$에서 $0 \ge mx$인 $m$, 곧 $0$ 이하의 모든 실수입니다. $f$는 $0$-립시츠이지만 $\partial f(0)$은 유계가 아닙니다. (2)에서 $B(p, r) \subseteq K$라는 가정을 뺄 수 없습니다.
:::

:::counterexample[가장자리의 점에서는 부분기울기가 없을 수 있다]
$\{x \in \mathbb{R} : x \ge 0\}$에서 $f(x) = -\sqrt{x}$는 볼록이지만, 부분기울기의 (7)의 (ii)에 의해 $\partial f(0) = \emptyset$입니다. (1)에서 $p$가 내부의 점이라는 가정을 뺄 수 없습니다. 이 함수의 에피그래프를 $0 \frown 0e_1$에서 받치는 초평면은 똑바로 선 것뿐입니다.
:::

## 확인 질문

:::check[립시츠 상수 읽기]
$\mathbb{R}$에서 $f(x) = \max\{-x, 2x\}$가 $L$-립시츠인 가장 작은 $L$은 무엇입니까?

---

$2$입니다. $x > 0$에서 부분기울기는 $2$뿐이고 $x < 0$에서는 $-1$뿐이며 $\partial f(0) = [-1, 2]$입니다. 크기가 가장 큰 것은 $2$이므로 (3)에 의해 $f$는 $2$-립시츠이고, $L < 2$이면 (나)가 거짓입니다.
:::

:::check[평면 안의 선분]
$K = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ x_2 = 0\}$이고 $f : K \to \mathbb{R}$가 $f(x) = x_1^2$일 때, $p = (\tfrac{1}{2}, 0)$에서 $\partial f(p)$는 유계입니까?

---

유계가 아닙니다. $K$의 내부가 공집합이므로 $p$는 내부의 점이 아닙니다. $e_1 \in \partial f(p)$이고 $e_2$의 모든 실수배가 $N_K(p)$에 들므로, 모든 실수 $s$에서 $e_1 + se_2 \in \partial f(p)$입니다.
:::
