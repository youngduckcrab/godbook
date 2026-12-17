---
title: 단체의 둘레의 호몰로지
title_en: Homology of the Boundary of a Simplex
aliases: [꽉 찬 단체와 단체의 둘레의 호몰로지, 단체의 둘레의 최고 차원 순환, homology of the boundary of a simplex, homology of a full simplex]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 원소가 n + 1 개(n ≥ 1)인 정수 집합 V 위의 단체의 둘레는 꽉 찬 단체의 (n − 1)-뼈대이다. n ≥ 2 이면 그 호몰로지는 0 번째와 n − 1 번째에서 계수환 R 과 동형이고 나머지 차원에서 영가군이며, n − 1 번째 호몰로지는 V 의 기저 원소의 경계 z_V 의 류로 생성된다. n = 1 이면 0 번째 호몰로지가 길이 2 인 기저를 갖고 나머지는 영가군이다. 꽉 찬 단체에서는 z_V 가 경계가 되어 호몰로지가 0 번째에만 남는다.
requires: [set, subset, set-operations, function, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, even-and-odd, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, independence-and-basis-of-modules, free-module, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, chain-group, boundary-map, boundary-of-boundary-is-zero, cycles-and-boundaries, simplicial-homology, homology-vanishes-above-dimension, homology-of-small-complexes, augmentation-and-reduced-homology, cone-is-acyclic]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절, Theorem 4.1.5, p.57"
    checked: original
    note: "출처 Theorem 4.1.5 는 구면 Sⁿ 의 호몰로지가 p ≥ 1, p ≠ n 에서 0 이고 n ≥ 1 에서 H_n(Sⁿ) ≅ ℤ 라고 진술하고, 바로 앞 문장에서 증명은 참고문헌이나 교과서를 보라고 적는다. 이 항목은 위상 공간을 쓰지 않고, 원소가 n + 1 개인 집합 위의 단체의 둘레라는 복합체에서 같은 꼴의 값을 (2)와 (3)으로 증명한다(그 복합체의 차원은 n − 1 이다)."
  - ref: robins-algebraic-topology
    loc: "Simplicial homology groups 소절, 친숙한 공간의 호몰로지 목록, arxiv_version.tex:426–433"
    checked: original
    note: "출처는 구면의 호몰로지가 H_0(Sⁿ) = ℤ, H_n(Sⁿ) = ℤ, 나머지 차원에서 0 이라는 것을 다른 공간의 호몰로지와 함께 목록으로 적는다."
  - ref: mishra-simplicial-homology
    loc: "Homology Groups 절, Example '2-Cycle', 5HomologyGroups.tex:1147–1191; Computation of Homology Group of Simplicial Complex 절, Example 'Homology Group of Boundary of Triangle', :1377–1472"
    checked: original
    note: "출처 Example '2-Cycle' 은 사면체의 네 삼각형으로 만든 2-사슬 σ_1 − σ_2 + σ_3 − σ_4 의 경계가 0 임을 항마다 전개해 확인한다. 이 항목의 예 '꼭짓점 넷인 단체의 둘레'의 순환 z_V 는 그 사슬의 −1 배이다. Example 'Homology Group of Boundary of Triangle' 은 n = 2 의 경우를 연립방정식으로 계산해 H_1 ≅ ℤ 를 얻는다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Thm 4.1.11 뒤 문단과 Thm 4.2.1 을 원문으로, 자유로운 단체의 극대성 논법과 반례 제목을 확인"
---

:::statement
단체 복합체, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 뼈대 $K^{\le q}$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 꽉 찬 단체와 단체의 둘레는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 것이다. $e_x$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 크기순 꼭짓점 열과 방향 기호는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것, 경계 사상 $\partial_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$와 호몰로지류, $\pi_B$는 [[simplicial-homology|단체 호몰로지]]의 것이다. $R$ 계수로 비순환과 $\varphi_v$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다.

아래에서 $n \ge 1$은 정수이고, $V$는 원소가 $n + 1$개인 $\mathbb{Z}$의 부분집합이며, $u$는 $V$의 크기순 나열을 $0$부터 번호 붙인 것, 곧 $V = \{u_0, \dots, u_n\}$이고 $u_0 < u_1 < \dots < u_n$이다. $K$를 $V$ 위의 꽉 찬 단체, $L$을 $V$ 위의 단체의 둘레라 하고
$$
z_V = \partial_n(e_V) = \sum_{k=0}^{n} (-1)^k e_{V - \{u_k\}}
$$
로 둔다. 여기서 $\partial_n$은 $K$의 경계 사상이고 $z_V \in C_{n-1}(K; R)$이다.

다음이 성립한다.

1. (뼈대) $L = K^{\le n-1}$이다. 정수 $p \le n - 1$에서 $C_p(L; R) = C_p(K; R)$이고 $\partial^L_p = \partial^K_p$이며, $L^{(n)} = \emptyset$이다. 특히 $z_V \in C_{n-1}(L; R)$이다.
2. ($n \ge 2$) $n \ge 2$라 하자.
   - (i) $z_V$는 $L$의 $(n-1)$-순환이고 $Z_{n-1}(L; R) = \{r z_V : r \in R\}$, $B_{n-1}(L; R) = \{0\}$이다. $r \in R$를 $r z_V + B_{n-1}(L; R)$로 보내는 함수 $R \to H_{n-1}(L; R)$는 동형사상이다. 따라서 $H_{n-1}(L; R)$는 $z_V$의 호몰로지류로 생성되고 $H_{n-1}(L; R) \cong R$이다.
   - (ii) $r \in R$를 $r e_{\{u_0\}} + B_0(L; R)$로 보내는 함수 $R \to H_0(L; R)$는 동형사상이다.
   - (iii) $p \notin \{0, n - 1\}$인 모든 정수 $p$에서 $H_p(L; R)$는 영가군이다.
3. ($n = 1$) $n = 1$이면 $L = \{\{u_0\}, \{u_1\}\}$이고, $B_0(L; R) = \{0\}$이며, 길이 $2$인 열 $e_{\{u_0\}} + B_0(L; R)$, $e_{\{u_1\}} + B_0(L; R)$는 $H_0(L; R)$의 기저이다. 따라서 $H_0(L; R)$는 자유 가군이고 $H_0(L; R) \cong R^2$이다. $p \ne 0$인 모든 정수 $p$에서 $H_p(L; R)$는 영가군이다.
4. (꽉 찬 단체와 비교) $K$는 $R$ 계수로 비순환이고 $z_V \in B_{n-1}(K; R)$이다. $L$은 어떤 $R$에서도 $R$ 계수로 비순환이 아니다. $n \ge 2$이면 $z_V$의 $L$에서의 호몰로지류는 $0$이 아니고, $n = 1$이면 $L$은 연결된 복합체가 아니다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.
:::

:::english
Simplicial complexes, skeleta, full simplices, boundaries of simplices, connected complexes, chains, orientation symbols, boundary maps, cycles, boundaries, homology and acyclicity are as in the earlier entries; $R$ is a commutative ring with identity.

Let $n \ge 1$ be an integer, $V = \{u_0, \dots, u_n\}$ a subset of $\mathbb{Z}$ with $u_0 < \dots < u_n$, $K$ the full simplex on $V$, $L$ the boundary of the simplex on $V$, and $z_V = \partial_n(e_V) = \sum_{k=0}^{n} (-1)^k e_{V - \{u_k\}} \in C_{n-1}(K; R)$.

1. (Skeleton) $L = K^{\le n-1}$. For $p \le n - 1$, $C_p(L; R) = C_p(K; R)$ and $\partial^L_p = \partial^K_p$; moreover $L^{(n)} = \emptyset$ and $z_V \in C_{n-1}(L; R)$.
2. ($n \ge 2$) (i) $z_V$ is an $(n-1)$-cycle of $L$, $Z_{n-1}(L; R) = \{r z_V : r \in R\}$ and $B_{n-1}(L; R) = \{0\}$; the map $r \mapsto r z_V + B_{n-1}(L; R)$ is an isomorphism $R \to H_{n-1}(L; R)$. (ii) $r \mapsto r e_{\{u_0\}} + B_0(L; R)$ is an isomorphism $R \to H_0(L; R)$. (iii) $H_p(L; R) = 0$ for $p \notin \{0, n - 1\}$.
3. ($n = 1$) $L = \{\{u_0\}, \{u_1\}\}$, $B_0(L; R) = \{0\}$, the classes of $e_{\{u_0\}}$ and $e_{\{u_1\}}$ form a basis of $H_0(L; R)$, so $H_0(L; R) \cong R^2$, and $H_p(L; R) = 0$ for $p \ne 0$.
4. (Comparison with the full simplex) $K$ is acyclic with coefficients in $R$ and $z_V \in B_{n-1}(K; R)$. $L$ is not acyclic with coefficients in any $R$: for $n \ge 2$ the class of $z_V$ in $L$ is nonzero, and for $n = 1$ the complex $L$ is not connected.

The proof uses the rules of integer arithmetic.
:::

## 직관

단체의 둘레는 꽉 찬 단체에서 가장 큰 단체 $V$ 하나만 뺀 것입니다. 그래서 차원 $n - 2$ 이하에서는 두 복합체의 사슬과 경계 사상이 완전히 같고, 꽉 찬 단체가 비순환이므로 둘레도 그 차원들에서 비순환입니다. 차이는 차원 $n - 1$에서만 납니다. 꽉 찬 단체에서 $(n-1)$-순환은 모두 경계이고 경계는 $V$의 경계 $z_V$의 배수뿐인데, 둘레에는 $V$가 없으므로 $z_V$가 더는 경계가 아닙니다. 그래서 $z_V$의 배수 전체가 그대로 호몰로지로 남습니다.

$n = 2$이면 삼각형의 둘레를 한 바퀴 도는 순환, $n = 3$이면 사면체의 겉을 이루는 네 삼각형의 합입니다. $n = 1$은 따로 봐야 합니다. 그때 $n - 1 = 0$이라 "차원 $n - 1$의 $z_V$"는 $0$번째 호몰로지 안에 있고, 둘레는 떨어진 두 점이어서 $H_0$이 $R$이 아니라 $R^2$와 동형입니다.

## 증명

:::idea
(1)로 둘레가 꽉 찬 단체의 $(n-1)$-뼈대임을 확인하면, 차원보다 큰 곳의 호몰로지의 뼈대 번호가 $n - 2$ 이하의 호몰로지와 $(n-1)$-순환을 꽉 찬 단체의 것과 같게 해 줍니다. 꽉 찬 단체는 뿔 조건을 만족하므로 비순환이고, 그래서 $(n-1)$-순환은 꽉 찬 단체의 $(n-1)$-경계, 곧 $z_V$의 배수입니다. $z_V$는 $V - \{u_0\}$에서 값이 $1$이므로 $r$을 $r z_V$로 보내는 함수가 단사입니다.
:::

:::proof
[[simplicial-complex-examples|단체 복합체의 예]]의 (1)에 의해 $K$의 단체는 $V$의 공집합이 아닌 부분집합 전부이고 $K^{(n)} = \{V\}$이며, 그 항목의 (2)에 의해 $L$은 $V$의 공집합도 $V$도 아닌 부분집합 전부이다.

**(1)의 증명.** [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 정의에서 $K^{\le n-1}$은 원소가 $n$개 이하인 $K$의 단체 전체이다. $V$의 부분집합의 원소는 $n + 1$개 이하이고, 원소가 $n + 1$개인 부분집합은 $V$ 자신뿐이므로([[subset-of-finite-set|유한집합의 부분집합]]) $K^{\le n-1} = L$이다. [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (3)의 (i)을 $q = n - 1$에 쓰면 $p \le n - 1$에서 $C_p(L; R) = C_p(K; R)$이고 $\partial^L_p = \partial^K_p$이다. 부분 복합체와 뼈대의 (3)의 (i)에 의해 $L^{(n)} = \emptyset$이다. $z_V$의 두 표현이 같은 것은 [[boundary-map|경계 사상]]의 (2)의 (i)이다.

**(2)의 증명.** $n \ge 2$라 하자. [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (5)에 의해 $K$는 $R$ 계수로 비순환이므로, 그 항목의 (3)에 의해 $\varphi_{u_0} : R \to H_0(K; R)$는 동형사상이고 $p \ne 0$에서 $H_p(K; R)$는 영가군이다.

(i) 차원보다 큰 곳의 호몰로지의 (3)의 (iii)을 $q = n - 1$에 쓰면 $Z_{n-1}(L; R) = Z_{n-1}(K; R)$이다. $n - 1 \ge 1$이므로 $H_{n-1}(K; R)$는 영가군이고, [[simplicial-homology|단체 호몰로지]]의 (3)에 의해 $Z_{n-1}(K; R) = B_{n-1}(K; R)$이다. $K^{(n)} = \{V\}$이므로 [[cycles-and-boundaries|순환과 경계]]의 (3)에 의해 $B_{n-1}(K; R) = \{d(V)\, \partial_n(e_V) : d \in C_n(K; R)\} = \{r z_V : r \in R\}$이다. 따라서 $Z_{n-1}(L; R) = \{r z_V : r \in R\}$이고, 특히 $z_V$는 $L$의 $(n-1)$-순환이다. $L^{(n)} = \emptyset$이므로 순환과 경계의 (4)의 (iii)에 의해 $B_{n-1}(L; R) = \{0\}$이고, 단체 호몰로지의 (4)에 의해 $\pi_{B} : Z_{n-1}(L; R) \to H_{n-1}(L; R)$는 동형사상이다($B = B_{n-1}(L; R)$).

$z_V$의 $V - \{u_0\}$에서의 값을 보자. $k \ne 0$이면 $u_0 \in V - \{u_k\}$이므로 $V - \{u_k\} \ne V - \{u_0\}$이고 $e_{V - \{u_k\}}$의 $V - \{u_0\}$에서의 값은 $0$이다. 따라서 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (2)에 의해 $z_V(V - \{u_0\}) = (-1)^0 \cdot 1 = 1$이다. 그러므로 $r z_V = 0$이면 $r = (r z_V)(V - \{u_0\}) = 0$이다. $r$을 $r z_V$로 보내는 함수 $R \to Z_{n-1}(L; R)$는 [[module|가군]]의 공리에 의해 $R$-준동형이고, 방금 본 것과 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 단사이며, 위에서 본 것에 의해 전사이다. 이것과 $\pi_B$의 합성이 (i)의 함수이므로 동형사상이다([[module-homomorphism|가군 준동형과 동형사상]]).

(ii) $n \ge 2$이므로 $0 \le n - 2$이고, 차원보다 큰 곳의 호몰로지의 (3)의 (ii)를 $q = n - 1$, $p = 0$에 쓰면 $B_0(L; R) = B_0(K; R)$이고 $H_0(L; R)$는 $R$-가군으로서 $H_0(K; R)$와 같다. 또 $C_0(L; R) = C_0(K; R)$이다. 따라서 (ii)의 함수는 $\varphi_{u_0}$과 같은 함수이고 동형사상이다.

(iii) $1 \le p \le n - 2$이면 같은 번호에 의해 $H_p(L; R)$는 $H_p(K; R)$와 같고, 이것은 영가군이다. $p \ge n$이면 $p$는 $L$의 차원 $n - 2$보다 크므로([[simplicial-complex-examples|단체 복합체의 예]]의 (2)) 차원보다 큰 곳의 호몰로지의 (1)의 (iii)에 의해, $p < 0$이면 그 항목의 (1)의 (i)에 의해 $H_p(L; R)$는 영가군이다.

**(3)의 증명.** $n = 1$이면 $V = \{u_0, u_1\}$의 공집합도 $V$도 아닌 부분집합은 $\{u_0\}$, $\{u_1\}$뿐이므로 $L = \{\{u_0\}, \{u_1\}\}$이고, $L^{(0)} = L$이며 $p \ne 0$에서 $L^{(p)} = \emptyset$이다. 순환과 경계의 (4)의 (iii)에 의해 $B_0(L; R) = \{0\}$이고, 단체 호몰로지의 (4)에 의해 $\pi_B : Z_0(L; R) \to H_0(L; R)$는 동형사상이며, 순환과 경계의 (4)의 (i)에 의해 $Z_0(L; R) = C_0(L; R)$이다. [[chain-group|사슬군]]의 (2)에 의해 $e_{\{u_0\}}$, $e_{\{u_1\}}$은 $C_0(L; R)$의 기저이므로, [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (6)의 (iv)에 의해 그 상 $e_{\{u_0\}} + B_0(L; R)$, $e_{\{u_1\}} + B_0(L; R)$은 $H_0(L; R)$의 기저이다. [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 $H_0(L; R)$는 자유 가군이고 $R^2 \cong H_0(L; R)$이다. $p \ne 0$이면 $L^{(p)} = \emptyset$이므로 차원보다 큰 곳의 호몰로지의 (1)에 의해 $H_p(L; R)$는 영가군이다.

**(4)의 증명.** 뿔 연산자와 뿔의 비순환성의 (5)에 의해 $K$는 $R$ 계수로 비순환이다. $z_V = \partial_n(e_V)$이므로 순환과 경계의 정의에서 $z_V \in B_{n-1}(K; R)$이다. $n \ge 2$이면 (2)의 (i)의 동형사상이 $1$을 $z_V + B_{n-1}(L; R)$로 보내고 $1 \ne 0$이므로 이 류는 $0$이 아니다. 그러면 $H_{n-1}(L; R)$는 영가군이 아니고 $n - 1 \ge 1$이므로, [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (4)에 의해 $L$은 $R$ 계수로 비순환이 아니다. $n = 1$이면 $|V| = 2$이므로 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)에 의해 $L$은 연결된 복합체가 아니고, 첨가 사상과 축약 호몰로지의 (4)에 의해 $R$ 계수로 비순환이 아니다.
:::

## 예시와 반례

:::example[꼭짓점 넷인 단체의 둘레]
$V = \{0, 1, 2, 3\}$, $n = 3$이라 합시다. 둘레 $L$은 네 삼각형과 그 변, 꼭짓점으로 이루어지고
$$
\begin{aligned}
z_V = \; &e_{\{1,2,3\}} - e_{\{0,2,3\}} \\
&+ e_{\{0,1,3\}} - e_{\{0,1,2\}}
\end{aligned}
$$
입니다. (2)에 의해 $H_2(L; R)$는 $z_V$의 류로 생성되고 $R$과 동형이며, $H_0(L; R) \cong R$이고 $H_1(L; R)$는 영가군입니다. $H_1$이 영가군인 것은, 예컨대 삼각형 $\{0, 1, 2\}$의 둘레를 도는 $1$-순환이 그 삼각형 자체의 경계이기 때문입니다. $z_V$가 순환이라는 것을 직접 보면, $\{1, 2\}$는 $\{1,2,3\}$의 경계에서 $+$로, $\{0,1,2\}$의 경계에서 $-(+1) = -1$배로 나와 지워지고, 나머지 다섯 변도 같은 식으로 두 번씩 반대 부호로 나옵니다.
:::

:::counterexample[꽉 찬 단체에서는 z_V가 경계이다]
(4)에 의해 꽉 찬 단체 $K$에서는 $z_V = \partial_n(e_V)$가 경계이므로 그 류는 $0$입니다. $L$과 $K$는 단체 $V$ 하나만 다르고 $z_V$는 두 복합체에서 같은 사슬이지만, $L$에서는 그것을 경계로 만들 $n$-사슬이 없습니다. 그래서 (2)의 "$H_{n-1}(L; R) \cong R$"은 $V$를 뺀 둘레에서만 성립하고, $V$를 더하면 호몰로지가 $0$번째에만 남습니다.
:::

## 확인 질문

:::check[$n = 1$일 때도 $H_{n-1}(L; R) \cong R$인가?]
아닙니다. $n = 1$이면 $n - 1 = 0$이고 (3)에 의해 $H_0(L; R) \cong R^2$입니다. 둘레는 떨어진 두 점이므로 성분이 둘입니다. $n \ge 2$이면 $0 < n - 1$이어서 $H_0$과 $H_{n-1}$이 서로 다른 자리에 있고 각각 $R$과 동형입니다.
:::

:::check[$R$가 원소가 둘인 체이면 꼭짓점 다섯인 단체의 둘레의 $H_3(L; R)$에는 원소가 몇 개인가?]
$n = 4$이므로 (2)의 (i)에 의해 $H_3(L; R) \cong R$이고 원소는 $2$개입니다. 원소가 둘인 체에서는 $-1 = 1$이라 $z_V$는 $V$의 원소가 넷인 다섯 부분집합의 기저 원소의 합입니다.
:::
