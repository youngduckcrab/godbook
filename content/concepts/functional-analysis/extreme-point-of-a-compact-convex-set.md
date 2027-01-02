---
title: 콤팩트 볼록집합의 극점의 존재
title_en: Existence of Extreme Points of a Compact Convex Set
aliases: [크레인–밀만 보조정리, 극집합, 닫힌 극집합의 극점, 바우어 최대 원리, 볼록함수의 최댓값과 극점, 정해진 극점, Krein–Milman lemma, extreme subset, Bauer maximum principle, existence of extreme points]
kind: theorem
field: functional-analysis
msc: ["46A55", "52A07", "03E25"]
level: grad
summary: 정렬할 수 있는 선형범함수의 집합이 점을 가르면, 그것이 정하는 위상에서 콤팩트이고 공집합이 아닌 볼록집합에는 극점이 있다. 공집합이 아닌 닫힌 극집합마다 그 안의 극점 하나가 정해지고, 연속인 볼록함수는 극점에서 최댓값을 갖는다.
requires: [extreme-point, convex-set, convex-function, vector-space, linear-map, locally-convex-topology, compactness-of-a-product-over-a-well-ordered-set, well-ordered-set, compact-space, closed-subset-of-compact, compact-subset-of-hausdorff-is-closed, continuous-image-of-compact, extreme-value-theorem-for-compact-spaces, hausdorff-space, subspace-topology]
proof: full
sources:
  - ref: karagila-zornian-functional-analysis
    loc: "4.2절 Theorem 56, Theorem 57, Theorem 58 과 증명 (pp.26–27)"
    checked: original
    note: "출처의 Theorem 56 은 선택 공리 아래에서 국소볼록공간의 공집합이 아닌 콤팩트 볼록집합에 극점이 있다는 진술이다. Theorem 57 과 Theorem 58 은 이 진술을 아무 가정 없이 모든 경우에 쓰면 바나흐–알라오글루 정리와 함께 선택 공리가 나온다는 것을 보인다. 이 항목은 점을 가르는 범함수의 집합을 정렬할 수 있다는 가정을 진술에 적고, 초른의 보조정리 대신 사전식 최소점을 쓴다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Analysis/Convex/KreinMilman.lean:63 (IsCompact.extremePoints_nonempty), Analysis/Convex/Extreme.lean:64 IsExtreme, :71 Set.extremePoints"
    checked: original
    note: "극점의 존재의 형식 증명이다. 집합이 볼록이라고 가정하지 않고, 공집합이 아닌 닫힌 극집합 가운데 극소인 것을 초른의 보조정리로 얻는다. Extreme.lean 에 극집합과 극점의 형식 정의가 있다."
  - ref: bachir-krein-milman-ky-fan
    loc: "1절 서론 (p.2), Remark 4 (p.15)"
    checked: original
    note: "극점의 정의와 크레인–밀만 정리의 진술이 있다. Remark 4 는 국소볼록이 아닌 위상벡터공간에는 극점이 없는 공집합이 아닌 콤팩트 볼록집합이 있을 수 있다고 적고 로버츠의 논문을 가리킨다. 이 항목이 범함수가 점을 가른다고 가정하는 것과 관계가 있다."
  - ref: bachir-daniilidis-trace-convexity
    loc: "1절 Introduction (p.2)"
    checked: original
    note: "바우어 최대 원리의 진술이 증명 없이 있다((2)). 출처는 위로 반연속인 볼록함수에 대하여 적고, 이 항목은 연속인 볼록함수에 대하여 증명한다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "6.1.6 (p.29)"
    checked: original
    note: "가분 바나흐 공간의 쌍대공간의 콤팩트 볼록집합에 극점이 있다는 것을 선택 공리 없이 증명한다. 출처는 절대성 정리를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$는 [[vector-space|벡터공간]](스칼라는 $\mathbb{R}$)이고 $\Phi$는 $V$에서 $\mathbb{R}$로의 [[linear-map|선형사상]]들의 집합이다. $\Phi$가 점을 가른다는 말과 $\Phi$가 정하는 위상 $\mathcal{T}_{\Phi}$는 [[locally-convex-topology|반노름이 정하는 위상]], 정렬할 수 있다는 말은 [[well-ordered-set|정렬집합]], 볼록집합과 극점 전체의 집합 $\operatorname{ext} K$는 [[convex-set|볼록집합]]과 [[extreme-point|볼록집합의 극점]], 볼록함수는 [[convex-function|볼록함수]]의 것이다.

**극집합.** $K \subseteq V$가 볼록이라 하자. $E \subseteq K$가 $K$의 **극집합**(extreme subset)인 것은 정확히, $y, z \in K$이고 $0 < t < 1$인 실수 $t$에 대하여 $(1 - t)y + tz \in E$이면 언제나 $y \in E$이고 $z \in E$일 때이다. $E$가 볼록이라고는 하지 않는다. $x \in K$가 $K$의 극점인 것은 정확히 $\{x\}$가 $K$의 극집합일 때이다.

$\Phi$가 점을 가르고 $\Phi$를 정렬할 수 있다고 하자. $\mathcal{T}$는 $\mathcal{T}_{\Phi} \subseteq \mathcal{T}$인 $V$ 위의 위상이고, $K$는 $\mathcal{T}$에서 콤팩트인 $V$의 공집합이 아닌 볼록집합이다. 다음이 성립한다.

1. (정해진 극점) $\mathcal{T}$에서 닫힌 $K$의 공집합이 아닌 극집합 $E$마다 $E \cap \operatorname{ext} K$의 원소를 하나씩 주는 함수가 있다. 이 함수는 $\Phi$의 정렬 순서 하나로 정해진다. 특히 $\operatorname{ext} K \ne \emptyset$이다.
2. (볼록함수의 최댓값) $f : K \to \mathbb{R}$가 $\mathcal{T}$의 부분공간 위상에서 연속인 볼록함수이면, 모든 $x \in K$에서 $f(x) \le f(e)$인 $e \in \operatorname{ext} K$가 있다.
3. (위상의 비교) $\mathcal{T}$와 $\mathcal{T}_{\Phi}$는 $K$에 같은 부분공간 위상을 주고, $K$는 두 위상에서 모두 닫힌집합이다.
4. (가산인 경우) $\Phi$가 유한집합이거나 가산집합이면 정렬할 수 있으므로 (1)–(3)이 그대로 성립한다.
:::

:::english
$V$ is a real vector space and $\Phi$ is a set of linear maps from $V$ to $\mathbb{R}$. Separation of points, the topology $\mathcal{T}_{\Phi}$ defined by $\Phi$, well-orderability, convex sets, the set $\operatorname{ext} K$ of extreme points and convex functions are as in their entries.

**Extreme subsets.** Let $K \subseteq V$ be convex. A set $E \subseteq K$ is an **extreme subset** of $K$ if and only if, whenever $y, z \in K$, $t$ is a real number with $0 < t < 1$ and $(1 - t)y + tz \in E$, both $y \in E$ and $z \in E$. We do not require $E$ to be convex. A point $x \in K$ is an extreme point of $K$ if and only if $\{x\}$ is an extreme subset of $K$.

Suppose that $\Phi$ separates points and can be well ordered. Let $\mathcal{T}$ be a topology on $V$ with $\mathcal{T}_{\Phi} \subseteq \mathcal{T}$ and let $K$ be a nonempty convex subset of $V$ that is compact in $\mathcal{T}$. The following hold.

1. (A determined extreme point) There is a function assigning to each nonempty extreme subset $E$ of $K$ that is closed in $\mathcal{T}$ an element of $E \cap \operatorname{ext} K$. It is determined by one well-ordering of $\Phi$. In particular $\operatorname{ext} K \ne \emptyset$.
2. (Maxima of convex functions) If $f : K \to \mathbb{R}$ is convex and continuous for the subspace topology of $\mathcal{T}$, there is $e \in \operatorname{ext} K$ with $f(x) \le f(e)$ for all $x \in K$.
3. (Comparison of topologies) $\mathcal{T}$ and $\mathcal{T}_{\Phi}$ give $K$ the same subspace topology, and $K$ is closed in both.
4. (The countable case) If $\Phi$ is finite or countable, it can be well ordered, so (1)–(3) hold as they stand.
:::

## 직관

다면체 모양의 그릇을 기울여 물을 한쪽으로 모은다고 생각해 봅시다. 한 방향으로 기울이면 물은 면 하나에 모입니다. 다른 방향으로 더 기울이면 그 면의 모서리로, 또 기울이면 꼭짓점으로 갑니다. 각 단계에서 물이 모인 곳은 그릇의 극집합입니다. 그 안의 점은 그릇의 다른 두 점 사이에 끼어 있을 수 없고, 끼어 있다면 그 두 점도 이미 물이 모인 곳에 있습니다.

무한차원에서는 기울일 방향이 유한 개로 끝나지 않습니다. 여기서는 방향들이 정렬되어 있으므로 순서대로 기울이면 됩니다. 그 끝에 남는 점은 첫 방향의 값이 가장 크고, 그런 점 가운데 둘째 방향의 값이 가장 큰 점, 이렇게 사전식으로 정한 점입니다. 콤팩트성은 끝까지 가도 물이 사라지지 않는다는 것을 보장합니다.

점을 가르는 범함수가 모자라면 끝까지 기울여도 점 하나로 모이지 않을 수 있습니다. 그래서 $\Phi$가 점을 가른다는 가정이 있습니다.

## 증명

:::idea
$x$를 값의 목록 $(-\varphi(x))_{\varphi \in \Phi}$로 바꾸어 정렬된 첨자 위의 곱에 넣고, $E$의 상의 사전식 최소점을 취한다.
:::

:::hint
사전식 최소점에 대응하는 점 $x$가 $E$의 두 점 $y$, $z$ 사이에 있다고 하자. 세 점의 값이 처음으로 갈리는 범함수를 본다.
:::

:::proof
극점과 한 점으로 된 극집합이 같은 말이라는 것은 정의를 그대로 옮긴 것이다. $\{x\}$가 극집합이면 $x = (1 - t)y + tz$일 때 $y = z = x$이고, $x$가 극점이면 $y = z$이므로 둘 다 $x$이다.

**(3).** $\Phi$가 점을 가르므로 $\mathcal{T}_{\Phi}$는 하우스도르프이고, 더 섬세한 $\mathcal{T}$도 그렇다. $\mathcal{T}$에서 콤팩트인 $K$는 [[compact-space|열린 덮개와 콤팩트 공간]]의 (7)의 (i)에 의해 $\mathcal{T}_{\Phi}$에서도 콤팩트이다. 따라서 두 위상에서 모두 닫힌집합이다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]의 (2)). $K$의 항등함수는 $\mathcal{T}$의 부분공간 위상에서 $\mathcal{T}_{\Phi}$의 부분공간 위상으로 연속이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (i)에 의해 위상동형사상이다.

**(1).** $\Phi$의 정렬 순서 $\preceq$를 하나 정한다. $\theta : V \to \mathbb{R}^{\Phi}$를 $\theta(x)(\varphi) = -\varphi(x)$로 정하자. $\Phi$가 점을 가르므로 $\theta$는 단사이고, 반노름이 정하는 위상의 (5)의 (iii)에 의해 $\mathcal{T}_{\Phi}$와 점마다 수렴하는 위상에 대하여 연속이다.

$E$가 닫힌 공집합 아닌 극집합이라 하자. (3)에 의해 $E$는 $\mathcal{T}_{\Phi}$에서 콤팩트이므로 $\theta(E)$는 콤팩트이고 닫힌집합이다. $\varphi \in \Phi$는 $K$에서 최댓값과 최솟값을 가지므로([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)) $\theta(E)$는 [[compactness-of-a-product-over-a-well-ordered-set|정렬된 첨자 위의 곱의 콤팩트성]]의 (1)의 구간의 곱에 포함된다. 그 항목의 (2)에 의해 $\theta(E)$의 사전식 최소점이 정확히 하나 있다. 그것이 $\theta(x)$인 $x \in E$를 $E$에 대응시킨다.

$x \in \operatorname{ext} K$임을 보인다. $y, z \in K$, $0 < t < 1$이고 $x = (1 - t)y + tz$라 하자. $E$가 극집합이므로 $y, z \in E$이다. $y \ne x$이거나 $z \ne x$라 하면 $\varphi(y) \ne \varphi(x)$이거나 $\varphi(z) \ne \varphi(x)$인 $\varphi \in \Phi$가 있다. 그 가운데 가장 작은 것을 $\varphi$라 하자. $\varphi$보다 앞의 범함수에서는 세 점의 값이 같으므로, $\theta(x)$가 사전식 최소점이라는 것에서 $\varphi(y) \le \varphi(x)$이고 $\varphi(z) \le \varphi(x)$이다. 그런데 $\varphi(x) = (1 - t)\varphi(y) + t\varphi(z)$이고 $0 < t < 1$이므로 두 부등식은 모두 등식이다. 모순이다. 따라서 $y = z = x$이다.

마지막 문장은 $E = K$인 경우이다.

**(2).** $K$는 콤팩트이고 공집합이 아니므로 $f$는 최댓값 $M$을 갖는다. $E = \{x \in K : f(x) = M\}$은 공집합이 아니고 닫힌집합이다. $y, z \in K$, $0 < t < 1$이고 $(1 - t)y + tz \in E$이면
$$
\begin{aligned}
M &= f\bigl((1 - t)y + tz\bigr) \\
&\le (1 - t)f(y) + tf(z) \le M
\end{aligned}
$$
이므로 $f(y) = f(z) = M$이다. 곧 $E$는 극집합이고 (1)의 점이 구하는 $e$이다.

**(4).** 유한집합과 가산집합은 번호의 순서로 정렬된다.
:::

## 예시와 반례

:::example[정사각형에서 차례로 기울이기]
$V = \mathbb{R}^2$, $K = [0, 1] \times [0, 1]$이고 $\Phi = \{\varphi_1, \varphi_2\}$의 순서가 $\varphi_1(x) = x_1$, $\varphi_2(x) = x_2$라 합시다. $E = K$에서 첫 범함수를 최대로 하면 오른쪽 변이 남고, 둘째 범함수를 최대로 하면 $(1, 1)$이 남습니다. $\varphi_2$ 대신 $-\varphi_2$를 쓰면 $(1, 0)$이 나옵니다.
:::

:::example[볼록이 아닌 극집합]
$K = [-1, 1]$에서 $f(x) = x^2$의 최댓값을 갖는 점 전체는 $\{-1, 1\}$입니다. 이것은 극집합이지만 볼록집합이 아닙니다. (2)의 증명에서 극집합에 볼록이라는 조건을 붙이지 않은 까닭입니다.
:::

:::counterexample[콤팩트가 아닌 닫힌 유계 볼록집합]
$\mathrm{c}_0(\mathbb{N})$의 닫힌 단위 공 $B$에는 극점이 없습니다. $x \in B$이면 $|x(k)| \le \frac{1}{2}$인 $k$가 있고, $x + \frac{1}{2}e_k$와 $x - \frac{1}{2}e_k$가 모두 $B$의 원소이며 $x$가 그 중점입니다. 좌표들은 점을 가르는 가산 개의 범함수이므로, 없는 것은 콤팩트성입니다.
:::

:::counterexample[오목함수의 최댓값]
$K = [-1, 1]$에서 $f(x) = 1 - x^2$의 최댓값은 극점이 아닌 $0$에서만 나옵니다. (2)에서 볼록이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\Phi = \emptyset$이면 이 정리는 무엇을 말하는가?]
공집합이 점을 가르려면 $V = \{0_V\}$이어야 합니다. 이때 $K = \{0_V\}$이고 극점은 $0_V$입니다.
:::

:::check[$\Phi$의 순서를 바꾸면 (1)이 주는 극점이 달라질 수 있는가?]
달라질 수 있습니다. 세 점 $(0, 0)$, $(1, 0)$, $(0, 1)$을 꼭짓점으로 하는 삼각형에서 첫째 좌표를 먼저 최대로 하면 $(1, 0)$, 둘째 좌표를 먼저 최대로 하면 $(0, 1)$이 나옵니다.
:::
