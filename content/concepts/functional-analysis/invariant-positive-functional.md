---
title: 불변인 양의 범함수
title_en: Invariant Positive Functionals
aliases: [양의 범함수, 상태, 변환에 변하지 않는 평균, 콤팩트 거리공간 위의 불변 범함수, 연속함수 공간의 가분성, positive functional, invariant mean on continuous functions, invariant state]
kind: theorem
field: functional-analysis
msc: ["46E15", "37A05", "46A55"]
level: grad
summary: 가분인 콤팩트 거리공간 위의 실수값 연속함수에 값을 하나씩 주되, 양수성과 전체의 값을 지키고 연속 변환에 변하지 않는 선형범함수가 있다. 서로 바꿀 수 있는 연속 변환이 얼마든지 많아도 모두에 변하지 않는 것이 하나 있다.
requires: [markov-kakutani-theorem, krein-milman-theorem, banach-alaoglu-theorem, weak-and-weak-star-topology, locally-convex-topology, norm-preserving-extension-theorem, space-of-bounded-functions-is-banach, separable-normed-space, normed-space, continuous-map, composition-of-continuous-maps, compact-space, continuous-on-compact-is-uniformly-continuous, bounded-linear-operator, well-orderably-separable-space, banach-limit, extreme-point, convex-hull-of-a-set, convex-set, metric-space, open-ball, well-ordering-principle, lp-space-on-a-set, operations-on-countable-sets, hausdorff-space]
proof: full
sources:
  - ref: borzdynski-wisnicki-asymptotic-regularity
    loc: "4절 머리글 (pp.6–7)"
    checked: original
    note: "(3)의 증명이 쓰는 마르코프–가쿠타니 정리의 진술이 있다."
  - ref: karagila-zornian-functional-analysis
    loc: "3.4 An open problem: Banach limits, Definition 41 (pp.18–19)"
    checked: original
    note: "바나흐 극한의 정의이다. '바나흐 극한을 다시 얻기'에서 같은 증명을 유계 실수열의 공간에 쓴다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2.2.4, 2.2.6 (pp.6–7)"
    checked: original
    note: "가분인 C*-대수의 상태공간이 약*위상에서 콤팩트 거리화 가능 공간이라는 보조정리이다. 대수가 가환이면 콤팩트 거리공간 위의 연속함수의 대수이고, 이때가 (2)의 가분인 경우의 복소수 꼴이다. 출처도 선택 공리를 쓰지 않는다."
  - ref: thill-normed-star-algebras
    loc: "(25.7) (p.97), (26.3) (p.100), (26.10), (26.11) (p.102)"
    checked: original
    note: "단위원이 있는 바나흐 *-대수의 양의 범함수가 연속이라는 것, 그 노름이 단위원에서의 값이라는 것, 상태를 포함하는 더 넓은 집합이 약*위상에서 콤팩트라는 것이다. 연속함수의 대수의 경우가 (2)와 겹친다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$Z$가 콤팩트 공간일 때 연속함수 $Z \to \mathbb{R}$ 전체에 고른 노름 $\lVert \cdot \rVert_\infty$를 준 바나흐 공간 $C(Z, \mathbb{R})$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]], 쌍대공간은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 약\*콤팩트와 약\*폐포는 [[weak-and-weak-star-topology|약위상과 약\*위상]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. 값이 $1$인 상수함수를 $\mathbf{1}$로 쓴다.

**양의 범함수.** 선형범함수 $L : C(Z, \mathbb{R}) \to \mathbb{R}$가 **양의 범함수**(positive functional)인 것은 정확히, 모든 점에서 $f(z) \ge 0$인 $f \in C(Z, \mathbb{R})$마다 $L(f) \ge 0$일 때이다. $L(\mathbf{1}) = 1$인 양의 범함수 전체의 집합을 $\mathsf{M}(Z)$로 쓴다.

$Z$는 공집합이 아닌 콤팩트 공간이라 하자. 다음이 성립한다.

1. (가분성) $Z$가 가분인 콤팩트 거리공간이면 $C(Z, \mathbb{R})$는 가분이다.
2. (양의 범함수의 집합) $L \in \mathsf{M}(Z)$이면 모든 $f$에서 $\min f(Z) \le L(f) \le \max f(Z)$이다. 따라서 $L \in C(Z, \mathbb{R})'$이고 $\lVert L \rVert_{\mathrm{op}} = 1$이다. $C(Z, \mathbb{R})$가 정렬 가분이면 $\mathsf{M}(Z)$는 공집합이 아닌 약\*콤팩트 볼록집합이다.
3. (불변인 범함수) $C(Z, \mathbb{R})$가 정렬 가분이고, $\mathcal{S}$가 연속 사상 $Z \to Z$들의 집합이며 모든 $S, T \in \mathcal{S}$에서 $S \circ T = T \circ S$라 하자. 그러면 모든 $T \in \mathcal{S}$와 $f \in C(Z, \mathbb{R})$에서 $L(f \circ T) = L(f)$인 $L \in \mathsf{M}(Z)$가 있다.
4. (불변인 범함수의 극점) (3)의 가정에서 (3)의 조건을 만족하는 $L$ 전체의 집합은 약\*콤팩트 볼록집합이고, 그 극점 전체의 볼록 껍질의 약\*폐포이다.
5. (가분인 경우) $Z$가 공집합이 아닌 가분 콤팩트 거리공간이면 (2), (3), (4)가 정렬 가분에 대한 가정을 따로 두지 않아도 성립한다. 특히 연속 사상 $T : Z \to Z$마다 $L(f \circ T) = L(f)$가 모든 $f$에서 성립하는 $L \in \mathsf{M}(Z)$가 있다.
:::

:::english
For a compact space $Z$, the Banach space $C(Z, \mathbb{R})$ of all continuous functions $Z \to \mathbb{R}$ with the uniform norm $\lVert \cdot \rVert_\infty$, duals, weak-star compactness and closures, separability and well-orderable separability are as in their entries. The constant function with value $1$ is written $\mathbf{1}$.

**Positive functionals.** A linear functional $L : C(Z, \mathbb{R}) \to \mathbb{R}$ is a **positive functional** if and only if $L(f) \ge 0$ for every $f \in C(Z, \mathbb{R})$ with $f(z) \ge 0$ at all points. The set of all positive functionals with $L(\mathbf{1}) = 1$ is written $\mathsf{M}(Z)$.

Let $Z$ be a nonempty compact space. The following hold.

1. (Separability) If $Z$ is a separable compact metric space, then $C(Z, \mathbb{R})$ is separable.
2. (The set of positive functionals) If $L \in \mathsf{M}(Z)$, then $\min f(Z) \le L(f) \le \max f(Z)$ for all $f$. Hence $L \in C(Z, \mathbb{R})'$ and $\lVert L \rVert_{\mathrm{op}} = 1$. If $C(Z, \mathbb{R})$ is well-orderably separable, $\mathsf{M}(Z)$ is a nonempty weak-star compact convex set.
3. (Invariant functionals) Let $C(Z, \mathbb{R})$ be well-orderably separable and let $\mathcal{S}$ be a set of continuous maps $Z \to Z$ with $S \circ T = T \circ S$ for all $S, T \in \mathcal{S}$. Then there is $L \in \mathsf{M}(Z)$ with $L(f \circ T) = L(f)$ for all $T \in \mathcal{S}$ and $f \in C(Z, \mathbb{R})$.
4. (Extreme invariant functionals) Under the assumptions of (3), the set of all $L$ satisfying the condition in (3) is a weak-star compact convex set and is the weak-star closure of the convex hull of its extreme points.
5. (The separable case) If $Z$ is a nonempty separable compact metric space, (2), (3) and (4) hold without assuming well-orderable separability separately. In particular, for every continuous map $T : Z \to Z$ there is $L \in \mathsf{M}(Z)$ with $L(f \circ T) = L(f)$ for all $f$.
:::

## 직관

양의 범함수 $L$은 함수의 평균을 내는 규칙으로 볼 수 있습니다. 한 점에서의 값을 읽는 것도, 여러 점에서의 값을 무게를 주어 더하는 것도, 구간에서 적분하는 것도 모두 그런 규칙입니다. 함수가 $0$ 이상이면 평균도 $0$ 이상이고, 상수함수의 평균은 그 상수입니다.

공간의 점들을 $T$로 옮기면 평균 내는 규칙도 옮겨집니다. 옮겨도 그대로인 규칙이 있을까요? 점 하나를 골라 그 궤도를 따라 $n$번까지의 값을 평균 내면 $T$로 거의 변하지 않습니다. $n$을 키운 극한이 구하는 것인데, 모든 함수에서 한꺼번에 수렴하게 하려면 콤팩트성이 필요합니다.

규칙 전체의 집합은 약\*위상에서 콤팩트인 볼록집합이고, $T$는 이 집합을 자신으로 보내는 아핀 사상이 됩니다. 그러면 마르코프–가쿠타니 정리가 고정점을 줍니다.

## 증명

:::idea
$\mathsf{M}(Z)$는 약\*콤팩트 볼록집합이고, $T \in \mathcal{S}$마다 $L$을 $L(f \circ T)$를 값으로 하는 범함수로 보내는 사상은 그 위의 연속 아핀 사상이다. 공통 고정점을 구한다.
:::

:::hint
(1)에서는 $1/n$-공 유한 개로 공간을 덮고, 그 공마다 하나씩 둔 산 모양의 함수로 $f$를 어림한다.
:::

:::proof
**(1).** $d$를 $Z$의 거리, $(z_k)$를 $Z$의 조밀한 수열이라 하자. 자연수 $n$에 대하여 공 $B(z_k, 1/n)$들이 콤팩트인 $Z$를 덮으므로, 처음 $N$개가 $Z$를 덮는 자연수 $N$이 있다. 가장 작은 것을 $N_n$이라 하자. $1 \le k \le N_n$에서
$$
\begin{aligned}
&h_{n,k}(z) = \max\bigl\{0, \tfrac{1}{n} - d(z, z_k)\bigr\}, \\
&u_{n,k} = h_{n,k} \Big/ \sum_{i=1}^{N_n} h_{n,i}
\end{aligned}
$$
로 둔다. 분모는 모든 점에서 양수이므로 $u_{n,k}$는 연속이고, $0$ 이상이며 $k$에 대한 합은 $1$이다. $f \in C(Z, \mathbb{R})$이고 $\varepsilon > 0$이라 하자. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해 자연수 $n$이 있어 $d(z, w) < 1/n$이면 $|f(z) - f(w)| < \varepsilon$이다. $u_{n,k}(z) \ne 0$이면 $d(z, z_k) < 1/n$이므로
$$
\begin{aligned}
&\Bigl| f(z) - \sum_{k=1}^{N_n} f(z_k) u_{n,k}(z) \Bigr| \\
&\quad \le \sum_{k=1}^{N_n} |f(z) - f(z_k)|\, u_{n,k}(z) < \varepsilon
\end{aligned}
$$
이다. $u_{n,k}$들을 $n$과 $k$의 순서로 한 줄로 늘어놓으면 가분 거리공간과 가분 노름공간의 (7)의 가정이 성립한다.

**(2).** $m = \min f(Z)$, $M = \max f(Z)$라 하면 $f - m\mathbf{1}$과 $M\mathbf{1} - f$는 모든 점에서 $0$ 이상이므로 $m \le L(f) \le M$이다. 따라서 $|L(f)| \le \lVert f \rVert_\infty$이고 $L(\mathbf{1}) = 1$이므로 $\lVert L \rVert_{\mathrm{op}} = 1$이다. $z \in Z$이면 $f$를 $f(z)$로 보내는 범함수가 $\mathsf{M}(Z)$의 원소이므로 공집합이 아니다. $\mathsf{M}(Z)$는 $L(f) \ge 0$($f$는 모든 점에서 $0$ 이상)과 $L(\mathbf{1}) = 1$이라는 조건들로 정해지므로 볼록이고 약\*닫힌집합이며 유계이다. $C(Z, \mathbb{R})$가 정렬 가분이면 [[banach-alaoglu-theorem|바나흐–알라오글루 정리]]의 (3)의 (i)에 의해 약\*콤팩트이다.

**(3).** $T \in \mathcal{S}$에 대하여 $C_T f = f \circ T$라 하면 $C_T$는 $C(Z, \mathbb{R})$의 유계 작용소이다. $L$을 $L \circ C_T$로 보내는 사상 $A_T$는 약위상과 약\*위상의 (4)의 (i)에 의해 약\*연속이고 선형이다. $f$가 모든 점에서 $0$ 이상이면 $f \circ T$도 그렇고 $\mathbf{1} \circ T = \mathbf{1}$이므로 $A_T$는 $\mathsf{M}(Z)$를 $\mathsf{M}(Z)$로 보낸다. $S, T \in \mathcal{S}$이면
$$
\begin{aligned}
(A_S A_T L)(f) &= L(f \circ S \circ T) \\
&= L(f \circ T \circ S) \\
&= (A_T A_S L)(f)
\end{aligned}
$$
이다. 약\*위상을 준 $C(Z, \mathbb{R})'$은 하우스도르프인 국소볼록공간이므로 [[markov-kakutani-theorem|마르코프–가쿠타니 고정점 정리]]의 (1)에 의해 모든 $T \in \mathcal{S}$에서 $A_T L = L$인 $L \in \mathsf{M}(Z)$가 있다.

**(4).** 마르코프–가쿠타니 고정점 정리의 (2)에 의해 약\*콤팩트 볼록집합이다. [[krein-milman-theorem|크레인–밀만 정리]]의 (2)의 (i)을 쓴다.

**(5).** (1)에 의해 $C(Z, \mathbb{R})$는 가분이고, 정렬 가분 공간의 (1)의 (i)에 의해 정렬 가분이다. 마지막 문장은 $\mathcal{S} = \{T\}$인 경우이다.
:::

## 예시와 반례

:::example[원의 회전]
$Z = \{z \in \mathbb{C} : |z| = 1\}$이면 회전들은 서로 바꿀 수 있습니다. 모든 회전에 변하지 않는 범함수의 하나는 $L(f) = \int_0^1 f(e^{2\pi i t})\,dt$입니다. $t$를 옮겨도 한 주기 위의 적분이 변하지 않기 때문입니다.
:::

:::example[고정점이 있는 사상]
$Z = [0, 1]$이고 $T(z) = z^2$이면 $T$가 고정하는 두 점 $0$과 $1$에서의 값을 섞은 $L(f) = (1 - t)f(0) + tf(1)$($0 \le t \le 1$)이 모두 불변입니다. 불변인 범함수는 하나로 정해지지 않을 수 있습니다.
:::

:::example[바나흐 극한을 다시 얻기]
$\mathbb{R}$을 정렬할 수 있다고 합시다. 유계 실수열의 공간 $\ell^\infty(\mathbb{N})$은 정렬 가분입니다. 양수성을 지키고 $\mathbf{1}$에서 $1$인 선형범함수 전체에 (2)와 (3)의 증명을 그대로 쓰고, $C_T$ 자리에 수열을 한 칸 당기는 작용소를 넣으면 [[banach-limit|바나흐 극한]]이 하나 나옵니다.
:::

:::counterexample[서로 바꿀 수 없는 사상들]
$Z = \{0, 1\}$에서 $S$는 늘 $0$, $T$는 늘 $1$을 값으로 한다고 합시다. $S$에 불변이면 $L(f) = L(f \circ S) = f(0)$이고 $T$에 불변이면 $L(f) = f(1)$이므로 둘 다에 불변인 $L$은 없습니다.
:::

## 확인 질문

:::check[$Z$가 한 점이면 $\mathsf{M}(Z)$의 원소는 몇 개인가?]
하나입니다. 연속함수는 모두 $\mathbf{1}$의 상수배이므로 $L(\mathbf{1}) = 1$에서 $L$이 정해집니다.
:::

:::check[(3)에서 $T$가 전단사라는 가정이 필요한가?]
필요하지 않습니다. $f \circ T$가 연속이고 $T$들이 서로 바꿀 수 있다는 것만 썼습니다.
:::
