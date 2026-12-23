---
title: 이차형식의 대각화
title_en: Diagonalization of Quadratic Forms
aliases: [대각형, 이차형식에 관하여 직교인 기저, 제곱식으로 고치기, diagonal quadratic form, orthogonal basis, weighted sum of squares, completing the square]
kind: theorem
field: linear-algebra
msc: ["11E04", "15A63"]
level: undergrad
summary: 표수가 2 가 아닌 체 위의 모든 이차형식은 섞인 항이 없는 대각형과 동치이다. 이차형식이 갖는 0 이 아닌 값 하나를 첫 계수로 잡을 수 있다. 대각형에서는 계수의 자리를 바꾸거나 0 이 아닌 원소의 제곱을 곱하거나 일부 계수를 동치인 것으로 바꾸어도 동치이다.
proof: full
requires: [mathematical-induction, matrix-product-over-a-ring, invertible-matrix-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, field, characteristic-of-a-ring, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, orthogonality-for-a-quadratic-form, basis-over-a-field, linear-maps-over-a-field, subspace-sum-over-a-field, matrix-over-a-ring, determinant-function-over-a-commutative-ring, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, finite-products-in-a-commutative-ring]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.1절 Quadratic Spaces and Modules, Example 1.9 의 c), p.4; 1.2절 Orthogonal splittings and orthogonal groups, Definition 1.25 의 e), p.9; 1.5절 Orthogonal Bases, Theorem 1.52 의 a), Remark 1.53 의 a), p.19"
    checked: original
    note: "출처는 이 항목의 대각형을 대괄호로 [Q(v₁), …, Q(v_m)] 이라 쓴다(Definition 1.25 의 e)). Theorem 1.52 의 a)는 regular 인 공간에 직교 기저가 있다는 것이고, 증명은 값이 0 이 아닌 벡터 하나를 떼어 내는 귀납이다. (2)의 (i)은 퇴화하는 이차형식도 다룬다. 출처의 증명이 떼어 내는 벡터는 아무 것이나 되므로 (3)의 (i)도 그 증명에 들어 있다. Remark 1.53 의 a)는 그람–슈미트 과정을 고쳐서도 직교 기저를 얻는다고 적는다. 반례 '표수가 2 인 체의 $x_1x_2$' 의 이차형식은 Example 1.9 의 c)의 것과 같고, 출처는 그것이 대칭 쌍선형 형식에서 오지 않는다는 것을 보인다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2절 Background, Hilbert symbols and Dimension 2, Proposition 3, Example 4, Remark 5, p.5–6; 2.1절 Classification of quadratic forms over Q in dimension 2, p.6; Proposition 6, p.6–7"
    checked: original
    note: "출처는 대각형을 꺾쇠괄호로 쓴다(p.6). Proposition 3 은 유리수체에서 대칭행렬 S 에 대하여 MᵀSM 이 대각행렬인 M 이 있다는 것((2)의 (iii))이고, 계수를 제곱 인수가 없는 정수로 잡고 자리를 바꿀 수 있다고 적는다((4)의 (i), (ii)). 출처의 증명은 행과 열을 함께 줄이는 것이고, 이 항목은 벡터를 하나씩 떼어 낸다. Example 4 는 3 × 3 대칭행렬 하나를 두 가지 대각형으로 고친다. 2.1절 첫머리는 1차원의 판정((4)의 (iii))을 유리수체에서 적는다. Remark 5 는 실수체에서 값이 양수인 이차형식의 계수를 모두 1 로 만들 수 있다고 적고, 이것은 실수체의 계수를 묻는 확인 질문과 겹친다. 예시 '다른 값에서 시작하기' 는 Proposition 6 의 p = 5 인 경우이고, 섞인 제곱의 식도 그 증명의 행렬과 같은 꼴이다."
  - ref: mathlib4-quadratic-forms
    loc: "exists_orthogonal_basis, weightedSumSquares, LinearAlgebra/QuadraticForm/Basic.lean:1329–1332, 1404–1412; equivalent_weightedSumSquares, equivalent_weightedSumSquares_units_of_nondegenerate', isometryEquivWeightedSumSquaresWeightedSumSquares, LinearAlgebra/QuadraticForm/IsometryEquiv.lean:171–182, 195–211"
    checked: original
    note: "weightedSumSquares 가 대각형이다. exists_orthogonal_basis 는 (2)의 (i), equivalent_weightedSumSquares 는 (2)의 (ii)이고, equivalent_weightedSumSquares_units_of_nondegenerate' 은 비퇴화이면 계수가 모두 0 이 아니라는 것까지 적는다. isometryEquivWeightedSumSquaresWeightedSumSquares 는 계수마다 0 이 아닌 원소의 제곱을 곱하는 것((4)의 (ii))이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "7장 Bilinear and quadratic forms, 2절 Diagonalization of quadratic forms, 소절 2.2 Non-orthogonal diagonalization, p.201–204; 3절 Sylvester's Law of Inertia 의 도입, p.206"
    checked: original
    note: "출처는 실수나 복소수에서 S*AS 가 대각행렬인 가역행렬 S 를 완전제곱으로 고치기(2.2.1)와 행과 열을 함께 줄이기(2.2.2)로 구한다((2)의 (iii)). 직관의 완전제곱식 이야기가 앞의 방법이다. 제곱인 항이 없는 x₁x₂ 를 어떻게 고치는지를 p.202 와 p.204 가 다루고, 예시 '세 변수의 이차형식을 대각화하기' 도 제곱인 항이 없는 경우이다. p.206 은 대각성분마다 0 이 아닌 수의 제곱을 곱할 수 있어 대각형이 하나로 정해지지 않는다고 적는다((4)의 (ii))."
  - ref: chebolu-et-al-witt-cancellation
    loc: "1절 Introduction, Theorem 1.1, p.3"
    checked: original
    note: "Theorem 1.1 은 표수가 2 가 아닌 체 위의 이차형식이 대각형과 동치라는 것으로 (2)의 (ii)이다. 출처는 증명하지 않고 다른 책을 가리킨다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $F^{\times}$는 $F$의 $0$이 아닌 원소 전체이다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 생성 $\operatorname{span}_F$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 가역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 전치와 곱 $S^T A S$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다. 이차형식, $b_q$, 대칭행렬, $q_A$, $cq$는 [[quadratic-form-over-a-field|체 위의 이차형식]]의 것이고, 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], "$q$에 관하여 직교한다"와 $\operatorname{Orth}_q$는 [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]], $\operatorname{diag}$는 [[matrix-over-a-ring|환 위의 행렬]], 곱 $a_1 a_2 \cdots a_n$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**대각형.** $n$이 자연수이고 $a_1, \dots, a_n$이 $F$의 원소의 열이라 하자($0$이 있어도 된다). $x \in F^n$에서의 값이
$$
\begin{aligned}
&\mathsf{q}[a_1, \dots, a_n](x) \\
&\quad = \sum_{k=1}^{n} a_k x_k^2
\end{aligned}
$$
인 함수 $\mathsf{q}[a_1, \dots, a_n] : F^n \to F$를 계수가 $a_1, \dots, a_n$인 **대각형**(diagonal form)이라 한다. 많은 책은 이것을 $\langle a_1, \dots, a_n \rangle$으로 쓴다.

**직교인 기저.** $V$가 $F$ 위의 유한차원 벡터공간이고 $q$가 $V$ 위의 이차형식일 때, $V$의 [[basis-over-a-field|기저]] $v_1, \dots, v_n$이 **$q$에 관하여 직교인 기저**인 것은 정확히 $j \ne k$인 모든 $j, k \in \{1, \dots, n\}$에서 $b_q(v_j, v_k) = 0$일 때이다.

다음이 성립한다. $V$는 $F$ 위의 유한차원 벡터공간이고 $q$는 $V$ 위의 이차형식이며 $n = \dim_F V$이다.

1. (대각형) $a_1, \dots, a_m$이 $F$의 원소의 길이 $m \ge 1$인 열이고 $g = \mathsf{q}[a_1, \dots, a_m]$이라 하자.
   - (i) $g$는 $F^m$ 위의 이차형식이다. 표준기저에 관한 대칭행렬은 $\operatorname{diag}(a_1, \dots, a_m)$이고 그 행렬식은 $a_1 a_2 \cdots a_m$이다. $b_g(x, y) = \sum_{k=1}^{m} a_k x_k y_k$이고, 표준기저는 $g$에 관하여 직교인 기저이며 $g(e_k) = a_k$이다.
   - (ii) $g$가 비퇴화인 것은 정확히 모든 $k$에서 $a_k \ne 0$일 때이다.
   - (iii) $c \in F$이면 $cg = \mathsf{q}[ca_1, \dots, ca_m]$이다.
2. (대각화)
   - (i) $q$에 관하여 직교인 $V$의 기저가 있다($n = 0$이면 빈 열이다).
   - (ii) $n \ge 1$이고 $v_1, \dots, v_n$이 $q$에 관하여 직교인 $V$의 기저이면, $q$는 $\mathsf{q}[q(v_1), \dots, q(v_n)]$과 동치이다. 따라서 $n \ge 1$이면 $q$는 어떤 대각형 $\mathsf{q}[a_1, \dots, a_n]$과 동치이다. 거꾸로 $q$가 $\mathsf{q}[a_1, \dots, a_n]$과 동치이면, 모든 $k$에서 $q(v_k) = a_k$이고 $q$에 관하여 직교인 $V$의 기저 $v_1, \dots, v_n$이 있다.
   - (iii) (행렬) $A \in M_{n \times n}(F)$가 대칭행렬이고 $n \ge 1$이면, $S^T A S$가 대각행렬인 가역행렬 $S \in M_{n \times n}(F)$가 있다.
3. (값을 첫 계수로 잡기) $v \in V$이고 $e = q(v) \ne 0$이라 하자(그러면 $n \ge 1$이다).
   - (i) $q$에 관하여 직교이고 첫째 항이 $v$인 $V$의 기저가 있다. 따라서 $q$는 $\mathsf{q}[e, c_2, \dots, c_n]$과 동치인 $c_2, \dots, c_n \in F$가 있고, $q$가 비퇴화이면 $c_2, \dots, c_n$은 모두 $0$이 아니다. $n = 1$이면 $q$는 $\mathsf{q}[e]$와 동치이다.
   - (ii) $n = 2$이고 $q$가 비퇴화이며 $V$의 한 기저에 관한 $q$의 대칭행렬의 행렬식이 $d$이면, $q$는 $\mathsf{q}[e, ed]$와 동치이다.
4. (계수 바꾸기) $a_1, \dots, a_m$과 $a'_1, \dots, a'_m$은 $F$의 원소의 길이 $m \ge 1$인 열, $c_1, \dots, c_r$과 $c'_1, \dots, c'_r$은 길이 $r \ge 1$인 열이다.
   - (i) $\sigma : \{1, \dots, m\} \to \{1, \dots, m\}$이 전단사이면 $\mathsf{q}[a_{\sigma(1)}, \dots, a_{\sigma(m)}]$은 $\mathsf{q}[a_1, \dots, a_m]$과 동치이다.
   - (ii) $s_1, \dots, s_m \in F^{\times}$이면 $\mathsf{q}[a_1 s_1^2, \dots, a_m s_m^2]$은 $\mathsf{q}[a_1, \dots, a_m]$과 동치이다.
   - (iii) $m = 1$이면, $\mathsf{q}[a_1]$과 $\mathsf{q}[a'_1]$이 동치인 것은 정확히 $a'_1 = a_1 s^2$인 $s \in F^{\times}$가 있을 때이다.
   - (iv) (덧붙이기) $\mathsf{q}[a_1, \dots, a_m]$과 $\mathsf{q}[a'_1, \dots, a'_m]$이 동치이고 $\mathsf{q}[c_1, \dots, c_r]$과 $\mathsf{q}[c'_1, \dots, c'_r]$이 동치이면, $\mathsf{q}[a_1, \dots, a_m, c_1, \dots, c_r]$과 $\mathsf{q}[a'_1, \dots, a'_m, c'_1, \dots, c'_r]$은 동치이다.
   - (v) (두 계수 바꾸기) $m \ge 2$이고 $i \ne j$이며 $\mathsf{q}[a_i, a_j]$와 $\mathsf{q}[c, d]$가 동치라 하자. $a_1, \dots, a_m$의 $i$번째 항을 $c$로, $j$번째 항을 $d$로 바꾼 열을 계수로 하는 대각형은 $\mathsf{q}[a_1, \dots, a_m]$과 동치이다.
5. (쪼개기와 대각형) $m$, $r$은 자연수이고 $a_1, \dots, a_m$, $c_1, \dots, c_r$은 $F$의 원소의 열이다.
   - (i) $W$, $U$가 $V$의 부분공간이고 $W \cap U = \{0_V\}$, $W + U = V$, $U \subseteq \operatorname{Orth}_q(W)$라 하자. $q|_W$가 $\mathsf{q}[a_1, \dots, a_m]$과, $q|_U$가 $\mathsf{q}[c_1, \dots, c_r]$과 동치이면 $q$는 $\mathsf{q}[a_1, \dots, a_m, c_1, \dots, c_r]$과 동치이다.
   - (ii) $g = \mathsf{q}[a_1, \dots, a_m, c_1, \dots, c_r]$이고 $a_1, \dots, a_m$이 모두 $0$이 아니라 하자. $F^{m+r}$의 부분공간 $W = \operatorname{span}_F(e_1, \dots, e_m)$에 대하여 $\operatorname{Orth}_g(W) = \operatorname{span}_F(e_{m+1}, \dots, e_{m+r})$이다. $g|_W$는 비퇴화이고 $\mathsf{q}[a_1, \dots, a_m]$과 동치이며, $g$를 $\operatorname{Orth}_g(W)$로 제한한 것은 $\mathsf{q}[c_1, \dots, c_r]$과 동치이다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, and let $F^{\times}$ be the set of nonzero elements of $F$.

**Diagonal forms.** Let $n$ be a natural number and let $a_1, \dots, a_n$ be a sequence of elements of $F$ (zeros are allowed). The function $\mathsf{q}[a_1, \dots, a_n] : F^n \to F$ whose value at $x \in F^n$ is
$$
\begin{aligned}
&\mathsf{q}[a_1, \dots, a_n](x) \\
&\quad = \sum_{k=1}^{n} a_k x_k^2
\end{aligned}
$$
is called the **diagonal form** with coefficients $a_1, \dots, a_n$. Many books write it as $\langle a_1, \dots, a_n \rangle$.

**Orthogonal bases.** Let $V$ be a finite-dimensional vector space over $F$ and let $q$ be a quadratic form on $V$. A basis $v_1, \dots, v_n$ of $V$ is a **basis orthogonal with respect to $q$** if and only if $b_q(v_j, v_k) = 0$ for all $j, k \in \{1, \dots, n\}$ with $j \ne k$.

The following hold. Here $V$ is a finite-dimensional vector space over $F$, $q$ is a quadratic form on $V$ and $n = \dim_F V$.

1. (Diagonal forms) Let $a_1, \dots, a_m$ be a sequence of elements of $F$ of length $m \ge 1$ and let $g = \mathsf{q}[a_1, \dots, a_m]$.
   - (i) $g$ is a quadratic form on $F^m$. Its symmetric matrix with respect to the standard basis is $\operatorname{diag}(a_1, \dots, a_m)$, with determinant $a_1 a_2 \cdots a_m$. We have $b_g(x, y) = \sum_{k=1}^{m} a_k x_k y_k$, the standard basis is orthogonal with respect to $g$, and $g(e_k) = a_k$.
   - (ii) $g$ is nondegenerate if and only if $a_k \ne 0$ for all $k$.
   - (iii) If $c \in F$, then $cg = \mathsf{q}[ca_1, \dots, ca_m]$.
2. (Diagonalization)
   - (i) $V$ has a basis orthogonal with respect to $q$ (the empty sequence if $n = 0$).
   - (ii) If $n \ge 1$ and $v_1, \dots, v_n$ is a basis of $V$ orthogonal with respect to $q$, then $q$ is equivalent to $\mathsf{q}[q(v_1), \dots, q(v_n)]$. Hence if $n \ge 1$, then $q$ is equivalent to some diagonal form $\mathsf{q}[a_1, \dots, a_n]$. Conversely, if $q$ is equivalent to $\mathsf{q}[a_1, \dots, a_n]$, then $V$ has a basis $v_1, \dots, v_n$ orthogonal with respect to $q$ with $q(v_k) = a_k$ for all $k$.
   - (iii) (Matrices) If $A \in M_{n \times n}(F)$ is a symmetric matrix and $n \ge 1$, then there is an invertible matrix $S \in M_{n \times n}(F)$ such that $S^T A S$ is a diagonal matrix.
3. (A value as the first coefficient) Let $v \in V$ and $e = q(v) \ne 0$ (so $n \ge 1$).
   - (i) $V$ has a basis orthogonal with respect to $q$ whose first term is $v$. Hence there are $c_2, \dots, c_n \in F$ such that $q$ is equivalent to $\mathsf{q}[e, c_2, \dots, c_n]$, and if $q$ is nondegenerate then $c_2, \dots, c_n$ are all nonzero. If $n = 1$, then $q$ is equivalent to $\mathsf{q}[e]$.
   - (ii) If $n = 2$, $q$ is nondegenerate and the symmetric matrix of $q$ with respect to some basis of $V$ has determinant $d$, then $q$ is equivalent to $\mathsf{q}[e, ed]$.
4. (Changing coefficients) Let $a_1, \dots, a_m$ and $a'_1, \dots, a'_m$ be sequences of elements of $F$ of length $m \ge 1$, and let $c_1, \dots, c_r$ and $c'_1, \dots, c'_r$ be sequences of length $r \ge 1$.
   - (i) If $\sigma : \{1, \dots, m\} \to \{1, \dots, m\}$ is a bijection, then $\mathsf{q}[a_{\sigma(1)}, \dots, a_{\sigma(m)}]$ is equivalent to $\mathsf{q}[a_1, \dots, a_m]$.
   - (ii) If $s_1, \dots, s_m \in F^{\times}$, then $\mathsf{q}[a_1 s_1^2, \dots, a_m s_m^2]$ is equivalent to $\mathsf{q}[a_1, \dots, a_m]$.
   - (iii) If $m = 1$, then $\mathsf{q}[a_1]$ and $\mathsf{q}[a'_1]$ are equivalent if and only if $a'_1 = a_1 s^2$ for some $s \in F^{\times}$.
   - (iv) (Appending) If $\mathsf{q}[a_1, \dots, a_m]$ and $\mathsf{q}[a'_1, \dots, a'_m]$ are equivalent and $\mathsf{q}[c_1, \dots, c_r]$ and $\mathsf{q}[c'_1, \dots, c'_r]$ are equivalent, then $\mathsf{q}[a_1, \dots, a_m, c_1, \dots, c_r]$ and $\mathsf{q}[a'_1, \dots, a'_m, c'_1, \dots, c'_r]$ are equivalent.
   - (v) (Changing two coefficients) Let $m \ge 2$, $i \ne j$, and let $\mathsf{q}[a_i, a_j]$ and $\mathsf{q}[c, d]$ be equivalent. The diagonal form whose coefficients are obtained from $a_1, \dots, a_m$ by replacing the $i$th term by $c$ and the $j$th term by $d$ is equivalent to $\mathsf{q}[a_1, \dots, a_m]$.
5. (Splittings and diagonal forms) Let $m$ and $r$ be natural numbers and let $a_1, \dots, a_m$ and $c_1, \dots, c_r$ be sequences of elements of $F$.
   - (i) Let $W$ and $U$ be subspaces of $V$ with $W \cap U = \{0_V\}$, $W + U = V$ and $U \subseteq \operatorname{Orth}_q(W)$. If $q|_W$ is equivalent to $\mathsf{q}[a_1, \dots, a_m]$ and $q|_U$ is equivalent to $\mathsf{q}[c_1, \dots, c_r]$, then $q$ is equivalent to $\mathsf{q}[a_1, \dots, a_m, c_1, \dots, c_r]$.
   - (ii) Let $g = \mathsf{q}[a_1, \dots, a_m, c_1, \dots, c_r]$ with $a_1, \dots, a_m$ all nonzero. For the subspace $W = \operatorname{span}_F(e_1, \dots, e_m)$ of $F^{m+r}$ we have $\operatorname{Orth}_g(W) = \operatorname{span}_F(e_{m+1}, \dots, e_{m+r})$. The form $g|_W$ is nondegenerate and equivalent to $\mathsf{q}[a_1, \dots, a_m]$, and the restriction of $g$ to $\operatorname{Orth}_g(W)$ is equivalent to $\mathsf{q}[c_1, \dots, c_r]$.
:::

## 직관

$x_1^2 + 6x_1x_2 + 4x_2^2$을 $(x_1 + 3x_2)^2 - 5x_2^2$으로 고치는 것은 중학교에서 배우는 완전제곱식입니다. 변수가 많아도 같은 일을 되풀이하면 섞인 항이 모두 사라집니다. (2)가 이것입니다. 완전제곱식을 만들려면 섞인 항의 계수를 반으로 나누어야 하므로 표수가 $2$가 아니라는 가정이 필요합니다.

기하로 말하면, 값이 $0$이 아닌 벡터 $v$를 하나 고르고, $q$에 관하여 $v$와 직교하는 벡터만 남긴 공간에서 같은 일을 되풀이합니다. 어떤 $v$로 시작해도 되므로 $q$가 갖는 $0$이 아닌 값은 모두 첫 계수가 될 수 있습니다. (3)이 이것입니다. 그래서 동치인 대각형이 하나로 정해지지 않을 수 있습니다.

(4)는 대각형을 다루는 계산 규칙입니다. 계수는 자리를 바꾸어도 되고, 제곱을 곱해도 되고, 두 개씩 짝지어 다른 두 개로 바꾸어도 됩니다. 분수인 계수에 분모의 제곱을 곱해 정수로 만드는 것도 이 규칙입니다.

## 증명

:::idea
값이 $0$이 아닌 벡터 하나를 떼어 내고 남은 조각의 차원에 대한 귀납을 쓴다. 떼어 낼 벡터를 마음대로 정할 수 있다는 것이 (3)이다. (4)와 (5)는 좌표를 늘어놓거나 조각마다 동형사상을 만들어 붙인 것이다.
:::

:::hint
$q$가 영함수가 아니면 $q(v) \ne 0$인 $v$가 있다. $\operatorname{span}_F(v)$로 $V$를 쪼개면 남은 조각의 차원은 얼마인가?
:::

:::hint
$n = 2$이고 $q$가 $\mathsf{q}[e, c]$와 동치이면 두 대칭행렬의 행렬식 $ec$와 $d$는 어떤 관계인가? 여기서 $c$를 $ed$로 바꾸려면 무엇을 곱하면 되는가?
:::

:::proof
"이차형식의 ($n$)", "동치의 ($n$)", "비퇴화의 ($n$)", "쪼개기의 ($n$)"은 차례로 [[quadratic-form-over-a-field|체 위의 이차형식]], [[equivalent-quadratic-forms|이차형식의 동치]], [[nondegenerate-quadratic-form|비퇴화 이차형식]], [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]]의 번호이다.

**(1)** $D = \operatorname{diag}(a_1, \dots, a_m)$은 대칭행렬이고, 이중 합 $\sum_{j=1}^{m} \sum_{k=1}^{m} d_{j,k}\, x_j x_k$에서 $j$마다 안쪽 합은 $k = j$인 항 $a_j x_j^2$만 남는다([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (v)). 따라서 $g = q_D$이고 이차형식의 (5)의 (i)에 의해 $g$는 대칭행렬이 $D$인 이차형식이다. 행렬식은 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)이다. $b_g$의 식은 이차형식의 (4)의 (ii)에서 같은 방법으로 얻는다. $b_g(e_j, e_k)$는 $D$의 $(j, k)$ 성분이다. (ii) 비퇴화의 (1)의 (i)에 의해 $g$가 비퇴화인 것은 정확히 $a_1 \cdots a_m \ne 0$일 때이고, 체는 정역이므로 정확히 모든 $a_k$가 $0$이 아닐 때이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (7)). (iii)은 합의 분배이다.

**(3)의 (i)의 앞 문장과 (2)의 (i)** (2)의 (i)을 $n$에 대한 [[mathematical-induction|귀납]]으로 증명한다. $n = 0$이면 빈 열이다. $n \ge 1$이고 차원이 $n - 1$인 모든 공간에서 성립한다고 하자. $q$가 영함수이면 이차형식의 (3)에 의해 $b_q$의 값이 모두 $0$이므로 아무 기저나 된다. $q$가 영함수가 아니면 $q(v) \ne 0$인 $v \in V$를 하나 잡는다. 아래의 논법 (★)이 $v$를 첫째 항으로 하는 기저를 준다.

(★) $q(v) \ne 0$이라 하고 $W = \operatorname{span}_F(v)$, $U = \operatorname{Orth}_q(W)$로 두자. 쪼개기의 (5)와 (2)에 의해 $W \cap U = \{0_V\}$, $W + U = V$이고 $\dim_F U = n - 1$이다. $q|_U$에 관하여 직교인 $U$의 기저 $v_2, \dots, v_n$을 잡는다. [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (5)의 (ii)에 의해 $v, v_2, \dots, v_n$은 $V$의 기저이다. $v_k \in U$이므로 $b_q(v, v_k) = 0$이고, $j \ne k$이면 $b_q(v_j, v_k) = b_{q|_U}(v_j, v_k) = 0$이다.

(2)의 (i)이 모든 차원에서 증명되었으므로 (★)은 $q(v) \ne 0$인 모든 $v$에 쓸 수 있고, 이것이 (3)의 (i)의 첫 문장이다.

**(2)의 (ii), (iii)** $v_1, \dots, v_n$이 $q$에 관하여 직교인 기저이면 이 기저에 관한 $q$의 대칭행렬은 $\operatorname{diag}(q(v_1), \dots, q(v_n))$이므로, (1)과 동치의 (5)의 (iii)에 의해 $q$는 $\mathsf{q}[q(v_1), \dots, q(v_n)]$과 동치이다. (i)에 의해 그런 기저가 있다. 거꾸로 $T : F^n \to V$가 동형사상이고 $q(Tx) = \mathsf{q}[a_1, \dots, a_n](x)$이면 $v_k = Te_k$로 둔다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)에 의해 이 열은 $V$의 기저이고, 동치의 (2)와 (1)에 의해 $j \ne k$이면 $b_q(v_j, v_k) = 0$이고 $q(v_k) = a_k$이다. (iii)은 (ii)를 $q_A$에 쓰고 동치의 (5)의 (i)을 쓴 것이다. $q_A$의 대칭행렬은 $A$, 대각형의 대칭행렬은 대각행렬이다.

**(3)** (i)의 나머지: (★)의 기저에 (2)의 (ii)를 쓰면 $c_k = q(v_k)$($2 \le k \le n$)이다. $q$가 비퇴화이면 비퇴화의 (2)와 (1)의 (ii)에 의해 계수가 모두 $0$이 아니다. (ii) (i)에 의해 $q$는 $c \ne 0$인 어떤 $\mathsf{q}[e, c]$와 동치이고, (1)과 비퇴화의 (3)의 (i)에 의해 $d = s^2 ec$인 $s \in F^{\times}$가 있다. $ed = c(se)^2$이고 $se \ne 0$이므로 아래의 (4)의 (ii)에 의해 $\mathsf{q}[e, c]$와 $\mathsf{q}[e, ed]$는 동치이다. (4)의 (ii)의 증명은 (3)을 쓰지 않는다.

**(4)** (i) $x \in F^m$에서의 값이 $k$번째 성분이 $x_{\sigma(k)}$인 원소인 함수 $T : F^m \to F^m$은 선형사상이고, $\sigma$의 역함수로 만든 같은 꼴의 사상이 역함수이므로 동형사상이다. [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (2)에 의해
$$
\begin{aligned}
\sum_{k=1}^{m} a_{\sigma(k)} (Tx)_k^2
&= \sum_{k=1}^{m} a_{\sigma(k)} x_{\sigma(k)}^2 \\
&= \sum_{k=1}^{m} a_k x_k^2
\end{aligned}
$$
이다.

(ii) $k$번째 성분이 $s_k x_k$인 원소를 $Tx$라 하면 $T : F^m \to F^m$은 동형사상이고(역함수는 $s_k^{-1}$로 만든 것이다) $\sum_{k=1}^{m} a_k (s_k x_k)^2 = \sum_{k=1}^{m} (a_k s_k^2) x_k^2$이다.

(iii) 동치의 (5)의 (i)에서 $1 \times 1$ 가역행렬 $S = (s)$는 $s \ne 0$이라는 뜻이고 $S^T (a_1) S = (a_1 s^2)$이다.

(iv) $T_1 : F^m \to F^m$과 $T_2 : F^r \to F^r$이 두 동치를 주는 동형사상이라 하자. $x \in F^m$과 $y \in F^r$을 이어 붙인 열을 $(x, y) \in F^{m+r}$로 쓰면 $F^{m+r}$의 원소는 이런 꼴로 한 가지로만 쓰인다. $(x, y)$에서의 값이 $(T_1x, T_2y)$인 함수는 성분마다 계산하므로 선형사상이고, $T_1^{-1}$과 $T_2^{-1}$로 만든 것이 역함수이므로 동형사상이다. 합을 처음 $m$개와 나머지 $r$개로 쪼개면([[finite-sums-in-a-ring|환의 유한 합]]의 (4)와 (5)) 이 사상이 주장하는 동치를 준다.

(v) $m = 2$이면 $(i, j) = (1, 2)$일 때 가정 그대로이고, $(i, j) = (2, 1)$일 때 가정과 (i)이다. $m \ge 3$이면 $\sigma(1) = i$, $\sigma(2) = j$인 전단사 $\sigma : \{1, \dots, m\} \to \{1, \dots, m\}$을 하나 잡는다. 바꾼 열을 $a''_1, \dots, a''_m$이라 하면 $a''_{\sigma(1)} = c$, $a''_{\sigma(2)} = d$이고 $k \ge 3$이면 $a''_{\sigma(k)} = a_{\sigma(k)}$이다. (iv)를 $r = m - 2$와 같은 두 열 $a_{\sigma(3)}, \dots, a_{\sigma(m)}$에 쓰면 $\mathsf{q}[a_{\sigma(1)}, \dots, a_{\sigma(m)}]$과 $\mathsf{q}[a''_{\sigma(1)}, \dots, a''_{\sigma(m)}]$은 동치이다. (i)을 두 번 쓴다.

**(5)** (ii) $F^{m+r}$의 $x$에 대하여 (1)에 의해 $b_g(x, e_k) = a_k x_k$($1 \le k \le m$)이다. $a_k \ne 0$이므로 쪼개기의 (1)에 의해 $x \in \operatorname{Orth}_g(W)$인 것은 정확히 $x_1 = \cdots = x_m = 0$일 때, 곧 $x \in \operatorname{span}_F(e_{m+1}, \dots, e_{m+r})$일 때이다. $e_1, \dots, e_m$은 $g|_W$에 관하여 직교인 $W$의 기저이고 $e_{m+1}, \dots, e_{m+r}$은 $\operatorname{Orth}_g(W)$의 그런 기저이므로 (2)의 (ii)에 의해 두 동치가 성립한다. $g|_W$가 비퇴화인 것은 (1)의 (ii)와 비퇴화의 (2)이다.

(i) (2)의 (ii)의 거꾸로 부분에 의해 $q|_W$에 관하여 직교이고 값이 $a_1, \dots, a_m$인 $W$의 기저와, $q|_U$에 관하여 직교이고 값이 $c_1, \dots, c_r$인 $U$의 기저가 있다. 두 열을 이어 붙인 것은 $V$의 기저이고(체 위의 부분공간의 합과 교집합의 (5)의 (ii)), $U \subseteq \operatorname{Orth}_q(W)$이므로 $q$에 관하여 직교이다. (2)의 (ii)를 쓴다.
:::

## 예시와 반례

:::example[세 변수의 이차형식을 대각화하기]
$\mathbb{Q}^3$ 위의 $q(x) = x_1x_2 + x_2x_3 + x_1x_3$에는 제곱인 항이 없습니다. $v_1 = (1, 1, 0)$에서 $q(v_1) = 1$이고 $b_q(x, v_1) = 2^{-1}(x_1 + x_2 + 2x_3)$입니다. $q$에 관하여 $v_1$과 직교하는 벡터 가운데 $v_2 = (1, -1, 0)$은 $q(v_2) = -1$이고 $b_q(x, v_2) = 2^{-1}(x_2 - x_1)$입니다. $q$에 관하여 두 벡터 모두와 직교하는 것은 $v_3 = (1, 1, -1)$의 배수이고 $q(v_3) = -1$입니다. 따라서 $q$는 $\mathsf{q}[1, -1, -1]$과 동치입니다. 대칭행렬의 행렬식은 $1/4$이고 $1 \cdot (-1) \cdot (-1) = 1 = 2^2 \cdot (1/4)$이므로 행렬식의 관계와도 맞습니다.
:::

:::example[계수를 정수로 고치기]
$\mathbb{Q}$에서 $\mathsf{q}[2/3, 5/12]$는 첫 계수에 $3^2$, 둘째 계수에 $6^2$을 곱한 $\mathsf{q}[6, 15]$와 동치입니다. (4)의 (ii)입니다. 유리수 계수의 대각형은 이렇게 언제나 정수 계수의 대각형과 동치입니다.
:::

:::example[다른 값에서 시작하기]
$\mathbb{Q}$에서 $g = \mathsf{q}[1, 1]$은 $g(2, 1) = 5$이고 행렬식이 $1$이므로, (3)의 (ii)에 의해 $\mathsf{q}[5, 5]$와 동치입니다. 실제로 $(2y_1 - y_2)^2 + (y_1 + 2y_2)^2 = 5y_1^2 + 5y_2^2$입니다. $g$와 동치인 대각형은 하나가 아닙니다.
:::

:::counterexample[표수가 2 인 체의 $x_1x_2$]
$\mathbb{Z}_2^2$ 위의 $f(x) = x_1x_2$는 가역행렬로 변수를 바꾸어 $a_1y_1^2 + a_2y_2^2$ 꼴로 만들 수 없습니다. $\mathbb{Z}_2$에서 $a_1y_1^2 + a_2y_2^2$은 $(y + z)$에서의 값이 $y$와 $z$에서의 값의 합인데, $f(1, 0) + f(0, 1) = 0$이고 $f(1, 1) = 1$입니다. 표수의 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$q$가 퇴화하면 (2)의 대각형은 어떤 모양인가?]
계수 가운데 $0$이 있습니다. (1)의 (ii)와 비퇴화성이 동치로 보존된다는 것에 의해, $q$와 동치인 모든 대각형에 $0$인 계수가 적어도 하나 있습니다. $q$가 영함수이면 모든 계수가 $0$입니다.
:::

:::check[$\mathbb{R}$ 위에서 대각형의 계수를 어디까지 간단하게 만들 수 있는가?]
모든 계수를 $1$, $-1$, $0$ 가운데 하나로 만들 수 있습니다. $a > 0$이면 $a = (\sqrt{a})^2$이고 $a < 0$이면 $a = -(\sqrt{-a})^2$이므로 (4)의 (ii)를 씁니다.
:::

:::check[(4)의 (v)에서 $\mathsf{q}[a_i, a_j]$와 $\mathsf{q}[c, d]$가 비퇴화이면 $cd$와 $a_ia_j$는 어떤 관계인가?]
$cd = s^2 a_ia_j$인 $s \in F^{\times}$가 있습니다. (1)의 (i)에 의해 두 수는 두 대칭행렬의 행렬식이고, 동치인 이차형식의 행렬식은 $F^{\times}$의 제곱을 곱하는 차이만 있습니다.
:::
