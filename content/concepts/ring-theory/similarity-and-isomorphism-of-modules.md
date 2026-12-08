---
title: 닮음과 가군의 동형
title_en: Similarity and Isomorphism of Modules
aliases: [닮은 행렬과 동형인 가군, 닮음 판정, similar matrices and isomorphic modules, similarity and module isomorphism]
kind: theorem
field: ring-theory
msc: ["13C05", "15A21"]
level: undergrad
summary: 체 F 위의 정사각행렬 A, B 에 대하여 Fⁿ_B 에서 Fⁿ_A 로의 F[X]-준동형은 정확히 AQ = QB 인 행렬 Q 가 정하는 사상 T_Q 이고, 그것이 동형사상인 것은 Q 가 가역일 때이다. 따라서 A 와 B 가 닮은 것은 정확히 Fⁿ_A 와 Fⁿ_B 가 F[X]-가군으로 동형일 때이다. 유한차원 공간 위의 선형사상 T 의 가군 V_T 는 기저에 관한 행렬이 정하는 가군과 좌표 동형사상으로 동형이고, 동반행렬 C_f 가 정하는 가군은 몫가군 F[X]/fF[X] 와 동형이다.
requires: [function, injective-surjective-bijective, inverse-function, function-composition, field, polynomial-ring, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, characteristic-polynomial-over-a-field, polynomial-of-linear-map-over-a-field, basis-of-quotient-of-polynomial-ring, companion-matrix, module, module-homomorphism, quotient-module, module-of-a-linear-map]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Matrices and Change of Basis 절의 Change of Basis 소절: Definition 'Similar Matrices'(def-similar-matrices), source/main.ptx:16183–16197; Theorem 'Similar CoB Matrices'(thm-similar-cob), 16209–16240. Canonical Forms 장, Rational Canonical Form 절: Example 'Special Case of $V_g$'(ex-special-case-of-v_g), 17774–17789; Theorem 'Rational Canonical Form'(thm-rcf)의 증명, 17877–17891; Example 'Back to $\\Mat_{2\\times 2}(\\Q)$'(exe-back-to-mat_2times-2q), 17913–17927; Corollary 'Every Matrix Similar to Unique RCF Matrix'(cor-every-matrix-similar-to-unique-rcf-matrix), 17931–17934. Qualifying Exams 부록, January 2022 절, Problem 6, 24994–25004; January 2023 절, Problem 6, 23869–23904"
    checked: original
    note: "출처는 정사각행렬 A, B 가 닮았다는 것을 B = PAP^{-1} 인 가역 P 가 있는 것으로, 준동형 f, g 가 닮았다는 것을 g = h∘f∘h^{-1} 인 동형사상 h 가 있는 것으로 정의한다(16186–16192). 16186 은 자유 가군을 F 로 쓰고 16187 은 h : V → V 로 써서 문자가 어긋난다. 출처 'Similar CoB Matrices' 는 한 준동형의 두 기저에 관한 행렬이 닮았다는 것을 진술하고 증명한다(16212–16239). 이 항목의 닮음은 matrix-in-bases-over-a-field 의 A = Q^{-1}BQ 이다. 출처는 'it isn't really special — the general case reduces to this one upon choosing a basis' 라고만 적고(17776) 이 항목의 (1)을 따로 진술하지 않는다. 출처 thm-rcf 의 증명은 V_g ≅ ⊕F[x]/(f_i) 에서 g 가 각 성분의 x 곱하기에 대응한다고 하고(17880–17881), 그 성분의 기저 1, x, …, x^{deg f_i − 1} 에 관한 \\l_x 의 행렬이 동반행렬 C(f_i) 라 한다(17882). 출처 예 'Back to Mat_{2×2}(Q)' 는 Q^2_A ≅ Q[x]/(x^2 − 2x + 1) 에서 A 의 유리 표준형이 C(x^2 − 2x + 1) 임을 읽는다(17916–17922). 이 두 대목이 쓰는 '가군의 동형이 행렬의 닮음을 준다'는 단계를 이 항목의 (2)–(5)가 진술한다. (5)에서 동반행렬과 기저는 companion-matrix 의 호너 기저의 것이고, 출처의 C(f) 는 그 전치 꼴이다(companion-matrix 의 메모). 출처 'Every Matrix Similar to Unique RCF Matrix' 는 증명 없이 진술한다(17931–17934). '닮음 ⇔ F^n_A ≅ F^n_B' 의 명제는 출처에서 검색어 'similar'(행렬의 닮음은 16134–16239, 17931–17951 과 Corollary 'JCF Exists if CharPoly Factors Linearly'(cor-jcf-exists-if-charpoly-factors-linearly, 18493–18499)의 진술에 나온다), 'conjugate', '_A \\cong'(17917, 18010, 18041, 18513 의 네 곳) 로 찾았고, 16183–16240 과 Canonical Forms 장(17647–18626, 연습문제 블록이 없다)의 예를 처음부터 읽었으나 명제로 진술된 곳은 찾지 못했다. 예시 '동반행렬 C_f와 diag(1, 2)가 정하는 두 가군의 동형'에서 고유벡터를 열로 한 Q 를 쓰는 것은 출처 예 'Back to Mat_{2×2}(Q)' 의 끝(17927)에서 유리 표준형을 주는 Q^2 의 기저를 적는 것과 같은 발상이다. 반례 '특성다항식과 최소다항식이 같아도 닮지 않은 4 × 4 행렬'의 두 행렬은 부록 January 2022 Problem 6 의 풀이(24994–25004)가 특성다항식 x^4 과 최소다항식 x^2 이 같고 불변 인자가 x^2, x^2 인 행렬과 x, x, x^2 인 행렬로 드는 두 행렬과 같은 불변 인자를 갖는다(출처의 행렬은 C(x^2) ⊕ C(x^2), C(x) ⊕ C(x) ⊕ C(x^2) 이다). January 2023 Problem 6(23869–23904)도 불변 인자가 (x − 2)^2, (x − 2)^2 인 행렬과 x − 2, x − 2, (x − 2)^2 인 행렬이 닮지 않았다고 푸는 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수라 하자. $F^n$, $e_k$, $M_{n \times n}(F)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], $L(V, V)$, $T_A$, $[T]$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 가역과 $Q^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 좌표 동형사상 $C_{\mathcal{B}}$, 기저에 관한 행렬 $[T]_{\mathcal{B}}$, 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $V_T$, $F^n_A$, $\xi_M$은 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 것이고, $F[X]$-준동형과 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]]의 것이다. 몫가군 $F[X]/fF[X]$는 [[quotient-module|몫가군]]의 (6)의 $F[X]$-가군이고, 호너 기저와 $\mu_X$는 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]], 동반행렬 $C_f$는 [[companion-matrix|체 위의 동반행렬]]의 것이다.

1. (좌표 동형사상) $V$가 $F$ 위의 벡터공간이고 $\mathcal{B}$가 길이 $n$인 $V$의 기저이며 $T \in L(V, V)$라 하자. $C_{\mathcal{B}}$는 $F^n_{[T]_{\mathcal{B}}}$에서 $V_T$로의 $F[X]$-가군의 동형사상이다. 따라서 $V_T \cong F^n_{[T]_{\mathcal{B}}}$이다.
2. (행렬이 정하는 가군 사이의 준동형) $A, B, Q \in M_{n \times n}(F)$라 하자.
   - (i) $T_Q$가 $F^n_B$에서 $F^n_A$로의 $F[X]$-준동형인 것은 정확히 $AQ = QB$일 때이다.
   - (ii) $\varphi$가 $F^n_B$에서 $F^n_A$로의 $F[X]$-준동형이면 $\varphi = T_Q$인 $Q \in M_{n \times n}(F)$가 정확히 하나 있고, 그것은 $[\varphi]$이며 $AQ = QB$를 만족한다.
   - (iii) $T_Q$가 $F^n_B$에서 $F^n_A$로의 동형사상인 것은 정확히 $AQ = QB$이고 $Q$가 가역일 때이다.
3. (닮음 판정) $A, B \in M_{n \times n}(F)$라 하자. 가역인 $Q \in M_{n \times n}(F)$에 대하여 $B = Q^{-1}AQ$인 것은 정확히 $T_Q$가 $F^n_B$에서 $F^n_A$로의 동형사상일 때이다. 따라서 $A$와 $B$가 닮은 것은 정확히 $F^n_A \cong F^n_B$일 때이다.
4. (유한차원 공간의 가군) $V$, $W$가 $F$ 위의 유한차원 벡터공간이고 $T \in L(V, V)$, $S \in L(W, W)$라 하자.
   - (i) $V_T \cong W_S$이면 $\dim_F V = \dim_F W$이다.
   - (ii) $\mathcal{B}$가 길이 $n$인 $V$의 기저이고 $\mathcal{C}$가 길이 $n$인 $W$의 기저이면, $V_T \cong W_S$인 것은 정확히 $[T]_{\mathcal{B}}$와 $[S]_{\mathcal{C}}$가 닮았을 때이다.
   - (iii) $\dim_F V = \dim_F W = 0$이면 $V_T \cong W_S$이다.
   - (iv) ($F[X]$-가군) $M$, $N$이 $F[X]$-가군이고, $\kappa$를 따라 본 벡터공간 $M$, $N$에 각각 길이 $n$인 기저 $\mathcal{B}$, $\mathcal{C}$가 있다고 하자. $M \cong N$인 것은 정확히 $[\xi_M]_{\mathcal{B}}$와 $[\xi_N]_{\mathcal{C}}$가 닮았을 때이다. 또 $M \cong F^n_{[\xi_M]_{\mathcal{B}}}$이다.
5. (동반행렬) $f \in F[X]$가 차수 $n$인 모닉 다항식이고 $I = fF[X]$이며 $\mathcal{B}$가 $f$의 호너 기저라 하자. $C_{\mathcal{B}}$는 $F^n_{C_f}$에서 $F[X]$-가군 $F[X]/I$로의 동형사상이고 $C_{\mathcal{B}}(e_n) = 1 + I$이다. 따라서 $F^n_{C_f} \cong F[X]/fF[X]$이고, $A \in M_{n \times n}(F)$가 $C_f$와 닮은 것은 정확히 $F^n_A \cong F[X]/fF[X]$일 때이다.
:::

:::english
Let $F$ be a field and $n$ a natural number. $F^n$, $e_k$ and $M_{n \times n}(F)$ are as in the entry on matrices over a ring; the matrix product is as in the entry on products and transposes of matrices over a ring, $L(V, V)$, $T_A$ and $[T]$ as in the entry on matrices and linear maps over a field, invertibility and $Q^{-1}$ as in the entry on invertible matrices over a field, and the coordinate isomorphism $C_{\mathcal{B}}$, the matrix $[T]_{\mathcal{B}}$ with respect to a basis, and similarity as in the entry on matrices with respect to bases and similarity over a field. Linear maps and isomorphisms are as in the entry on linear maps over a field, bases as in the entry on bases and coordinates over a field, and finite-dimensionality and $\dim_F$ as in the entry on dimension over a field. $V_T$, $F^n_A$ and $\xi_M$ are as in the entry on the $F[X]$-module of a linear map, and $F[X]$-homomorphisms, isomorphisms and $\cong$ are as in the entry on module homomorphisms. The quotient module $F[X]/fF[X]$ is the $F[X]$-module of (6) of the entry on quotient modules; the Horner basis and $\mu_X$ are as in the entry on the basis of a quotient of the polynomial ring, and the companion matrix $C_f$ is as in the entry on companion matrices over a field.

1. (Coordinate isomorphism) Let $V$ be a vector space over $F$, let $\mathcal{B}$ be a basis of $V$ of length $n$, and let $T \in L(V, V)$. Then $C_{\mathcal{B}}$ is an isomorphism of $F[X]$-modules from $F^n_{[T]_{\mathcal{B}}}$ to $V_T$. Hence $V_T \cong F^n_{[T]_{\mathcal{B}}}$.
2. (Homomorphisms between modules of matrices) Let $A, B, Q \in M_{n \times n}(F)$.
   - (i) $T_Q$ is an $F[X]$-homomorphism from $F^n_B$ to $F^n_A$ if and only if $AQ = QB$.
   - (ii) If $\varphi$ is an $F[X]$-homomorphism from $F^n_B$ to $F^n_A$, then there is exactly one $Q \in M_{n \times n}(F)$ with $\varphi = T_Q$; it is $[\varphi]$, and it satisfies $AQ = QB$.
   - (iii) $T_Q$ is an isomorphism from $F^n_B$ to $F^n_A$ if and only if $AQ = QB$ and $Q$ is invertible.
3. (Similarity criterion) Let $A, B \in M_{n \times n}(F)$. For an invertible $Q \in M_{n \times n}(F)$, $B = Q^{-1}AQ$ if and only if $T_Q$ is an isomorphism from $F^n_B$ to $F^n_A$. Hence $A$ and $B$ are similar if and only if $F^n_A \cong F^n_B$.
4. (Modules of finite-dimensional spaces) Let $V$ and $W$ be finite-dimensional vector spaces over $F$, and let $T \in L(V, V)$ and $S \in L(W, W)$.
   - (i) If $V_T \cong W_S$, then $\dim_F V = \dim_F W$.
   - (ii) If $\mathcal{B}$ is a basis of $V$ of length $n$ and $\mathcal{C}$ is a basis of $W$ of length $n$, then $V_T \cong W_S$ if and only if $[T]_{\mathcal{B}}$ and $[S]_{\mathcal{C}}$ are similar.
   - (iii) If $\dim_F V = \dim_F W = 0$, then $V_T \cong W_S$.
   - (iv) ($F[X]$-modules) Let $M$ and $N$ be $F[X]$-modules, and suppose the vector spaces $M$ and $N$ obtained along $\kappa$ have bases $\mathcal{B}$ and $\mathcal{C}$ of length $n$. Then $M \cong N$ if and only if $[\xi_M]_{\mathcal{B}}$ and $[\xi_N]_{\mathcal{C}}$ are similar. Also $M \cong F^n_{[\xi_M]_{\mathcal{B}}}$.
5. (Companion matrices) Let $f \in F[X]$ be a monic polynomial of degree $n$, let $I = fF[X]$, and let $\mathcal{B}$ be the Horner basis of $f$. Then $C_{\mathcal{B}}$ is an isomorphism from $F^n_{C_f}$ to the $F[X]$-module $F[X]/I$, and $C_{\mathcal{B}}(e_n) = 1 + I$. Hence $F^n_{C_f} \cong F[X]/fF[X]$, and $A \in M_{n \times n}(F)$ is similar to $C_f$ if and only if $F^n_A \cong F[X]/fF[X]$.
:::

## 직관

행렬 $A$와 $B$가 닮았다는 것은 "같은 선형사상을 두 기저로 적은 것"이라는 뜻입니다. 가군의 말로 하면, $F^n_A$와 $F^n_B$는 같은 벡터공간 $F^n$에 $X$를 각각 $A$, $B$로 곱하도록 정한 두 가군이고, 둘 사이의 동형사상은 덧셈과 상수배를 지키면서 "$A$를 곱하는 것"을 "$B$를 곱하는 것"으로 옮겨 주는 전단사입니다. 그런 사상은 행렬 $Q$로 적히고 $AQ = QB$, 곧 $B = Q^{-1}AQ$를 만족해야 하므로, 닮음과 가군의 동형은 같은 것입니다((3)).

그래서 행렬이 어떤 행렬과 닮았는지 묻는 문제를 가군이 어떤 가군과 동형인지 묻는 문제로 바꿀 수 있습니다. 예컨대 $F^n_A$가 몫가군 $F[X]/fF[X]$와 동형이면 $A$는 동반행렬 $C_f$와 닮았습니다((5)). 몫가군에서 $X$를 곱하는 사상을 호너 기저로 적은 행렬이 $C_f$이기 때문입니다. 유한차원 공간 위의 선형사상 $T$도 기저를 하나 고르면 행렬 $[T]_{\mathcal{B}}$가 정하는 가군과 동형이 되므로((1)), 선형사상끼리의 문제도 행렬끼리의 문제로 옮겨집니다((4)).

## 증명

:::idea
[[module-of-a-linear-map|선형사상이 정하는 가군]]의 (5)에 의해 $V_T$에서 $W_S$로의 준동형은 $\varphi \circ T = S \circ \varphi$인 선형사상이다. $F^n$ 사이의 선형사상은 행렬 $Q$로 적히고, 이 조건은 $AQ = QB$가 된다.
:::

:::hint
$T_Q \circ T_B = T_{QB}$이고 $T_A \circ T_Q = T_{AQ}$이다. 두 사상이 같은 것은 언제인가?
:::

:::hint
(1)에서는 기저에 관한 행렬의 성질 $[Tv]_{\mathcal{B}} = [T]_{\mathcal{B}}[v]_{\mathcal{B}}$를 $v = C_{\mathcal{B}}x$에 써 본다.
:::

:::proof
**쓰는 사실.** "가군 항목의 (n)"은 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (n), "행렬과 사상의 (n)"은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (n), "기저 행렬의 (n)"은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (n)이다.

**(1)의 증명.** 기저 행렬의 (1)에 의해 $C_{\mathcal{B}} : F^n \to V$는 동형사상이다. $x \in F^n$이고 $v = C_{\mathcal{B}}x$이면 $[v]_{\mathcal{B}} = x$이고, 기저 행렬의 (3)에 의해 $[Tv]_{\mathcal{B}} = [T]_{\mathcal{B}}x$이므로 $Tv = C_{\mathcal{B}}([T]_{\mathcal{B}}x)$이다. 곧 $T \circ C_{\mathcal{B}} = C_{\mathcal{B}} \circ T_{[T]_{\mathcal{B}}}$이다. 가군 항목의 (5)를 $\varphi = C_{\mathcal{B}}$, $V_T$ 자리에 $F^n_{[T]_{\mathcal{B}}}$, $W_S$ 자리에 $V_T$로 쓰면 $C_{\mathcal{B}}$는 동형사상이다.

**(2)의 증명.** (i) 행렬과 사상의 (3)의 (i)에 의해 $T_Q$는 선형사상이다. 가군 항목의 (5)에 의해 $T_Q$가 준동형인 것은 정확히 $T_Q \circ T_B = T_A \circ T_Q$일 때이다. 행렬과 사상의 (5)에 의해 왼쪽은 $T_{QB}$, 오른쪽은 $T_{AQ}$이고, 같은 항목의 (3)의 (iii)에 의해 $T_{QB} = T_{AQ}$인 것은 정확히 $QB = AQ$일 때이다.

(ii) 가군 항목의 (5)에 의해 $\varphi$는 $F^n$에서 $F^n$으로의 선형사상이다. 행렬과 사상의 (4)에 의해 $\varphi = T_Q$인 $Q$는 정확히 하나이고 그것은 $[\varphi]$이다. (i)에 의해 $AQ = QB$이다.

(iii) 동형사상은 전단사인 준동형이다. (i)과 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2)에 의해, $T_Q$가 동형사상인 것은 정확히 $AQ = QB$이고 $T_Q$가 선형사상의 뜻에서 동형사상, 곧 $Q$가 가역일 때이다.

**(3)의 증명.** $Q$가 가역이면, $B = Q^{-1}AQ$의 양변의 왼쪽에 $Q$를 곱하면 $QB = AQ$이고, 거꾸로 $QB = AQ$의 양변의 왼쪽에 $Q^{-1}$을 곱하면 $B = Q^{-1}AQ$이다([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3), (4)). (2)의 (iii)에 의해 이것은 $T_Q$가 $F^n_B$에서 $F^n_A$로의 동형사상인 것과 같다.

$A$와 $B$가 닮았으면 기저 행렬의 (7)에 의해 $B = Q^{-1}AQ$인 가역 $Q$가 있으므로 $F^n_B \cong F^n_A$이고, [[module-homomorphism|가군 준동형]]의 (4)의 (iii)에 의해 $F^n_A \cong F^n_B$이다. 거꾸로 $\varphi$가 $F^n_B$에서 $F^n_A$로의 동형사상이면(가군 준동형의 (4)의 (iii)으로 방향을 바꿀 수 있다), (2)의 (ii), (iii)에 의해 $\varphi = T_Q$이고 $Q$는 가역이며 $AQ = QB$이다. 앞 문단에 의해 $B = Q^{-1}AQ$이므로 $B$는 $A$와 닮았다.

**(4)의 증명.** (i) 가군 항목의 (5)에 의해 $V_T$에서 $W_S$로의 동형사상은 $V$에서 $W$로의 동형사상이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)에 의해 $\dim_F V = \dim_F W$이다.

(ii) (1)에 의해 $V_T \cong F^n_{[T]_{\mathcal{B}}}$이고 $W_S \cong F^n_{[S]_{\mathcal{C}}}$이다. 가군 준동형의 (4)의 (iii)에 의해 $V_T \cong W_S$인 것은 정확히 $F^n_{[T]_{\mathcal{B}}} \cong F^n_{[S]_{\mathcal{C}}}$일 때이고, (3)에 의해 이것은 정확히 두 행렬이 닮았을 때이다.

(iii) [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $V = \{0_V\}$이고 $W = \{0_W\}$이다. $0_V$를 $0_W$로 보내는 함수는 전단사인 선형사상이고, $T(0_V) = 0_V$, $S(0_W) = 0_W$이므로 $T$와 $S$를 맞바꾼다. 가군 항목의 (5)에 의해 그것은 동형사상이다.

(iv) 가군 항목의 (3)의 (i)에 의해 $M = M_{\xi_M}$이고 $N = N_{\xi_N}$이다. (ii)와 (1)을 $V_T = M_{\xi_M}$, $W_S = N_{\xi_N}$에 쓴다.

**(5)의 증명.** [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (5)의 (iii)에 의해 호너 기저 $\mathcal{B} = b_1 + I, \dots, b_n + I$는 길이 $n$인 기저이다. 가군 항목의 (3)의 (ii)에 의해 $F[X]$-가군 $F[X]/I$는 $(F[X]/I)_{\mu_X}$이고, [[companion-matrix|체 위의 동반행렬]]의 (3)에 의해 $[\mu_X]_{\mathcal{B}} = C_f$이다. (1)을 $V = F[X]/I$, $T = \mu_X$에 쓰면 $C_{\mathcal{B}}$는 $F^n_{C_f}$에서 $F[X]/I$로의 동형사상이다. 기저 행렬의 (1)에 의해 $C_{\mathcal{B}}(e_n) = b_n + I$이고, 몫환의 기저의 (5)의 (i)에 의해 $b_n = 1$이다. 마지막 문장은 (3)과 가군 준동형의 (4)의 (iii)이다.
:::

## 예시와 반례

:::example[동반행렬 C_f와 diag(1, 2)가 정하는 두 가군의 동형]
$F = \mathbb{R}$이고 $f = X^2 - 3X + 2 = (X - 1)(X - 2)$라 합시다. $a_0 = 2$, $a_1 = -3$이므로
$$
\begin{aligned}
C_f &= \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}, \\
B &= \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}
\end{aligned}
$$
로 둡니다. $Q = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$이면
$$
C_f Q = \begin{pmatrix} 1 & 2 \\ 1 & 4 \end{pmatrix} = QB
$$
이고, $Q$의 역행렬은 $\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$입니다. (2)의 (iii)에 의해 $T_Q$는 $\mathbb{R}^2_B$에서 $\mathbb{R}^2_{C_f}$로의 동형사상이고, (3)에 의해 $C_f$와 $B$는 닮았습니다. $Q$의 두 열 $(1, 1)$, $(1, 2)$는 $C_f$의 고윳값 $1$, $2$에 속하는 고유벡터입니다. (5)와 함께 보면 $\mathbb{R}^2_B \cong \mathbb{R}^2_{C_f} \cong \mathbb{R}[X]/f\mathbb{R}[X]$입니다.
:::

:::counterexample[특성다항식과 최소다항식이 같아도 닮지 않은 4 × 4 행렬]
$F = \mathbb{R}$이고, $N_1 \in M_{4 \times 4}(\mathbb{R})$은 $(1, 2)$, $(3, 4)$ 성분만 $1$이고 나머지가 $0$인 행렬, $N_2$는 $(1, 2)$ 성분만 $1$이고 나머지가 $0$인 행렬이라 합시다. 둘 다 위삼각행렬이고 대각성분이 모두 $0$이므로 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 (4)에 의해 특성다항식은 둘 다 $X^4$입니다. $N_1^{\,2} = N_2^{\,2} = O$이고 두 행렬은 $cI_4$ 꼴이 아니므로 최소다항식도 둘 다 $X^2$입니다.

그러나 두 행렬은 닮지 않았습니다. (3)에 의해 $\mathbb{R}^4_{N_1}$에서 $\mathbb{R}^4_{N_2}$로의 동형사상 $\varphi$가 있는지 보면 됩니다. 그런 $\varphi$는 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (5)에 의해 $\varphi \circ T_{N_1} = T_{N_2} \circ \varphi$인 동형사상 $\mathbb{R}^4 \to \mathbb{R}^4$이므로, $T_{N_1}x = 0$이면 $T_{N_2}\varphi(x) = 0$이고 거꾸로도 그렇습니다. 그래서 $\varphi$는 $\operatorname{Ker} T_{N_1}$을 $\operatorname{Ker} T_{N_2}$ 위로 전단사로 보냅니다. $N_1x = (x_2, 0, x_4, 0)$이므로 $\operatorname{Ker} T_{N_1}$은 기저 $e_1$, $e_3$을 갖는 $2$차원 공간이고, $N_2x = (x_2, 0, 0, 0)$이므로 $\operatorname{Ker} T_{N_2}$는 기저 $e_1$, $e_3$, $e_4$를 갖는 $3$차원 공간입니다. 선형인 전단사는 차원을 지키므로 이런 $\varphi$는 없습니다.
:::

## 확인 질문

:::check[B = Q^{-1}AQ일 때 F^n_A에서 F^n_B로 가는 동형사상은 무엇인가?]
(3)에 의해 $T_Q$는 $F^n_B$에서 $F^n_A$로의 동형사상이므로, 그 역함수 $T_{Q^{-1}}$이 $F^n_A$에서 $F^n_B$로의 동형사상입니다([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2), [[module-homomorphism|가군 준동형]]의 (4)의 (i)). 실제로 $A = QBQ^{-1}$이므로 (2)의 (iii)을 $A$와 $B$의 자리를 바꾸어 $Q^{-1}$에 쓸 수도 있습니다.
:::

:::check[1 × 1 행렬 (a)와 (b)가 정하는 F[X]-가군이 동형인 것은 언제인가?]
(3)에 의해 두 행렬이 닮을 때입니다. $1 \times 1$ 행렬의 곱은 가환이므로 $q \ne 0$이면 $q^{-1}aq = a$이고, $(b) = (q)^{-1}(a)(q)$이면 $b = a$입니다. 그래서 정확히 $a = b$일 때 동형입니다.
:::
