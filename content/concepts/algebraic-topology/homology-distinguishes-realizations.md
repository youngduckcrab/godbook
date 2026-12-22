---
title: 호몰로지로 실현 구별하기
title_en: Distinguishing Realizations by Homology
aliases: [원환면 모양과 사영평면 모양과 클라인 병 모양 복합체의 실현의 구별, 호모토피 동치가 아닌 실현, distinguishing spaces by homology]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55N05", "57Q05"]
level: undergrad
summary: 단체 호몰로지의 위상 불변성을 앞에서 계산한 복합체에 쓴다. 원환면, 사영평면, 클라인 병 모양 복합체의 실현은 서로 호모토피 동치가 아니고, 1번째 호몰로지가 서로 다른 복합체들과 크기가 다른 단체의 둘레들도 그렇다. 그래프의 실현이 호모토피 동치이면 변의 개수에서 꼭짓점의 개수를 뺀 수가 같다. 이 방법으로 가릴 수 없는 쌍도 적는다.
requires: [set, subset, finite-set, divisibility, module, module-homomorphism, quotient-module, integers-modulo-n, field, dimension-over-a-field, characteristic-of-a-ring, graph, components-of-a-graph, tree, abstract-simplicial-complex, simplicial-complex-examples, graph-of-a-simplicial-complex, simplicial-homology, augmentation-and-reduced-homology, betti-numbers-and-torsion-coefficients, homology-of-simplex-and-its-boundary, homology-of-a-graph, seven-vertex-torus-complex, six-vertex-projective-plane-complex, klein-bottle-complex, complex-with-prescribed-first-homology, field-coefficients-detect-torsion, geometric-realization, homeomorphism, homotopy-equivalence, contractible-space, realization-of-a-simplex-is-contractible, topological-invariance-of-homology]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance, Theorem 4.1.26, Example 4.1.8, p. 66 (postol.txt:3356–3357, 3374–3379); Theorem 4.1.28, p. 67 (postol.txt:3393–3399); 4.1.2 Homology Groups, Theorem 4.1.5, p. 57, Theorem 4.1.6, 4.1.7, 4.1.8, p. 58 (postol.txt:2878–2896)"
    checked: original
    note: "출처 Example 4.1.8 은 H₁(S¹) ≅ ℤ 이고 한 점의 H₁ 이 0 이라는 것으로 원이 한 점으로 변형 수축되지 않는다는 것을 보인다. (5)에서 n = 2 이고 축약가능하지 않다는 부분과 같은 논법이다. Theorem 4.1.28 의 증명은 차원이 다른 두 구면의 호몰로지 군이 다르다는 것을 쓴다. (5)의 마지막 부분은 구면 대신 단체의 둘레의 실현으로 같은 것을 말한다. Theorem 4.1.6, 4.1.7, 4.1.8 은 원환면, 클라인 병, 사영평면을 실현으로 갖는 복합체의 H₁ 과 H₂ 를 증명 없이 적는다. (1)이 견주는 세 호몰로지가 이것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 꽉 찬 단체, 단체의 둘레, 그래프의 복합체 $K(G)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. $T$는 [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]]의 것, $P$는 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 것, $N$은 [[klein-bottle-complex|클라인 병 모양 복합체]]의 것이고, $k \ge 2$인 정수 $k$에서 $\Xi_k$는 [[complex-with-prescribed-first-homology|1번째 호몰로지가 R/kR인 복합체]]의 것이다. $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이고 비순환은 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것, 위상동형은 [[homeomorphism|위상동형사상]]의 것, 호모토피 동치는 [[homotopy-equivalence|호모토피 동치]]의 것, 축약가능은 [[contractible-space|축약가능한 공간]]의 것이다. 그래프는 [[graph|그래프]]의 것, 연결 그래프와 연결 성분은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것, 나무는 [[tree|나무와 숲]]의 것이다. 체는 [[field|가역원과 체]]의 것이다.

1. (곡면 모양 복합체) $X_T$, $X_P$, $X_N$ 가운데 어느 둘도 호모토피 동치가 아니다. 셋 다 축약가능하지 않다.
2. ($1$번째 호몰로지를 정해 만든 복합체)
   - (i) $k$, $m$이 $2$ 이상인 서로 다른 정수이면 $X_{\Xi_k}$와 $X_{\Xi_m}$은 호모토피 동치가 아니다.
   - (ii) 모든 정수 $p$와 모든 $R$에서 $H_p(\Xi_2; R) \cong H_p(P; R)$이다.
3. (그래프) $G = (V, E)$와 $G' = (V', E')$이 $V, V' \subseteq \mathbb{Z}$인 그래프라 하자.
   - (i) $X_{K(G)}$와 $X_{K(G')}$이 호모토피 동치이면 $G$와 $G'$의 연결 성분의 개수는 같고 $|E| - |V| = |E'| - |V'|$이다.
   - (ii) $X_{K(G)}$가 축약가능하면 $G$는 나무이다.
4. (한 계수에서만 비순환) $F$가 체라 하자. $F$에서 $2 \ne 0$이면 $P$는 $F$ 계수로 비순환이고, $k \ge 2$이고 $F$에서 $k \ne 0$이면 $\Xi_k$는 $F$ 계수로 비순환이다. 그러나 $X_P$와 $X_{\Xi_k}$는 축약가능하지 않다.
5. (단체의 둘레) $n \ge 1$이고 $V$가 원소가 $n + 1$개인 $\mathbb{Z}$의 부분집합이며 $L$이 $V$ 위의 단체의 둘레라 하자.
   - (i) $X_L$은 축약가능하지 않다. 따라서 $V$ 위의 꽉 찬 단체의 실현과 호모토피 동치가 아니다.
   - (ii) $n' \ge 1$이고 $n' \ne n$이며 $L'$이 원소가 $n' + 1$개인 $\mathbb{Z}$의 부분집합 위의 단체의 둘레이면, $X_L$과 $X_{L'}$은 호모토피 동치가 아니다.

위상동형인 두 공간은 호모토피 동치이므로, 위에서 호모토피 동치가 아니라고 한 두 실현은 위상동형도 아니다.
:::

:::english
Let $T$, $P$, $N$ be the torus-shaped complex with seven vertices, the projective-plane-shaped complex with six vertices and the Klein-bottle-shaped complex, let $\Xi_k$ ($k \ge 2$) be the complex whose first homology is $R/kR$, and let $R$ be a commutative ring with identity.

1. (Surface-shaped complexes) No two of $X_T$, $X_P$, $X_N$ are homotopy equivalent. None of the three is contractible.
2. (Complexes with prescribed first homology) (i) If $k$ and $m$ are different integers with $k, m \ge 2$, then $X_{\Xi_k}$ and $X_{\Xi_m}$ are not homotopy equivalent. (ii) $H_p(\Xi_2; R) \cong H_p(P; R)$ for every integer $p$ and every $R$.
3. (Graphs) Let $G = (V, E)$ and $G' = (V', E')$ be graphs with $V, V' \subseteq \mathbb{Z}$. (i) If $X_{K(G)}$ and $X_{K(G')}$ are homotopy equivalent, then $G$ and $G'$ have the same number of connected components and $|E| - |V| = |E'| - |V'|$. (ii) If $X_{K(G)}$ is contractible, then $G$ is a tree.
4. (Acyclic over some coefficients only) Let $F$ be a field. If $2 \ne 0$ in $F$, then $P$ is acyclic over $F$; if $k \ge 2$ and $k \ne 0$ in $F$, then $\Xi_k$ is acyclic over $F$. Nevertheless $X_P$ and $X_{\Xi_k}$ are not contractible.
5. (Boundaries of simplices) Let $n \ge 1$, let $V$ be a subset of $\mathbb{Z}$ with $n + 1$ elements and let $L$ be the boundary of the simplex on $V$. (i) $X_L$ is not contractible; hence it is not homotopy equivalent to the realization of the full simplex on $V$. (ii) If $n' \ge 1$, $n' \ne n$ and $L'$ is the boundary of the simplex on a subset of $\mathbb{Z}$ with $n' + 1$ elements, then $X_L$ and $X_{L'}$ are not homotopy equivalent.

Homeomorphic spaces are homotopy equivalent, so realizations said above not to be homotopy equivalent are not homeomorphic either.
:::

## 직관

두 공간이 위상동형이라는 것을 보이려면 위상동형사상을 하나 찾으면 됩니다. 위상동형이 아니라는 것을 보이려면 모든 함수를 살펴야 할 것 같지만, 두 공간이 달리 갖는 불변량이 하나 있으면 충분합니다. [[topological-invariance-of-homology|단체 호몰로지의 위상 불변성]]은 이미 계산해 둔 호몰로지를 모두 그런 불변량으로 바꾸어 줍니다.

어느 계수를 쓰는지에 따라 보이는 것이 다릅니다. 곡면 모양 복합체 셋은 $\mathbb{R}$ 계수의 $1$번째 호몰로지의 차원 $2$, $0$, $1$로 갈립니다. $\Xi_2$와 $\Xi_4$는 체를 계수로 하면 모든 차원이 같지만 $\mathbb{Z}$ 계수로는 갈립니다. (2)의 (ii)는 이 방법의 끝을 보여 줍니다. $\Xi_2$와 $P$는 어떤 계수로도 호몰로지가 같으므로, 호몰로지 가군이 동형인지만 보아서는 두 실현이 호모토피 동치인지 아닌지에 대해 아무것도 알 수 없습니다.

## 증명

:::idea
위상 불변성의 대우를 쓴다. 두 복합체의 호몰로지 가운데 동형이 아닌 것을 하나 찾는다. 축약가능하지 않다는 것은 비순환이 아닌 계수환을 하나 찾아서 보인다. 호몰로지는 모두 앞에서 계산한 것이다.
:::

:::hint
(1)은 $\mathbb{R}$ 계수의 $1$번째 호몰로지만 견주면 됩니다.
:::

:::hint
$\mathbb{Z}/k\mathbb{Z}$의 모든 원소는 $k$를 곱하면 $0$이 됩니다. $\mathbb{Z}/m\mathbb{Z}$에서 $1 + m\mathbb{Z}$에 $k$를 곱하면 무엇입니까?
:::

:::proof
아래에서 "불변성"은 [[topological-invariance-of-homology|단체 호몰로지의 위상 불변성]]을 가리킨다.

**(1)의 증명.** [[field-coefficients-detect-torsion|계수에 따라 달라지는 호몰로지]]의 (2)에 의해 $\operatorname{char} \mathbb{R} = 0$이고 $\mathbb{R}$에서 $2 \ne 0$이므로, 같은 항목의 (3)에 의해 $H_1(T; \mathbb{R})$, $H_1(P; \mathbb{R})$, $H_1(N; \mathbb{R})$의 차원은 차례로 $2$, $0$, $1$이다. [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 (5)에 의해 이것은 $\mathbb{R}$ 계수의 $1$번째 베티 수이고, 셋은 서로 다르다. 불변성의 (3)의 (i)을 $D = \mathbb{R}$로 쓰면 어느 두 실현도 호모토피 동치가 아니다. $H_1(T; \mathbb{R})$와 $H_1(N; \mathbb{R})$는 영가군이 아니고, 꼭짓점 여섯인 사영평면 모양 복합체의 (4)의 (i)에 의해 $H_1(P; \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$도 영가군이 아니다. 따라서 셋은 각각 $\mathbb{R}$, $\mathbb{R}$, $\mathbb{Z}$ 계수로 비순환이 아니고, 불변성의 (6)에 의해 실현이 축약가능하지 않다.

**(2)의 증명.** (i) $X_{\Xi_k}$와 $X_{\Xi_m}$이 호모토피 동치라 하자. 불변성의 (2)의 (i)과 1번째 호몰로지가 R/kR인 복합체의 (5)의 (i)에 의해 $\mathbb{Z}/k\mathbb{Z} \cong \mathbb{Z}/m\mathbb{Z}$이다. $\mathbb{Z}/k\mathbb{Z}$의 모든 원소 $x$에서 $kx = 0$이므로 $\mathbb{Z}/m\mathbb{Z}$에서도 그렇다. 특히 $k(1 + m\mathbb{Z}) = k + m\mathbb{Z}$가 $0$이므로 $m \mid k$이다. $k$와 $m$의 역할을 바꾸면 $k \mid m$이고, 둘 다 자연수이므로 $k = m$이다. 그러므로 $k \ne m$이면 두 실현은 호모토피 동치가 아니다.

(ii) $p = 0$이면 둘 다 $R$와 동형이다(1번째 호몰로지가 R/kR인 복합체의 (4)의 (i)과 꼭짓점 여섯인 사영평면 모양 복합체의 (3)의 (i)). $p = 1$이면 둘 다 $R/2R$와, $p = 2$이면 둘 다 $\{a \in R : 2a = 0\}$과 동형이다(앞 항목의 (4)의 (ii), (iii)과 뒤 항목의 (3)의 (ii), (iii)). 그 밖의 $p$에서는 둘 다 영가군이다(앞 항목의 (4)의 (iv)와 뒤 항목의 (3)의 (iv)).

**(3)의 증명.** [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (1)에 의해 $K(G)$의 그래프는 $G$이고 $K(G) \ne \emptyset$이다. $G$의 연결 성분의 개수를 $c$, $G'$의 것을 $c'$이라 하자.

(i) 불변성의 (3)의 (iv)에 의해 $c = c'$이다. [[homology-of-a-graph|그래프의 호몰로지]]의 (6)에 의해 $b_1(K(G)) = |E| - |V| + c$이고 $b_1(K(G')) = |E'| - |V'| + c'$이다. 불변성의 (3)의 (i)에 의해 두 수는 같으므로 $|E| - |V| = |E'| - |V'|$이다.

(ii) 불변성의 (5)에 의해 $K(G)$는 $\mathbb{Z}$ 계수로 비순환이고, 그래프의 호몰로지의 (5)에 의해 $G$는 나무이다.

**(4)의 증명.** $K$가 $P$이거나 $\Xi_k$이고 $F$가 조건을 만족한다고 하자. 계수에 따라 달라지는 호몰로지의 (3)에 의해 $p \ge 1$이면 $H_p(K; F)$는 차원이 $0$이므로 영가군이다. $K$는 연결된 복합체이므로(1번째 호몰로지가 R/kR인 복합체의 (4)의 (i), 꼭짓점 여섯인 사영평면 모양 복합체의 (3)의 (i)) 첨가 사상과 축약 호몰로지의 (4)에 의해 $F$ 계수로 비순환이다. $X_P$가 축약가능하지 않다는 것은 (1)이고, $H_1(\Xi_k; \mathbb{Z})$는 영가군이 아니므로(1번째 호몰로지가 R/kR인 복합체의 (5)의 (i)) $\Xi_k$는 $\mathbb{Z}$ 계수로 비순환이 아니다. 불변성의 (6)에 의해 $X_{\Xi_k}$는 축약가능하지 않다.

**(5)의 증명.** (i) [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (4)에 의해 $L$은 $\mathbb{Z}$ 계수로 비순환이 아니므로 불변성의 (6)에 의해 $X_L$은 축약가능하지 않다. 꽉 찬 단체의 실현은 [[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (4)의 (iii)에 의해 축약가능하고, 축약가능한 공간의 (3)에 의해 축약가능성은 호모토피 동치인 공간으로 옮겨 가므로 둘은 호모토피 동치가 아니다.

(ii) $n$과 $n'$의 역할이 같으므로 $n > n'$이라 해도 된다. 그러면 $n \ge 2$이고, 단체의 둘레의 호몰로지의 (2)의 (i)에 의해 $H_{n-1}(L; \mathbb{Z}) \cong \mathbb{Z}$이다. $n - 1 \ge n' \ge 1$이므로 $n - 1 \notin \{0, n' - 1\}$이고, 같은 항목의 (2)의 (iii)이나 $n' = 1$일 때 (3)에 의해 $H_{n-1}(L'; \mathbb{Z})$는 영가군이다. 두 가군은 동형이 아니므로 불변성의 (6)을 쓴다.
:::

## 예시와 반례

:::example[삼각형의 둘레와 사면체의 겉면]
$\{0, 1, 2\}$ 위의 단체의 둘레의 실현은 삼각형의 세 변이고, $\{0, 1, 2, 3\}$ 위의 단체의 둘레의 실현은 사면체의 네 면입니다. (5)의 (ii)에서 $n = 2$, $n' = 3$인 경우이므로 둘은 호모토피 동치가 아닙니다. $1$번째 호몰로지는 $\mathbb{Z}$와 $0$이고, $2$번째 호몰로지는 $0$과 $\mathbb{Z}$입니다. 둘 다 연결되어 있고 둘 다 축약가능하지 않으므로, $0$번째 호몰로지나 축약가능성으로는 가릴 수 없는 쌍입니다.
:::

:::example[꼭짓점과 변으로 가리는 두 그래프]
$G$가 꼭짓점 $\{0, 1, 2, 3\}$과 변 $\{0,1\}$, $\{1,2\}$, $\{2,3\}$, $\{0,3\}$, $\{0,2\}$를 갖는 그래프이고 $G'$이 거기서 $\{0,2\}$를 지운 그래프라 합시다. $|E| - |V|$는 $5 - 4 = 1$과 $4 - 4 = 0$이므로 (3)의 (i)에 의해 두 실현은 호모토피 동치가 아닙니다. 대각선 하나가 순환을 하나 더 만들었고, 그 차이는 실현을 어떻게 구부려도 없어지지 않습니다.
:::

:::counterexample[체 계수의 차원만 견주면]
계수에 따라 달라지는 호몰로지의 (4)의 (iv)에 의해 $\Xi_2$와 $\Xi_4$는 모든 체 $F$와 모든 $p$에서 $H_p$의 차원이 같습니다. 그래도 (2)의 (i)에 의해 $X_{\Xi_2}$와 $X_{\Xi_4}$는 호모토피 동치가 아닙니다. 체 계수의 차원이 모두 같다는 것에서 호모토피 동치라고 할 수는 없습니다. 오일러 지표도 둘 다 $1$입니다. 꼭짓점 $3k + 4$개, 변 $12k + 3$개, 삼각형 $9k$개에서 $(3k + 4) - (12k + 3) + 9k = 1$이기 때문입니다.
:::

:::counterexample[삼각형이 있는 복합체에서 변과 꼭짓점의 개수]
(3)의 (i)은 그래프의 복합체에 대한 것입니다. $\{0, 1, 2\}$ 위의 꽉 찬 단체와 점 복합체는 실현이 둘 다 축약가능하므로 호모토피 동치이지만, 변의 개수에서 꼭짓점의 개수를 뺀 수는 $3 - 3 = 0$과 $0 - 1 = -1$로 다릅니다. 삼각형이 있으면 그 개수까지 넣은 오일러 지표 $3 - 3 + 1 = 1$과 $1$을 견주어야 합니다.
:::

## 확인 질문

:::check[ℤ₂ 계수로 본 원환면 모양과 클라인 병 모양]
$T$와 $N$의 호몰로지를 $\mathbb{Z}_2$ 계수로만 계산했다면 (1)의 어느 부분을 보일 수 없습니까?

---

$X_T$와 $X_N$이 호모토피 동치가 아니라는 부분입니다. $\mathbb{Z}_2$에서는 $2 = 0$이므로 두 복합체의 $H_1$과 $H_2$의 차원이 모두 $(2, 1)$로 같습니다. $P$는 $(1, 1)$이므로 $\mathbb{Z}_2$ 계수로도 나머지 둘과 갈립니다.
:::

:::check[Ξ₂와 사영평면 모양 복합체]
(2)의 (ii)에서 "$X_{\Xi_2}$와 $X_P$는 호모토피 동치이다"라고 할 수 있습니까? "호모토피 동치가 아니다"라고 할 수 있습니까?

---

둘 다 할 수 없습니다. 불변성은 호모토피 동치이면 호몰로지가 동형이라는 한 방향의 정리입니다. 호몰로지가 모두 동형이라는 것은 두 가능성 모두와 어긋나지 않습니다. 어느 쪽인지 정하려면 다른 방법이 필요합니다.
:::

:::check[꼭짓점 하나와 두 점]
(5)의 (i)에서 $n = 1$이면 $X_L$은 어떤 공간입니까? 축약가능하지 않은 까닭을 호몰로지 없이 말해 보십시오.

---

두 점으로 이루어진 이산공간입니다. 축약가능한 공간은 경로연결인데 이 공간은 경로연결이 아닙니다. 호몰로지로는 $H_0(L; \mathbb{Z}) \cong \mathbb{Z}^2$라는 것에서 비순환이 아니라는 것을 압니다.
:::
