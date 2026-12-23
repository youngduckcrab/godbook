---
title: 비퇴화 이차형식
title_en: Nondegenerate Quadratic Forms
aliases: [퇴화하는 이차형식, 이차형식의 비퇴화성, nondegenerate quadratic form, regular quadratic form, radical of a quadratic form]
kind: definition
field: linear-algebra
msc: ["11E04", "15A63"]
level: undergrad
summary: 모든 벡터와의 쌍선형 범함수의 값이 0 인 벡터가 영벡터뿐인 이차형식을 비퇴화라 한다. 이것은 대칭행렬의 행렬식이 0 이 아닌 것과 같고, 그 행렬식은 0 이 아닌 원소의 제곱을 곱하는 차이를 빼고 이차형식이 정한다. 비퇴화이면 모든 선형 범함수가 벡터 하나로 나타난다.
proof: full
requires: [dimension-over-a-field, field, characteristic-of-a-ring, quadratic-form-over-a-field, equivalent-quadratic-forms, bilinear-map-over-a-field, dual-space, linear-maps-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.1절 Quadratic Spaces and Modules, 1.1.1소절 Quadratic Spaces, Definition and Lemma 1.5, Definition and Lemma 1.6, p.2–3; 1.1.2소절 Quadratic Modules, Proposition 1.19 뒤의 본문, p.7; Example 1.20 뒤의 본문, Definition 1.21, p.8; 1.2절 Orthogonal splittings and orthogonal groups, Example 1.30, p.10"
    checked: original
    note: "출처는 모든 벡터와의 b 의 값이 0 인 벡터 전체를 radical 이라 하고(Definition and Lemma 1.6, Definition 1.21), v 를 b(v, ·) 로 보내는 사상이 단사이면 non degenerate, 동형사상이면 regular 라 하며, 체 위의 유한차원 공간에서 둘이 같다고 적는다(p.7). 이 항목의 비퇴화는 radical 이 {0} 인 것이고, (4)는 그 사상이 전단사라는 것이다. (1)의 (i)에 해당하는 행렬식의 판정도 p.7 의 본문에 있다. (3)은 Definition and Lemma 1.5 가 말하는 행렬식이다. (5)의 (i)에 있는 q(x) = 0 은 Definition and Lemma 1.6 에 있다. 그 정리가 radical 로 나눈 몫공간에 이차형식을 정할 수 있다고 하는 것은 (5)의 (i)의 q(x + y) = q(y) 와 같은 내용이다. p.8 의 본문은 q(x) ≠ 0 인 1차원 공간이 regular 라고 적는다(예시 '1차원의 경우'). 반례 '비퇴화인 이차형식을 부분공간으로 제한하기' 와 같은 현상을 Example 1.30 이 x₁x₂ 에서 적는다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2절 Background, Hilbert symbols and Dimension 2, p.4"
    checked: original
    note: "출처는 대칭행렬의 계수가 공간의 차원과 같은 이차형식을 non-degenerate 라 한다. (1)의 (i)에 의해 이 항목의 뜻과 같다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms 절, Orthogonality 소절, Lemma nondegenerate_iff_to_dual_bijective, blueprint/src/quadratic_forms.tex:85–95"
    checked: original
    note: "비퇴화인 것이 v 를 b(v, ·) 로 보내는 사상이 전단사인 것과 같다는 보조정리로, (4)와 겹친다."
  - ref: mathlib4-quadratic-forms
    loc: "discr_smul, LinearAlgebra/QuadraticForm/Basic.lean:1274–1275; separatingLeft_of_anisotropic, 같은 파일 1088–1094"
    checked: original
    note: "discr_smul 은 이차형식에 a 를 곱하면 행렬식에 a 의 (차원)제곱이 곱해진다는 것으로 (3)의 (ii)이다. separatingLeft_of_anisotropic 은 (5)의 (ii)이다."
  - ref: chebolu-et-al-witt-cancellation
    loc: "3절 Witt Cancellation: geometric approach, p.5; 5절 What is the Witt ring of quadratic forms?, p.8–9"
    checked: original
    note: "출처의 non-degenerate 는 이 항목의 비퇴화와 같은 뜻이다. 5절은 모든 이차형식의 공간이 비퇴화인 조각과, 모든 벡터와 직교하는 벡터 전체인 조각으로 쪼개진다고 적고, 뒤의 조각에서 쌍선형 형식이 0 이라고 적는다. (5)의 (i)과 겹친다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $V$는 $F$ 위의 유한차원 벡터공간이며 $q$는 $V$ 위의 이차형식이다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 이차형식, $b_q$, 기저에 관한 대칭행렬, $cq$는 [[quadratic-form-over-a-field|체 위의 이차형식]]의 것이고, 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 선형 범함수와 쌍대공간 $V^\vee$는 [[dual-space|쌍대공간과 쌍대기저]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다.

**비퇴화.** $q$가 **비퇴화**(nondegenerate)인 것은 정확히 모든 $x \in V$에 대하여, 모든 $y \in V$에서 $b_q(x, y) = 0$이면 $x = 0_V$일 때이다. 비퇴화가 아닌 이차형식은 **퇴화한다**(degenerate)고 한다. 곧 $q$가 퇴화하는 것은 정확히 $x \ne 0_V$이고 모든 $y \in V$에서 $b_q(x, y) = 0$인 $x \in V$가 있을 때이다.

다음이 성립한다.

1. (행렬식 판정)
   - (i) $\dim_F V = n \ge 1$이고 $A$가 $V$의 한 기저에 관한 $q$의 대칭행렬이면, $q$가 비퇴화인 것은 정확히 $\det A \ne 0$일 때이다.
   - (ii) $V = \{0_V\}$ 위의 이차형식은 비퇴화이다. $V \ne \{0_V\}$ 위의 영함수는 퇴화한다.
2. (동치와 스칼라배) $q$와 동치인 이차형식이 비퇴화인 것은 정확히 $q$가 비퇴화일 때이다. $c \in F$이고 $c \ne 0$이면 $cq$가 비퇴화인 것도 정확히 $q$가 비퇴화일 때이다.
3. (행렬식) $\dim_F V = n \ge 1$이고 $A$가 $V$의 한 기저에 관한 $q$의 대칭행렬이라 하자.
   - (i) $A'$이 $V$의 다른 기저에 관한 $q$의 대칭행렬이거나 $q$와 동치인 이차형식의 한 기저에 관한 대칭행렬이면, $\det A' = s^2 \det A$이고 $s \ne 0$인 $s \in F$가 있다. 이것을 $q$의 대칭행렬의 행렬식은 **$F^{\times}$의 제곱을 곱하는 차이를 빼고 정해진다**고 말한다.
   - (ii) $c \in F$이면 같은 기저에 관한 $cq$의 대칭행렬의 행렬식은 $c^n \det A$이다.
4. (범함수를 나타내는 벡터) $q$가 비퇴화이면, 모든 $f \in V^\vee$에 대하여 모든 $x \in V$에서 $f(x) = b_q(v, x)$인 $v \in V$가 정확히 하나 있다.
5. (퇴화하는 경우)
   - (i) $x \in V$이고 모든 $y \in V$에서 $b_q(x, y) = 0$이면, $q(x) = 0$이고 모든 $y \in V$에서 $q(x + y) = q(y)$이다.
   - (ii) $x \ne 0_V$인 모든 $x \in V$에서 $q(x) \ne 0$이면 $q$는 비퇴화이다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, let $V$ be a finite-dimensional vector space over $F$ and let $q$ be a quadratic form on $V$.

**Nondegeneracy.** $q$ is **nondegenerate** if and only if, for every $x \in V$, whenever $b_q(x, y) = 0$ for all $y \in V$ we have $x = 0_V$. A quadratic form that is not nondegenerate is called **degenerate**. Thus $q$ is degenerate if and only if there is $x \in V$ with $x \ne 0_V$ and $b_q(x, y) = 0$ for all $y \in V$.

The following hold.

1. (Determinant criterion)
   - (i) If $\dim_F V = n \ge 1$ and $A$ is the symmetric matrix of $q$ with respect to a basis of $V$, then $q$ is nondegenerate if and only if $\det A \ne 0$.
   - (ii) The quadratic form on $V = \{0_V\}$ is nondegenerate. The zero function on $V \ne \{0_V\}$ is degenerate.
2. (Equivalence and scalar multiples) A quadratic form equivalent to $q$ is nondegenerate if and only if $q$ is nondegenerate. If $c \in F$ and $c \ne 0$, then $cq$ is also nondegenerate if and only if $q$ is nondegenerate.
3. (Determinant) Let $\dim_F V = n \ge 1$ and let $A$ be the symmetric matrix of $q$ with respect to a basis of $V$.
   - (i) If $A'$ is the symmetric matrix of $q$ with respect to another basis of $V$, or the symmetric matrix of a quadratic form equivalent to $q$ with respect to some basis, then there is $s \in F$ with $s \ne 0$ and $\det A' = s^2 \det A$. We express this by saying that the determinant of the symmetric matrix of $q$ is **determined up to multiplication by squares of $F^{\times}$**.
   - (ii) If $c \in F$, then the determinant of the symmetric matrix of $cq$ with respect to the same basis is $c^n \det A$.
4. (Vector representing a functional) If $q$ is nondegenerate, then for every $f \in V^\vee$ there is exactly one $v \in V$ with $f(x) = b_q(v, x)$ for all $x \in V$.
5. (Degenerate case)
   - (i) If $x \in V$ and $b_q(x, y) = 0$ for all $y \in V$, then $q(x) = 0$ and $q(x + y) = q(y)$ for all $y \in V$.
   - (ii) If $q(x) \ne 0$ for every $x \in V$ with $x \ne 0_V$, then $q$ is nondegenerate.
:::

## 직관

변수가 셋이라고 적어 놓았지만 실제로는 두 변수만 쓰는 식이 있습니다. $\mathbb{Q}^3$ 위의 $x_1^2 + x_2^2$은 셋째 자리를 아무리 바꾸어도 값이 그대로입니다. $(x_1 + x_3)^2 + x_2^2$은 겉으로는 세 변수를 모두 쓰지만, 방향 $(1, 0, -1)$로 움직이면 값이 바뀌지 않습니다. 이렇게 아무 영향이 없는 방향이 있으면 이차형식이 퇴화한다고 합니다.

(5)의 (i)이 이 그림입니다. $b_q(x, y)$가 모든 $y$에서 $0$이면 $x$만큼 움직여도 $q$의 값이 그대로입니다. 비퇴화는 그런 방향이 없다는 말이고, 모든 변수를 정말로 쓰고 있다는 뜻입니다.

비퇴화는 $0$이 아닌 벡터에서 값이 $0$이 되지 않는다는 뜻이 아닙니다. $x_1^2 - x_2^2$은 $(1, 1)$에서 $0$이지만 비퇴화입니다. (5)의 (ii)는 한 방향만 말합니다.

## 증명

:::proof
"이차형식의 ($n$)"은 [[quadratic-form-over-a-field|체 위의 이차형식]]의 번호이다.

**(1)** (i) 기저를 $v_1, \dots, v_n$이라 하고 $x = \sum_{k=1}^{n} \xi_k v_k$, $\xi = (\xi_1, \dots, \xi_n) \in F^n$이라 하자. 이차형식의 (4)의 (ii)와 $b_q$의 대칭성에 의해 $j \in \{1, \dots, n\}$에서 $b_q(x, v_j) = b_q(v_j, x) = (A\xi)_j$이다. $V$의 원소는 $v_1, \dots, v_n$의 일차결합이므로 [[bilinear-map-over-a-field|쌍선형사상]]의 (2)에 의해, 모든 $y$에서 $b_q(x, y) = 0$인 것은 정확히 모든 $j$에서 $b_q(x, v_j) = 0$일 때, 곧 $A\xi = 0$일 때이다. $x = 0_V$인 것은 정확히 $\xi = 0$일 때이다. 따라서 $q$가 퇴화하는 것은 정확히 $A\xi = 0$이고 $\xi \ne 0$인 $\xi$가 있을 때이고, [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)의 (ㄱ)에 의해 정확히 $\det A = 0$일 때이다.

(ii) $V = \{0_V\}$이면 $x = 0_V$뿐이다. $q$가 영함수이면 이차형식의 (3)에 의해 $b_q$의 값이 모두 $0$이므로 $V$의 $0_V$가 아닌 원소가 퇴화의 조건을 만족한다.

**(2)** $T : V' \to V$가 동형사상이고 모든 $x \in V'$에서 $q(Tx) = q'(x)$라 하자. $q$가 비퇴화이고 $x \in V'$이 모든 $y \in V'$에서 $b_{q'}(x, y) = 0$이라 하자. [[equivalent-quadratic-forms|이차형식의 동치]]의 (2)에 의해 $b_q(Tx, Ty) = 0$이고, $T$가 전사이므로 모든 $z \in V$에서 $b_q(Tx, z) = 0$이다. 그래서 $Tx = 0_V$이고 $T$가 단사이므로 $x = 0_{V'}$이다. 반대 방향은 이차형식의 동치의 (1)에 의해 $q$와 $q'$의 자리를 바꾸어 같다. $c \ne 0$이면 $b_{cq}(x, y) = c\,b_q(x, y)$(이차형식의 (6)의 (ii))가 $0$인 것은 정확히 $b_q(x, y) = 0$일 때이므로 두 조건이 같다.

**(3)** (i) 이차형식의 동치의 (5)의 (i), (ii)와 (6)이다. (ii) $cq$의 대칭행렬은 $cA$이고(이차형식의 (6)의 (ii)), [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (iii)에 의해 $\det(cA) = c^n \det A$이다.

**(4)** $v \in V$에 대하여 $x$에서의 값이 $b_q(v, x)$인 함수를 $\lambda_v$라 하자. $b_q$가 쌍선형이므로 $\lambda_v \in V^\vee$이고, $v$에서의 값이 $\lambda_v$인 함수 $\lambda : V \to V^\vee$는 선형사상이다. $\lambda_v$가 영사상이면 모든 $x$에서 $b_q(v, x) = 0$이므로 $v = 0_V$이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $\lambda$는 단사이다. [[dual-space|쌍대공간과 쌍대기저]]의 (3)에 의해 $V^\vee$는 유한차원이고 $\dim_F V^\vee = \dim_F V$이므로 체 위의 선형사상과 핵의 (6)에 의해 $\lambda$는 전단사이다. 이것이 주장이다.

**(5)** (i) $q(x) = b_q(x, x) = 0$이고, 이차형식의 (2)에 의해 $q(x + y) = q(x) + 2b_q(x, y) + q(y) = q(y)$이다. (ii) $x$가 모든 $y$에서 $b_q(x, y) = 0$이면 (i)에 의해 $q(x) = 0$이므로 가정에 의해 $x = 0_V$이다.
:::

## 예시와 반례

:::example[1차원의 경우]
$F^1$ 위의 $a x_1^2$은 대칭행렬이 $(a)$이므로 (1)의 (i)에 의해 $a \ne 0$일 때만 비퇴화입니다.
:::

:::example[방향 하나가 값에 영향을 주지 않는 이차형식]
$\mathbb{Q}^3$ 위의 $q(x) = (x_1 + x_3)^2 + x_2^2$의 대칭행렬은 $\begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$이고 첫째 행과 셋째 행이 같아 행렬식이 $0$입니다. $x = (1, 0, -1)$이 모든 $y$에서 $b_q(x, y) = 0$인 벡터입니다. (5)의 (i)대로 $q(x + y) = q(y)$입니다.
:::

:::example[범함수를 나타내는 벡터 구하기]
$\mathbb{Q}^2$ 위의 $q(x) = x_1^2 + 6x_1x_2 + 4x_2^2$은 행렬식이 $-5$이므로 비퇴화입니다. $f(x) = x_2$를 $b_q(v, x)$로 쓰는 $v$는 $v_1 + 3v_2 = 0$, $3v_1 + 4v_2 = 1$을 풀어 $v = (3/5, -1/5)$입니다.
:::

:::counterexample[비퇴화인 이차형식을 부분공간으로 제한하기]
$F^2$ 위의 $q(x) = x_1^2 - x_2^2$은 행렬식이 $-1$이므로 비퇴화입니다. $W = \operatorname{span}_F((1, 1))$로 제한하면 $q(c, c) = 0$이므로 $W$ 위의 영함수이고, (1)의 (ii)에 의해 퇴화합니다. 부분공간으로 제한할 때 비퇴화성은 보존되지 않을 수 있습니다.
:::

## 확인 질문

:::check[비퇴화인 이차형식에서 $q(x) = 0$이고 $x \ne 0$인 $x$가 있을 수 있는가?]
있을 수 있습니다. $x_1^2 - x_2^2$은 비퇴화이고 $(1, 1)$에서 $0$입니다. 그런 $x$에 대해서도 비퇴화이면 $b_q(x, y) \ne 0$인 $y$가 있습니다. 여기서는 $y = (1, 0)$에서 $b_q(x, y) = 1$입니다.
:::

:::check[$q$와 $q'$이 $2$차원 공간 위의 비퇴화 이차형식이고 $cq$와 $q'$이 동치이면, 두 대칭행렬의 행렬식의 비는 $F$에서 제곱인가?]
그렇습니다. (3)의 (ii)에 의해 $cq$의 행렬식은 $c^2 \det A$이고, $cq$가 비퇴화이므로 $c \ne 0$입니다. (3)의 (i)에 의해 $\det A' = s^2c^2 \det A = (sc)^2 \det A$입니다. 차원이 홀수이면 $c^n$이 제곱이 아닐 수 있어 이 논법을 쓸 수 없습니다.
:::
