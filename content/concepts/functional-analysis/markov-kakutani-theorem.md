---
title: 마르코프–가쿠타니 고정점 정리
title_en: Markov–Kakutani Fixed Point Theorem
aliases: [아핀 사상들의 공통 고정점, 서로 바꿀 수 있는 사상들의 공통 고정점, 마르코프-카쿠타니 정리, Markov–Kakutani theorem, common fixed point of commuting affine maps]
kind: theorem
field: functional-analysis
msc: ["47H10", "46A55", "37C25"]
level: grad
summary: 하우스도르프 국소볼록공간의 공집합이 아닌 콤팩트 볼록집합을 자신으로 보내는 연속 아핀 사상들이 서로 바꿀 수 있으면, 모두가 함께 고정하는 점이 있다. 사상은 얼마든지 많아도 되고, 정렬이나 선택에 관한 가정이 없다.
requires: [locally-convex-topology, convex-set, convex-hull-of-a-set, vector-space, hausdorff-space, compact-space, compact-subset-of-hausdorff-is-closed, closed-subset-of-compact, continuous-image-of-compact, extreme-value-theorem-for-compact-spaces, continuous-map, sublinear-functional-and-seminorm, composition-of-continuous-maps]
proof: full
sources:
  - ref: borzdynski-wisnicki-asymptotic-regularity
    loc: "4절 머리글 (pp.6–7)"
    checked: original
    note: "하우스도르프 선형위상공간에서 (1)의 진술과, 공통 고정점 전체가 콤팩트 볼록집합이라는 (2)의 진술이 증명 없이 있다. 이 항목은 국소볼록공간에서 반노름을 써서 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
국소볼록공간은 [[locally-convex-topology|반노름이 정하는 위상]], 볼록집합은 [[convex-set|볼록집합]], 콤팩트는 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. $V$는 스칼라가 $\mathbb{R}$인 국소볼록공간이고 하우스도르프이며, $K$는 $V$의 공집합이 아닌 콤팩트 볼록집합이다.

**아핀 사상.** 사상 $T : K \to K$가 **아핀**(affine)이라는 것은 정확히 모든 $x, y \in K$와 $0 \le t \le 1$인 모든 실수 $t$에서
$$
T\bigl((1 - t)x + ty\bigr) = (1 - t)Tx + tTy
$$
일 때이다. 사상들의 집합 $\mathcal{S}$의 원소들이 **서로 바꿀 수 있다**(commute)는 것은 정확히 모든 $S, T \in \mathcal{S}$에서 $S \circ T = T \circ S$일 때이다.

$\mathcal{S}$가 $K$에서 $K$로의 연속인 아핀 사상들의 집합이고 그 원소들이 서로 바꿀 수 있다고 하자. $\mathcal{S}$는 공집합이어도 되고 무한집합이어도 된다. 다음이 성립한다.

1. (**마르코프–가쿠타니 고정점 정리**) 모든 $T \in \mathcal{S}$에서 $Tx = x$인 $x \in K$가 있다.
2. (고정점 전체) 모든 $T \in \mathcal{S}$에서 $Tx = x$인 $x \in K$ 전체의 집합은 공집합이 아닌 콤팩트 볼록집합이다.
3. (평균의 상) 자연수 $n$과 $T \in \mathcal{S}$에 대하여 $T^{(n)}x = \frac{1}{n} \sum_{j=0}^{n-1} T^j x$라 하면, (2)의 집합은 모든 $T \in \mathcal{S}$와 $n$에 대한 $T^{(n)}(K)$들과 $K$의 교집합이다.
:::

:::english
Locally convex spaces, convex sets and compactness are as in their entries. $V$ is a Hausdorff locally convex space over $\mathbb{R}$ and $K$ is a nonempty compact convex subset of $V$.

**Affine maps.** A map $T : K \to K$ is **affine** if and only if
$$
T\bigl((1 - t)x + ty\bigr) = (1 - t)Tx + tTy
$$
for all $x, y \in K$ and all real $t$ with $0 \le t \le 1$. The elements of a set $\mathcal{S}$ of maps **commute** if and only if $S \circ T = T \circ S$ for all $S, T \in \mathcal{S}$.

Let $\mathcal{S}$ be a set of continuous affine maps from $K$ to $K$ whose elements commute. $\mathcal{S}$ may be empty or infinite. The following hold.

1. (**Markov–Kakutani fixed point theorem**) There is $x \in K$ with $Tx = x$ for all $T \in \mathcal{S}$.
2. (The set of fixed points) The set of all $x \in K$ with $Tx = x$ for all $T \in \mathcal{S}$ is a nonempty compact convex set.
3. (Images of averages) For a natural number $n$ and $T \in \mathcal{S}$ put $T^{(n)}x = \frac{1}{n} \sum_{j=0}^{n-1} T^j x$. The set in (2) is the intersection of $K$ with the sets $T^{(n)}(K)$ for all $T \in \mathcal{S}$ and all $n$.
:::

## 직관

사상 $T$를 되풀이하며 한 점이 지나간 자리를 기록하고, 처음 $n$개 자리의 평균을 냅니다. 평균에 $T$를 한 번 더 쓰면 첫 자리가 빠지고 새 자리가 하나 들어올 뿐, 나머지는 그대로입니다. $n$이 크면 평균은 거의 움직이지 않습니다. $K$가 유계이므로 빠지고 들어오는 자리의 차이에 한계가 있기 때문입니다.

거의 움직이지 않는 점들에서 정말 움직이지 않는 점을 얻으려면 극한이 필요하고, 콤팩트성이 그 일을 합니다. 이 증명은 점의 열을 골라 극한을 취하는 대신, 평균으로 얻는 점 전체의 집합들을 겹칩니다. 그래서 어떤 점도 미리 고르지 않습니다.

사상이 여럿이어도 서로 바꿀 수 있으면 평균 내는 일도 서로 바꿀 수 있습니다. 두 사상의 평균을 차례로 내면 결과는 두 집합에 모두 들어갑니다. 유한 개씩은 늘 겹치므로 콤팩트성에 의해 전부가 겹칩니다.

## 증명

:::idea
$T^{(n)}(K)$들이 공집합이 아닌 콤팩트 집합이고 유한 개씩 공통점을 가짐을 보인다. 전체의 공통점은 모든 $T$가 고정한다.
:::

:::hint
$x = T^{(n)}y$이면 $Tx - x$는 $y$와 $T^n y$로 어떻게 쓰이는가?
:::

:::proof
$K$가 볼록이므로 $T^{(n)}x \in K$이다. $T$가 연속인 아핀 사상이면 $T^j$와 $T^{(n)}$도 $K$에서 $K$로의 연속인 아핀 사상이다. 아핀 사상은 유한 개의 점의 볼록 결합을 보존하므로 $S, T \in \mathcal{S}$와 자연수 $m$, $n$에서
$$
\begin{aligned}
&S^{(m)} T^{(n)} x \\
&\quad = \frac{1}{mn} \sum_{i=0}^{m-1} \sum_{j=0}^{n-1} S^i T^j x \\
&\quad = T^{(n)} S^{(m)} x
\end{aligned}
$$
이다.

**공통점.** $\mathcal{G} = \{T^{(n)}(K) : T \in \mathcal{S},\ n \in \mathbb{N}\}$의 원소는 콤팩트 집합의 연속 상이므로 콤팩트이고, $V$가 하우스도르프이므로 닫힌집합이다. $T_1, \dots, T_m \in \mathcal{S}$이고 $n_1, \dots, n_m \in \mathbb{N}$이면 위의 등식으로 순서를 바꾸어
$$
\begin{aligned}
\emptyset &\ne T_1^{(n_1)} T_2^{(n_2)} \cdots T_m^{(n_m)}(K) \\
&\subseteq \bigcap_{i=1}^{m} T_i^{(n_i)}(K)
\end{aligned}
$$
를 얻는다. $\mathcal{G}$의 모든 원소와 $K$의 공통점이 없다고 하자. 그러면 $\mathcal{G}$의 원소의 여집합들이 콤팩트인 $K$를 덮으므로 그 가운데 유한 개가 덮는다. $K \ne \emptyset$이므로 그 유한 개는 하나 이상이고, 대응하는 유한 개의 $T_i^{(n_i)}(K)$의 교집합이 공집합이 되어 모순이다. 따라서 $\mathcal{G}$의 모든 원소와 $K$에 드는 점이 있다.

**(3)과 (1).** $x$가 그런 공통점이고 $T \in \mathcal{S}$라 하자. $p$를 $V$의 위상을 정하는 반노름의 하나라 하면 $p$는 연속이므로 콤팩트 집합 $K$에서 최댓값 $M$을 갖는다. $n$이 자연수이면 $x = T^{(n)}y$인 $y \in K$가 있고
$$
\begin{aligned}
p(Tx - x) &= p\Bigl( \frac{1}{n}(T^n y - y) \Bigr) \\
&\le \frac{2M}{n}
\end{aligned}
$$
이다. $n$은 아무 자연수이므로 $p(Tx - x) = 0$이다. $V$가 하우스도르프이므로 반노름들이 점을 가르고, 따라서 $Tx = x$이다. 거꾸로 모든 $T \in \mathcal{S}$가 $x \in K$를 고정하면 $x = T^{(n)}x \in T^{(n)}(K)$이다.

**(2).** (1)에 의해 공집합이 아니고, (3)에 의해 $K$의 닫힌 부분집합이므로 콤팩트이다. $Tx = x$이고 $Ty = y$이면 $T((1 - t)x + ty) = (1 - t)x + ty$이므로 볼록이다.
:::

## 예시와 반례

:::example[원판의 회전]
$\mathbb{R}^2$의 닫힌 단위 원판 $K$에서 원점을 중심으로 한 회전 전체는 서로 바꿀 수 있는 연속 아핀 사상들의 무한집합입니다. 공통 고정점은 원점 하나입니다. 반 바퀴 회전 $T$에서는 $T^{(2)}x = \frac{1}{2}(x - x) = 0$이므로 $T^{(2)}(K) = \{0\}$입니다.
:::

:::counterexample[서로 바꿀 수 없는 사상]
$K = [0, 1]$에서 값이 늘 $0$인 사상과 값이 늘 $1$인 사상은 연속이고 아핀이지만 공통 고정점이 없습니다. 두 합성은 각각 값이 늘 $0$과 늘 $1$이므로 서로 바꿀 수 없습니다.
:::

:::counterexample[콤팩트가 아니거나 볼록이 아닌 집합]
$K = \mathbb{R}$에서 $Tx = x + 1$은 연속이고 아핀이지만 고정점이 없습니다. 원 $\{x \in \mathbb{R}^2 : x_1^2 + x_2^2 = 1\}$은 콤팩트이지만 볼록이 아니고, 반 바퀴 회전은 그 위에 고정점이 없습니다.
:::

## 확인 질문

:::check[$\mathcal{S} = \emptyset$이면 정리는 무엇을 말하는가?]
조건이 없으므로 $K$의 모든 점이 공통 고정점입니다. $K$가 공집합이 아니라는 가정만 쓰입니다.
:::

:::check[증명에서 $y$는 $n$마다 다른데, 왜 고르는 일이 문제가 되지 않는가?]
$n$을 하나 정할 때마다 부등식 $p(Tx - x) \le 2M/n$을 얻고, 이 부등식에는 $y$가 남지 않기 때문입니다. $n$마다 $y$를 한꺼번에 정한 수열은 쓰지 않습니다.
:::
