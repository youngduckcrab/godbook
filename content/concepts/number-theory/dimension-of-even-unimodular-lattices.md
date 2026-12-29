---
title: 짝수 유니모듈러 격자의 차원
title_en: The Dimension of an Even Unimodular Lattice
aliases: [짝수 유니모듈러 격자, 짝수 유니모듈러 격자의 차원은 8 의 배수이다, even unimodular lattice, dimension divisible by eight]
kind: theorem
field: number-theory
msc: ["11H06", "11E12", "11E81"]
level: undergrad
summary: "ℝⁿ 에 짝수 격자이면서 유니모듈러 격자인 것이 있는 차원 n 은 정확히 8 의 배수이다. 그람 행렬의 이차형식의 하세 불변량을 모든 자리에서 계산해 증명한다. 소수 2 를 뺀 모든 자리에서 값이 1 이므로 곱 공식에 의해 2 에서도 1 이어야 하고, 이 조건이 차원을 8 의 배수로 묶는다."
proof: full
requires: [even-and-odd, divisibility, mathematical-induction, determinant, prime-number, rational-numbers-field, exponent-of-a-prime-in-a-rational-number, positive-definite-matrix, quadratic-form-over-a-field, nondegenerate-quadratic-form, real-quadratic-forms-up-to-equivalence, base-change-of-quadratic-forms, diagonalization-of-quadratic-forms, p-adic-numbers, p-adic-integers, hilbert-symbol, hilbert-symbol-for-two, hasse-invariant, integral-forms-over-odd-primes-and-two, dual-code, doubly-even-self-dual-codes, construction-a, lattice-in-rn, gram-matrix-of-a-lattice, integral-and-unimodular-lattices, e8-lattice]
sources:
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.4절 Theta Series and Modular Forms, p.6–7"
    checked: original
    note: "짝수 유니모듈러 격자가 있는 차원이 8 의 배수라고 말하고, 그 까닭을 푸아송 합으로 얻는 세타 급수의 변환 공식으로 설명한다. 이 항목의 증명은 다른 길이다. 그람 행렬의 이차형식에 하세 불변량의 곱 공식을 쓴다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.4절 Classifying invariants over local and global fields, Corollary 7.36, p.96; 6.4절 Lattices over ℤ, continued, Example 6.20 c), p.81"
    checked: original
    note: "부호가 (n₊, n₋) 인 짝수 유니모듈러 격자가 있는 것이 정확히 n₊ 와 n₋ 가 법 8 로 합동일 때라는 따름정리이고, (1)은 n₋ = 0 인 경우이다. 2 에서의 하세 불변량과 힐베르트 상호법칙을 쓰는 증명도 이 항목의 것과 같은 길이다. Example 6.20 c)는 8 의 배수인 차원마다 그런 격자를 하나 만든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$의 격자는 [[lattice-in-rn|ℝⁿ 의 격자]], 짝수 격자와 유니모듈러 격자는 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]], 양의 정부호인 대칭행렬은 [[positive-definite-matrix|양의 정부호 행렬]], 이중 짝수 부호는 [[doubly-even-self-dual-codes|이중 짝수 부호]], 자기 쌍대 부호는 [[dual-code|쌍대 부호]]의 것이다. 짝수 격자이면서 유니모듈러 격자인 격자를 **짝수 유니모듈러 격자**(even unimodular lattice)라 한다.

다음이 성립한다.

1. (차원) $\mathbb{R}^n$에 짝수 유니모듈러 격자가 있는 것은 정확히 $n$이 $8$의 배수일 때이다.
2. (행렬) 성분이 모두 정수이고 대각성분이 모두 짝수이며 양의 정부호이고 행렬식이 $1$인 $n \times n$ 대칭행렬이 있는 것은 정확히 $n$이 $8$의 배수일 때이다.
3. (부호) 이중 짝수인 자기 쌍대 이진 부호의 길이는 $8$의 배수이다.
:::

:::english
$n$ is a natural number. Lattices in $\mathbb{R}^n$, even and unimodular lattices, positive definite symmetric matrices, doubly even codes and self-dual codes are as in the corresponding entries. A lattice that is both even and unimodular is called an **even unimodular lattice**.

The following hold.

1. (Dimension) There is an even unimodular lattice in $\mathbb{R}^n$ if and only if $n$ is a multiple of $8$.
2. (Matrices) There is a positive definite symmetric $n \times n$ matrix with integer entries, even diagonal entries and determinant $1$ if and only if $n$ is a multiple of $8$.
3. (Codes) The length of a doubly even self-dual binary code is a multiple of $8$.
:::

## 직관

유니모듈러 격자는 $\mathbb{Z}^n$이 있으므로 어느 차원에나 있습니다. 짝수 격자도 $\sqrt{2}\,\mathbb{Z}^n$이 있으므로 어느 차원에나 있습니다. 그런데 둘을 함께 요구하면 차원이 $8$, $16$, $24$, …로 묶입니다. 크기의 부등식이 아니라 나머지에 관한 조건이 나오는 것이 이 정리의 특별한 점입니다.

그 까닭은 여러 자리의 정보가 하나의 등식으로 묶여 있다는 데 있습니다. 유리수 계수의 이차형식은 실수에서, 그리고 소수 $p$마다 $p$진수에서 하세 불변량이라는 부호를 하나씩 갖고, 이 부호를 모두 곱하면 $1$입니다. 양의 정부호이면 실수에서의 부호가 $1$이고, 행렬식이 $1$이면 홀수인 소수에서의 부호가 모두 $1$입니다. 그러면 남은 하나, 소수 $2$에서의 부호도 $1$이어야 합니다.

소수 $2$에서는 형식이 $2 \times 2$ 블록 $k = n/2$개로 쪼개집니다. 짝수라는 조건 때문에 블록의 행렬식은 모두 법 $4$로 $-1$과 합동이고, 부호는 블록의 개수 $k$만으로 정해져 $(-1)^{k(k-1)/2}$이 됩니다. $k$가 짝수라는 것과 이 부호가 $1$이라는 것을 합치면 $k$가 $4$의 배수입니다.

## 증명

:::idea
짝수 유니모듈러 격자의 그람 행렬을 유리수 계수의 이차형식으로 보고, 하세 불변량의 곱 공식을 씁니다. $2$에서의 값은 [[integral-forms-over-odd-primes-and-two|소수마다 대각화하기]]의 (2)로 계산합니다.
:::

:::hint
홀수인 소수 $p$에서 하세 불변량이 $1$임을 보이려면, 계수에서 $p$의 지수가 모두 $0$인 대각형이 있으면 됩니다.
:::

:::hint
블록 하나의 대각형 $\mathsf{q}[2a, 2ad]$에서 $(2a, 2ad)_2 = (2a, -d)_2$입니다. $-d = b^2 - 4ac$를 법 $8$로 보십시오.
:::

:::hint
블록의 행렬식 $d_1, \dots, d_k$의 곱은 $1$입니다. 여기에 $\lambda_4$와 $\lambda_8$을 씌우면 무엇을 얻습니까?
:::

:::proof
**(2)와 (1)이 같은 말이라는 것.** $\mathfrak{L}$이 $\mathbb{R}^n$의 짝수 유니모듈러 격자이면 그 그람 행렬 $A$는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (1)에 의해 양의 정부호인 대칭행렬이고, [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 (1)에 의해 성분이 정수이고 대각성분이 짝수이며 $\det A = 1$이다. 거꾸로 (2)의 행렬 $A$가 있으면, 격자의 그람 행렬의 (3)에 의해 $A$를 그람 행렬로 갖는 $\mathbb{R}^n$의 격자가 있고, 그것은 같은 (1)에 의해 짝수 유니모듈러 격자이다. 그러므로 (1)과 (2)는 같은 말이다.

**충분성.** $n = 8m$이라 하자. $m = 1$이면 [[e8-lattice|𝔏(E₈)]]의 (1)에 의해 $\mathfrak{L}(\mathrm{E}_8)$이 짝수 유니모듈러 격자이다. $\mathfrak{L}$이 $\mathbb{R}^{8m}$의 짝수 유니모듈러 격자이면 정수 격자, 짝수 격자, 유니모듈러 격자의 (4)의 (iii)에 의해 직교합 $\mathfrak{L} \frown \mathfrak{L}(\mathrm{E}_8)$은 $\mathbb{R}^{8(m+1)}$의 짝수 유니모듈러 격자이다. $m$에 대한 귀납법으로 $8$의 모든 배수에서 있다.

**필요성.** $A$가 (2)의 $n \times n$ 행렬이라 하고, $q = q_A$를 $\mathbb{Q}^n$ 위의 이차형식으로 본다. $\det A = 1 \ne 0$이므로 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (1)의 (i)에 의해 $q$는 비퇴화이다. [[hasse-invariant|이차형식의 하세 불변량]]의 (5)의 $\mathsf{s}_{\mathbb{R}}(q)$와 $\mathsf{s}_p(q)$를 구한다.

(실수) $q$가 $\mathbb{Q}$ 위에서 $\mathsf{q}[u_1, \dots, u_n]$과 동치라 하자. $u_i$는 $q$의 $0$이 아닌 벡터에서의 값이고 $A$는 양의 정부호이므로 $u_i > 0$이다. 따라서 $\mathbb{R}$로 옮긴 형식의 음의 관성지수는 [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (1)에 의해 $0$이고, 하세 불변량의 (4)에 의해 $\mathsf{s}_{\mathbb{R}}(q) = 1$이다.

(홀수인 소수) $p$가 홀수인 소수라 하자. $A$의 성분은 정수이므로 $R_p$에 속하고 $\det A = 1$에서 $p$의 지수는 $0$이다. [[integral-forms-over-odd-primes-and-two|소수마다 대각화하기]]의 (1)에 의해 $q$는 계수에서 $p$의 지수가 모두 $0$인 대각형과 동치이고, 하세 불변량의 (5)의 (ii)에 의해 $\mathsf{s}_p(q) = 1$이다.

(소수 $2$) $2$를 뺀 모든 소수와 실수에서 값이 $1$이므로 하세 불변량의 (5)의 (iv)에 의해
$$
\mathsf{s}_2(q) = 1 \quad (*)
$$
이다. 이제 왼쪽을 따로 계산한다. $A$의 대각성분은 짝수이고 $A$는 양의 정부호이며 $\det A = 1$이므로 소수마다 대각화하기의 (2)를 쓸 수 있다. $n = 2k$이고, $a_i, b_i, c_i, d_i$($1 \le i \le k$)를 그 항목의 것이라 하자. $d_i = 4a_i c_i - b_i^2$이고 $d_1 \cdots d_k = 1$이다.

$R_2$의 원소는 $\mathbb{Q}_2$에서 읽으면 [[p-adic-integers|p진 정수환]]의 (6)의 (i)에 의해 $\widehat{\mathbb{Z}}_2$의 원소이고, $2$의 지수가 $0$인 유리수는 [[p-adic-numbers|p진수체]]의 (5)의 (iii)에 의해 $\widehat{\mathbb{Z}}_2^{\times}$의 원소이다. $\lambda_4$와 $\lambda_8$은 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 두 부호이고, "부호 ($n$)"은 그 항목의 번호이다.

*블록 하나.* $i$를 정하고 첨자를 생략한다. [[hilbert-symbol|힐베르트 기호]]의 (5)와 (1)에 의해
$$
\begin{aligned}
(2a, 2ad)_2 &= (2a, -4a^2 d)_2 \\
&= (2a, -d)_2
\end{aligned}
$$
이다. $-d = b^2 - 4ac$이고, $b^2$은 $\widehat{\mathbb{Z}}_2^{\times}$의 제곱이므로 부호 (1)의 (iii)에 의해 $b^2 \equiv 1 \pmod 8$이다. $ac \in \widehat{\mathbb{Z}}_2$를 두 경우로 나눈다.

- $ac \in 2\widehat{\mathbb{Z}}_2$이면 $4ac \equiv 0 \pmod 8$이고 $-d \equiv 1 \pmod 8$이다. $\lambda_4(-d) = \lambda_8(-d) = 1$이므로 $-d$는 $\mathbb{Q}_2$의 제곱이고, 힐베르트 기호의 (1)과 (2)의 (i)에 의해 $(2a, -d)_2 = 1$이다.
- $ac \notin 2\widehat{\mathbb{Z}}_2$이면 $ac$는 가역원이고, 따라서 $a$도 가역원이며 $4ac \equiv 4 \pmod 8$이다. $-d \equiv -3 \equiv 5 \pmod 8$이므로 $\lambda_4(-d) = 1$, $\lambda_8(-d) = -1$이다. 부호 (2)에 의해 $(a, -d)_2 = 1$이고, 부호 (4)를 $2^1 a$와 $2^0(-d)$에 쓰면 $(2a, -d)_2 = (a, -d)_2\,\lambda_8(-d) = -1$이다.

어느 경우에나 $(2a, -d)_2 = \lambda_8(-d)$이고 $\lambda_4(-d) = 1$이다. $\lambda_8(-1) = 1$이고 $\lambda_4(-1) = -1$이므로 부호 (1)에 의해 모든 $i$에서
$$
\begin{aligned}
(2a_i, 2a_i d_i)_2 &= \lambda_8(d_i), \\
\lambda_4(d_i) &= -1
\end{aligned}
$$
이다.

*곱.* $d_1 \cdots d_k = 1$에 $\lambda_4$와 $\lambda_8$을 씌우면 $(-1)^k = 1$이고 $\lambda_8(d_1) \cdots \lambda_8(d_k) = 1$이다. 따라서 $k$는 짝수이고, 블록 $k$개의 $(2a_i, 2a_i d_i)_2$를 모두 곱하면 $1$이다.

*블록 사이.* $1 \le j < k$이면 처음 $j$개의 블록의 계수를 모두 곱한 것은 $d_1 \cdots d_j$에 $0$이 아닌 제곱을 곱한 것이고, $j + 1$번째 블록의 두 계수의 곱은 $4a_{j+1}^2 d_{j+1}$이다. 하세 불변량의 (2)를 블록을 하나씩 이어 붙이며 쓰면
$$
\begin{aligned}
\mathsf{s}_2(q) &= \prod_{i=1}^{k} (2a_i, 2a_i d_i)_2 \\
&\quad \cdot \prod_{j=1}^{k-1} (d_1 \cdots d_j,\ d_{j+1})_2
\end{aligned}
$$
이다. 앞의 곱은 $1$이다. $\lambda_4(d_1 \cdots d_j) = (-1)^j$이고 $\lambda_4(d_{j+1}) = -1$이므로 부호 (2)에 의해 뒤의 곱의 $j$번째 인수는 $(-1)^j$이다. 따라서
$$
\begin{aligned}
\mathsf{s}_2(q) &= (-1)^{1 + 2 + \cdots + (k-1)} \\
&= (-1)^{k(k-1)/2}
\end{aligned}
$$
이다.

$(*)$에 의해 $k(k-1)/2$는 짝수, 곧 $k(k-1)$은 $4$의 배수이다. $k$가 짝수이므로 $k - 1$은 홀수이고, $k$는 $4$의 배수이다. 그러므로 $n = 2k$는 $8$의 배수이다.

**3의 증명.** $C$가 길이 $n$인 이중 짝수인 자기 쌍대 부호이면 [[construction-a|구성 A]]의 (4)에 의해 $\mathfrak{L}_C$는 $\mathbb{R}^n$의 짝수 유니모듈러 격자이다. (1)에 의해 $n$은 $8$의 배수이다.
:::

## 예시와 반례

:::example[$n = 4$에서 짝수 격자와 여부피]
$\mathfrak{L}(\mathrm{D}_4)$는 짝수 격자이고 여부피는 $2$입니다. $\mathbb{R}^4$에는 짝수 유니모듈러 격자가 없으므로, 짝수 격자를 아무리 잘 골라도 여부피는 $1$이 될 수 없습니다. 정수 격자의 여부피의 제곱은 자연수이므로, $\mathbb{R}^4$의 짝수 격자의 여부피는 $\sqrt{2}$ 이상입니다.
:::

:::example[블록으로 부호를 계산해 보기]
$2$에서의 블록이 $k$개일 때 부호 $(-1)^{k(k-1)/2}$은 $k = 2$이면 $-1$, $k = 4$이면 $(-1)^6 = 1$, $k = 6$이면 $(-1)^{15} = -1$입니다. 그래서 $n = 4$와 $n = 12$는 안 되고 $n = 8$은 됩니다.
:::

:::counterexample[짝수라는 조건을 빼면]
$\mathbb{Z}^n$은 모든 $n$에서 유니모듈러 격자입니다. 그람 행렬은 $I_n$이고 대각성분은 홀수입니다. $\mathsf{q}[1, \dots, 1]$의 하세 불변량은 모든 자리에서 $1$이어서 곱 공식은 차원에 아무 조건도 주지 않습니다.
:::

:::counterexample[양의 정부호라는 조건을 빼면]
$\begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$은 성분이 정수이고 대각성분이 짝수이며 행렬식이 $(-1)^2 = 1$인 대칭행렬입니다. 크기는 $4$입니다. $q(1, -1, 0, 0) = -2$이므로 양의 정부호가 아닙니다.
:::

:::counterexample[자기 쌍대 부호의 길이]
$\{00, 11\}$은 길이가 $2$인 자기 쌍대 부호입니다. 이중 짝수가 아니므로 (3)에 어긋나지 않습니다. 이중 짝수이지만 자기 쌍대가 아닌 $\{0000, 1111\}$의 길이는 $4$입니다.
:::

## 확인 질문

:::check[길이가 $12$인 이중 짝수 부호의 차원은 $6$이 될 수 있는가?]
없습니다. 차원이 $6 = 12/2$인 이중 짝수 부호는 [[doubly-even-self-dual-codes|이중 짝수 부호]]의 (2)에 의해 자기 쌍대 부호입니다. 그러면 (3)에 의해 길이가 $8$의 배수여야 합니다. $12$는 $4$의 배수이므로 이중 짝수 부호의 (4)만으로는 걸러지지 않습니다.
:::

:::check[필요성의 증명에서 $\det A = 1$은 어디에 쓰였는가?]
세 곳입니다. 모든 홀수인 소수에서 $\det A$의 지수가 $0$이라는 것, $2$의 지수가 $0$이라는 것, 그리고 $d_1 \cdots d_k = 1$에서 $k$가 짝수이고 블록의 부호의 곱이 $1$이라는 것을 얻은 데 쓰였습니다. $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$은 행렬식이 $3$이고 나머지 조건을 모두 만족합니다.
:::
