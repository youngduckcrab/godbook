---
title: 행렬 지수의 성질
title_en: Properties of the Matrix Exponential
aliases: [행렬 지수의 지수 법칙, 행렬 지수의 역행렬, 행렬 지수의 행렬식, exp(A+B) = exp(A)exp(B), det exp(A) = exp(tr A), properties of the matrix exponential]
kind: theorem
field: ordinary-differential-equations
msc: ["15A16", "34A30"]
level: undergrad
summary: 실행렬 A, B 가 AB = BA 이면 exp(t(A + B)) = exp(tA)exp(tB) 이다. 특히 exp((s + t)A) = exp(sA)exp(tA) 이고, exp(tA) 는 A 가 가역이 아니어도 늘 가역이며 그 역행렬은 exp(−tA) 이다. 또 det exp(tA) = exp(t tr A) 이다.
requires: [matrix, matrix-product, matrix-product-properties, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix, determinant, trace, oriented-integral, exponential-function, matrix-valued-functions, linear-system-existence-and-uniqueness, fundamental-matrix, liouville-formula, matrix-exponential, derivative-of-matrix-exponential]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "3.8절 Matrix exponentials, 3.8.1소절 Definition, Theorem 3.8.2 (p.170); 3.8.6소절 Exercises, Exercise 3.8.6, 3.8.7 (p.175); 3.9.1소절 First-order constant-coefficient (p.177)"
    checked: original
    note: "출처 Theorem 3.8.2 는 AB = BA 이면 e^{A+B} = e^Ae^B 이고 그렇지 않으면 일반적으로 e^{A+B} ≠ e^Ae^B 라고 진술하고, 증명은 Exercise 3.8.6(challenging)으로 남긴다. Exercise 3.8.7 은 그것으로 (e^A)^{−1} = e^{−A} 를 보이라 하고 A 가 가역이 아니어도 e^A 는 가역이라고 적는다. 이 항목의 (1)과 (3)이 그것들이고, (1)의 증명은 두 행렬해가 t = 0 에서 같다는 것과 행렬해의 유일성으로 쓴다. 출처는 3.9.1소절(p.177)에서 이 역행렬 (e^{tP})^{−1} = e^{−tP} 를 Exercise 3.8.7 을 들어 쓴다. 예시 '가역이 아닌 행렬의 지수의 역행렬'은 Exercise 3.8.7 의 마지막 문장의 한 예이다. 반례 '곱의 순서를 바꿀 수 없을 때 지수 법칙이 깨지는 예'는 Theorem 3.8.2 의 둘째 문장(교환하지 않으면 일반적으로 e^{A+B} ≠ e^Ae^B)의 한 예이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.1절 The matrix exponential, Lemma 3.1 (p.61), 식 (3.23) (p.63), Problem 3.5 (p.66); 3.4절 General linear first-order systems, Lemma 3.11 과 식 (3.91) (p.83)"
    checked: original
    note: "출처 Lemma 3.1 은 A 와 B 가 교환하면 exp(A + B) = exp(A)exp(B) 라고 진술하고, 1차원의 증명을 흉내 내면 된다고만 적는다. 출처는 (3.23)에서 A 가 조르당 표준형이면 det(exp(A)) = exp(tr(A)) 를 보기 어렵지 않고 행렬식과 대각합이 좌표 변환에 대하여 불변이므로 일반 행렬에서도 성립한다고 적는다. 이 항목의 (4)는 그 등식을 리우빌 공식으로 증명한다. 출처 Lemma 3.11(p.83)은 해 n 개의 론스키 행렬식이 W(t) = W(t₀)exp(∫_{t₀}^t tr(A(s)) ds) (3.91)를 만족한다고 진술하고 Abel's identity 또는 Liouville's formula 라 부른다. A 가 상수이고 해가 exp(tA) 의 열일 때 그 식이 (4)이다. 출처 Problem 3.5 는 exp(A) 가 대각성분이 −α, −β(α, β > 0)인 대각행렬인 실행렬 A 가 있는지 묻는다. 확인 질문 '지수가 대각성분이 $-1$, $1$인 대각행렬인 실행렬이 있는가?'는 같은 종류의 질문이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(A = O, tr A < 0 경계, 교환 법칙의 유일성 증명 경로). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $A$, $B$는 $n \times n$ 실행렬이다. 실행렬과 그 곱, $I_n$, $O$, 거듭제곱, 행렬 지수 $\exp$는 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 진술 첫 문단과 같이 쓰고, 실행렬의 곱은 [[matrix-product|행렬의 곱]]과 같다. 가역과 역행렬은 [[invertible-matrix|가역행렬과 역행렬]], 행렬식 $\det$는 [[determinant|행렬식]], 대각합 $\operatorname{tr}$은 [[trace|대각합]], 실수의 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다.

1. (교환하는 두 행렬) $AB = BA$이면 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\exp(t(A + B)) \\
   &\quad = \exp(tA)\exp(tB) \\
   &\quad = \exp(tB)\exp(tA)
   \end{aligned}
   $$
   이다. 특히 $AB = BA$이면 $\exp(A + B) = \exp(A)\exp(B) = \exp(B)\exp(A)$이다.
2. (지수 법칙) 모든 실수 $s$, $t$에서
   $$
   \begin{aligned}
   &\exp((s + t)A) \\
   &\quad = \exp(sA)\exp(tA) \\
   &\quad = \exp(tA)\exp(sA)
   \end{aligned}
   $$
   이다.
3. (역행렬) 모든 실수 $t$에서 $\exp(tA)$는 가역이고 $\exp(tA)^{-1} = \exp(-tA)$이다. 특히 $A$가 가역인지와 상관없이 $\exp(A)$는 가역이고 $\exp(A)^{-1} = \exp(-A)$이다.
4. (행렬식) 모든 실수 $t$에서
   $$
   \det \exp(tA) = \exp(t \operatorname{tr} A)
   $$
   이다. 특히 $\det \exp(A) = \exp(\operatorname{tr} A)$이고 $0 < \det \exp(A)$이다.
:::

:::english
Let $n$ be a natural number and let $A$, $B$ be $n \times n$ real matrices. Real matrices and their products, $I_n$, $O$, powers and the matrix exponential $\exp$ are used as in the first paragraph of the statement of the entry on the derivative of the matrix exponential, and the product of real matrices is the matrix product. Invertibility and inverse matrices are those of the entry on invertible matrices, the determinant $\det$ that of its entry, the trace $\operatorname{tr}$ that of its entry, and the real exponential function $\exp$ that of its entry.

1. (Two commuting matrices) If $AB = BA$, then for every real number $t$
   $$
   \begin{aligned}
   &\exp(t(A + B)) \\
   &\quad = \exp(tA)\exp(tB) \\
   &\quad = \exp(tB)\exp(tA).
   \end{aligned}
   $$
   In particular, if $AB = BA$ then $\exp(A + B) = \exp(A)\exp(B) = \exp(B)\exp(A)$.
2. (Law of exponents) For all real numbers $s$, $t$
   $$
   \begin{aligned}
   &\exp((s + t)A) \\
   &\quad = \exp(sA)\exp(tA) \\
   &\quad = \exp(tA)\exp(sA).
   \end{aligned}
   $$
3. (Inverse) For every real number $t$, $\exp(tA)$ is invertible and $\exp(tA)^{-1} = \exp(-tA)$. In particular, whether or not $A$ is invertible, $\exp(A)$ is invertible and $\exp(A)^{-1} = \exp(-A)$.
4. (Determinant) For every real number $t$
   $$
   \det \exp(tA) = \exp(t \operatorname{tr} A).
   $$
   In particular $\det \exp(A) = \exp(\operatorname{tr} A)$ and $0 < \det \exp(A)$.
:::

## 직관

수에서는 $\exp(a + b) = \exp(a)\exp(b)$가 늘 성립합니다. 행렬에서도 두 행렬이 곱의 순서를 바꿀 수 있으면 같은 등식이 성립한다는 것이 (1)입니다. 증명의 생각은 미분방정식입니다. $\exp(tA)\exp(tB)$와 $\exp(t(A + B))$를 $t$의 함수로 보면 둘 다 $X' = (A + B)X$를 만족하고 $t = 0$에서 $I_n$이므로, 해가 하나뿐이라는 사실에 의해 같습니다. 앞의 것을 미분할 때 곱의 미분법에서 $\exp(tA)B$가 나오는데, 이것을 $B\exp(tA)$로 바꿀 수 있어야 $(A + B)$를 앞으로 묶을 수 있습니다. $AB = BA$라는 가정은 정확히 그 자리에서 쓰입니다.

(2)와 (3)은 (1)의 특별한 경우입니다. $sA$와 $tA$는 늘 곱의 순서를 바꿀 수 있으므로 (2)가 나오고, $t$와 $-t$를 넣으면 $\exp(O) = I_n$이 되어 (3)이 나옵니다. $A$가 영행렬이어도 $\exp(A) = I_n$은 가역이라는 데서 보듯, $\exp(A)$의 가역성은 $A$의 가역성과 관계가 없습니다.

(4)는 [[liouville-formula|리우빌 공식]]에서 바로 나옵니다. 시각 $t$에서의 행렬식은 부피가 몇 배가 되었는지를 나타내고, 대각합은 그 부피가 늘거나 줄어드는 순간 비율입니다. 상수계수이면 그 비율이 늘 $\operatorname{tr} A$이므로 부피가 $\exp(t\operatorname{tr} A)$배가 됩니다.

## 증명

:::idea
(1)은 두 행렬값 함수 $\exp(tA)\exp(tB)$와 $\exp(t(A + B))$가 같은 행렬 미분방정식을 풀고 $t = 0$에서 같은 값을 가진다는 것과 행렬해의 유일성으로 보인다. (2)와 (3)은 (1)에서, (4)는 리우빌 공식에서 나온다.
:::

:::hint
$\exp(tA)B = B\exp(tA)$는 [[matrix-exponential|행렬 지수]]의 (7)을 행렬 $tA$와 $B$에 써서 얻는다.
:::

:::proof
아래 등식의 행렬 계산은 [[matrix-product-properties|행렬의 곱의 성질]]의 결합법칙, 분배법칙, 스칼라, 단위행렬 성질로 한다.

**(1)** $AB = BA$라 하자. 값이 $A + B$인 상수 행렬값 함수 $\mathbb{R} \to M_{n \times n}$은 [[matrix-valued-functions|행렬값 함수]]의 (2)에 의해 연속이므로, [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 동차 선형 연립 방정식 $x' = (A + B)x$가 구간 $\mathbb{R}$ 위에서 뜻을 갖고, [[fundamental-matrix|기본해 행렬]]의 행렬해를 이 방정식에 대하여 쓸 수 있다.

$t \in \mathbb{R}$에서의 값이 $\exp(tA)\exp(tB)$인 행렬값 함수를 $Y$라 하자. [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)를 $A$와 $B$에 쓰면 $E_A$와 $E_B$는 모든 점에서 미분가능하고 $E_A'(t) = A\exp(tA)$, $E_B'(t) = B\exp(tB)$이다. $Y = E_AE_B$이므로 행렬값 함수의 (3)의 곱의 규칙에 의해 $Y$는 모든 점에서 미분가능하고
$$
\begin{aligned}
Y'(t) &= A\exp(tA)\exp(tB) \\
&\quad + \exp(tA)B\exp(tB)
\end{aligned}
$$
이다. $(tA)B = t(AB) = t(BA) = B(tA)$이므로 [[matrix-exponential|행렬 지수]]의 (7)의 둘째 등식을 두 행렬 $tA$, $B$에 쓰면 $\exp(tA)B = B\exp(tA)$이다. 이것을 둘째 항에 넣고 분배법칙으로 묶으면 $Y'(t) = (A + B)\exp(tA)\exp(tB) = (A + B)Y(t)$이다. 따라서 $Y$는 $x' = (A + B)x$의 행렬해이다. 또 행렬 지수의 미분의 (2)에 의해 $Y(0) = E_A(0)E_B(0) = I_nI_n = I_n$이다.

$t$에서의 값이 $\exp(t(A + B))$인 행렬값 함수 $Z = E_{A+B}$도, 행렬 지수의 미분의 (2)를 실행렬 $A + B$에 쓰면 모든 점에서 미분가능하고 $Z'(t) = (A + B)Z(t)$, $Z(0) = I_n$이므로 같은 방정식의 행렬해이다. 기본해 행렬의 (3)의 둘째 문장에 의해 $t = 0$에서 같은 값을 가지는 두 행렬해 $Y$와 $Z$는 같다. 곧 모든 $t$에서 $\exp(t(A + B)) = \exp(tA)\exp(tB)$이다.

$BA = AB$이므로 지금까지의 논증을 $A$와 $B$의 자리를 바꾸어 쓰면 $\exp(t(B + A)) = \exp(tB)\exp(tA)$이고, $B + A = A + B$이므로 첫 줄의 둘째 등식도 얻는다. $t = 1$로 두면 $1(A + B) = A + B$, $1A = A$, $1B = B$이므로 마지막 문장을 얻는다.

**(2)** $s$, $t$를 실수라 하자. 스칼라 성질에 의해 $(sA)(tA) = (st)A^2 = (tA)(sA)$이므로 두 실행렬 $sA$와 $tA$에 (1)의 마지막 문장을 쓸 수 있고, $\exp(sA + tA) = \exp(sA)\exp(tA) = \exp(tA)\exp(sA)$이다. $sA + tA = (s + t)A$(성분마다 실수의 분배법칙)이므로 (2)를 얻는다.

**(3)** $t$를 실수라 하자. (2)를 $s = -t$로 쓰면 $(-t + t)A = 0A = O$이고 [[matrix-exponential|행렬 지수]]의 (6)에 의해 $\exp(O) = I_n$이므로
$$
\begin{gathered}
\exp(-tA)\exp(tA) = I_n, \\
\exp(tA)\exp(-tA) = I_n
\end{gathered}
$$
이다. 따라서 $\exp(-tA)$는 $\exp(tA)$의 왼쪽 역이면서 오른쪽 역이므로 $\exp(tA)$는 가역이고, [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 $\exp(tA)^{-1} = \exp(-tA)$이다. $t = 1$이면 마지막 문장이다. 이 논증은 $A$의 가역성을 쓰지 않았다.

**(4)** 값이 $A$인 상수 행렬값 함수 $\mathbb{R} \to M_{n \times n}$은 연속이고, 행렬 지수의 미분의 (2)에 의해 $E_A$는 동차 방정식 $x' = Ax$의 행렬해이다. 이 계수의 $t$에서의 대각합은 늘 실수 $\operatorname{tr} A$이므로, [[liouville-formula|리우빌 공식]]의 진술의 실함수 $\operatorname{tr} A$는 값이 실수 $\operatorname{tr} A$인 상수함수이다. 리우빌 공식의 (3)을 $X = E_A$, $s = 0$으로 쓰고 [[oriented-integral]]의 (4)로 상수함수의 적분을 계산하면, 모든 실수 $t$에서
$$
\begin{aligned}
&\det \exp(tA) \\
&\quad = \det E_A(0)\exp\Bigl(\int_0^t \operatorname{tr} A\Bigr) \\
&\quad = \det I_n \cdot \exp\bigl((t - 0)\operatorname{tr} A\bigr)
\end{aligned}
$$
이다. [[determinant|행렬식]]의 (1)의 (iii)에 의해 $\det I_n = 1$이므로 $\det \exp(tA) = \exp(t\operatorname{tr} A)$이다. $t = 1$로 두면 $\det \exp(A) = \exp(\operatorname{tr} A)$이고, [[exponential-function|지수함수]]의 (1)에 의해 그 값은 양수이다.
:::

## 예시와 반례

:::example[가역이 아닌 행렬의 지수의 역행렬]
$$
A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
$$
은 $A^2 = O$이므로 가역이 아닙니다. 가역이면 $A = A^{-1}A^2 = A^{-1}O = O$이 되어야 하기 때문입니다. 실수 $u$마다 $(uA)^2 = u^2A^2 = O$이므로 [[matrix-exponential|행렬 지수]]의 (8)에 의해 $\exp(uA) = I_2 + uA$이고, $u = t$와 $u = -t$를 넣으면 $\exp(tA) = I_2 + tA$, $\exp(-tA) = I_2 - tA$입니다. 곱하면
$$
\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & -t \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}
$$
이고 곱의 순서를 바꾸어도 단위행렬이므로 (3)과 맞습니다. 또 $\det \exp(tA) = 1$이고 $\operatorname{tr} A = 0$이므로 $\exp(t \operatorname{tr} A) = \exp(0) = 1$로 (4)와도 맞습니다.
:::

:::example[행렬 지수를 계산하지 않고 얻는 행렬식]
$$
A = \begin{pmatrix} 3 & -1 \\ 2 & 5 \end{pmatrix}
$$
이면 $\operatorname{tr} A = 3 + 5 = 8$이므로 (4)에 의해 $\det \exp(A) = \exp(8)$입니다. $\exp(A)$의 성분을 하나도 구하지 않고 얻은 값입니다.
:::

:::counterexample[곱의 순서를 바꿀 수 없을 때 지수 법칙이 깨지는 예]
(1)에서 $AB = BA$라는 가정은 빼면 안 됩니다. $n = 3$이고, $A$는 $(1, 2)$ 성분만 $1$이고 나머지 성분이 $0$인 행렬, $B$는 $(2, 3)$ 성분만 $1$이고 나머지 성분이 $0$인 행렬이라 합시다. $AB$는 $(1, 3)$ 성분만 $1$인 행렬이고 $BA = O$이므로 $AB \ne BA$입니다. $A^2 = B^2 = O$이므로 [[matrix-exponential|행렬 지수]]의 (8)에 의해 $\exp(A) = I_3 + A$, $\exp(B) = I_3 + B$이고, $(A + B)^2 = AB$, $(A + B)^3 = O$이므로 $\exp(A + B) = I_3 + A + B + \frac{1}{2}AB$입니다. 따라서 세 행렬
$$
\begin{gathered}
\exp(A + B), \\
\exp(A)\exp(B), \\
\exp(B)\exp(A)
\end{gathered}
$$
은 $(1, 3)$ 성분을 뺀 성분이 모두 같고, $(1, 3)$ 성분은 차례로 $1/2$, $1$, $0$입니다. 셋 가운데 어느 둘도 같지 않습니다.
:::

## 확인 질문

:::check[지수가 대각성분이 $-1$, $1$인 대각행렬인 실행렬이 있는가?]
없습니다. $2 \times 2$ 실행렬 $A$에 대하여 $\exp(A)$의 대각성분이 차례로 $-1$, $1$이고 나머지 성분이 $0$이면 [[determinant|행렬식]]의 (4)에 의해 $\det \exp(A) = -1$인데, (4)에 의해 $\det \exp(A)$는 늘 양수입니다.
:::

:::check[$\det \exp(A) = 1$이면 $\operatorname{tr} A$는 무엇인가?]
$0$입니다. (4)에 의해 $\exp(\operatorname{tr} A) = 1 = \exp(0)$이고, [[exponential-function|지수함수]]의 (2)에 의해 $\exp$는 순증가하므로 서로 다른 두 실수에서 같은 값을 갖지 않습니다. 따라서 $\operatorname{tr} A = 0$입니다.
:::
