---
title: 체 위의 이차형식
title_en: Quadratic Forms over a Field
aliases: [이차형식, 이차형식의 대칭행렬, 이차형식의 대칭 쌍선형 범함수, quadratic form, symmetric bilinear form, Gram matrix, polar form]
kind: definition
field: linear-algebra
msc: ["11E04", "15A63"]
level: undergrad
summary: 표수가 2 가 아닌 체 위의 유한차원 벡터공간에서 쌍선형 범함수 하나의 두 자리에 같은 벡터를 넣어 얻는 함수를 이차형식이라 한다. 이차형식마다 그것을 주는 대칭 쌍선형 범함수가 하나뿐이고, 기저를 정하면 대칭행렬 하나로 나타난다. 실수의 경우에는 앞에서 정한 이차형식과 같다.
proof: full
requires: [dimension-over-a-field, function, field, characteristic-of-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, bilinear-map-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, finite-products-in-a-commutative-ring, adding-or-removing-an-element, quadratic-form, self-adjoint-map]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.1절 Quadratic Spaces and Modules, 1.1.1소절 Quadratic Spaces, Definition 1.1, Remark 1.2, Definition 1.3, p.1–2; Remark 1.4 의 a), p.2; 1.1.2소절 Quadratic Modules, Remark 1.8 의 b), p.3; Example 1.9 의 c), Lemma 1.12, p.4; Remark 1.15, p.5; 7.1절 Quaternion Algebras and Brauer group, Lemma 7.3, Definition 7.4, Remark 7.5 의 b), p.84"
    checked: original
    note: "출처는 이차형식을 q(ax) = a²q(x) 이고 q(x + y) − q(x) − q(y) 가 대칭 쌍선형 범함수인 함수로 정의한다(Definition 1.1). 이 항목은 어떤 쌍선형 범함수 β 로 q(x) = β(x, x) 인 함수로 정의한다. Lemma 1.12 의 b)와 Remark 1.2 에서 두 정의가 표수가 2 가 아닌 체 위에서 같은 함수들을 준다. 출처의 b(x, y) = q(x + y) − q(x) − q(y) 는 이 항목의 b_q 의 2배이고, 이 항목의 b_q 는 출처의 B 이다. (4)의 대칭행렬은 Definition 1.3 의 b)의 B 에 관한 Gram matrix 이고, (4)의 (ii)는 Remark 1.4 의 a)의 식이다. (2)의 q(x + y) 의 식과, 대칭 쌍선형 형식 B 마다 B(x, x) 가 이차형식이라는 것은 Remark 1.8 의 b)에 있다. (5)의 (i)은 Remark 1.15 의 b)와 겹친다. Lemma 1.12 의 a)는 이차형식이 b 로 하나로 정해진다는 것으로 확인 질문 '$q$와 $r$이 $V$ 위의 이차형식이고 모든 $x, y$에서 $b_q(x, y) = b_r(x, y)$이면 $q = r$인가?' 와 같은 내용이고, b)는 대칭이 아닌 β 로 만든 q 의 b 가 β(x, y) + β(y, x) 라는 것으로 (5)의 (ii)의 대칭행렬과 겹친다. 반례 '원소 둘인 체에서 두 쌍선형 범함수의 차이' 와 같은 현상을 Example 1.9 의 c)가 다른 식으로 보인다. 예시 '대각합이 0 인 행렬의 공간' 의 이차형식은 Lemma 7.3 과 Definition 7.4 의 norm 을 대각합이 0 인 2 × 2 행렬에서 본 것이고, 그 norm 이 행렬식이라는 것은 Remark 7.5 의 b)에 있다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2절 Background, Hilbert symbols and Dimension 2, p.4–5"
    checked: original
    note: "출처는 기저를 정하고 행렬 A 로 v 를 vᵀAv 로 보내는 함수를 이차형식이라 하고, 표수가 2 가 아니면 A 를 2⁻¹(A + Aᵀ) 로 바꾸어 대칭행렬로 잡을 수 있다고 적는다((5)의 (ii)). 이차형식에서 대칭 쌍선형 범함수를 얻는 식은 (1)의 식과 같다."
  - ref: mathlib4-quadratic-forms
    loc: "polar, polar_add, polar_smul, LinearAlgebra/QuadraticForm/Basic.lean:95–100, 107–109, 114–115; polar_toQuadraticMap, associated_apply, associated_eq_self_apply, exists_quadraticMap_ne_zero, 같은 파일 772–774, 875–876, 924–927, 953–958"
    checked: original
    note: "polar 은 q(x + y) − q(x) − q(y) 이고 이 항목의 b_q 의 2배이다. polar_add 와 polar_smul 은 이차형식의 합과 스칼라배에서 이 식이 어떻게 되는지를 적은 것으로 (6)의 (ii)에 해당한다. associated_apply 는 (1)의 b_q 의 식이고 associated_eq_self_apply 는 b_q(x, x) = q(x) 이다. polar_toQuadraticMap 은 쌍선형 형식 B 로 만든 이차형식에서 이 식이 B(x, y) + B(y, x) 라는 것이다((5)의 (ii)). exists_quadraticMap_ne_zero 는 (3)의 둘째 문장이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "7장 Bilinear and quadratic forms, 1절 Main definition, 소절 1.2 Quadratic forms on Rⁿ, p.198; 소절 1.3 의 Lemma 1.2, p.199"
    checked: original
    note: "출처는 실수에서 이차형식을 쌍선형 형식 L 의 L(x, x) 로 정의하고, 같은 이차형식을 주는 행렬은 여럿이지만 대칭행렬은 하나라고 적는다((5)의 (i)의 실수의 경우). x₁² + x₂² − 4x₁x₂ 를 주는 행렬을 셋 들어 보이는 것은 직관의 4x₁x₂ 를 나누는 이야기와 같은 발상이다. 예시 '변수가 둘인 식의 대칭행렬' 은 출처가 x₁² + 3x₂² + 5x₃² + 4x₁x₂ − 16x₁x₃ + 7x₂x₃ 에서 하는 것과 같은 계산이다. Lemma 1.2 의 2.는 b_q(x, y) 를 q(x + y) − q(x − y) 의 4분의 1로 얻는 식으로, (1)의 식과 다른 꼴이다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms 절, Definition quadratic_form 과 그 뒤의 본문, blueprint/src/quadratic_forms.tex:6–16"
    checked: original
    note: "출처는 f(ax) = a²f(x) 이고 f(x + y) − f(x) − f(y) 가 쌍선형인 함수로 이차형식을 정의하고, 그 절반을 이차형식에 딸린 쌍선형사상으로 쓴다. 이것이 이 항목의 b_q 이다."
  - ref: chebolu-et-al-witt-cancellation
    loc: "1절 Introduction, p.2; 3절 Witt Cancellation: geometric approach, p.5"
    checked: original
    note: "출처는 2차 동차다항식의 계수 a_ij 를 a_ij 와 a_ji 의 평균으로 바꾸어 대칭행렬로 적는다((5)의 (ii)). p.5 는 q(v) = B(v, v) 와, q 에서 B 를 되찾는 (1)의 식을 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $V$는 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이다. $V = \{0_V\}$여도 된다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $F$의 원소 $1 + 1$을 $2$로 쓴다. 표수가 $2$가 아니므로 $2 \ne 0$이고 역원 $2^{-1} \in F$가 있다. 쌍선형 범함수는 [[bilinear-map-over-a-field|쌍선형사상]]의 것, $F^n$과 $M_{n \times n}(F)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것, 전치 $A^T$와 곱 $Ax$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, 거듭제곱 $c^2 = cc$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**이차형식.** [[function|함수]] $q : V \to F$가 $V$ 위의 **이차형식**(quadratic form)인 것은 정확히 쌍선형 범함수 $\beta : V \times V \to F$가 있어 모든 $x \in V$에서 $q(x) = \beta(x, x)$일 때이다.

**대칭.** 쌍선형 범함수 $\beta : V \times V \to F$가 **대칭**인 것은 정확히 모든 $x, y \in V$에서 $\beta(x, y) = \beta(y, x)$일 때이다. $A \in M_{n \times n}(F)$가 **대칭행렬**인 것은 정확히 $A^T = A$일 때이다.

다음이 성립한다. $q$와 $r$은 $V$ 위의 이차형식이고, $x, y \in V$, $c, d \in F$이다.

1. (대칭 쌍선형 범함수) 모든 $x$에서 $b(x, x) = q(x)$인 대칭 쌍선형 범함수 $b : V \times V \to F$가 정확히 하나 있다. 이것을 **$q$의 대칭 쌍선형 범함수**라 하고 $b_q$로 쓴다. 그 값은
   $$
   \begin{aligned}
   &b_q(x, y) \\
   &= 2^{-1}\bigl(q(x + y) - q(x) - q(y)\bigr)
   \end{aligned}
   $$
   이다.
2. (계산) $q(0_V) = 0$, $q(cx) = c^2 q(x)$이고
   $$
   \begin{aligned}
   &q(cx + dy) \\
   &= c^2 q(x) + 2cd\, b_q(x, y) \\
   &\quad + d^2 q(y)
   \end{aligned}
   $$
   이다. 특히 $q(x + y) = q(x) + 2b_q(x, y) + q(y)$이고, $q(x + y) + q(x - y) = 2q(x) + 2q(y)$이다.
3. (영함수) $q$의 모든 값이 $0$인 것은 정확히 $b_q$의 모든 값이 $0$일 때이다. 따라서 $b_q(x, y) \ne 0$인 $x$, $y$가 있으면 $q(v) \ne 0$인 $v \in V$가 있다.
4. (행렬) $\dim_F V = n \ge 1$이고 $\mathcal{B} = v_1, \dots, v_n$이 $V$의 [[basis-over-a-field|기저]]라 하자. $(j, k)$ 성분이 $b_q(v_j, v_k)$인 $A \in M_{n \times n}(F)$를 **$\mathcal{B}$에 관한 $q$의 대칭행렬**이라 한다.
   - (i) $A$는 대칭행렬이다.
   - (ii) 모든 $x, y \in F^n$에서
     $$
     \begin{aligned}
     &b_q\Bigl(\sum_{j=1}^{n} x_j v_j,\ \sum_{k=1}^{n} y_k v_k\Bigr) \\
     &\quad = \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k}\, x_j y_k \\
     &\quad = \sum_{j=1}^{n} x_j (Ay)_j
     \end{aligned}
     $$
     이다. 특히 $q\bigl(\sum_{k=1}^{n} x_k v_k\bigr) = \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k}\, x_j x_k$이다.
   - (iii) 대칭행렬 $B \in M_{n \times n}(F)$마다, $\mathcal{B}$에 관한 대칭행렬이 $B$인 $V$ 위의 이차형식이 정확히 하나 있다.
5. ($F^n$ 위의 이차형식) $n$이 자연수이고 $M \in M_{n \times n}(F)$라 하자. $x \in F^n$에서의 값이
   $$
   q_M(x) = \sum_{j=1}^{n} \sum_{k=1}^{n} m_{j,k}\, x_j x_k
   $$
   인 함수를 $q_M : F^n \to F$로 쓴다.
   - (i) $M$이 대칭행렬이면 $q_M$은 표준기저 $e_1, \dots, e_n$에 관한 대칭행렬이 $M$인 이차형식이다. $F^n$ 위의 모든 이차형식 $q$에 대하여 $q = q_A$인 대칭행렬 $A \in M_{n \times n}(F)$가 정확히 하나 있다.
   - (ii) $M$이 대칭행렬이 아니어도 $q_M$은 이차형식이고, 표준기저에 관한 대칭행렬은 $2^{-1}(M + M^T)$이다.
6. (새 이차형식 만들기)
   - (i) $W$가 $V$의 [[span-and-independence-over-a-field|부분공간]]이면 $q$를 $W$로 [[adding-or-removing-an-element|제한]]한 $q|_W$는 $W$ 위의 이차형식이고, 모든 $x, y \in W$에서 $b_{q|_W}(x, y) = b_q(x, y)$이다.
   - (ii) $x$에서의 값이 $q(x) + r(x)$인 함수 $q + r$과 $c\,q(x)$인 함수 $cq$는 $V$ 위의 이차형식이다. $b_{q + r}(x, y) = b_q(x, y) + b_r(x, y)$이고 $b_{cq}(x, y) = c\,b_q(x, y)$이다. (4)의 기저에 관한 $cq$의 대칭행렬은 $cA$이다.
   - (iii) $U$가 $F$ 위의 유한차원 벡터공간이고 $T : U \to V$가 [[linear-maps-over-a-field|선형사상]]이면 $q \circ T$는 $U$ 위의 이차형식이고, 모든 $u, u' \in U$에서 $b_{q \circ T}(u, u') = b_q(Tu, Tu')$이다.
7. (실수의 경우) $F = \mathbb{R}$이고 $V = \mathbb{R}^n$이라 하자. 함수 $q : \mathbb{R}^n \to \mathbb{R}$가 이 항목의 뜻에서 이차형식인 것은 정확히 [[quadratic-form|쌍선형 형식과 이차형식]]의 뜻에서 이차형식일 때이다. 실수의 대칭행렬 $A$에 대하여 (5)의 $q_A$는 그 항목의 $q_A$와 같고, $b_{q_A}$는 그 항목의 $L_A$와 같다. 따라서 (5)의 (i)이 주는 대칭행렬은 그 항목의 (4)의 (ii)가 주는 대칭행렬과 같다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$ and let $V$ be a finite-dimensional vector space over $F$; $V = \{0_V\}$ is allowed. The element $1 + 1$ of $F$ is written $2$. Since the characteristic is not $2$, we have $2 \ne 0$ and there is an inverse $2^{-1} \in F$.

**Quadratic forms.** A function $q : V \to F$ is a **quadratic form** on $V$ if and only if there is a bilinear functional $\beta : V \times V \to F$ with $q(x) = \beta(x, x)$ for all $x \in V$.

**Symmetry.** A bilinear functional $\beta : V \times V \to F$ is **symmetric** if and only if $\beta(x, y) = \beta(y, x)$ for all $x, y \in V$. A matrix $A \in M_{n \times n}(F)$ is a **symmetric matrix** if and only if $A^T = A$.

The following hold. Here $q$ and $r$ are quadratic forms on $V$, $x, y \in V$ and $c, d \in F$.

1. (Symmetric bilinear functional) There is exactly one symmetric bilinear functional $b : V \times V \to F$ with $b(x, x) = q(x)$ for all $x$. It is called the **symmetric bilinear functional of $q$** and written $b_q$. Its values are
   $$
   \begin{aligned}
   &b_q(x, y) \\
   &= 2^{-1}\bigl(q(x + y) - q(x) - q(y)\bigr).
   \end{aligned}
   $$
2. (Computation) We have $q(0_V) = 0$, $q(cx) = c^2 q(x)$ and
   $$
   \begin{aligned}
   &q(cx + dy) \\
   &= c^2 q(x) + 2cd\, b_q(x, y) \\
   &\quad + d^2 q(y).
   \end{aligned}
   $$
   In particular $q(x + y) = q(x) + 2b_q(x, y) + q(y)$ and $q(x + y) + q(x - y) = 2q(x) + 2q(y)$.
3. (Zero function) All values of $q$ are $0$ if and only if all values of $b_q$ are $0$. Hence if $b_q(x, y) \ne 0$ for some $x$, $y$, then $q(v) \ne 0$ for some $v \in V$.
4. (Matrix) Let $\dim_F V = n \ge 1$ and let $\mathcal{B} = v_1, \dots, v_n$ be a basis of $V$. The matrix $A \in M_{n \times n}(F)$ whose $(j, k)$ entry is $b_q(v_j, v_k)$ is called the **symmetric matrix of $q$ with respect to $\mathcal{B}$**.
   - (i) $A$ is a symmetric matrix.
   - (ii) For all $x, y \in F^n$,
     $$
     \begin{aligned}
     &b_q\Bigl(\sum_{j=1}^{n} x_j v_j,\ \sum_{k=1}^{n} y_k v_k\Bigr) \\
     &\quad = \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k}\, x_j y_k \\
     &\quad = \sum_{j=1}^{n} x_j (Ay)_j.
     \end{aligned}
     $$
     In particular $q\bigl(\sum_{k=1}^{n} x_k v_k\bigr) = \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k}\, x_j x_k$.
   - (iii) For each symmetric matrix $B \in M_{n \times n}(F)$ there is exactly one quadratic form on $V$ whose symmetric matrix with respect to $\mathcal{B}$ is $B$.
5. (Quadratic forms on $F^n$) Let $n$ be a natural number and $M \in M_{n \times n}(F)$. Write $q_M : F^n \to F$ for the function whose value at $x \in F^n$ is
   $$
   q_M(x) = \sum_{j=1}^{n} \sum_{k=1}^{n} m_{j,k}\, x_j x_k.
   $$
   - (i) If $M$ is symmetric, then $q_M$ is the quadratic form whose symmetric matrix with respect to the standard basis $e_1, \dots, e_n$ is $M$. For every quadratic form $q$ on $F^n$ there is exactly one symmetric matrix $A \in M_{n \times n}(F)$ with $q = q_A$.
   - (ii) Even if $M$ is not symmetric, $q_M$ is a quadratic form, and its symmetric matrix with respect to the standard basis is $2^{-1}(M + M^T)$.
6. (Making new quadratic forms)
   - (i) If $W$ is a subspace of $V$, then the restriction $q|_W$ of $q$ to $W$ is a quadratic form on $W$, and $b_{q|_W}(x, y) = b_q(x, y)$ for all $x, y \in W$.
   - (ii) The function $q + r$ with value $q(x) + r(x)$ at $x$ and the function $cq$ with value $c\,q(x)$ are quadratic forms on $V$. We have $b_{q + r}(x, y) = b_q(x, y) + b_r(x, y)$ and $b_{cq}(x, y) = c\,b_q(x, y)$. The symmetric matrix of $cq$ with respect to the basis in (4) is $cA$.
   - (iii) If $U$ is a finite-dimensional vector space over $F$ and $T : U \to V$ is a linear map, then $q \circ T$ is a quadratic form on $U$, and $b_{q \circ T}(u, u') = b_q(Tu, Tu')$ for all $u, u' \in U$.
7. (Real case) Let $F = \mathbb{R}$ and $V = \mathbb{R}^n$. A function $q : \mathbb{R}^n \to \mathbb{R}$ is a quadratic form in the sense of this entry if and only if it is a quadratic form in the sense of the entry on real bilinear and quadratic forms. For a real symmetric matrix $A$, the form $q_A$ of (5) equals the $q_A$ of that entry, and $b_{q_A}$ equals its $L_A$. Hence the symmetric matrix given by (5)(i) is the one given by (4)(ii) of that entry.
:::

## 직관

$3x_1^2 + 4x_1x_2 - x_2^2$처럼 모든 항의 차수가 $2$인 식이 이차형식의 본보기입니다. 이런 식은 두 벡터를 받는 곱셈 $\beta(x, y)$에 같은 벡터를 두 번 넣은 것으로 볼 수 있습니다. 수 $c$의 제곱이 $c$와 $c$의 곱인 것과 같습니다.

같은 식을 주는 곱셈은 여럿입니다. $4x_1x_2$를 $4x_1y_2$에서 얻어도 되고 $x_1y_2 + 3x_2y_1$에서 얻어도 됩니다. 둘로 똑같이 나누어 $2x_1y_2 + 2x_2y_1$로 잡으면 두 자리의 구별이 없어지고, 그런 선택은 하나뿐입니다. 이것이 (1)이고, 반으로 나누는 데 $2^{-1}$이 필요합니다. 그래서 표수가 $2$인 체를 뺍니다.

(1)의 식은 $(s + t)^2 - s^2 - t^2 = 2st$와 같은 꼴입니다. 제곱을 할 줄 알면 곱을 되찾을 수 있듯이, $q$의 값만 알면 $b_q$를 되찾습니다. 그래서 이차형식에 관한 물음을 쌍선형 범함수의 물음으로, 다시 대칭행렬의 물음으로 옮길 수 있습니다.

## 증명

:::proof
(1)–(6)에서 $\beta$는 모든 $x$에서 $q(x) = \beta(x, x)$인 쌍선형 범함수이다. $2 = 1 + 1 = 2 \cdot 1$이고, 표수가 $2$가 아니면 [[characteristic-of-a-ring|환의 표수]]의 (1)과 (2)에 의해 $2 \cdot 1 \ne 0$이다. 실제로 $2 \cdot 1 = 0$이면 표수가 $2$를 나누므로 $0$이 아니고, 그러면 표수는 $2$ 이상이므로 $2$이다. "쌍선형의 ($n$)"은 [[bilinear-map-over-a-field|쌍선형사상]]의 번호이다.

**(1)** $(x, y)$에서의 값이 $\beta(y, x)$인 함수를 $\beta'$이라 하자. $\beta$의 네 조건에서 두 자리를 바꾸어 읽으면 $\beta'$의 네 조건이므로 $\beta'$은 쌍선형 범함수이다. 쌍선형의 (1)에 의해 $b = 2^{-1}(\beta + \beta')$은 쌍선형 범함수이다. $b(x, y) = 2^{-1}(\beta(x, y) + \beta(y, x))$이므로 $b$는 대칭이고, $b(x, x) = 2^{-1}(2\beta(x, x)) = q(x)$이다.

이제 $b$가 모든 $x$에서 $b(x, x) = q(x)$인 아무 대칭 쌍선형 범함수라 하자. 네 조건으로 전개하면
$$
\begin{aligned}
q(x + y) &= b(x, x) + b(x, y) \\
&\quad + b(y, x) + b(y, y) \\
&= q(x) + 2b(x, y) + q(y)
\end{aligned}
$$
이므로 $b(x, y) = 2^{-1}(q(x + y) - q(x) - q(y))$이다. 오른쪽은 $q$로 정해지므로 $b$는 하나뿐이다.

**(2)** 쌍선형의 (2)에 의해 $q(0_V) = b_q(0_V, 0_V) = 0$이다. $q(cx) = b_q(cx, cx) = c\,b_q(x, cx) = c^2 q(x)$이다. 따라서 (1)의 전개를 $cx$와 $dy$에 쓰면 $q(cx + dy) = c^2 q(x) + 2b_q(cx, dy) + d^2 q(y)$이고 $b_q(cx, dy) = cd\,b_q(x, y)$이다. $c = 1$, $d = 1$로 둔 것이 둘째 식이고, 이것과 $c = 1$, $d = -1$로 둔 것을 더하면 $b_q$가 든 항이 지워져 마지막 식을 얻는다.

**(3)** $b_q$의 값이 모두 $0$이면 $q(x) = b_q(x, x) = 0$이다. $q$의 값이 모두 $0$이면 (1)의 식에 의해 $b_q$의 값도 모두 $0$이다. 둘째 문장은 이 방향의 대우이다.

**(4)** (i) $a_{j,k} = b_q(v_j, v_k) = b_q(v_k, v_j) = a_{k,j}$이다. (ii) 첫째 등호는 쌍선형의 (2)이다. $a_{j,k} x_j y_k = x_j (a_{j,k} y_k)$이고, 합의 분배([[finite-sums-in-a-ring|환의 유한 합]]의 (9))와 $(Ay)_j$의 정의에 의해 안쪽 합은 $x_j (Ay)_j$이다. $q(v) = b_q(v, v)$이므로 $y = x$로 두면 마지막 식을 얻는다. (iii) 쌍선형의 (4)의 (ii)에 의해 모든 $j$, $k$에서 $\beta_B(v_j, v_k) = b_{j,k}$인 쌍선형 범함수 $\beta_B$가 하나 있다. 여기서 $b_{j,k}$는 $B$의 성분이다. (1)에서처럼 $\beta_B$의 두 자리를 바꾼 함수는 쌍선형 범함수이고, $B$가 대칭행렬이므로 기저 벡터의 쌍에서 $\beta_B$와 값이 같다. 쌍선형의 (4)의 (i)에 의해 둘은 같다. 곧 $\beta_B$는 대칭이다. $x$에서의 값이 $\beta_B(x, x)$인 이차형식 $s$에 대하여 (1)에 의해 $b_s = \beta_B$이므로 $s$의 대칭행렬은 $B$이다. 하나뿐인 것은 (ii)의 마지막 식에서 $q$의 모든 값이 $A$로 정해지기 때문이다.

**(5)** (i) $M$이 대칭행렬이라 하자. (4)의 (iii)을 $V = F^n$과 표준기저에 써서 얻는 이차형식의 $x = \sum_{k=1}^{n} x_k e_k$에서의 값은 (4)의 (ii)에 의해 $q_M(x)$이다. 거꾸로 $F^n$ 위의 이차형식 $q$의 표준기저에 관한 대칭행렬을 $A$라 하면 (4)의 (ii)에 의해 $q = q_A$이다. $q = q_{A'}$이고 $A'$이 대칭행렬이면 앞에서 보인 대로 $A'$은 표준기저에 관한 $q$의 대칭행렬이므로 $A' = A$이다. (ii) $x_j x_k = x_k x_j$이고 이중 합의 순서를 바꿀 수 있으므로([[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (4)) $q_{M^T} = q_M$이다. $A = 2^{-1}(M + M^T)$로 두면 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)의 (i)에 의해 $A^T = A$이고, $q_A(x) = 2^{-1}(q_M(x) + q_{M^T}(x)) = q_M(x)$이다. 이제 (i)을 $A$에 쓴다.

**(6)** (i) $W$는 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 유한차원이다. $b_q$를 $W \times W$로 제한한 함수는 $W$ 위의 대칭 쌍선형 범함수이고 $(x, x)$에서의 값이 $q(x)$이므로 (1)에 의해 $b_{q|_W}$이다. (ii) $b_q + b_r$과 $c\,b_q$는 쌍선형의 (1)에 의해 쌍선형 범함수이고 대칭이며, $(x, x)$에서의 값이 $q(x) + r(x)$와 $c\,q(x)$이다. (1)을 쓴다. $cq$의 대칭행렬의 $(j, k)$ 성분은 $c\,b_q(v_j, v_k) = c\,a_{j,k}$이다. (iii) $(u, u')$에서의 값이 $b_q(Tu, Tu')$인 함수는 쌍선형의 (3)에 의해 쌍선형 범함수이고 대칭이며, $(u, u)$에서의 값이 $q(Tu)$이다. (1)을 쓴다.

**(7)** "실수의 ($n$)"은 [[quadratic-form|쌍선형 형식과 이차형식]]의 번호이다. 쌍선형의 (7)에 의해 $\mathbb{R}^n$ 위의 쌍선형 범함수는 정확히 그 항목의 쌍선형 형식이다. 실수의 (1)에 의해 쌍선형 형식은 정확히 행렬 $A$로 만든 $L_A$이고, $q_A(x) = L_A(x, x)$이다. 따라서 $q$가 어떤 쌍선형 범함수 $\beta$로 $q(x) = \beta(x, x)$ 꼴인 것과, 그 항목의 뜻에서 $A$의 이차형식인 행렬 $A$가 있는 것은 같다.

$A$가 실수의 대칭행렬이라 하고 그 항목의 이차형식 $q_A$를 $q$라 하자. 실수의 행렬과 그 전치는 두 쪽에서 같으므로([[matrix-over-a-ring|환 위의 행렬]]의 (7), 환 위의 행렬의 곱과 전치의 (7)) $A$는 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 뜻에서도 대칭행렬이다. 실수의 (2)에 의해 $L_A$는 대칭이고 $L_A(x, x) = q(x)$이므로 (1)에 의해 $b_q = L_A$이다. 실수의 (1)에 의해 $L_A(e_j, e_k) = a_{k,j} = a_{j,k}$이므로 표준기저에 관한 $q$의 대칭행렬은 $A$이고, (5)의 (i)에 의해 $q$는 (5)의 $q_A$이다. 두 표준기저가 같은 것은 환 위의 행렬의 (1)의 (v)이다.
:::

## 예시와 반례

:::example[변수가 둘인 식의 대칭행렬]
$F = \mathbb{Q}$이고 $q(x) = 3x_1^2 + 4x_1x_2 - x_2^2$라 합시다. $M = \begin{pmatrix} 3 & 4 \\ 0 & -1 \end{pmatrix}$로 $q = q_M$이므로 (5)의 (ii)에 의해 $q$는 이차형식이고, 대칭행렬은 $\begin{pmatrix} 3 & 2 \\ 2 & -1 \end{pmatrix}$입니다. 섞인 항의 계수 $4$를 두 자리에 반씩 나누어 적습니다. 예컨대 $b_q(e_1, e_2) = 2$이고, (1)의 식으로도 $2^{-1}(q(1, 1) - q(1, 0) - q(0, 1)) = 2^{-1}(6 - 3 + 1) = 2$입니다.
:::

:::example[대각합이 0 인 행렬의 공간]
$F$ 위의 $2 \times 2$ 행렬 가운데 $\begin{pmatrix} a & b \\ c & -a \end{pmatrix}$ 꼴인 것 전체는 $3$차원 벡터공간입니다. 이 행렬에서의 값이 행렬식인 함수 $q$는 $-a^2 - bc$이므로 이차형식입니다. 기저를 $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$으로 잡으면 대칭행렬은
$$
\begin{pmatrix} -1 & 0 & 0 \\ 0 & 0 & -2^{-1} \\ 0 & -2^{-1} & 0 \end{pmatrix}
$$
입니다. $F^n$이 아닌 공간에서도 이차형식을 말할 수 있습니다.
:::

:::counterexample[2차 항과 1차 항이 섞인 함수]
$\mathbb{Q}^2$ 위의 함수 $f(x) = x_1^2 + x_2$는 이차형식이 아닙니다. (2)에 의하면 $f(2x) = 4f(x)$여야 하지만 $f(0, 1) = 1$이고 $f(0, 2) = 2$입니다.
:::

:::counterexample[원소 둘인 체에서 두 쌍선형 범함수의 차이]
체 $\mathbb{Z}_2$는 표수가 $2$이므로 이 항목의 가정 밖입니다. $\mathbb{Z}_2^2$ 위의 함수 $f(x) = x_1^2 + x_1x_2 + x_2^2$는 $\beta(x, y) = x_1y_1 + x_1y_2 + x_2y_2$로 $f(x) = \beta(x, x)$입니다. 그러나 대칭인 $\beta$로는 이렇게 쓸 수 없습니다. $\beta$가 대칭이면 $\beta(x, y) + \beta(y, x) = 2\beta(x, y) = 0$이어서 $\beta(x + y, x + y) = \beta(x, x) + \beta(y, y)$인데, $f(1, 0) = f(0, 1) = 1$이고 $f(1, 1) = 1$이라 $1 + 1 = 0$과 맞지 않습니다. (1)에 표수의 가정이 필요합니다.
:::

## 확인 질문

:::check[$V = \{0_V\}$ 위의 이차형식은 몇 개인가?]
하나입니다. $V$의 원소는 $0_V$뿐이고 (2)에 의해 $q(0_V) = 0$이므로 $q$는 영함수입니다. 이 경우에는 (4)의 행렬을 정하지 않습니다.
:::

:::check[$q$와 $r$이 $V$ 위의 이차형식이고 모든 $x, y$에서 $b_q(x, y) = b_r(x, y)$이면 $q = r$인가?]
그렇습니다. $q(x) = b_q(x, x) = b_r(x, x) = r(x)$입니다. (3)을 이차형식 $q + (-1)r$에 써도 됩니다.
:::

:::check[$1$차원 공간 $F^1$ 위의 이차형식은 어떤 함수인가?]
$1 \times 1$ 행렬은 모두 대칭행렬이므로 (5)의 (i)에 의해 $F$의 원소 $a$마다 하나씩 있고, 그 값은 $q(x) = a x_1^2$입니다. $a = 0$이면 영함수입니다.
:::
