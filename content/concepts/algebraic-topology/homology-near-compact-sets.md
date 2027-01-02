---
title: 콤팩트 집합 둘레의 호몰로지
title_en: Homology Near Compact Sets
aliases: [콤팩트 집합 둘레의 호몰로지, 여집합으로 나눈 호몰로지의 제한, 격자 근사, 차원보다 높은 호몰로지의 소멸, homology at a compact subset, vanishing above the dimension]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57N65"]
level: grad
summary: 위상다양체의 콤팩트 집합을 지운 쌍의 호몰로지는 차원보다 높은 차수에서 사라지고, 차원과 같은 차수의 류는 콤팩트 집합의 점마다 본 값으로 정해진다. 유클리드 공간의 볼록집합에서 시작해 마이어–비토리스 완전열로 볼록집합의 유한 합집합을 다루고, 작은 정육면체로 바깥에서 누르는 식으로 아무 콤팩트 집합에 이른 뒤 차트를 이어 붙인다.
requires: [module, topological-manifold, compact-space, convex-set, relative-singular-homology, interior-and-closure, hausdorff-space, deformation-retraction, homotopy-invariance-of-singular-homology, heine-borel-in-rn, distance-to-a-set, euclidean-metric-on-rn, compact-subset-of-hausdorff-is-closed, singular-mayer-vietoris-sequence, excision-theorem]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "36 Fundamental class, Theorem 36.3, pp. 107–108; 35절(Finish off the proof of Ȟ^p excision, topological manifolds, fundamental classes), Construction 35.9, pp. 105–106"
    checked: original
    note: "출처의 Theorem 36.3 은 닫힌집합 A 를 지운 쌍에서 (4)와, n차 호몰로지가 콤팩트 받침을 갖는 단면의 가군과 동형이라는 것을 말한다. 이 항목의 (5)는 그 가운데 단사인 부분을 콤팩트 집합에서 말한 것이다. 출처의 증명은 공에서 확인하고 합집합으로 넘어가는 마이어–비토리스의 단계까지 적고, 나머지를 Bredon 의 책에 미룬다. (1)의 식, (2)와 (3), 아무 콤팩트 집합으로 가는 단계는 이 항목에서 채웠다. 출처가 더하는 가산 기저와 좋은 덮개의 가정은 쓰지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $n \ge 1$과 $p$는 정수이다. 위상다양체와 차트는 [[topological-manifold|위상다양체]]의 것, 콤팩트 집합은 [[compact-space|콤팩트 공간]]의 것, 볼록은 [[convex-set|볼록집합]]의 것이다. 쌍의 호몰로지와 상대 순환은 [[relative-singular-homology|상대 특이 호몰로지]]의 것이고, 내부 $\operatorname{Int}$는 [[interior-and-closure|내부와 폐포]]의 것이다. 점 $x$에 대하여 $X - \{x\}$를 $X - x$로 줄여 쓴다.

**제한.** $X$가 위상공간이고 $L \subseteq K \subseteq X$이면, 쌍의 포함함수 $(X, X - K) \to (X, X - L)$이 유도하는 준동형
$$
\begin{aligned}
&H_p(X, X - K; R) \\
&\to H_p(X, X - L; R)
\end{aligned}
$$
에서 $\xi$의 값을 $\xi|_L$로 쓰고 $\xi$의 $L$로의 **제한**이라 한다. $L = \{x\}$이면 $\xi|_x$로 쓴다. $L' \subseteq L$이면 $(\xi|_L)|_{L'} = \xi|_{L'}$이다.

**격자 근사.** $K$가 $\mathbb{R}^n$의 콤팩트 집합이고 $j \ge 0$이 정수일 때, $a \in \mathbb{Z}^n$에 대하여
$$
\begin{aligned}
&Q_j(a) = \{y \in \mathbb{R}^n :\ \text{모든 } i \text{에서} \\
&\quad 2^{-j}a_i \le y_i \le 2^{-j}(a_i + 1)\}
\end{aligned}
$$
로 두고, $K$와 만나는 $Q_j(a)$ 전체의 합집합을 $K_j$로 쓴다.

다음이 성립한다.

1. (볼록집합) $K$가 $\mathbb{R}^n$의 콤팩트 볼록집합이고 $x \in K$이면, 모든 $p$에서 제한
   $$
   \begin{aligned}
   &H_p(\mathbb{R}^n, \mathbb{R}^n - K; R) \\
   &\to H_p(\mathbb{R}^n, \mathbb{R}^n - x; R)
   \end{aligned}
   $$
   는 동형사상이다.
2. (격자 근사의 성질) $K$가 $\mathbb{R}^n$의 콤팩트 집합이면 $K_j$는 $K$와 만나는 콤팩트 볼록집합 유한 개의 합집합이고, $K \subseteq \operatorname{Int} K_j$, $K_{j+1} \subseteq K_j$이다. $W$가 $K \subseteq W$인 열린집합이면 $K_j \subseteq W$인 $j$가 있다.
3. (근방으로 넓히기) $X$가 [[hausdorff-space|하우스도르프 공간]]이고 $K$가 $X$의 콤팩트 집합이라 하자.
   - (i) $\xi \in H_p(X, X - K; R)$이면 다음을 만족하는 열린집합 $W \supseteq K$가 있다. $K \subseteq L \subseteq W$인 모든 $L$에서 $\xi = \xi'|_K$인 $\xi' \in H_p(X, X - L; R)$가 있다.
   - (ii) $K \subseteq L \subseteq X$이고 $\xi \in H_p(X, X - L; R)$가 $\xi|_K = 0$을 만족하면 다음을 만족하는 열린집합 $W \supseteq K$가 있다. $K \subseteq L' \subseteq L \cap W$인 모든 $L'$에서 $\xi|_{L'} = 0$이다.
4. (차원보다 높은 차수) $M$이 $n$차원 위상다양체이고 $K$가 $M$의 콤팩트 집합이면, $p > n$일 때 $H_p(M, M - K; R)$는 영가군이다. 특히 $M$이 콤팩트이면 $p > n$일 때 $H_p(M; R)$는 영가군이다.
5. (점에서 정해진다) $M$이 $n$차원 위상다양체이고 $K$가 $M$의 콤팩트 집합이라 하자. $\xi \in H_n(M, M - K; R)$이고 모든 $x \in K$에서 $\xi|_x = 0$이면 $\xi = 0$이다.
:::

:::english
Let $R$ be a commutative ring with identity, and let $n \ge 1$ and $p$ be integers. Topological manifolds, charts, compact sets and convex sets are as usual. Homology of pairs and relative cycles are singular, and $\operatorname{Int}$ is the interior. For a point $x$ we abbreviate $X - \{x\}$ to $X - x$.

**Restriction.** Let $X$ be a topological space and $L \subseteq K \subseteq X$. The inclusion of pairs $(X, X - K) \to (X, X - L)$ induces a homomorphism
$$
\begin{aligned}
&H_p(X, X - K; R) \\
&\to H_p(X, X - L; R).
\end{aligned}
$$
The value of $\xi$ is written $\xi|_L$ and called the **restriction** of $\xi$ to $L$. For $L = \{x\}$ we write $\xi|_x$. If $L' \subseteq L$, then $(\xi|_L)|_{L'} = \xi|_{L'}$.

**Grid approximation.** Let $K$ be a compact subset of $\mathbb{R}^n$ and $j \ge 0$ an integer. For $a \in \mathbb{Z}^n$ put
$$
\begin{aligned}
&Q_j(a) = \{y \in \mathbb{R}^n :\ \text{for all } i, \\
&\quad 2^{-j}a_i \le y_i \le 2^{-j}(a_i + 1)\},
\end{aligned}
$$
and let $K_j$ be the union of all $Q_j(a)$ that meet $K$.

The following hold.

1. (Convex sets) If $K$ is a compact convex subset of $\mathbb{R}^n$ and $x \in K$, then the restriction
   $$
   \begin{aligned}
   &H_p(\mathbb{R}^n, \mathbb{R}^n - K; R) \\
   &\to H_p(\mathbb{R}^n, \mathbb{R}^n - x; R)
   \end{aligned}
   $$
   is an isomorphism for every $p$.
2. (Properties of the grid approximation) If $K$ is a compact subset of $\mathbb{R}^n$, then $K_j$ is a union of finitely many compact convex sets that meet $K$, and $K \subseteq \operatorname{Int} K_j$, $K_{j+1} \subseteq K_j$. If $W$ is an open set with $K \subseteq W$, then $K_j \subseteq W$ for some $j$.
3. (Extending to a neighbourhood) Let $X$ be a Hausdorff space and $K$ a compact subset of $X$.
   - (i) If $\xi \in H_p(X, X - K; R)$, there is an open set $W \supseteq K$ with the following property. For every $L$ with $K \subseteq L \subseteq W$ there is $\xi' \in H_p(X, X - L; R)$ with $\xi = \xi'|_K$.
   - (ii) If $K \subseteq L \subseteq X$ and $\xi \in H_p(X, X - L; R)$ satisfies $\xi|_K = 0$, there is an open set $W \supseteq K$ with the following property. For every $L'$ with $K \subseteq L' \subseteq L \cap W$ we have $\xi|_{L'} = 0$.
4. (Above the dimension) If $M$ is an $n$-dimensional topological manifold and $K$ is a compact subset of $M$, then $H_p(M, M - K; R)$ is zero for $p > n$. In particular, if $M$ is compact, then $H_p(M; R)$ is zero for $p > n$.
5. (Determined at points) Let $M$ be an $n$-dimensional topological manifold and $K$ a compact subset of $M$. If $\xi \in H_n(M, M - K; R)$ and $\xi|_x = 0$ for every $x \in K$, then $\xi = 0$.
:::

## 직관

$H_p(X, X - K)$는 $K$ 바깥에서 일어나는 일을 모두 잊은 호몰로지입니다. 사슬의 경계가 $K$에 닿지만 않으면 순환으로 칩니다. $K$가 한 점이면 그 점 둘레만 보는 것이고, $K = X$이면 아무것도 잊지 않으므로 보통의 호몰로지입니다. 그래서 $K$를 키워 가는 일은 점 하나의 정보에서 전체의 정보로 가는 길이 됩니다.

제한은 이 길을 거꾸로 걷습니다. (5)는 차수가 $n$일 때 점마다 본 값을 모두 알면 류를 안다고 말합니다. 위상다양체의 가장 높은 차수의 호몰로지를 점마다의 값으로 다룰 수 있는 까닭이 여기에 있습니다.

증명은 작은 것에서 큰 것으로 갑니다. 볼록집합은 바깥에서 보면 점과 다르지 않습니다. 두 집합에서 맞으면 마이어–비토리스 완전열로 합집합에서도 맞는데, 이때 교집합에서도 맞아야 합니다. 볼록집합끼리의 교집합은 볼록하므로 볼록집합 유한 개의 합집합까지는 막힘이 없습니다.

콤팩트 집합은 볼록집합 유한 개의 합집합이 아닐 수 있습니다. 여기서는 바깥에서 작은 정육면체로 덮어 누릅니다. (3)은 사슬 하나가 콤팩트 집합에 실려 있다는 사실의 다른 말입니다. $K$에 닿지 않는 경계는 $K$를 품는 조금 더 큰 열린집합에도 닿지 않으므로, $K$ 둘레의 류는 이미 조금 더 큰 집합 둘레의 류입니다. 정육면체의 크기는 미리 $2^{-j}$로 정해 두었으므로 근방을 하나씩 고를 필요가 없습니다.

하우스도르프라는 가정은 콤팩트 집합의 여집합이 열린집합이라고 말하는 모든 곳, 곧 (3)과 마이어–비토리스 완전열과 절제에 쓰입니다. 국소 유클리드라는 가정은 차트로 옮기는 단계와 (4), (5)의 차수 $n$에 쓰입니다.

## 증명

:::idea
볼록집합에서는 점을 지운 공간과 집합을 지운 공간이 같은 구면으로 변형 수축된다. (4)와 (5)를 한꺼번에 놓고 볼록집합, 볼록집합의 유한 합집합, $\mathbb{R}^n$의 콤팩트 집합, 차트에 드는 콤팩트 집합, 일반의 콤팩트 집합의 차례로 넓힌다.
:::

:::hint
(1)에서는 $K$를 안에 품는, $x$가 중심인 큰 구면을 잡으십시오. $K$ 밖의 점을 $x$에서 뻗은 반직선을 따라 구면까지 옮기는 동안 $K$에 들어갈 수 있습니까?
:::

:::hint
$\mathbb{R}^n$의 아무 콤팩트 집합 $K$에서 (5)를 보일 때는, $\xi$를 $K_j$까지 넓힌 류가 $K$의 점이 아닌 $K_j$의 점에서도 $0$인지 물어야 합니다. $K_j$의 정육면체마다 $K$의 점이 있다는 것을 쓰십시오.
:::

:::proof
계수 $R$를 적지 않는다.

**(1).** $K$는 유계이므로 $K$의 모든 점 $y$에서 $\lVert y - x \rVert < s$인 $s > 0$이 있다. $S = \{y \in \mathbb{R}^n : \lVert y - x \rVert = s\}$로 두고, $y \ne x$와 $t \in [0, 1]$에서
$$
\begin{aligned}
&F(y, t) = x + \theta(y, t)(y - x), \\
&\theta(y, t) = (1 - t) + \frac{ts}{\lVert y - x \rVert}
\end{aligned}
$$
로 두자. $F$는 연속이고 $\theta(y, t) > 0$이므로 $F(y, t) \ne x$이다. $F(y, 0) = y$, $F(y, 1) \in S$이고 $y \in S$이면 $F(y, t) = y$이다. 그러므로 $F$는 $\mathbb{R}^n - x$에서 $S$로의 [[deformation-retraction|변형 수축]]이다.

$y \notin K$이면 $F(y, t) \notin K$임을 보이자. $\lVert y - x \rVert > s$이면 $\lVert F(y, t) - x \rVert = (1 - t)\lVert y - x \rVert + ts \ge s$이므로 그렇다. $\lVert y - x \rVert \le s$이면 $\theta = \theta(y, t) \ge 1$이다. 만약 $F(y, t) \in K$이면 $y = (1 - \theta^{-1})x + \theta^{-1}F(y, t)$는 $K$의 두 점을 잇는 선분에 들어 $y \in K$가 되므로 모순이다. 따라서 $F$를 제한한 것은 $\mathbb{R}^n - K$에서 $S$로의 변형 수축이다.

[[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)에 의해 $S \to \mathbb{R}^n - K$와 $S \to \mathbb{R}^n - x$는 모든 차수의 호몰로지에서 동형사상을 유도하고, 따라서 $\mathbb{R}^n - K \to \mathbb{R}^n - x$도 그렇다. 상대 특이 호몰로지의 (3)의 (iv)를 $\mathbb{R}^n$의 항등함수가 주는 쌍의 사상 $(\mathbb{R}^n, \mathbb{R}^n - K) \to (\mathbb{R}^n, \mathbb{R}^n - x)$에 쓰면 된다.

**(2).** $K$는 유계이므로 $K$와 만나는 $Q_j(a)$는 유한 개이다. $Q_j(a)$는 닫혀 있고 유계이므로 콤팩트이고([[heine-borel-in-rn|하이네–보렐 정리]]의 (3)), 성분마다의 부등식으로 정해지므로 볼록하다.

$x \in K$라 하자. $i$마다 $x_i$를 품는 열린구간
$$
\begin{aligned}
J_i = \bigl(&2^{-j}(\lceil 2^jx_i \rceil - 1), \\
&2^{-j}(\lfloor 2^jx_i \rfloor + 1)\bigr)
\end{aligned}
$$
을 둔다. $y_i \in J_i$이면 $x_i$와 $y_i$를 함께 품는 $[2^{-j}b, 2^{-j}(b + 1)]$($b \in \mathbb{Z}$)이 있다. $2^jx_i$가 정수가 아니면 $b = \lfloor 2^jx_i \rfloor$이고, 정수이면 $y_i \ge x_i$일 때 $b = 2^jx_i$, $y_i < x_i$일 때 $b = 2^jx_i - 1$이다. 그러므로 $J_1 \times \cdots \times J_n$의 모든 점은 $x$를 품는 어떤 $Q_j(a)$에 들고, 이 열린집합은 $K_j$의 부분집합이다. 곧 $x \in \operatorname{Int} K_j$이다.

$b_i = \lfloor a_i/2 \rfloor$이면 $Q_{j+1}(a) \subseteq Q_j(b)$이다. $2b_i \le a_i$이고 $a_i + 1 \le 2b_i + 2$이기 때문이다. $Q_{j+1}(a)$가 $K$와 만나면 $Q_j(b)$도 만나므로 $K_{j+1} \subseteq K_j$이다.

$W$가 $K$를 품는 열린집합이라 하자. $K = \emptyset$이면 $K_0 = \emptyset$이고, $W = \mathbb{R}^n$이면 분명하다. 둘 다 아니면 $x$에서의 값이 $\operatorname{dist}(x, \mathbb{R}^n - W)$인 함수는 연속이고([[distance-to-a-set|집합까지의 거리]]의 (3)) $K$에서 양수이므로(같은 항목의 (5)) $K$에서 양수인 최솟값 $\varepsilon$을 갖는다(하이네–보렐 정리의 (4)). $n2^{-j} < \varepsilon$인 $j$를 잡자. $y \in K_j$이면 $y$와 같은 정육면체에 드는 $x \in K$가 있고 $\lVert x - y \rVert \le n2^{-j} < \varepsilon$([[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3))이므로 $y \in W$이다.

**(3).** 사슬은 콤팩트 집합에 실린다. 곧 $e \in C_q(X - K)$이면 $e \in C_q(T)$인 콤팩트 집합 $T \subseteq X - K$가 있다(상대 특이 호몰로지의 (6)). $X$는 하우스도르프 공간이므로 $T$는 닫힌집합이고([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)), $W = X - T$는 $K$를 품는 열린집합이다.

(i) $\xi = [c]$인 상대 순환 $c$를 잡고 $e = \partial c$에 위의 $T$와 $W$를 잡자. $K \subseteq L \subseteq W$이면 $\partial c \in C_{p-1}(T) \subseteq C_{p-1}(X - L)$이므로 $c$는 $(X, X - L)$의 상대 순환이다. 그 류를 $\xi'$이라 하면 $\xi'|_K = \xi$이다.

(ii) $\xi = [c]$, $\partial c \in C_{p-1}(X - L)$이라 하자. $\xi|_K = 0$이므로 $c = \partial d + e$인 $d \in C_{p+1}(X)$와 $e \in C_p(X - K)$가 있다. 이 $e$에 위의 $T$와 $W$를 잡자. $K \subseteq L' \subseteq L \cap W$이면 $e \in C_p(T) \subseteq C_p(X - L')$이므로 $c$는 $(X, X - L')$의 상대 경계이고 $\xi|_{L'} = 0$이다.

**(4)와 (5).** $K$가 $M$의 콤팩트 집합일 때, 모든 $p > n$에서 $H_p(M, M - K) = 0$이고 (5)가 성립한다는 말을 $P(M, K)$라 하자. $M$의 콤팩트 집합은 닫혀 있다. $K = \emptyset$이면 $H_p(M, M) = 0$이므로 $P(M, \emptyset)$은 맞다.

*(가) 합집합.* $A$, $B$가 $M$의 콤팩트 집합이고 $P(M, A)$, $P(M, B)$, $P(M, A \cap B)$가 맞으면 $P(M, A \cup B)$도 맞다. $M - A$와 $M - B$는 열린집합이고 그 교집합은 $M - (A \cup B)$, 합집합은 $M - (A \cap B)$이므로 [[singular-mayer-vietoris-sequence|특이 호몰로지의 마이어–비토리스 완전열]]의 (3)에서 다음이 완전하다.
$$
\begin{aligned}
&H_{p+1}(M, M - (A \cap B)) \\
&\to H_p(M, M - (A \cup B)) \\
&\to H_p(M, M - A) \\
&\qquad \oplus H_p(M, M - B)
\end{aligned}
$$
$p \ge n$이면 첫 가군은 영가군이므로, $\xi$를 $(\xi|_A, -\xi|_B)$로 보내는 둘째 준동형은 단사이다. $p > n$이면 셋째 가군도 영가군이므로 $H_p(M, M - (A \cup B)) = 0$이다. $p = n$이고 $\xi$가 $A \cup B$의 모든 점에서 $0$으로 제한되면, $\xi|_A$와 $\xi|_B$도 $A$와 $B$의 모든 점에서 그러하므로 둘 다 $0$이고 $\xi = 0$이다.

*(나) 볼록집합의 유한 합집합.* $K$가 $\mathbb{R}^n$의 콤팩트 볼록집합 $C_1, \dots, C_m$의 합집합이면 $P(\mathbb{R}^n, K)$가 맞음을 $m$에 대한 귀납으로 보인다. $C_i$는 공집합이어도 된다. $m = 0$이면 $K = \emptyset$이다. $m = 1$이고 $x \in K$이면 (1)의 제한은 동형사상이고, 위상다양체의 (2)에 의해 $p > n$에서 $H_p(\mathbb{R}^n, \mathbb{R}^n - x) = 0$이므로 $P(\mathbb{R}^n, K)$가 맞다. $m \ge 2$이면 $A = C_1 \cup \cdots \cup C_{m-1}$, $B = C_m$으로 두자. $A \cap B$는 콤팩트 볼록집합 $C_i \cap C_m$($1 \le i \le m - 1$)의 합집합이므로(볼록집합의 (2), 하우스도르프 공간의 콤팩트 부분집합의 (3)) 귀납 가정과 (가)를 쓸 수 있다.

*(다) $\mathbb{R}^n$의 콤팩트 집합.* $K$가 $\mathbb{R}^n$의 콤팩트 집합이고 $\xi \in H_p(\mathbb{R}^n, \mathbb{R}^n - K)$라 하자. (3)의 (i)과 (2)에 의해 $\xi = \xi'|_K$인 $j$와 $\xi' \in H_p(\mathbb{R}^n, \mathbb{R}^n - K_j)$가 있다. (2)와 (나)에 의해 $P(\mathbb{R}^n, K_j)$는 맞다. $p > n$이면 $\xi' = 0$이므로 $\xi = 0$이다.

$p = n$이고 모든 $x \in K$에서 $\xi|_x = 0$이라 하자. $y \in K_j$이면 $y$를 품고 $K$와 만나는 $Q = Q_j(a)$가 있다. $x \in K \cap Q$를 하나 잡으면 $(\xi'|_Q)|_x = \xi|_x = 0$이므로 (1)에 의해 $\xi'|_Q = 0$이고, $\xi'|_y = (\xi'|_Q)|_y = 0$이다. 그러므로 $\xi'$은 $K_j$의 모든 점에서 $0$으로 제한되고, $\xi' = 0$, $\xi = 0$이다.

*(라) 차트에 드는 콤팩트 집합.* $(U, \varphi)$가 $M$의 차트이고 $K \subseteq U$라 하자. $L \subseteq K$가 콤팩트 집합이면 [[excision-theorem|절제 정리]]의 (4)와 $\varphi_*$에서
$$
\begin{aligned}
&H_p(M, M - L) \\
&\cong H_p(U, U - L) \\
&\cong H_p(\mathbb{R}^n, \mathbb{R}^n - \varphi(L))
\end{aligned}
$$
을 얻고, 이 동형은 $L = K$에서 $L = \{x\}$로 가는 제한과 맞바뀐다. $\varphi(K)$는 콤팩트이므로 (다)에서 $P(M, K)$를 얻는다.

*(마) 일반의 경우.* 위상다양체의 (4)의 (i)에 의해 $K = K_1 \cup \cdots \cup K_r$이고 각 $K_i$는 어떤 차트의 $U_i$에 드는 콤팩트 집합이다(격자 근사의 $K_j$와는 상관이 없다). $r$에 대한 귀납으로 $P(M, K)$를 보인다. $r = 0$이면 $K = \emptyset$이다. $r \ge 1$이면 $A = K_1 \cup \cdots \cup K_{r-1}$, $B = K_r$로 두자. $P(M, A)$는 귀납 가정이고, $B$와 $A \cap B$는 $U_r$에 드는 콤팩트 집합이므로 (라)에 의해 $P(M, B)$와 $P(M, A \cap B)$가 맞다. (가)를 쓴다.

$M$이 콤팩트이면 $K = M$으로 두고 $H_p(M, \emptyset) \cong H_p(M)$을 쓴다.
:::

## 예시와 반례

:::example[점 유한 개]
$K = \{x_1, \dots, x_m\}$이 $\mathbb{R}^n$의 서로 다른 점 $m$개이면 $\xi$를 $(\xi|_{x_1}, \dots, \xi|_{x_m})$으로 보내는 준동형은 $H_n(\mathbb{R}^n, \mathbb{R}^n - K; R)$에서 $R$와 동형인 가군 $m$개의 직합으로 가는 동형사상입니다. 단사인 것은 (5)입니다. 전사인 것은 점마다 서로소인 열린 공을 잡고 [[excision-theorem|절제 정리]]의 (4)와 [[relative-singular-homology|상대 특이 호몰로지]]의 (7)을 쓰면 나옵니다. 점마다의 값은 서로 아무 상관이 없습니다.
:::

:::example[공 하나의 점들]
$K = \mathbb{B}^n$이면 사정이 다릅니다. (1)에 의해 모든 $x \in \mathbb{B}^n$에서 제한 $H_n(\mathbb{R}^n, \mathbb{R}^n - \mathbb{B}^n; R) \to H_n(\mathbb{R}^n, \mathbb{R}^n - x; R)$는 동형사상입니다. 그러므로 한 점에서의 값을 알면 공의 모든 점에서의 값을 압니다.
:::

:::counterexample[차원보다 낮은 차수의 류]
(5)에서 차수 $n$을 더 낮은 차수로 바꿀 수 없습니다. $M = K = \mathbb{S}^n$이라 합시다. $H_0(\mathbb{S}^n, \emptyset; \mathbb{Z})$는 $\mathbb{Z}$와 동형이므로 $0$이 아닌 류 $\xi$가 있습니다. 그러나 [[topological-manifold|위상다양체]]의 (2)에 의해 모든 $x$에서 $H_0(\mathbb{S}^n, \mathbb{S}^n - x; \mathbb{Z})$는 영가군이므로 $\xi|_x = 0$입니다. 낮은 차수의 류는 점 하나의 둘레에서는 보이지 않습니다.
:::

:::counterexample[볼록하지 않은 집합]
(1)에서 볼록하다는 가정을 뺄 수 없습니다. $K$가 $\mathbb{R}^n$의 서로 다른 두 점의 집합이면 위의 예에 의해 $H_n(\mathbb{R}^n, \mathbb{R}^n - K; \mathbb{Z})$는 $\mathbb{Z} \oplus \mathbb{Z}$와 동형이고, 한 점으로의 제한은 단사가 아닙니다.
:::

## 확인 질문

:::check[구면을 지운 쌍]
$n \ge 2$이고 $K = \mathbb{S}^{n-1} \subseteq \mathbb{R}^n$일 때, (5)에 의하면 $\xi \in H_n(\mathbb{R}^n, \mathbb{R}^n - K; R)$는 $K$의 점마다 본 값으로 정해집니다. 이 가군은 무엇과 동형입니까?

---

$R$와 동형입니다. $\mathbb{R}^n$은 축약가능하므로 $H_n(\mathbb{R}^n, \mathbb{R}^n - K; R) \cong \tilde{H}_{n-1}(\mathbb{R}^n - K; R)$입니다. $\mathbb{R}^n - K$는 열린 공과 공의 바깥으로 갈라지고, 열린 공은 축약가능하며 바깥은 구면 $\mathbb{S}^{n-1}$과 호모토피 동치입니다. $n - 1 \ge 1$이므로 $H_{n-1}$은 바깥에서만 나오고 $R$와 동형입니다.
:::

:::check[넓히는 단계에서 잃는 것]
(다)에서 $\xi'$은 $\xi$로 하나로 정해집니까? 증명에 문제가 없습니까?

---

하나로 정해질 필요가 없습니다. $\xi'|_K = \xi$인 것을 하나 잡아 그것이 $0$임을 보이면 $\xi = 0$입니다. $\xi'|_K = 0$인 것만으로 $\xi' = 0$이라고 말하지 않았고, $K_j$의 정육면체마다 $K$의 점이 있다는 것으로 따로 보였습니다.
:::
