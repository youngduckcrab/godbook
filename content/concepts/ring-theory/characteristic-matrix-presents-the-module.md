---
title: XIₙ − A 의 여핵
title_en: The Cokernel of XIₙ − A
aliases: [XIₙ − A 가 Fⁿ_A 를 제시한다, 특성행렬의 여핵, 닮음과 XIₙ − A 의 스미스 표준형, xI - A presents F^n_A, cokernel of the characteristic matrix]
kind: theorem
field: ring-theory
msc: ["13C05", "15A21"]
level: undergrad
summary: 체 F 위의 n × n 행렬 A 에 대하여, 다항식 성분의 행렬 XIₙ − A 의 여핵은 F[X]-가군 Fⁿ_A 와 동형이다. 곧 XIₙ − A 는 Fⁿ_A 를 제시한다. 동형사상은 g 의 잉여류를 g₁(A)e₁ + ⋯ + gₙ(A)eₙ 으로 보내고, 잉여류마다 상수 벡터가 정확히 하나 들어 있다. 대각성분이 모닉인 XIₙ − A 의 스미스 표준형의 대각성분 d₁, …, dₙ 은 곱이 det(XIₙ − A) 이고 차수의 합이 n 이며, Fⁿ_A 는 1 이 아닌 dᵢ 에 대한 F[X]/dᵢF[X] 들의 직합과 동형이다. A 와 B 가 닮은 것은 정확히 XIₙ − A 와 XIₙ − B 가 동치일 때, 곧 두 스미스 표준형이 같을 때이다.
requires: [function, mathematical-induction, field, ideal, integral-domain, polynomial-ring, degree-of-a-polynomial, finite-products-in-a-commutative-ring, divisibility-in-integral-domains, principal-ideal-domain, euclidean-domain, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, matrix-with-linear-polynomial-entries, invertible-matrix-over-a-domain, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, characteristic-polynomial-over-a-field, polynomial-of-linear-map-over-a-field, equivalent-matrices, smith-normal-form, uniqueness-of-smith-normal-form, module, submodule, generated-submodule, module-homomorphism, module-homomorphism-examples, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, matrix-of-homomorphism-of-free-modules, cokernel-of-a-matrix, cokernel-of-a-diagonal-matrix, module-of-a-linear-map, similarity-and-isomorphism-of-modules, cyclic-module-and-annihilator]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Canonical Forms 장, Rational Canonical Form 절의 Rational Heads Prevail 소절: 머리말 없는 remark, source/main.ptx:17991–17996; Theorem 'RCF and Cokernels'(thm-rcf-and-cokernels)의 진술과 증명, 18003–18029; Corollary 'Invariant Factors are Diagonal SNF Entries'(cor-invariant-factors-are-diagonal-snf-entries)의 진술과 증명, 18031–18045; Example 'Once More to Back to $\\Mat_{2\\times 2}(\\Q)$'(ex-once-more-to-back-to-mat_2times-2q), 18047–18093; Theorem 'Rational Canonical Form' 뒤의 remark, 17896–17903; Example 'Finding IFs and RCF'(exe-finding-ifs-and-rcf), 18095–18124"
    checked: original
    note: "출처 'RCF and Cokernels' 는 xI_n − A ∈ Mat_{n×n}(F[x]) 가 F[x]-가군 F^n_A 를 제시한다, 곧 F^n_A ≅ coker(xI_n − A) 라고 진술한다(18006–18010). 이 항목의 (1)이다. 출처의 증명은 F[x]^n 을 계수가 F^n 의 원소인 다항식 Σ v_i x^i 의 모임 F^n[x] 와 동일시하고 φ(Σ v_i x^i) = Σ A^i v_i 로 정한 뒤 'Then φ is a F[x]-module homomorphism — I leave it to you to verify this' 라 하며(18017–18018), φ((xI_n − A)·Σ v_i x^i) = 0 으로 im(xI_n − A) ⊆ ker(φ) 를 보이고(18022), 유도된 사상이 전사임을 쓴 뒤 단사는 몫 F^n[x]/im(xI_n − A) 의 차원이 n 이하라는 것과 rank-nullity 로 보인다(18026). 이 항목은 F[X]^n 을 동일시하지 않고, (2)의 fκ(x) − κ(f(A)x) ∈ K 로 모든 잉여류에 상수 벡터 κ(x) 가 들어 있음을 보여 핵이 K 와 같다는 것을 직접 얻는다. 출처의 차원 논법의 핵심인 '표준기저 e_1, …, e_n 의 상이 몫을 생성한다'(18026)와 같은 사실이다. 출처 'Invariant Factors are Diagonal SNF Entries' 의 증명은 xI_n − A 의 스미스 표준형의 대각성분 d_1, …, d_n 에 대하여 F^n_A ≅ F[x]/(d_1) ⊕ ⋯ ⊕ F[x]/(d_n) 을 쓰고, dim_F F^n_A < ∞ 이므로 d_i 가 0 이 아니라 한 뒤 영이 아닌 상수인 d_i 를 지운다(18040–18042). 이 항목의 (4)는 d_i ≠ 0 을 det(XI_n − A) 가 차수 n 인 모닉이라는 것과 uniqueness-of-smith-normal-form (5)로 얻고, d_1 ⋯ d_n = det(XI_n − A) 와 차수의 합 n 을 함께 진술한다. 출처의 remark(17993–17995)는 연산자 g 의 불변 인자가 F[x]-가군 V_g 의 불변 인자와 같다고 적는다. 출처 예 'Once More to Back to Mat_{2×2}(Q)' 는 xI_2 − A 의 스미스 표준형을 행·열 연산으로 구하는 Method I(18063–18068)과, d_1 이 성분들의 최대공약원이고 d_1d_2 = det(xI_2 − A) 라는 것으로 구하는 Method II(18088–18090)를 보이는데, Method II 머리 아래에도 Method I 과 같은 행렬 연산의 식이 다시 적혀 있다(18075–18080). 출처의 연산 줄의 둘째 행렬에서 셋째 행렬로 가는 단계 [[x−1, −1], [(x−1)^2, 0]] ↦ [[0, −1], [(x−1)^2, 0]] 은 첫째 열에 둘째 열의 x − 1 배를 더한 것이다. 닮음과 xI_n − A 의 동치·스미스 표준형을 잇는 이 항목의 (3), (5)의 명제는 출처에서 검색어 'similar', 'equivalent', 'xI_n - A'(18007, 18010, 18022, 18034, 18040 등) 로 찾았고 Canonical Forms 장(17647–18626, 연습문제 블록이 없다)의 예를 처음부터 읽었으나 명제로 진술된 곳은 찾지 못했다. 예시 '실수 위의 3 × 3 행렬의 XI₃ − A 와 그 스미스 표준형'에서 행·열 연산으로 스미스 표준형을 구하는 것은 출처 예 'Once More to Back to Mat_{2×2}(Q)' 의 Method I 과 같은 방법이고, 출처 예 'Finding IFs and RCF'(18095–18124)도 3 × 3 행렬의 xI_3 − A 의 스미스 표준형을 행·열 연산으로 구한다(18110–18111). 확인 질문 'A = cIₙ이면 (4)의 S, p와 Fⁿ_A의 분해는 무엇인가?'는 thm-rcf 뒤의 remark(17896–17903)가 항등사상의 행렬 I_n 을 C(x − 1) ⊕ ⋯ ⊕ C(x − 1) 로 적는 것을 c 로 넓힌 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수이며 $A \in M_{n \times n}(F)$라 하자. [[polynomial-ring|다항식환]]의 (1)에 의해 $F[X]$는 단위원을 갖는 가환환이다. $F^n$, $F[X]^n$, $e_k$, 성분 $g_k$, 행렬과 그 열, 성분마다 $\kappa$로 옮긴 $\kappa(x) \in F[X]^n$과 $\kappa(A) \in M_{n \times n}(F[X])$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], $XI_n - A$는 [[matrix-with-linear-polynomial-entries|성분이 일차 이하의 다항식인 행렬의 행렬식]]의 $B + XC$에서 $B = -A$, $C = I_n$으로 둔 것이다. 가역과 $GL_n$은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], 동치는 [[equivalent-matrices|동치인 행렬]], 스미스 표준형과 영이 아닌 대각성분은 [[smith-normal-form|스미스 표준형의 존재]]의 것이다. 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]], 여러 원소의 곱 $d_1 \cdots d_n$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, $f(A)$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이다. $\operatorname{Coker}$, $K_M$, 제시는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이고, $F^n_A$는 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 것이며, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형]], 직합 $\bigoplus$는 [[direct-sum-of-modules|가군의 유한 직합]], $F[X]$-가군 $F[X]/dF[X]$는 [[quotient-module|몫가군]]의 (6)의 것이다. 아래에서 $K = K_{XI_n - A}$이다.

1. (여핵) 함수 $\theta : \operatorname{Coker}(XI_n - A) \to F^n_A$로서 모든 $g \in F[X]^n$에서
   $$
   \theta(g + K) = \sum_{k=1}^{n} g_k(A)\, e_k
   $$
   인 것이 정확히 하나 있고, $\theta$는 $F[X]$-가군의 동형사상이다. 모든 $k$에서 $\theta(e_k + K) = e_k$이고, 모든 $x \in F^n$에서 $\theta(\kappa(x) + K) = x$이다. 따라서 $XI_n - A$는 $F^n_A$의 제시이고 $F^n_A \cong \operatorname{Coker}(XI_n - A)$이다.
2. (상수 벡터 대표) 모든 $f \in F[X]$와 $x \in F^n$에서 $f\kappa(x) - \kappa(f(A)x) \in K$이다. 특히 $0$ 이상인 모든 정수 $j$에서 $X^j\kappa(x) - \kappa(A^jx) \in K$이다. 모든 $g \in F[X]^n$에서 $g - \kappa(\theta(g + K)) \in K$이고, $x, x' \in F^n$이면 $\kappa(x) - \kappa(x') \in K$인 것은 정확히 $x = x'$일 때이다. 곧 $K$의 잉여류마다 $\kappa(x)$ 꼴의 원소가 정확히 하나 들어 있다.
3. (닮음과 특성다항식) $\det(XI_n - A)$는 차수가 $n$인 모닉 다항식이다. $B \in M_{n \times n}(F)$이고 $Q \in M_{n \times n}(F)$가 가역이며 $B = Q^{-1}AQ$이면, $\kappa(Q)$는 가역이고 $\kappa(Q)^{-1} = \kappa(Q^{-1})$이며
   $$
   \begin{aligned}
   &XI_n - B \\
   &\quad = \kappa(Q)^{-1}(XI_n - A)\kappa(Q), \\
   &B - XI_n \\
   &\quad = \kappa(Q)^{-1}(A - XI_n)\kappa(Q)
   \end{aligned}
   $$
   이다. 따라서 $XI_n - A$와 $XI_n - B$는 $F[X]$ 위에서 동치이고, $\det(XI_n - A) = \det(XI_n - B)$, $\det(A - XI_n) = \det(B - XI_n)$이다. 곧 닮은 두 행렬의 [[characteristic-polynomial-over-a-field|특성다항식]]은 같다.
4. (스미스 표준형) [[smith-normal-form|스미스 표준형의 존재]]의 (5)와 [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (4)에 의해, 영이 아닌 대각성분이 모두 모닉인 $XI_n - A$의 스미스 표준형 $S$가 정확히 하나 있다. 그 영이 아닌 대각성분을 $d_1, \dots, d_r$라 하자.
   - (i) $r = n$이고, $d_1 \cdots d_n = \det(XI_n - A)$이며, $\deg d_1 + \cdots + \deg d_n = n$이다.
   - (ii) $0 \le p \le n - 1$인 정수 $p$로서 $d_1 = \cdots = d_p = 1$이고 $p < i \le n$에서 $\deg d_i \ge 1$인 것이 정확히 하나 있다. $1 \le i \le n$이면 $d_i$가 $F[X]$의 가역원인 것은 정확히 $d_i = 1$일 때이다.
   - (iii) $d_{p+1} \mid d_{p+2} \mid \cdots \mid d_n$이고
   $$
   F^n_A \cong \bigoplus_{i=1}^{n-p} F[X]/d_{p+i}F[X]
   $$
   이다.
5. (닮음 판정) $B \in M_{n \times n}(F)$라 하자. 다음 네 조건은 서로 동치이다.
   - (ㄱ) $A$와 $B$는 닮았다.
   - (ㄴ) $F^n_A \cong F^n_B$이다.
   - (ㄷ) $XI_n - A$와 $XI_n - B$는 $F[X]$ 위에서 동치이다.
   - (ㄹ) 영이 아닌 대각성분이 모두 모닉인 $XI_n - A$의 스미스 표준형과 $XI_n - B$의 스미스 표준형은 같다.
:::

:::english
Let $F$ be a field, $n$ a natural number, and $A \in M_{n \times n}(F)$. By (1) of the entry on polynomial rings, $F[X]$ is a commutative ring with identity. $F^n$, $F[X]^n$, $e_k$, components $g_k$, matrices and their columns, and the entrywise images $\kappa(x) \in F[X]^n$ and $\kappa(A) \in M_{n \times n}(F[X])$ under $\kappa$ are as in the entry on matrices over a ring; the matrix product is as in the entry on products and transposes of matrices over a ring, the determinant $\det$ as in the entry on determinants over a commutative ring, and $XI_n - A$ is the matrix $B + XC$ of the entry on determinants of matrices with entries of degree at most one, with $B = -A$ and $C = I_n$. Invertibility and $GL_n$ are as in the entry on invertible matrices over an integral domain, similarity as in the entry on matrices with respect to bases and similarity over a field, equivalence as in the entry on equivalent matrices, and Smith normal forms and their nonzero diagonal entries as in the entry on the existence of the Smith normal form. Degree and monic are as in the entry on the degree of a polynomial, the product $d_1 \cdots d_n$ of several elements as in the entry on finite products and powers in a commutative ring, and $f(A)$ as in the entry on substituting a linear map over a field into a polynomial. $\operatorname{Coker}$, $K_M$ and presentations are as in the entry on cokernels and presentations of matrices; $F^n_A$ is as in the entry on the $F[X]$-module of a linear map; isomorphisms and $\cong$ are as in the entry on module homomorphisms, direct sums $\bigoplus$ as in the entry on finite direct sums of modules, and the $F[X]$-module $F[X]/dF[X]$ as in (6) of the entry on quotient modules. Below, $K = K_{XI_n - A}$.

1. (Cokernel) There is exactly one function $\theta : \operatorname{Coker}(XI_n - A) \to F^n_A$ such that for every $g \in F[X]^n$
   $$
   \theta(g + K) = \sum_{k=1}^{n} g_k(A)\, e_k,
   $$
   and $\theta$ is an isomorphism of $F[X]$-modules. For every $k$, $\theta(e_k + K) = e_k$, and for every $x \in F^n$, $\theta(\kappa(x) + K) = x$. Hence $XI_n - A$ is a presentation of $F^n_A$, and $F^n_A \cong \operatorname{Coker}(XI_n - A)$.
2. (Constant vector representatives) For every $f \in F[X]$ and $x \in F^n$, $f\kappa(x) - \kappa(f(A)x) \in K$. In particular $X^j\kappa(x) - \kappa(A^jx) \in K$ for every integer $j \ge 0$. For every $g \in F[X]^n$, $g - \kappa(\theta(g + K)) \in K$, and for $x, x' \in F^n$, $\kappa(x) - \kappa(x') \in K$ if and only if $x = x'$. That is, each coset of $K$ contains exactly one element of the form $\kappa(x)$.
3. (Similarity and the characteristic polynomial) $\det(XI_n - A)$ is a monic polynomial of degree $n$. If $B \in M_{n \times n}(F)$, $Q \in M_{n \times n}(F)$ is invertible, and $B = Q^{-1}AQ$, then $\kappa(Q)$ is invertible, $\kappa(Q)^{-1} = \kappa(Q^{-1})$, and
   $$
   \begin{aligned}
   &XI_n - B \\
   &\quad = \kappa(Q)^{-1}(XI_n - A)\kappa(Q), \\
   &B - XI_n \\
   &\quad = \kappa(Q)^{-1}(A - XI_n)\kappa(Q).
   \end{aligned}
   $$
   Hence $XI_n - A$ and $XI_n - B$ are equivalent over $F[X]$, and $\det(XI_n - A) = \det(XI_n - B)$ and $\det(A - XI_n) = \det(B - XI_n)$. That is, similar matrices have the same characteristic polynomial.
4. (Smith normal form) By (5) of the entry on the existence of the Smith normal form and (4) of the entry on the uniqueness of the Smith normal form, there is exactly one Smith normal form $S$ of $XI_n - A$ whose nonzero diagonal entries are all monic. Let $d_1, \dots, d_r$ be its nonzero diagonal entries.
   - (i) $r = n$, $d_1 \cdots d_n = \det(XI_n - A)$, and $\deg d_1 + \cdots + \deg d_n = n$.
   - (ii) There is exactly one integer $p$ with $0 \le p \le n - 1$ such that $d_1 = \cdots = d_p = 1$ and $\deg d_i \ge 1$ for $p < i \le n$. For $1 \le i \le n$, $d_i$ is a unit of $F[X]$ if and only if $d_i = 1$.
   - (iii) $d_{p+1} \mid d_{p+2} \mid \cdots \mid d_n$, and
   $$
   F^n_A \cong \bigoplus_{i=1}^{n-p} F[X]/d_{p+i}F[X].
   $$
5. (Similarity criterion) Let $B \in M_{n \times n}(F)$. The following four conditions are equivalent.
   - (ㄱ) $A$ and $B$ are similar.
   - (ㄴ) $F^n_A \cong F^n_B$.
   - (ㄷ) $XI_n - A$ and $XI_n - B$ are equivalent over $F[X]$.
   - (ㄹ) The Smith normal form of $XI_n - A$ with all nonzero diagonal entries monic equals that of $XI_n - B$.
:::

## 직관

$F^n_A$에서는 $X$를 곱하는 것이 $A$를 곱하는 것입니다. 그래서 표준 단위벡터 $e_1, \dots, e_n$은 이 가군을 생성하고, 그 사이에는 "$X e_k$는 $Ae_k = \sum_j a_{j,k} e_j$와 같다"는 관계 $n$개가 있습니다. 이 관계를 열로 적은 것이 $XI_n - A$의 열 $Xe_k - \kappa(\mathbf{a}_k)$입니다. (1)은 이 $n$개의 관계면 충분하다, 곧 $e_1, \dots, e_n$ 사이의 다른 모든 관계가 이것들에서 나온다고 말합니다. 까닭은 (2)에 있습니다. 관계 "$X$를 $A$로 바꾼다"를 거듭 쓰면 다항식 성분의 벡터는 언제나 상수 벡터 하나로 줄어들고, 서로 다른 상수 벡터는 $F^n_A$에서 다른 원소이므로 더 줄어들 수 없습니다.

이렇게 행렬의 닮음 문제가 다항식 성분 행렬의 동치 문제로 바뀝니다. $F[X]$는 유클리드 정역이므로 $XI_n - A$를 기본 연산으로 스미스 표준형으로 바꿀 수 있고, 대각성분 $d_1, \dots, d_n$에서 $1$인 것을 지우면 $F^n_A$가 $F[X]/d_iF[X]$들의 직합으로 읽힙니다((4)). 두 행렬이 닮았는지는 두 스미스 표준형을 비교해 판정합니다((5)). 덤으로 닮은 행렬의 특성다항식이 같다는 것이 실수와 복소수만이 아니라 모든 체에서 나옵니다((3)).

## 증명

:::idea
$e_k$를 $e_k$로 보내는 준동형 $\varphi : F[X]^n \to F^n_A$의 핵이 $K$라는 것을 보이면 제1 동형 정리가 (1)을 준다. $K \subseteq \operatorname{Ker}\varphi$는 열마다 확인하고, 거꾸로는 (2)로 모든 원소를 "상수 벡터 + $K$의 원소"로 쓴다. (4)는 [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4)에 (1)을 잇고, $F[X]$의 모닉 가역원이 $1$뿐이라는 것을 쓴다.
:::

:::hint
$y \in F^n$이면 $(XI_n - A)\kappa(y) = X\kappa(y) - \kappa(Ay)$는 $K$에 속한다. 이것을 거듭 써서 $X^j\kappa(x)$를 바꿔 보아라.
:::

:::hint
(5)에서 (ㄷ)에서 (ㄴ)으로는 동치인 행렬의 여핵이 동형이라는 것과 (1)을, (ㄴ)에서 (ㄱ)으로는 [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (3)을 쓴다.
:::

:::proof
**쓰는 사실.** "행렬의 (n)"은 [[matrix-over-a-ring|환 위의 행렬]]의 (n), "곱의 (n)"은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (n), "대입의 (n)"은 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (n), "가군 항목의 (n)"은 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (n)이다. [[polynomial-ring|다항식환]]의 (3)의 (i)에 의해 $\kappa : F \to F[X]$는 $\kappa(1) = 1$인 환 준동형이므로, 행렬의 (6)의 (ii), (iii)과 곱의 (6)에 의해 $\kappa(x + y) = \kappa(x) + \kappa(y)$, $\kappa(cx) = \kappa(c)\kappa(x)$, $\kappa(I_n) = I_n$, $\kappa(e_k) = e_k$, $\kappa(Mx) = \kappa(M)\kappa(x)$, $\kappa(MN) = \kappa(M)\kappa(N)$이다. $\kappa(x)$의 $k$번째 성분은 $\kappa(x_k)$이다. $XI_n - A = \kappa(-A) + X\kappa(I_n)$이고, $\mathbf{a}_k$를 $A$의 $k$번째 열이라 하면 곱의 (1)에 의해 그 $k$번째 열은 $Xe_k - \kappa(\mathbf{a}_k)$이다. [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 정의와 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 (1)의 (i)에 의해 $K$는 $F[X]^n$의 부분가군이고, 이 열들이 생성하며, 모든 $g \in F[X]^n$에서 $(XI_n - A)g \in K$이다.

**준동형 $\varphi$.** [[module-homomorphism-examples|가군 준동형의 예]]의 (3)을 $M = F^n_A$, $x_k = e_k$에 쓰면, 각 $g \in F[X]^n$에서 값이 $F^n_A$에서의 합 $\sum_{k=1}^{n} g_k e_k$인 함수 $\varphi : F[X]^n \to F^n_A$는 $F[X]$-준동형이다. 가군 항목의 (1)에 의해 $F^n_A$에서의 스칼라배 $g_k e_k$는 $g_k(A)e_k$이므로 $\varphi(g) = \sum_{k=1}^{n} g_k(A)\, e_k$이다. 대입의 (7)과 (3)에 의해 $\kappa(c)(A) = cI_n$이므로, 행렬의 (1)의 (iv)에 의해
$$
\varphi(\kappa(x)) = \sum_{k=1}^{n} x_k e_k = x
$$
이다. 특히 $\varphi(e_k) = \varphi(\kappa(e_k)) = e_k$이고, $\varphi$는 전사이다.

**$K \subseteq \operatorname{Ker} \varphi$.** 대입의 (3), (7)에 의해 $X(A) = A$이므로
$$
\begin{aligned}
\varphi\bigl(Xe_k - \kappa(\mathbf{a}_k)\bigr) &= X(A)e_k - \mathbf{a}_k \\
&= Ae_k - \mathbf{a}_k = 0
\end{aligned}
$$
이다(곱의 (1)). [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (1)에 의해 $\operatorname{Ker}\varphi$는 부분가군이므로, [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (1)에 의해 열들이 생성하는 $K$는 $\operatorname{Ker}\varphi$에 포함된다.

**(2)의 증명.** $y \in F^n$이면 곱의 (2), (4)와 $I_n\kappa(y) = \kappa(y)$에 의해
$$
\begin{aligned}
&(XI_n - A)\kappa(y) \\
&\quad = \kappa(-A)\kappa(y) + X\kappa(I_n)\kappa(y) \\
&\quad = X\kappa(y) - \kappa(Ay)
\end{aligned}
$$
이고, 이것은 $K$에 속한다. 이제 $0$ 이상인 정수 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 모든 $x$에서 $X^j\kappa(x) - \kappa(A^jx) \in K$임을 보인다. $j = 0$이면 $X^0 = 1$이고 $A^0 = I_n$이므로 차가 $0$이다. $j$에서 성립하면, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $X^{j+1} = X X^j$이고 대입의 (1)의 (i)과 (7)에 의해 $A^{j+1} = AA^j$이므로
$$
\begin{aligned}
&X^{j+1}\kappa(x) - \kappa(A^{j+1}x) \\
&\quad = X\bigl(X^j\kappa(x) - \kappa(A^jx)\bigr) \\
&\qquad + \bigl(X\kappa(A^jx) - \kappa(A(A^jx))\bigr)
\end{aligned}
$$
이다. 첫째 항은 귀납 가정과 $K$가 부분가군이라는 것에 의해, 둘째 항은 앞의 계산을 $y = A^jx$에 써서 $K$에 속한다.

$f \in F[X]$이고 $N$이 $l > N$에서 $\operatorname{coef}_l(f) = 0$인 정수, $c_j = \operatorname{coef}_j(f)$라 하자. 다항식환의 (5)의 (ii)에 의해 $f = \sum_{j=0}^{N} \kappa(c_j)X^j$이고, 대입의 (2)와 (7)에 의해 $f(A)x = \sum_{j=0}^{N} c_jA^jx$이다. 따라서
$$
\begin{aligned}
&f\kappa(x) - \kappa(f(A)x) \\
&\quad = \sum_{j=0}^{N} \kappa(c_j)\bigl(X^j\kappa(x) - \kappa(A^jx)\bigr)
\end{aligned}
$$
이고 각 항이 $K$에 속하므로 이것도 $K$에 속한다.

$g \in F[X]^n$이면 행렬의 (1)의 (iv)에 의해 $g = \sum_{k=1}^{n} g_k e_k = \sum_{k=1}^{n} g_k\kappa(e_k)$이고 $\varphi(g) = \sum_{k=1}^{n} g_k(A)e_k$이므로
$$
\begin{aligned}
&g - \kappa(\varphi(g)) \\
&\quad = \sum_{k=1}^{n} \bigl(g_k\kappa(e_k) - \kappa(g_k(A)e_k)\bigr)
\end{aligned}
$$
이고, 앞 문단을 $f = g_k$, $x = e_k$에 쓰면 각 항이 $K$에 속하므로 이것도 $K$에 속한다. $\kappa(x) - \kappa(x') \in K$이면 $K \subseteq \operatorname{Ker}\varphi$이므로 $x - x' = \varphi(\kappa(x) - \kappa(x')) = 0$이다. 거꾸로 $x = x'$이면 차는 $0 \in K$이다. 아래 (1)에서 $\theta(g + K) = \varphi(g)$이므로 $g - \kappa(\theta(g + K)) \in K$이다.

**(1)의 증명.** $g \in \operatorname{Ker}\varphi$이면 (2)의 계산에 의해 $g = g - \kappa(0) = g - \kappa(\varphi(g)) \in K$이다. 따라서 $\operatorname{Ker}\varphi = K$이다. $\operatorname{Coker}(XI_n - A) = F[X]^n/K$이고 $\varphi$는 전사이므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2), (3)에 의해 모든 $g$에서 $\theta(g + K) = \varphi(g)$인 함수 $\theta$가 정확히 하나 있고 동형사상이다. $\theta(e_k + K) = e_k$와 $\theta(\kappa(x) + K) = x$는 위의 $\varphi$의 값이다. 행렬의 여핵과 제시의 정의에 의해 $XI_n - A$는 $F^n_A$의 제시이다.

**(3)의 증명.** [[matrix-with-linear-polynomial-entries|성분이 일차 이하의 다항식인 행렬의 행렬식]]의 (4)를 $C = I_n$에 쓰면, [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해 $\det I_n = 1 \ne 0$이므로 $\det(XI_n - A)$는 차수가 $n$이고 최고차계수가 $1$, 곧 모닉이다.

[[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (7)에 의해 $Q$는 그 항목의 뜻에서도 가역이고 역행렬이 같으며, 같은 항목의 (3)에 의해 $\kappa(Q)$는 가역이고 $\kappa(Q)^{-1} = \kappa(Q^{-1})$이다. 곱의 (4)로 스칼라 $X$를 밖으로 내면
$$
\begin{aligned}
&\kappa(Q^{-1})(XI_n - A)\kappa(Q) \\
&\quad = X\kappa(Q^{-1}I_nQ) - \kappa(Q^{-1}AQ) \\
&\quad = XI_n - B
\end{aligned}
$$
이다. 같은 계산에서 $X$의 부호만 바꾸면 $\kappa(Q^{-1})(A - XI_n)\kappa(Q) = B - XI_n$이다. $\kappa(Q)^{-1}, \kappa(Q) \in GL_n(F[X])$이므로 $XI_n - A$와 $XI_n - B$는 동치이다. $F[X]$는 [[principal-ideal-domain|주 아이디얼 정역]]의 (2)에 의해 [[integral-domain|정역]]이므로 정역 위의 가역행렬의 (4)를 쓸 수 있다. $\kappa(Q^{-1})\kappa(Q) = \kappa(I_n) = I_n$이고 $\det I_n = 1$이므로 그 (4)에 의해 $\det\kappa(Q^{-1}) \det\kappa(Q) = 1$이다. 같은 (4)를 두 번 쓰면 $\det(XI_n - B)$는 세 행렬식 $\det\kappa(Q^{-1})$, $\det(XI_n - A)$, $\det\kappa(Q)$의 곱이고, $F[X]$가 가환이므로 이것은 $\det\kappa(Q^{-1}) \det\kappa(Q) \det(XI_n - A) = \det(XI_n - A)$이다. $\det(A - XI_n)$도 같다.

**(4)의 증명.** [[euclidean-domain|유클리드 정역]]의 (3)에 의해 $F[X]$는 유클리드 정역이므로 스미스 표준형의 두 항목을 쓸 수 있다. (3)에 의해 $\det(XI_n - A) \ne 0$이므로 스미스 표준형의 유일성의 (5)에 의해 $r = n$이고 $\det(XI_n - A)$와 $d_1 \cdots d_n$은 연관원이다.

[[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 두 모닉 다항식의 곱은 모닉이고 차수는 두 차수의 합이다. 길이에 대한 귀납법과 가환환의 유한 곱의 (2)에 의해 $d_1 \cdots d_n$은 모닉이고 그 차수는 $\deg d_1 + \cdots + \deg d_n$이다. 주 아이디얼 정역의 (3)에 의해 영이 아닌 다항식과 연관원인 모닉 다항식은 하나뿐이므로, 둘 다 모닉인 $d_1 \cdots d_n$과 $\det(XI_n - A)$는 같고, 차수의 합은 $n$이다. (i)이 증명되었다.

다항식의 차수의 (7)에 의해 $F[X]$의 가역원은 정확히 영이 아닌 상수 다항식이다. 모닉인 상수 다항식은 최고차계수가 $1$인 상수, 곧 $1$이다. 그래서 모닉 $d_i$가 가역원인 것은 정확히 $d_i = 1$일 때이고, 가역원이 아닌 것은 정확히 $\deg d_i \ge 1$일 때이다. [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4)를 $D = F[X]$, $m = n$, $XI_n - A$에 쓰면 $d_1, \dots, d_p$는 가역원이고 $d_{p+1}, \dots, d_n$은 가역원이 아닌 정수 $p$가 정확히 하나 있다. 이것이 (ii)의 조건과 같다. $n \ge 1$이고 차수의 합이 $n$이므로 어떤 $d_i$의 차수는 $1$ 이상이고, $p \le n - 1$이다.

대각행렬의 여핵의 (4)에서 $r = m = n$이므로 그 $Z_{p+i}$는 모두 $F[X]/d_{p+i}F[X]$이고, $\operatorname{Coker}(XI_n - A) \cong \bigoplus_{i=1}^{n-p} F[X]/d_{p+i}F[X]$이다. (1)과 [[module-homomorphism|가군 준동형]]의 (4)의 (iii)에 의해 (iii)의 동형이 나온다. 나누어떨어짐은 스미스 표준형의 정의이다.

**(5)의 증명.** (ㄱ)이면 (ㄷ): 닮음의 정의([[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]])와 그 (7)에 의해 $B = Q^{-1}AQ$인 가역 $Q$가 있고, (3)에 의해 (ㄷ)이다. (ㄷ)이면 (ㄴ): 행렬의 여핵과 제시의 (4)에 의해 $\operatorname{Coker}(XI_n - A) \cong \operatorname{Coker}(XI_n - B)$이고, (1)을 $A$와 $B$에 쓰고 가군 준동형의 (4)의 (iii)을 쓰면 $F^n_A \cong F^n_B$이다. (ㄴ)이면 (ㄱ): [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (3)이다.

(ㄷ)과 (ㄹ): $S_A$, $S_B$를 각각 $XI_n - A$, $XI_n - B$의 영이 아닌 대각성분이 모닉인 스미스 표준형이라 하자. [[equivalent-matrices|동치인 행렬]]의 (1)에 의해 동치는 동치관계이다. (ㄷ)이면 $S_B$는 $XI_n - B$와, 따라서 $XI_n - A$와 동치이므로 $XI_n - A$의 스미스 표준형이고, 스미스 표준형의 유일성의 (4)에 의해 $S_B = S_A$이다. (ㄹ)이면 $XI_n - A$와 $XI_n - B$는 둘 다 $S_A = S_B$와 동치이므로 서로 동치이다.
:::

## 예시와 반례

:::example[실수 위의 3 × 3 행렬의 XI₃ − A 와 그 스미스 표준형]
$A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} \in M_{3 \times 3}(\mathbb{R})$이면 $XI_3 - A$는
$$
\begin{pmatrix} X - 2 & -1 & 0 \\ 0 & X - 2 & 0 \\ 0 & 0 & X - 2 \end{pmatrix}
$$
입니다. 첫째와 둘째 열을 맞바꾸고 첫째 행에 $-1$을 곱하면 첫째 행이 $(1, 2 - X, 0)$, 둘째 행이 $(X - 2, 0, 0)$이 됩니다. 둘째 열에 첫째 열의 $X - 2$배를 더하면 첫째 행은 $(1, 0, 0)$, 둘째 행은 $(X - 2, (X - 2)^2, 0)$이 되고, 둘째 행에서 첫째 행의 $X - 2$배를 빼면 둘째 행이 $(0, (X - 2)^2, 0)$이 됩니다. 마지막으로 둘째와 셋째 행, 둘째와 셋째 열을 맞바꾸면
$$
S = \begin{pmatrix} 1 & 0 & 0 \\ 0 & X - 2 & 0 \\ 0 & 0 & (X - 2)^2 \end{pmatrix}
$$
입니다. $1 \mid X - 2 \mid (X - 2)^2$이고 대각성분이 모닉이므로 이것이 (4)의 $S$입니다. (4)의 (i)과 맞추어 보면 $1 \cdot (X - 2) \cdot (X - 2)^2 = (X - 2)^3$은 위삼각행렬 $XI_3 - A$의 행렬식이고, 차수의 합은 $0 + 1 + 2 = 3$입니다. $p = 1$이므로 (4)의 (iii)에 의해
$$
\begin{aligned}
\mathbb{R}^3_A &\cong \mathbb{R}[X]/(X - 2)\mathbb{R}[X] \\
&\quad \oplus \mathbb{R}[X]/(X - 2)^2\mathbb{R}[X]
\end{aligned}
$$
입니다. (1)의 $\theta$로는, 예컨대 $X^2e_2 + K$가 $A^2e_2 = (4, 4, 0)$으로 갑니다. (2)에 의해 $X^2e_2$와 $\kappa\bigl((4, 4, 0)\bigr)$는 같은 잉여류에 있습니다.
:::

:::counterexample[XIₙ − A 꼴이 아닌 일차 행렬의 여핵은 어떤 Fⁿ_A와도 동형이 아닐 수 있다]
(1)은 $XI_n - A$라는 꼴에 기댑니다. 성분이 일차 이하인 다항식 행렬이라도 $X$의 계수 행렬이 $I_n$이 아니면 결론이 깨질 수 있습니다. $M = \begin{pmatrix} X & 0 \\ 0 & 0 \end{pmatrix} \in M_{2 \times 2}(\mathbb{R}[X])$는 $B = O$, $C = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$인 $B + XC$입니다. $K_M$은 둘째 성분이 $0$이고 첫째 성분이 $X$의 배수인 벡터 전체이므로, $z = e_2 + K_M$에 대하여 $hz = 0$이면 $he_2 = (0, h) \in K_M$에서 $h = 0$입니다([[quotient-module|몫가군]]의 (2)). 곧 $\operatorname{Ann}_{\mathbb{R}[X]}(z) = \{0\}$입니다.

한편 $A \in M_{2 \times 2}(\mathbb{R})$이면 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (6)의 (ii), (iii)에 의해 $\mathbb{R}^2_A$의 모든 원소의 소멸 아이디얼은 영이 아닌 $m_A$를 품습니다. 동형사상은 단사이므로 원소의 소멸 아이디얼을 지키고([[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (6)의 (i)), 따라서 $\operatorname{Coker} M$은 어떤 $\mathbb{R}^2_A$와도 동형이 아닙니다.
:::

## 확인 질문

:::check[A = cIₙ이면 (4)의 S, p와 Fⁿ_A의 분해는 무엇인가?]
$XI_n - cI_n$은 대각성분이 모두 $X - c$인 대각행렬이고, 이미 대각성분이 모닉이며 차례로 나누는 스미스 표준형입니다. 그래서 $S = XI_n - cI_n$, 모든 $d_i = X - c$, $p = 0$이고, $F^n_{cI_n}$은 $F[X]/(X - c)F[X]$의 $n$개 사본의 직합과 동형입니다. 곱 $(X - c)^n$은 $\det(XI_n - cI_n)$입니다.
:::

:::check[f = X² − 3X + 2의 동반행렬 C_f에 대하여 (4)의 S는 무엇인가?]
$F = \mathbb{R}$로 두면 $C_f = \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}$이고 $XI_2 - C_f = \begin{pmatrix} X & -1 \\ 2 & X - 3 \end{pmatrix}$입니다. 두 열을 맞바꾸고 첫째 행에 $-1$을 곱한 뒤, 둘째 열에 첫째 열의 $X$배를 더하고 둘째 행에서 첫째 행의 $X - 3$배를 빼면 $\operatorname{diag}(1, X^2 - 3X + 2)$가 됩니다. 그래서 $p = 1$이고 (4)의 (iii)에 의해 $\mathbb{R}^2_{C_f} \cong \mathbb{R}[X]/f\mathbb{R}[X]$입니다. 이것은 [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (5)와 같은 결론입니다.
:::
