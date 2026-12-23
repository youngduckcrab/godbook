---
title: 이차형식의 동치
title_en: Equivalence of Quadratic Forms
aliases: [동치인 이차형식, 이차형식의 변수 바꾸기, equivalent quadratic forms, isometry of quadratic spaces, congruent matrices]
kind: definition
field: linear-algebra
msc: ["11E04", "15A63"]
level: undergrad
summary: 두 이차형식이 벡터공간의 동형사상 하나로 서로 옮겨질 때 동치라고 한다. 행렬로 쓰면 가역행렬 S 로 A 를 SᵀAS 로 바꾸는 것이고, 행렬식은 0 이 아닌 원소의 제곱이 곱해진다. 동치인 두 이차형식은 차원과 값 전체의 집합이 같다.
proof: full
requires: [dimension-over-a-field, field, characteristic-of-a-ring, quadratic-form-over-a-field, linear-maps-over-a-field, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, determinant-over-a-commutative-ring, determinant-over-a-field, minor-ideals-are-invariant, rearranging-finite-sums-in-a-ring]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.1절 Quadratic Spaces and Modules, 1.1.1소절 Quadratic Spaces, Definition and Lemma 1.5, p.2; 1.1.2소절 Quadratic Modules, Lemma 1.16, Definition 1.17, Remark 1.18, Proposition 1.19, p.5–7"
    checked: original
    note: "출처는 이차형식을 준 공간 사이의 isometry 로 말하고, Definition 1.17 에서 동형사상인 것이 있을 때 두 공간을 isometric 이라 한다. 이 항목의 동치와 같은 개념이다. Definition and Lemma 1.5 는 기저를 바꿀 때의 식((5)의 (ii))과, 행렬식이 0 이 아닌 원소의 제곱을 곱하는 차이를 빼고 정해진다는 것((6))이다. 출처는 이렇게 얽힌 두 행렬을 congruent 라 한다. Lemma 1.16 의 b)는 (4)와 겹친다. Remark 1.18 의 b)는 (2), c)는 행렬과 다항식으로 말한 (3)의 (i)과 겹친다. Definition 1.17 의 c), d)는 다항식과 대칭행렬의 동치를 따로 정의하고, Proposition 1.19 는 공간 사이의 관계와 다항식, 행렬 사이의 관계를 서로 옮기는 것으로 (5)의 (i)과 겹친다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "1절 Introduction, Definition 1 과 그 뒤의 본문, p.2; 2.1절 Classification of quadratic forms over Q in dimension 2, p.6; Proposition 6, p.6–7; Theorem 9 의 증명, p.8"
    checked: original
    note: "출처는 기저를 바꾸어 같아지는 두 이차형식을 similar, 그때의 두 대칭행렬을 congruent 라 한다((5)의 (i)). 유리수체 위에서 1차원인 두 이차형식이 동치인 것이 두 계수의 곱이 제곱일 때라고 적는다. 예시 '1차원의 두 이차형식' 의 판정과 같은 내용이다. Proposition 6 은 두 계수가 모두 소수 p 인 이차형식을 x₁² + x₂² 과 견준다. 반례 '닮지 않은 두 행렬이 주는 동치인 이차형식' 처럼 두 이차형식을 잇는 행렬을 직접 적는 계산이 Proposition 6 과 Theorem 9 의 증명에 있다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms 절, Lemma represents_iff, blueprint/src/quadratic_forms.tex:44–54"
    checked: original
    note: "동치인 두 이차형식이 0 이 아닌 벡터에서 같은 값을 갖는다는 보조정리로 (3)의 (iii)과 같다."
  - ref: mathlib4-quadratic-forms
    loc: "IsometryEquiv 와 Equivalent, refl, symm, trans, LinearAlgebra/QuadraticForm/IsometryEquiv.lean:37–47, 76–91, 118–132; toMatrix_comp, discr_comp, LinearAlgebra/QuadraticForm/Basic.lean:1235–1238, 1277–1281"
    checked: original
    note: "Equivalent 는 두 이차형식을 옮기는 선형 동형사상이 있다는 것으로 이 항목의 정의와 같고, refl, symm, trans 가 (1)이다. toMatrix_comp 는 선형사상과 합성한 이차형식의 행렬이 SᵀAS 꼴이라는 것((4)), discr_comp 는 그 행렬식의 식((6))이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "7장 Bilinear and quadratic forms, 2절 Diagonalization of quadratic forms, 소절 2.1 Orthogonal diagonalization, p.200; 소절 2.2.1 Diagonalization by completion of squares, p.202"
    checked: original
    note: "출처는 x = Sy 를 넣으면 이차형식의 행렬이 S*AS 가 된다고 적고((4)), 이것이 S⁻¹AS 로 바뀌는 행렬의 대각화와 다르다고 적는다. 직관의 같은 견줌과 겹친다. 예시 '섞인 항을 없애는 변수 바꾸기' 는 p.202 의 완전제곱으로 고치는 방법이다."
  - ref: chebolu-et-al-witt-cancellation
    loc: "1절 Introduction, p.2 와 각주 1"
    checked: original
    note: "출처는 가역행렬 M 으로 qₐ(x) = q_b(Mx) 일 때 두 이차형식을 equivalent 또는 isometric 이라 하고, 동치류가 대칭행렬의 congruent 인 류에 대응한다고 적는다((5)의 (i)). 각주 1 은 실수체에서 5z₁² − 2z₁z₂ + 5z₂² 의 섞인 항을 없애는 변수 바꾸기를 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고, $V$, $V'$, $V''$은 $F$ 위의 유한차원 벡터공간이다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 이차형식, $b_q$, 기저에 관한 대칭행렬, $q_A$, $cq$는 [[quadratic-form-over-a-field|체 위의 이차형식]]의 것이고, 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 가역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다.

**동치.** $V$ 위의 이차형식 $q$와 $V'$ 위의 이차형식 $q'$이 ($F$ 위에서) **동치**(equivalent)인 것은 정확히 동형사상 $T : V' \to V$가 있어 모든 $x \in V'$에서
$$
q(Tx) = q'(x)
$$
일 때이다.

다음이 성립한다. $q$, $q'$, $q''$은 차례로 $V$, $V'$, $V''$ 위의 이차형식이다.

1. (반사, 대칭, 추이) $q$는 $q$와 동치이다. $q$가 $q'$과 동치이면 $q'$은 $q$와 동치이다. $q$가 $q'$과 동치이고 $q'$이 $q''$과 동치이면 $q$는 $q''$과 동치이다.
2. (쌍선형 범함수) $T : V' \to V$가 선형사상이라 하자. 모든 $x \in V'$에서 $q(Tx) = q'(x)$인 것은 정확히 모든 $x, y \in V'$에서 $b_q(Tx, Ty) = b_{q'}(x, y)$일 때이다.
3. (보존되는 것) $q$와 $q'$이 동치라 하자.
   - (i) $\dim_F V = \dim_F V'$이다.
   - (ii) $\{q(x) : x \in V\} = \{q'(x) : x \in V'\}$이다.
   - (iii) $0$이 아닌 벡터에서의 값만 모아도 같다. 곧 $\{q(x) : x \in V,\ x \ne 0\}$은 $\{q'(x) : x \in V',\ x \ne 0\}$과 같다.
   - (iv) $c \in F$이면 $cq$와 $cq'$은 동치이다.
4. (변수 바꾸기) $n$, $m$이 자연수이고 $A \in M_{n \times n}(F)$가 대칭행렬이며 $S \in M_{n \times m}(F)$라 하자. $S^T A S \in M_{m \times m}(F)$는 대칭행렬이고, 모든 $y, y' \in F^m$에서
   $$
   \begin{aligned}
   b_{q_A}(Sy, Sy') &= b_{q_{S^T A S}}(y, y'), \\
   q_A(Sy) &= q_{S^T A S}(y)
   \end{aligned}
   $$
   이다.
5. (행렬로 본 동치) $\dim_F V = \dim_F V' = n \ge 1$이고, $A$가 $V$의 한 기저에 관한 $q$의 대칭행렬, $A'$이 $V'$의 한 기저에 관한 $q'$의 대칭행렬이라 하자.
   - (i) $q$와 $q'$이 동치인 것은 정확히 $A' = S^T A S$인 가역행렬 $S \in M_{n \times n}(F)$가 있을 때이다.
   - (ii) $A_1$이 $V$의 다른 기저에 관한 $q$의 대칭행렬이면 $A_1 = S^T A S$인 가역행렬 $S \in M_{n \times n}(F)$가 있다.
   - (iii) $q$는 $F^n$ 위의 이차형식 $q_A$와 동치이다.
6. (행렬식) $A, S \in M_{n \times n}(F)$이면 $\det(S^T A S) = (\det S)^2 \det A$이다. 따라서 (5)에서 $q$와 $q'$이 동치이면 $\det A' = s^2 \det A$이고 $s \ne 0$인 $s \in F$가 있다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, and let $V$, $V'$, $V''$ be finite-dimensional vector spaces over $F$.

**Equivalence.** A quadratic form $q$ on $V$ and a quadratic form $q'$ on $V'$ are **equivalent** (over $F$) if and only if there is an isomorphism $T : V' \to V$ with
$$
q(Tx) = q'(x)
$$
for all $x \in V'$.

The following hold. Here $q$, $q'$, $q''$ are quadratic forms on $V$, $V'$, $V''$ respectively.

1. (Reflexivity, symmetry, transitivity) $q$ is equivalent to $q$. If $q$ is equivalent to $q'$, then $q'$ is equivalent to $q$. If $q$ is equivalent to $q'$ and $q'$ is equivalent to $q''$, then $q$ is equivalent to $q''$.
2. (Bilinear functionals) Let $T : V' \to V$ be a linear map. Then $q(Tx) = q'(x)$ for all $x \in V'$ if and only if $b_q(Tx, Ty) = b_{q'}(x, y)$ for all $x, y \in V'$.
3. (What is preserved) Let $q$ and $q'$ be equivalent.
   - (i) $\dim_F V = \dim_F V'$.
   - (ii) $\{q(x) : x \in V\} = \{q'(x) : x \in V'\}$.
   - (iii) The same holds for the values at nonzero vectors only: $\{q(x) : x \in V,\ x \ne 0\}$ equals $\{q'(x) : x \in V',\ x \ne 0\}$.
   - (iv) If $c \in F$, then $cq$ and $cq'$ are equivalent.
4. (Change of variables) Let $n$ and $m$ be natural numbers, let $A \in M_{n \times n}(F)$ be a symmetric matrix and let $S \in M_{n \times m}(F)$. Then $S^T A S \in M_{m \times m}(F)$ is a symmetric matrix, and for all $y, y' \in F^m$,
   $$
   \begin{aligned}
   b_{q_A}(Sy, Sy') &= b_{q_{S^T A S}}(y, y'), \\
   q_A(Sy) &= q_{S^T A S}(y).
   \end{aligned}
   $$
5. (Equivalence in terms of matrices) Let $\dim_F V = \dim_F V' = n \ge 1$, let $A$ be the symmetric matrix of $q$ with respect to a basis of $V$ and let $A'$ be the symmetric matrix of $q'$ with respect to a basis of $V'$.
   - (i) $q$ and $q'$ are equivalent if and only if there is an invertible matrix $S \in M_{n \times n}(F)$ with $A' = S^T A S$.
   - (ii) If $A_1$ is the symmetric matrix of $q$ with respect to another basis of $V$, then there is an invertible matrix $S \in M_{n \times n}(F)$ with $A_1 = S^T A S$.
   - (iii) $q$ is equivalent to the quadratic form $q_A$ on $F^n$.
6. (Determinants) If $A, S \in M_{n \times n}(F)$, then $\det(S^T A S) = (\det S)^2 \det A$. Hence if $q$ and $q'$ in (5) are equivalent, there is $s \in F$ with $s \ne 0$ and $\det A' = s^2 \det A$.
:::

## 직관

같은 이차형식도 변수를 어떻게 잡느냐에 따라 식이 달라집니다. $x_1x_2$에 $x_1 = y_1 + y_2$, $x_2 = y_1 - y_2$를 넣으면 $y_1^2 - y_2^2$이 됩니다. 이 변수 바꾸기는 되돌릴 수 있으므로 두 식은 같은 값을 갖고, 한쪽에서 푼 방정식은 다른 쪽에서도 풀립니다. 동치는 이렇게 되돌릴 수 있는 변수 바꾸기로 옮겨지는 두 이차형식을 하나로 보자는 약속입니다.

변수 바꾸기 $x = Sy$를 행렬로 쓰면 $A$가 $S^T A S$로 바뀝니다. 선형사상의 행렬이 $S^{-1}AS$로 바뀌는 것과 다릅니다. 그래서 행렬식에는 $\det S$의 제곱이 곱해집니다. 행렬식에서 남는 정보는 제곱을 곱하는 차이를 뺀 나머지입니다.

두 이차형식이 동치가 아니라는 것을 보이려면 보존되는 것이 다르다고 하면 됩니다. (3)과 (6)이 그런 것들의 첫 목록입니다. 목록의 것이 모두 같다고 해서 동치라는 뜻은 아닙니다.

## 증명

:::proof
"이차형식의 ($n$)"은 [[quadratic-form-over-a-field|체 위의 이차형식]]의 번호이다.

**(1)** 항등함수는 $q(x) = q(x)$를 만족하는 동형사상이다. $T : V' \to V$가 동형사상이고 $q(Tx) = q'(x)$이면 $T^{-1} : V \to V'$은 동형사상이고([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)) $v \in V$에서 $q'(T^{-1}v) = q(TT^{-1}v) = q(v)$이다. $T' : V'' \to V'$도 동형사상이고 $q'(T'z) = q''(z)$이면 $T \circ T'$은 동형사상이고 $q(TT'z) = q'(T'z) = q''(z)$이다.

**(2)** 뒤의 조건에서 $y = x$로 두면 앞의 조건이다. 앞의 조건은 $q \circ T = q'$이라는 것이므로 이차형식의 (6)의 (iii)에 의해 $b_{q'}(x, y) = b_{q \circ T}(x, y) = b_q(Tx, Ty)$이다.

**(3)** $T : V' \to V$를 정의의 동형사상이라 하자. (i) 체 위의 선형사상과 핵의 (4)이다. (ii) $T$가 전사이므로 $V$의 원소는 모두 $Tx$ 꼴이고 $q(Tx) = q'(x)$이다. (iii) $T$가 단사이므로 $Tx \ne 0$인 것은 정확히 $x \ne 0$일 때이다. (iv) $c\,q(Tx) = c\,q'(x)$이므로 같은 $T$를 쓴다.

**(4)** [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3)과 (5)에 의해 $(S^T A S)^T = S^T A^T S = S^T A S$이다. 모든 $y \in F^m$, $z \in F^n$에서
$$
\begin{aligned}
\sum_{j=1}^{n} (Sy)_j z_j
&= \sum_{j=1}^{n} \sum_{k=1}^{m} s_{j,k}\, y_k z_j \\
&= \sum_{k=1}^{m} \sum_{j=1}^{n} y_k\, s_{j,k}\, z_j \\
&= \sum_{k=1}^{m} y_k (S^T z)_k
\end{aligned}
$$
이다([[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (4)와 합의 분배). $z = A(Sy')$으로 두면 이차형식의 (4)의 (ii)에 의해 왼쪽은 $b_{q_A}(Sy, Sy')$이다. $S^T(A(Sy')) = (S^T A S)y'$이므로 오른쪽은 $b_{q_{S^T A S}}(y, y')$이다. $y' = y$로 두면 둘째 식이다.

**(5)** (iii) $C : F^n \to V$를 주어진 기저의 좌표 동형사상이라 하자(체 위의 선형사상과 핵의 (7)). 이차형식의 (4)의 (ii)에 의해 모든 $x \in F^n$에서 $q(Cx) = q_A(x)$이다.

(i) $C' : F^n \to V'$을 $V'$의 주어진 기저의 좌표 동형사상이라 하자. $T : V' \to V$가 동형사상이고 $q(Tx) = q'(x)$라 하자. $C^{-1} \circ T \circ C' : F^n \to F^n$은 동형사상이므로 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)와 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2)에 의해 가역행렬 $S$로 $T_S$와 같다. $y \in F^n$이면
$$
\begin{aligned}
q_{A'}(y) &= q'(C'y) = q(TC'y) \\
&= q(C(Sy)) = q_A(Sy) \\
&= q_{S^T A S}(y)
\end{aligned}
$$
이다. $A'$과 $S^T A S$는 대칭행렬이므로 이차형식의 (5)의 (i)에 의해 $A' = S^T A S$이다. 거꾸로 $S$가 가역이고 $A' = S^T A S$이면 $T = C \circ T_S \circ C'^{-1}$은 동형사상이다. $x = C'y$이면 $q(Tx) = q(C(Sy)) = q_A(Sy) = q_{A'}(y) = q'(x)$이다.

(ii) $V' = V$, $q' = q$로 두고 (1)의 반사와 (i)을 쓴다.

**(6)** [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)에 의해 $\det(S^T A S) = \det S^T \cdot \det A \cdot \det S$이고, [[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]의 (1)의 (ii)에 의해 $\det S^T = \det S$이다. $q$와 $q'$이 동치이면 (5)의 (i)의 $S$로 $s = \det S$로 두고, $S$가 가역이므로 $s \ne 0$이다(체 위의 행렬식의 유일성, 곱, 가역성의 (4)).
:::

## 예시와 반례

:::example[1차원의 두 이차형식]
$F^1$ 위의 $a x_1^2$과 $b x_1^2$이 동치인 것은 정확히 $b = a s^2$이고 $s \ne 0$인 $s \in F$가 있을 때입니다. (5)의 (i)에서 $1 \times 1$ 가역행렬 $S = (s)$는 $s \ne 0$이라는 뜻이고 $S^T A S = (a s^2)$이기 때문입니다. $\mathbb{Q}$에서 $3x_1^2$과 $12x_1^2$은 동치이고 $3x_1^2$과 $6x_1^2$은 동치가 아닙니다. $\mathbb{R}$에서는 계수의 부호가 같기만 하면 동치입니다.
:::

:::example[섞인 항을 없애는 변수 바꾸기]
$\mathbb{Q}^2$ 위의 $q(x) = x_1^2 + 6x_1x_2 + 4x_2^2$에 $x_1 = y_1 - 3y_2$, $x_2 = y_2$를 넣으면 $y_1^2 - 5y_2^2$이 됩니다. 행렬로는
$$
\begin{aligned}
&\begin{pmatrix} 1 & 0 \\ -3 & 1 \end{pmatrix}
\begin{pmatrix} 1 & 3 \\ 3 & 4 \end{pmatrix}
\begin{pmatrix} 1 & -3 \\ 0 & 1 \end{pmatrix} \\
&\quad = \begin{pmatrix} 1 & 0 \\ 0 & -5 \end{pmatrix}
\end{aligned}
$$
입니다. $\det S = 1$이므로 두 행렬식이 모두 $-5$로 같습니다.
:::

:::counterexample[행렬식이 같지만 동치가 아닌 두 이차형식]
$\mathbb{Q}^2$ 위의 $x_1^2 + x_2^2$과 $-x_1^2 - x_2^2$은 대칭행렬의 행렬식이 모두 $1$입니다. 그러나 앞의 것의 값은 모두 $0$ 이상이고 뒤의 것은 $(1, 0)$에서 $-1$이므로 (3)의 (ii)에 의해 동치가 아닙니다. (6)은 동치이기 위한 필요조건일 뿐입니다.
:::

:::counterexample[닮지 않은 두 행렬이 주는 동치인 이차형식]
$A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$과 $5A = \begin{pmatrix} 5 & 0 \\ 0 & -5 \end{pmatrix}$는 행렬식이 $-1$과 $-25$로 다르므로 체 위의 행렬식의 유일성, 곱, 가역성의 (5)에 의해 닮은 행렬이 아닙니다. 그러나 $\mathbb{Q}$ 위에서 $x_1^2 - x_2^2$과 $5x_1^2 - 5x_2^2$은 동치입니다. $S = \begin{pmatrix} 3 & 2 \\ 2 & 3 \end{pmatrix}$으로 $q_A(Sy) = (3y_1 + 2y_2)^2 - (2y_1 + 3y_2)^2 = 5y_1^2 - 5y_2^2$이기 때문입니다. 대칭행렬의 닮음과 이차형식의 동치는 다른 관계입니다.
:::

## 확인 질문

:::check[$V = \{0\}$ 위의 이차형식과 동치인 것은 무엇인가?]
$0$차원 공간 위의 이차형식뿐입니다. (3)의 (i)에 의해 차원이 같아야 합니다. $0$차원 공간 위의 이차형식은 영함수 하나이고, 그 사이의 동형사상은 $0$을 $0$으로 보내는 것이므로 모두 서로 동치입니다.
:::

:::check[$S$가 가역이 아니면 (4)의 식에서 무엇이 잘못되는가?]
식은 그대로 성립하지만 $q_A$와 $q_{S^T A S}$가 동치라고 할 수 없습니다. 예컨대 $n = m$이고 $S = O$이면 $S^T A S = O$이므로 $q_{S^T A S}$는 영함수입니다.
:::
