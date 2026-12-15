---
title: 체 위의 대각합
title_en: Trace over a Field
aliases: [대각합 (체), 체 위의 정사각행렬의 대각합, 복소 행렬의 대각합, tr A, trace over a field, trace of a matrix over a field]
kind: definition
field: linear-algebra
msc: ["15A15"]
level: undergrad
summary: 체 F 위의 n × n 행렬 A 의 대각합 tr A 를 대각성분의 합으로 정의하고, 대각합이 선형이라는 것, 전치와 단위행렬의 대각합, 크기가 다른 두 행렬의 곱에 대한 tr(AB) = tr(BA), 닮은 행렬의 대각합이 같다는 것, 체의 준동형과 켤레전치에서의 대각합, 실행렬에서 선형대수의 대각합과 같다는 것을 증명한다.
requires: [field, finite-integral-domain-is-a-field, integers-modulo-n, ring-homomorphism, power-in-a-group, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, vector-space-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, conjugate-transpose, complex-conjugate, finite-sum-of-vectors, trace]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "9장 Character Theory, Exercise 9.3, Exercise 9.4, p.43"
    checked: original
    note: "출처 Exercise 9.3(p.43)은 A, B ∈ GLn(k) 에 대하여 tr(AB) = tr(BA) 와 tr(A) = tr(BAB⁻¹) 를 보이라는 연습문제이다. 출처는 대각합을 정의하지 않고 쓴다. 이 항목의 (3)은 가역성을 가정하지 않고 크기가 m × n 과 n × m 인 두 행렬에 대해 진술하고, (4)가 둘째 등식이다. Exercise 9.4(p.43)는 이것을 'trace is an invariant of the conjugacy classes of GLn(k)' 라고 다시 적는다."
  - ref: treil-linear-algebra-done-wrong
    loc: "1장 5.5 Trace and matrix multiplication, Theorem 5.1, p.23; 2장 연습문제 8.5, p.73"
    checked: original
    note: "출처 1장 5.5(p.23)는 정사각행렬의 대각합을 대각성분의 합 Σ a_{k,k} 로 정의하고, Theorem 5.1(p.23)은 A 가 m × n, B 가 n × m 이면 trace(AB) = trace(BA) 라고 진술한다. 증명은 문제 5.6(p.24)으로 남기고, 본문은 두 방법의 개요(AB 와 BA 의 대각성분의 합을 직접 비교하는 것, X 에 trace(AX) 를 대응시키는 사상과 trace(XA) 를 대응시키는 사상을 행렬 단위에서 비교하는 것)만 적는다. 이 항목의 (3)의 증명은 앞의 방법이다. 출처는 머리말에서 스칼라를 실수나 복소수로 한다. 2장 연습문제 8.5(p.73)는 닮은 행렬의 대각합이 같다는 것을 보이라고 한다. 이 항목은 같은 정의와 진술을 아무 체 위에서 한다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 순열 사상 L_σ 를 (7)로 진술에 올렸다"
added: 2026-12-15
---

:::statement
$F$는 [[field|체]]이다. 행렬 $M_{m \times n}(F)$, 성분 $a_{j,k}$, 대각성분, 단위행렬 $I_n$, 영행렬 $O$, 성분마다 옮긴 행렬 $\varphi(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱 $AB$와 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 것이다. 열의 합 $\sum_{k=1}^{n}$과 정수배 $q \cdot a$는 [[finite-sums-in-a-ring|환의 유한 합]]과 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다. 아래에서 $m$, $n$은 자연수이다.

**대각합.** $A \in M_{n \times n}(F)$이면 $F$의 원소
$$
\operatorname{tr} A = \sum_{k=1}^{n} a_{k,k}
$$
를 $A$의 **대각합**(trace)이라 한다. 대각합은 정사각행렬에만 정의한다. 합이나 곱으로 나타낸 행렬의 대각합은 $\operatorname{tr}(A + B)$, $\operatorname{tr}(AB)$처럼 괄호를 쳐 쓴다.

다음이 성립한다. $A, B \in M_{n \times n}(F)$이고 $\alpha \in F$이다.

1. (선형) $\operatorname{tr}(A + B) = \operatorname{tr} A + \operatorname{tr} B$이고 $\operatorname{tr}(\alpha A) = \alpha \operatorname{tr} A$이다. 따라서 $A$에서의 값이 $\operatorname{tr} A$인 함수 $M_{n \times n}(F) \to F$(이 함수도 $\operatorname{tr}$로 쓴다)는 $F$-선형사상이다. 또 $\operatorname{tr} O = 0$, $\operatorname{tr}(-A) = -\operatorname{tr} A$, $\operatorname{tr}(A - B) = \operatorname{tr} A - \operatorname{tr} B$이다.
2. (전치, 단위행렬, 대각행렬) $\operatorname{tr} A^T = \operatorname{tr} A$이다. $\operatorname{tr} I_n = n \cdot 1$이고, $c \in F$이면 $\operatorname{tr}(cI_n) = n \cdot c$이다. $d_1, \dots, d_n \in F$이면 $\operatorname{tr} \operatorname{diag}(d_1, \dots, d_n) = \sum_{k=1}^{n} d_k$이다. $n = 1$이면 $\operatorname{tr} A = a_{1,1}$이다.
3. (곱의 순서) $C \in M_{m \times n}(F)$, $D \in M_{n \times m}(F)$이면 $CD \in M_{m \times m}(F)$, $DC \in M_{n \times n}(F)$이고
   $$
   \operatorname{tr}(CD) = \operatorname{tr}(DC)
   $$
   이다.
4. (닮음) $Q \in M_{n \times n}(F)$가 가역이면 $\operatorname{tr}(Q^{-1}AQ) = \operatorname{tr} A$이고 $\operatorname{tr}(QAQ^{-1}) = \operatorname{tr} A$이다. 따라서 $A$와 $B$가 닮았으면 $\operatorname{tr} A = \operatorname{tr} B$이다.
5. (체 사이의 준동형) $K$가 체이고 $\varphi : F \to K$가 [[ring-homomorphism|환 준동형]]이면 $\operatorname{tr} \varphi(A) = \varphi(\operatorname{tr} A)$이다. 특히 실행렬 $A_0$에 대해 $\operatorname{tr} \iota(A_0) = \iota(\operatorname{tr} A_0)$이고, 복소 행렬 $M$에 대해 $\operatorname{tr} \overline{M} = \overline{\operatorname{tr} M}$이다($\iota$, $\overline{M}$은 환 위의 행렬의 (8)의 것이다).
6. (켤레전치) $M \in M_{n \times n}(\mathbb{C})$이면 [[conjugate-transpose|켤레전치]] $M^*$에 대해 $\operatorname{tr} M^* = \overline{\operatorname{tr} M}$이다.
7. (실수의 경우) $F = \mathbb{R}$이면 $A$의 이 항목의 $\operatorname{tr} A$는 [[trace|대각합]]의 $\operatorname{tr} A$와 같다.
:::

:::english
$F$ is a field. Matrices $M_{m \times n}(F)$, entries $a_{j,k}$, diagonal entries, the identity matrix $I_n$, the zero matrix $O$, and entrywise images $\varphi(A)$ are as in the entry on matrices over a ring; products $AB$ and transposes $A^T$ as in the entry on products and transposes of matrices over a ring; inverse matrices as in the entry on invertible matrices over a field; and similarity as in the entry on matrices with respect to bases over a field. Sums $\sum_{k=1}^{n}$ of sequences and integer multiples $q \cdot a$ are those of the entry on finite sums in a ring and of item (4) of the entry on powers in a group. Below, $m$ and $n$ are natural numbers.

**Trace.** For $A \in M_{n \times n}(F)$, the element
$$
\operatorname{tr} A = \sum_{k=1}^{n} a_{k,k}
$$
of $F$ is called the **trace** of $A$. The trace is defined only for square matrices. For a matrix written as a sum or product we write $\operatorname{tr}(A + B)$, $\operatorname{tr}(AB)$ with parentheses.

The following hold, where $A, B \in M_{n \times n}(F)$ and $\alpha \in F$.

1. (Linearity) $\operatorname{tr}(A + B) = \operatorname{tr} A + \operatorname{tr} B$ and $\operatorname{tr}(\alpha A) = \alpha \operatorname{tr} A$. Hence the function $M_{n \times n}(F) \to F$ with value $\operatorname{tr} A$ at $A$ (also written $\operatorname{tr}$) is $F$-linear. Moreover $\operatorname{tr} O = 0$, $\operatorname{tr}(-A) = -\operatorname{tr} A$, and $\operatorname{tr}(A - B) = \operatorname{tr} A - \operatorname{tr} B$.
2. (Transpose, identity, diagonal matrices) $\operatorname{tr} A^T = \operatorname{tr} A$. We have $\operatorname{tr} I_n = n \cdot 1$, and $\operatorname{tr}(cI_n) = n \cdot c$ for $c \in F$. For $d_1, \dots, d_n \in F$, $\operatorname{tr} \operatorname{diag}(d_1, \dots, d_n) = \sum_{k=1}^{n} d_k$. If $n = 1$, then $\operatorname{tr} A = a_{1,1}$.
3. (Order of a product) If $C \in M_{m \times n}(F)$ and $D \in M_{n \times m}(F)$, then $CD \in M_{m \times m}(F)$, $DC \in M_{n \times n}(F)$, and
   $$
   \operatorname{tr}(CD) = \operatorname{tr}(DC).
   $$
4. (Similarity) If $Q \in M_{n \times n}(F)$ is invertible, then $\operatorname{tr}(Q^{-1}AQ) = \operatorname{tr} A$ and $\operatorname{tr}(QAQ^{-1}) = \operatorname{tr} A$. Hence similar matrices $A$ and $B$ have $\operatorname{tr} A = \operatorname{tr} B$.
5. (Homomorphisms between fields) If $K$ is a field and $\varphi : F \to K$ is a ring homomorphism, then $\operatorname{tr} \varphi(A) = \varphi(\operatorname{tr} A)$. In particular, $\operatorname{tr} \iota(A_0) = \iota(\operatorname{tr} A_0)$ for a real matrix $A_0$, and $\operatorname{tr} \overline{M} = \overline{\operatorname{tr} M}$ for a complex matrix $M$ ($\iota$ and $\overline{M}$ are those of item (8) of the entry on matrices over a ring).
6. (Conjugate transpose) If $M \in M_{n \times n}(\mathbb{C})$, then the conjugate transpose $M^*$ satisfies $\operatorname{tr} M^* = \overline{\operatorname{tr} M}$.
7. (The real case) If $F = \mathbb{R}$, then $\operatorname{tr} A$ of this entry equals $\operatorname{tr} A$ of the entry on the trace.
:::

## 직관

대각합은 정사각형 표의 왼쪽 위에서 오른쪽 아래로 가는 대각선의 수를 더한 것입니다. 실수 행렬에서 이미 쓰던 정의를 그대로 아무 체로 옮긴 것이고, 성분이 복소수이든 $\mathbb{Z}_p$의 원소이든 같은 식입니다.

대각합이 쓸모 있는 까닭은 (3)과 (4)입니다. 곱 $CD$와 $DC$는 크기부터 다를 수 있는데도 대각합은 같고, 그래서 기저를 바꾸는 $Q^{-1}AQ$에서도 대각합은 변하지 않습니다. 같은 선형사상을 다른 좌표로 적은 행렬들이 모두 같은 대각합을 갖는다는 뜻이고, 이것이 다음 항목에서 선형사상의 대각합을 정할 수 있게 합니다. 표현론에서 지표는 표현 행렬의 대각합이며, 그 값이 기저에 무관하다는 것이 이 성질입니다.

## 성질의 증명

:::proof
**1의 증명.** 환 위의 행렬의 덧셈과 스칼라배는 성분마다 하므로 $A + B$, $\alpha A$의 $(k, k)$ 성분은 $a_{k,k} + b_{k,k}$, $\alpha a_{k,k}$이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (i)과 (9)에 의해 $\operatorname{tr}(A + B) = \operatorname{tr} A + \operatorname{tr} B$, $\operatorname{tr}(\alpha A) = \alpha \operatorname{tr} A$이다. 이 둘이 선형이라는 뜻이다([[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv)로 $F$를 $F$ 위의 벡터공간으로 본다). 영행렬의 대각성분은 모두 $0$이므로 그 (6)의 (iv)에 의해 $\operatorname{tr} O = 0$이고, 나머지 두 등식은 그 (6)의 (ii)이다.

**2의 증명.** $A^T$의 $(k, k)$ 성분은 $a_{k,k}$이므로 환의 유한 합의 (3)에 의해 $\operatorname{tr} A^T = \operatorname{tr} A$이다. $\operatorname{diag}(d_1, \dots, d_n)$의 $(k, k)$ 성분은 $d_k$이므로 그 대각합은 $\sum_{k=1}^{n} d_k$이다. $cI_n$의 대각성분은 모두 $c$이므로 환의 유한 합의 (6)의 (iv)에 의해 $\operatorname{tr}(cI_n) = (n - 1 + 1) \cdot c = n \cdot c$이고, $c = 1$이면 $\operatorname{tr} I_n = n \cdot 1$이다. $n = 1$이면 환의 유한 합의 (1)에 의해 $\sum_{k=1}^{1} a_{k,k} = a_{1,1}$이다.

**3의 증명.** $CD$의 $(j, j)$ 성분은 $\sum_{l=1}^{n} c_{j,l} d_{l,j}$이고 $DC$의 $(l, l)$ 성분은 $\sum_{j=1}^{m} d_{l,j} c_{j,l}$이다. 따라서
$$
\begin{aligned}
\operatorname{tr}(CD) &= \sum_{j=1}^{m} \sum_{l=1}^{n} c_{j,l} d_{l,j} \\
&= \sum_{l=1}^{n} \sum_{j=1}^{m} c_{j,l} d_{l,j} \\
&= \sum_{l=1}^{n} \sum_{j=1}^{m} d_{l,j} c_{j,l} = \operatorname{tr}(DC)
\end{aligned}
$$
이다. 둘째 등식은 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열]]의 (4)이고, 셋째 등식은 $F$의 곱셈의 교환법칙과 환의 유한 합의 (3)이다.

**4의 증명.** (3)을 $C = Q^{-1}$, $D = AQ$에 쓰면 $\operatorname{tr}(Q^{-1}(AQ)) = \operatorname{tr}((AQ)Q^{-1})$이고, [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3)과 (4)에 의해 $(AQ)Q^{-1} = A(QQ^{-1}) = AI_n = A$이며 $Q^{-1}(AQ) = Q^{-1}AQ$이다. 둘째 등식은 첫째 등식을 가역행렬 $Q^{-1}$([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (5)의 (ii))에 쓴 것이다. $A$와 $B$가 닮았으면 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 닮음의 정의에 의해 $B = Q^{-1}AQ$인 가역행렬 $Q$가 있다.

**5의 증명.** 환 준동형은 덧셈군 사이의 군 준동형이므로 환의 유한 합의 (7)에 의해 $\varphi\bigl(\sum_{k} a_{k,k}\bigr) = \sum_{k} \varphi(a_{k,k})$이고, 오른쪽은 $\varphi(A)$의 대각성분의 합이다. $\iota$와 켤레를 취하는 함수는 환 위의 행렬의 (8)의 (i)에 의해 환 준동형이다.

**6의 증명.** 켤레전치의 (1)에 의해 $M^* = \overline{M^T}$이다. (5)와 (2)에 의해 $\operatorname{tr} M^* = \overline{\operatorname{tr} M^T} = \overline{\operatorname{tr} M}$이다.

**7의 증명.** 환 위의 행렬의 (7)에 의해 실행렬의 성분과 대각성분은 [[trace|대각합]]이 쓰는 행렬의 것과 같다. 대각합의 정의의 $a_{1,1} + \cdots + a_{n,n}$은 [[finite-sum-of-vectors|벡터의 유한 합]]을 $\mathbb{R}$에 쓴 실수의 열의 합이고, 환의 유한 합의 (10)에 의해 덧셈군 $(\mathbb{R}, +)$에서의 $\sum_{k=1}^{n} a_{k,k}$와 같다. $\blacksquare$
:::

## 예시와 반례

:::example[크기가 다른 두 곱의 대각합]
$C$가 첫째 행이 $(1, 2, 0)$, 둘째 행이 $(0, -1, 3)$인 $2 \times 3$ 실행렬이고, $D$가 첫째 행이 $(2, 1)$, 둘째 행이 $(0, 1)$, 셋째 행이 $(1, 1)$인 $3 \times 2$ 실행렬이라 합시다. $CD$는 첫째 행이 $(2, 3)$, 둘째 행이 $(3, 2)$인 $2 \times 2$ 행렬이고 대각합은 $4$입니다. $DC$는 첫째 행이 $(2, 3, 3)$, 둘째 행이 $(0, -1, 3)$, 셋째 행이 $(1, 1, 3)$인 $3 \times 3$ 행렬이고 대각합은 $2 - 1 + 3 = 4$입니다.
:::

:::example[유한체 위의 단위행렬의 대각합]
$3$은 소수이므로 [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_3$은 체입니다. $F = \mathbb{Z}_3$이면 [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $\operatorname{tr} I_3 = 3 \cdot [1] = [3] = [0]$입니다. $I_3$은 영행렬이 아니지만 대각합은 $0$입니다. (2)의 $n \cdot 1$은 정수 $n$이 아니라 $1$을 $n$번 더한 체의 원소이므로, 체에 따라 $0$이 될 수 있습니다.
:::

:::counterexample[세 행렬의 곱은 순서를 아무렇게나 바꿀 수 없다]
(3)은 두 인수의 차례를 통째로 돌리는 것만 허락합니다. $A$가 첫째 행이 $(1, 0)$, 둘째 행이 $(0, 0)$인 실행렬, $B$가 첫째 행이 $(0, 1)$, 둘째 행이 $(0, 0)$인 실행렬, $C$가 첫째 행이 $(0, 0)$, 둘째 행이 $(1, 0)$인 실행렬이면 $ABC$는 첫째 행이 $(1, 0)$, 둘째 행이 $(0, 0)$이라 대각합이 $1$이고, $ACB$는 영행렬이라 대각합이 $0$입니다. 그래서 $\operatorname{tr}(ABC) = \operatorname{tr}(ACB)$는 일반적으로 성립하지 않습니다.
:::

## 확인 질문

:::check[$A$, $B \in M_{n \times n}(F)$에 대해 $\operatorname{tr}(AB - BA)$는 무엇인가? $AB - BA = I_n$인 $A$, $B$가 $\mathbb{R}$ 위에 있을 수 있는가?]
(1)과 (3)에 의해 $\operatorname{tr}(AB - BA) = \operatorname{tr}(AB) - \operatorname{tr}(BA) = 0$입니다. $\mathbb{R}$ 위에서 $\operatorname{tr} I_n = n \cdot 1 = n \ne 0$이므로 $AB - BA = I_n$일 수 없습니다.
:::

:::check[$\operatorname{tr}(AB) = \operatorname{tr} A \cdot \operatorname{tr} B$가 늘 성립하는가?]
아닙니다. $n = 2$이고 $A = B = I_2$인 실행렬이면 $\operatorname{tr}(AB) = 2$이지만 $\operatorname{tr} A \cdot \operatorname{tr} B = 4$입니다. 대각합은 덧셈을 보존하지만, $n \ge 2$이면 곱은 보존하지 않습니다. $n = 1$이면 대각합이 하나뿐인 성분이므로 곱도 보존합니다.
:::
