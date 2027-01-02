---
title: 최대 적분다양체
title_en: "Maximal Integral Manifolds"
aliases: ["접분포의 잎", "엽층의 잎", "잎", "maximal integral manifold", "leaf", "leaf of a foliation", "global Frobenius theorem"]
kind: theorem
field: differential-geometry
msc: ["58A30", "53C12", "57R30"]
level: grad
summary: "대합적인 접분포에서 한 점을 지나는 연결인 적분다양체 가운데 가장 큰 것이 꼭 하나 있음을 증명한다. 평평한 차트의 판을 유리점으로 이어 가며 만들고, 모든 적분다양체가 초기 성질을 갖는다는 것을 얻는다."
requires: [frobenius-theorem, distribution-on-a-manifold, submanifold-of-an-abstract-manifold, manifold-from-charts, constant-rank-theorem, differential-and-curves, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, flow-on-an-abstract-manifold, vector-field-as-derivation, strings-over-countable-alphabet-are-countable, operations-on-countable-sets, rationals-are-countable, countably-infinite-set, reals-and-power-set-of-naturals, connected-subsets-of-reals, connected-space, union-of-connected-sets, connected-component, well-ordering-principle, partition, quotient-by-a-free-action, rational-and-irrational-numbers]
proof: full
sources:
  - ref: alexandrino-bettiol-lie-groups
    loc: "Definition A.15, p. 114–115, Theorem A.18, p. 115"
    checked: original
    note: "출처는 대합적인 접분포에 접하는 엽층이 꼭 하나 있고 그 잎이 모두 준매장(quasi-embedded)이라고 진술만 하고 증명하지 않는다. 이 항목의 초기 성질이 그 준매장이다. 예시 '잠수의 올'의 엽층은 p. 115 에 예로 있다."
  - ref: seri-analysis-on-manifolds
    loc: "Foliations and Distributions, appendices.tex:15–17, 41–46"
    checked: original
    note: "출처는 엽층을 평평한 차트가 있는 연결인 잠긴 부분다양체들의 모임으로 정의하고(15–17행), 접분포가 적분 가능하면 최대 적분다양체들로 나뉜다고 적는다(46행). 벡터장의 적분곡선이 1차원인 경우라는 설명이 41행에 있고, 예시 '벡터장의 궤도'가 그 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
접분포, 적분다양체, 평평한 차트와 그 판, $z'$과 $z''$은 [[distribution-on-a-manifold|접분포와 적분다양체]]의 것이고, 초기 성질은 [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 것이다. $M$은 $m$차원 다양체이고 $D$는 $M$ 위의 $k$차원의 대합적 접분포이다.

다음이 성립한다.

1. (최대 적분다양체) $p \in M$마다 $p$를 품는 $D$의 연결인 적분다양체 $L_p$가 꼭 하나 있어 다음을 만족한다. $N$이 $p$를 품는 $D$의 연결인 적분다양체이면 $N$은 $L_p$의 열린 부분집합이고, $N$의 위상과 매끄러운 구조는 $L_p$에서 받은 것이다. $L_p$를 $p$를 지나는 $D$의 **최대 적분다양체**(maximal integral manifold) 또는 **잎**(leaf)이라 한다.
2. (나눔) $q \in L_p$이면 $L_q = L_p$이다. 따라서 잎 전체의 집합은 $M$의 [[partition|분할]]이다.
3. (적분다양체와 잎) $N$이 $D$의 적분다양체이고 $L$이 잎이면, $N \cap L$은 $N$에서도 $L$에서도 열린집합이고 두 곳에서 받은 위상과 매끄러운 구조가 같다. 특히 $N$의 연결 성분은 저마다 한 잎의 열린 부분집합이다.
4. (평평한 차트와 잎) $(U, z)$가 $D$의 평평한 차트이고 $N$이 $D$의 적분다양체이면, $N$과 만나는 $(U, z)$의 판은 가산 개이다. 잎 $L$과 만나는 판은 모두 $L$에 포함되고 $L$의 열린집합이며, $L \cap U$는 그 판들의 합집합이다.
5. (초기 성질) $D$의 모든 적분다양체는 초기 성질을 갖는다.
6. (접분포를 지키는 미분동형) $D'$이 다양체 $M'$ 위의 접분포이고 $\varphi : M \to M'$이 모든 $p \in M$에서 $d_p\varphi(D_p) = D'_{\varphi(p)}$인 미분동형이면, $D'$은 대합적이고 $\varphi$는 $p$를 지나는 $D$의 잎에서 $\varphi(p)$를 지나는 $D'$의 잎 위로 가는 미분동형이다.
7. (양 끝의 차원) $k = 0$이면 $L_p = \{p\}$이고, $k = m$이면 $L_p$는 $p$를 포함하는 $M$의 연결 성분이다.
:::

:::english
Let $D$ be an involutive $k$-dimensional distribution on a smooth $m$-manifold $M$.

1. (Maximal integral manifolds) Through each $p \in M$ there is exactly one connected integral manifold $L_p$ such that every connected integral manifold containing $p$ is an open submanifold of $L_p$. It is called the **maximal integral manifold**, or **leaf**, through $p$.
2. (Partition) If $q \in L_p$ then $L_q = L_p$; the leaves partition $M$.
3. (Integral manifolds and leaves) For an integral manifold $N$ and a leaf $L$, the set $N \cap L$ is open in both and inherits the same structure from both. Each component of $N$ is open in one leaf.
4. (Flat charts and leaves) An integral manifold meets only countably many plaques of a flat chart. A plaque meeting a leaf $L$ is contained in $L$ and open in it.
5. (Initial property) Every integral manifold of $D$ has the initial property.
6. (Diffeomorphisms preserving the distribution) A diffeomorphism carrying $D$ to $D'$ maps leaves of $D$ diffeomorphically onto leaves of $D'$.
7. (Extreme dimensions) The leaves are the points of $M$ if $k = 0$ and the components of $M$ if $k = m$.
:::

## 직관

$p$에서 출발해 접분포에 접하며 갈 수 있는 곳을 모두 모은 것이 잎입니다. 평평한 차트 안에서는 $p$가 든 판이 그 일부이고, 판의 끝에 다른 평평한 차트가 겹쳐 있으면 그 차트의 판으로 옮겨 탈 수 있습니다. 이렇게 판을 이어 붙이면 $p$를 지나는 가장 큰 적분다양체가 됩니다.

이어 붙인 것이 너무 커서 다양체가 아니게 되지는 않는지가 문제입니다. 한 판에서 다음 판으로 옮겨 타는 곳은 판의 아무 점이나 될 수 있지만, 두 판이 만나는 곳은 열려 있으므로 유리점에서만 옮겨 타도 같은 판에 닿습니다. 그래서 옮겨 타는 길은 유한 개의 유리점과 차트 번호로 적히고, 닿는 판은 가산 개입니다.

같은 까닭으로 잎은 평평한 차트를 가산 개의 높이에서만 지납니다. 잎 안에서 연속으로 움직이는 점은 높이를 갑자기 바꿀 수 없으므로 한 판에 머물러야 하고, 이것이 초기 성질입니다.

## 증명

:::idea
번호 붙은 평평한 차트를 정하고, $p$가 든 판에서 유리점을 거쳐 닿는 판을 모두 모은다. 닿은 판과 만나는 판은 모두 닿은 판이다.
:::

:::hint
두 판이 만나면 교집합은 각 판에서 열려 있다. 그렇다면 교집합에는 좌표 $z'$이 유리수인 점이 있는가?
:::

:::hint
$D$의 적분다양체 $N$은 가산 기저를 갖는다. $N$과 만나는 판마다 $N$의 공집합이 아닌 열린집합이 하나씩 생긴다면, 그런 판은 몇 개까지 있을 수 있는가?
:::

:::proof
**(판을 이어 가기).** [[frobenius-theorem|프로베니우스 정리]]의 (2)의 평평한 차트의 열 $(U_j, z_j)_{j \in A}$, $A \subseteq \mathbb{N}$을 하나 정한다. $j \in A$이고 $P$가 $(U_j, z_j)$의 판인 순서쌍 $(j, P)$를 번호 붙은 판이라 부르자. 프로베니우스 정리의 (4)에 의해 번호 붙은 판 $(i, P)$와 $(j, Q)$에서 $P \cap Q$는 $P$와 $Q$에서 열려 있다. $z_i'|_P$는 $P$에서 $\mathbb{R}^k$의 열린집합 위로 가는 미분동형이므로(접분포와 적분다양체의 (2)), $P \cap Q \ne \emptyset$이면 $z_i'(s) \in \mathbb{Q}^k$인 $s \in P \cap Q$가 있다. $k = 0$이면 $P$는 한 점이고 $\mathbb{Q}^0 = \{0\}$으로 읽는다.

$p \in M$을 정한다. $p \in U_j$인 가장 작은 $j \in A$를 $j_0$이라 하고([[well-ordering-principle|정렬 원리]]) $p$가 드는 $(U_{j_0}, z_{j_0})$의 판을 $P_0$이라 하자. $\mathbb{Q}^k \times A$의 원소의 유한열 $(a_1, j_1), \dots, (a_r, j_r)$, $r \ge 0$에 대하여 다음과 같이 차례로 정한다. $(j_{i-1}, P_{i-1})$이 정해졌고 $z_{j_{i-1}}'(s) = a_i$인 $s \in P_{i-1}$이 있으며 $s \in U_{j_i}$이면, $s$가 드는 $(U_{j_i}, z_{j_i})$의 판을 $P_i$로 한다. $s$는 있으면 하나이다. $r$번째까지 모두 정해지면 이 열을 좋은 열, $(j_r, P_r)$을 그 끝이라 한다. 좋은 열의 끝 전체의 집합을 $\mathcal{P}$라 하자. $\mathbb{Q}^k \times A$는 가산이므로 그 원소의 유한열 전체의 집합은 가산이고([[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]의 (2)), $\mathcal{P}$는 그 부분집합의 상이므로 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1), (2)).

*닿은 판과 만나는 판.* $(i, P) \in \mathcal{P}$이고 $(j, Q)$가 $P \cap Q \ne \emptyset$인 번호 붙은 판이면 $(j, Q) \in \mathcal{P}$이다. $z_i'(s) \in \mathbb{Q}^k$인 $s \in P \cap Q$를 잡고 $(i, P)$를 끝으로 갖는 좋은 열에 $(z_i'(s), j)$를 덧붙이면 그 끝이 $(j, Q)$이다.

**(잎의 구조).** $\mathcal{P}$의 원소 $(j, P)$의 $P$를 모두 합친 집합을 $L_p$라 하자. $\lambda = (j, P) \in \mathcal{P}$마다 $U_\lambda = P$, $x_\lambda = z_j'|_P : P \to \mathbb{R}^k$로 두고 [[manifold-from-charts|차트로 다양체 만들기]]를 쓴다. 상은 열린집합이고 $\mathcal{P}$는 가산이므로 (가)가 성립한다. $P \cap Q$는 $P$에서 열려 있고 $x_\lambda$는 $P$에서 나가는 미분동형이므로 (나)가 성립한다. $\mu = (i, Q)$이면 $x_\mu \circ x_\lambda^{-1}$은 $x_\lambda^{-1} : x_\lambda(P \cap Q) \to M$과 $z_i'$의 합성이므로 (다)가 성립한다. 포함사상 $L_p \to M$과 $x_\lambda^{-1}$의 합성은 연속이고 $M$은 하우스도르프이므로 그 명제의 (3)의 (ii)에 의해 위상은 하우스도르프이다. 그래서 $L_p$는 $k$차원 다양체이고, $(j, P) \in \mathcal{P}$이면 $P$는 $L_p$의 열린집합이며 $L_p$와 $M$에서 받은 구조가 같다. 포함사상 $L_p \to M$은 각 $P$에서 부분다양체의 포함사상이므로 잠김이고, $q \in P$에서 $T_qL_p = T_qP = D_q$이다.

$L_p$는 연결이다. 판은 연결이고, 좋은 열에서 차례로 얻은 $P_{i-1}$과 $P_i$는 만나므로 [[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (2)에 의해 $P_0 \cup \dots \cup P_r$은 연결이며 $p$를 품는다. $L_p$는 이런 집합들의 합집합이므로 같은 항목의 (1)에 의해 연결이다.

**(국소적인 모습).** $N$이 $D$의 적분다양체이고 $q \in N$이며 $(U, z)$가 $q \in U$인 평평한 차트라 하자. $N \cap U$는 $N$의 열린집합이고 $N$은 국소 경로연결이므로 $q$를 품는 $N$의 연결인 열린집합 $W \subseteq U$가 있다. 프로베니우스 정리의 (3)에 의해 $W$는 $q$가 드는 $(U, z)$의 판 $P$의 열린 부분집합이고 $N$과 $P$에서 받은 구조가 같다. 이 $W$를 $q$의 *판 근방*이라 부르자. 따라서 다음이 성립한다.

(★) $P$가 평평한 차트의 판이면 $N \cap P$는 $N$에서도 $P$에서도 열려 있고 두 곳에서 받은 구조가 같다.

**(1).** $N$이 $p$를 품는 연결인 적분다양체라 하자. $q \in N$이라 하고 $q \in U_j$인 $j \in A$와 $(U_j, z_j)$에서 $q$의 판 근방 $W \subseteq P$를 잡는다. $q \in L_p$이면 $q \in Q$인 $(i, Q) \in \mathcal{P}$가 있고 $P \cap Q \ne \emptyset$이므로 $(j, P) \in \mathcal{P}$이며 $W \subseteq P \subseteq L_p$이다. $q \notin L_p$이면 $(j, P) \notin \mathcal{P}$이므로 $P$는 $\mathcal{P}$의 어떤 판과도 만나지 않고 $W \cap L_p = \emptyset$이다. 그래서 $N \cap L_p$는 $N$에서 열려 있으면서 닫혀 있고 $p$를 품는다. $N$이 연결이므로 $N \subseteq L_p$이다. 점마다 판 근방 $W$가 $P$에서, 따라서 $L_p$에서 열려 있고 구조가 같으므로 $N$은 $L_p$의 열린 부분집합이고 구조는 $L_p$에서 받은 것이다.

$L$도 (1)의 성질을 갖는 연결인 적분다양체이면 $L$과 $L_p$는 서로의 열린 부분집합이므로 같은 다양체이다.

**(2).** $q \in L_p$이면 $L_p$는 $q$를 품는 연결인 적분다양체이므로 $L_q$의 열린 부분집합이다. 그래서 $p \in L_q$이고, 같은 까닭으로 $L_q$는 $L_p$의 열린 부분집합이다.

**(3).** $q \in N \cap L$이라 하고 $q$를 품는 평평한 차트에서 $q$의 판 근방 $W \subseteq P$를 잡는다. $P$는 $q$를 품는 연결인 적분다양체이고 (2)에 의해 $L = L_q$이므로, (1)에 의해 $P$는 $L$의 열린 부분집합이고 구조가 같다. 따라서 $W \subseteq N \cap L$은 $N$에서도 $L$에서도 열려 있고 구조가 같다. $N$의 연결 성분은 $N$의 열린집합이므로([[abstract-smooth-manifold|매끄러운 다양체]]의 (3)의 (iii)) 그 자신이 연결인 적분다양체이고, (1)을 쓰면 된다.

**(4).** $N$의 가산인 기저(매끄러운 다양체의 (3)의 (i))를 $(B_n)_{n \in E}$, $E \subseteq \mathbb{N}$으로 쓴다. $N$과 만나는 판 $P$에 대하여 $N \cap P$는 (★)에 의해 $N$의 공집합이 아닌 열린집합이므로 $\emptyset \ne B_n \subseteq N \cap P$인 $n$이 있다. 그 가장 작은 $n$을 $P$에 주면, 서로 다른 판은 만나지 않으므로 단사이다. 따라서 이런 판은 가산 개이다. 둘째 문장은 (3)의 증명에서 $P$가 $L$의 열린 부분집합이라는 것이다.

**(5).** $N$이 $D$의 적분다양체이고 $K$가 다양체이며 $F : K \to M$이 매끄럽고 $F(K) \subseteq N$이라 하자. $r \in K$라 하고 $F(r) \in U$인 평평한 차트 $(U, z)$를 잡는다. $F(O) \subseteq U$인 $r$의 연결인 열린 근방 $O$가 있다. (4)에 의해 $z'' \circ F$가 $O$에서 갖는 값은 가산 개이다. $z'' \circ F$의 각 성분의 상은 $\mathbb{R}$의 연결 부분집합이므로 한 점이거나 구간이다([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)). 구간은 가산이 아니다. 구간은 $a < b$인 $[a, b]$를 포함하고, $[a, b]$와 $[0, 1]$ 사이에는 일차식으로 된 전단사가 있으며, [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (2), (3), (4)에 의해 $[0, 1]$은 비가산이다. 그래서 $z'' \circ F$는 $O$에서 상수이고 $F(O)$는 한 판 $P$에 포함된다. $P$는 부분다양체이므로 $F|_O : O \to P$는 매끄럽고(부분다양체와 잠긴 부분다양체의 (2)의 (i)), 그 상은 $N \cap P$에 든다. (★)에 의해 $F|_O : O \to N$은 매끄럽다.

**(6).** $D'$의 국소 틀과 괄호는 $\varphi$로 밀어서 얻으므로([[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 (4)의 (ii)) $D'$은 대합적이다. $D$의 잎 $L_p$의 구조를 $\varphi$로 옮긴 $\varphi(L_p)$는 $\varphi(p)$를 품는 $D'$의 연결인 적분다양체이므로, $\varphi(p)$를 지나는 $D'$의 잎 $L'$의 열린 부분집합이다. $\varphi^{-1}$에 같은 말을 쓰면 $\varphi^{-1}(L') \subseteq L_p$이다.

**(7).** $k = 0$이면 $L_p$는 연결인 $0$차원 다양체이므로 한 점이다. $k = m$이면 $p$를 포함하는 $M$의 연결 성분 $C$는 열린집합이고 $D$의 연결인 적분다양체이므로 $C \subseteq L_p$이고, $L_p \to M$은 연속이므로 $L_p$는 $M$의 연결 부분집합이다. 따라서 $L_p = C$이다. (1)에 의해 구조도 같다.
:::

## 예시와 반례

:::example[잠수의 올]
$F : M \to N$이 잠수이고 $D_p = \ker d_pF$이면, $p$를 지나는 잎은 $F^{-1}(\{F(p)\})$에서 $p$를 포함하는 연결 성분입니다. 올은 적분다양체이므로 (3)에 의해 그 성분은 $L_p$의 열린 부분집합이고, 거꾸로 $L_p$에서 $F$의 미분이 $0$이므로 $F$는 $L_p$에서 상수입니다. $F(x, y) = (1 - y^2)e^x$처럼 올이 연결이 아닌 잠수도 있습니다. $F^{-1}(\{0\})$은 두 직선 $y = 1$과 $y = -1$이고 이 둘은 서로 다른 잎입니다.
:::

:::example[벡터장의 궤도]
$X \in \mathfrak{X}(M)$이 어디서도 $0$이 아니면 $X$는 $1$차원 접분포를 생성하고, $p$를 지나는 잎은 $p$를 지나는 최대 적분곡선 $\theta_p : J_p \to M$의 상입니다. 잎 $L$ 위의 벡터장 $X|_L$의 적분곡선은 $X$의 적분곡선이므로, $\theta_p(t)$가 드는 잎은 $t$를 조금 움직여도 바뀌지 않고, 구간 $J_p$가 연결이므로 상은 모두 $L_p$에 듭니다. (5)에 의해 $\theta_p : J_p \to L_p$는 매끄럽고 속도가 $0$이 아니므로 그 상은 $L_p$에서 열려 있습니다. $L_p$는 이런 궤도들의 서로소인 합집합이고 연결이므로 궤도 하나입니다.
:::

:::example[조밀한 잎]
$\mathbb{T} = \mathbb{Z}^2 \backslash \mathbb{R}^2$([[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (5))에서 $\alpha$가 [[rational-and-irrational-numbers|무리수]]일 때 $\frac{\partial}{\partial u_1} + \alpha\frac{\partial}{\partial u_2}$가 생성하는 접분포의 잎은 기울기가 $\alpha$인 직선의 상이고 $\mathbb{T}$에서 조밀합니다. 원점의 상을 지나는 잎이 $(0, s)$의 상을 지나는 것은 $s = b + \alpha a$인 정수 $a$, $b$가 있을 때이고, 이런 수 가운데 $0$이 아니면서 얼마든지 작은 것이 있어 그 배수가 $\mathbb{R}$에서 조밀하기 때문입니다. 그래서 잎은 평평한 차트마다 판을 가산 무한 개 지나갑니다. 잎은 $\mathbb{T}$의 부분다양체가 아니지만 (5)에 의해 초기 성질을 갖습니다.
:::

:::counterexample[직선을 비가산 개 모은 평면]
$\mathbb{R}^2$에서 $\frac{\partial}{\partial x}$가 생성하는 접분포의 잎은 직선 $y = c$입니다. $\mathbb{R}^2$에 이 직선들이 저마다 열린집합이 되고 직선마다 보통 위상이 되는 위상을 줍시다. 점마다 $x$좌표를 쓰는 차트가 있고 포함사상은 국소적으로 매장이지만, 연결 성분이 비가산 개이므로 이 강의의 뜻으로 다양체가 아닙니다. 이것을 적분다양체로 받아들이면 $\mathbb{R}^2$의 항등사상은 이 위상으로 가는 사상으로는 연속이 아니므로 (5)가 거짓이 됩니다. 증명에서 닿는 판이 가산 개임을 확인한 까닭입니다.
:::

## 확인 질문

:::check[(5)의 증명에서 $N$이 연결이라는 가정은 어디에 쓰이는가?]
쓰이지 않습니다. $N$의 연결 성분이 여럿이어도 $N$은 가산 기저를 가지므로 평평한 차트의 판을 가산 개만 만나고, 나머지 증명은 그대로입니다.
:::

:::check[잎이 $M$의 닫힌집합이 아닐 수 있는가?]
있습니다. 원환면에서 무리수 기울기의 직선의 상은 조밀하지만 원환면 전체가 아니므로 닫혀 있지 않습니다. 기울기가 유리수이면 잎은 원이고 콤팩트하므로 닫혀 있습니다.
:::
