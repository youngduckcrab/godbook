---
title: 계수에 따라 달라지는 호몰로지
title_en: Homology Depends on the Coefficients
aliases: [체 계수로 보는 꼬임, 계수에 따른 호몰로지의 비교, 표수에 따라 달라지는 차원, field coefficients and torsion, homology over different fields]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55N10", "55U10"]
level: undergrad
summary: 원환면·사영평면·클라인 병 모양 복합체와 1번째 호몰로지가 R/kR 인 복합체 Ξ_k 의 체 계수 호몰로지의 차원을 체에서 2 나 k 가 0 인지에 따라 표로 정리한다. 표수가 0 인 체에서는 정수 호몰로지의 꼬임이 보이지 않고, 표수가 소수 q 인 체 Z_q 에서는 q 가 나누는 꼬임만 보인다는 것을 예로 보인다. Ξ_2 와 Ξ_4 는 모든 체에서 차원이 같지만 정수 호몰로지는 동형이 아니고 Z_4 계수에서 갈린다.
requires: [ring-basic-properties, ring-examples, integers-modulo-n, integral-domain, field, characteristic-of-a-ring, finite-integral-domain-is-a-field, module, module-homomorphism, direct-sum-of-modules, quotient-module, finite-sums-in-a-ring, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, simplicial-homology, homology-with-field-coefficients, seven-vertex-torus-complex, six-vertex-projective-plane-complex, klein-bottle-complex, complex-with-prescribed-first-homology]
sources:
  - ref: joswig-computing-invariants
    loc: "Definitions 소절, invariants-body.tex:69–73; Algorithms and Complexity 소절, invariants-body.tex:77–80, 99–110; Examples 소절, invariants-body.tex:140–145"
    checked: original
    note: "출처 69–72 는 보편 계수 정리(다른 책을 가리킨다)에 의해 정수 계수 호몰로지가 유리수와 모든 유한체 계수의 호몰로지를 정하고, 거꾸로 정수 계수 호몰로지는 유리수 계수 호몰로지와 원소의 개수가 소수인 모든 유한체 계수의 호몰로지로 정해진다고 적는다(증명은 없다). 이 항목의 (4)의 (iv)의 Ξ_2 와 Ξ_4 는 모든 체에서 각 차원의 호몰로지의 차원이 같지만 1번째 정수 호몰로지가 동형이 아니다. 77–80 은 계수가 체이면 호몰로지가 벡터공간이고 그 차원이 경계 행렬의 rank 로 얻어진다고 적고, 99–110 은 ℚ 가 ℤ 의 분수체이고 ℤ 가 유클리드 정역이라는 것으로 정수 계수와 유리수 계수의 계산을 비교한다. 145 의 'Clearly, C(k) is ℚ-acyclic' 은 이 항목의 (3)에서 체에서 k 가 0 이 아닐 때의 Ξ_k 의 행에 해당한다(출처의 C(k) 가 이 사이트의 Ξ_k 이다). 이 항목의 표와 비교는 출처에 없는 정리로 진술한 것이 아니라 앞 항목들의 R 일반 진술에서 체의 경우를 읽은 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.3 소절, Definition 4.1.17 과 그 뒤 문단, p.60 (postol.txt:2998–3017); 8.4 절, Theorem 8.4.3, Example 8.4.3, Example 8.4.4, p.178"
    checked: original
    note: "출처는 아벨군 G 계수의 사슬과 호몰로지를 정의하고(Definition 4.1.17), 응용에서는 대개 Z_2 위의 호몰로지를 쓴다고 하며, G = Z_2 이면 g = −g, 2g = 0 이어서 경계 사상의 부호가 없어지고 방향을 따지지 않게 되어 지금까지 본 대상의 호몰로지 계산이 조금 바뀐다고 적는다. 정수 계수 호몰로지를 알면 보편 계수 정리로 다른 계수의 호몰로지를 얻는다고 적고 그 정리는 뒤 장으로 미룬다. 8.4 절은 호몰로지의 보편 계수 정리를 Theorem 8.4.3 으로 증명 없이 진술하고, Example 8.4.3 과 8.4.4 에서 원환면과 클라인 병의 ℤ₂ 계수 호몰로지를 계산한 뒤 ℤ₂ 계수에서는 둘의 호몰로지가 같다고 적는다(L8849–8914). 이 항목의 (4)의 (ii)의 표수 2 경우가 같은 비교이다. 이 사이트의 계수는 단위원을 갖는 가환환 R 이고 아벨군 계수는 다루지 않는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 정의의 삼각형 목록으로 k = 2, 3, 4, 5 의 정수 계수 호몰로지를 스미스 표준형으로 따로 계산해 대조"
updated: 2026-12-17
---

:::statement
$F$는 [[field|가역원과 체]]의 뜻에서 체이다. $T$는 [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]]의 것, $P$는 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 것, $N$은 [[klein-bottle-complex|클라인 병 모양 복합체]]의 것, $k \ge 2$인 정수 $k$에 대하여 $\Xi_k$는 [[complex-with-prescribed-first-homology|1번째 호몰로지가 R/kR인 복합체]]의 것이다. $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이고, 그 항목의 (6)에 의해 $H_p(K; F)$는 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이다. $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것, 기저는 [[basis-over-a-field|체 위의 기저와 좌표]]의 것이다. $\operatorname{char}$는 [[characteristic-of-a-ring|환의 표수]]의 것이고, $\mathbb{Z}$, $\mathbb{R}$, $\mathbb{Z}_n$은 [[ring-examples|환의 예]]의 환이다. 정수 $m$에 대하여 환의 원소 $m \cdot 1$을 그냥 $m$으로도 쓴다. 두 가군의 직합 $M \oplus M'$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다.

다음이 성립한다.

1. (동형사상으로 차원 읽기) $H$가 $F$ 위의 벡터공간이라 하자.
   - (i) [[module-homomorphism|가군 준동형과 동형사상]]의 뜻의 동형사상 $\varphi : F \to H$가 있으면 길이 $1$인 열 $\varphi(1)$은 $H$의 기저이고 $\dim_F H = 1$이다.
   - (ii) 동형사상 $\psi : F \oplus F \to H$가 있으면 길이 $2$인 열 $\psi(1, 0)$, $\psi(0, 1)$은 $H$의 기저이고 $\dim_F H = 2$이다.
   - (iii) $H$가 영가군이면 $\dim_F H = 0$이다.
2. (체에서 정수의 상) 정수 $m$에 대하여 $F$의 원소 $m$은 $0$이거나 가역원이고, $0$인 것은 정확히 $\operatorname{char} F \mid m$일 때이다. $F$에서 $2 = 0$인 것은 정확히 $\operatorname{char} F = 2$일 때이다. $\operatorname{char} \mathbb{R} = 0$이다. $q$가 소수이면 $\mathbb{Z}_q$는 체이고 $\operatorname{char} \mathbb{Z}_q = q$이며, $\mathbb{Z}_q$에서 $m = 0$인 것은 정확히 $q \mid m$일 때이다.
3. (차원표) $K$가 $T$, $P$, $N$, $\Xi_k$ 가운데 하나이면 $\dim_F H_0(K; F) = 1$이고, $p \notin \{0, 1, 2\}$이면 $\dim_F H_p(K; F) = 0$이다. $1$번째와 $2$번째 호몰로지의 차원 $\dim_F H_1(K; F)$와 $\dim_F H_2(K; F)$의 쌍은 다음과 같다.

   | 복합체 | $F$에서 $0$이면 | $F$에서 $0$이 아니면 |
   |---|---|---|
   | $T$ (조건 없음) | $(2, 1)$ | $(2, 1)$ |
   | $P$ ($2$가) | $(1, 1)$ | $(0, 0)$ |
   | $N$ ($2$가) | $(2, 1)$ | $(1, 0)$ |
   | $\Xi_k$ ($k$가) | $(1, 1)$ | $(0, 0)$ |

4. (비교)
   - (i) $\operatorname{char} F \nmid k$이면, 예컨대 $F = \mathbb{R}$이면, $H_1(\Xi_k; F)$와 $H_2(\Xi_k; F)$는 영가군이다. 그러나 $H_1(\Xi_k; \mathbb{Z})$는 영가군이 아니다. $\operatorname{char} F \ne 2$인 $F$에서 $P$도 그렇다.
   - (ii) $T$와 $N$은 $\operatorname{char} F = 2$이면 모든 $p$에서 $\dim_F H_p(T; F) = \dim_F H_p(N; F)$이고, $\operatorname{char} F \ne 2$이면 $\dim_F H_2(T; F) \ne \dim_F H_2(N; F)$이다. $H_2(T; \mathbb{Z})$와 $H_2(N; \mathbb{Z})$는 동형이 아니다.
   - (iii) $P$와 $\Xi_3$은 $\operatorname{char} F \notin \{2, 3\}$이면 모든 $p$에서 $\dim_F H_p(P; F) = \dim_F H_p(\Xi_3; F)$이고, $\operatorname{char} F \in \{2, 3\}$이면 $\dim_F H_1(P; F) \ne \dim_F H_1(\Xi_3; F)$이다.
   - (iv) $\Xi_2$와 $\Xi_4$는 모든 체 $F$와 모든 정수 $p$에서 $\dim_F H_p(\Xi_2; F) = \dim_F H_p(\Xi_4; F)$이다. 그러나 $H_1(\Xi_2; \mathbb{Z})$와 $H_1(\Xi_4; \mathbb{Z})$는 동형이 아니다. $H_1(\Xi_2; \mathbb{Z}_4)$는 원소가 $2$개이고 $H_1(\Xi_4; \mathbb{Z}_4)$는 원소가 $4$개이다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Let $F$ be a field, $T$, $P$, $N$ the seven-vertex torus, six-vertex projective plane and Klein bottle complexes, and $\Xi_k$ ($k \ge 2$) the complex with first homology $R/kR$. Write $m$ also for $m \cdot 1$.

1. If $\varphi : F \to H$ is an isomorphism, then $\varphi(1)$ is a basis of $H$ and $\dim_F H = 1$; if $\psi : F \oplus F \to H$ is an isomorphism, then $\psi(1, 0)$, $\psi(0, 1)$ is a basis and $\dim_F H = 2$; the zero module has dimension $0$.
2. For an integer $m$, the element $m$ of $F$ is $0$ or a unit, and it is $0$ exactly when $\operatorname{char} F \mid m$; $2 = 0$ in $F$ exactly when $\operatorname{char} F = 2$. $\operatorname{char} \mathbb{R} = 0$; for a prime $q$, $\mathbb{Z}_q$ is a field of characteristic $q$ and $m = 0$ in $\mathbb{Z}_q$ exactly when $q \mid m$.
3. For $K \in \{T, P, N, \Xi_k\}$, $\dim_F H_0(K; F) = 1$ and $H_p(K; F) = 0$ for $p \notin \{0, 1, 2\}$. The pair $(\dim_F H_1, \dim_F H_2)$ is $(2, 1)$ for $T$; for $P$ it is $(1, 1)$ if $2 = 0$ in $F$ and $(0, 0)$ otherwise; for $N$ it is $(2, 1)$ if $2 = 0$ and $(1, 0)$ otherwise; for $\Xi_k$ it is $(1, 1)$ if $k = 0$ in $F$ and $(0, 0)$ otherwise.
4. (i) If $\operatorname{char} F \nmid k$ (e.g. $F = \mathbb{R}$), then $H_1(\Xi_k; F) = H_2(\Xi_k; F) = 0$, although $H_1(\Xi_k; \mathbb{Z}) \ne 0$; likewise for $P$ when $\operatorname{char} F \ne 2$. (ii) $T$ and $N$ have the same dimensions in every degree if $\operatorname{char} F = 2$, and different $\dim_F H_2$ otherwise; $H_2(T; \mathbb{Z}) \not\cong H_2(N; \mathbb{Z})$. (iii) $P$ and $\Xi_3$ have the same dimensions in every degree if $\operatorname{char} F \notin \{2, 3\}$, and different $\dim_F H_1$ otherwise. (iv) $\Xi_2$ and $\Xi_4$ have the same dimensions in every degree over every field, but $H_1(\Xi_2; \mathbb{Z}) \not\cong H_1(\Xi_4; \mathbb{Z})$; with coefficients in $\mathbb{Z}_4$ their first homology modules have $2$ and $4$ elements.

The proof uses the rules of integer arithmetic.
:::

## 직관

정수 호몰로지의 꼬임은 "어떤 사이클의 $k$배는 경계이지만 그 사이클 자신은 경계가 아니다"는 현상입니다. 체에서 $k$가 가역원이면 $k$배가 경계라는 것에서 $k$의 역원을 곱해 사이클 자신이 경계가 되므로 꼬임은 사라집니다. 거꾸로 체에서 $k = 0$이면 $k$배의 경계는 아무 정보도 주지 않아서, 사이클이 $1$번째 호몰로지에 남고 경계를 주던 $2$-사슬이 오히려 $2$-순환이 됩니다. 그래서 $1$번째 정수 호몰로지의 꼬임 계수 $k$ 하나는 표수가 $k$를 나누는 소수인 체에서만 $1$번째와 $2$번째 호몰로지에 차원 $1$씩을 보탭니다([[homology-with-field-coefficients|체 계수 호몰로지의 차원]]의 (4)가 이것을 일반 복합체에서 셉니다).

체 계수 호몰로지는 차원이라는 수 하나로 정해지므로 계산이 쉽지만, 그 대가로 정보를 잃습니다. 표수 $0$인 체는 꼬임을 전혀 보지 못하고, 표수 $q$인 체는 꼬임이 $q$로 나누어떨어지는지만 봅니다. $\mathbb{Z}/2\mathbb{Z}$와 $\mathbb{Z}/4\mathbb{Z}$의 꼬임은 둘 다 표수 $2$에서만 보이고 같은 차원을 보태므로 어느 체로도 구별되지 않습니다. 이 둘은 체가 아닌 환 $\mathbb{Z}_4$를 계수로 쓰면 갈립니다((4)의 (iv)).

## 증명

:::idea
네 복합체의 호몰로지는 앞 항목들에서 모든 계수환 $R$에 대해 $R$, $R/2R$, $\{a : 2a = 0\}$ 같은 꼴로 구해져 있습니다. 체에서 정수는 $0$이거나 가역원이므로, 그 항목들의 "계수에 따라" 번호가 그대로 동형사상을 주고, 동형사상의 기저의 상으로 차원을 읽습니다.
:::

:::proof
**(1).** [[module-homomorphism|가군 준동형과 동형사상]]의 (6)에 의해 $F$-준동형은 $F$ 위의 선형사상이다. (i) $x \in H$이면 $\varphi$가 전사이므로 $x = \varphi(r)$인 $r \in F$가 있고 $x = \varphi(r \cdot 1) = r\varphi(1)$이다. $x = \alpha\varphi(1)$이면 $\varphi(\alpha) = x = \varphi(r)$이고 $\varphi$가 단사이므로 $\alpha = r$이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 길이 $1$인 열의 일차결합은 $\alpha\varphi(1)$이므로, [[basis-over-a-field|체 위의 기저와 좌표]]의 (1)에 의해 $\varphi(1)$은 $H$의 기저이고, [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $\dim_F H = 1$이다. (ii) [[direct-sum-of-modules|가군의 유한 직합]]의 덧셈과 스칼라배는 성분마다이므로 $(r, s) = r(1, 0) + s(0, 1)$이고 $\psi(r, s) = r\psi(1, 0) + s\psi(0, 1)$이다. $x \in H$이면 $x = \psi(r, s)$인 $(r, s)$가 있다. $x = \alpha\psi(1, 0) + \beta\psi(0, 1)$이면 $\psi(\alpha, \beta) = x = \psi(r, s)$이고 $\psi$가 단사이므로 $(\alpha, \beta) = (r, s)$이다. (i)과 같이 결론이 나온다. (iii) 체 위의 차원의 (6)이다.

**(2).** $F$의 원소 $m$이 $0$이 아니면 [[field|가역원과 체]]의 체의 정의에 의해 가역원이다. 환의 표수의 (1)에 의해 $m = 0$인 것은 정확히 $\operatorname{char} F \mid m$일 때이다. 체는 그 항목의 (3)에 의해 [[integral-domain|정역]]이므로 환의 표수의 (3)에 의해 $\operatorname{char} F$는 $0$이거나 소수이다. $0$은 $2$를 나누지 않고, 소수 가운데 $2$를 나누는 것은 $2$뿐이므로, $\operatorname{char} F \mid 2$인 것은 정확히 $\operatorname{char} F = 2$일 때이다. $\operatorname{char} \mathbb{R} = 0$과 $\operatorname{char} \mathbb{Z}_q = q$는 환의 표수의 (4)이고, $\mathbb{Z}_q$가 체라는 것은 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)이다. 마지막 문장은 첫 문장을 $F = \mathbb{Z}_q$에 쓴 것이다.

**(3).** 네 항목의 호몰로지 번호에서 $H_0(K; F) \cong F$이고 $p \notin \{0, 1, 2\}$이면 $H_p(K; F)$는 영가군이므로, (1)의 (i), (iii)에 의해 첫 문장이 성립한다. 나머지는 행마다 본다. 아래에서 동형사상은 모두 $F$-가군 사이의 것이다.

- $T$: 꼭짓점 일곱인 원환면 모양 복합체의 (3)의 (ii), (iii)이 동형사상 $F \oplus F \to H_1(T; F)$와 $F \to H_2(T; F)$를 주므로 (1)에 의해 $(2, 1)$이다.
- $P$: $F$에서 $2 = 0$이면 꼭짓점 여섯인 사영평면 모양 복합체의 (4)의 (ii)가 동형사상 $F \to H_1(P; F)$와 $F \to H_2(P; F)$를 주므로 $(1, 1)$이다. $2 \ne 0$이면 (2)에 의해 $2$는 가역원이고 그 항목의 (4)의 (iii)에 의해 둘 다 영가군이므로 $(0, 0)$이다.
- $N$: $F$에서 $2 = 0$이면 클라인 병 모양 복합체의 (4)의 (ii)가 동형사상 $F \oplus F \to H_1(N; F)$와 $F \to H_2(N; F)$를 주므로 $(2, 1)$이다. $2 \ne 0$이면 $2$는 가역원이고 그 항목의 (4)의 (iii)이 동형사상 $F \to H_1(N; F)$를 주며 $H_2(N; F)$는 영가군이므로 $(1, 0)$이다.
- $\Xi_k$: $F$에서 $k = 0$이면 1번째 호몰로지가 R/kR인 복합체의 (5)의 (ii)가 동형사상 $F \to H_1(\Xi_k; F)$와 $F \to H_2(\Xi_k; F)$를 주므로 $(1, 1)$이다. $k \ne 0$이면 $k$는 가역원이고 그 항목의 (5)의 (iii)에 의해 $(0, 0)$이다.

**(4).** (i) (2)에 의해 $\operatorname{char} F \nmid k$이면 $F$에서 $k \ne 0$이므로 (3)의 $\Xi_k$의 행에서 두 차원이 $0$이고, 체 위의 차원의 (6)에 의해 두 호몰로지는 영가군이다. $\operatorname{char} \mathbb{R} = 0$은 $k \ne 0$을 나누지 않는다. $H_1(\Xi_k; \mathbb{Z})$가 영가군이 아니라는 것은 1번째 호몰로지가 R/kR인 복합체의 (5)의 (i)이다. $P$는 (2)와 (3)의 $P$의 행, 꼭짓점 여섯인 사영평면 모양 복합체의 (4)의 (i)로 같다.

(ii) $\operatorname{char} F = 2$이면 (2)에 의해 $F$에서 $2 = 0$이고, (3)에서 $T$와 $N$의 행이 둘 다 $(2, 1)$이며 다른 차원은 첫 문장으로 같다. $\operatorname{char} F \ne 2$이면 $2 \ne 0$이므로 $\dim_F H_2(T; F) = 1 \ne 0 = \dim_F H_2(N; F)$이다. 꼭짓점 일곱인 원환면 모양 복합체의 (3)의 (iii)에 의해 $H_2(T; \mathbb{Z})$는 $\mathbb{Z}$와 동형이어서 영원이 아닌 원소를 갖고, 클라인 병 모양 복합체의 (4)의 (i)에 의해 $H_2(N; \mathbb{Z})$는 영가군이다. 동형사상은 전단사이므로 원소가 하나인 집합과 둘 이상인 집합 사이에는 없다.

(iii) (2)에 의해 $F$에서 $2 = 0$인 것은 정확히 $\operatorname{char} F = 2$일 때이고, $3 = 0$인 것은 정확히 $\operatorname{char} F \mid 3$, 곧 ($\operatorname{char} F$가 $0$이거나 소수이므로) $\operatorname{char} F = 3$일 때이다. $\operatorname{char} F \notin \{2, 3\}$이면 (3)에서 $P$와 $\Xi_3$의 행이 둘 다 $(0, 0)$이다. $\operatorname{char} F = 2$이면 $3 = 2 + 1 = 1 \ne 0$이므로 $\dim_F H_1(P; F) = 1$이고 $\dim_F H_1(\Xi_3; F) = 0$이다. $\operatorname{char} F = 3$이면 $2 \ne 0$이므로 $\dim_F H_1(P; F) = 0$이고 $\dim_F H_1(\Xi_3; F) = 1$이다.

(iv) [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $F$에서 $4 = (2 \cdot 1)(2 \cdot 1)$이다. $F$는 정역이므로 이것이 $0$인 것은 정확히 $2 = 0$일 때이다. 그래서 (3)의 $\Xi_2$와 $\Xi_4$의 행은 어느 $F$에서나 같고, 다른 차원도 첫 문장으로 같다.

1번째 호몰로지가 R/kR인 복합체의 (5)의 (i)에 의해 $H_1(\Xi_2; \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$이고 $H_1(\Xi_4; \mathbb{Z}) \cong \mathbb{Z}/4\mathbb{Z}$이다. [[module-homomorphism|가군 준동형과 동형사상]]의 (4)의 (iii)에 의해 $\mathbb{Z}/2\mathbb{Z}$와 $\mathbb{Z}/4\mathbb{Z}$가 동형이 아님을 보이면 된다. $\mathbb{Z}/2\mathbb{Z}$의 모든 원소 $y = r + 2\mathbb{Z}$에서 [[quotient-module|몫가군]]의 연산에 의해 $2y = 2r + 2\mathbb{Z}$는 영원이다. 동형사상 $\theta : \mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z}$가 있다면 $x = 1 + 4\mathbb{Z}$에서 $\theta(2x) = 2\theta(x)$는 영원이고 $\theta$가 단사이므로 $2x = 2 + 4\mathbb{Z}$가 영원, 곧 $2 \in 4\mathbb{Z}$이다. 그러나 $2 = 4m$인 정수 $m$은 없다($m \le 0$이면 $4m \le 0$, $m \ge 1$이면 $4m \ge 4$). 따라서 동형사상이 없다.

$\mathbb{Z}_4$에서 $[4] = [0]$이므로 1번째 호몰로지가 R/kR인 복합체의 (5)의 (ii)에 의해 $H_1(\Xi_4; \mathbb{Z}_4)$는 $\mathbb{Z}_4$와 같은 개수의 원소, 곧 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $4$개의 원소를 갖는다. 같은 항목의 (4)의 (ii)에 의해 $H_1(\Xi_2; \mathbb{Z}_4) \cong \mathbb{Z}_4/2\mathbb{Z}_4$이고, $2 \cdot [r] = [2r]$이므로 $2\mathbb{Z}_4 = \{[0], [2]\}$이다. 이 부분가군을 $W$라 하면 $[0] + W = [2] + W$이고 $[1] + W = [3] + W$이며, $[1] \notin W$이므로 $[0] + W \ne [1] + W$이다. 따라서 $\mathbb{Z}_4/W$는 원소가 $2$개이다.
:::

## 예시와 반례

:::example[$\Xi_6$을 네 체에서 보기]
$\Xi_6$의 $1$번째 정수 호몰로지는 $\mathbb{Z}/6\mathbb{Z}$입니다. (3)의 $\Xi_k$의 행과 (2)로 체마다 $(\dim_F H_1,\ \dim_F H_2)$를 읽으면 다음과 같습니다.

| 체 $F$ | $F$에서 $6$ | 차원의 쌍 |
|---|---|---|
| $\mathbb{R}$ | $6 \ne 0$ | $(0, 0)$ |
| $\mathbb{Z}_2$ | $[6] = [0]$ | $(1, 1)$ |
| $\mathbb{Z}_3$ | $[6] = [0]$ | $(1, 1)$ |
| $\mathbb{Z}_5$ | $[6] = [1]$ | $(0, 0)$ |

표에서 꼬임 $\mathbb{Z}/6\mathbb{Z}$는 $6$을 나누는 소수 $2$와 $3$을 원소의 개수로 갖는 체에서만 보이고, $\mathbb{R}$과 $\mathbb{Z}_5$에서는 보이지 않습니다.
:::

:::counterexample[$\Xi_2$와 $\Xi_4$는 모든 체에서 호몰로지의 차원이 같다]
(4)의 (iv)에 의해 어느 체 $F$에서든 $\Xi_2$와 $\Xi_4$의 차원은 모두 같습니다. 표수 $2$인 체에서는 둘 다 $(1, 1)$이고 그 밖의 체에서는 둘 다 $(0, 0)$입니다. 그런데 $1$번째 정수 호몰로지는 $\mathbb{Z}/2\mathbb{Z}$와 $\mathbb{Z}/4\mathbb{Z}$이고 서로 동형이 아닙니다. 그래서 모든 체 계수 호몰로지의 차원을 알아도 정수 호몰로지가 정해지지는 않습니다. 계수를 체가 아닌 $\mathbb{Z}_4$로 바꾸면 $1$번째 호몰로지의 원소의 개수가 $2$와 $4$로 갈립니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_2$이면 $T$, $P$, $N$, $\Xi_2$ 가운데 $\dim_F H_2(K; F) = 1$인 것은 어느 것입니까?]
넷 모두입니다. $\mathbb{Z}_2$에서 $2 = [2] = [0]$이므로 (3)의 표의 "$0$이면" 열을 읽으면 $H_2$의 차원은 모두 $1$입니다. $F = \mathbb{R}$이면 $T$만 $1$이고 나머지는 $0$입니다.
:::

:::check[$F$에서 $k \ne 0$이면 $\Xi_k$의 사이클 $u_k$는 $F$ 계수의 $1$-경계입니까?]
그렇습니다. (2)에 의해 $k$는 $F$의 가역원이고, 1번째 호몰로지가 R/kR인 복합체의 (2)의 $\partial_2(w_k) = k u_k$에 $k$의 역원 $h$를 곱하면 $\partial_2(h w_k) = (hk) u_k = u_k$입니다. 정수 계수에서는 $u_k$가 경계가 아니고 그 $k$배만 경계입니다.
:::
