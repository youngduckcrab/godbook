---
title: 고리 퀴버의 직기약 표현
title_en: Indecomposable Representations of the Loop Quiver
aliases: [다항식환 위의 직기약가군, 조르당 퀴버의 표현, 조르당 블록의 직기약성, indecomposable modules over a polynomial ring, representations of the Jordan quiver, Jordan blocks are indecomposable]
kind: theorem
field: ring-theory
msc: ["16G20", "15A21"]
level: undergrad
summary: 고리 하나인 퀴버의 유한차원 직기약 표현은 모닉 기약 다항식 p 와 자연수 m 의 쌍마다 하나씩 있고, p 의 m 제곱으로 나눈 다항식환의 몫가군이 주는 것이다. 그 자기준동형환은 같은 몫환이고 국소환이다. 조르당 블록은 어떤 체에서도 직기약 표현을 주므로 직기약 표현이 크기마다 있다. 멱영인 것은 대각성분이 0 인 조르당 블록뿐이다.
requires: [function, field, algebraically-closed-field, ring, integral-domain, ideal, quotient-ring, polynomial-ring, degree-of-a-polynomial, finite-products-in-a-commutative-ring, divisibility-in-integral-domains, principal-ideal-domain, irreducible-polynomial, irreducible-polynomial-and-maximal-ideal, euclidean-domain, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, jordan-block-over-a-ring, basis-of-quotient-of-polynomial-ring, module-of-a-linear-map, elementary-divisors-of-modules, similarity-and-isomorphism-of-modules, rational-and-jordan-normal-forms, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, quiver, representation-of-a-quiver, representations-as-modules-over-the-path-algebra, path-algebra-examples, indecomposable-module, fitting-lemma-for-modules, local-endomorphism-ring, krull-schmidt-theorem]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Example 2.2.3, p.6; Proposition 5.3.2 의 증명, p.19; 9.2 Jordan quiver representations 와 Theorem 9.2.1, p.29, Lemma 9.2.2, Lemma 9.2.3 (1), p.30"
    checked: original
    note: "9.2 는 바탕 체가 대수적으로 닫혀 있다고 놓고, 고리 퀴버의 유한차원 직기약 표현이 크기 p ≥ 1 과 고윳값 λ 로 정해지는 조르당 블록임을 조르당 표준형으로 적는다. 그 정리의 증명은 적지 않는다. 이 항목은 체에 가정을 두지 않고 기본 인자로 (1)을 증명한 뒤, 대수적으로 닫힌 체의 경우를 (4)의 (iii)으로 얻는다. Lemma 9.2.2 는 조르당 블록 하나가 주는 표현의 부분표현이 포함 관계로 한 줄을 이룬다는 것이고, 반례 '단순하지 않은 직기약 표현'의 부분가군이 그 하나이다. Lemma 9.2.3 (1)은 고윳값이 같은 두 블록 사이의 사상의 공간의 기저를 적고, (4)의 (ii)는 두 블록이 같은 경우를 행렬의 다항식으로 적은 것이다. Proposition 5.3.2 의 증명에는 고윳값이 0 인 블록이 주는 표현의 자기준동형환이 k[t]/(t^p) 라는 것이 있고, (2)는 이것을 아무 다항식의 몫에 대해 적는다. Example 2.2.3 은 크로네커 퀴버의 무한차원 표현으로서 자기준동형환이 k[t] 인 것을 들어, 직기약이지만 자기준동형환이 국소환이 아니라고 한다. (7)은 가군 F[X] 에서 같은 자기준동형환을 얻는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Example 1.19 의 2, p.9"
    checked: original
    note: "대수적으로 닫힌 체 위에서 다항식환의 직기약 표현이 조르당 블록이 주는 것임을 조르당 표준형에서 이끌어 낸다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 작은 행렬의 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 화살표가 $a$인 고리 [[quiver|퀴버]]이다. 유한차원 벡터공간 $V$와 $T \in L(V, V)$에 대하여 $V_1 = V$, $V_a = T$인 $Q$의 [[representation-of-a-quiver|표현]]을 $(V, T)$로 쓴다. $F[X]$-가군 $V_T$는 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 것이고, 몫가군 $F[X]/fF[X]$와 $X$를 곱하는 사상 $\mu_X$는 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 것이다. 모닉과 기약은 [[degree-of-a-polynomial|다항식의 차수]]와 [[irreducible-polynomial|기약 다항식]]의 것, 조르당 블록 $J_m(\lambda)$는 [[jordan-block-over-a-ring|환 위의 조르당 블록]]의 것이며, $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. $F[X]$는 가환환이므로 $F[X]$-가군은 [[left-module|왼쪽 가군]]이다. 직기약가군과 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것, 국소환은 [[local-endomorphism-ring|국소환과 직기약가군의 자기준동형환]]의 것, 멱영은 [[fitting-lemma-for-modules|가군의 피팅 보조정리]]의 것이다.

다음이 성립한다. $m$, $m'$은 자연수이다.

1. (직기약 표현의 목록) $V$가 유한차원 벡터공간이고 $T \in L(V, V)$라 하자.
   - (i) $(V, T)$가 직기약 표현인 것, $V_T$가 직기약가군인 것, $V_T \cong F[X]/p^mF[X]$인 모닉 기약 다항식 $p \in F[X]$와 $m$이 있는 것은 서로 같다. 이때 $\dim_F V = m \deg p$이다.
   - (ii) $p$, $p'$이 모닉 기약 다항식이고 $F[X]/p^mF[X] \cong F[X]/p'^{m'}F[X]$이면 $p = p'$이고 $m = m'$이다.
2. (자기준동형환) $f \in F[X]$가 $\deg f \ge 1$이고 $I = fF[X]$라 하자. $h + I$를 $h$를 곱하는 사상 $\mu_h$로 보내는 함수는 몫환 $F[X]/I$에서 $\operatorname{End}_{F[X]}(F[X]/I)$로의 $F$-대수의 동형사상이다. $p$가 모닉 기약 다항식이고 $f = p^m$이면 이 환은 국소환이고, $\mu_h$가 동형사상인 것은 정확히 $p \nmid h$일 때, 멱영인 것은 정확히 $p \mid h$일 때이다.
3. (분해) 유한차원 벡터공간 $V$와 $T \in L(V, V)$마다, $t \ge 0$과 모닉 기약 다항식 $p_1, \dots, p_t$, 자연수 $m_1, \dots, m_t$가 있어 $V_T \cong \bigoplus_{k=1}^{t} F[X]/p_k^{m_k}F[X]$이다. 쌍 $(p, m)$마다 $(p_k, m_k) = (p, m)$인 $k$의 개수는 $V_T$로 정해진다.
4. (조르당 블록) $\lambda, \lambda' \in F$라 하자.
   - (i) $(F^m, T_{J_m(\lambda)})$는 직기약 표현이고, 이것이 정하는 가군은 $F[X]/(X - \lambda)^mF[X]$와 동형이다. $(F^m, T_{J_m(\lambda)}) \cong (F^{m'}, T_{J_{m'}(\lambda')})$인 것은 정확히 $m = m'$이고 $\lambda = \lambda'$일 때이다.
   - (ii) $B \in M_{m \times m}(F)$가 $BJ_m(\lambda) = J_m(\lambda)B$를 만족하는 것은 정확히 $B = c_0I_m + c_1J_m(0) + \cdots + c_{m-1}J_m(0)^{m-1}$인 $c_0, \dots, c_{m-1} \in F$가 있을 때이다.
   - (iii) $F$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면, $Q$의 모든 유한차원 직기약 표현은 정확히 하나의 쌍 $(m, \lambda)$에 대한 $(F^m, T_{J_m(\lambda)})$와 동형이다.
5. (끝없이 많다) $F$가 어떤 체이든 $(F^1, T_{J_1(0)})$, $(F^2, T_{J_2(0)})$, $(F^3, T_{J_3(0)})$, $\dots$는 어느 둘도 동형이 아닌 직기약 표현이다.
6. (멱영일 때) $V$가 유한차원이고 $T$가 멱영이라 하자. $(V, T)$가 직기약 표현인 것은 정확히 $V \ne \{0\}$이고 $m = \dim_F V$에 대하여 $(V, T) \cong (F^m, T_{J_m(0)})$일 때이다.
7. (유한차원이 아닌 것) $F[X]$-가군 $F[X]$는 직기약가군이고 $F$ 위에서 유한차원이 아니며, 어떤 모닉 기약 다항식 $p$와 $m$에 대한 $F[X]/p^mF[X]$와도 동형이 아니다. $\operatorname{End}_{F[X]}(F[X])$는 국소환이 아니다.
:::

:::english
$F$ is a field and $Q$ is the loop quiver with arrow $a$. For a finite-dimensional vector space $V$ and $T \in L(V, V)$, the representation of $Q$ with $V_1 = V$, $V_a = T$ is written $(V, T)$. The $F[X]$-module $V_T$ is that of the item on the module of a linear map, and the quotient module $F[X]/fF[X]$ and the map $\mu_X$ of multiplication by $X$ are those of the item on bases of quotients of a polynomial ring. Monic and irreducible are those of the items on the degree of a polynomial and on irreducible polynomials, Jordan blocks $J_m(\lambda)$ those of the item on Jordan blocks over a ring, and $T_A$ that of the item on matrices and linear maps over a field. Since $F[X]$ is commutative, $F[X]$-modules are left modules. Indecomposable modules and indecomposable representations are those of the item on indecomposable modules and representations, local rings those of the item on local rings and endomorphism rings of indecomposable modules, and nilpotent is that of the item on Fitting's lemma for modules.

The following hold. $m$, $m'$ are natural numbers.

1. (List of indecomposable representations) Let $V$ be a finite-dimensional vector space and $T \in L(V, V)$.
   - (i) The following are equivalent: $(V, T)$ is an indecomposable representation; $V_T$ is an indecomposable module; there are a monic irreducible polynomial $p \in F[X]$ and $m$ with $V_T \cong F[X]/p^mF[X]$. In that case $\dim_F V = m \deg p$.
   - (ii) If $p$, $p'$ are monic irreducible polynomials and $F[X]/p^mF[X] \cong F[X]/p'^{m'}F[X]$, then $p = p'$ and $m = m'$.
2. (Endomorphism rings) Let $f \in F[X]$ with $\deg f \ge 1$ and $I = fF[X]$. The function sending $h + I$ to the map $\mu_h$ of multiplication by $h$ is an isomorphism of $F$-algebras from the quotient ring $F[X]/I$ to $\operatorname{End}_{F[X]}(F[X]/I)$. If $p$ is a monic irreducible polynomial and $f = p^m$, this ring is a local ring, $\mu_h$ is an isomorphism exactly when $p \nmid h$, and it is nilpotent exactly when $p \mid h$.
3. (Decomposition) For every finite-dimensional vector space $V$ and $T \in L(V, V)$ there are $t \ge 0$, monic irreducible polynomials $p_1, \dots, p_t$ and natural numbers $m_1, \dots, m_t$ with $V_T \cong \bigoplus_{k=1}^{t} F[X]/p_k^{m_k}F[X]$. For each pair $(p, m)$, the number of $k$ with $(p_k, m_k) = (p, m)$ is determined by $V_T$.
4. (Jordan blocks) Let $\lambda, \lambda' \in F$.
   - (i) $(F^m, T_{J_m(\lambda)})$ is an indecomposable representation, and the module it determines is isomorphic to $F[X]/(X - \lambda)^mF[X]$. $(F^m, T_{J_m(\lambda)}) \cong (F^{m'}, T_{J_{m'}(\lambda')})$ exactly when $m = m'$ and $\lambda = \lambda'$.
   - (ii) $B \in M_{m \times m}(F)$ satisfies $BJ_m(\lambda) = J_m(\lambda)B$ exactly when there are $c_0, \dots, c_{m-1} \in F$ with $B = c_0I_m + c_1J_m(0) + \cdots + c_{m-1}J_m(0)^{m-1}$.
   - (iii) If $F$ is an algebraically closed field, every finite-dimensional indecomposable representation of $Q$ is isomorphic to $(F^m, T_{J_m(\lambda)})$ for exactly one pair $(m, \lambda)$.
5. (There is no end) For any field $F$, $(F^1, T_{J_1(0)})$, $(F^2, T_{J_2(0)})$, $(F^3, T_{J_3(0)})$, $\dots$ are indecomposable representations no two of which are isomorphic.
6. (The nilpotent case) Let $V$ be finite-dimensional and $T$ nilpotent. $(V, T)$ is an indecomposable representation exactly when $V \ne \{0\}$ and $(V, T) \cong (F^m, T_{J_m(0)})$ for $m = \dim_F V$.
7. (One that is not finite-dimensional) The $F[X]$-module $F[X]$ is an indecomposable module, is not finite-dimensional over $F$, and is not isomorphic to $F[X]/p^mF[X]$ for any monic irreducible polynomial $p$ and $m$. $\operatorname{End}_{F[X]}(F[X])$ is not a local ring.
:::

## 직관

고리 퀴버의 표현은 선형사상 $T : V \to V$ 하나입니다. 표현을 직합으로 나누는 것은 $T$의 행렬을 블록 대각 꼴로 만드는 일이고, 직기약 표현은 더 잘게 나눌 수 없는 블록입니다. 대수적으로 닫힌 체 위에서는 그 블록이 조르당 블록이라는 것을 조르당 표준형에서 이미 보았습니다. 이 항목은 조르당 표준형을 직기약 표현의 목록으로 다시 읽고, 고윳값이 체 안에 없을 때까지 넓힙니다.

조르당 블록 $J_m(\lambda)$가 나뉘지 않는 까닭은 불변 부분공간이 한 줄로 서 있기 때문입니다. $J_m(0)$은 $e_m$을 $e_{m-1}$로, 다시 $e_{m-2}$로 차례로 밀어 내려 $e_1$을 지나 $0$에 이릅니다. $\{0\}$이 아닌 불변 부분공간은 모두 $e_1$을 포함하므로 두 개가 서로 떨어져 있을 수 없습니다.

고윳값이 체 안에 없으면 $X - \lambda$의 자리에 기약 다항식 $p$가 들어갑니다. $\mathbb{R}$ 위에서 평면을 직각만큼 돌리는 사상은 $p = X^2 + 1$, $m = 1$에 해당하고 $2$차원인 단순표현입니다.

(5)가 이 강의에서 갖는 뜻이 있습니다. 화살표 하나와 꼭짓점 하나만으로도 직기약 표현이 끝없이 많습니다. $1 \to 2$의 유한차원 직기약 표현이 동형을 빼면 셋뿐인 것과 견주어 보면, 직기약 표현의 개수는 그림의 크기가 아니라 모양에 달려 있습니다.

## 증명

:::idea
$F[X]/p^mF[X]$의 자기준동형은 $1 + I$가 가는 곳으로 정해지므로 모두 곱하기 사상이다. $p$가 $h$를 나누지 않으면 $p^m$과 $h$로 $1$을 만들 수 있어 $\mu_h$가 가역이고, 나누면 $\mu_h$가 멱영이다. 거꾸로 직기약이면 기본 인자 꼴의 조각이 하나뿐이다.
:::

:::hint
$\varphi$가 $F[X]/I$의 자기준동형이고 $\varphi(1 + I) = h + I$이면 $\varphi(g + I) = g\,\varphi(1 + I)$이다.
:::

:::hint
$T$가 멱영이고 $V_T \cong F[X]/p^mF[X]$이면 어떤 $k$에서 $p^m \mid X^k$이다.
:::

:::proof
$F[X]$는 [[principal-ideal-domain|주 아이디얼 정역]]이고 [[euclidean-domain|유클리드 정역]]이다. 가환환 $F[X]$ 위의 가군에서 왼쪽 가군의 [[homomorphism-of-left-modules|준동형]]과 [[direct-sum-of-left-modules|직합]]은 가환환 위의 가군의 것과 같다.

**(2).** $\deg f \ge 1$이므로 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)에 의해 $\dim_F F[X]/I = \deg f \ge 1$이고 $F[X]/I$는 영가군이 아니다. $\mu_h$는 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (3)의 (ii)에 의해 $F[X]$-가군 $F[X]/I$에서 $h$를 곱하는 사상이고, $F[X]$가 가환환이므로 $F[X]$-준동형이다. 몫환의 기저 항목의 (4)의 (i)과 (iii)에 의해 $h$를 $\mu_h$로 보내는 함수는 합과 곱과 상수배를 보존하고 $1$을 항등함수로 보내며, $\mu_h$가 영사상인 것은 정확히 $h \in I$일 때이다. 따라서 $h + I$를 $\mu_h$로 보내는 함수가 정해지고, 단사인 $F$-대수의 준동형이다. $\varphi \in \operatorname{End}_{F[X]}(F[X]/I)$이고 $\varphi(1 + I) = h + I$이면 모든 $g$에서 $\varphi(g + I) = g\,\varphi(1 + I) = gh + I = \mu_h(g + I)$이므로 $\varphi = \mu_h$이고, 이 함수는 전사이다.

$f = p^m$이라 하자. $p \mid h$이면 $p^m \mid h^m$이므로 $\mu_h$를 $m$번 합성한 $\mu_{h^m}$은 영사상이고 $\mu_h$는 멱영이다. $p \nmid h$라 하자. [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (6)에 의해 $1 = up + vh$인 $u, v \in F[X]$가 있다. $\mu_{up}$는 멱영이고 $\mu_v \circ \mu_h = \mu_{vh} = \mu_1 - \mu_{up}$이다. $w = up$, $z = 1 + w + \cdots + w^{m-1}$이라 하면 $z(1 - w) = 1 - w^m$이고 $w^m \in I$이므로 $\mu_z \circ \mu_v \circ \mu_h = \mu_1$이다. 이 환은 가환환이므로 $\mu_h$는 가역원, 곧 동형사상이다([[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (1)의 (i)). $F[X]/I$는 영가군이 아니므로 동형사상은 멱영이 아니다. 따라서 $\mu_h$가 동형사상인 것은 정확히 $p \nmid h$일 때이고 멱영인 것은 정확히 $p \mid h$일 때이다. 모든 원소가 가역원이거나 멱영이므로 [[local-endomorphism-ring|국소환과 직기약가군의 자기준동형환]]의 (1)의 (v)에 의해 이 환은 국소환이다.

**(1)의 (i).** [[path-algebra-examples|경로 대수의 예]]의 (2)의 (i)과 (ii)에 의해 [[representations-as-modules-over-the-path-algebra|표현이 주는 가군]] $\mathsf{M}(V, T)$는 환 동형사상 $\Theta : FQ \to F[X]$로 스칼라를 제한한 $V_T$이다. $\Theta$가 전사이므로 두 환 위에서 부분가군이 같고, 따라서 두 부분가군의 내부 직합이라는 말도 같다. 그러므로 $\mathsf{M}(V, T)$가 직기약가군인 것은 $V_T$가 직기약가군인 것과 같고, 직기약가군과 직기약 표현의 (2)의 (i)에 의해 $(V, T)$가 직기약 표현인 것과 같다.

$V_T \cong F[X]/p^mF[X]$이면 (2)와 국소환과 직기약가군의 자기준동형환의 (2)의 (i)에 의해 $F[X]/p^mF[X]$는 직기약가군이고, 직기약가군과 직기약 표현의 (5)의 (i)에 의해 $V_T$도 그렇다. [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (4)의 (i)과 선형사상이 정하는 가군의 (3)의 (ii)에 의해 $\dim_F V = \deg p^m = m \deg p$이다.

거꾸로 $V_T$가 직기약가군이라 하자. $V_T$는 선형사상이 정하는 가군의 (6)의 (ii)에 의해 유한생성이므로, [[elementary-divisors-of-modules|기본 인자 꼴]]의 (3)과 (6)에 의해 $V_T$는 모닉 기약 다항식 $q_i$로 적은 $F[X]/q_i^{e_i}F[X]$ $t$개와 $F[X]$ $r$개의 직합과 동형이다. 이 $t + r$개의 가군은 모두 영가군이 아니다. $V \ne \{0\}$이므로 $t + r \ge 1$이다. $t + r \ge 2$이면 $V_T$는 첫째 가군과 나머지의 직합의 직합과 동형이어서 직기약가군과 직기약 표현의 (1)의 (나)에 어긋난다. 따라서 $t + r = 1$이다. $r = 1$이면 $V_T \cong F[X]$이다. 이 동형사상은 $F$ 위의 벡터공간의 동형사상이므로 $F[X]$가 유한차원이 된다. 그러나 모든 $k \ge 1$에서 $1, X, \dots, X^{k-1}$은 일차독립이므로 $F[X]$는 [[dimension-over-a-field|유한차원]]이 아니다. 따라서 $r = 0$, $t = 1$이고 $V_T \cong F[X]/q_1^{e_1}F[X]$이다.

**(1)의 (ii).** $F[X]/p^mF[X]$와 $F[X]/p'^{m'}F[X]$는 각각 $p^m$과 $p'^{m'}$ 하나로 된 기본 인자의 열을 갖는다. 둘이 동형이면 기본 인자 꼴의 (4)에 의해 모든 기약원 $q$와 자연수 $k$에서 "$p$와 $q$가 [[divisibility-in-integral-domains|연관원]]이고 $m \ge k$"인 것과 "$p'$과 $q$가 연관원이고 $m' \ge k$"인 것이 같다. $q = p$, $k = m$을 넣으면 $p'$과 $p$는 연관원이고 $m' \ge m$이며, $q = p'$, $k = m'$을 넣으면 $m \ge m'$이다. 연관원인 두 모닉 다항식은 같다([[principal-ideal-domain|주 아이디얼 정역]]의 (3)).

**(3).** $V_T$에 기본 인자 꼴의 (3)과 (6)을 쓴다. 자유 계수가 $1$ 이상이면 $V_T$가 $F[X]$와 동형인 부분가군을 가져 $V$가 유한차원이라는 것에 어긋나므로, $V_T$는 $F[X]/p_k^{m_k}F[X]$들의 직합과 동형이다. $V_T$는 유한차원이므로 [[composition-series-of-a-left-module|유한 길이]]이다. (1)에 의해 각 조각은 직기약가군이고, $F[X]/p_k^{m_k}F[X] \cong F[X]/p^mF[X]$인 것은 정확히 $(p_k, m_k) = (p, m)$일 때이다. 따라서 $(p_k, m_k) = (p, m)$인 $k$의 개수는 [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (3)의 직합 중복도이고 $V_T$로 정해진다.

**(4)의 (i).** $X - \lambda$는 차수가 $1$이므로 기약이다. [[rational-and-jordan-normal-forms|유리 표준형과 조르당 표준형]]의 (1)에 의해 $T_{J_m(\lambda)}$가 정하는 가군은 $F[X]/(X - \lambda)^mF[X]$와 동형이고, (1)의 (i)에 의해 $(F^m, T_{J_m(\lambda)})$는 직기약 표현이다. 경로 대수의 예의 (2)의 (iii)과 선형사상이 정하는 가군의 (5)에 의해 두 표현 $(V, T)$, $(W, S)$가 동형인 것은 $V_T \cong W_S$인 것과 같다. 따라서 (1)의 (ii)에 의해 둘째 진술이 성립한다.

**(4)의 (ii).** $N = J_m(0)$이라 하면 $J_m(\lambda) = \lambda I_m + N$([[jordan-block-over-a-ring|환 위의 조르당 블록]]의 (2)의 (ii))이므로 $BJ_m(\lambda) = J_m(\lambda)B$인 것은 $BN = NB$인 것과 같다. $B$가 오른쪽의 꼴이면 $N$의 거듭제곱끼리 교환하므로 $BN = NB$이다. 거꾸로 $BN = NB$라 하자. $k \ge 2$에서 $Ne_k = e_{k-1}$이므로 $1 \le k \le m$에서 $e_k = N^{m-k}e_m$이다. $Be_m$의 $k$번째 값을 $b_k$라 하고 $C = \sum_{k=1}^{m} b_k N^{m-k}$이라 하면 $Ce_m = \sum_{k=1}^{m} b_k e_k = Be_m$이다. $B$와 $C$는 모두 $N$과 교환하므로 $Be_k = N^{m-k}Be_m = N^{m-k}Ce_m = Ce_k$이고, 모든 열이 같으므로 $B = C$이다.

**(4)의 (iii).** $(V, T)$가 유한차원 직기약 표현이면 (1)의 (i)에 의해 $V_T \cong F[X]/p^mF[X]$이다. [[algebraically-closed-field|대수적으로 닫힌 체]]의 (1)에 의해 $p$의 차수는 $1$이고, $p$는 모닉이므로 $p = X - \lambda$이다. (i)에 의해 $V_T$는 $T_{J_m(\lambda)}$가 정하는 가군과 동형이고 $(V, T) \cong (F^m, T_{J_m(\lambda)})$이다. 쌍이 하나뿐인 것은 (i)이다.

**(5).** (4)의 (i)에 $\lambda = 0$을 넣는다.

**(6).** $V \ne \{0\}$이고 $(V, T) \cong (F^m, T_{J_m(0)})$이면 (4)의 (i)과 직기약가군과 직기약 표현의 (5)의 (i)에 의해 $(V, T)$는 직기약 표현이다. 거꾸로 $(V, T)$가 직기약 표현이고 $T^k$가 영사상인 $k \ge 1$이 있다고 하자. $V \ne \{0\}$이고, (1)의 (i)에 의해 $V_T \cong F[X]/p^{m}F[X]$이다. $X^k$는 $V_T$의 모든 원소를 $0$으로 보내므로 $F[X]/p^mF[X]$의 $1 + p^mF[X]$도 $0$으로 보내고, $p^m \mid X^k$이다. 특히 $p \mid X^k$이므로 기약 다항식과 극대 아이디얼의 (5)에 의해 $p \mid X$이다. $p$와 $X$는 모닉 기약 다항식이므로 $p = X$이다([[irreducible-polynomial|기약 다항식]]의 (3)의 (iv)). $\dim_F V = m$이고, (4)의 (i)에 의해 $V_T$는 $T_{J_m(0)}$이 정하는 가군과 동형이므로 $(V, T) \cong (F^m, T_{J_m(0)})$이다.

**(7).** $F[X]$의 $\{0\}$이 아닌 두 부분가군이 $g \ne 0$, $h \ne 0$을 하나씩 가지면, $F[X]$가 [[integral-domain|정역]]이므로 $0$이 아닌 $gh$가 둘 모두에 속한다. 따라서 $F[X]$는 $\{0\}$이 아닌 두 부분가군의 내부 직합이 아니고, 직기약가군이다. (1)의 (i)의 증명에서 본 대로 $F[X]$는 유한차원이 아니므로 유한차원인 $F[X]/p^mF[X]$와 동형이 아니다. 왼쪽 가군의 자기준동형환의 (2)에 의해 $\operatorname{End}_{F[X]}(F[X])$는 환 $F[X]$와 동형이다. $X$와 $1 - X$는 차수가 $1$이어서 가역원이 아니고 합이 $1$이므로 이 환은 국소환이 아니다.
:::

## 예시와 반례

:::example[실수 위의 직기약인 블록]
$F = \mathbb{R}$이면 모닉 기약 다항식은 $X - \lambda$와, 실근이 없는 $X^2 + bX + c$입니다. 뒤의 것에 대한 직기약 표현은 차원이 $2, 4, 6, \dots$입니다. $p = X^2 + 1$, $m = 2$이면 $4$차원이고
$$
\begin{pmatrix}
0 & -1 & 1 & 0 \\
1 & 0 & 0 & 1 \\
0 & 0 & 0 & -1 \\
0 & 0 & 1 & 0
\end{pmatrix}
$$
이 정하는 표현과 동형입니다. 같은 행렬을 $\mathbb{C}$ 위에서 보면 $J_2(i)$와 $J_2(-i)$가 주는 두 표현의 직합과 동형이므로, 체를 넓히면 직기약이 아니게 될 수 있습니다.
:::

:::example[원소가 둘인 체에서 세기]
$F$의 원소가 둘이면 차원이 $2$인 직기약 표현은 동형을 빼면 셋입니다. 차수가 $1$인 $X$, $X + 1$에 $m = 2$를 붙인 것과, 차수가 $2$인 기약 다항식 $X^2 + X + 1$에 $m = 1$을 붙인 것입니다. 유한체에서는 차원마다 직기약 표현이 유한 가지이지만, 모든 차원을 모으면 (5)에 의해 끝이 없습니다.
:::

:::counterexample[대각화되는 사상은 거의 직기약이 아니다]
$\dim_F V \ge 2$이고 $T$에 고유벡터로 된 기저가 있으면 $(V, T)$는 직선들의 내부 직합이므로 직기약이 아닙니다. 고윳값이 $\lambda$ 하나뿐인 것만으로는 직기약이 되지 않습니다. $T = \lambda i_V$이면 모든 부분공간이 불변이어서 잘게 나뉩니다.
:::

:::counterexample[단순하지 않은 직기약 표현]
$m \ge 2$이면 $p^{m-1}F[X]/p^mF[X]$가 $\{0\}$도 전체도 아닌 부분가군이므로 $F[X]/p^mF[X]$는 단순가군이 아닙니다. 고리 퀴버의 유한차원 직기약 표현 가운데 단순표현인 것은 정확히 $m = 1$인 것입니다.
:::

## 확인 질문

:::check[Jₘ(λ) 와 교환하는 멱등행렬은 무엇일까요?]
$O$와 $I_m$뿐입니다. $(F^m, T_{J_m(\lambda)})$가 직기약 표현이기 때문입니다. (4)의 (ii)로 직접 볼 수도 있습니다. $B = c_0I_m + c_1J_m(0) + \cdots$에서 $BB = B$이면 $c_0^2 = c_0$이고, $c_0 = 0$이면 $B$는 거듭제곱이 $O$가 되는 행렬이라 $B = B^m = O$입니다. $c_0 = 1$이면 $I_m - B$에 같은 말을 씁니다.
:::

:::check[블록이 둘인 조르당 행렬은 대각성분이 다르면 직기약 표현을 줄까요?]
아닙니다. 블록이 둘 이상이면 대각성분이 같든 다르든 블록마다의 좌표 부분공간이 불변이고 $F^n$은 그 내부 직합이므로 직기약이 아닙니다. 한편 $F[X]/(X - \lambda)(X - \lambda')F[X]$는 $\lambda \ne \lambda'$이면 직기약이 아니고 $\lambda = \lambda'$이면 직기약입니다.
:::
