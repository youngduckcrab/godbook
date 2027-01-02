---
title: 보완되는 부분공간
title_en: Complemented Subspace
aliases: [보완 부분공간, 닫힌 여공간, 유계 사영, 사영 작용소, 왼쪽 역과 오른쪽 역, complemented subspace, topological complement, bounded projection]
kind: definition
field: functional-analysis
msc: ["46B20", "46B25", "47A05"]
level: grad
summary: 노름공간의 부분공간이 유계 사영의 상일 때 보완된다고 한다. 정렬 가분인 공간의 유한차원 부분공간, 몫이 유한차원인 닫힌 부분공간, 힐베르트 공간의 닫힌 부분공간은 보완된다. 정렬 가분인 바나흐 공간에서는 닫힌 여공간이 있는 것과 같은 말이고, 상이 닫혀 있는지와 한쪽 역이 있는지를 이 말로 판정한다.
requires: [three-principles-of-banach-spaces, norm-preserving-extension-theorem, quotient-of-a-normed-space, well-orderably-separable-space, closed-sets-selection-theorem, internal-direct-sum-of-submodules, operators-bounded-below, open-mapping-theorem-for-bounded-operators, space-of-bounded-operators, banach-space, normed-space, norms-on-finite-dimensional-spaces, orthogonal-decomposition-of-a-hilbert-space, hilbert-space, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, dimension-over-a-field, basis-over-a-field, quotient-module]
sources:
  - ref: waterstraat-fredholm-operators
    loc: "1.1절, Lemma 1.1.6, Definition 1.1.7, Theorem 1.1.8, Lemma 1.1.9 (p.8), 그 뒤의 문단, Lemma 1.1.10, Lemma 1.1.11 과 그 앞의 문단 (p.9)"
    checked: original
    note: "출처는 닫힌 여공간이 있는 부분공간을 보완된다고 부른다. 이 항목은 유계 사영의 상이라는 것으로 정하고, 정렬 가분인 바나흐 공간에서 두 정의가 같다는 것을 (2)에 둔다. Lemma 1.1.6 은 (2), Lemma 1.1.9 는 (3), p.9 의 첫 문단은 (4), Theorem 1.1.8 은 (5), Lemma 1.1.11 은 (6)에 해당하고, 상에 여공간을 더한 공간에서 열린 사상 정리를 쓰는 (6)의 길은 출처의 Lemma 1.1.11 의 것이다. Lemma 1.1.10 은 유계가 아닌 범함수의 핵이 여차원 1 이고 닫혀 있지 않다는 것이다. 반례 '유계 작용소의 상이 아닌 여차원 $1$의 부분공간'과 같은 발상이다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "closedComplemented_iff_isClosed_exists_isClosed_isCompl (Analysis/Normed/Module/Complemented.lean:141); Submodule.ClosedComplemented.of_finiteDimensional (Analysis/LocallyConvex/HahnBanach.lean:122); closed_complemented_range_of_isCompl_of_ker_eq_bot (Analysis/Normed/Operator/Banach.lean:528)"
    checked: original
    note: "연속인 사영으로 정하는 정의와 (2), (3), 그리고 단사인 작용소의 경우의 (6)에 해당하는 형식 진술이다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 2.0.5 Corollary (p.6)"
    checked: original
    note: "힐베르트 공간의 닫힌 부분공간마다 그 위로의 직교사영과 직교여공간이 있다는 것을 선택 없이 얻는다((5))."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$, 노름공간, 곱 $X \times Y$의 노름은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 몫노름과 $\pi_M$은 [[quotient-of-a-normed-space|노름공간의 몫]]의 것이다. $\mathscr{L}(X, Y)$, $\mathscr{L}(X)$와 합성 $ST$는 [[space-of-bounded-operators|유계 작용소의 공간]], 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], 유한차원은 [[dimension-over-a-field|체 위의 차원]], 아래에서 어림된다는 것은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]], 열린 사상은 [[open-mapping-theorem-for-bounded-operators|유계 작용소의 열린 사상 정리]]의 것이다. $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이다.

**유계 사영.** $P \in \mathscr{L}(X)$가 $P^2 = P$를 만족하면 $P$를 $X$의 **유계 사영**(bounded projection)이라 한다.

**보완되는 부분공간.** $X$의 부분공간 $M$이 $X$에서 **보완된다**(complemented)는 것은 정확히 $\operatorname{Ran} P = M$인 유계 사영 $P \in \mathscr{L}(X)$가 있다는 것이다.

**닫힌 여공간.** $M$, $N$이 $X$의 부분공간이고 $X$가 $M$, $N$의 내부 직합이며 $N$이 닫힌집합일 때 $N$을 $M$의 **닫힌 여공간**(closed complement)이라 한다.

다음이 성립한다.

1. (사영이 주는 분해) $P$가 $X$의 유계 사영이고 $M = \operatorname{Ran} P$, $N = \operatorname{Ker} P$라 하자.
   - (i) $i_X - P$도 유계 사영이고 그 상은 $N$, 핵은 $M$이다. $M$과 $N$은 닫힌 부분공간이고 $X$는 $M$, $N$의 내부 직합이다. 모든 $m \in M$에서 $Pm = m$이다.
   - (ii) $x$를 $(Px, x - Px)$로 보내는 사상 $X \to M \times N$은 전단사인 유계 작용소이고 역도 유계 작용소이다.
   - (iii) $n$을 $n + M$으로 보내는 사상 $N \to X/M$은 전단사인 유계 작용소이고 역도 유계 작용소이다.
2. (닫힌 여공간으로 판정하기) $X$가 정렬 가분인 바나흐 공간이면, $M$이 $X$에서 보완되는 것은 정확히 $M$이 닫힌집합이고 닫힌 여공간을 가질 때이다.
3. (유한차원 부분공간) $X$가 정렬 가분이면 $X$의 유한차원 부분공간은 모두 보완된다.
4. (유한차원인 몫) $M$이 $X$의 닫힌 부분공간이고 $X/M$이 유한차원이면 $M$은 보완되고, 차원이 $\dim_{\mathbb{K}} (X/M)$인 닫힌 여공간을 갖는다. $X$에 대한 가정은 없다.
5. (힐베르트 공간) $X$가 [[hilbert-space|힐베르트 공간]]이면 $X$의 닫힌 부분공간은 모두 보완된다.
6. (상이 닫혀 있을 조건) $X$가 정렬 가분인 바나흐 공간이고 $Y$가 바나흐 공간이며 $T \in \mathscr{L}(X, Y)$라 하자.
   - (i) $\operatorname{Ran} T$가 정렬 가분인 닫힌 여공간을 가지면, $\operatorname{Ran} T$는 $Y$의 닫힌집합이고 $Y$에서 보완된다. $Y$가 정렬 가분이면 모든 닫힌 여공간이 정렬 가분이다.
   - (ii) 벡터공간의 [[quotient-module|몫]] $Y/\operatorname{Ran} T$가 유한차원이면, $\operatorname{Ran} T$는 닫힌집합이고 $Y$에서 보완된다. $Y$의 정렬 가분은 가정하지 않는다.
7. (한쪽 역) $T \in \mathscr{L}(X, Y)$라 하자. $X$, $Y$에 대한 가정은 없다.
   - (i) $RT = i_X$인 $R \in \mathscr{L}(Y, X)$가 있는 것은 정확히 $T$가 아래에서 어림되고 $\operatorname{Ran} T$가 $Y$에서 보완될 때이다.
   - (ii) $TR = i_Y$인 $R \in \mathscr{L}(Y, X)$가 있는 것은 정확히 $T$가 전사인 열린 사상이고 $\operatorname{Ker} T$가 $X$에서 보완될 때이다.
8. (가분인 경우) $X$가 가분 바나흐 공간이면 (2)와 (6)의 (ii)가, $X$가 가분이면 (3)이, $X$와 $Y$가 가분 바나흐 공간이면 (6)의 (i)이 모든 닫힌 여공간에 대하여, 정렬 가분에 대한 가정 없이 성립한다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, the norm of $X \times Y$, Banach spaces, well-orderable separability, the quotient norm and $\pi_M$, $\mathscr{L}(X, Y)$, $\mathscr{L}(X)$ and compositions $ST$, kernels and ranges, the identity $i_X$, internal direct sums, finite dimension, operators bounded below and open maps are as in the corresponding entries. $X$ and $Y$ are normed spaces over $\mathbb{K}$.

**Bounded projections.** If $P \in \mathscr{L}(X)$ satisfies $P^2 = P$, then $P$ is called a **bounded projection** of $X$.

**Complemented subspaces.** A subspace $M$ of $X$ is **complemented** in $X$ if and only if there is a bounded projection $P \in \mathscr{L}(X)$ with $\operatorname{Ran} P = M$.

**Closed complements.** If $M$, $N$ are subspaces of $X$, $X$ is the internal direct sum of $M$, $N$, and $N$ is closed, then $N$ is called a **closed complement** of $M$.

The following hold.

1. (The decomposition given by a projection) Let $P$ be a bounded projection of $X$, $M = \operatorname{Ran} P$ and $N = \operatorname{Ker} P$.
   - (i) $i_X - P$ is also a bounded projection, with range $N$ and kernel $M$. $M$ and $N$ are closed subspaces and $X$ is the internal direct sum of $M$, $N$. We have $Pm = m$ for every $m \in M$.
   - (ii) The map $X \to M \times N$ sending $x$ to $(Px, x - Px)$ is a bijective bounded operator with bounded inverse.
   - (iii) The map $N \to X/M$ sending $n$ to $n + M$ is a bijective bounded operator with bounded inverse.
2. (Criterion by closed complements) If $X$ is a well-orderably separable Banach space, then $M$ is complemented in $X$ if and only if $M$ is closed and has a closed complement.
3. (Finite-dimensional subspaces) If $X$ is well-orderably separable, then every finite-dimensional subspace of $X$ is complemented.
4. (Finite-dimensional quotients) If $M$ is a closed subspace of $X$ and $X/M$ is finite-dimensional, then $M$ is complemented and has a closed complement of dimension $\dim_{\mathbb{K}} (X/M)$. There is no assumption on $X$.
5. (Hilbert spaces) If $X$ is a Hilbert space, then every closed subspace of $X$ is complemented.
6. (Conditions for closed range) Let $X$ be a well-orderably separable Banach space, $Y$ a Banach space and $T \in \mathscr{L}(X, Y)$.
   - (i) If $\operatorname{Ran} T$ has a well-orderably separable closed complement, then $\operatorname{Ran} T$ is closed in $Y$ and complemented in $Y$. If $Y$ is well-orderably separable, every closed complement is well-orderably separable.
   - (ii) If the quotient vector space $Y/\operatorname{Ran} T$ is finite-dimensional, then $\operatorname{Ran} T$ is closed and complemented in $Y$. Well-orderable separability of $Y$ is not assumed.
7. (One-sided inverses) Let $T \in \mathscr{L}(X, Y)$. There is no assumption on $X$, $Y$.
   - (i) There is $R \in \mathscr{L}(Y, X)$ with $RT = i_X$ if and only if $T$ is bounded below and $\operatorname{Ran} T$ is complemented in $Y$.
   - (ii) There is $R \in \mathscr{L}(Y, X)$ with $TR = i_Y$ if and only if $T$ is a surjective open map and $\operatorname{Ker} T$ is complemented in $X$.
8. (The separable case) Without the assumptions on well-orderable separability, (2) and (6)(ii) hold if $X$ is a separable Banach space, (3) holds if $X$ is separable, and (6)(i) holds for every closed complement if $X$ and $Y$ are separable Banach spaces.
:::

## 직관

벡터공간의 부분공간 $M$에 남은 방향을 맡는 부분공간 $N$을 짝지으면 벡터마다 $M$ 성분과 $N$ 성분이 정해집니다. 노름이 있으면 물을 것이 하나 늘어납니다. 벡터를 조금 바꾸면 성분도 조금만 바뀔까요? 그렇게 나눌 수 있는 $M$이 보완되는 부분공간입니다.

평면에서 두 직선으로 좌표를 잡는 일을 떠올리면 됩니다. 두 직선이 거의 겹쳐 있으면 짧은 벡터도 성분이 아주 길어질 수 있습니다. 무한차원에서는 두 부분공간 사이의 각이 방향에 따라 얼마든지 작아질 수 있어서, 성분의 크기를 누르는 상수가 없을 수 있습니다.

(2)는 정렬 가분인 바나흐 공간에서는 두 조각이 닫혀 있는지만 보면 된다는 말입니다. (3)–(5)는 보완된다는 것이 보장되는 세 경우입니다. 정렬 가분인 공간의 유한차원인 조각은 범함수 몇 개로 잘라 낼 수 있고, 몫이 유한차원이면 벡터 몇 개로 남은 방향을 채울 수 있으며, 힐베르트 공간에는 수직인 방향이 있습니다.

(6)은 처음 보면 뜻밖입니다. 상이 닫혀 있는지를 직접 살피지 않고, 상을 뺀 나머지가 작다는 것만으로 상이 닫혀 있다는 결론을 얻습니다. 유계 작용소의 상이라는 것이 쓰입니다. 아무 부분공간이나 이렇지는 않습니다.

## 증명

:::idea
(2)와 (6)은 두 조각의 곱에서 전체로 가는 전단사에 열린 사상 정리를 쓴다. (3)은 쌍대 기저로, (4)는 몫의 기저를 들어 올려 사영을 쓴다. (7)은 사영을 식으로 적는다.
:::

:::hint
(4)에서 $X/M$의 기저의 대표를 골라 만든 선형사상 $S : X/M \to X$에 대하여 $S \pi_M$은 어떤 사영인가?
:::

:::hint
(6)에서 $(\xi, v)$를 $\widetilde{T}\xi + v$로 보내는 $(X/\operatorname{Ker} T) \times V \to Y$를 생각한다.
:::

:::proof
**(1).** (i) $Q = i_X - P$라 하자. $Q^2 = i_X - 2P + P^2 = Q$이다. $m = Px$이면 $Pm = P^2 x = m$이므로, $m \in M$인 것은 정확히 $Pm = m$일 때, 곧 $Qm = 0_X$일 때이다. 따라서 $M = \operatorname{Ker} Q$이고, $P$와 $Q$를 바꾸면 $N = \operatorname{Ran} Q$이다. 유계 작용소의 핵은 닫힌 부분공간이다. $x = Px + Qx$이므로 $M + N = X$이고, $x \in M \cap N$이면 $x = Px = 0_X$이다.

(ii) $x$를 $(Px, Qx)$로 보내는 사상은 유계 작용소이고, $(m, n)$을 $m + n$으로 보내는 유계 작용소가 그 역이다.

(iii) $\pi_M$을 $N$으로 제한한 유계 작용소이다. 전단사라는 것은 부분가군의 내부 직합의 (5)이다. $M = \operatorname{Ker} Q$이므로 노름공간의 몫의 (2)에 의해 $\widetilde{Q}(x + M) = Qx$인 $\widetilde{Q} \in \mathscr{L}(X/M, X)$가 있고, $n \in N$이면 $\widetilde{Q}(n + M) = n$이므로 이것이 역이다.

**(2).** 보완되면 (1)의 (i)에 의해 $M$은 닫혀 있고 $\operatorname{Ker} P$가 닫힌 여공간이다. 거꾸로는 [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (7)이다. $x$를 $M$-성분으로 보내는 $P$는 $\mathscr{L}(X)$에 들고, $P^2 = P$이며 상은 $M$이다.

**(3).** $b_1, \dots, b_n$을 $M$의 [[basis-over-a-field|기저]]라 하자($n = 0$이면 $P$는 영사상이다). [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]]의 (5)에 의해 $\varphi_i(b_j)$가 $i = j$이면 $1$, 아니면 $0$인 $\varphi_1, \dots, \varphi_n \in X'$이 있다. $Px = \sum_{i=1}^{n} \varphi_i(x) b_i$라 하면 $P \in \mathscr{L}(X)$이고 $P b_j = b_j$이므로 $M$에서 $P$는 항등이며 $\operatorname{Ran} P \subseteq M$이다. 따라서 $P^2 = P$이고 $\operatorname{Ran} P = M$이다.

**(4).** $X/M$의 기저 $\xi_1, \dots, \xi_n$과 $\pi_M(x_i) = \xi_i$인 $x_1, \dots, x_n \in X$를 잡는다. 유한 번 고르는 것이다. $S\xi_i = x_i$인 선형사상 $S : X/M \to X$는 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 유계 작용소이고 $\pi_M S = i_{X/M}$이다. $Q = S\pi_M \in \mathscr{L}(X)$라 하면 $Q^2 = S(\pi_M S)\pi_M = Q$이다. $S$는 단사이므로 $\operatorname{Ker} Q = \operatorname{Ker} \pi_M = M$이다. (1)의 (i)에 의해 $i_X - Q$는 상이 $M$인 유계 사영이고, $\operatorname{Ran} Q$는 $M$의 닫힌 여공간이며 (1)의 (iii)에 의해 차원이 $n$이다.

**(5).** [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (3)에 의해 닫힌 부분공간 $M$으로의 직교사영은 상이 $M$인 유계 사영이다.

**(6).** (i) $V$를 정렬 가분인 닫힌 여공간이라 하자. $V$는 바나흐 공간 $Y$의 닫힌 부분공간이므로 바나흐 공간이다. 노름공간의 몫의 (3)에 의해 $Z = X/\operatorname{Ker} T$는 정렬 가분인 바나흐 공간이다. 따라서 바나흐 공간의 (5)와 정렬 가분 공간의 (4)에 의해 $Z \times V$는 정렬 가분인 바나흐 공간이다. 노름공간의 몫의 (2)의 $\widetilde{T} : Z \to Y$는 단사이고 상이 $\operatorname{Ran} T$이다.
$$
\begin{gathered}
s : Z \times V \to Y, \\
s(\xi, v) = \widetilde{T}\xi + v
\end{gathered}
$$
는 유계 작용소이다. $Y = \operatorname{Ran} T + V$이므로 전사이고, $\widetilde{T}\xi + v = 0_Y$이면 $\widetilde{T}\xi = -v \in \operatorname{Ran} T \cap V = \{0_Y\}$이므로 단사이다. 세 원리의 정렬 가분 판의 (3)에 의해 $s^{-1}$은 유계 작용소이다. $(\xi, v)$를 $(\xi, 0_Y)$로 보내는 유계 사영을 $E$라 하면 $P = sEs^{-1}$은 $Y$의 유계 사영이고 상은 $s(Z \times \{0_Y\}) = \operatorname{Ran} T$이다. (1)의 (i)에 의해 $\operatorname{Ran} T$는 닫힌집합이다.

$Y$가 정렬 가분이면 [[closed-sets-selection-theorem|닫힌집합에서 고르는 함수]]의 (4)에 의해 그 닫힌 부분공간도 정렬 가분이다.

(ii) $Y/\operatorname{Ran} T$의 기저의 대표 $v_1, \dots, v_n \in Y$를 잡고 $V = \operatorname{span}_{\mathbb{K}}(v_1, \dots, v_n)$이라 하자. 잉여류들이 $Y/\operatorname{Ran} T$를 생성하므로 $Y = \operatorname{Ran} T + V$이다. $v = \sum_i \alpha_i v_i \in \operatorname{Ran} T$이면 $\sum_i \alpha_i (v_i + \operatorname{Ran} T)$가 영벡터이므로 모든 $\alpha_i = 0$이다. 따라서 $Y$는 $\operatorname{Ran} T$, $V$의 내부 직합이다. 유한차원 공간의 노름의 (3)에 의해 $V$는 닫힌집합이다. $v_1, \dots, v_n$의 집합은 유한집합이어서 정렬할 수 있으므로 정렬 가분 공간의 (5)에 의해 $V$는 정렬 가분이다. (i)을 쓴다.

**(7).** (i) $RT = i_X$이면 $\lVert x \rVert_X = \lVert RTx \rVert_X \le (\lVert R \rVert_{\mathrm{op}} + 1) \lVert Tx \rVert_Y$이므로 $T$는 아래에서 어림된다. $P = TR$는 $P^2 = T(RT)R = P$이고, $\operatorname{Ran} P \subseteq \operatorname{Ran} T$이며 $P(Tx) = Tx$이므로 $\operatorname{Ran} P = \operatorname{Ran} T$이다. 거꾸로 $T$가 아래에서 어림되고 $P$가 $\operatorname{Ran} P = \operatorname{Ran} T$인 유계 사영이면, 아래에서 어림되는 작용소와 닫힌 상의 (1)의 역함수 $S : \operatorname{Ran} T \to X$는 유계 작용소이고 $R = SP$는 $RTx = S(Tx) = x$를 만족한다.

(ii) $TR = i_Y$이면 $y = T(Ry)$이고 $\lVert Ry \rVert_X \le \lVert R \rVert_{\mathrm{op}} \lVert y \rVert_Y$이므로 유계 작용소의 열린 사상 정리의 (1)에 의해 $T$는 전사인 열린 사상이다. $Q = RT$는 $Q^2 = R(TR)T = Q$이고, $R$는 단사이므로 $\operatorname{Ker} Q = \operatorname{Ker} T$이다. (1)의 (i)에 의해 $i_X - Q$는 상이 $\operatorname{Ker} T$인 유계 사영이다.

거꾸로 $T$가 전사인 열린 사상이고 $P$가 $\operatorname{Ran} P = \operatorname{Ker} T$인 유계 사영이라 하자. $N = \operatorname{Ker} P$라 하자. $x \in N$이고 $Tx = 0_Y$이면 $x \in \operatorname{Ran} P \cap \operatorname{Ker} P = \{0_X\}$이므로 $T|_N$은 단사이다. 유계 작용소의 열린 사상 정리의 (1)의 (c)의 상수를 $c$라 하면, $y \in Y$에 대하여 $Tx = y$이고 $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$인 $x$가 있다. $x - Px$는 $N$에 들고 $T(x - Px) = y$이며 노름은 $\lVert i_X - P \rVert_{\mathrm{op}}\, c\, \lVert y \rVert_Y$ 이하이다. 따라서 $T|_N : N \to Y$는 전단사이고 그 역은 유계 작용소이다. 이것을 $X$로의 사상으로 본 것이 $R$이다.

**(8).** 정렬 가분 공간의 (1)의 (i)이다.
:::

## 예시와 반례

:::example[짝수 번째 좌표]
$X = \ell^p(\mathbb{N})$이고 $1 \le p \le \infty$라 합시다. 홀수 번째 좌표가 모두 $0$인 벡터 전체 $M$은 홀수 번째 좌표를 $0$으로 바꾸는 사영의 상이므로 보완됩니다. 정렬 가분이라는 가정은 쓰이지 않습니다. 짝수 번째 좌표가 모두 $0$인 벡터 전체가 닫힌 여공간입니다.
:::

:::example[기울어진 사영]
$\mathbb{R}^2$에서 $M = \{(t, 0) : t \in \mathbb{R}\}$의 여공간으로 $N_a = \{(at, t) : t \in \mathbb{R}\}$을 잡으면 사영은 $P_a(x_1, x_2) = (x_1 - a x_2, 0)$이고, 표준내적의 노름에서 $\lVert P_a \rVert_{\mathrm{op}} = \sqrt{1 + a^2}$입니다. 같은 $M$에도 닫힌 여공간과 사영은 여럿입니다. $N_a$가 $M$에 가까워질수록 사영의 노름이 커집니다.
:::

:::counterexample[합이 전체가 아닌 두 닫힌 부분공간]
$X = \ell^2(\mathbb{N}) \times \ell^2(\mathbb{N})$이고 $A \in \mathscr{L}(\ell^2(\mathbb{N}))$이 $n$번째 좌표에 $1/n$을 곱하는 작용소라 합시다. $M = \{(x, 0)\}$과 $N = \{(x, Ax)\}$는 닫힌 부분공간이고 $M \cap N = \{0\}$입니다. 그러나 $M + N = \ell^2(\mathbb{N}) \times \operatorname{Ran} A$는 조밀하지만 전체가 아닙니다. $(1/n)$은 $\ell^2(\mathbb{N})$에 들지만 $\operatorname{Ran} A$에 들지 않습니다. $M + N$의 벡터에서 $M$-성분을 취하는 사상은 유계가 아닙니다. $(0, Ae_n) = (-e_n, 0) + (e_n, Ae_n)$의 노름은 $1/n$인데 $M$-성분의 노름은 $1$입니다.
:::

:::counterexample[유계 작용소의 상이 아닌 여차원 $1$의 부분공간]
$X = \mathrm{c}_{00}(\mathbb{N})$에 상한의 노름을 주고 $f(x) = \sum_n x(n)$이라 합시다. $f$는 유계가 아닌 선형범함수입니다. $L = \operatorname{Ker} f$는 $X/L$이 1차원이지만 닫힌집합이 아닙니다. 닫힌집합이면 $f$가 몫 $X/L$을 지나는데 $X/L$은 1차원 노름공간이므로 $f$가 유계가 됩니다. 몫이 유한차원이라는 것만으로는 닫혀 있다고 할 수 없습니다. (6)의 (ii)는 바나흐 공간 사이의 유계 작용소의 상에 대한 말입니다.
:::

## 확인 질문

:::check[$M = \{0_X\}$과 $M = X$는 언제나 보완되는가?]
그렇습니다. 영사상과 $i_X$가 그 사영입니다. 공간에 대한 가정은 필요 없습니다.
:::

:::check[(7)의 (i)에서 $X$가 바나흐 공간이고 $Y$가 힐베르트 공간이면 조건이 어떻게 간단해지는가?]
$T$가 아래에서 어림된다는 것만 남습니다. $X$가 바나흐 공간이므로 그러면 상이 닫혀 있고, (5)에 의해 상은 보완됩니다.
:::
