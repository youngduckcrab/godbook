---
title: 정역 위의 가역행렬과 GLₙ
title_en: Invertible Matrices over an Integral Domain and GLₙ
aliases: [환 위의 가역행렬, 가환환 위의 가역행렬, 정역 위의 역행렬, 일반선형군 GL_n(R), invertible matrix over a commutative ring, invertible matrix over an integral domain, general linear group over a ring]
kind: theorem
field: linear-algebra
msc: ["15A09", "15B33"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 정사각행렬이 가역이라는 것을 정의하고 가역행렬 전체 GLₙ(R)가 곱으로 군이라는 것, 기본행렬의 곱이 가역이라는 것, 환 준동형으로 옮긴 역행렬을 보인다. 정역 D 위에서는 분수체로 옮겨 행렬식의 곱 공식, 한쪽 역이면 가역이라는 것, 가역행렬의 행렬식이 가역원이라는 것을 증명한다. 체와 실수, 정수 위에서는 이미 있는 가역의 뜻과 같다.
requires: [function, ring, field, integral-domain, ring-homomorphism, subring, group, binary-operation, field-of-fractions, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field, invertible-matrix-over-a-field, elementary-matrix-over-a-ring, invertible-matrix, general-linear-group, integer-matrix-inverse, ring-examples, matrix, determinant]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Matrices and Change of Basis 절의 Change of Basis 소절, Change of Basis Matrix(def-change-of-basis-matrix)와 그 뒤 remark, source/main.ptx:16121–16136; CoB and Identity(lem-cob-and-identity), source/main.ptx:16162–16181; Similar CoB Matrices(thm-similar-cob)의 증명, source/main.ptx:16221–16241; Similar Matrices(def-similar-matrices) 뒤 remark, source/main.ptx:16203–16207; Smith Normal Form 절의 thm-snf 와 remark 뒤 두 문단, source/main.ptx:17109–17117; Matrix GCDs in PIDs(lem-gcd-of-a-matrix-in-pid)의 증명, source/main.ptx:17213; Intro to Rings 장 Units, Zerodivisors, Integral Domains 절의 Matrices and Units(exe-matrices-and-units)와 그 뒤 remark, source/main.ptx:10569–10580; Group Basics 절의 Specific General Linear Groups(remark), source/main.ptx:1091–1096; Group Homomorphisms 절의 exe-more-group-homs, source/main.ptx:2595–2617"
    checked: original
    note: "출처의 연습문제 exe-matrices-and-units(10569–10573)는 체 F 위에서 M_n(F)^× = GL_n(F) 라고 적고, 그 뒤 remark(10575–10580)는 행렬환의 가역원을 invertible matrices 라 부른다고 적는다. 이 항목의 가역의 정의(AB = BA = I_n 인 B 가 있다)는 행렬환의 가역원이라는 것과 같은 뜻이다. lem-cob-and-identity(16162–16181)는 합성의 행렬이 행렬의 곱이라는 것을 [g ∘ f]_D^B = [g]_D^C · [f]_C^B 꼴로 진술하고, 증명은 합성 f ∘ g 의 행렬 [f ∘ g]_B^B 를 계산한다. 기저 변환 행렬 [id_V]_B^C 의 역행렬이 [id_V]_C^B 라는 것은 def-change-of-basis-matrix 뒤 remark(16134)가 thm-similar-cob 로 미루고, thm-similar-cob 의 증명(16230–16232)이 I = [id_V]_B^{B′} I [id_V]_{B′}^B 에서 P⁻¹ = [id_V]_{B′}^B 라고 적는다. Smith Normal Form 절의 thm-snf 와 remark 뒤 두 문단(17109–17117)은 기본행렬이 가역이고 가역행렬의 곱이 가역이라고 증명 없이 적고, lem-gcd-of-a-matrix-in-pid 의 증명(17213)은 전치해도 가역이라는 것을 이유 없이 쓴다. 출처의 exe-more-group-homs(2595–2617)는 det : GL_n(ℂ) → ℂ^× 가 군 준동형이라고 적어 복소수 위의 곱 공식을 쓴다. 출처는 가환환 위의 행렬식의 곱 공식, 한쪽 역만 있어도 가역이라는 것, 가역행렬의 행렬식이 가역원이라는 것을 진술하지 않는다(검색어 'determinant', '\\det', 'invertible matri', 'GL_', 'left inverse', 'right inverse' 로 원문 전체를 찾았다). 이 항목은 (4)–(6)을 분수체로 옮겨 체 위의 행렬식과 가역행렬의 정리로 증명한다. 출처는 기호 GL_n 을 체 F 위에서 쓰고(Specific General Linear Groups, 1091–1096, 그리고 exe-matrices-and-units), def-similar-matrices 뒤 remark(source/main.ptx:16203–16207)에서는 환 R 위의 GL_n(R) 를 정의 없이 쓴다. 이 항목은 GL_n(R) 를 단위원을 갖는 가환환 R 위에서 정의한다. R = ℝ 이면 일반선형군 GL_n(ℝ) 와 같다((7))."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인(존재 증명 통독)"
added: 2026-12-08
---

:::statement
$R$가 [[matrix-over-a-ring|환 위의 행렬]]의 뜻에서 단위원을 갖는 가환환이라 하자. $M_{m \times n}(R)$, 성분, 단위행렬 $I_n$, 성분마다 옮긴 행렬 $\varphi(A)$는 그 항목의 것이고, 행렬의 곱과 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 기본행렬과 기본행렬의 곱은 [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 것이다. 가역원과 $R^{\times}$는 [[field|가역원과 체]], 정역은 [[integral-domain|정역]]의 것이다. 아래에서 $n$은 자연수이다.

$A \in M_{n \times n}(R)$가 **가역**(invertible)인 것은 정확히 $AB = BA = I_n$인 $B \in M_{n \times n}(R)$가 있을 때이다. $R$ 위의 $n \times n$ 가역행렬 전체의 집합을 $GL_n(R)$로 쓴다.

다음이 성립한다. 아래에서 $A, B \in M_{n \times n}(R)$이다.

1. (역행렬과 군)
   - (i) $A$가 가역이면 $AB = BA = I_n$인 $B$는 하나뿐이다. 이것을 $A$의 **역행렬**이라 하고 $A^{-1}$로 쓴다.
   - (ii) $I_n$은 가역이고 $I_n^{-1} = I_n$이다. $A$가 가역이면 $A^{-1}$도 가역이고 $(A^{-1})^{-1} = A$이다. $A$와 $B$가 가역이면 $AB$도 가역이고 $(AB)^{-1} = B^{-1}A^{-1}$이다. $A$가 가역이면 $A^T$도 가역이고 $(A^T)^{-1} = (A^{-1})^T$이다.
   - (iii) $GL_n(R)$는 행렬의 곱에 대해 닫혀 있고, 곱을 $GL_n(R)$로 제한한 연산으로 [[group|군]]이다. 항등원은 $I_n$이고 $A$의 역원은 $A^{-1}$이다.
2. (기본행렬) $R$ 위의 $n \times n$ 기본행렬은 가역이고, 그 역행렬은 같은 꼴의 기본행렬이다. 곧 $P_{j,k}^{-1} = P_{j,k}$, $U_k(u)^{-1} = U_k(u^{-1})$, $R_{k,j}(c)^{-1} = R_{k,j}(-c)$이다. $E$가 $n \times n$ 기본행렬의 곱이면 $E \in GL_n(R)$이고 $E^{-1}$도 기본행렬의 곱이다.
3. (옮긴 행렬의 역) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $A$가 가역이면 $\varphi(A)$도 가역이고 $\varphi(A)^{-1} = \varphi(A^{-1})$이다.

(4)–(6)에서 $D$는 정역이고 $A, B \in M_{n \times n}(D)$이다.

4. (곱 공식) $\det(AB) = \det A \cdot \det B$이다.
5. (한쪽 역) $AB = I_n$이면 $BA = I_n$이다. 따라서 $A$는 가역이고 $B = A^{-1}$이다.
6. (행렬식) $A$가 가역이면 $\det A \in D^{\times}$이고 $\det(A^{-1}) = (\det A)^{-1}$이다. 특히 $E$가 $D$ 위의 $n \times n$ 기본행렬의 곱이면 $\det E \in D^{\times}$이다.
7. (체와 실수) $R$가 [[field|체]] $F$이면 $A \in M_{n \times n}(F)$가 가역인 것은 정확히 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 뜻에서 가역일 때이고, 두 역행렬 $A^{-1}$은 같다. $R = \mathbb{R}$이면 가역과 역행렬은 [[invertible-matrix|가역행렬과 역행렬]]의 것과 같고, 군 $GL_n(\mathbb{R})$는 [[general-linear-group|일반선형군]]의 군 $GL_n(\mathbb{R})$와 같다.
8. (정수) $A \in M_{n \times n}(\mathbb{Z})$라 하자. [[subring|부분환]]의 (4)에 의해 $\mathbb{Z}$는 $\mathbb{R}$의 부분환이고, $i : \mathbb{Z} \to \mathbb{R}$를 [[ring-homomorphism|환 준동형]]의 (7)의 (ii)의 포함 함수라 하자. 다음 세 조건은 서로 동치이다.
   - (ㄱ) $A \in GL_n(\mathbb{Z})$이다.
   - (ㄴ) $\det A = 1$이거나 $\det A = -1$이다.
   - (ㄷ) 실행렬 $i(A)$는 [[invertible-matrix|가역행렬과 역행렬]]의 뜻에서 가역이고 $i(A)^{-1}$의 성분은 모두 정수이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of the entry on matrices over a ring. $M_{m \times n}(R)$, entries, the identity matrix $I_n$, and the entrywise image $\varphi(A)$ are as in that entry; the product of matrices and the transpose $A^T$ are as in the entry on products and transposes of matrices over a ring, the determinant $\det$ as in the entry on determinants over a commutative ring, and elementary matrices and products of elementary matrices as in the entry on elementary matrices over a ring. Units and $R^{\times}$ are as in the entry on units and fields, and integral domains as in the entry on integral domains. Below, $n$ is a natural number.

$A \in M_{n \times n}(R)$ is **invertible** exactly when there is $B \in M_{n \times n}(R)$ with $AB = BA = I_n$. We write $GL_n(R)$ for the set of all $n \times n$ invertible matrices over $R$.

The following hold. Below, $A, B \in M_{n \times n}(R)$.

1. (Inverses and the group)
   - (i) If $A$ is invertible, there is only one $B$ with $AB = BA = I_n$. It is called the **inverse matrix** of $A$ and written $A^{-1}$.
   - (ii) $I_n$ is invertible and $I_n^{-1} = I_n$. If $A$ is invertible, then $A^{-1}$ is invertible and $(A^{-1})^{-1} = A$. If $A$ and $B$ are invertible, then $AB$ is invertible and $(AB)^{-1} = B^{-1}A^{-1}$. If $A$ is invertible, then $A^T$ is invertible and $(A^T)^{-1} = (A^{-1})^T$.
   - (iii) $GL_n(R)$ is closed under the product of matrices and is a group under the restriction of the product to $GL_n(R)$. Its identity is $I_n$ and the inverse of $A$ is $A^{-1}$.
2. (Elementary matrices) Every $n \times n$ elementary matrix over $R$ is invertible, and its inverse is an elementary matrix of the same form: $P_{j,k}^{-1} = P_{j,k}$, $U_k(u)^{-1} = U_k(u^{-1})$, and $R_{k,j}(c)^{-1} = R_{k,j}(-c)$. If $E$ is an $n \times n$ product of elementary matrices, then $E \in GL_n(R)$ and $E^{-1}$ is also a product of elementary matrices.
3. (Inverses of transferred matrices) Let $S$ be a commutative ring with identity and $\varphi : R \to S$ a ring homomorphism with $\varphi(1) = 1$. If $A$ is invertible, then $\varphi(A)$ is invertible and $\varphi(A)^{-1} = \varphi(A^{-1})$.

In (4)–(6), $D$ is an integral domain and $A, B \in M_{n \times n}(D)$.

4. (Product formula) $\det(AB) = \det A \cdot \det B$.
5. (One-sided inverse) If $AB = I_n$, then $BA = I_n$. Hence $A$ is invertible and $B = A^{-1}$.
6. (Determinant) If $A$ is invertible, then $\det A \in D^{\times}$ and $\det(A^{-1}) = (\det A)^{-1}$. In particular, if $E$ is an $n \times n$ product of elementary matrices over $D$, then $\det E \in D^{\times}$.
7. (Fields and real numbers) If $R$ is a field $F$, then $A \in M_{n \times n}(F)$ is invertible exactly when it is invertible in the sense of the entry on invertible matrices over a field, and the two inverse matrices $A^{-1}$ coincide. If $R = \mathbb{R}$, invertibility and inverse matrices are those of the entry on invertible matrices, and the group $GL_n(\mathbb{R})$ is the group $GL_n(\mathbb{R})$ of the entry on the general linear group.
8. (Integers) Let $A \in M_{n \times n}(\mathbb{Z})$. By (4) of the entry on subrings, $\mathbb{Z}$ is a subring of $\mathbb{R}$; let $i : \mathbb{Z} \to \mathbb{R}$ be the inclusion of (7)(ii) of the entry on ring homomorphisms. The following three conditions are equivalent.
   - (a) $A \in GL_n(\mathbb{Z})$.
   - (b) $\det A = 1$ or $\det A = -1$.
   - (c) The real matrix $i(A)$ is invertible in the sense of the entry on invertible matrices, and all entries of $i(A)^{-1}$ are integers.
:::

## 직관

가역의 정의는 실수 위와 글자 그대로 같습니다. 곱해서 단위행렬이 되는 짝이 양쪽에서 있으면 가역입니다. 달라지는 것은 그 짝의 성분도 $R$에 있어야 한다는 점입니다. 정수 성분의 $\begin{pmatrix} 2 \end{pmatrix}$는 실수 위에서는 가역이지만 그 역 $\begin{pmatrix} \tfrac{1}{2} \end{pmatrix}$의 성분이 정수가 아니므로 $\mathbb{Z}$ 위에서는 가역이 아닙니다. (8)은 정수 위에서 이 차이가 정확히 행렬식이 $\pm 1$인지로 갈린다는 것을 말합니다.

(1)–(3)은 곱의 결합법칙과 단위행렬만 쓰므로 어떤 가환환에서도 됩니다. (4)–(6)은 행렬식이 필요합니다. 체 위에서는 행렬식이 곱을 곱으로 보낸다는 것과 한쪽 역만 있어도 가역이라는 것이 이미 증명되어 있습니다. 정역 $D$는 분수체 $\operatorname{Frac} D$ 안에 단사인 환 준동형 $\iota_D$로 들어가므로, 등식을 $\operatorname{Frac} D$로 옮겨 체에서 확인한 뒤 단사성으로 되돌아옵니다. 성분마다 옮기는 것이 곱과 행렬식을 지키기 때문에 이 왕복이 됩니다.

(6)의 역, 곧 행렬식이 가역원이면 가역이라는 것은 이 항목에서 일반의 정역에 대해 증명하지 않습니다. 정수 위에서는 (8)이 실수 위의 [[integer-matrix-inverse|정수 성분의 역행렬]]을 거쳐 그것을 보여 줍니다.

## 증명

:::idea
(1)–(3)은 곱의 결합법칙과 단위행렬의 성질로 계산한다. (4)와 (5)는 분수체로 옮겨 체 위의 정리를 쓰고 $\iota_D$가 단사라는 것으로 돌아온다. (8)은 실수 위의 정수 성분 역행렬의 판정을 정수 위의 행렬로 되옮긴다.
:::

:::hint
$\iota_D(AB) = \iota_D(A)\iota_D(B)$와 $\det \iota_D(A) = \iota_D(\det A)$를 함께 쓴다.
:::

:::proof
행렬의 곱의 결합법칙, $I_n$과의 곱, 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3), (4), (5)로, 성분마다 옮긴 행렬은 [[matrix-over-a-ring|환 위의 행렬]]의 (6)과 환 위의 행렬의 곱과 전치의 (6)으로 계산한다.

**(1)의 증명.** (i) $AB = BA = I_n$이고 $AB' = B'A = I_n$이면 $B = BI_n = B(AB') = (BA)B' = I_nB' = B'$이다.

(ii) $I_nI_n = I_n$이다. $AA^{-1} = A^{-1}A = I_n$은 $A$가 $A^{-1}$의 짝이라는 것도 말하므로 (i)에 의해 $(A^{-1})^{-1} = A$이다. 결합법칙에 의해 $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I_n$이고 같은 방식으로 $(B^{-1}A^{-1})(AB) = I_n$이다. 환 위의 행렬의 곱과 전치의 (5)의 (iii), (i)에 의해 $A^T(A^{-1})^T = (A^{-1}A)^T = I_n^T = I_n$이고 $(A^{-1})^TA^T = (AA^{-1})^T = I_n$이다.

(iii) (ii)에 의해 $GL_n(R)$는 곱에 대해 닫혀 있으므로 곱을 $GL_n(R)$로 제한한 것은 $GL_n(R)$ 위의 [[binary-operation|이항연산]]이다. 결합법칙은 환 위의 행렬의 곱과 전치의 (3)이고, $I_n \in GL_n(R)$는 항등원이며, $A$의 역원으로 $A^{-1} \in GL_n(R)$가 있다.

**(2)의 증명.** [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 (4)에 의해 기본행렬 $G$와 같은 꼴의 $G'$이 $GG' = G'G = I_n$을 만족하므로 $G$는 가역이고 (1)의 (i)에 의해 $G^{-1} = G'$이다. 세 등식은 그 항목의 (4)의 세 등식이다. $E$가 기본행렬의 곱이면 그 항목의 (9)의 (iv)에 의해 $EE' = E'E = I_n$인 기본행렬의 곱 $E'$이 있으므로 $E$는 가역이고 $E^{-1} = E'$이다.

**(3)의 증명.** 환 위의 행렬의 곱과 전치의 (6)과 환 위의 행렬의 (6)의 (iii)에 의해 $\varphi(A)\varphi(A^{-1}) = \varphi(AA^{-1}) = \varphi(I_n) = I_n$이고 같은 방식으로 $\varphi(A^{-1})\varphi(A) = I_n$이다. (1)의 (i)을 $S$ 위에서 쓰면 된다.

(4)–(6)에서 $K = \operatorname{Frac} D$, $\iota = \iota_D$라 하자. [[field-of-fractions|분수체]]의 (4), (5)에 의해 $K$는 체이고 $\iota : D \to K$는 단사인 환 준동형이며 $\iota(1) = 1$이다.

**(4)의 증명.** [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)와 환 위의 행렬의 곱과 전치의 (6), [[determinant-over-a-field|체 위의 행렬식]]의 (3)에 의해
$$\begin{aligned} \iota(\det(AB)) &= \det \iota(AB) \\ &= \det\bigl(\iota(A)\iota(B)\bigr) \\ &= \det \iota(A) \cdot \det \iota(B) \\ &= \iota(\det A)\,\iota(\det B) \\ &= \iota(\det A \cdot \det B) \end{aligned}$$
이다. $\iota$는 단사이므로 $\det(AB) = \det A \cdot \det B$이다.

**(5)의 증명.** $\iota(A)\iota(B) = \iota(AB) = \iota(I_n) = I_n$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $\iota(A)$는 그 항목의 뜻에서 가역이고 $\iota(B) = \iota(A)^{-1}$이므로, 그 항목의 (1)에 의해 $\iota(B)\iota(A) = I_n$이다. 곧 $\iota(BA) = \iota(I_n)$이고, 환 위의 행렬의 (6)의 (iv)에 의해 $BA = I_n$이다. 나머지는 가역의 정의와 (1)의 (i)이다.

**(6)의 증명.** (4)와 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해 $\det A \cdot \det(A^{-1}) = \det(AA^{-1}) = \det I_n = 1$이다. $D$는 가환이므로 $\det(A^{-1}) \cdot \det A = 1$이기도 하고, 따라서 $\det A \in D^{\times}$이며 $(\det A)^{-1} = \det(A^{-1})$이다. 기본행렬의 곱은 (2)에 의해 가역이다.

**(7)의 증명.** $A$가 이 항목의 뜻에서 가역이면 $A^{-1}$은 왼쪽 역이자 오른쪽 역이므로 체 위의 가역행렬의 뜻에서 가역이다. 거꾸로 그 뜻에서 가역이면 그 항목의 (1)에 의해 $A^{-1}A = AA^{-1} = I_n$인 $A^{-1}$이 있으므로 이 항목의 뜻에서 가역이고, (1)의 (i)에 의해 두 역행렬은 같다. $R = \mathbb{R}$이면 체 위의 가역행렬의 (7)에 의해 가역과 역행렬은 [[invertible-matrix|가역행렬과 역행렬]]의 것과 같다. 환 위의 행렬의 (7)에 의해 $M_{n \times n}(\mathbb{R})$는 [[general-linear-group|일반선형군]]의 $M_{n \times n}$과 같은 집합이고, 환 위의 행렬의 곱과 전치의 (7)에 의해 곱도 같으므로 두 $GL_n(\mathbb{R})$는 같은 집합과 같은 연산으로 이루어진 같은 군이다.

**(8)의 증명.** $i$는 단사인 환 준동형이고 $i(1) = 1$이다. 환 위의 행렬의 (7)에 의해 $i(A)$는 [[matrix|행렬]]의 뜻의 행렬이고 그 성분 $i(a_{j,k}) = a_{j,k}$는 정수이다. 가환환 위의 행렬식의 (4), (5)에 의해 [[determinant|행렬식]]의 뜻으로 $\det i(A) = i(\det A) = \det A$이다.

(ㄱ)⇒(ㄴ): (6)에 의해 $\det A \in \mathbb{Z}^{\times}$이고, [[field|가역원과 체]]의 (2)의 (i)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$이다.

(ㄴ)⇒(ㄷ): $\det i(A) = \det A$가 $1$이거나 $-1$이므로 [[integer-matrix-inverse|정수 성분의 역행렬]]의 (4)에 의해 (ㄷ)이 성립한다.

(ㄷ)⇒(ㄱ): $C = i(A)^{-1}$의 성분이 모두 정수이므로, $(j, k)$ 성분이 $c_{j,k}$인 $B \in M_{n \times n}(\mathbb{Z})$가 있고 $i(B) = C$이다. $C$는 [[invertible-matrix|가역행렬과 역행렬]]의 뜻의 역행렬이므로 $i(A)C = Ci(A) = I_n$이다. 그러면 $i(AB) = i(A)i(B) = i(A)C = I_n = i(I_n)$이고 $i(BA) = Ci(A) = I_n = i(I_n)$이므로, 환 위의 행렬의 (6)의 (iv)에 의해 $AB = BA = I_n$이다.
:::

## 예시와 반례

:::example[정수 위의 2 × 2 가역행렬과 그 역]
$A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})$이면 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $\det A = 4 - 3 = 1$이다. $B = \begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$에 대하여
$$AB = \begin{pmatrix} 4 - 3 & -6 + 6 \\ 2 - 2 & -3 + 4 \end{pmatrix} = I_2$$
이므로 (5)에 의해 $A \in GL_2(\mathbb{Z})$이고 $A^{-1} = B$이다. (6)과 맞게 $\det B = 4 - 3 = 1 = (\det A)^{-1}$이다.
:::

:::example[법 6의 정수 위의 행렬]
$R = \mathbb{Z}_6$([[ring-examples|환의 예]]의 (3)의 환)이고 $A = \begin{pmatrix} [1] & [2] \\ [3] & [1] \end{pmatrix}$의 행렬식은 $[1] - [6] = [1]$이고, $B = \begin{pmatrix} [1] & [4] \\ [3] & [1] \end{pmatrix}$에 대하여 $AB$의 성분은 $[1 + 6]$, $[4 + 2]$, $[3 + 3]$, $[12 + 1]$, 곧 $[1]$, $[0]$, $[0]$, $[1]$이고, $BA$의 성분도 $[1 + 12]$, $[2 + 4]$, $[3 + 3]$, $[6 + 1]$, 곧 $[1]$, $[0]$, $[0]$, $[1]$이다. 따라서 $A \in GL_2(\mathbb{Z}_6)$이다. $\mathbb{Z}_6$은 정역이 아니므로 이 확인에는 (5)를 쓸 수 없어 두 곱을 모두 계산했다.
:::

:::counterexample[실수 위에서 가역이어도 정수 위에서는 가역이 아닐 수 있다]
$A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})$의 행렬식은 $2$이다. (8)에 의해 $A \notin GL_2(\mathbb{Z})$이다. 그러나 실행렬 $i(A)$에 $\begin{pmatrix} 1/2 & 0 \\ 0 & 1 \end{pmatrix}$를 어느 쪽에서 곱해도 $I_2$이므로 $i(A)$는 실수 위에서 가역이고, 그 역의 $(1, 1)$ 성분 $1/2$은 정수가 아니다. 가역인지는 행렬만이 아니라 성분을 어느 환에서 보느냐에 달려 있다.
:::

## 확인 질문

:::check[정역 D 위의 1 × 1 행렬 (a)가 가역인 것은 언제인가?]
$1 \times 1$ 행렬의 곱의 성분은 성분의 곱이므로 $\begin{pmatrix} a \end{pmatrix}\begin{pmatrix} b \end{pmatrix} = \begin{pmatrix} b \end{pmatrix}\begin{pmatrix} a \end{pmatrix} = I_1$인 것은 정확히 $ab = ba = 1$일 때입니다. 따라서 $\begin{pmatrix} a \end{pmatrix}$가 가역인 것은 정확히 $a \in D^{\times}$일 때이고, 이것은 정역이 아닌 가환환에서도 같습니다. (6)과 맞게 $\det \begin{pmatrix} a \end{pmatrix} = a$입니다.
:::

:::check[GL₂(ℤ)의 원소의 행렬식이 될 수 있는 정수는 무엇인가?]
(8)에 의해 $1$과 $-1$뿐입니다. 둘 다 실제로 나옵니다. $\det I_2 = 1$이고, [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 (7)에 의해 $\det P_{1,2} = -1$이며 (2)에 의해 $P_{1,2} \in GL_2(\mathbb{Z})$입니다.
:::
