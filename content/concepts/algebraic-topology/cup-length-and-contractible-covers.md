---
title: 컵 길이와 축약되는 덮개의 수
title_en: Cup Length and Covers by Sets Contractible in the Space
aliases: [컵 길이, 뤼스테르니크–시니렐만 범주의 아래 한계, cup length, lower bound for the Lusternik–Schnirelmann category]
kind: theorem
field: algebraic-topology
msc: ["55M30", "55N45"]
level: grad
summary: "공간 안에서 한 점으로 모을 수 있는 열린집합 k + 1개로 덮인 공간에서는 양의 차수의 코호몰로지류 k + 1개의 곱이 늘 0임을 증명한다. 곱이 0이 아닌 류의 수를 세어 덮는 데 필요한 열린집합의 수를 아래에서 재고, n차원 실사영공간과 n차원 원환면에서는 정확히 n + 1개가 필요하고 충분함을 보인다."
requires: [module, topological-space, subspace-topology, homeomorphism, homotopy-of-maps, contractible-space, path-connected-space, number-of-sheets, unit-sphere-in-rn, sphere-is-simply-connected, orbit-space-examples, kunneth-examples, singular-cohomology, cup-product, relative-cup-product, cohomology-rings-of-tori-and-sphere-products, cohomology-ring-of-real-projective-space]
proof: full
sources:
  - ref: srinivasan-category-of-metric-spaces
    loc: "3절의 컵 길이의 정의와 Theorem 3.5, pp. 5–6"
    checked: original
    note: "출처의 정리는 거리공간 사이의 사상에 대한 것이고, 열린집합이 아닌 부분집합으로 덮으며 체흐 코호몰로지를 쓴다. (1)은 아무 위상공간을 열린집합으로 덮는 경우이고 특이 코호몰로지를 쓴다. 상대 코호몰로지류로 올려 곱하면 전체 공간에 상대적인 류가 된다는 논법은 같다. 출처의 컵 길이는 길이가 k + 1 인 곱이 모두 0 인 가장 작은 k 이고 이 항목의 정의와 같은 수이다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "31 A plethora of products, p. 92"
    checked: original
    note: "출처는 쌍의 류에 전체 공간의 류를 곱하는 상대 컵곱을 적는다. (1)의 증명은 두 부분집합에서 저마다 사라지는 류의 상대 컵곱을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $1 \ne 0$이며, $k \ge 0$과 $n \ge 1$은 정수이다. $X$는 [[topological-space|위상공간]]이고 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 코호몰로지는 [[singular-cohomology|특이 코호몰로지]], 컵곱은 [[cup-product|컵곱과 코호몰로지 환]], 영호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. $\mathbb{R}\mathrm{P}^n$은 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 실사영공간, $\mathbb{T}^n$은 [[kunneth-examples|퀴네트 정리의 예]]의 $n$차원 원환면이다.

**공간 안에서 축약되는 열린집합.** $X$의 열린집합 $U$가 공집합이거나 포함함수 $U \to X$가 영호모토픽이면 $U$는 **$X$ 안에서 축약된다**(contractible in $X$)고 한다. $U$가 [[contractible-space|축약가능]]하면 그렇지만, $U$가 축약가능하지 않아도 그럴 수 있다.

**컵 길이.** $X \ne \emptyset$이라 하자. 차수가 양수인 $a_1, \dots, a_m \in H^*(X; R)$로서 $a_1 \smile \cdots \smile a_m \ne 0$인 것이 있는 정수 $m \ge 0$ 가운데 가장 큰 것이 있으면 그것을 $X$의 $R$ 계수 **컵 길이**(cup length)라 한다. $m = 0$일 때의 곱은 $1$이다. 가장 큰 것이 없으면 컵 길이가 유한하지 않다고 한다.

다음이 성립한다.

1. (덮개와 곱) $X$가 $X$ 안에서 축약되는 열린집합 $U_0, \dots, U_k$의 합집합이면, 차수가 양수인 모든 $a_0, \dots, a_k \in H^*(X; R)$에 대하여
   $$
   a_0 \smile a_1 \smile \cdots \smile a_k = 0
   $$
   이다. 따라서 $X \ne \emptyset$이면 $X$의 컵 길이는 $k$ 이하이다.
2. (실사영공간) $\mathbb{R}\mathrm{P}^n$의 $\mathbb{Z}_2$ 계수 컵 길이는 $n$이다. $\mathbb{R}\mathrm{P}^n$은 축약가능한 열린집합 $n + 1$개로 덮이고, $\mathbb{R}\mathrm{P}^n$ 안에서 축약되는 열린집합 $n$개로는 덮이지 않는다.
3. (원환면) $\mathbb{T}^n$의 $\mathbb{Z}$ 계수 컵 길이는 $n$이다. $\mathbb{T}^n$은 $\mathbb{T}^n$ 안에서 축약되는 열린집합 $n + 1$개로 덮이고, $n$개로는 덮이지 않는다.
4. (두 열린집합) $X$가 $X$ 안에서 축약되는 두 열린집합의 합집합이면 $H^*(X; R)$에서 차수가 양수인 두 원소의 곱은 모두 $0$이다. 구면 $\mathbb{S}^n$이 그렇다. $p, q \ge 1$이면 $\mathbb{S}^p \times \mathbb{S}^q$는 그런 두 열린집합으로 덮이지 않는다.
:::

:::english
Let $R$ be a commutative ring with identity and $1 \ne 0$, $k \ge 0$ and $n \ge 1$ integers and $X$ a topological space. $\mathbb{R}\mathrm{P}^n$ is real projective space and $\mathbb{T}^n$ the $n$-dimensional torus.

**Open sets contractible in the space.** An open set $U$ of $X$ is called **contractible in $X$** if it is empty or the inclusion $U \to X$ is null-homotopic. This holds if $U$ is contractible, but it may also hold when $U$ is not.

**Cup length.** Let $X \ne \emptyset$. Consider the integers $m \ge 0$ for which there are $a_1, \dots, a_m \in H^*(X; R)$ of positive degree with $a_1 \smile \cdots \smile a_m \ne 0$. If there is a largest such $m$, it is called the **cup length** of $X$ with coefficients in $R$. The product for $m = 0$ is $1$. If there is no largest one, the cup length is said not to be finite.

The following hold.

1. (Covers and products) If $X$ is the union of open sets $U_0, \dots, U_k$ contractible in $X$, then for all $a_0, \dots, a_k \in H^*(X; R)$ of positive degree
   $$
   a_0 \smile a_1 \smile \cdots \smile a_k = 0.
   $$
   Hence the cup length of $X$ is at most $k$ if $X \ne \emptyset$.
2. (Real projective spaces) The cup length of $\mathbb{R}\mathrm{P}^n$ with coefficients in $\mathbb{Z}_2$ is $n$. $\mathbb{R}\mathrm{P}^n$ is covered by $n + 1$ contractible open sets, and it is not covered by $n$ open sets contractible in $\mathbb{R}\mathrm{P}^n$.
3. (Tori) The cup length of $\mathbb{T}^n$ with coefficients in $\mathbb{Z}$ is $n$. $\mathbb{T}^n$ is covered by $n + 1$ open sets contractible in $\mathbb{T}^n$, and it is not covered by $n$ such sets.
4. (Two open sets) If $X$ is the union of two open sets contractible in $X$, then any two elements of positive degree of $H^*(X; R)$ have product $0$. This is the case for the sphere $\mathbb{S}^n$. For $p, q \ge 1$, $\mathbb{S}^p \times \mathbb{S}^q$ is not covered by two such open sets.
:::

## 직관

복잡한 공간일수록 단순한 조각이 많이 필요합니다. 조각이 단순하다는 것을 여기서는 공간 안에서 한 점으로 모을 수 있다는 뜻으로 씁니다. 몇 개가 필요한지 위에서 재는 것은 쉽습니다. 덮개를 하나 만들면 됩니다. 어려운 것은 더 적게는 안 된다는 것을 보이는 일입니다.

코호몰로지류의 곱이 그 일을 해 줍니다. 양의 차수의 류는 한 점 위에서 $0$이므로, 한 점으로 모이는 조각 위에서도 $0$입니다. 조각이 $k + 1$개이고 류가 $k + 1$개이면 류마다 조각을 하나씩 맡깁니다. $a_i$가 $U_i$에서 사라지면 곱은 모든 $U_i$의 합집합, 곧 공간 전체에서 사라집니다. 그러므로 $0$이 아닌 곱이 길수록 조각이 많이 필요합니다.

조각이 연결일 필요는 없습니다. 원환면의 덮개가 이것을 이용합니다. 좌표 가운데 몇 개가 $1$에서 멀고 몇 개가 가까운지에 따라 점을 나누면, 같은 개수를 가진 조각들은 서로 떨어져 있어서 하나의 열린집합으로 묶을 수 있습니다. 좌표마다 호 두 개로 덮어 곱하면 $2^n$개가 되지만, 이렇게 묶으면 $n + 1$개로 줄어듭니다. 컵 길이는 이보다 더 줄일 수 없다는 것을 알려 줍니다.

이렇게 덮는 데 필요한 수에서 $1$을 뺀 것을 뤼스테르니크–시니렐만 범주라 부릅니다. 이 항목은 그 이름을 쓰지 않고 덮개의 수로 적습니다.

## 증명

:::idea
$a_i$는 $U_i$에서 $0$으로 제한된다. 상대 컵곱의 사라지는 곱을 쓴다. 충분하다는 쪽은 덮개를 식으로 쓴다.
:::

:::hint
포함함수가 상수함수와 호모토픽이면 유도하는 준동형은 한 점 공간의 코호몰로지를 거친다.
:::

:::hint
$\mathbb{R}\mathrm{P}^n$에서는 $i$번째 좌표가 $0$이 아닌 점 전체를 본다.
:::

:::hint
$\mathbb{T}^n$에서는 $S \subseteq \{1, \dots, n\}$에 대하여 $S$의 좌표가 나머지 좌표보다 $1$에서 더 먼 점 전체를 본다. 원소의 개수가 같은 서로 다른 두 $S$에서 이 집합들은 만나는가?
:::

:::proof
**(1).** $p \ge 1$이고 $a \in H^p(X; R)$라 하자. $U_i = \emptyset$이면 $a|_{U_i} = 0$이다. $U_i \ne \emptyset$이면 포함함수 $U_i \to X$는 한 점 $c$로 가는 상수함수와 호모토픽이고, 이 상수함수는 $U_i \to \{c\} \to X$로 나뉜다. $H^p(\{c\}; R)$가 영가군이므로 호모토피 불변성에 의해 $a|_{U_i} = 0$이다(특이 코호몰로지의 (3), (5)). 이제 [[relative-cup-product|상대 컵곱]]의 (4)의 (ii)를 $m = k + 1$개의 열린집합 $U_0, \dots, U_k$와 $a_0, \dots, a_k$에 쓰면 곱이 $0$이다. $a_i$가 여러 차수의 합이면 차수마다 나누어 전개한다. 길이가 $k + 1$보다 긴 곱도 앞의 $k + 1$개의 곱이 $0$이므로 $0$이다. 따라서 $X \ne \emptyset$이면 컵 길이가 있고 $k$ 이하이다.

**(2).** $1 \le i \le n + 1$인 $i$마다
$$
\begin{aligned}
D_i &= \{x \in \mathbb{S}^n : x_i > 0\}, \\
V_i &= \{[x] \in \mathbb{R}\mathrm{P}^n : x_i \ne 0\}
\end{aligned}
$$
이라 하자. $V_i$의 역상은 $\{x : x_i \ne 0\}$으로 열린집합이므로 $V_i$는 열린집합이고, 노름이 $1$인 벡터는 $0$이 아닌 좌표를 가지므로 $V_1 \cup \cdots \cup V_{n+1} = \mathbb{R}\mathrm{P}^n$이다. 몫사상은 피복 사상이므로 열린 사상이고([[number-of-sheets|피복 사상의 장수]]의 (3)의 (i)), 그것을 열린집합 $D_i$로 제한한 $D_i \to V_i$는 연속인 전단사이고 열린 사상이다. $[x] \in V_i$의 두 대표 $x$, $-x$ 가운데 $i$번째 좌표가 양수인 것은 하나뿐이기 때문이다. 따라서 $D_i \simeq V_i$이다([[homeomorphism|위상동형사상]]의 (1)). $x \in D_i$, $t \in [0, 1]$이면 $(1 - t)x + te_i$의 $i$번째 좌표는 $(1 - t)x_i + t > 0$이므로 $\rho(y) = \lVert y \rVert^{-1}y$에 대하여 $\rho((1 - t)x + te_i) \in D_i$이고, 이것은 $D_i$의 항등함수에서 $e_i$로 가는 상수함수로의 호모토피이다([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)에서 $\rho$는 연속이다). 따라서 $V_i$는 축약가능하고, 축약가능한 공간에서 나가는 연속함수는 영호모토픽이므로([[contractible-space|축약가능한 공간]]의 (4)) $V_i$는 $\mathbb{R}\mathrm{P}^n$ 안에서 축약된다.

(1)에 의해 컵 길이는 $n$ 이하이다. [[cohomology-ring-of-real-projective-space|실사영공간의 법 2 코호몰로지 환]]의 (1)에 의해 $w_n^n \ne 0$이므로 컵 길이는 $n$이다. $\mathbb{R}\mathrm{P}^n$ 안에서 축약되는 열린집합 $n$개로 덮였다면 (1)에 의해 컵 길이가 $n - 1$ 이하가 되어 모순이다.

**(3).** $d(t) = |t - 1|$인 연속함수 $d : \mathbb{T} \to \mathbb{R}$를 둔다. $S \subseteq \{1, \dots, n\}$에 대하여, 다음 셋을 만족하는 $(t_1, \dots, t_n) \in \mathbb{T}^n$ 전체를 $W_S$라 하자.

- 모든 $i \in S$에서 $t_i \ne 1$이다.
- 모든 $j \notin S$에서 $t_j \ne -1$이다.
- 모든 $i \in S$와 $j \notin S$에서 $d(t_i) > d(t_j)$이다.

유한 개의 열린 조건이므로 $W_S$는 열린집합이다. $0 \le k \le n$인 $k$마다 원소가 $k$개인 $S$에 대한 $W_S$ 전체의 합집합을 $U_k$라 하자.

*덮는다.* $t \in \mathbb{T}^n$에 대하여 $S = \{i : t_i \ne 1\}$이라 하면, $j \notin S$에서 $t_j = 1 \ne -1$이고 $i \in S$, $j \notin S$에서 $d(t_i) > 0 = d(t_j)$이므로 $t \in W_S$이다.

*서로소이다.* $S \ne S'$이고 원소의 개수가 같으면 $i \in S - S'$과 $j \in S' - S$가 있다. $t \in W_S \cap W_{S'}$이면 $d(t_i) > d(t_j)$이면서 $d(t_j) > d(t_i)$이므로 모순이다.

*축약된다.* $W_S$는 곱 $P_S = P_1 \times \cdots \times P_n$에 든다. 여기서 $i \in S$이면 $P_i = \mathbb{T} - \{1\}$이고 아니면 $P_i = \mathbb{T} - \{-1\}$이다. $\mathbb{T}$는 $\mathbb{S}^1$과 위상동형이므로 [[sphere-is-simply-connected|구면의 단일연결성]]의 (2)에 의해 $P_i$는 한 점으로 변형 수축되고, 좌표마다 이 호모토피를 쓰면 $P_S$는 축약가능하다. 따라서 포함함수 $W_S \to P_S$는 영호모토픽이고, 그것에 $P_S \to \mathbb{T}^n$을 이은 포함함수 $W_S \to \mathbb{T}^n$도 상수함수와 호모토픽이다. $\mathbb{T}^n$은 [[path-connected-space|경로연결 공간]]이므로 두 상수함수는 서로 호모토픽이고, 모든 $S$에서 상수함수의 값을 $(1, \dots, 1)$로 잡을 수 있다. $U_k$는 서로소인 열린집합 $W_S$ 유한 개의 합집합이므로 $W_S \times [0, 1]$마다의 호모토피를 합친 것은 $U_k \times [0, 1]$에서 연속이다. 곧 $U_k \to \mathbb{T}^n$은 영호모토픽이다.

그러므로 $U_0, \dots, U_n$이 구하는 덮개이고 컵 길이는 $n$ 이하이다. [[cohomology-rings-of-tori-and-sphere-products|원환면과 구면의 곱의 코호몰로지 환]]의 (1)에 의해 $x_1 \smile \cdots \smile x_n \ne 0$이므로 컵 길이는 $n$이고, (1)에 의해 $n$개로는 덮이지 않는다.

**(4).** 첫 주장은 $k = 1$인 (1)이다. $y \in \mathbb{S}^n$이면 $\mathbb{S}^n - \{y\}$와 $\mathbb{S}^n - \{-y\}$는 축약가능한 열린집합이고 합집합이 $\mathbb{S}^n$이다. $\mathbb{S}^p \times \mathbb{S}^q$에서는 원환면과 구면의 곱의 코호몰로지 환의 (2)에 의해 정수 계수에서 $s \smile t \ne 0$이므로 두 열린집합으로 덮이지 않는다.
:::

## 예시와 반례

:::example[이차원 원환면의 덮개]
$n = 2$이면 (3)의 덮개는 다음과 같습니다. $U_0$은 두 좌표가 모두 $-1$이 아닌 점 전체이고, $U_2$는 두 좌표가 모두 $1$이 아닌 점 전체입니다. $U_1$은 $t_1 \ne 1$, $t_2 \ne -1$, $d(t_1) > d(t_2)$인 조각과 자리를 바꾼 조각의 합집합입니다. 두 조각은 떨어져 있고 저마다 $\mathbb{T}^2$ 안에서 한 점으로 모입니다. 점 $(1, -1)$은 $U_0$에도 $U_2$에도 들지 않고 $U_1$에 듭니다.
:::

:::example[곱이 모두 0인 구면의 쐐기]
$p, q \ge 1$이고 밑점을 정한 $\mathbb{S}^p \vee \mathbb{S}^q$는 밑점을 뺀 것과 두 밑점의 반대점을 뺀 것으로 덮입니다. 앞의 것은 연결이 아니지만 조각마다 한 점으로 모을 수 있고 쐐기공간이 경로연결이므로 전체가 공간 안에서 축약됩니다. 그래서 컵 길이는 $1$입니다.
:::

:::counterexample[조각이 공간 안에서 축약되지 않으면]
원환면 $\mathbb{T}^2$을 두 열린집합 $(\mathbb{T} - \{1\}) \times \mathbb{T}$와 $(\mathbb{T} - \{-1\}) \times \mathbb{T}$로 덮을 수는 있습니다. 두 집합은 저마다 원과 호모토피 동치이고, 둘째 좌표의 류 $x_2$가 그 위에서 $0$이 아니므로 $\mathbb{T}^2$ 안에서 축약되지 않습니다. 그래서 $x_1 \smile x_2 \ne 0$인 것과 어긋나지 않습니다.
:::

:::counterexample[축약가능하지 않지만 축약되는 열린집합]
$\mathbb{S}^2$에서 두 점을 뺀 $U$는 원과 호모토피 동치이므로 축약가능하지 않습니다. 그러나 $U$는 한 점을 뺀 축약가능한 집합에 들어 있으므로 $\mathbb{S}^2$ 안에서 축약됩니다.
:::

## 확인 질문

:::check[덮개 하나]
$k = 0$일 때 (1)은 무엇을 말합니까?

---

$X$ 자신이 $X$ 안에서 축약되면, 곧 $X$가 공집합이거나 축약가능하면 양의 차수의 류가 모두 $0$이라는 것입니다. $X \ne \emptyset$일 때 포함함수 $X \to X$는 항등함수이므로 영호모토픽이라는 것이 바로 축약가능하다는 뜻입니다.
:::

:::check[계수에 따라 다른 컵 길이]
$\mathbb{R}\mathrm{P}^2$의 $\mathbb{Z}_2$ 계수 컵 길이는 $2$입니다. $\mathbb{Z}$ 계수 컵 길이는 얼마입니까?

---

$1$입니다. 정수 계수에서 $H^1$은 영가군이고 $H^2 \cong \mathbb{Z}_2$이므로 $0$이 아닌 양의 차수의 류는 있지만 둘의 곱은 차수가 $4$ 이상이어서 $0$입니다. 덮는 데 필요한 수를 재려면 컵 길이가 크게 나오는 계수를 고르는 것이 좋습니다.
:::
