---
title: 반대환과의 텐서곱에 의한 판정
title_en: A Criterion by the Tensor Product with the Opposite Algebra
aliases: [감싸는 대수, 포락 대수, 중심 단순 대수의 판정, 대수와 반대 대수의 텐서곱, enveloping algebra of an algebra, A tensor A^op]
kind: theorem
field: ring-theory
msc: ["16K20", "16H05"]
level: undergrad
summary: 유한차원 대수 A의 원소를 왼쪽과 오른쪽에서 곱하는 일을 모으면 A와 그 반대환의 텐서곱에서 A의 선형사상 전체로 가는 준동형이 된다. A가 중심 단순 대수인 것은 정확히 이것이 동형사상일 때이다. 이 조건은 행렬식 하나로 판정되므로, 스칼라를 확대한 대수가 중심 단순 대수이면 처음 대수도 그렇다는 것을 얻는다.
requires: [field, center-and-opposite-ring, tensor-product-of-algebras, base-change-of-an-algebra, central-simple-algebra, matrices-and-linear-maps-over-a-field, left-module, ring-homomorphism, matrix-in-bases-over-a-field, linear-maps-over-a-field, simple-ring, basis-extension-over-a-field, matrix-ring-over-a-ring, determinant-over-a-commutative-ring, determinant-over-a-field, quaternion]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Lemma 074I, brauer.tex:358–374"
    checked: original
    note: "출처는 중심 단순 대수 A 에서 A ⊗ A^op 가 행렬대수와 동형이라는 것을, 단순환에서 나가는 준동형이 단사라는 것과 차원으로 증명한다. (1)의 (가)에서 (나)로 가는 증명이 이것과 같다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "1절의 Basic definitions, p.4; 2절의 첫머리, p.6; Theorem 3.4, p.7; Proposition 3.8, Corollary 3.9, Corollary 3.11, Remark 3.12, p.8"
    checked: original
    note: "Theorem 3.4 는 A ⊗ A^op 가 행렬대수라는 것을 행렬대수로 분해되는 확대로 올려 증명한다. Proposition 3.8 은 텐서곱이 중심 단순 대수이면 두 인자도 그렇다는 것이고, Corollary 3.9 는 체를 확대해도 중심 단순 대수라는 성질이 같다는 것이다. (2)는 출처처럼 행렬식 하나가 0 이 아니라는 조건을 옮겨 증명한다. 2절의 첫머리는 스칼라를 알맞게 확대하면 행렬대수가 된다는 것이 중심 단순 대수라는 것과 같다고 적는다. 둘째 확인 질문과 같은 결론이다. ℂ 를 ℝ 위의 대수로 보는 반례는 Remark 3.12 에서 K = ℂ, F = ℝ 인 경우와 같은 대상이다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/Algebra/Azumaya/Basic.lean:41, :75, :87"
    checked: original
    note: "출처는 가환환 위에서 A ⊗ A^op 에서 A 의 자기준동형환으로 가는 준동형이 전단사인 대수(Azumaya 대수)를 다룬다. 이 항목은 체 위의 유한차원 대수만 다룬다."
  - ref: etingof-introduction-to-representation-theory
    loc: "2.5절, Example 2.14 의 2번, p.27"
    checked: original
    note: "출처는 위삼각행렬의 대수의 기약 표현과 근기를 구한다. 반례 '위삼각행렬의 대수'와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$가 유한차원 $k$-대수이며 $n = \dim_k A$라 하자. $A \ne \{0\}$이므로 $n \ge 1$이다. 반대환 $A^{\mathrm{op}}$와 $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것, 대수의 텐서곱은 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]], 스칼라 확대 $A_K$는 [[base-change-of-an-algebra|대수의 스칼라 확대]], 중심 단순 대수는 [[central-simple-algebra|중심 단순 대수]]의 것이다. $L(A, A)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, 합성을 곱셈으로 하고 $c$를 $c\,i_A$로 보내는 함수를 구조 사상으로 하는 $k$-대수로 본다([[left-module|왼쪽 가군]]의 (10)의 (ii)).

**두 쪽에서 곱하기.** 모든 $a, b, x \in A$에서
$$
\Lambda_A(a \otimes b)(x) = axb
$$
인 $k$-대수 준동형 $\Lambda_A : A \otimes_k A^{\mathrm{op}} \to L(A, A)$가 정확히 하나 있다(아래 증명에서 보인다). $axb$는 $A$의 곱이다.

다음이 성립한다.

1. (판정) 다음은 서로 동치이다.
   - (가) $A$는 $k$ 위의 중심 단순 대수이다.
   - (나) $\Lambda_A$는 동형사상이다.
   - (다) $\Lambda_A$는 단사이다.
   - (라) $\Lambda_A$는 전사이다.

   이때 $k$-대수로서 $A \otimes_k A^{\mathrm{op}} \cong M_{n \times n}(k)$이다.
2. (스칼라 확대로 판정하기) $K$가 체이고 $\eta : k \to K$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, $A$가 $k$ 위의 중심 단순 대수인 것은 정확히 $A_K$가 $K$ 위의 중심 단순 대수일 때이다.
3. (텐서곱의 인자) $B$도 유한차원 $k$-대수이면, $A \otimes_k B$가 $k$ 위의 중심 단순 대수인 것은 정확히 $A$와 $B$가 모두 $k$ 위의 중심 단순 대수일 때이다.
:::

:::english
Let $k$ be a field, $A$ a finite-dimensional $k$-algebra and $n = \dim_k A$. Since $A \ne \{0\}$, we have $n \ge 1$. The opposite ring $A^{\mathrm{op}}$ and conventions on $k$-algebras are those of the entry on the center and the opposite ring; tensor products of algebras, the base change $A_K$ and central simple algebras are those of the three preceding entries. The space $L(A, A)$ of linear maps is regarded as a $k$-algebra with composition as multiplication and with structure map sending $c$ to $c\,i_A$.

**Multiplying on both sides.** There is exactly one $k$-algebra homomorphism $\Lambda_A : A \otimes_k A^{\mathrm{op}} \to L(A, A)$ with
$$
\Lambda_A(a \otimes b)(x) = axb
$$
for all $a, b, x \in A$ (shown in the proof). Here $axb$ is a product in $A$.

The following hold.

1. (Criterion) The following are equivalent.
   - (가) $A$ is a central simple algebra over $k$.
   - (나) $\Lambda_A$ is an isomorphism.
   - (다) $\Lambda_A$ is injective.
   - (라) $\Lambda_A$ is surjective.

   In this case $A \otimes_k A^{\mathrm{op}} \cong M_{n \times n}(k)$ as $k$-algebras.
2. (Detection after base change) If $K$ is a field and $\eta : k \to K$ a ring homomorphism with $\eta(1) = 1$, then $A$ is a central simple algebra over $k$ exactly when $A_K$ is a central simple algebra over $K$.
3. (Factors of a tensor product) If $B$ is also a finite-dimensional $k$-algebra, then $A \otimes_k B$ is a central simple algebra over $k$ exactly when both $A$ and $B$ are central simple algebras over $k$.
:::

## 직관

$A$ 위의 선형사상 가운데 $x$를 $a_1xb_1 + \cdots + a_rxb_r$로 보내는 꼴은 얼마나 많을까요? $A$가 가환환이면 $x$를 $ax$로 보내는 것밖에 없습니다. $A = M_{m \times m}(k)$이면 모든 선형사상이 이 꼴입니다. $E_{i,p}xE_{q,j}$가 $x$의 $(p, q)$ 성분을 $(i, j)$ 자리로 옮기기 때문입니다. 이 항목의 판정은 중심 단순 대수가 바로 두 번째 경우의 성질을 가진 대수라는 것입니다.

(2)가 이 판정의 쓸모입니다. $A$의 양쪽 아이디얼과 $A_K$의 양쪽 아이디얼을 바로 견주기는 어렵습니다. $A_K$에는 $A$에서 오지 않은 아이디얼이 있을 수 있기 때문입니다. 그러나 $\Lambda_A$가 동형사상인지는 행렬식이 $0$이 아닌지로 정해지고, $0$이 아니라는 것은 체를 넓혀도 바뀌지 않습니다.

## 증명

:::idea
$A$가 중심 단순 대수이면 $A \otimes_k A^{\mathrm{op}}$는 단순환이므로 $\Lambda_A$가 단사이고, 양쪽의 차원이 $n^2$으로 같다. 거꾸로 $\Lambda_A$가 전사이면 양쪽 아이디얼은 모든 선형사상으로 보존되는 부분공간이고, 중심의 원소는 모든 선형사상과 교환한다.
:::

:::hint
$A$의 부분공간 $I$가 양쪽 아이디얼인 것은 $\Lambda_A$의 상에 속하는 모든 사상이 $I$를 $I$ 안으로 보낸다는 것과 같다.
:::

:::hint
(2)에서는 $a_1, \dots, a_n$을 $A$의 기저로 잡고, $a_i \otimes a_j$에서의 $\Lambda_A$의 값을 구조상수로 쓴다.
:::

:::proof
**$\Lambda_A$가 있다.** $a, b \in A$에 대하여 $\lambda_a(x) = ax$, $\rho_b(x) = xb$인 $\lambda_a, \rho_b \in L(A, A)$를 둔다. $a$를 $\lambda_a$로 보내는 함수는 $k$-대수 준동형 $A \to L(A, A)$이다. $\rho_b \circ \rho_{b'}$은 $x$를 $xb'b$로 보내고 $b'b$는 $A^{\mathrm{op}}$에서의 $b$와 $b'$의 곱이므로, $b$를 $\rho_b$로 보내는 함수는 $k$-대수 준동형 $A^{\mathrm{op}} \to L(A, A)$이다. $\lambda_a \circ \rho_b$와 $\rho_b \circ \lambda_a$는 둘 다 $x$를 $axb$로 보낸다. 체 위의 대수의 텐서곱의 (3)에 의해 $\Lambda_A(a \otimes b) = \lambda_a \circ \rho_b$인 $k$-대수 준동형 $\Lambda_A$가 정확히 하나 있다.

**1의 증명.** $A$의 기저 $\mathcal{B}$를 하나 잡으면 $T$를 $[T]_{\mathcal{B}}$로 보내는 함수는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (4)와 (2)에 의해 $k$-대수의 동형사상 $L(A, A) \to M_{n \times n}(k)$이다. 따라서 $\dim_k L(A, A) = n^2$이고, 체 위의 대수의 텐서곱의 (1)의 (iii)에 의해 $\dim_k(A \otimes_k A^{\mathrm{op}}) = n^2$이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 (나), (다), (라)는 서로 같고, 그때 $A \otimes_k A^{\mathrm{op}} \cong L(A, A) \cong M_{n \times n}(k)$이다.

(가)를 가정하자. [[central-simple-algebra|중심 단순 대수]]의 (2)의 (iii)과 (4)의 (iii)에 의해 $A \otimes_k A^{\mathrm{op}}$는 단순환이므로 [[simple-ring|단순환]]의 (4)에 의해 $\Lambda_A$는 단사이다. 곧 (다)이다.

(라)를 가정하자. $I \ne \{0\}$이 $A$의 양쪽 아이디얼이라 하고 $0$이 아닌 $y \in I$를 잡는다. $z \in A$이면 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)에 의해 $y$를 첫 항으로 하는 $A$의 기저가 있고, 첫 좌표가 $t$인 벡터를 $tz$로 보내는 $T \in L(A, A)$는 $Ty = z$를 만족한다. $T = \Lambda_A\bigl(\sum_l u_l \otimes v_l\bigr)$로 쓰면 $z = \sum_l u_lyv_l \in I$이다. 따라서 $I = A$이고 $A$는 단순환이다. 또 $z \in Z(A)$이면 $\lambda_z$는 모든 $\lambda_a \circ \rho_b$와 교환하므로 $L(A, A)$의 모든 원소와 교환한다. $M_{n \times n}(k)$의 중심은 $kI_n$이므로([[matrix-ring-over-a-ring|환 위의 행렬환]]의 (3)) $\lambda_z = c\,i_A$인 $c \in k$가 있고, $z = \lambda_z(1) = c$이다. 그러므로 $Z(A) = k$이고 (가)가 성립한다.

**2의 증명.** $\mathcal{B} = a_1, \dots, a_n$을 $A$의 기저라 하고 $c_{i,j,l}$을 그 구조상수라 하자. $a_ia_pa_j = \sum_{q=1}^{n} d_{i,j,p,q}\,a_q$로 쓰면
$$
d_{i,j,p,q} = \sum_{l=1}^{n} c_{i,p,l}\,c_{l,j,q}
$$
이다. $a_i \otimes a_j$ 전체를 $A \otimes_k A^{\mathrm{op}}$의 텐서 기저로 놓고, $L(A, A)$에는 $[T]_{\mathcal{B}} = E_{q,p}$인 $T$ 전체를 기저로 놓는다. $\Lambda_A(a_i \otimes a_j)$를 $L(A, A)$의 이 기저로 쓴 계수는 $d_{i,j,p,q}$이다. 그러므로 이 두 기저에 관한 $\Lambda_A$의 행렬 $P \in M_{n^2 \times n^2}(k)$의 성분은 $d_{i,j,p,q}$들이다. 대수의 스칼라 확대의 (1)의 (i)에 의해 $1 \otimes a_1, \dots, 1 \otimes a_n$은 $A_K$의 기저이고 구조상수가 $\eta(c_{i,j,l})$이므로, 같은 방법으로 만든 $\Lambda_{A_K}$의 행렬은 성분마다 옮긴 $\eta(P)$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해 $\det \eta(P) = \eta(\det P)$이고 $\eta$는 단사이므로, $\det \eta(P) \ne 0$인 것은 정확히 $\det P \ne 0$일 때이다. 체 위의 기저에 관한 행렬과 닮음의 (5)와 [[determinant-over-a-field|체 위의 행렬식]]의 (4)에 의해 $\Lambda_A$가 동형사상인 것은 정확히 $\Lambda_{A_K}$가 동형사상일 때이고, (1)을 $A$와 $A_K$에 쓰면 된다.

**3의 증명.** 둘 다 중심 단순 대수이면 중심 단순 대수의 (4)의 (iii)이다. 거꾸로 $A \otimes_k B$가 중심 단순 대수라 하자. $I$가 $A$의 양쪽 아이디얼이면 체 위의 대수의 텐서곱의 (4)의 (v)에 의해 $I \otimes_k B$는 $A \otimes_k B$의 양쪽 아이디얼이므로 $\{0\}$이거나 $A \otimes_k B$이다. 그 차원은 $\dim_k I \cdot \dim_k B$이고 $\dim_k B \ge 1$이므로 $\dim_k I$는 $0$이거나 $\dim_k A$이다. 따라서 $I = \{0\}$이거나 $I = A$이고 $A$는 단순환이다. 체 위의 대수의 텐서곱의 (7)에 의해 $Z(A) \otimes_k Z(B) = Z(A \otimes_k B)$는 $1$차원이므로 $\dim_k Z(A) \cdot \dim_k Z(B) = 1$이고 $Z(A) = k$이다. $B$에 대해서도 같다.
:::

## 예시와 반례

:::example[$\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H} \cong M_{4 \times 4}(\mathbb{R})$]
[[quaternion|사원수]] 전체 $\mathbf{H}$는 $\mathbb{R}$ 위의 $4$차원 중심 단순 대수이므로 (1)에 의해 $\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H}^{\mathrm{op}} \cong M_{4 \times 4}(\mathbb{R})$입니다. 켤레를 취하는 함수는 덧셈과 실수배를 보존하고 $(pq)^* = q^*p^*$이므로 $\mathbb{R}$-대수의 동형사상 $\mathbf{H} \to \mathbf{H}^{\mathrm{op}}$입니다. 따라서 $\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H} \cong M_{4 \times 4}(\mathbb{R})$입니다. 이 동형사상은 $p \otimes q$를 $x$에서의 값이 $pxq^*$인 사상의 행렬로 보냅니다. 나눗셈대수 둘을 텐서곱하면 행렬대수가 됩니다.
:::

:::counterexample[$\mathbb{C}$를 $\mathbb{R}$ 위의 대수로 볼 때]
$A = \mathbb{C}$, $k = \mathbb{R}$이면 $axb = abx$이므로 $\Lambda_A$의 상은 $x$를 $cx$($c \in \mathbb{C}$)로 보내는 사상 전체이고 $\mathbb{R}$ 위에서 $2$차원입니다. $L(\mathbb{C}, \mathbb{C})$는 $4$차원이므로 $\Lambda_A$는 전사가 아닙니다. 켤레를 취하는 사상이 상에 속하지 않습니다. $\mathbb{C}$는 단순환이지만 중심이 $\mathbb{R}$보다 큽니다.
:::

:::counterexample[위삼각행렬의 대수]
$A$가 $k$ 위의 $2 \times 2$ 위삼각행렬 전체이면 중심은 $kI_2$이지만 $A$는 단순환이 아닙니다. 모든 위삼각행렬 $x$에서 $E_{1,2}\,x\,E_{1,2} = x_{2,1}E_{1,2} = O$이므로 $E_{1,2} \otimes E_{1,2}$는 $0$이 아니지만 $\Lambda_A$로 $0$이 됩니다.
:::

## 확인 질문

:::check[$A = k \times k$일 때 $\Lambda_A$의 핵에서 $0$이 아닌 원소를 찾을 수 있는가?]
$e = (1, 0)$, $e' = (0, 1)$이라 하면 모든 $x \in A$에서 $exe' = 0$이므로 $e \otimes e'$이 핵에 속합니다. 상은 $x$를 $cx$로 보내는 사상 전체로 $2$차원이고 $A \otimes_k A^{\mathrm{op}}$는 $4$차원이므로 핵은 $2$차원입니다.
:::

:::check[$k$ 위의 유한차원 대수 $A$에 대하여 $A_K \cong M_{d \times d}(K)$인 체 $K$와 $\eta : k \to K$가 있으면 $A$는 중심 단순 대수인가?]
그렇습니다. $M_{d \times d}(K)$는 $K$ 위의 중심 단순 대수이므로 (2)에 의해 $A$는 $k$ 위의 중심 단순 대수입니다. $K$가 $\eta(k)$의 유한 확대가 아니어도 됩니다.
:::
