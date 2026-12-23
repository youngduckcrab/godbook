---
title: 이차형식의 하세 불변량
title_en: Hasse Invariant of a Quadratic Form
aliases: [하세 불변량, 하세–민코프스키 불변량, Hasse invariant, Hasse–Minkowski invariant]
kind: definition
field: number-theory
msc: ["11E08", "11E81"]
level: undergrad
summary: 실수체나 p진수체 위의 대각형에서 서로 다른 두 계수의 힐베르트 기호를 모두 곱한 부호를 하세 불변량이라 한다. 이 값은 동치인 대각형에서 같으므로 비퇴화 이차형식의 불변량이 된다. 계수를 이어 붙일 때의 공식, 실수에서의 값, 유리수 계수에서 실수와 모든 소수의 값을 곱하면 1 이라는 곱 공식을 증명한다.
proof: full
requires: [number-of-elements-is-unique, disjoint-union-count, mathematical-induction, prime-number, legendre-symbol-of-minus-one, finite-product-of-reals, finite-products-in-a-commutative-ring, rational-numbers-field, exponent-of-a-prime-in-a-rational-number, p-adic-numbers, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, base-change-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, changing-two-coefficients-at-a-time, real-quadratic-forms-up-to-equivalence, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hilbert-symbol-is-bilinear-and-nondegenerate, product-formula-and-quadratic-reciprocity]
sources:
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms over ℚ_p 절, Definition HM_inv, Lemma HM_inv_well_defined 와 증명, blueprint/src/quadratic_forms.tex:243–270"
    checked: original
    note: "정의와 (3)이다. 출처는 ε(f) 로 쓰고 Hasse–Minkowski invariant 라 부르며 ℚ_p 에서 정한다. 출처의 증명은 직교인 기저의 연쇄를 따라가며 차원에 대한 귀납으로 한다. 이 항목은 두 계수씩 바꾸는 걸음을 쓰고, 바뀌는 두 계수를 끝으로 옮겨 계산한다. 두 계수의 기호가 1 을 나타내는지로 정해진다는 것은 출처의 n = 2 인 경우와 같다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.3절 The invariants of Clifford-Witt and Hasse, Definition 7.24, p.91; Proposition 7.28 과 증명, p.93; 7.4절, Theorem 7.35 의 증명 첫 문장, p.95; Corollary 7.36 의 증명, p.96; 6.1절, Remark 6.5, p.75–76"
    checked: original
    note: "출처는 일반 체에서 사원수 대수의 브라우어 군에서의 곱으로 정하고 s(V) 로 쓴다. 곱하는 짝은 이 항목처럼 i < j 이다. 불변이라는 것은 Clifford–Witt 불변량과 견주어 얻는다. (2)의 e 를 하나 덧붙이는 꼴은 Proposition 7.28 의 증명에 있고, (5)의 (ii), (iii)은 Theorem 7.35 의 조건 b), c)가 필요하다는 것으로, 출처는 힐베르트 기호의 상호법칙에서 바로 나온다고 적는다. Remark 6.5 도 거의 모든 하세 불변량이 1 이고 곱이 1 이라는 조건을 적는다. Corollary 7.36 의 증명은 ℤ 위의 짝 유니모듈러 격자에서 s₂ 를 음의 관성지수 n₋ 로 (−1)^{n₋(n₋−1)/2} 이라 적는데, 이 부호가 (4)의 값이다. 같은 증명이 쌍곡평면 m 개의 불변량을 (−1)^{m(m−1)/2} 으로 적고, 예시 '쌍곡평면 둘' 의 ℚ₂ 에서의 값은 m = 2 인 경우이다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "3절 Invariants for Quadratic forms in dimension n, Definition 19, p.12; Definition 23, Proposition 24, p.14; Remark 25, Example 26, p.15; 4.1 The Bruck-Ryser Theorem, Theorem 31 의 증명, p.18"
    checked: original
    note: "Definition 23 은 소수 p 에서 같은 곱을 H(Q, p) 로 쓴다. 출처가 먼저 정하는 Pall invariant 는 대칭행렬의 왼쪽 위 소행렬식으로 만든 다른 값이고, Remark 25 는 단위행렬에서 Pall invariant 는 p = 2 와 실수에서 −1 이고 Hasse–Minkowski invariant 는 모두 1 이라고 적는다. Example 26 은 계수가 1, 2, 7, 14 인 대각형의 p = 7 에서의 값을 쌍선형성으로 계산한다. Theorem 31 의 증명은 계수 n 이 여러 번 나오는 대각형의 값을 짝의 개수를 세어 (n, n)_p 의 거듭제곱으로 적는데, 예시 '같은 계수 n 넷' 과 같은 셈이다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "hasseMinkowskiInvAux, hasseMinkowskiInvAux_prod_rank_one, HasseMinkowski/HasseInvariant.lean:62–65, 141–160"
    checked: original
    note: "계수의 열에서 같은 곱을 정하고, 계수 하나를 앞에 붙일 때의 공식((2)에서 m = 1 인 경우)을 증명한다. 파일의 머리말은 동치인 대각형에서 값이 같다는 것을 그 파일에 싣지 않았다고 적는다."
  - ref: liu-mcosker-legendre
    loc: "2 Hasse invariant and Jacobi symbol, (2.1), p.3"
    checked: original
    note: "세 변수 대각형의 Hasse invariant 를 (a, −1)(b, −1)(c, −1)(a, b)(b, c)(c, a) 로 정한다. (a, a) = (a, −1) 이므로 i ≤ j 인 짝을 모두 곱한 것이고, 이 항목의 값에 (abc, −1) 을 곱한 것과 같다. 출처는 상호법칙에서 이 불변량의 곱 공식을 얻는다. (5)의 (iii)과 같은 논법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$K$는 $\mathbb{R}$이거나, 어떤 [[prime-number|소수]] $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$이다. $K^{\times}$는 $0$이 아닌 원소의 군이고 $(a, b)_K$는 [[hilbert-symbol|힐베르트 기호]]이다. $1$과 $-1$의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, $K$의 원소의 열의 곱 $a_1 \cdots a_n$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 어느 쪽에서나 빈 곱은 $1$이다. 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 것이다.

**계수의 열의 하세 불변량.** $n \ge 1$이고 $a_1, \dots, a_n \in K^{\times}$라 하자. $2 \le j \le n$인 $j$마다
$$
P_j = (a_1, a_j)_K (a_2, a_j)_K \cdots (a_{j-1}, a_j)_K
$$
로 두고
$$
\mathsf{s}_K(a_1, \dots, a_n) = P_2 P_3 \cdots P_n
$$
으로 정한다. 곧 $i < j$인 모든 짝의 힐베르트 기호 $(a_i, a_j)_K$를 하나씩 곱한 것이고, 값은 $1$이거나 $-1$이다. $n = 1$이면 빈 곱 $1$이다. $n = 2$이면 $(a_1, a_2)_K$이고, $n = 3$이면 $(a_1, a_2)_K (a_1, a_3)_K (a_2, a_3)_K$이다.

**이차형식의 하세 불변량.** $V$가 $K$ 위의 유한차원 벡터공간이고 $\dim_K V = n \ge 1$이며 $q$가 $V$ 위의 비퇴화 이차형식이라 하자. $q$는 계수가 모두 $K^{\times}$에 속하는 어떤 $\mathsf{q}[a_1, \dots, a_n]$과 동치이다.
$$
\mathsf{s}_K(q) = \mathsf{s}_K(a_1, \dots, a_n)
$$
으로 정하고 $q$의 **하세 불변량**(Hasse invariant)이라 한다. 아래의 (3)에 의해 이 값은 대각형을 어떻게 잡아도 같다. $K = \mathbb{Q}_p$이면 $\mathsf{s}_{\mathbb{Q}_p}$를 줄여 $\mathsf{s}_p$로 쓰고, $K = \mathbb{R}$이면 $\mathsf{s}_{\mathbb{R}}$로 쓴다. $\{0_V\}$ 위의 이차형식에는 정하지 않는다.

다음이 성립한다.

1. (계수의 열) $a_1, \dots, a_n, a_{n+1} \in K^{\times}$이고 $n \ge 1$이라 하자.
   - (i) 다음이 성립한다.
     $$
     \begin{aligned}
     &\mathsf{s}_K(a_1, \dots, a_{n+1}) \\
     &= \mathsf{s}_K(a_1, \dots, a_n) \\
     &\quad \cdot (a_1 \cdots a_n, a_{n+1})_K
     \end{aligned}
     $$
   - (ii) $i < j$이고 $(a_i, a_j)_K = -1$인 순서쌍 $(i, j)$의 개수가 $N$이면 $\mathsf{s}_K(a_1, \dots, a_n) = (-1)^N$이다. 따라서 $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$이 전단사이면 $\mathsf{s}_K(a_{\sigma(1)}, \dots, a_{\sigma(n)}) = \mathsf{s}_K(a_1, \dots, a_n)$이다.
2. (이어 붙이기) $m, r \ge 1$이고 $a_1, \dots, a_m, c_1, \dots, c_r \in K^{\times}$이면
   $$
   \begin{aligned}
   &\mathsf{s}_K(a_1, \dots, a_m, c_1, \dots, c_r) \\
   &= \mathsf{s}_K(a_1, \dots, a_m) \\
   &\quad \cdot \mathsf{s}_K(c_1, \dots, c_r) \\
   &\quad \cdot (a_1 \cdots a_m, c_1 \cdots c_r)_K
   \end{aligned}
   $$
   이다. 특히 $m = 1$이고 $a_1 = e$이면 $\mathsf{s}_K(e, c_1, \dots, c_r) = \mathsf{s}_K(c_1, \dots, c_r)\,(e, c_1 \cdots c_r)_K$이다.
3. (동치에서 변하지 않음) $a_1, \dots, a_n$과 $b_1, \dots, b_n$이 $K^{\times}$의 열이고 $\mathsf{q}[a_1, \dots, a_n]$과 $\mathsf{q}[b_1, \dots, b_n]$이 동치이면 $\mathsf{s}_K(a_1, \dots, a_n) = \mathsf{s}_K(b_1, \dots, b_n)$이다. 따라서 $\mathsf{s}_K(q)$는 $q$만으로 정해지고, 동치인 두 비퇴화 이차형식의 하세 불변량은 같다.
4. (실수) $K = \mathbb{R}$이고 $s = n_-(q)$가 $q$의 [[real-quadratic-forms-up-to-equivalence|음의 관성지수]]이면, $s$를 $4$로 나눈 나머지가 $0$이나 $1$일 때 $\mathsf{s}_{\mathbb{R}}(q) = 1$이고, $2$나 $3$일 때 $\mathsf{s}_{\mathbb{R}}(q) = -1$이다.
5. (유리수 계수) $q$가 $\mathbb{Q}^n$($n \ge 1$) 위의 비퇴화 이차형식일 때, $\mathbb{R}$와 $\mathbb{Q}_p$로 [[base-change-of-quadratic-forms|옮긴 이차형식]]의 하세 불변량을 $\mathsf{s}_{\mathbb{R}}(q)$와 $\mathsf{s}_p(q)$로 쓴다. $q$가 ($\mathbb{Q}$ 위에서) $\mathsf{q}[a_1, \dots, a_n]$과 동치라 하자. $a_1, \dots, a_n$은 $0$이 아닌 [[rational-numbers-field|유리수]]이다.
   - (i) $\mathsf{s}_{\mathbb{R}}(q) = \mathsf{s}_{\mathbb{R}}(a_1, \dots, a_n)$이고, 모든 소수 $p$에서 $\mathsf{s}_p(q) = \mathsf{s}_p(a_1, \dots, a_n)$이다. 여기서 $a_i$는 $\mathbb{R}$와 $\mathbb{Q}_p$에서 읽는다.
   - (ii) $p$가 홀수인 소수이고 $a_1, \dots, a_n$에서 $p$의 [[exponent-of-a-prime-in-a-rational-number|지수]]가 모두 $0$이면 $\mathsf{s}_p(q) = 1$이다. 따라서 $\mathsf{s}_p(q) = -1$인 소수 $p$는 유한 개이다.
   - (iii) (곱 공식) $p_1, \dots, p_k$($k \ge 0$)가 서로 다른 소수의 열이고 $\mathsf{s}_p(q) = -1$인 소수 $p$를 모두 항으로 가지면
     $$
     \mathsf{s}_{\mathbb{R}}(q) \cdot \bigl(\mathsf{s}_{p_1}(q) \cdots \mathsf{s}_{p_k}(q)\bigr) = 1
     $$
     이다.
   - (iv) $\mathbb{R}$와 모든 소수 $p$의 $\mathbb{Q}_p$ 가운데 하나를 $K_0$이라 하자. $K_0$을 뺀 나머지 모든 $K$에서 $\mathsf{s}_K(q) = 1$이면 $\mathsf{s}_{K_0}(q) = 1$이다.
:::

:::english
Let $K$ be $\mathbb{R}$, or $\mathbb{Q}_p$ for a prime number $p$. Let $K^{\times}$ be the group of nonzero elements and let $(a, b)_K$ be the Hilbert symbol. An empty product is $1$.

**Hasse invariant of a sequence of coefficients.** Let $n \ge 1$ and $a_1, \dots, a_n \in K^{\times}$. For each $j$ with $2 \le j \le n$ put $P_j = (a_1, a_j)_K (a_2, a_j)_K \cdots (a_{j-1}, a_j)_K$, and define $\mathsf{s}_K(a_1, \dots, a_n) = P_2 P_3 \cdots P_n$. This is the product of the Hilbert symbols $(a_i, a_j)_K$ over all pairs with $i < j$, and its value is $1$ or $-1$. For $n = 1$ it is the empty product $1$. For $n = 2$ it is $(a_1, a_2)_K$, and for $n = 3$ it is $(a_1, a_2)_K (a_1, a_3)_K (a_2, a_3)_K$.

**Hasse invariant of a quadratic form.** Let $V$ be a finite-dimensional vector space over $K$ with $\dim_K V = n \ge 1$, and let $q$ be a nondegenerate quadratic form on $V$. Then $q$ is equivalent to some $\mathsf{q}[a_1, \dots, a_n]$ with all coefficients in $K^{\times}$. The **Hasse invariant** of $q$ is $\mathsf{s}_K(q) = \mathsf{s}_K(a_1, \dots, a_n)$. By (3) below it does not depend on the choice of the diagonal form. We write $\mathsf{s}_p$ for $\mathsf{s}_{\mathbb{Q}_p}$, and $\mathsf{s}_{\mathbb{R}}$ if $K = \mathbb{R}$. It is not defined for the form on $\{0_V\}$.

The following hold.

1. (Sequences of coefficients) Let $a_1, \dots, a_n, a_{n+1} \in K^{\times}$ and $n \ge 1$.
   - (i) $\mathsf{s}_K(a_1, \dots, a_{n+1})$ is the product of $\mathsf{s}_K(a_1, \dots, a_n)$ and $(a_1 \cdots a_n, a_{n+1})_K$.
   - (ii) If $N$ is the number of pairs $(i, j)$ with $i < j$ and $(a_i, a_j)_K = -1$, then $\mathsf{s}_K(a_1, \dots, a_n) = (-1)^N$. Hence $\mathsf{s}_K(a_{\sigma(1)}, \dots, a_{\sigma(n)}) = \mathsf{s}_K(a_1, \dots, a_n)$ for every bijection $\sigma$ of $\{1, \dots, n\}$ onto itself.
2. (Concatenation) If $m, r \ge 1$ and $a_1, \dots, a_m, c_1, \dots, c_r \in K^{\times}$, then $\mathsf{s}_K(a_1, \dots, a_m, c_1, \dots, c_r)$ is the product of $\mathsf{s}_K(a_1, \dots, a_m)$, $\mathsf{s}_K(c_1, \dots, c_r)$ and $(a_1 \cdots a_m, c_1 \cdots c_r)_K$. In particular, for $m = 1$ and $a_1 = e$, $\mathsf{s}_K(e, c_1, \dots, c_r) = \mathsf{s}_K(c_1, \dots, c_r)\,(e, c_1 \cdots c_r)_K$.
3. (Invariance under equivalence) If $a_1, \dots, a_n$ and $b_1, \dots, b_n$ are sequences in $K^{\times}$ and $\mathsf{q}[a_1, \dots, a_n]$ is equivalent to $\mathsf{q}[b_1, \dots, b_n]$, then $\mathsf{s}_K(a_1, \dots, a_n) = \mathsf{s}_K(b_1, \dots, b_n)$. Hence $\mathsf{s}_K(q)$ is determined by $q$, and equivalent nondegenerate quadratic forms have the same Hasse invariant.
4. (Real numbers) Let $K = \mathbb{R}$ and let $s = n_-(q)$ be the negative index of inertia of $q$. Then $\mathsf{s}_{\mathbb{R}}(q) = 1$ if the remainder of $s$ on division by $4$ is $0$ or $1$, and $\mathsf{s}_{\mathbb{R}}(q) = -1$ if it is $2$ or $3$.
5. (Rational coefficients) Let $q$ be a nondegenerate quadratic form on $\mathbb{Q}^n$ with $n \ge 1$. Write $\mathsf{s}_{\mathbb{R}}(q)$ and $\mathsf{s}_p(q)$ for the Hasse invariants of the forms obtained from $q$ over $\mathbb{R}$ and over $\mathbb{Q}_p$. Let $q$ be equivalent (over $\mathbb{Q}$) to $\mathsf{q}[a_1, \dots, a_n]$; the $a_i$ are nonzero rational numbers.
   - (i) $\mathsf{s}_{\mathbb{R}}(q) = \mathsf{s}_{\mathbb{R}}(a_1, \dots, a_n)$, and $\mathsf{s}_p(q) = \mathsf{s}_p(a_1, \dots, a_n)$ for every prime $p$, where the $a_i$ are read in $\mathbb{R}$ and in $\mathbb{Q}_p$.
   - (ii) If $p$ is an odd prime and the exponent of $p$ in each of $a_1, \dots, a_n$ is $0$, then $\mathsf{s}_p(q) = 1$. Hence there are only finitely many primes $p$ with $\mathsf{s}_p(q) = -1$.
   - (iii) (Product formula) If $p_1, \dots, p_k$ ($k \ge 0$) are distinct primes that include every prime $p$ with $\mathsf{s}_p(q) = -1$, then $\mathsf{s}_{\mathbb{R}}(q) \cdot (\mathsf{s}_{p_1}(q) \cdots \mathsf{s}_{p_k}(q)) = 1$.
   - (iv) Let $K_0$ be one of $\mathbb{R}$ and the fields $\mathbb{Q}_p$. If $\mathsf{s}_K(q) = 1$ for all the others, then $\mathsf{s}_{K_0}(q) = 1$.
:::

## 직관

이차형식을 대각형으로 고치는 방법은 여러 가지입니다. 어떻게 고쳐도 바뀌지 않는 것으로 차원과, 제곱을 곱하는 차이를 뺀 행렬식이 있습니다. 실수체에서는 음수인 계수의 개수도 그렇습니다. $p$진수체에서 이것들에 더해 쓸 수 있는 것이 하세 불변량입니다. 두 계수마다 힐베르트 기호라는 부호가 하나씩 있으므로, 그것을 모두 곱해 부호 하나로 줄입니다.

왜 이 곱이 변하지 않을까요? [[changing-two-coefficients-at-a-time|두 계수씩 바꾸어 옮겨 가기]]에 의해 두 계수 $c$, $d$를 $c'$, $d'$으로 바꾸는 한 걸음만 보면 됩니다. 바뀌는 두 계수와 나머지 계수 사이의 기호는 $c$와 $d$의 곱에만 달려 있고, 그 곱에는 제곱만 곱해집니다. 바뀌는 두 계수끼리의 기호 $(c, d)_K$는 $cx^2 + dy^2$이 $1$을 나타내는지를 말하므로 동치인 이차형식에서 같습니다.

(2)는 이차형식을 두 조각으로 나누었을 때 조각의 불변량만으로는 모자라고, 두 행렬식 사이의 기호가 하나 더 붙는다는 것입니다. 앞으로 계수 하나를 떼거나 붙이는 일이 자주 나오므로 $m = 1$인 경우를 기억해 두면 좋습니다.

(5)는 유리수 계수의 이차형식 하나에서 나오는 부호들이 서로 묶여 있다는 것입니다. 하세 불변량은 힐베르트 기호 유한 개의 곱이므로 기호의 곱 공식이 그대로 옮겨 옵니다.

힐베르트 기호로 만든 불변량이 이것 하나뿐인 것은 아닙니다. 출처 가운데 하나는 대칭행렬의 소행렬식으로 만든 다른 부호도 쓰고, 단위행렬에서 두 부호가 서로 다르다고 적습니다. 다른 책의 공식을 가져올 때는 정의부터 견주어야 합니다.

## 성질의 증명

:::proof
"기호의 ($n$)", "쌍선형의 ($n$)", "걸음의 ($n$)"은 차례로 [[hilbert-symbol|힐베르트 기호]], [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]], [[changing-two-coefficients-at-a-time|두 계수씩 바꾸어 옮겨 가기]]의 번호이다. 이차형식의 대각화의 (2)의 (ii)에 의해 $q$는 어떤 대각형과 동치이고, 비퇴화 이차형식의 (2)와 이차형식의 대각화의 (1)의 (ii)에 의해 그 계수는 모두 $0$이 아니다.

**(1)의 (i).** 쌍선형의 (1)을 되풀이하여 쓰면(항의 개수에 대한 [[mathematical-induction|귀납법]]) $2 \le j \le n + 1$인 모든 $j$에서
$$
P_j = (a_1 a_2 \cdots a_{j-1}, a_j)_K
$$
이다. 정의에 의해 $\mathsf{s}_K(a_1, \dots, a_{n+1})$은 길이 $n$인 열 $P_2, \dots, P_{n+1}$의 곱이므로, 끝항을 떼면([[finite-product-of-reals|실수의 유한 곱]]의 (1)) $\mathsf{s}_K(a_1, \dots, a_n)\,P_{n+1}$이다. $n = 1$이면 앞의 인수는 빈 곱 $1$이다.

**(1)의 (ii).** $1$과 $-1$로 이루어진 유한한 열의 곱은 $-1$인 항의 개수를 $M$이라 할 때 $(-1)^M$이다. 길이에 대한 귀납법으로, 끝항이 $1$이면 곱도 $M$도 그대로이고 끝항이 $-1$이면 곱에 $-1$이 곱해지고 $M$은 $1$ 늘기 때문이다. $(-1)^M(-1)^{M'} = (-1)^{M+M'}$은 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (1)이다.

$n$에 대한 귀납법을 쓴다. $n = 1$이면 $N = 0$이고 곱은 $1$이다. $n$에서 성립한다고 하고 열 $a_1, \dots, a_{n+1}$을 보자. $i < j \le n$이고 $(a_i, a_j)_K = -1$인 $(i, j)$의 개수를 $N$, $(a_i, a_{n+1})_K = -1$인 $i \le n$의 개수를 $M$이라 하면, $\mathsf{s}_K(a_1, \dots, a_{n+1}) = (-1)^N P_{n+1} = (-1)^N(-1)^M = (-1)^{N+M}$이다. $j \le n$인 짝과 $j = n + 1$인 짝은 겹치지 않으므로 $N + M$은 $n + 1$에서 세는 짝의 개수이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)).

$\sigma$가 전단사이고 $b_i = a_{\sigma(i)}$라 하자. $i < j$인 $(i, j)$에 $\sigma(i)$와 $\sigma(j)$를 작은 것부터 적은 순서쌍을 대응시키면, $i < j$인 순서쌍 전체에서 자기 자신으로 가는 전단사이다. 역은 $\sigma^{-1}$로 같은 일을 하는 것이다. 기호는 대칭이므로(기호의 (1)) $(b_i, b_j)_K = -1$인 짝은 $(a_k, a_l)_K = -1$인 짝으로 간다. 따라서 두 열에서 세는 개수가 같고([[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 2) 하세 불변량도 같다.

**(2)의 증명.** $A = a_1 \cdots a_m$이라 하고 $r$에 대한 귀납법을 쓴다. $r = 1$이면 $\mathsf{s}_K(c_1) = 1$이므로 (1)의 (i)이다. $r$에서 성립한다고 하고 $C = c_1 \cdots c_r$이라 하자. (1)의 (i), 귀납 가정, 쌍선형의 (1)에 의해
$$
\begin{aligned}
&\mathsf{s}_K(a_1, \dots, a_m, c_1, \dots, c_{r+1}) \\
&= \mathsf{s}_K(a_1, \dots, a_m, c_1, \dots, c_r) \\
&\quad \cdot (AC, c_{r+1})_K \\
&= \mathsf{s}_K(a_1, \dots, a_m)\,\mathsf{s}_K(c_1, \dots, c_r) \\
&\quad \cdot (A, C)_K (A, c_{r+1})_K (C, c_{r+1})_K \\
&= \mathsf{s}_K(a_1, \dots, a_m)\,\mathsf{s}_K(c_1, \dots, c_{r+1}) \\
&\quad \cdot (A, Cc_{r+1})_K
\end{aligned}
$$
이다. 마지막 등식에서 $\mathsf{s}_K(c_1, \dots, c_r)\,(C, c_{r+1})_K = \mathsf{s}_K(c_1, \dots, c_{r+1})$은 (1)의 (i)이다.

**(3)의 증명.** $n = 1$이면 두 값이 모두 $1$이다. $n \ge 2$라 하자. 걸음의 (4)에 의해, 열 $a$에서 열 $a'$으로 한 걸음에 갈 때 두 열의 하세 불변량이 같다는 것만 보이면 된다. $i$, $j$를 바뀌는 두 자리라 하자. (1)의 (ii)에 의해 두 열의 항을 같은 방법으로 늘어놓아도 하세 불변량은 바뀌지 않으므로, $i$, $j$번째 항을 맨 뒤로 옮겨
$$
\begin{gathered}
(b_1, \dots, b_{n-2}, c, d), \\
(b_1, \dots, b_{n-2}, c', d')
\end{gathered}
$$
이라 해도 된다. $\mathsf{q}[c, d]$와 $\mathsf{q}[c', d']$은 동치이고, 걸음의 (1)에 의해 $c'd' = t^2cd$인 $t \in K^{\times}$가 있다.

먼저 $(c, d)_K = (c', d')_K$이다. 힐베르트 기호의 정의에 의해 $(c, d)_K = 1$인 것은 정확히 $\mathsf{q}[c, d, -1]$이 등방일 때이고, [[represented-values-and-isotropy|나타내는 값의 판정]]의 (2)에 의해 정확히 $\mathsf{q}[c, d]$가 $1$을 나타낼 때이다. [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (1)의 (ii)에 의해 이것은 $\mathsf{q}[c', d']$이 $1$을 나타낸다는 것, 곧 $(c', d')_K = 1$과 같다.

$n = 2$이면 이것으로 끝난다. $n \ge 3$이면 $B = b_1 \cdots b_{n-2}$라 하자. (2)를 $r = 2$로 쓰면
$$
\begin{aligned}
&\mathsf{s}_K(b_1, \dots, b_{n-2}, c, d) \\
&= \mathsf{s}_K(b_1, \dots, b_{n-2})\,(c, d)_K (B, cd)_K
\end{aligned}
$$
이고 $c'$, $d'$에서도 같다. 기호의 (1)에 의해 $(B, c'd')_K = (B, t^2cd)_K = (B, cd)_K$이므로 두 열의 하세 불변량이 같다.

동치인 두 비퇴화 이차형식은 같은 대각형과 동치이므로 마지막 문장이 나온다.

**(4)의 증명.** 실수체 위의 이차형식의 분류의 (2)와 (4)에 의해 $q$는 $-1$ $s$개와 $1$ $n - s$개를 계수로 하는 대각형과 동치이다. 이차형식의 대각화의 (4)의 (i)에 의해 $-1$들을 앞에 놓아도 된다. $1$은 제곱이므로 $(x, 1)_{\mathbb{R}} = 1$이고, (1)의 (i)에 의해 끝에 $1$을 덧붙여도 하세 불변량은 바뀌지 않는다. $s = 0$이면 모든 계수가 $1$이므로 값은 $1$이다. $s \ge 1$이면 $-1$ $s$개의 열의 하세 불변량 $\eta_s$를 구하면 된다. $\eta_1 = 1$이고, (1)의 (i)에 의해 $\eta_{s+1} = \eta_s\,((-1)^s, -1)_{\mathbb{R}}$이다. 기호의 (7)에 의해 뒤의 인수는 $s$가 홀수이면 $-1$, 짝수이면 $1$이다. 따라서 $\eta_1, \eta_2, \eta_3, \eta_4, \eta_5$는 차례로 $1, -1, -1, 1, 1$이고, $s$가 $4$ 늘 때 곱해지는 네 인수에는 $-1$이 두 번 나오므로 $\eta_{s+4} = \eta_s$이다.

**(5)의 증명.** (i) [[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]]에서 비퇴화성, 대각형, 동치가 옮겨 가므로(그 항목의 (2), (3), (4)) (3)과 정의에서 나온다.

(ii) [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (4)에 의해 $i < j$인 모든 짝에서 $(a_i, a_j)_p = 1$이다. $a_1, \dots, a_n$ 가운데 지수가 $0$이 아닌 것이 있는 소수는, $a_i$를 기약분수로 적었을 때 분자나 분모를 나누는 소수이므로(유리수에서 소수의 지수의 (2)의 (iii)) 유한 개이다.

(iii), (iv) (1)의 (i)의 증명에서 본 대로 모든 $K$에서 $\mathsf{s}_K(q)$는 $2 \le j \le n$인 $j$에 대한 $n - 1$개의 기호 $(a_1 \cdots a_{j-1}, a_j)_K$의 곱이다. $a_1 \cdots a_{j-1}$과 $a_j$는 $K$와 관계없이 정해진 $0$이 아닌 유리수이다($\mathbb{Q}$에서의 곱을 $\mathbb{Q}_p$로 옮긴 것은 옮긴 것의 곱이다). 따라서 [[product-formula-and-quadratic-reciprocity|곱 공식과 이차 상호법칙]]의 (1)과 (2)를 이 $n - 1$개의 짝에 쓰면 된다.
:::

## 예시와 반례

:::example[계수가 2, 3, 5 인 대각형]
$q = \mathsf{q}[2, 3, 5]$는 $\mathbb{Q}^3$ 위의 이차형식입니다. $\mathsf{s}_K(q) = (2, 3)_K (6, 5)_K$입니다. 실수에서는 음수인 계수가 없으므로 $1$입니다. $\mathbb{Q}_2$에서는 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)와 (3)에 의해 $(2, 3)_2 = -1$, $(6, 5)_2 = (2, 5)_2 (3, 5)_2 = -1$이므로 $\mathsf{s}_2(q) = 1$입니다. $\mathbb{Q}_3$에서 $(2, 3)_3 = \left(\frac{2}{3}\right) = -1$, $(6, 5)_3 = \left(\frac{5}{3}\right) = -1$이므로 $\mathsf{s}_3(q) = 1$입니다. $\mathbb{Q}_5$에서 $(2, 3)_5 = 1$, $(6, 5)_5 = \left(\frac{6}{5}\right) = 1$이므로 $\mathsf{s}_5(q) = 1$입니다. 나머지 소수에서는 (5)의 (ii)에 의해 $1$입니다.
:::

:::example[같은 계수 n 넷]
$n$이 $0$이 아닌 유리수일 때 $\mathsf{q}[n, n, n, n]$의 하세 불변량은 모든 $K$에서 $1$입니다. $i < j$인 짝이 여섯이고 기호가 모두 $(n, n)_K$이므로 그 여섯제곱이기 때문입니다. $\mathsf{q}[1, 1, 1, 1]$과 같은 값입니다.
:::

:::example[쌍곡평면 둘]
$\mathsf{q}[1, -1]$의 하세 불변량은 $(1, -1)_K = 1$입니다. $\mathsf{q}[1, -1, 1, -1]$에서는 (2)에 의해 $1 \cdot 1 \cdot (-1, -1)_K$이므로 $\mathbb{R}$와 $\mathbb{Q}_2$에서 $-1$이고, 홀수인 소수에서는 $1$입니다. 두 조각의 불변량이 모두 $1$이어도 이어 붙인 것이 $1$이라는 보장은 없습니다.
:::

:::counterexample[계수가 0 인 대각형]
$\mathsf{q}[1, 0]$에는 하세 불변량이 없습니다. 힐베르트 기호는 $0$이 아닌 두 원소에만 정해지기 때문입니다. 그래서 이차형식이 비퇴화라는 가정을 둡니다.
:::

:::counterexample[하세 불변량이 같고 동치가 아닌 두 대각형]
(3)의 역은 거짓입니다. $\mathbb{Q}_3$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[1, 3]$의 하세 불변량은 모두 $1$이지만, 행렬식의 비 $3$이 $\mathbb{Q}_3$의 제곱이 아니므로 동치가 아닙니다.
:::

## 확인 질문

:::check[$\mathsf{q}[a, b]$의 하세 불변량이 $1$이라는 것은 무엇과 같은 말인가?]
$(a, b)_K = 1$이므로 $\mathsf{q}[a, b]$가 $1$을 나타낸다는 말입니다. 이 말은 대각형의 계수를 쓰지 않으므로 $n = 2$일 때 (3)이 바로 보입니다.
:::

:::check[유리수 계수의 대각형에서 실수와 홀수인 소수의 하세 불변량을 알면 $\mathsf{s}_2$를 알 수 있는가?]
알 수 있습니다. (5)의 (iii)에 의해 $\mathsf{s}_2$는 나머지 부호의 곱입니다. 위의 예시 '계수가 2, 3, 5 인 대각형'에서 $\mathbb{R}$, $\mathbb{Q}_3$, $\mathbb{Q}_5$의 값이 모두 $1$이므로 $\mathsf{s}_2 = 1$이고, 직접 계산한 값과 맞습니다.
:::
