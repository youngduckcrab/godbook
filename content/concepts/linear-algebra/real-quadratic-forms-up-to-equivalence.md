---
title: 실수체 위의 이차형식의 분류
title_en: Classification of Real Quadratic Forms
aliases: [실수 이차형식의 동치, 이차형식의 관성지수, classification of real quadratic forms, signature, inertia indices of a quadratic form]
kind: theorem
field: linear-algebra
msc: ["11E10", "15A63"]
level: undergrad
summary: 실수체 위의 이차형식은 계수가 1, −1, 0 인 대각형과 동치이고, 1 의 개수와 −1 의 개수는 관성 법칙에 의해 하나로 정해진다. 두 이차형식이 동치인지, 등방인지, 어떤 실수를 나타내는지가 이 두 개수로 정해지며 나타내는 값은 부호에만 달려 있다.
proof: full
requires: [dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, square-root-exists, sylvester-law-of-inertia, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, quadratic-form-over-a-field-examples, isotropic-quadratic-form]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "2.1절 Real and Complex Numbers, Theorem 2.3 과 증명, p.25; 7.4절 Classifying invariants over local and global fields, Corollary 7.36 의 증명, p.96"
    checked: original
    note: "출처는 값이 1 인 벡터 r₊ 개와 값이 −1 인 벡터 r₋ 개로 된 직교 기저가 있다고 적는다. 비퇴화인 경우의 (2)이다. 또 r₊ = r₋ 일 때만 hyperbolic 이라고 적으며, 2차원에서는 (6)과 같은 판정이다. 출처의 진술은 비트 군이 ℤ 와 동형이라는 것이고 이 항목은 비트 군을 다루지 않는다. Corollary 7.36 의 증명은 signature 가 (n₊, n₋)인 even unimodular 격자의 행렬식이 (−1)의 n₋ 제곱이라고 적는데, (4)의 행렬식의 부호와 같은 계산이다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2절 Background, Hilbert symbols and Dimension 2, 진술 번호 없는 문단과 Remark 5, p.6; 2.1절 Classification of quadratic forms over Q in dimension 2, Proposition 6, p.6–7"
    checked: original
    note: "출처는 양, 음, 0 인 고윳값의 개수를 signature 라 부르고, Remark 5 에서 실수체의 값이 양수인 이차형식은 계수를 모두 1 로 만들 수 있다고 적는다. (2)에서 n₊(q) = n 인 경우이다. 반례 '유리수에서는 부호로 가려지지 않는 쌍' 의 두 이차형식은 Proposition 6 에서 소수가 3 인 경우이다."
  - ref: chebolu-et-al-witt-cancellation
    loc: "1절 Introduction, p.1"
    checked: original
    note: "출처는 비트의 소거 정리로 실베스터의 관성 법칙을 얻을 수 있다고 적는다. 이 항목은 관성 법칙을 선형대수의 항목에서 인용한다."
  - ref: treil-linear-algebra-done-wrong
    loc: "7장 Bilinear and quadratic forms, 3절 Sylvester's Law of Inertia, 도입, p.206, Theorem 3.1, p.207"
    checked: original
    note: "출처는 대각화한 행렬의 양수, 음수, 0 인 대각성분의 개수가 대각화하는 방법에 따라 달라지지 않는다고 적는다((1)의 마지막 문장). 대각성분에 제곱을 곱해도 부호가 바뀌지 않는다는 도입의 설명은 직관의 첫 문단과 겹친다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$V$는 $\mathbb{R}$ 위의 $n$차원 벡터공간이고 $n \ge 1$이며 $q$는 $V$ 위의 이차형식이다. 유한차원은 [[dimension-over-a-field|체 위의 차원]], 이차형식과 기저에 관한 대칭행렬은 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방과 "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다. $n \times n$ 대칭행렬 $A$의 양의 관성지수 $n_+(A)$와 음의 관성지수 $n_-(A)$는 [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 것이다.

정수 $r, s \ge 0$이 $r + s \le n$을 만족할 때, $1$ $r$개, $-1$ $s$개, $0$ $n - r - s$개를 차례로 늘어놓은 길이 $n$인 열을 계수로 하는 대각형을 이 항목에서 $G_{r,s}$로 쓴다.

다음이 성립한다.

1. (관성지수) $A$와 $A'$이 $V$의 두 기저에 관한 $q$의 대칭행렬이거나, $A$는 $q$의, $A'$은 $q$와 동치인 이차형식의 한 기저에 관한 대칭행렬이면, $n_+(A) = n_+(A')$이고 $n_-(A) = n_-(A')$이다. 따라서 $n_+(A)$와 $n_-(A)$는 $q$만으로 정해진다. 이것을 $q$의 양의 관성지수, 음의 관성지수라 하고 $n_+(q)$, $n_-(q)$로 쓴다. $q$가 $\mathsf{q}[a_1, \dots, a_n]$과 동치이면 $n_+(q)$는 $a_k > 0$인 $k$의 개수이고 $n_-(q)$는 $a_k < 0$인 $k$의 개수이다.
2. (표준꼴) $q$는 $r = n_+(q)$, $s = n_-(q)$인 $G_{r,s}$와 동치이다. $q$가 $G_{r,s}$와 동치인 $r$, $s$는 이것뿐이다.
3. (분류) $q'$이 $\mathbb{R}$ 위의 $n'$차원 벡터공간($n' \ge 1$) 위의 이차형식이면, $q$와 $q'$이 동치인 것은 정확히 $n = n'$, $n_+(q) = n_+(q')$, $n_-(q) = n_-(q')$일 때이다.
4. (비퇴화) $q$가 비퇴화인 것은 정확히 $n_+(q) + n_-(q) = n$일 때이다. 이때 $q$의 대칭행렬의 행렬식은 $n_-(q)$가 짝수이면 양수이고 홀수이면 음수이다.
5. (나타내는 값) $e$가 $0$이 아닌 실수라 하자. $e > 0$이면, $q$가 $e$를 나타내는 것은 정확히 $n_+(q) \ge 1$일 때이다. $e < 0$이면, $q$가 $e$를 나타내는 것은 정확히 $n_-(q) \ge 1$일 때이다. 따라서 $q$가 $e$를 나타내는지는 $e$의 부호에만 달려 있다.
6. (등방) $q$가 비퇴화이면, $q$가 등방인 것은 정확히 $n_+(q) \ge 1$이고 $n_-(q) \ge 1$일 때이다. 곧 $a_1, \dots, a_n$이 $0$이 아닌 실수이면, $\mathsf{q}[a_1, \dots, a_n]$이 등방인 것은 정확히 $a_1, \dots, a_n$ 가운데 양수와 음수가 모두 있을 때이다. $q$가 퇴화하면 $q$는 등방이다.
:::

:::english
Let $V$ be an $n$-dimensional vector space over $\mathbb{R}$ with $n \ge 1$, and let $q$ be a quadratic form on $V$. For a symmetric $n \times n$ matrix $A$, let $n_+(A)$ and $n_-(A)$ be its positive and negative indices of inertia.

For integers $r, s \ge 0$ with $r + s \le n$, in this entry $G_{r,s}$ denotes the diagonal form whose coefficients are $r$ copies of $1$, then $s$ copies of $-1$, then $n - r - s$ copies of $0$.

The following hold.

1. (Indices of inertia) Let $A$ and $A'$ be the symmetric matrices of $q$ with respect to two bases of $V$, or let $A$ be the symmetric matrix of $q$ with respect to a basis and $A'$ the symmetric matrix of a form equivalent to $q$ with respect to a basis. Then $n_+(A) = n_+(A')$ and $n_-(A) = n_-(A')$. Hence $n_+(A)$ and $n_-(A)$ are determined by $q$ alone. They are called the positive and negative indices of inertia of $q$ and are written $n_+(q)$, $n_-(q)$. If $q$ is equivalent to $\mathsf{q}[a_1, \dots, a_n]$, then $n_+(q)$ is the number of $k$ with $a_k > 0$ and $n_-(q)$ is the number of $k$ with $a_k < 0$.
2. (Standard form) $q$ is equivalent to $G_{r,s}$ with $r = n_+(q)$, $s = n_-(q)$. These are the only $r$, $s$ for which $q$ is equivalent to $G_{r,s}$.
3. (Classification) If $q'$ is a quadratic form on an $n'$-dimensional vector space over $\mathbb{R}$ with $n' \ge 1$, then $q$ and $q'$ are equivalent if and only if $n = n'$, $n_+(q) = n_+(q')$ and $n_-(q) = n_-(q')$.
4. (Nondegenerate forms) $q$ is nondegenerate if and only if $n_+(q) + n_-(q) = n$. In that case the determinant of a symmetric matrix of $q$ is positive if $n_-(q)$ is even and negative if $n_-(q)$ is odd.
5. (Represented values) Let $e$ be a nonzero real number. If $e > 0$, then $q$ represents $e$ if and only if $n_+(q) \ge 1$. If $e < 0$, then $q$ represents $e$ if and only if $n_-(q) \ge 1$. Hence whether $q$ represents $e$ depends only on the sign of $e$.
6. (Isotropy) If $q$ is nondegenerate, then $q$ is isotropic if and only if $n_+(q) \ge 1$ and $n_-(q) \ge 1$. That is, if $a_1, \dots, a_n$ are nonzero real numbers, then $\mathsf{q}[a_1, \dots, a_n]$ is isotropic if and only if there are both a positive number and a negative number among $a_1, \dots, a_n$. If $q$ is degenerate, then $q$ is isotropic.
:::

## 직관

대각형의 계수에는 $0$이 아닌 원소의 제곱을 곱해도 됩니다. 실수에서는 양수가 모두 제곱이므로 계수의 크기는 지워지고 부호만 남습니다. 그래서 대각형은 $1$과 $-1$과 $0$만으로 적힙니다. 남는 물음은 $1$과 $-1$의 개수가 대각화하는 방법에 따라 달라지지 않는가이고, 그 답이 선형대수에서 증명한 실베스터의 관성 법칙입니다.

일반적인 체에서 어려운 물음들이 실수에서는 부호를 보는 일이 됩니다. 비퇴화 이차형식이 등방이려면 양수인 계수와 음수인 계수가 모두 있어야 하고, 있으면 그 두 자리만으로 값 $0$을 만들 수 있습니다. 비퇴화라는 가정은 계수에 $0$이 없다는 뜻으로 쓰입니다. $0$인 계수가 있으면 부호와 관계없이 그 자리에서 값이 $0$입니다.

## 증명

:::idea
대각화한 뒤 계수마다 알맞은 양수의 제곱을 곱해 $1$, $-1$, $0$으로 만든다. 개수가 정해지는 것은 실베스터의 관성 법칙이고, 나머지는 $G_{r,s}$에서 값을 직접 보는 것이다.
:::

:::hint
$a > 0$일 때 $as^2 = 1$인 실수 $s$는 무엇인가? $a < 0$이면 $as^2$을 무엇으로 만들 수 있는가?
:::

:::proof
"동치의 ($n$)", "대각화의 ($n$)", "관성의 ($n$)"은 차례로 [[equivalent-quadratic-forms|이차형식의 동치]], [[diagonalization-of-quadratic-forms|이차형식의 대각화]], [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 번호이다. $\mathbb{R}$ 위에서 행렬의 곱과 전치, 가역행렬, 대각행렬, 이차형식 $q_A$는 선형대수의 것과 같다([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (7), [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (7), [[matrix-over-a-ring|환 위의 행렬]]의 (7), [[quadratic-form-over-a-field|체 위의 이차형식]]의 (7)). 따라서 관성의 번호를 그대로 쓸 수 있다.

**(1)** 동치의 (5)의 (i)과 (ii)에 의해 두 경우 모두 $A' = S^TAS$인 가역행렬 $S$가 있다. 관성의 (3)에 의해 두 관성지수가 같다. $q$가 $\mathsf{q}[a_1, \dots, a_n]$과 동치이면 대각화의 (1)의 (i)에 의해 $A' = \operatorname{diag}(a_1, \dots, a_n)$으로 잡을 수 있고, 관성의 (2)가 두 개수를 준다.

**(2)** 대각화의 (2)의 (ii)에 의해 $q$는 어떤 $\mathsf{q}[a_1, \dots, a_n]$과 동치이다. 대각화의 (4)의 (i)에 의해 양수인 계수, 음수인 계수, $0$인 계수의 차례로 늘어놓아도 된다. (1)에 의해 양수는 $n_+(q)$개, 음수는 $n_-(q)$개이다. $a_k > 0$이면 $s_k = (\sqrt{a_k})^{-1}$, $a_k < 0$이면 $s_k = (\sqrt{-a_k})^{-1}$, $a_k = 0$이면 $s_k = 1$로 두자([[square-root-exists|제곱근의 존재]]의 (1)). $a_ks_k^2$은 차례로 $1$, $-1$, $0$이므로 대각화의 (4)의 (ii)를 쓴다. $q$가 $G_{r,s}$와 동치이면 (1)의 마지막 문장에 의해 $r = n_+(q)$, $s = n_-(q)$이다.

**(3)** 동치이면 동치의 (3)의 (i)에 의해 $n = n'$이고 (1)에 의해 두 관성지수가 같다. 거꾸로 세 수가 같으면 (2)에 의해 $q$와 $q'$은 같은 $G_{r,s}$와 동치이다.

**(4)** $r = n_+(q)$, $s = n_-(q)$라 하자. [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (2)에 의해 $q$가 비퇴화인 것은 정확히 $G_{r,s}$가 비퇴화일 때이고, 대각화의 (1)의 (ii)에 의해 정확히 계수에 $0$이 없을 때, 곧 $r + s = n$일 때이다. 이때 $G_{r,s}$의 행렬식은 $(-1)^s$이고, 비퇴화 이차형식의 (3)의 (i)에 의해 $q$의 대칭행렬의 행렬식은 이것에 $0$이 아닌 실수의 제곱을 곱한 것이다. $0$이 아닌 실수의 제곱은 양수이다.

**(5)** 등방인 이차형식과 나타내는 값의 (1)의 (ii)에 의해 $G_{r,s}$에 대해 보이면 된다. $e > 0$이라 하자. $r \ge 1$이면 $G_{r,s}(\sqrt{e}\,e_1) = e$이다. $r = 0$이면 $G_{r,s}$의 계수는 모두 $0$ 이하이므로 값도 모두 $0$ 이하이고 $e$를 나타내지 않는다. $e < 0$이면, $s \ge 1$일 때 $G_{r,s}(\sqrt{-e}\,e_{r+1}) = e$이고, $s = 0$일 때 값은 모두 $0$ 이상이다.

**(6)** $q$가 비퇴화이면 $r + s = n$이다. $r \ge 1$이고 $s \ge 1$이면 $G_{r,s}(e_1 + e_{r+1}) = 1 - 1 = 0$이고 $e_1 + e_{r+1} \ne 0$이다. $s = 0$이면 $r = n$이고 $G_{n,0}(x) = x_1^2 + \cdots + x_n^2$은 $x \ne 0$이면 양수이다. $r = 0$이면 $s = n$이고 $G_{0,n}(x) = -(x_1^2 + \cdots + x_n^2)$은 $x \ne 0$이면 음수이다. 따라서 $r$과 $s$ 가운데 하나가 $0$이면 비등방이다. 등방인 이차형식과 나타내는 값의 (1)의 (i)에 의해 $q$로 옮겨진다. 둘째 문장은 (1)의 개수로 고친 것이다. 셋째 문장은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (4)이다.
:::

## 예시와 반례

:::example[섞인 항이 있는 두 변수의 이차형식]
$\mathbb{R}^2$에서 $q(x) = x_1^2 + 4x_1x_2 + x_2^2$의 대칭행렬은 $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$이고 행렬식은 $-3$입니다. 비퇴화이고 행렬식이 음수이므로 (4)에 의해 $n_-(q)$는 홀수, 곧 $1$입니다. 따라서 $n_+(q) = 1$이고 $q$는 $\mathsf{q}[1, -1]$과 동치입니다.
:::

:::example[세 변수의 비퇴화 이차형식]
$n = 3$이면 (4)에 의해 비퇴화 이차형식의 $(n_+(q), n_-(q))$는 $(3, 0)$, $(2, 1)$, $(1, 2)$, $(0, 3)$ 가운데 하나이고, (3)에 의해 동치가 아닌 것이 네 가지입니다. $\mathsf{q}[2, -5, 7]$은 $(2, 1)$이므로 등방입니다. 가운데 둘이 등방이고 양 끝의 둘은 비등방입니다.
:::

:::counterexample[유리수에서는 부호로 가려지지 않는 쌍]
$\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 3]$은 $\mathbb{R}$ 위에서 관성지수가 모두 $(2, 0)$이므로 동치입니다. $\mathbb{Q}$ 위에서는 [[quadratic-form-over-a-field-examples|체 위의 이차형식의 예]]의 (4)의 (iii)에 의해 동치가 아닙니다. (3)은 $\mathbb{R}$ 위의 동치를 말합니다.
:::

:::counterexample[음수인 계수가 없는데 등방인 이차형식]
$\mathbb{R}$의 $\mathsf{q}[1, 0]$은 $n_-(q) = 0$이지만 $(0, 1)$에서 값이 $0$이므로 등방입니다. (6)의 첫 문장에서 비퇴화라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$n_+(q) = 0$이고 $n_-(q) = 0$이면 $q$는 무엇인가?]
(2)에 의해 $q$는 계수가 모두 $0$인 대각형과 동치이므로 영함수입니다. $n \ge 1$이므로 퇴화하고 등방이며 $0$이 아닌 실수를 나타내지 않습니다.
:::

:::check[$\mathsf{q}[2, -5]$는 $-1000$을 나타내는가?]
$n_-(q) = 1$이므로 (5)에 의해 나타냅니다. $(0, \sqrt{200})$에서 값은 $-5 \cdot 200 = -1000$입니다. 크기는 문제가 되지 않고 부호만 봅니다.
:::
