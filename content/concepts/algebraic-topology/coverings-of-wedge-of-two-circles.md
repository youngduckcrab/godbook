---
title: 두 원의 쐐기공간의 피복
title_en: Coverings of the Wedge of Two Circles
aliases: [두 원의 쐐기의 피복, 두 원의 쐐기의 피복 공간, 8자 도형의 피복 공간, coverings of the figure eight, covering spaces of the wedge of two circles]
kind: proposition
field: algebraic-topology
msc: ["57M10", "20E05"]
level: undergrad
summary: 두 원의 쐐기공간의 장수가 k인 경로연결 피복은 1부터 k까지의 치환 둘로 적을 수 있고, 두 피복이 위상동형인 것은 치환 둘이 한꺼번에 켤레일 때이다. 장수가 2인 것은 셋, 3인 것은 일곱이고, 장수가 k이면 피복 공간의 기본군은 랭크가 k + 1인 자유군이다.
requires: [set, function, inverse-function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, counting-by-fibres, group, subgroup, normal-subgroup, quotient-group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, left-coset, lagrange-theorem, order-of-an-element, symmetric-group, cycle-permutation, conjugate-of-a-cycle, group-action, group-action-examples, orbit-of-an-action, orbit-stabilizer-theorem, centralizer-and-normalizer, subgroup-generated-by-a-subset, free-group, free-basis-of-a-group, rank-of-a-free-group, schreier-index-formula, counting-subgroups-of-finite-index, subgroups-of-free-group-examples, topological-space, path-connected-space, locally-path-connected-space, homotopy-equivalence, homotopy-equivalence-induces-isomorphism, fundamental-group, change-of-base-point, induced-homomorphism, simply-connected-space, covering-map, lifting-correspondence, fundamental-group-of-a-wedge-of-circles, fundamental-group-acts-on-a-fiber, number-of-sheets, maps-of-coverings, deck-transformation, semilocally-simply-connected-space, universal-covering, classification-of-coverings, normal-covering]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절, Corollary 7.9 와 그 뒤의 문단, p. 20; 7.14 소절 Cayley tables, Cayley graphs, and Cayley complexes 의 Example 7.16, p. 24–25, Exercise 7.17, Exercise 7.18, p. 25, Example 7.20 의 마지막 예, p. 26; 7.22 소절 Normal covering maps 의 마지막 문장, p. 27"
    checked: original
    note: "Example 7.16 은 원소 둘로 생성한 자유군 G 와 그 부분군 H 에 대하여, S¹ ∨ S¹ 의 피복 공간을 오른쪽 잉여류의 집합 H\\G 를 꼭짓점으로 하고 잉여류마다 a 와 b 의 화살표가 하나씩 나가는 Cayley graph 로 그린다. 그 피복 공간은 섬유가 오른쪽 G-집합 H\\G 라는 것으로도, 기본군의 상이 H 의 켤레라는 것으로도 정해진다고 증명 없이 적는다. (1)의 치환 쌍은 그 그래프의 화살표를 섬유의 점에 번호를 붙여 적은 것이고, 직관의 그림도 그것이다. 같은 예의 H = ⟨a², ab, b²⟩ 은 지표가 2 이고 정규이며 랭크가 3 이다. (2)의 (ii)의 셋째 쌍에 해당하고, 예시 '장수가 2인 세 피복의 부분군'에 나온다. H = {e} 의 그래프는 꼭짓점의 집합이 G 이고 (5)의 보편 피복에 해당한다. Exercise 7.17 은 H = ⟨a², b², aba⁻¹, bab⁻¹⟩ 의 지표가 3 이라는 계산 결과를 주고 그래프를 그리게 한다. 단위원, a, b 의 잉여류에 차례로 1, 2, 3 을 붙이면 그 자료의 치환 쌍은 (1 2)와 (1 3)이고, 예시 '치환 쌍에서 부분군의 자유 기저까지'의 쌍 (1 2), (2 3)과 한꺼번에 켤레이다. Exercise 7.18 은 유한 랭크인 자유군의 부분군의 랭크 공식이고 (4)의 근거와 같다. Corollary 7.9 뒤의 문단은 X 의 연결 피복 공간의 범주가 추이적인 오른쪽 π₁(X, x₀)-집합의 범주와 동치라고 적는다. (1)의 (ii)–(iv)는 X 가 두 원의 쐐기공간이고 섬유가 유한할 때 이것을 치환 둘로 적은 것과 같은 내용이다. Example 7.20 의 마지막 예는 RP² ∨ RP² 의 장수가 3 인 피복이고, 그 Cayley graph 는 (3)의 (ii)의 (t, t')과 같은 그림이다. 출처는 그 부분군이 N_G(H) = H 를 만족하고 정규가 아니며 덮개 변환군이 자명하다고 적는다. 7.22 소절은 장수가 2 인 피복 사상이 모두 정규라고 적고 지표가 2 인 부분군이 정규라는 것을 까닭으로 든다. (2)의 (ii)의 정규라는 결론과 같다."
  - ref: niu-finitely-generated-free-groups
    loc: "Theorem 2 의 증명과 그 그림, p. 2–3; Theorem 5, p. 5–6; Theorem 6, p. 6–7; Theorem 12, p. 9; Theorem 15, p. 10"
    checked: original
    note: "Theorem 5 는 랭크 2 인 자유군의 지표 3 인 부분군과 그 켤레 관계를, S¹ ∨ S¹ 의 장수가 3 인 연결 피복 공간을 모두 늘어놓는 방법으로 찾는다. (3)과 같은 물음이다. 부분군마다 자유 생성원을 적으라는 것은 예시 '치환 쌍에서 부분군의 자유 기저까지'의 물음과 같고, 증명의 글에는 생성원의 목록이 없다. 증명의 글은 모두 몇 개인지를 적지 않고, 그 자리의 그림은 꼭짓점이 다섯인 피복 공간 하나이다. 꼭짓점이 셋인 피복 공간 일곱의 그림은 Theorem 2 의 증명(p. 3)에 놓여 있고, a 와 b 의 화살표를 읽으면 (3)의 (ii)의 일곱 쌍과 하나씩 맞는다. Theorem 2 의 증명의 앞 그림(p. 2)은 두 꼭짓점을 a 와 b 가 모두 맞바꾸는 장수가 2 인 피복 공간이고, 출처는 그 기본군이 F₃ 이라고 적는다. (2)의 (ii)의 셋째 쌍과 (4)의 k = 2 인 경우이다. Theorem 6 의 증명은 장수가 3 인 피복 공간 가운데 넷이 정규라고 적고 회전으로 얻는 덮개 변환을 까닭으로 든다. 이것은 (3)의 (ii)의 앞의 네 쌍과 개수가 맞는다. 같은 증명은 랭크가 4 이고 지표가 유한한 부분군의 지표가 3 이라는 것과, 랭크가 4 이고 장수가 유한하지 않은 피복 공간의 그림도 적는다. 이 항목은 그림을 쓰지 않고, 부분군의 개수를 먼저 세어 피복의 개수를 얻은 다음 치환 쌍으로 일곱을 보인다. Theorem 12 는 분류 정리를 증명 없이 인용한 것이고, Theorem 15 는 지표가 e 인 부분군의 랭크가 1 + e(n − 1) 이라는 것이다. n = 2 이면 (4)의 랭크이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-22
---

:::statement
공간 $\mathbf{W}_2$와 밑점 $b_2$, 경로류 $a_1$, $a_2$는 [[fundamental-group-of-a-wedge-of-circles|원 n개의 쐐기공간의 기본군]]의 것이다. 피복 사상과 섬유는 [[covering-map|피복 사상]], "$X$ 위에서 위상동형"은 [[maps-of-coverings|피복 공간 사이의 사상]], 섬유의 점을 옮기는 $y \cdot g$와 $P_y = p_*(\pi_1(Y, y))$는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]], 장수는 [[number-of-sheets|피복 사상의 장수]], $\operatorname{Deck}(p)$는 [[deck-transformation|덮개 변환]], 정규 피복 사상은 [[normal-covering|정규 피복과 덮개 변환군]], 보편 피복은 [[universal-covering|보편 피복]]의 것이다. 대칭군 $S_k$는 [[symmetric-group|대칭군]], 순환치환의 표기는 [[cycle-permutation|순환치환]], $\langle E \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], 추이적 작용은 [[orbit-of-an-action|궤도]], 정규화 부분군 $N_G(H)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]], 지표는 [[lagrange-theorem|라그랑주 정리]], 자유 기저와 랭크는 [[free-basis-of-a-group|자유 기저]]와 [[rank-of-a-free-group|자유군의 랭크]]의 것이다.

$G = \pi_1(\mathbf{W}_2, b_2)$라 하고 $a = a_1$, $b = a_2$라 하자. $\{a, b\}$는 $G$의 자유 기저이다. 경로연결 공간에서 $X$로 가는 피복 사상을 이 항목에서 $X$의 **경로연결 피복**이라 한다. $k$는 자연수이고 $i_k$는 $\{1, \dots, k\}$의 항등치환이다.

**치환 쌍.** $p : Y \to \mathbf{W}_2$가 장수가 $k$인 경로연결 피복이고 $\lambda : \{1, \dots, k\} \to p^{-1}(\{b_2\})$가 전단사라 하자. $\sigma, \tau \in S_k$가 모든 $i \in \{1, \dots, k\}$에서
$$
\begin{aligned}
\lambda(i) \cdot a &= \lambda(\sigma(i)), \\
\lambda(i) \cdot b &= \lambda(\tau(i))
\end{aligned}
$$
를 만족할 때 $(\sigma, \tau)$를 $\lambda$에 대한 $p$의 **치환 쌍**이라 한다. $\sigma, \tau \in S_k$일 때, $\langle \{\sigma, \tau\} \rangle$가 $\{1, \dots, k\}$에 추이적으로 작용하면 쌍 $(\sigma, \tau)$가 **추이적**이라 한다. 두 말은 이 항목에서 쓴다.

다음이 성립한다.

1. (치환 둘로 적기)
   - (i) $\mathbf{W}_2$는 경로연결이고 국소 경로연결이며 반국소 단일연결이다.
   - (ii) $p$가 장수가 $k$인 $\mathbf{W}_2$의 경로연결 피복이면, 모든 전단사 $\lambda : \{1, \dots, k\} \to p^{-1}(\{b_2\})$에 대하여 $\lambda$에 대한 $p$의 치환 쌍이 정확히 하나 있고, 그 쌍은 추이적이다.
   - (iii) $S_k$의 원소의 추이적인 쌍은 모두 $\mathbf{W}_2$의 장수가 $k$인 어떤 경로연결 피복의 치환 쌍이다.
   - (iv) $(\sigma, \tau)$가 $\lambda$에 대한 $p$의 치환 쌍이고 $(\sigma', \tau')$이 $\lambda'$에 대한 $p'$의 치환 쌍이며, $p$와 $p'$의 장수가 $k$라 하자. $p$와 $p'$이 $\mathbf{W}_2$ 위에서 위상동형인 것은 정확히
     $$
     \sigma' = \rho\sigma\rho^{-1}, \quad \tau' = \rho\tau\rho^{-1}
     $$
     인 $\rho \in S_k$가 있을 때이다. 자세히는, 그런 $\rho$마다 $h \circ \lambda = \lambda' \circ \rho$인 $\mathbf{W}_2$ 위의 위상동형사상 $h$가 정확히 하나 있고, $p$에서 $p'$으로 가는 $\mathbf{W}_2$ 위의 위상동형사상은 모두 이렇게 얻는다.
   - (v) $(\sigma, \tau)$가 $\lambda$에 대한 $p$의 치환 쌍이면, $d$를 $\lambda^{-1} \circ d \circ \lambda$로 보내는 함수는 $\operatorname{Deck}(p)$에서 $S_k$의 부분군
     $$
     \begin{aligned}
     \{\rho \in S_k :{} &\rho\sigma = \sigma\rho, \\
     &\rho\tau = \tau\rho\}
     \end{aligned}
     $$
     으로의 동형사상이다. 따라서 $p$가 정규 피복 사상인 것은 정확히 이 부분군의 원소가 $k$개일 때이다.
2. (장수가 $1$과 $2$인 경우)
   - (i) 장수가 $1$인 $\mathbf{W}_2$의 경로연결 피복은 모두 항등함수와 $\mathbf{W}_2$ 위에서 위상동형이다.
   - (ii) 장수가 $2$인 $\mathbf{W}_2$의 경로연결 피복은 $\mathbf{W}_2$ 위에서 위상동형인 것을 하나로 보면 정확히 셋이고, 모두 정규 피복 사상이다. $s = (1\ 2)$라 할 때 셋의 치환 쌍은
     $$
     (s, i_2), \quad (i_2, s), \quad (s, s)
     $$
     이다.
3. (장수가 $3$인 경우)
   - (i) $G$의 지표가 $3$인 부분군은 정확히 $13$개이고, 그 가운데 정규부분군은 정확히 $4$개이다. 나머지 $9$개의 부분군 $H$는 모두 $N_G(H) = H$를 만족하고, 서로 켤레인 것끼리 $3$개씩 세 켤레류를 이룬다.
   - (ii) 장수가 $3$인 $\mathbf{W}_2$의 경로연결 피복은 $\mathbf{W}_2$ 위에서 위상동형인 것을 하나로 보면 정확히 일곱이다. $c = (1\ 2\ 3)$, $t = (1\ 2)$, $t' = (2\ 3)$이라 하자. 일곱의 치환 쌍은
     $$
     \begin{gathered}
     (c, i_3), \quad (i_3, c), \\
     (c, c), \quad (c, c^{-1}), \\
     (t, t'), \quad (t, c), \quad (c, t)
     \end{gathered}
     $$
     이다. 앞의 넷은 정규 피복 사상이고 그 덮개 변환군은 원소가 $3$개인 순환군이다. 뒤의 셋은 정규 피복 사상이 아니고 덮개 변환은 항등함수뿐이다.
4. (피복 공간의 기본군) $p : Y \to \mathbf{W}_2$가 장수가 $k$인 경로연결 피복이면, 모든 $y \in Y$에서 $\pi_1(Y, y)$는 랭크가 $k + 1$인 자유군이다. 따라서 $\mathbf{W}_2$의 두 경로연결 피복의 장수가 서로 다른 자연수이면 두 피복 공간은 호모토피 동치가 아니다.
5. (보편 피복) $\mathbf{W}_2$의 보편 피복이 있고, 보편 피복은 모두 $\mathbf{W}_2$ 위에서 위상동형이다. $\hat p$가 $\mathbf{W}_2$의 보편 피복이면 $\operatorname{Deck}(\hat p) \cong G$이다. 따라서 $\operatorname{Deck}(\hat p)$는 랭크가 $2$인 자유군이고 아벨군이 아니다. $\hat p$의 장수는 유한하지 않다.
6. (장수를 정하면 유한 개) $X$가 경로연결이고 국소 경로연결이며 반국소 단일연결인 위상공간이고, $x_0 \in X$이며, $\pi_1(X, x_0)$이 유한집합으로 생성된다고 하자. $n$이 자연수이면, 정수 $m \ge 0$과 장수가 $n$인 $X$의 경로연결 피복의 열 $p_1, \dots, p_m$이 있어, 장수가 $n$인 $X$의 모든 경로연결 피복은 $p_1, \dots, p_m$ 가운데 정확히 하나와 $X$ 위에서 위상동형이다.
:::

:::english
The space $\mathbf{W}_2$, its base point $b_2$ and the path classes $a_1$, $a_2$ are those of the wedge of $n$ circles. Covering maps, fibres, homeomorphism over $X$, the action $y \cdot g$ on a fibre, the subgroup $P_y = p_*(\pi_1(Y, y))$, the number of sheets, $\operatorname{Deck}(p)$, normal covering maps and universal coverings are as in the corresponding entries. So are the symmetric group $S_k$, cycle notation, the subgroup $\langle E \rangle$ generated by $E$, transitive actions, the normalizer $N_G(H)$, the index, free bases and rank.

Let $G = \pi_1(\mathbf{W}_2, b_2)$, $a = a_1$ and $b = a_2$. Then $\{a, b\}$ is a free basis of $G$. In this entry, a covering map from a path-connected space to $X$ is called a path-connected covering of $X$. Let $k$ be a positive integer and let $i_k$ be the identity permutation of $\{1, \dots, k\}$.

Let $p : Y \to \mathbf{W}_2$ be a path-connected covering with $k$ sheets and let $\lambda : \{1, \dots, k\} \to p^{-1}(\{b_2\})$ be a bijection. If $\sigma, \tau \in S_k$ satisfy $\lambda(i) \cdot a = \lambda(\sigma(i))$ and $\lambda(i) \cdot b = \lambda(\tau(i))$ for all $i \in \{1, \dots, k\}$, then $(\sigma, \tau)$ is called the permutation pair of $p$ with respect to $\lambda$. For $\sigma, \tau \in S_k$, the pair $(\sigma, \tau)$ is called transitive if $\langle \{\sigma, \tau\} \rangle$ acts transitively on $\{1, \dots, k\}$. These two terms are used in this entry.

The following hold.

1. (Two permutations) (i) $\mathbf{W}_2$ is path-connected, locally path-connected and semilocally simply connected. (ii) If $p$ is a path-connected covering of $\mathbf{W}_2$ with $k$ sheets, then for every bijection $\lambda : \{1, \dots, k\} \to p^{-1}(\{b_2\})$ there is exactly one permutation pair of $p$ with respect to $\lambda$, and it is transitive. (iii) Every transitive pair of elements of $S_k$ is a permutation pair of some path-connected covering of $\mathbf{W}_2$ with $k$ sheets. (iv) Let $(\sigma, \tau)$ be the permutation pair of $p$ with respect to $\lambda$ and $(\sigma', \tau')$ that of $p'$ with respect to $\lambda'$, where $p$ and $p'$ have $k$ sheets. Then $p$ and $p'$ are homeomorphic over $\mathbf{W}_2$ exactly when there is $\rho \in S_k$ with $\sigma' = \rho\sigma\rho^{-1}$ and $\tau' = \rho\tau\rho^{-1}$. In detail, for each such $\rho$ there is exactly one homeomorphism $h$ over $\mathbf{W}_2$ with $h \circ \lambda = \lambda' \circ \rho$, and every homeomorphism over $\mathbf{W}_2$ from $p$ to $p'$ arises in this way. (v) If $(\sigma, \tau)$ is the permutation pair of $p$ with respect to $\lambda$, then $d \mapsto \lambda^{-1} \circ d \circ \lambda$ is an isomorphism from $\operatorname{Deck}(p)$ to the subgroup $\{\rho \in S_k : \rho\sigma = \sigma\rho,\ \rho\tau = \tau\rho\}$ of $S_k$. Hence $p$ is a normal covering map exactly when this subgroup has $k$ elements.
2. (One and two sheets) (i) Every path-connected covering of $\mathbf{W}_2$ with $1$ sheet is homeomorphic over $\mathbf{W}_2$ to the identity map. (ii) Up to homeomorphism over $\mathbf{W}_2$ there are exactly three path-connected coverings of $\mathbf{W}_2$ with $2$ sheets, and all of them are normal. With $s = (1\ 2)$, their permutation pairs are $(s, i_2)$, $(i_2, s)$ and $(s, s)$.
3. (Three sheets) (i) $G$ has exactly $13$ subgroups of index $3$, and exactly $4$ of them are normal. Each of the other $9$ subgroups $H$ satisfies $N_G(H) = H$, and they form three conjugacy classes of $3$ subgroups each. (ii) Up to homeomorphism over $\mathbf{W}_2$ there are exactly seven path-connected coverings of $\mathbf{W}_2$ with $3$ sheets. Let $c = (1\ 2\ 3)$, $t = (1\ 2)$ and $t' = (2\ 3)$. The permutation pairs of the seven are $(c, i_3)$, $(i_3, c)$, $(c, c)$, $(c, c^{-1})$, $(t, t')$, $(t, c)$ and $(c, t)$. The first four are normal, and their deck transformation groups are cyclic with $3$ elements. The last three are not normal, and their only deck transformation is the identity map.
4. (The fundamental group of the covering space) If $p : Y \to \mathbf{W}_2$ is a path-connected covering with $k$ sheets, then $\pi_1(Y, y)$ is a free group of rank $k + 1$ for every $y \in Y$. Hence, if the numbers of sheets of two path-connected coverings of $\mathbf{W}_2$ are distinct positive integers, the two covering spaces are not homotopy equivalent.
5. (The universal covering) $\mathbf{W}_2$ has a universal covering, and all its universal coverings are homeomorphic over $\mathbf{W}_2$. If $\hat p$ is a universal covering of $\mathbf{W}_2$, then $\operatorname{Deck}(\hat p) \cong G$. Hence $\operatorname{Deck}(\hat p)$ is a free group of rank $2$ and is not abelian. The number of sheets of $\hat p$ is not finite.
6. (Finitely many for a given number of sheets) Let $X$ be a path-connected, locally path-connected and semilocally simply connected space, let $x_0 \in X$, and suppose that $\pi_1(X, x_0)$ is generated by a finite set. If $n$ is a positive integer, there are an integer $m \ge 0$ and a sequence $p_1, \dots, p_m$ of path-connected coverings of $X$ with $n$ sheets such that every path-connected covering of $X$ with $n$ sheets is homeomorphic over $X$ to exactly one of $p_1, \dots, p_m$.
:::

## 직관

두 원의 쐐기공간에서 길을 걷는 사람은 밑점에 올 때마다 첫째 원을 돌지 둘째 원을 돌지 정합니다. 피복 공간에서 같은 길을 걸으면 밑점에 올 때마다 섬유의 어느 점에 있는지만 달라집니다. 그래서 섬유의 점마다 $a$를 따라가면 어디에 닿는지, $b$를 따라가면 어디에 닿는지만 적어 두면 피복이 다 적힙니다. 섬유의 점을 찍고 $y$에서 $y \cdot a$로, 또 $y$에서 $y \cdot b$로 화살표를 그려 보세요. 점마다 $a$ 화살표가 하나 나가고 하나 들어오며, $b$ 화살표도 그렇습니다. 이것을 식으로 적은 것이 치환 쌍입니다.

추이적이라는 조건은 화살표를 앞으로나 뒤로 따라가서 어느 점에서나 어느 점으로든 갈 수 있다는 것이고, 피복 공간이 경로연결이라는 말입니다. $\rho$로 한꺼번에 켤레를 잡는 것은 점에 붙인 번호를 바꾸는 일입니다. 번호를 지운 그림이 같으면 같은 피복입니다. 덮개 변환은 화살표와 그 이름을 지키면서 점을 옮기는 방법입니다.

원에서는 화살표가 한 가지뿐이라 장수마다 그림이 하나였습니다. 화살표가 두 가지가 되면 그림이 빠르게 많아집니다. 장수가 $3$이면 일곱이고, 그 가운데 셋은 섬유의 점마다 둘레가 달라서 점을 옮길 수 없습니다.

:::figure{name="coverings-of-wedge-of-two-circles" alt="섬유의 점 1, 2, 3과 화살표. a의 화살표는 1과 2를 오가고 3에서 제자리로 돌아오며, b의 화살표는 2와 3을 오가고 1에서 제자리로 돌아온다. 오른쪽에는 두 원의 쐐기공간이 있다."}
장수가 $3$일 때 $\sigma$와 $\tau$를 $S_3$에서 골라 피복을 그려 봅시다. 실선은 $a$, 점선은 $b$를 따라가는 화살표입니다. 추이적인 쌍이면 (3)의 (ii)의 일곱 가운데 어느 것과 위상동형인지가 아래에 나옵니다. 여기서도 $c = (1\ 2\ 3)$, $t = (1\ 2)$, $t' = (2\ 3)$입니다. 서로 다른 쌍이 같은 피복을 줄 수 있습니다.
:::

## 증명

:::idea
섬유의 점에 번호를 붙이면 $a$와 $b$가 섬유의 점을 옮기는 것이 치환 둘이 된다. $G$는 자유군이므로 치환 둘은 아무 제한 없이 $G$에서 $S_k$로의 준동형을 정하고, 분류 정리가 그 준동형에서 피복을 만들어 준다. 장수가 $3$인 경우는 부분군의 개수에서 켤레류의 개수를 얻고, 치환 쌍 일곱을 보인 다음 개수가 맞는다는 것으로 끝낸다.
:::

:::hint
$g \in G$마다 $\lambda(i) \cdot g = \lambda(\pi_g(i))$인 치환 $\pi_g$가 있다. $\pi_{gh}$는 $\pi_h\pi_g$이고 $\pi_g\pi_h$가 아니다. 준동형을 얻으려면 무엇을 해야 하는가?
:::

:::hint
(1)의 (iv)에서 $\rho$가 주어지면 $\lambda(1)$과 $\lambda'(\rho(1))$에서의 두 부분군이 같다는 것을 보인다.
:::

:::hint
(3)의 (i)에서 $N_G(H)$는 $H$의 왼쪽 잉여류 몇 개의 합집합이다. 셋 가운데 둘일 수 있는가?
:::

:::proof
아래에서 "섬유 (1)"은 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 번호, "분류 (1)"은 [[classification-of-coverings|피복의 분류]]의 번호, "정규 (4)"는 [[normal-covering|정규 피복과 덮개 변환군]]의 번호, "쐐기 (1)"은 [[fundamental-group-of-a-wedge-of-circles|원 n개의 쐐기공간의 기본군]]의 번호이다. $G$의 항등원을 $e$로 쓴다.

**(1)의 증명.** (i) 쐐기 (1)의 (iii)에 의해 경로연결이고, 쐐기 (3)에 의해 국소 경로연결이다. 쐐기 (3)에 의해 모든 점에 단일연결인 근방이 있으므로 [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 (4)의 (ii)에 의해 반국소 단일연결이다. 따라서 $\mathbf{W}_2$와 $b_2$는 분류의 가정을 만족한다.

(ii) 섬유 (1)에 의해 $g \in G$마다 섬유에서 $y$를 $y \cdot g$로 보내는 함수는 전단사이고, 역함수는 $y$를 $y \cdot g^{-1}$로 보낸다. 따라서 모든 $i$에서 $\lambda(i) \cdot g = \lambda(\pi_g(i))$인 $\pi_g \in S_k$가 정확히 하나 있다. $\sigma = \pi_a$, $\tau = \pi_b$가 치환 쌍이고 다른 것은 없다. $g, h \in G$이면
$$
\begin{aligned}
\lambda(i) \cdot (gh) &= (\lambda(i) \cdot g) \cdot h \\
&= \lambda(\pi_h(\pi_g(i)))
\end{aligned}
$$
이므로 $\pi_{gh} = \pi_h\pi_g$이다. 따라서 $g$를 $\pi_g^{-1}$로 보내는 함수 $\theta : G \to S_k$는 준동형이다. $\{a, b\}$는 $G$를 생성하므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (6)에 의해 $\theta(G) = \langle \{\sigma^{-1}, \tau^{-1}\} \rangle$이고, 같은 항목의 (2)에 의해 이것은 $\langle \{\sigma, \tau\} \rangle$이다. $Y$가 경로연결이므로 섬유 (3)의 (ii)에 의해 모든 $i$, $j$에 대하여 $\pi_g(i) = j$인 $g \in G$가 있다. $\pi_g = \theta(g^{-1}) \in \langle \{\sigma, \tau\} \rangle$이므로 $(\sigma, \tau)$는 추이적이다.

(iii) $(\sigma, \tau)$가 추이적이라 하자. $\{a, b\}$는 자유 기저이고 $a \ne b$이므로 [[free-basis-of-a-group|자유 기저]]의 (4)에 의해 $\theta(a) = \sigma^{-1}$, $\theta(b) = \tau^{-1}$인 준동형 $\theta : G \to S_k$가 있다. (ii)에서처럼 $\theta(G) = \langle \{\sigma, \tau\} \rangle$이므로 $\theta(G)$는 $\{1, \dots, k\}$에 추이적으로 작용하고, [[counting-subgroups-of-finite-index|지표가 정해진 부분군의 개수]]의 (1)의 (i)에 의해 $H = \{g \in G : \theta(g)(1) = 1\}$은 $G$의 지표가 $k$인 부분군이다. 분류 (1)의 (i)에 의해 $\mathbf{W}_2$의 경로연결 피복 $p : Y \to \mathbf{W}_2$와 $p(y) = b_2$, $P_y = H$인 $y \in Y$가 있고, 분류 (4)의 (i)에 의해 $p$의 장수는 $k$이다.

$g, g' \in G$에 대하여 $y \cdot g = y \cdot g'$인 것은 섬유 (5)의 (i)에 의해 $gg'^{-1} \in H$인 것, 곧 $\theta(g)\theta(g')^{-1}(1) = 1$인 것이고, 이것은 $\theta(g')^{-1}(1) = \theta(g)^{-1}(1)$인 것과 같다. 섬유 (3)의 (ii)에 의해 섬유의 모든 점은 $y \cdot g$의 꼴이고, $\theta(G)$가 추이적으로 작용하므로 $\{1, \dots, k\}$의 모든 원소는 $\theta(g)^{-1}(1)$의 꼴이다. 따라서 모든 $g \in G$에서
$$
\lambda(\theta(g)^{-1}(1)) = y \cdot g
$$
인 함수 $\lambda : \{1, \dots, k\} \to p^{-1}(\{b_2\})$가 있고 전단사이다. $i = \theta(g)^{-1}(1)$이면
$$
\begin{aligned}
\lambda(i) \cdot a &= y \cdot (ga) \\
&= \lambda(\theta(a)^{-1}\theta(g)^{-1}(1)) \\
&= \lambda(\sigma(i))
\end{aligned}
$$
이고, 같은 계산으로 $\lambda(i) \cdot b = \lambda(\tau(i))$이다. 곧 $(\sigma, \tau)$는 $\lambda$에 대한 $p$의 치환 쌍이다.

(iv) $h$가 $p$에서 $p'$으로 가는 $\mathbf{W}_2$ 위의 위상동형사상이라 하자. $h$는 $p$의 섬유를 $p'$의 섬유로 옮기는 전단사이므로 $h \circ \lambda = \lambda' \circ \rho$인 $\rho \in S_k$가 정확히 하나 있다. 섬유 (6)에 의해 $h(\lambda(i) \cdot a) = h(\lambda(i)) \cdot a$이다. 왼쪽은 $\lambda'(\rho\sigma(i))$이고 오른쪽은 $\lambda'(\sigma'\rho(i))$이므로 $\rho\sigma = \sigma'\rho$이다. $b$에서도 같으므로 $\rho\tau = \tau'\rho$이다.

거꾸로 $\rho \in S_k$가 $\rho\sigma = \sigma'\rho$, $\rho\tau = \tau'\rho$를 만족한다고 하자. (ii)에서처럼 $p$, $\lambda$와 $p'$, $\lambda'$에 대한 치환을 $\pi_g$, $\pi'_g$로 쓴다. $\rho\pi_g = \pi'_g\rho$인 $g \in G$ 전체의 집합을 $K$라 하자. $\pi_e = \pi'_e = i_k$이므로 $e \in K$이다. $g, h \in K$이면
$$
\begin{aligned}
\rho\pi_{gh} &= \rho\pi_h\pi_g = \pi'_h\rho\pi_g \\
&= \pi'_h\pi'_g\rho = \pi'_{gh}\rho
\end{aligned}
$$
이므로 $gh \in K$이다. $\pi_{g^{-1}} = \pi_g^{-1}$이고 $\pi'$도 그러하므로 $g \in K$이면 $g^{-1} \in K$이다. 따라서 $K$는 $a$와 $b$를 원소로 갖는 부분군이고 $K = G$이다.

$y = \lambda(1)$, $y' = \lambda'(\rho(1))$이라 하자. 섬유 (2)에 의해 $g \in P_y$인 것은 $\pi_g(1) = 1$인 것이고, $\rho$가 단사이므로 이것은 $\rho\pi_g(1) = \rho(1)$, 곧 $\pi'_g(\rho(1)) = \rho(1)$인 것이며, 다시 $g \in P_{y'}$인 것이다. 곧 $P_y = P_{y'}$이다. 분류 (1)의 (ii)에 의해 $h(y) = y'$인 $\mathbf{W}_2$ 위의 위상동형사상 $h$가 정확히 하나 있다. 모든 $i$는 $\pi_g(1)$의 꼴이고, 섬유 (6)에 의해
$$
\begin{aligned}
h(\lambda(\pi_g(1))) &= h(y \cdot g) = y' \cdot g \\
&= \lambda'(\pi'_g(\rho(1))) \\
&= \lambda'(\rho(\pi_g(1)))
\end{aligned}
$$
이므로 $h \circ \lambda = \lambda' \circ \rho$이다. $h \circ \lambda = \lambda' \circ \rho$이면 $h(y) = y'$이므로 그런 $h$는 하나뿐이다.

(v) (iv)를 $p' = p$, $\lambda' = \lambda$에 쓰면 $d$를 $\lambda^{-1} \circ d \circ \lambda$로 보내는 함수는 $\operatorname{Deck}(p)$에서 진술의 집합으로의 전단사이다. 식에서 $d$는 섬유로 제한한 것이다. $\lambda^{-1} \circ (d \circ d') \circ \lambda$는 $\lambda^{-1} \circ d \circ \lambda$와 $\lambda^{-1} \circ d' \circ \lambda$의 합성이므로 이것은 $\operatorname{Deck}(p)$에서 $S_k$로의 단사인 준동형이고, 진술의 집합은 그 상이므로 부분군이다. 마지막 문장은 정규 (5)의 (ii)이다.

**(2)의 증명.** (i) $S_1$의 원소는 $i_1$뿐이다. 장수가 $1$인 경로연결 피복의 치환 쌍은 모두 $(i_1, i_1)$이므로 (1)의 (iv)에 의해 모두 $\mathbf{W}_2$ 위에서 위상동형이고, 항등함수가 그 가운데 하나이다.

(ii) $S_2 = \{i_2, s\}$이다. 네 쌍 가운데 $(i_2, i_2)$는 추이적이 아니고, 나머지 셋은 $s$가 $1$과 $2$를 맞바꾸므로 추이적이다. $S_2$는 아벨군이므로 $\rho$로 켤레를 잡아도 쌍이 바뀌지 않는다. 따라서 (1)의 (ii)–(iv)에서 진술이 나온다. 정규라는 것은 정규 (6)의 (i)이다.

**(3)의 증명.** (i) $S = \{x, y\}$, $x \ne y$라 하고, $x$를 $a$로, $y$를 $b$로 보내는 함수가 정하는 준동형을 $F(S) \to G$라 하자. 자유 기저의 (3)에 의해 이것은 동형사상이다. 동형사상은 지표와 정규부분군을 지키므로, 지표가 정해진 부분군의 개수의 (3)에 의해 $G$의 지표가 $3$인 부분군은 $13$개이고, 그 항목의 (5)를 $n = 2$, $p = 3$에 쓰면 $2M = 8$이므로 그 가운데 정규부분군은 $4$개이다.

$H$가 지표가 $3$이고 정규가 아닌 부분군이라 하고 $N = N_G(H)$라 하자. 중심화 부분군과 정규화 부분군의 (3), (4)에 의해 $N$은 $H$를 포함하는 부분군이고 $N \ne G$이다. $x \in N$이면 $xH \subseteq N$이므로 $N$은 $H$의 왼쪽 잉여류들의 합집합이다. $N$에 포함되는 $H$의 왼쪽 잉여류의 개수를 $r$이라 하자. $1 \le r \le 3$이고, $N \ne G$이므로 $r \ne 3$이다. $g \in G$이면 $gN$에 포함되는 $H$의 왼쪽 잉여류는 $xH \subseteq N$인 것에 대한 $gxH$이므로 역시 $r$개이다. 곧 $gH$를 $gN$으로 보내는 함수 $G/H \to G/N$의 섬유는 모두 원소가 $r$개이다. [[counting-by-fibres|섬유로 나누어 세기 (덧셈 원리)]]의 (3)에 의해 $3 = [G : N] \cdot r$이고, $r \ne 2$이다. 따라서 $r = 1$, $N = H$이고 $[G : N] = 3$이다.

$N$은 부분군 위의 켤레 작용에서 $H$의 안정자이므로 [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (2)에 의해 $H$의 켤레류, 곧 $H$의 궤도의 원소는 $3$개이다. $g$에 대한 켤레는 $G$의 동형사상이므로 지표가 $3$이고 정규가 아닌 부분군의 켤레도 그렇다. 따라서 $9$개의 부분군은 원소가 $3$개인 궤도로 나누어지고, 궤도는 셋이다.

(ii) 정규부분군의 켤레류는 원소가 하나이므로 (i)에 의해 지표가 $3$인 부분군의 켤레류는 $4 + 3 = 7$개이다. 분류 (4)의 (iii)에 의해 장수가 $3$인 경로연결 피복은 $\mathbf{W}_2$ 위에서 위상동형인 것을 하나로 보면 정확히 일곱이다. 진술의 일곱 쌍이 추이적이고 어느 둘도 한꺼번에 켤레가 아니면, (1)의 (iii)과 (iv)에 의해 일곱 쌍이 서로 위상동형이 아닌 피복 일곱을 주므로 그것이 전부이다.

*추이적이다.* $c$의 거듭제곱은 $1$을 $1$, $2$, $3$으로 보내므로 $c$가 들어 있는 여섯 쌍은 추이적이다. $(t, t')$에서는 $t(1) = 2$이고 $t't(1) = 3$이므로 추이적이다.

*한꺼번에 켤레가 아니다.* 항등치환의 켤레는 항등치환이고, [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 순환치환의 켤레는 길이가 같은 순환치환이다. 항등치환을 $1$로, 순환치환을 그 길이로 적으면 일곱 쌍은 차례로 $(3, 1)$, $(1, 3)$, $(3, 3)$, $(3, 3)$, $(2, 2)$, $(2, 3)$, $(3, 2)$이다. 이것이 같은 두 쌍은 $(c, c)$와 $(c, c^{-1})$뿐이다. 앞의 쌍은 두 치환이 같으므로 한꺼번에 켤레를 잡아도 두 치환이 같고, $c \ne c^{-1}$이므로 둘도 켤레가 아니다.

*정규인 것.* 앞의 네 쌍에서 $i_3$, $c$, $c^2$은 모두 두 치환과 교환된다. [[deck-transformation|덮개 변환]]의 (3)에 의해 덮개 변환은 $3$개 이하이므로 (1)의 (v)에 의해 덮개 변환군은 $\{i_3, c, c^2\}$과 동형이고, 네 피복은 정규이다. (i)에 의해 지표가 $3$인 정규부분군은 $4$개이고, 정규 (7)의 (i)에 의해 서로 위상동형이 아닌 정규 피복은 서로 다른 정규부분군을 주므로, 뒤의 세 피복은 정규가 아니다. 그런 피복 $p$에서 $p(y) = b_2$인 $y$를 잡으면 정규 (1)에 의해 $P_y$는 지표가 $3$이고 정규가 아닌 부분군이다. 정규 (4)와 (i)에 의해 $\operatorname{Deck}(p) \cong N_G(P_y)/P_y = P_y/P_y$이고, 이 군의 원소는 하나뿐이다.

**(4)의 증명.** $p(y_0) = b_2$인 $y_0 \in Y$를 잡는다. [[number-of-sheets|피복 사상의 장수]]의 (2)의 (i)에 의해 $P_{y_0}$의 $G$에서의 지표는 $k$이다. $G$는 랭크가 $2$인 자유군이므로 [[schreier-index-formula|슈라이어 지표 공식]]의 (1)에 의해 $P_{y_0}$은 랭크가 $1 + k(2 - 1) = k + 1$인 자유군이다. [[lifting-correspondence|들어올림 대응]]의 (5)에 의해 $p_*$는 단사이므로 $\pi_1(Y, y_0) \cong P_{y_0}$이고, $Y$가 경로연결이므로 [[change-of-base-point|밑점 바꾸기]]의 (7)에 의해 모든 $y \in Y$에서 $\pi_1(Y, y) \cong \pi_1(Y, y_0)$이다. [[rank-of-a-free-group|자유군의 랭크]]의 (3)의 (i)에 의해 $\pi_1(Y, y)$는 랭크가 $k + 1$인 자유군이다. 두 피복 공간이 호모토피 동치이면 [[homotopy-equivalence-induces-isomorphism|호모토피 동치는 기본군의 동형을 준다]]의 (3)에 의해 두 기본군이 동형이므로 랭크가 같고, 따라서 장수가 같다.

**(5)의 증명.** (1)의 (i)과 [[universal-covering|보편 피복]]의 (1)에 의해 보편 피복이 있고, 그 항목의 (4)에 의해 모두 $\mathbf{W}_2$ 위에서 위상동형이다. 그 항목의 (6)에 의해 $\operatorname{Deck}(\hat p) \cong G$이다. 쐐기 (4)에 의해 $G$는 랭크가 $2$인 자유군이고, 쐐기 (6)의 (i)에 의해 아벨군이 아니다. 자유 기저의 (2)의 (iv)에 의해 $a$의 위수는 무한하므로 $G$는 유한군이 아니다. 피복 사상의 장수의 (2)의 (ii)에 의해 $\hat p$의 장수는 유한하지 않다.

**(6)의 증명.** 지표가 정해진 부분군의 개수의 (4)에 의해 $\pi_1(X, x_0)$의 지표가 $n$인 부분군 전체의 집합은 유한집합이다. 그 부분군들의 켤레류 전체의 집합은 부분군 $H$를 그 켤레류로 보내는 함수의 상이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이다. 그 원소의 개수를 $m$이라 하고 분류 (4)의 (iii)을 쓰면, 지표가 $n$인 부분군의 열 $H_1, \dots, H_m$에 대한 $p_{H_1}, \dots, p_{H_m}$이 진술의 열이다. 이것들의 장수가 $n$이라는 것은 분류 (2)의 (iii)과 (4)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[장수가 2인 세 피복의 부분군]
(2)의 (ii)의 세 쌍에서 $y = \lambda(1)$이라 하고 $P_y$를 구해 봅시다. $g \in G$를 $a$, $b$와 그 역원의 곱으로 적고, 섬유의 점 $\lambda(1)$에서 출발해 글자를 앞에서부터 따라갑니다. $g \in P_y$인 것은 $\lambda(1)$로 돌아오는 것입니다. 쌍 $(s, i_2)$에서는 $a$나 $a^{-1}$을 만날 때마다 두 점을 오가고 $b$에서는 제자리에 있으므로, $a$의 지수의 합이 짝수인 원소가 돌아옵니다. $(i_2, s)$에서는 $b$의 지수의 합이, $(s, s)$에서는 두 지수의 합을 더한 것이 짝수인 원소가 돌아옵니다.

[[subgroups-of-free-group-examples|랭크 2 인 자유군의 부분군의 예]]의 (1)의 $H_1$, $H_2$, $H_3$을 $x$는 $a$로, $y$는 $b$로 읽은 것입니다. 그 자유 기저를 옮기면 차례로
$$
\begin{gathered}
\{a^2, b, a^{-1}ba\}, \\
\{b^2, a, b^{-1}ab\}, \\
\{a^2, ba, a^{-1}b\}
\end{gathered}
$$
이고, 원소가 $3$개라는 것은 (4)의 랭크 $k + 1 = 3$과 맞습니다. $H_3$은 $a^2$, $ab$, $b^2$으로 생성한 부분군이기도 합니다. $ab = a^2 \cdot a^{-1}b$이고 $b^2 = ba \cdot a^{-1}b$이므로 세 원소는 $H_3$에 들고, 거꾸로 $a^{-1}b = a^{-2} \cdot ab$, $ba = b^2 (a^{-1}b)^{-1}$이기 때문입니다.
:::

:::example[장수가 3인 일곱 피복]
(3)의 (ii)의 일곱을 표로 적습니다. 순환치환을 풀어 적었습니다.

| $\sigma$ ($a$) | $\tau$ ($b$) | 정규 | 덮개 변환 |
|---|---|---|---|
| $(1\ 2\ 3)$ | $i_3$ | 예 | $3$개 |
| $i_3$ | $(1\ 2\ 3)$ | 예 | $3$개 |
| $(1\ 2\ 3)$ | $(1\ 2\ 3)$ | 예 | $3$개 |
| $(1\ 2\ 3)$ | $(1\ 3\ 2)$ | 예 | $3$개 |
| $(1\ 2)$ | $(2\ 3)$ | 아님 | $1$개 |
| $(1\ 2)$ | $(1\ 2\ 3)$ | 아님 | $1$개 |
| $(1\ 2\ 3)$ | $(1\ 2)$ | 아님 | $1$개 |

뒤의 셋이 정규가 아닌 것은 표에서 바로 보입니다. 호환 $(1\ 2)$는 $3$만 제자리에 둡니다. 그래서 첫째 치환이 $(1\ 2)$이면 $a$를 따라간 길이, 둘째 치환이 $(1\ 2)$이면 $b$를 따라간 길이 섬유의 점 $\lambda(3)$에서 시작할 때만 닫힙니다. 정규 피복이라면 섬유의 한 점에서 닫히는 길은 모든 점에서 닫혀야 합니다([[normal-covering|정규 피복과 덮개 변환군]]의 (2)).

개수도 확인해 봅시다. $S_3$의 원소의 쌍 $36$개 가운데 추이적인 것은 $26$개입니다. 앞의 네 줄에서는 $\rho$를 바꾸어 얻는 쌍이 $2$개씩, 뒤의 세 줄에서는 $6$개씩이고, $4 \cdot 2 + 3 \cdot 6 = 26$입니다.
:::

:::example[치환 쌍에서 부분군의 자유 기저까지]
쌍 $((1\ 2), (2\ 3))$을 봅시다. $a$와 $b$로 보내는 치환이 호환이라 역원과 같으므로, $y = \lambda(1)$에서의 $P_y$는 [[subgroups-of-free-group-examples|랭크 2 인 자유군의 부분군의 예]]의 (3)의 $C$에서 $x$를 $a$로, $y$를 $b$로 읽은 것입니다. 따라서
$$
\{a^2,\ b,\ a^{-1}b^2a,\ a^{-1}b^{-1}aba\}
$$
가 $P_y$의 자유 기저입니다. 원소가 $4$개라는 것은 (4)와 맞습니다. 마지막 원소를 $\lambda(1)$에서 따라가면 섬유의 점의 번호는 $1, 2, 3, 3, 2, 1$로 바뀌어 제자리로 돌아옵니다. $\lambda(2)$에서 시작하면 어떻게 될까요? $b$를 따라 $2$에서 $3$으로 가므로 $b$는 $\lambda(2)$에서의 부분군에 들지 않습니다. 세 점에서의 부분군은 서로 다르고, (3)의 (i)의 켤레류 하나를 이룹니다.
:::

:::example[장수가 4이고 덮개 변환이 둘인 피복]
$\sigma = (1\ 2\ 3\ 4)$, $\tau = (2\ 4)$라 합시다. $\sigma$ 때문에 추이적이므로 이것을 치환 쌍으로 갖는 장수가 $4$인 경로연결 피복이 있습니다. $\sigma$와 교환되는 치환 $\rho$는 $\rho(1)$로 정해집니다. $\rho(\sigma^j(1)) = \sigma^j(\rho(1))$이기 때문입니다. 따라서 그런 $\rho$는 $\sigma$의 거듭제곱 넷뿐입니다. $\tau\sigma\tau^{-1} = (1\ 4\ 3\ 2) = \sigma^{-1}$이므로 이 가운데 $\tau$와도 교환되는 것은 $i_4$와 $\sigma^2 = (1\ 3)(2\ 4)$입니다. (1)의 (v)에 의해 덮개 변환은 둘이고, $2 \ne 4$이므로 정규 피복이 아닙니다. 장수가 $3$일 때와 달리, 정규가 아니어도 항등함수가 아닌 덮개 변환이 있을 수 있습니다.
:::

:::counterexample[따로따로 켤레인 두 쌍]
$c = (1\ 2\ 3)$이라 할 때 $(c, c)$와 $(c, c^{-1})$을 견주어 봅시다. 첫째 치환은 같고, 둘째 치환 $c$와 $c^{-1}$은 길이가 같은 순환치환이므로 $S_3$에서 켤레입니다. 그러나 (3)의 (ii)에 의해 두 피복은 $\mathbf{W}_2$ 위에서 위상동형이 아닙니다. 앞의 피복에서는 $ab^{-1}$을 따라간 길이 닫히고, 뒤의 피복에서는 $ab^{-1}$이 $c$를 두 번 따라가는 것과 같아 닫히지 않습니다. (1)의 (iv)의 $\rho$는 두 치환에 같은 것을 써야 합니다.
:::

:::counterexample[추이적이 아닌 쌍 $(i_2, i_2)$]
$\{1, 2\}$에 이산위상을 주고 $\mathbf{W}_2 \times \{1, 2\}$에서 $\mathbf{W}_2$로 사영하면 [[covering-map|피복 사상]]의 (4)에 의해 피복 사상이고 섬유의 점은 둘입니다. $a$를 따라가도 $b$를 따라가도 섬유의 점이 제자리에 있으므로, 점에 번호를 붙여 적은 두 치환은 모두 $i_2$입니다. 이 피복 공간은 경로연결이 아닙니다. 그래서 (2)의 (ii)의 셋에 들지 않습니다.
:::

## 확인 질문

:::check[치환 쌍이 $((1\ 3), (1\ 2\ 3))$인 피복은 (3)의 (ii)의 일곱 가운데 어느 것과 위상동형인가?]
첫째가 호환이고 둘째가 길이 $3$인 순환치환이므로 $(t, c)$뿐입니다. $\rho$를 실제로 찾아봅시다. $\rho$가 $c$와 교환되어야 하므로 $c$의 거듭제곱 가운데서 찾습니다. $\rho = c^2$은 $1$을 $3$으로, $2$를 $1$로 보내므로 $\rho t \rho^{-1} = (3\ 1) = (1\ 3)$이고 $\rho c \rho^{-1} = c$입니다.
:::

:::check[$p : Y \to \mathbf{W}_2$가 경로연결 피복이고 $y \in Y$이다. $\pi_1(Y, y)$가 아벨군일 수 있는가?]
장수가 유한하면 그럴 수 없습니다. (4)에 의해 랭크가 $k + 1 \ge 2$인 자유군이므로 자유 기저에 서로 다른 두 원소 $u$, $v$가 있고, 자유 기저 위의 자유군으로 옮겨 보면 [[free-group|자유군]]의 (3)의 (ii)에 의해 $uv \ne vu$이기 때문입니다. 장수가 유한하지 않으면 그럴 수 있습니다. 보편 피복에서는 기본군의 원소가 하나뿐이고, [[classification-of-coverings|피복의 분류]]의 (1)의 (i)을 $a$가 생성하는 부분군에 쓰면 기본군이 $(\mathbb{Z}, +)$와 동형인 경로연결 피복이 있습니다.
:::
