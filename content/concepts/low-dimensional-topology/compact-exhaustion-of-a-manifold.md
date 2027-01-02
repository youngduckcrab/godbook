---
title: 콤팩트 소진과 국소 유한 덮개
title_en: "Compact Exhaustions and Locally Finite Covers"
aliases: ["다양체의 콤팩트 소진", "국소 유한인 가족", "공의 열", "다양체의 파라콤팩트성", "compact exhaustion", "locally finite family", "paracompactness of manifolds"]
kind: theorem
field: low-dimensional-topology
msc: ["57R05", "54D20"]
level: grad
summary: "다양체를 안쪽부터 차례로 넓혀 가는 콤팩트 집합의 열로 덮고, 아무 열린 덮개에 대해서도 그 원소에 드는 좌표 공만으로 국소 유한하게 다양체를 덮을 수 있음을 증명한다. 좌표 공의 열 하나를 정하면 나머지는 모두 가장 작은 번호로 정해진다."
requires: [abstract-smooth-manifold, interior-and-closure, compact-space, open-ball, operations-on-countable-sets, well-ordering-principle, closed-subset-of-compact]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Partitions of unity, 1-manifolds.tex:905–924"
    checked: original
    note: "출처는 국소 유한을 단위분할의 정의 안에서 정하고(909행), 아무 덮개에 딸린 단위분할이 있다는 정리의 증명을 생략한다(921–924행). 이 항목은 그 증명에 드는 덮개를 만든다."
  - ref: chua-differential-geometry
    loc: "Bump functions and partitions of unity, dg.tex:664–684"
    checked: original
    note: "출처는 콤팩트한 경우만 증명하고 일반의 경우에는 둘째 가산이라는 성질이 든다고만 적는다(684행)."
  - ref: rossetti-differentiable-manifolds
    loc: "Differentiable Manifolds.tex:545–551, 2745–2758"
    checked: original
    note: "콤팩트 소진과 파라콤팩트의 정의, 다양체가 둘을 갖는다는 진술이 있고 증명은 생략되어 있다."
  - ref: benedetti-differential-topology
    loc: "Remark 1.15, p. 37"
    checked: original
    note: "유클리드 공간의 열린집합의 열린 덮개에 대하여, 그것을 세분하는 국소 유한한 공의 덮개로서 더 작은 공들도 덮는 것이 있다고 증명 없이 적는다. (4)와 같은 꼴의 사실이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$M$은 $m$차원 [[abstract-smooth-manifold|매끄러운 다양체]]이고, $\operatorname{Int} A$와 $\overline{A}$는 $A \subseteq M$의 [[interior-and-closure|내부와 폐포]]이다.

**콤팩트 소진.** $M$의 콤팩트 부분집합의 열 $(K_j)_{j \in \mathbb{N}}$이 모든 $j$에서 $K_j \subseteq \operatorname{Int} K_{j+1}$이고 $\bigcup_{j} K_j = M$일 때 $M$의 **콤팩트 소진**(compact exhaustion)이라 한다.

**국소 유한.** 위상공간 $X$의 부분집합의 가족 $(A_i)_{i \in I}$가 **국소 유한**(locally finite)하다는 것은, 모든 $p \in X$에 대하여 $p$를 품는 열린집합 $O$가 있어 $O \cap A_i \ne \emptyset$인 $i \in I$가 유한 개라는 뜻이다.

**공의 열.** $M \ne \emptyset$일 때, 자연수 $k$마다 $M$의 차트 $(U_k, x_k)$와 $c_k \in x_k(U_k)$와 $r_k > 0$을 주고 $C(c_k, 3r_k) \subseteq x_k(U_k)$인 열을 생각한다.
$$
\begin{aligned}
B_k &= x_k^{-1}(B(c_k, r_k)), \\
B_k' &= x_k^{-1}(B(c_k, 2r_k))
\end{aligned}
$$
로 두자. $p \in O$인 모든 열린집합 $O \subseteq M$과 모든 점 $p$에 대하여 $p \in B_k$이고 $\overline{B_k'} \subseteq O$인 $k$가 있을 때, 이 열을 $M$의 **공의 열**이라 한다.

다음이 성립한다.

1. (공의 열) $M \ne \emptyset$이면 $M$의 공의 열이 있다. $\overline{B_k}$와 $\overline{B_k'}$은 콤팩트하다.
2. (소진) 공의 열이 주어졌다고 하자. $K_1 = \overline{B_1}$로 두고, $K_j$가 정해졌을 때 $N \ge j + 1$이고 $K_j \subseteq B_1 \cup \cdots \cup B_N$인 가장 작은 자연수 $N$에 대하여 $K_{j+1} = \overline{B_1} \cup \cdots \cup \overline{B_N}$으로 둔다. 그러면 $(K_j)$는 콤팩트 소진이다. 따라서 모든 다양체에 콤팩트 소진이 있다.
3. (소진은 콤팩트 집합을 삼킨다) $(K_j)$가 $M$의 콤팩트 소진이면, 모든 콤팩트 집합 $C \subseteq M$에 대하여 $C \subseteq K_j$인 $j$가 있다.
4. (국소 유한한 공의 덮개) $M$의 공의 열과 $M$의 열린 덮개 $\mathcal{U}$가 주어지면, 다음을 만족하는 $\kappa \subseteq \mathbb{N}$이 이 자료에서 하나로 정해진다.
   - (i) $\bigcup_{k \in \kappa} B_k = M$이다.
   - (ii) 모든 $k \in \kappa$에서 $\overline{B_k'}$을 포함하는 $\mathcal{U}$의 원소가 있다.
   - (iii) $(\overline{B_k'})_{k \in \kappa}$는 국소 유한하다.
5. (국소 유한한 가족) $(A_i)_{i \in I}$가 위상공간 $X$의 부분집합의 국소 유한한 가족이라 하자.
   - (i) $(\overline{A_i})_{i \in I}$도 국소 유한하고 $\overline{\bigcup_{i \in I} A_i} = \bigcup_{i \in I} \overline{A_i}$이다. 특히 국소 유한한 가족의 원소가 모두 닫혀 있으면 그 합집합은 닫혀 있다.
   - (ii) $C \subseteq X$가 콤팩트하면 $C \cap A_i \ne \emptyset$인 $i$는 유한 개이다. 거꾸로 $X = M$이 다양체이고 모든 콤팩트 집합이 유한 개의 $A_i$와만 만나면 $(A_i)_{i \in I}$는 국소 유한하다.
:::

:::english
Let $M$ be a smooth manifold. A **compact exhaustion** of $M$ is a sequence of compact sets with $K_j \subseteq \operatorname{Int} K_{j+1}$ and $\bigcup_j K_j = M$. A family $(A_i)_{i \in I}$ of subsets of a space $X$ is **locally finite** if every point has an open neighbourhood meeting only finitely many $A_i$. For $M \ne \emptyset$ a **sequence of balls** consists of charts $(U_k, x_k)$, centres $c_k$ and radii $r_k > 0$ with $C(c_k, 3r_k) \subseteq x_k(U_k)$ such that, writing $B_k = x_k^{-1}(B(c_k, r_k))$ and $B_k' = x_k^{-1}(B(c_k, 2r_k))$, every point $p$ of every open set $O$ satisfies $p \in B_k$ and $\overline{B_k'} \subseteq O$ for some $k$.

1. (Sequences of balls) Every nonempty $M$ has one; $\overline{B_k}$ and $\overline{B_k'}$ are compact.
2. (Exhaustion) Put $K_1 = \overline{B_1}$ and $K_{j+1} = \overline{B_1} \cup \cdots \cup \overline{B_N}$ with $N$ least such that $N \ge j + 1$ and $K_j \subseteq B_1 \cup \cdots \cup B_N$. This is a compact exhaustion. Hence every manifold has one.
3. Every compact subset of $M$ lies in some member of a given compact exhaustion.
4. (Locally finite covers by balls) A sequence of balls and an open cover $\mathcal{U}$ determine a set $\kappa \subseteq \mathbb{N}$ such that (i) the $B_k$, $k \in \kappa$, cover $M$, (ii) each $\overline{B_k'}$, $k \in \kappa$, lies in a member of $\mathcal{U}$, and (iii) $(\overline{B_k'})_{k \in \kappa}$ is locally finite.
5. (Locally finite families) Let $(A_i)$ be locally finite in $X$. (i) The closures form a locally finite family and $\overline{\bigcup A_i} = \bigcup \overline{A_i}$. (ii) A compact set meets only finitely many $A_i$; conversely, in a manifold a family such that every compact set meets only finitely many members is locally finite.
:::

## 직관

콤팩트 집합에서는 무엇이든 유한 개로 줄일 수 있습니다. 콤팩트하지 않은 다양체에서는 그럴 수 없지만, 콤팩트한 조각을 한 겹씩 넓혀 가며 겹마다 유한 개로 줄이는 일은 할 수 있습니다. $K_j$는 그 겹의 바깥 테두리입니다. $K_j$가 다음 것의 내부에 들어간다는 조건이 중요합니다. 덕분에 $K_j$와 $K_{j-1}$ 사이의 고리를 덮을 때, 그보다 조금 넓은 고리를 벗어나지 않는 작은 공만 쓸 수 있습니다. 그러면 어느 고리의 공도 몇 겹 떨어진 고리의 공과는 만나지 않고, 그것이 국소 유한입니다.

## 증명

:::idea
공의 열은 유리수로 번호를 매긴 좌표 공에서 얻는다. (4)에서는 고리 $K_j - \operatorname{Int} K_{j-1}$을 $\operatorname{Int} K_{j+1} - K_{j-2}$ 안의 공으로 덮는다. 유한 개를 뽑을 때에는 번호가 작은 것부터 차례로 모은다.
:::

:::hint
$K_i$와 만나는 공이 $j$번째 고리의 것이면 $j \le i + 1$임을 보여라.
:::

:::proof
**(1).** $(U_n, x_n)_{n \in A}$, $A \subseteq \mathbb{N}$을 $M$의 가산 아틀라스라 하자. $n \in A$, $c \in \mathbb{Q}^m$이고 $r$이 양의 유리수이며 $C(c, 3r) \subseteq x_n(U_n)$인 $(n, c, r)$ 전체의 집합 $J'$은 [[abstract-smooth-manifold|매끄러운 다양체]]의 (3)의 (i)의 $J$의 부분집합이므로 가산이다. $p \in O$라 하고 $p \in U_n$인 $n$을 잡는다. $x_n(U_n \cap O)$는 열린집합이므로 $C(x_n(p), 4r)$를 포함하는 양의 유리수 $r$이 있다. $\lVert c - x_n(p) \rVert < r$인 $c \in \mathbb{Q}^m$을 잡으면 $C(c, 3r) \subseteq C(x_n(p), 4r)$이므로 $(n, c, r) \in J'$이다. 이때 $p \in x_n^{-1}(B(c, r))$이고, 같은 항목의 (3)의 (ii)에 의해 $x_n^{-1}(B(c, 2r))$의 폐포는 $x_n^{-1}(C(c, 2r)) \subseteq O$이며 콤팩트하다. $M \ne \emptyset$이므로 $J'$은 공집합이 아니고, 가산이므로 자연수 전체에서 $J'$ 위로 가는 전사가 있다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]). 이 전사가 공의 열이다.

**(2).** $K_j$가 콤팩트하면 열린집합 $B_k$들이 $M$을 덮으므로 $K_j \subseteq B_1 \cup \cdots \cup B_N$인 $N$이 있고, 더 큰 $N$도 그러하므로 가장 작은 $N \ge j + 1$이 [[well-ordering-principle|정해진다]]. $K_{j+1}$은 콤팩트 집합 유한 개의 합집합이므로 콤팩트하다. $B_1 \cup \cdots \cup B_N$은 $K_{j+1}$에 포함되는 열린집합이므로 $K_j \subseteq \operatorname{Int} K_{j+1}$이다. 모든 $j$에서 $B_j \subseteq K_j$이므로 합집합은 $M$이다. $M = \emptyset$이면 모든 $j$에서 $K_j = \emptyset$으로 둔다.

**(3).** $\operatorname{Int} K_{j+1}$들은 $M$을 덮는 커지는 열린집합의 열이므로 $C$는 그 가운데 하나에 포함된다.

**(4).** $(K_j)$를 (2)의 소진, $K_0 = K_{-1} = \emptyset$이라 하고 자연수 $j$마다
$$
\begin{aligned}
L_j &= K_j - \operatorname{Int} K_{j-1}, \\
O_j &= \operatorname{Int} K_{j+1} - K_{j-2}
\end{aligned}
$$
로 두자. $L_j$는 $K_j$의 닫힌 부분집합이므로 [[closed-subset-of-compact|콤팩트]]하다. 콤팩트 집합 $K_{j-2}$는 하우스도르프 공간 $M$에서 닫혀 있으므로 $O_j$는 열린집합이고, $K_{j-2} \subseteq \operatorname{Int} K_{j-1}$이므로 $L_j \subseteq O_j$이다. $p \in M$에 대하여 $p \in K_j$인 가장 작은 $j$를 잡으면 $p \notin K_{j-1}$이므로 $p \in L_j$이다. 곧 $L_j$들은 $M$을 덮는다.

$\overline{B_k'} \subseteq O_j$이고 $\overline{B_k'}$을 포함하는 $\mathcal{U}$의 원소가 있는 $k$ 전체의 집합을 $S_j$라 하자. $p \in L_j$이면 $p \in W$인 $W \in \mathcal{U}$가 있고, 공의 열의 조건을 열린집합 $O_j \cap W$에 쓰면 $p \in B_k$인 $k \in S_j$가 있다. 따라서 $\{B_k : k \in S_j\}$는 콤팩트 집합 $L_j$를 덮고, $\{B_k : k \in S_j,\ k \le N\}$이 $L_j$를 덮는 $N$이 있다. 그런 가장 작은 $N$을 $N_j$라 하고 $T_j = \{k \in S_j : k \le N_j\}$, $\kappa = \bigcup_j T_j$로 둔다. (i)과 (ii)는 정한 방식에서 나온다.

(iii) $i$를 자연수라 하고 $k \in \kappa$에서 $\overline{B_k'} \cap K_i \ne \emptyset$이라 하자. $k \in T_j$인 $j$를 잡으면 $O_j \cap K_i \ne \emptyset$이다. $i \le j - 2$이면 $K_i \subseteq K_{j-2}$는 $O_j$와 만나지 않으므로 $j \le i + 1$이고, $k$는 유한집합 $T_1 \cup \cdots \cup T_{i+1}$에 든다. 모든 점은 어떤 $\operatorname{Int} K_i$에 들므로 가족은 국소 유한하다.

**(5).** (i) 열린집합 $O$가 $A_i$와 만나지 않으면 $\overline{A_i}$와도 만나지 않으므로 첫 주장이 성립한다. $\overline{A_i} \subseteq \overline{\bigcup A_i}$는 늘 성립한다. $p \notin \bigcup \overline{A_i}$라 하고 $p$의 열린 근방 $O$가 유한집합 $E \subseteq I$의 $A_i$들과만 만난다고 하자. $O - \bigcup_{i \in E} \overline{A_i}$는 $p$를 품는 열린집합이고 어느 $A_i$와도 만나지 않으므로 $p \notin \overline{\bigcup A_i}$이다.

(ii) $A_i$와 만나는 $i$가 유한 개뿐인 열린집합 전체는 $C$의 열린 덮개이고, 그 가운데 유한 개가 $C$를 덮는다. 거꾸로 $p \in M$이면 매끄러운 다양체의 (3)의 (ii)에 의해 $\overline{V}$가 콤팩트한 열린 근방 $V$가 있고, $V$와 만나는 $A_i$는 유한 개이다.
:::

## 예시와 반례

:::example[ℝᵐ 의 소진]
$K_j = C(0, j)$는 $\mathbb{R}^m$의 콤팩트 소진입니다. $(0, 1)$에서는 $K_j = [1/(j+2), 1 - 1/(j+2)]$가 콤팩트 소진입니다. $M$이 콤팩트하면 모든 $j$에서 $K_j = M$으로 둘 수 있고, $M$의 어떤 콤팩트 소진에서도 (3)에 의해 어느 번호부터는 $K_j = M$입니다.
:::

:::counterexample[내부에 드는 조건을 빼면]
$M = \mathbb{R}$에서 $K_j = [-j, 0] \cup [1/j, j]$로 두면 모두 콤팩트하고 $K_j \subseteq K_{j+1}$이며 합집합은 $\mathbb{R}$입니다. 그러나 콤팩트 집합 $[0, 1]$을 포함하는 $K_j$는 없습니다. $0$은 어느 $K_j$의 내부에도 들지 않습니다.
:::

:::counterexample[점마다 유한한 것과 국소 유한]
$\mathbb{R}$에서 $A_i = (0, 1/i)$, $i \in \mathbb{N}$은 국소 유한하지 않습니다. 모든 점은 유한 개의 $A_i$에만 들지만, $0$의 모든 근방은 모든 $A_i$와 만납니다. $A_i = \{1/i\}$도 국소 유한하지 않고, 이때 $\bigcup \overline{A_i}$는 $0$을 빠뜨리므로 닫혀 있지 않습니다.
:::

## 확인 질문

:::check[$M$이 콤팩트하면 (4)의 $\kappa$는 유한집합인가?]
그렇습니다. $M$ 자신이 콤팩트하므로 (5)의 (ii)에 의해 공집합이 아닌 $\overline{B_k'}$, $k \in \kappa$는 유한 개이고, 중심 $c_k$가 있으므로 $B_k'$은 공집합이 아닙니다.
:::

:::check[(4)에서 $\overline{B_k'}$을 포함하는 $\mathcal{U}$의 원소를 $k$마다 하나씩 정할 수 있는가?]
$\mathcal{U}$의 원소에 번호가 붙어 있으면 가장 작은 번호의 것으로 정할 수 있습니다. (4)는 그런 원소가 있다는 것만 말하고, 하나를 정해 주지는 않습니다.
:::
