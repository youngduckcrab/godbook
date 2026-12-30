---
title: ℝᴺ 안의 매끄러운 다양체
title_en: "Smooth Manifolds in Euclidean Space"
aliases: ["매끄러운 다양체", "펴는 미분동형", "다양체의 곱", "smooth manifold", "embedded submanifold"]
kind: definition
field: low-dimensional-topology
msc: ["57R40", "58A05"]
level: undergrad
summary: "ℝᴺ 의 부분집합이 점마다 그 둘레의 공간을 매끄럽게 구부려 m차원 좌표 부분공간으로 펼 수 있을 때 m차원 매끄러운 다양체라 한다. 0차원과 N차원의 경우, 열린 부분집합, 곱, 미분동형으로 옮긴 것, 국소 경로연결을 진술한다."
requires: [smooth-map-on-a-subset, euclidean-metric-on-rn, subspace-topology, subspace, rn-identifications-and-concatenation, path-connected-space, locally-path-connected-space, diffeomorphism-of-open-sets, topological-space, heine-borel-in-rn, compact-space, convex-set]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Definition 2.1, p. 41; 2.1, p. 41–42; Lemma 2.3, p. 43; 2.10, p. 62"
    checked: original
    note: "출처의 정의는 점마다 M 에서 열린 근방이 ℝᵏ 의 열린집합과 미분동형이라는 것이고, Lemma 2.3 이 둘레의 공간까지 펴는 미분동형을 준다. 이 항목은 Lemma 2.3 의 꼴을 정의로 삼는다. 그래서 m = 0 에서 ℝ⁰ 을 쓰지 않는다. 0차원 다양체가 고립점의 집합이고 콤팩트이면 유한하다는 것, 열린집합, 곱은 출처 p. 41–42 의 예이다. 다양체의 열린 부분집합이 같은 차원의 다양체라는 것((2))도 p. 42 에 있고, 공집합을 모든 차원의 다양체로 보는 약속은 p. 62 에 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $N$, $N'$은 자연수이고 $m$, $\ell$은 $0$ 이상인 정수이며, $\mathbb{R}^N$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 [[subspace-topology|부분공간위상]]을 준다. $m \le N$일 때
$$
\begin{aligned}
&E_m^N = \{y \in \mathbb{R}^N : \\
&\quad m < j \le N \text{인 모든 } j \text{에서 } y_j = 0\}
\end{aligned}
$$
으로 쓴다. $E_N^N = \mathbb{R}^N$이고 $E_0^N = \{0_{\mathbb{R}^N}\}$이며, $E_m^N$은 차원이 $m$인 [[subspace|부분공간]]이다. 아래에서 $M \subseteq \mathbb{R}^N$이다.

**펴는 미분동형.** $m \le N$이고 $W$, $W'$이 $\mathbb{R}^N$의 열린집합이며 $\Phi : W \to W'$이 매끄러운 미분동형이라 하자. $\Phi(W \cap M) = W' \cap E_m^N$이면 $\Phi$를 $M$을 $m$차원으로 **펴는 미분동형**이라 하고, $p \in W \cap M$이면 $p$에서 펴는 미분동형이라 한다.

**매끄러운 다양체.** $M$이 $\mathbb{R}^N$ 안의 **$m$차원 매끄러운 다양체**(smooth manifold of dimension $m$)라는 것은 정확히, 모든 $p \in M$에 대하여 $m \le N$이고 $p$에서 $M$을 $m$차원으로 펴는 미분동형이 있을 때이다. 짧게 $m$차원 다양체라고도 한다. 따라서 공집합은 모든 $m$에서 $m$차원 다양체이고, 공집합이 아닌 $m$차원 다양체가 $\mathbb{R}^N$ 안에 있으면 $m \le N$이다.

다음이 성립한다. (3)에서 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다.

1. (양 끝의 차원)
   - (i) $M$이 $N$차원 다양체인 것은 정확히 $M$이 $\mathbb{R}^N$의 열린집합일 때이다.
   - (ii) $M$이 $0$차원 다양체인 것은 정확히 모든 $p \in M$에 대하여 $W \cap M = \{p\}$인 열린집합 $W \subseteq \mathbb{R}^N$이 있을 때이다. 특히 유한집합은 $0$차원 다양체이고, 콤팩트인 $0$차원 다양체는 유한집합이다.
2. (열린 부분집합과 국소성) $M$이 $m$차원 다양체이고 $M'$이 $M$에서 열린집합이면 $M'$은 $m$차원 다양체이다. 거꾸로 모든 $p \in M$에 대하여 $p$를 품고 $M$에서 열려 있으며 $m$차원 다양체인 $M_p \subseteq M$이 있으면 $M$은 $m$차원 다양체이다.
3. (곱) $M \subseteq \mathbb{R}^N$과 $L \subseteq \mathbb{R}^{N'}$에 대하여
   $$
   \begin{aligned}
   &M \frown L = \{x \frown y : \\
   &\quad x \in M,\ y \in L\} \subseteq \mathbb{R}^{N+N'}
   \end{aligned}
   $$
   으로 쓴다. $M$이 $m$차원 다양체이고 $L$이 $\ell$차원 다양체이면 $M \frown L$은 $m + \ell$차원 다양체이다. 특히 $\{x \frown 0_{\mathbb{R}^{N'}} : x \in M\} \subseteq \mathbb{R}^{N+N'}$은 $m$차원 다양체이다.
4. (미분동형으로 옮기기) $O$, $O'$이 $\mathbb{R}^N$의 열린집합이고 $\Psi : O \to O'$이 매끄러운 미분동형이며 $M \subseteq O$가 $m$차원 다양체이면 $\Psi(M)$은 $m$차원 다양체이다.
5. (국소 경로연결) $M$이 $m$차원 다양체이고 $p \in M$이며 $O \subseteq \mathbb{R}^N$이 $p$를 품는 열린집합이면, $p$를 품고 $M$에서 열려 있으며 $O$에 포함되는 [[path-connected-space|경로연결]] 집합이 있다. 따라서 $M$은 [[locally-path-connected-space|국소 경로연결공간]]이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ and, for $0 \le m \le N$, let $E_m^N$ be the $m$-dimensional subspace of all $y \in \mathbb{R}^N$ with $y_j = 0$ for $m < j \le N$. A smooth diffeomorphism $\Phi : W \to W'$ between open subsets of $\mathbb{R}^N$ **flattens** $M$ to dimension $m$ if $\Phi(W \cap M) = W' \cap E_m^N$; it flattens $M$ at $p$ if $p \in W \cap M$. $M$ is a **smooth manifold of dimension $m$** in $\mathbb{R}^N$ if for every $p \in M$ we have $m \le N$ and some $\Phi$ flattens $M$ to dimension $m$ at $p$. Hence the empty set is a manifold of every dimension $m$, and a nonempty $m$-dimensional manifold in $\mathbb{R}^N$ has $m \le N$.

1. (Extreme dimensions) (i) $M$ is an $N$-dimensional manifold exactly when it is open in $\mathbb{R}^N$. (ii) $M$ is a $0$-dimensional manifold exactly when every $p \in M$ has an open $W \subseteq \mathbb{R}^N$ with $W \cap M = \{p\}$. Finite sets are $0$-dimensional manifolds, and compact $0$-dimensional manifolds are finite.
2. (Open subsets and locality) A relatively open subset of an $m$-dimensional manifold is an $m$-dimensional manifold. Conversely, if every point of $M$ lies in a relatively open subset of $M$ that is an $m$-dimensional manifold, then so is $M$.
3. (Products) Write $M \frown L = \{x \frown y : x \in M, y \in L\} \subseteq \mathbb{R}^{N+N'}$. If $M$ and $L$ are manifolds of dimensions $m$ and $\ell$, then $M \frown L$ is one of dimension $m + \ell$. In particular $\{x \frown 0 : x \in M\}$ is an $m$-dimensional manifold in $\mathbb{R}^{N+N'}$.
4. (Transport) If $\Psi : O \to O'$ is a smooth diffeomorphism of open subsets of $\mathbb{R}^N$ and $M \subseteq O$ is an $m$-dimensional manifold, then so is $\Psi(M)$.
5. (Local path-connectedness) If $M$ is an $m$-dimensional manifold, $p \in M$ and $O$ is open in $\mathbb{R}^N$ with $p \in O$, then some path-connected relatively open subset of $M$ contains $p$ and lies in $O$. So $M$ is locally path-connected.
:::

## 직관

매끄러운 다양체는 어느 점의 둘레를 보아도, 둘레의 공간을 매끄럽게 구부려서 평평한 좌표 부분공간으로 펼 수 있는 집합입니다. 집합 $M$만 펴는 것이 아니라 $M$을 담은 공간의 열린집합 $W$를 통째로 옮긴다는 점이 중요합니다. 그래서 $M$이 둘레의 공간 안에 놓인 모양까지 정돈됩니다. 두 직선이 서로 가로지르는 점의 둘레는 이렇게 펼 수 없습니다.

차원 $m$은 펴고 난 뒤에 남는 좌표의 개수입니다. 정의가 점마다의 조건이므로 다양체는 여러 조각으로 떨어져 있어도 되고, 끝없이 뻗어도 되고, 비어 있어도 됩니다. $m = 0$이면 한 점만 남으므로 따로 떨어진 점들의 집합이 되고, $m = N$이면 아무 좌표도 지우지 않으므로 열린집합이 됩니다.

## 증명

:::idea
모두 펴는 미분동형을 하나 잡아 줄이거나, 다른 미분동형과 합성하거나, 나란히 붙이는 것이다. 곱에서는 남는 좌표가 두 토막으로 나뉘어 나타나므로 좌표의 순서를 한 번 바꾼다. (5)는 편 쪽에서 공과 부분공간의 교집합이 볼록하다는 것을 쓴다.
:::

:::hint
열린집합 $O$로 정의역을 줄일 때, $\Phi$가 단사이므로 $\Phi(W \cap O \cap M) = \Phi(W \cap O) \cap \Phi(W \cap M)$이다. 이것으로 줄인 사상도 $M$을 편다는 것을 보라.
:::

:::proof
**줄이기.** $\Phi : W \to W'$이 $M$을 $m$차원으로 펴고 $O \subseteq \mathbb{R}^N$이 열린집합이라 하자. [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (3)의 (iv)와 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (ii)에 의해 $W'' = \Phi(W \cap O)$는 열린집합이고 $\Phi$를 줄인 $W \cap O \to W''$은 매끄러운 미분동형이다. $\Phi$가 단사이므로
$$
\begin{aligned}
&\Phi(W \cap O \cap M) \\
&= \Phi(W \cap O) \cap \Phi(W \cap M) \\
&= W'' \cap E_m^N
\end{aligned}
$$
이다($W'' \subseteq W'$). 따라서 줄인 사상도 $M$을 $m$차원으로 편다.

**(1).** (i) $M$이 $N$차원 다양체이고 $p \in M$이며 $\Phi : W \to W'$이 $p$에서 $M$을 $N$차원으로 펴면, $\Phi(W \cap M) = W' = \Phi(W)$이므로 $W \subseteq M$이다. [[topological-space|위상공간]]의 (3)에 의해 $M$은 열린집합이다. 거꾸로 $M$이 열린집합이면 모든 $p \in M$에서 항등사상 $M \to M$이 $M$을 $N$차원으로 편다.

(ii) $\Phi : W \to W'$이 $p$에서 $M$을 $0$차원으로 펴면 $\Phi(W \cap M) = W' \cap \{0_{\mathbb{R}^N}\}$은 원소가 많아야 하나이고 $\Phi(p)$를 품으므로 $W \cap M = \{p\}$이다. 거꾸로 $W \cap M = \{p\}$인 열린집합 $W$가 있으면, $x$에서의 값이 $x - p$인 사상 $W \to \{x - p : x \in W\}$는 열린집합 사이의 매끄러운 미분동형이고 $W \cap M$을 $\{0_{\mathbb{R}^N}\}$으로 보내므로 $M$을 $0$차원으로 편다. $M$이 유한집합이면 $p \in M$에서 $W = \mathbb{R}^N - (M - \{p\})$로 둔다. $M - \{p\}$는 유한집합이므로 콤팩트이고 닫혀 있다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). $M$이 콤팩트인 $0$차원 다양체이면, $W \cap M$이 한 점 집합인 열린집합 $W$ 전체의 족이 $M$을 덮고, [[compact-space|콤팩트 공간]]의 (3)에 의해 그 가운데 유한 개가 $M$을 덮으므로 $M$은 한 점 집합 유한 개의 합집합이다.

**(2).** $M' = O \cap M$인 열린집합 $O$가 있다. $p \in M'$에서 $M$을 펴는 $\Phi : W \to W'$을 $W \cap O$로 줄이면 $W \cap O \cap M' = W \cap O \cap M$이므로 줄인 사상은 $M'$을 편다. 거꾸로 $M_p = O \cap M$인 열린집합 $O$가 있고 $\Phi : W \to W'$이 $p$에서 $M_p$를 펴면, $\Phi$를 $W \cap O$로 줄인 것은 $M_p$를 펴고 $W \cap O \cap M_p = W \cap O \cap M$이므로 $M$을 편다.

**(3).** $p \in M$, $q \in L$이라 하고 $\Phi : W \to W'$이 $p$에서 $M$을 $m$차원으로, $\Psi : V \to V'$이 $q$에서 $L$을 $\ell$차원으로 편다고 하자. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (v)에 의해 $W \frown V$와 $W' \frown V'$은 $\mathbb{R}^{N+N'}$의 열린집합이다. $x \frown y$에서의 값이 $\Phi(x) \frown \Psi(y)$인 사상 $W \frown V \to W' \frown V'$은 전단사이고, $x \frown y$를 $x$와 $y$로 보내는 두 사상이 선형사상의 제한이므로 부분집합 위의 매끄러운 사상의 (3), (5)에 의해 매끄럽다. 역함수도 같은 꼴이므로 이것은 매끄러운 미분동형이다. 이 사상은 $(W \frown V) \cap (M \frown L) = (W \cap M) \frown (V \cap L)$을
$$
\begin{aligned}
&\{z \in W' \frown V' : \\
&\quad m < j \le N \text{이거나} \\
&\quad N + \ell < j \le N + N' \text{이면 } z_j = 0\}
\end{aligned}
$$
으로 보낸다. 좌표의 순서를 바꾸는 선형사상 가운데 $1, \dots, m$번째와 $N + 1, \dots, N + \ell$번째 좌표를 차례로 앞의 $m + \ell$개 자리로, 나머지 좌표를 뒤로 보내는 것을 $S$라 하자. $S$는 가역이므로 매끄러운 미분동형이고, 위의 집합을 $S(W' \frown V') \cap E_{m+\ell}^{N+N'}$으로 보낸다. 합성이 $p \frown q$에서 $M \frown L$을 $m + \ell$차원으로 편다. 마지막 문장은 (1)의 (ii)에 의해 $0$차원 다양체인 $L = \{0_{\mathbb{R}^{N'}}\}$에 쓴 것이다.

**(4).** $q \in \Psi(M)$이고 $p \in M$이 $\Psi(p) = q$인 점이라 하자. $p$에서 $M$을 펴는 사상을 $O$로 줄여 $\Phi : W \to W'$, $W \subseteq O$라 한다. $\Psi(W)$는 열린집합이고 $x$에서의 값이 $\Phi(\Psi^{-1}(x))$인 사상 $\Psi(W) \to W'$은 매끄러운 미분동형이다. $\Psi$가 단사이므로 $\Psi(W) \cap \Psi(M) = \Psi(W \cap M)$이고, 이 집합의 상은 $\Phi(W \cap M) = W' \cap E_m^N$이다.

**(5).** $p$에서 $M$을 펴는 사상을 $O$로 줄여 $\Phi : W \to W'$, $W \subseteq O$라 하자. $W'$은 $\Phi(p)$를 품는 열린집합이므로 $B = B(\Phi(p), r) \subseteq W'$인 $r > 0$이 있다. $M_0 = \Phi^{-1}(B \cap E_m^N)$으로 두면 $M_0 = \Phi^{-1}(B) \cap M$이고 $\Phi^{-1}(B)$는 열린집합이므로 $M_0$는 $M$에서 열려 있고, $p \in M_0 \subseteq O$이다. $x, x' \in M_0$이면 [[convex-set|볼록집합]]의 (2), (3)에 의해 $B \cap E_m^N$이 볼록하므로, $0 \le t \le 1$에서의 값이 $\Phi^{-1}\bigl((1 - t)\Phi(x) + t\Phi(x')\bigr)$인 함수는 $x$에서 $x'$으로 가는 연속 경로이고 상이 $M_0$에 든다. 따라서 $M_0$는 경로연결이다. $p$를 품고 $M$에서 열린집합은 모두 $O \cap M$ 꼴이므로 $M$은 국소 경로연결공간이다.
:::

## 예시와 반례

:::example[포물선]
$M = \{x \in \mathbb{R}^2 : x_2 = x_1^2\}$이라 합시다. $\Phi(x) = (x_1, x_2 - x_1^2)$으로 정한 $\Phi : \mathbb{R}^2 \to \mathbb{R}^2$는 성분이 다항식이고, 역함수의 $y$에서의 값은 $(y_1, y_2 + y_1^2)$이므로 매끄러운 미분동형입니다. $\Phi(M) = \{y \in \mathbb{R}^2 : y_2 = 0\} = E_1^2$이므로 $\Phi$ 하나가 $M$의 모든 점에서 $M$을 $1$차원으로 폅니다. $M$은 $1$차원 다양체입니다.
:::

:::counterexample[닫힌 선분]
$M = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$은 어떤 $m$에 대해서도 $m$차원 다양체가 아닙니다. $\mathbb{R}^1$ 안이므로 $m$은 $0$이나 $1$입니다. $M$은 $\mathbb{R}^1$의 열린집합이 아니므로 (1)의 (i)에 의해 $m = 1$일 수 없고, $W \cap M$이 한 점인 열린집합 $W$가 없으므로 (1)의 (ii)에 의해 $m = 0$일 수도 없습니다. 끝점에서 펼 수 없는 것이 까닭입니다.
:::

:::counterexample[직선과 그 밖의 한 점]
$M = \{x \in \mathbb{R}^2 : x_2 = 0\} \cup \{(0, 1)\}$은 어떤 $m$에 대해서도 $m$차원 다양체가 아닙니다. 직선의 점에서는 따로 떨어져 있지 않으므로 $m \ne 0$이고, $M$은 열린집합이 아니므로 $m \ne 2$입니다. $m = 1$이라면 $(0, 1)$에서 $M$을 펴는 $\Phi : W \to W'$을 $W \cap M = \{(0, 1)\}$이도록 줄일 수 있는데, $W' \cap E_1^2$는 한 점을 품으면 그 점을 품는 작은 선분도 품으므로 한 점 집합이 아닙니다. 조각마다 펼 수 있어도 차원이 서로 다르면 이 정의의 다양체가 아닙니다.
:::

## 확인 질문

:::check[$\{te_1 : t = 1/n \text{인 자연수 } n \text{이 있다}\} \subseteq \mathbb{R}^1$은 $0$차원 다양체인가? 여기에 $0_{\mathbb{R}^1}$을 더하면 어떤가?]
앞의 집합은 $0$차원 다양체입니다. $1/n$의 둘레에 다른 $1/k$를 품지 않는 열린구간이 있기 때문입니다. $0_{\mathbb{R}^1}$을 더하면 $0_{\mathbb{R}^1}$을 품는 열린집합이 모두 $1/n$ 꼴의 점을 품으므로 $0$차원 다양체가 아니고, 열린집합도 아니므로 $1$차원 다양체도 아닙니다. 더한 집합은 콤팩트하고 무한하므로 (1)의 (ii)의 마지막 문장과도 맞습니다.
:::

:::check[$1$차원 다양체는 연결이어야 하는가?]
아닙니다. 정의는 점마다의 조건입니다. $\{x \in \mathbb{R}^2 : x_2 = 0\} \cup \{x \in \mathbb{R}^2 : x_2 = 1\}$은 점마다 직선 하나만 보이는 열린집합을 잡을 수 있으므로 (2)에 의해 $1$차원 다양체이고, 연결이 아닙니다.
:::
