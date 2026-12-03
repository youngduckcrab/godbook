---
title: 행렬열의 극한
title_en: Limit of a Sequence of Matrices
aliases: [행렬열, 행렬의 수열, 행렬의 급수, 행렬열의 수렴, sequence of matrices, convergence of matrices, series of matrices]
kind: definition
field: probability
msc: ["40A05", "15A99"]
level: undergrad
summary: 같은 크기의 행렬의 열이 어떤 행렬로 수렴한다는 것을 모든 성분의 수열이 그 행렬의 성분으로 수렴한다는 것으로 정의하고, 극한이 하나뿐이라는 것, 합·스칼라배·고정된 행렬과의 곱·두 수렴하는 행렬열의 곱의 극한, 0 부터 번호가 붙은 행렬의 급수와 성분마다의 급수가 같다는 것, 성분이 유계인 행렬열을 n 으로 나누면 영행렬로 간다는 것, 극한이 성분별 순서와 전이행렬이라는 성질을 지킨다는 것을 증명한다.
requires: [sequence, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, basic-limits, limits-preserve-inequalities, tail-of-a-sequence, series-and-partial-sums, series-indexed-from-zero, sum-over-a-finite-set, matrix, matrix-product, finite-sum-of-vectors, real-function-space, stochastic-matrix, mathematical-induction, real-number-arithmetic, power-of-linear-map, invertible-matrix]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 Absorbing Markov Chains, Theorem 11.3 과 Theorem 11.4 (p.417–418); 11.3절 Ergodic Markov Chains, Theorem 11.7 과 그 뒤 문단 (p.434); 11.4절 첫 문단 (p.447); 11.1절 연습문제 7 (p.414); 11.3절 Example 11.16 (p.433), 소절 Regular Markov Chains 첫 문단 (p.434), 연습문제 6 (p.443)
    checked: original
    note: "출처는 행렬열의 수렴을 정의하지 않고 Theorem 11.3(p.417)의 'Q^n → 0 as n → ∞', Theorem 11.4(p.418)의 'N = I + Q + Q^2 + · · ·', Theorem 11.7(p.434)의 'the powers P^n approach a limiting matrix W' 처럼 쓴다. Theorem 11.7 뒤 문단(p.434)은 P^n 의 수렴을 j번째 열 P^n y 의 수렴으로 바꾸어 생각하므로 성분마다(열마다)의 수렴으로 읽는다. 이 항목은 성분마다의 수렴을 정의로 두었고, (1)–(5)는 출처가 말없이 쓰는 사실을 이 정의에서 증명한 것이다. 반례 '거듭제곱이 수렴하지 않는 전이행렬' 의 행렬은 출처 11.1절 연습문제 7(p.414)이 P^n 을 구하라고 하는 둘째 행렬과 같고, Example 11.16(p.433)의 P 와도 같다. 11.3절 연습문제 6(p.443)은 Example 11.4 의 행렬에서 a = b = 1 인 이 P 에 대해 'Show that P^n does not tend to a limit' 이라고 하고, 평균 A_n = (I + P + ⋯ + P^n)/(n + 1) 은 수렴한다는 것을 보이라고 한다. 예시 '성분이 바뀌는 전이행렬의 열' 의 극한 행렬은 11.3절 소절 Regular Markov Chains 첫 문단(p.434)이 흡수 연쇄의 예로 드는 P 와 같은 행렬이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 이름의 부정 주장('stochastic' 은 참고문헌 1건)을 출처 전체에서 다시 찾고, Hefferon 원본 경로를 커밋 a8f619d 의 파일과 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
수열, 수렴, 발산과 극한의 기호 $\lim_{n \to \infty}$는 [[sequence]], [[limit-of-sequence]], [[limit-is-unique]]의 것이고, 0부터 번호가 붙은 수열, 그 유한 합 $\sum_{n=0}^{N}$과 급수의 합 $\sum_{n=0}^{\infty}$는 [[series-indexed-from-zero]]의 것이다. 행렬, 성분, $M_{m \times q}$, 덧셈과 스칼라배, 영행렬 $O$는 [[matrix|행렬]]의 것이고, 행렬의 곱은 [[matrix-product|행렬의 곱]], 벡터공간의 원소의 열과 그 합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 것이다. 성분별 순서 $\le$, $\ge O$와 확률벡터, 전이행렬은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. 아래에서 $m$, $q$는 자연수이다.

**행렬열.** 함수 $A : \mathbb{N} \to M_{m \times q}$를 $m \times q$ **행렬열**(sequence of matrices)이라 하고, $n$에서의 값을 $A_n$, 함수를 $(A_n)$으로 쓴다. $0$ 이상인 정수 전체의 집합에서 $M_{m \times q}$로의 함수를 **0부터 번호가 붙은 행렬열**이라 하고 $(A_n)_{n \ge 0}$으로 쓰며, 그 자연수에서의 값만 쓴 행렬열을 $(A_n)_{n \ge 1}$로 쓴다. 자연수 $n$(또는 $0$ 이상인 정수 $n$)마다 행렬 $R_n \in M_{m \times q}$가 식이나 이미 정해진 대상으로 하나씩 정해져 있으면, [[real-function-space|실숫값 함수의 공간]]의 (G)에 의해 $n$에서의 값이 $R_n$인 행렬열이 있다. 행렬열 $(A_n)$과 $j \in \{1, \dots, m\}$, $k \in \{1, \dots, q\}$에 대하여 $n$번째 항이 $(A_n)_{j,k}$인 수열([[sequence]]의 (1))을 $(A_n)$의 **$(j, k)$ 성분 수열**이라 한다.

**수렴.** $(A_n)$이 $m \times q$ 행렬 $L$로 **수렴한다**(converges to $L$)는 것은 정확히 모든 $j \in \{1, \dots, m\}$와 $k \in \{1, \dots, q\}$에서 $(A_n)$의 $(j, k)$ 성분 수열이 $l_{j,k}$로 수렴할 때이다. $(A_n)$이 **수렴한다**는 것은 정확히 어떤 $m \times q$ 행렬로 수렴할 때이고, 그렇지 않으면 **발산한다**고 한다. 0부터 번호가 붙은 행렬열 $(A_n)_{n \ge 0}$이 $L$로 수렴한다(수렴한다, 발산한다)는 것은 정확히 $(A_n)_{n \ge 1}$이 그럴 때이다. 이것은 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]] 항목이 0부터 번호가 붙은 수열을 자연수 부분으로 읽는 것과 같은 약속이고, 아래 (1)–(5)를 0부터 번호가 붙은 행렬열에 쓸 때는 자연수 부분에 쓴다.

**행렬의 급수.** $(A_n)_{n \ge 0}$을 $m \times q$ 행렬의 0부터 번호가 붙은 행렬열이라 하자. $0$ 이상인 정수 $N$마다 $i$번째 항이 $A_{i-1}$인 길이 $N + 1$인 $M_{m \times q}$의 원소의 열의 합을 $A_0 + A_1 + \cdots + A_N$으로 쓰고 $N$번째 **부분합**이라 한다. 행렬의 급수가 **수렴한다**는 것은 정확히 부분합의 0부터 번호가 붙은 행렬열이 수렴할 때이고, 이때 그 극한을 급수의 합이라 하고
$$
\sum_{n=0}^{\infty} A_n
$$
으로 쓴다. 수렴하지 않으면 이 기호를 쓰지 않는다.

다음이 성립한다. 아래에서 $(A_n)$, $(B_n)$은 행렬열이고 $t$는 실수이다.

1. (극한은 하나) $(A_n)$이 $L$로 수렴하고 $L'$으로도 수렴하면 $L = L'$이다. 수렴하는 $(A_n)$의 하나뿐인 극한을 $\lim_{n \to \infty} A_n$으로 쓴다. 그 $(j, k)$ 성분은 $\lim_{n \to \infty} (A_n)_{j,k}$이다.
2. (연산)
   - (i) (실수열의 유한 합) $h$가 $0$ 이상인 정수이고 $x : \{1, \dots, h\} \times \mathbb{N} \to \mathbb{R}$가 함수이며 $x(l, n)$을 $x_{l,n}$으로 쓰자. 모든 $l \in \{1, \dots, h\}$에서 $n$번째 항이 $x_{l,n}$인 수열이 실수 $a_l$로 수렴하면, $n$번째 항이 $x_{1,n} + \cdots + x_{h,n}$인 수열은 $a_1 + \cdots + a_h$로 수렴한다($h = 0$이면 두 합은 빈 합 $0$이다).
   - (ii) $(A_n)$, $(B_n)$이 $m \times q$ 행렬열이고 각각 $A$, $B$로 수렴하면, $n$번째 항이 $A_n + B_n$, $tA_n$, $A_n - B_n$인 행렬열은 각각 $A + B$, $tA$, $A - B$로 수렴한다.
   - (iii) $(A_n)$이 $A$로 수렴하는 $m \times q$ 행렬열이고 $C$가 $l \times m$ 행렬, $D$가 $q \times s$ 행렬이면($l$, $s$는 자연수), $n$번째 항이 $CA_n$, $A_nD$인 행렬열은 각각 $CA$, $AD$로 수렴한다.
   - (iv) $(A_n)$이 $A$로 수렴하는 $m \times q$ 행렬열이고 $(B_n)$이 $B$로 수렴하는 $q \times s$ 행렬열이면, $n$번째 항이 $A_nB_n$인 행렬열은 $AB$로 수렴한다.
   - (v) (상수열과 꼬리) 모든 항이 $m \times q$ 행렬 $C$인 행렬열은 $C$로 수렴한다. 자연수 $K$에 대하여 $(A_n)$이 $L$로 수렴하는 것은 정확히 $n$번째 항이 $A_{n+K}$인 행렬열이 $L$로 수렴할 때이다. 0부터 번호가 붙은 행렬열 $(A_n)_{n \ge 0}$이 $L$로 수렴하는 것은 정확히 $j$번째 항이 $A_{j-1}$인 행렬열이 $L$로 수렴할 때이고, 또 정확히 $n$번째 항이 $A_{n+1}$인 행렬열이 $L$로 수렴할 때이다.
3. (행렬의 급수와 성분마다의 급수)
   - (i) $h$가 $0$ 이상인 정수이고 $D_1, \dots, D_h$가 길이 $h$인 $M_{m \times q}$의 원소의 열이면, 모든 $j$, $k$에서 $D_1 + \cdots + D_h$의 $(j, k)$ 성분은 $(D_1)_{j,k} + \cdots + (D_h)_{j,k}$이다. 특히 $(A_n)_{n \ge 0}$의 $N$번째 부분합의 $(j, k)$ 성분은 $\sum_{n=0}^{N} (A_n)_{j,k}$이다.
   - (ii) 행렬의 급수 $\sum_{n=0}^{\infty} A_n$이 수렴하는 것은 정확히 모든 $j$, $k$에서 $n$에서의 값이 $(A_n)_{j,k}$인 0부터 번호가 붙은 수열의 급수가 수렴할 때이다. 이때 모든 $j$, $k$에서
     $$
     \Bigl( \sum_{n=0}^{\infty} A_n \Bigr)_{j,k} = \sum_{n=0}^{\infty} (A_n)_{j,k}
     $$
     이다.
4. (유계인 행렬열을 $n$으로 나누기) $(B_n)$이 $m \times q$ 행렬열이고 어떤 실수 $K$가 있어 모든 자연수 $n$과 모든 $j$, $k$에서 $|(B_n)_{j,k}| \le K$이면, $n$번째 항이 $\frac{1}{n} B_n$인 행렬열은 $O$로 수렴한다.
5. (순서와 전이행렬)
   - (i) $(A_n)$, $(B_n)$이 $m \times q$ 행렬열이고 각각 $A$, $B$로 수렴하며 모든 자연수 $n$에서 $A_n \le B_n$이면 $A \le B$이다.
   - (ii) $(A_n)$이 $A$로 수렴하고 모든 자연수 $n$에서 $A_n \ge O$이면 $A \ge O$이다.
   - (iii) $r$이 자연수이고 $(A_n)$이 $A$로 수렴하는 $r \times r$ 행렬열이며 모든 자연수 $n$에서 $A_n$이 전이행렬이면 $A$도 전이행렬이다. $(A_n)$이 $A$로 수렴하는 $1 \times r$ 행렬열이고 모든 자연수 $n$에서 $A_n$이 확률벡터이면 $A$도 확률벡터이다.
:::

:::english
Sequences, convergence, divergence, and the limit notation $\lim_{n \to \infty}$ are as in the entries on sequences, limits of sequences, and uniqueness of limits; sequences indexed from zero, their finite sums $\sum_{n=0}^{N}$, and the sums of their series $\sum_{n=0}^{\infty}$ are as in the entry on series indexed from zero. Matrices, entries, $M_{m \times q}$, addition and scalar multiplication, and the zero matrix $O$ are as in the entry on matrices; matrix products are as in the entry on the matrix product, and finite sequences in a vector space and their sums are as in the entry on finite sums of vectors. The entrywise order $\le$, $\ge O$, probability vectors, and transition matrices are as in the entry on probability vectors and transition matrices. Below, $m$ and $q$ are natural numbers.

**Sequences of matrices.** A function $A : \mathbb{N} \to M_{m \times q}$ is called an $m \times q$ **sequence of matrices**; its value at $n$ is written $A_n$ and the function is written $(A_n)$. A function from the set of nonnegative integers to $M_{m \times q}$ is called a **sequence of matrices indexed from zero**, written $(A_n)_{n \ge 0}$, and the sequence of matrices consisting of its values at natural numbers is written $(A_n)_{n \ge 1}$. If for each natural number $n$ (or each nonnegative integer $n$) a matrix $R_n \in M_{m \times q}$ is given by an expression or by an already determined object, then by (G) of the entry on spaces of real-valued functions there is a sequence of matrices whose value at $n$ is $R_n$. For a sequence of matrices $(A_n)$ and $j \in \{1, \dots, m\}$, $k \in \{1, \dots, q\}$, the sequence whose $n$th term is $(A_n)_{j,k}$ is called the **$(j, k)$ entry sequence** of $(A_n)$.

**Convergence.** $(A_n)$ **converges to** an $m \times q$ matrix $L$ exactly when for all $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, q\}$ the $(j, k)$ entry sequence of $(A_n)$ converges to $l_{j,k}$. $(A_n)$ **converges** exactly when it converges to some $m \times q$ matrix, and otherwise it **diverges**. A sequence of matrices indexed from zero $(A_n)_{n \ge 0}$ converges to $L$ (converges, diverges) exactly when $(A_n)_{n \ge 1}$ does. This is the same convention by which the entry on series indexed from zero reads a sequence indexed from zero through its part at natural numbers, and (1)–(5) below are applied to sequences of matrices indexed from zero through their parts at natural numbers.

**Series of matrices.** Let $(A_n)_{n \ge 0}$ be a sequence of $m \times q$ matrices indexed from zero. For each nonnegative integer $N$, the sum of the sequence of length $N + 1$ in $M_{m \times q}$ whose $i$th term is $A_{i-1}$ is written $A_0 + A_1 + \cdots + A_N$ and called the $N$th **partial sum**. The series of matrices **converges** exactly when the sequence of partial sums, indexed from zero, converges; its limit is then called the sum of the series and is written
$$
\sum_{n=0}^{\infty} A_n.
$$
If the series does not converge, this notation is not used.

The following hold. Below, $(A_n)$, $(B_n)$ are sequences of matrices and $t$ is a real number.

1. (Uniqueness of the limit) If $(A_n)$ converges to $L$ and also to $L'$, then $L = L'$. The unique limit of a convergent $(A_n)$ is written $\lim_{n \to \infty} A_n$; its $(j, k)$ entry is $\lim_{n \to \infty} (A_n)_{j,k}$.
2. (Operations)
   - (i) (Finite sums of real sequences) Let $h$ be a nonnegative integer and $x : \{1, \dots, h\} \times \mathbb{N} \to \mathbb{R}$ a function, and write $x_{l,n}$ for $x(l, n)$. If for every $l \in \{1, \dots, h\}$ the sequence whose $n$th term is $x_{l,n}$ converges to a real number $a_l$, then the sequence whose $n$th term is $x_{1,n} + \cdots + x_{h,n}$ converges to $a_1 + \cdots + a_h$ (if $h = 0$ both sums are the empty sum $0$).
   - (ii) If $(A_n)$, $(B_n)$ are $m \times q$ sequences of matrices converging to $A$ and $B$ respectively, then the sequences of matrices whose $n$th terms are $A_n + B_n$, $tA_n$, $A_n - B_n$ converge to $A + B$, $tA$, $A - B$ respectively.
   - (iii) If $(A_n)$ is an $m \times q$ sequence of matrices converging to $A$, and $C$ is an $l \times m$ matrix and $D$ a $q \times s$ matrix ($l$, $s$ natural numbers), then the sequences of matrices whose $n$th terms are $CA_n$ and $A_nD$ converge to $CA$ and $AD$ respectively.
   - (iv) If $(A_n)$ is an $m \times q$ sequence of matrices converging to $A$ and $(B_n)$ is a $q \times s$ sequence of matrices converging to $B$, then the sequence of matrices whose $n$th term is $A_nB_n$ converges to $AB$.
   - (v) (Constant sequences and tails) The sequence of matrices all of whose terms are an $m \times q$ matrix $C$ converges to $C$. For a natural number $K$, $(A_n)$ converges to $L$ exactly when the sequence of matrices whose $n$th term is $A_{n+K}$ converges to $L$. A sequence of matrices indexed from zero $(A_n)_{n \ge 0}$ converges to $L$ exactly when the sequence of matrices whose $j$th term is $A_{j-1}$ converges to $L$, and also exactly when the sequence of matrices whose $n$th term is $A_{n+1}$ converges to $L$.
3. (Series of matrices and entrywise series)
   - (i) If $h$ is a nonnegative integer and $D_1, \dots, D_h$ is a sequence of length $h$ in $M_{m \times q}$, then for all $j$, $k$ the $(j, k)$ entry of $D_1 + \cdots + D_h$ is $(D_1)_{j,k} + \cdots + (D_h)_{j,k}$. In particular, the $(j, k)$ entry of the $N$th partial sum of $(A_n)_{n \ge 0}$ is $\sum_{n=0}^{N} (A_n)_{j,k}$.
   - (ii) The series of matrices $\sum_{n=0}^{\infty} A_n$ converges exactly when, for all $j$, $k$, the series of the sequence indexed from zero whose value at $n$ is $(A_n)_{j,k}$ converges. In that case, for all $j$, $k$,
     $$
     \Bigl( \sum_{n=0}^{\infty} A_n \Bigr)_{j,k} = \sum_{n=0}^{\infty} (A_n)_{j,k}.
     $$
4. (Dividing a bounded sequence of matrices by $n$) If $(B_n)$ is an $m \times q$ sequence of matrices and there is a real number $K$ with $|(B_n)_{j,k}| \le K$ for all natural numbers $n$ and all $j$, $k$, then the sequence of matrices whose $n$th term is $\frac{1}{n} B_n$ converges to $O$.
5. (Order and transition matrices)
   - (i) If $(A_n)$, $(B_n)$ are $m \times q$ sequences of matrices converging to $A$ and $B$ respectively and $A_n \le B_n$ for all natural numbers $n$, then $A \le B$.
   - (ii) If $(A_n)$ converges to $A$ and $A_n \ge O$ for all natural numbers $n$, then $A \ge O$.
   - (iii) Let $r$ be a natural number. If $(A_n)$ is an $r \times r$ sequence of matrices converging to $A$ and $A_n$ is a transition matrix for every natural number $n$, then $A$ is a transition matrix. If $(A_n)$ is a $1 \times r$ sequence of matrices converging to $A$ and $A_n$ is a probability vector for every natural number $n$, then $A$ is a probability vector.
:::

## 직관

행렬은 성분을 늘어놓은 표이므로, 행렬이 어떤 행렬에 "가까워진다"는 것을 칸마다 가까워진다는 것으로 정했습니다. $m \times q$ 행렬은 칸이 $mq$개뿐이어서, 칸마다의 수렴에서 실수열의 극한의 성질을 칸 수만큼 되풀이해 쓰면 행렬열의 성질이 나옵니다. 곱 $A_nB_n$의 성분은 유한 개의 곱의 합이므로 (2)의 (i)처럼 유한 개의 수렴하는 수열의 합이 다시 수렴한다는 것이 열쇠입니다.

비유하면 여러 지점의 기온을 매일 적은 표의 열과 같습니다. 표가 어떤 표에 "수렴한다"는 것은 지점마다 기온이 그 표의 값으로 다가간다는 것이고, 지점이 유한 개이므로 "모든 지점에서 충분히 가까워지는 날"을 지점마다의 날짜 가운데 가장 늦은 것으로 잡을 수 있습니다. 증명에서는 이 날짜를 직접 다루지 않고 실수열의 극한의 성질로 대신합니다.

행렬의 급수도 성분마다의 급수와 같은 것입니다((3)). 상미분방정식 입문 강의의 행렬 지수는 실행렬 $A$의 $\exp(A)$를 $(j, k)$ 성분이 $\sum_{m=0}^{\infty} (A^m)_{j,k} / m!$인 행렬로 정의하는데, (3)에 의해 이것은 $n$에서의 값이 $\frac{1}{n!} A^n$인 행렬의 급수의 합과 같습니다. 극한은 성분별 순서 $\le$를 지키지만, 성분이 모두 양수라는 것($> O$)은 극한에서 지켜지지 않을 수 있습니다(확인 질문).

## 성질의 증명

:::proof
행렬의 같음은 [[matrix|행렬]]의 (2)로, 행렬의 덧셈·스칼라배의 성분은 그 (1)로, 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 계산한다. 실수열의 극한의 합·차·곱·상수배는 [[limit-of-sum-and-product|극한의 합과 곱]]의 번호로 인용한다.

**(1)의 증명.** $(A_n)$이 $L$과 $L'$으로 수렴하면 각 $(j, k)$에서 성분 수열이 $l_{j,k}$와 $l'_{j,k}$로 수렴하므로 [[limit-is-unique|극한의 유일성]]에 의해 $l_{j,k} = l'_{j,k}$이다. 행렬의 (2)에 의해 $L = L'$이다. 극한의 $(j, k)$ 성분이 성분 수열의 극한이라는 것은 수렴의 정의와 극한의 유일성의 기호이다.

**(2)의 증명.** (i) $h$에 대한 [[mathematical-induction|수학적 귀납법]]으로, "모든 함수 $x : \{1, \dots, h\} \times \mathbb{N} \to \mathbb{R}$에 대하여 결론이 성립한다"를 보인다. $h = 0$이면 모든 항이 빈 합 $0$인 상수 수열이므로 [[basic-limits|기본 극한]]의 (1)에 의해 $0$으로 수렴한다. $h$에서 성립한다고 하고 $x : \{1, \dots, h + 1\} \times \mathbb{N} \to \mathbb{R}$가 주어졌다고 하자. 합의 정의([[finite-sum-of-vectors|벡터의 유한 합]], $V = \mathbb{R}$)에 의해
$$
\begin{aligned}
&x_{1,n} + \cdots + x_{h+1,n} \\
&\quad = (x_{1,n} + \cdots + x_{h,n}) + x_{h+1,n}
\end{aligned}
$$
이다. $x$를 $\{1, \dots, h\} \times \mathbb{N}$로 제한한 함수에 귀납 가정을 쓰면 오른쪽 괄호 안을 $n$번째 항으로 하는 수열은 $a_1 + \cdots + a_h$로 수렴하고, 극한의 합과 곱의 (1)에 의해 왼쪽을 $n$번째 항으로 하는 수열은 $(a_1 + \cdots + a_h) + a_{h+1} = a_1 + \cdots + a_{h+1}$로 수렴한다.

(ii) $(A_n + B_n)_{j,k} = (A_n)_{j,k} + (B_n)_{j,k}$, $(tA_n)_{j,k} = t(A_n)_{j,k}$이므로 극한의 합과 곱의 (1), (5)에 의해 성분 수열이 $a_{j,k} + b_{j,k}$, $t a_{j,k}$로 수렴하고, 이것은 $A + B$, $tA$의 성분이다. $A_n - B_n = A_n + (-1)B_n$이므로 차도 앞의 두 경우에서 나온다.

(iii) $j \in \{1, \dots, l\}$, $k \in \{1, \dots, q\}$에서 $(CA_n)_{j,k} = c_{j,1}(A_n)_{1,k} + \cdots + c_{j,m}(A_n)_{m,k}$이다. 각 $h' \in \{1, \dots, m\}$에서 $n$번째 항이 $c_{j,h'}(A_n)_{h',k}$인 수열은 극한의 합과 곱의 (5)에 의해 $c_{j,h'} a_{h',k}$로 수렴한다. 이 항들을 [[real-function-space|실숫값 함수의 공간]]의 (G)로 함수 $\{1, \dots, m\} \times \mathbb{N} \to \mathbb{R}$로 묶어 (i)을 쓰면 $(CA_n)_{j,k}$의 성분 수열은 $c_{j,1}a_{1,k} + \cdots + c_{j,m}a_{m,k} = (CA)_{j,k}$로 수렴한다. $A_nD$도 $(A_nD)_{j,k} = (A_n)_{j,1}d_{1,k} + \cdots + (A_n)_{j,q}d_{q,k}$에서 같은 방법이다.

(iv) $(A_nB_n)_{j,k} = (A_n)_{j,1}(B_n)_{1,k} + \cdots + (A_n)_{j,q}(B_n)_{q,k}$이고, 각 항의 수열은 극한의 합과 곱의 (3)에 의해 $a_{j,h'}b_{h',k}$로 수렴한다. (iii)과 같이 (i)을 쓰면 성분 수열은 $(AB)_{j,k}$로 수렴한다.

(v) 상수열의 성분 수열은 상수 수열이므로 기본 극한의 (1)에 의해 수렴한다. $n$번째 항이 $A_{n+K}$인 행렬열의 $(j, k)$ 성분 수열은 $(A_n)$의 $(j, k)$ 성분 수열의 $K$-꼬리이므로 [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 둘째 문장이 성립한다. 0부터 번호가 붙은 행렬열에서, $j$번째 항이 $A_{j-1}$인 행렬열의 $1$-꼬리는 $(A_n)_{n \ge 1}$이고, $(A_n)_{n \ge 1}$의 $1$-꼬리는 $n$번째 항이 $A_{n+1}$인 행렬열이다. 둘째 문장과 수렴의 정의에 의해 셋째 문장이 성립한다.

**(3)의 증명.** (i) $h$에 대한 귀납법이다. $h = 0$이면 합은 $M_{m \times q}$의 영벡터, 곧 행렬의 (1)에 의해 영행렬 $O$이고 그 성분 $0$은 빈 합이다. $h$에서 성립하면 길이 $h + 1$인 열에서 합의 정의와 행렬의 (1)에 의해
$$
\begin{aligned}
&(D_1 + \cdots + D_{h+1})_{j,k} \\
&\quad = (D_1 + \cdots + D_h)_{j,k} + (D_{h+1})_{j,k}
\end{aligned}
$$
이고, 귀납 가정과 실수의 합의 정의에 의해 이것은 $(D_1)_{j,k} + \cdots + (D_{h+1})_{j,k}$이다. 부분합에 쓰면 $(j, k)$ 성분은 $i$번째 항이 $(A_{i-1})_{j,k}$인 길이 $N + 1$인 실수의 열의 합이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해 이것은 $\sum_{i=1}^{N+1} (A_{i-1})_{j,k}$이고, [[series-indexed-from-zero]]의 유한 합의 정의에 의해 $\sum_{n=0}^{N} (A_n)_{j,k}$이다.

(ii) $j$, $k$를 고정하고 $x_n = (A_n)_{j,k}$($n \ge 0$), $y_i = x_{i-1}$($i \in \mathbb{N}$)로 두고, $(t_i)$를 $(y_i)$의 부분합 수열([[series-and-partial-sums|급수와 부분합]])이라 하자. [[series-indexed-from-zero]]의 급수의 정의에 의해 $t_i = \sum_{n=0}^{i-1} x_n$이므로, (i)에 의해 $N$번째 부분합 $S_N$의 $(j, k)$ 성분은 $t_{N+1}$이다. 따라서 $(S_N)_{N \ge 1}$의 $(j, k)$ 성분 수열은 $(t_i)$의 $1$-꼬리이고, 수열의 꼬리의 (2)에 의해 그것이 수렴하는 것은 정확히 $(t_i)$가 수렴할 때이며 두 극한은 같다. $(t_i)$가 수렴하는 것은 급수와 부분합의 정의에 의해 정확히 $(y_i)$의 급수가 수렴할 때이고, [[series-indexed-from-zero]]의 정의에 의해 정확히 $(x_n)_{n \ge 0}$의 급수가 수렴할 때이며, 이때 $\sum_{n=0}^{\infty} x_n = \lim_{i \to \infty} t_i$이다. 모든 $(j, k)$에서 이것을 쓰면 수렴의 정의에 의해 (ii)가 성립한다.

**(4)의 증명.** $\frac{1}{n} B_n$의 $(j, k)$ 성분은 $n^{-1}(B_n)_{j,k}$이다. 기본 극한의 (2)에 의해 $n$번째 항이 $n^{-1}$인 수열은 $0$으로 수렴하고, $n$번째 항이 $(B_n)_{j,k}$인 수열은 절댓값이 $K$ 이하이므로 극한의 합과 곱의 (7)에 의해 성분 수열은 $0$으로 수렴한다. $0$은 $O$의 $(j, k)$ 성분이다.

**(5)의 증명.** (i) 각 $(j, k)$에서 모든 $n$에 대하여 $(A_n)_{j,k} \le (B_n)_{j,k}$이므로 [[limits-preserve-inequalities|극한과 부등식]]의 (1)에 의해 $a_{j,k} \le b_{j,k}$이다. (ii) 모든 항이 $O$인 행렬열은 (2)의 (v)에 의해 $O$로 수렴하므로, 그것과 $(A_n)$에 (i)을 쓰면 $O \le A$이다. (iii) [[stochastic-matrix|확률벡터와 전이행렬]]의 정의에 의해 모든 $A_n \ge O$이므로 (ii)에 의해 $A \ge O$이다. $i \in \{1, \dots, r\}$를 고정하면 모든 $n$에서 $(A_n)_{i,1} + \cdots + (A_n)_{i,r} = 1$이다. (2)의 (i)에 의해 왼쪽을 $n$번째 항으로 하는 수열은 $a_{i,1} + \cdots + a_{i,r}$로 수렴하고, 이 수열은 모든 항이 $1$이므로 기본 극한의 (1)과 극한의 유일성에 의해 $a_{i,1} + \cdots + a_{i,r} = 1$이다. 따라서 $A$는 전이행렬이다. 확률벡터는 $i = 1$인 한 행에 같은 논증을 쓴다.
:::

## 예시와 반례

:::example[성분이 바뀌는 전이행렬의 열]
자연수 $n$마다
$$
P_n = \begin{pmatrix} 1 - \tfrac{1}{n} & \tfrac{1}{n} \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
로 두면 $1 - \tfrac{1}{n} \ge 0$이고 행의 합이 $1$이므로 모든 $P_n$은 전이행렬입니다. 기본 극한의 (1), (2)와 극한의 합과 곱의 (2)에 의해 성분 수열은 $1$, $0$, $\tfrac{1}{2}$, $\tfrac{1}{2}$로 수렴하므로
$$
\lim_{n \to \infty} P_n = \begin{pmatrix} 1 & 0 \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
이고, 이 극한은 (5)의 (iii)대로 전이행렬입니다. 모든 $n$에서 $P_n$의 $(1, 2)$ 성분은 양수이지만 극한의 $(1, 2)$ 성분은 $0$입니다.
:::

:::example[대각행렬의 급수]
$0$ 이상인 정수 $n$마다 $A_n = \begin{pmatrix} (\tfrac{1}{2})^n & 0 \\ 0 & (-\tfrac{1}{3})^n \end{pmatrix}$로 두면, (3)의 (ii)에 의해 행렬의 급수 $\sum_{n=0}^{\infty} A_n$은 네 성분의 급수가 모두 수렴할 때 수렴합니다. [[series-indexed-from-zero]]의 (13)의 (ii)에 의해 $\sum_{n=0}^{\infty} (\tfrac{1}{2})^n = 2$, $\sum_{n=0}^{\infty} (-\tfrac{1}{3})^n = \tfrac{1}{1 + 1/3} = \tfrac{3}{4}$이고, 대각선 밖의 성분은 모두 $0$이어서 급수의 합이 $0$입니다. 따라서
$$
\sum_{n=0}^{\infty} A_n = \begin{pmatrix} 2 & 0 \\ 0 & \tfrac{3}{4} \end{pmatrix}
$$
입니다.
:::

:::counterexample[거듭제곱이 수렴하지 않는 전이행렬]
$P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 전이행렬이고 $P^2 = I_2$이므로 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii), (iv)에 의해 $P^{2k} = (P^2)^k = I_2$, $P^{2k+1} = P^{2k}P = P$이고, 따라서 자연수 $n$이 짝수이면 $P^n = I_2$, 홀수이면 $P^n = P$입니다. $(P^n)_{n \ge 1}$의 $(1, 1)$ 성분 수열 $(z_n)$은 $n$이 짝수이면 $1$, 홀수이면 $0$입니다. 이것이 수렴한다면 $n$번째 항이 $2z_n - 1$인 수열도 극한의 합과 곱의 (5)에 의해 수렴할 텐데, 그 수열은 [[basic-limits|기본 극한]]의 (3)의 번갈아 바뀌는 수열이어서 발산합니다. 따라서 $(P^n)_{n \ge 0}$은 발산합니다. 전이행렬의 거듭제곱이 늘 수렴하지는 않습니다. 그래도 [[stochastic-matrix|확률벡터와 전이행렬]]의 (2)와 (1)의 (iii)에 의해 $P^n$의 성분은 모두 $0$과 $1$ 사이에 있으므로, (4)에 의해 $\frac{1}{n} P^n$은 $O$로 수렴합니다.
:::

## 확인 질문

:::check[모든 $n$에서 $A_n > O$이고 $(A_n)$이 $A$로 수렴하면 $A > O$인가?]
아닙니다. $A_n = \frac{1}{n} \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$은 모든 성분이 $\frac{1}{n} > 0$이지만 (4)(또는 기본 극한의 (2))에 의해 $O$로 수렴합니다. (5)의 (ii)가 주는 것은 $A \ge O$까지입니다.
:::

:::check[가역행렬의 열의 극한은 가역인가?]
아닐 수 있습니다. $A_n = \begin{pmatrix} 1 & 0 \\ 0 & \tfrac{1}{n} \end{pmatrix}$은 $B_n = \begin{pmatrix} 1 & 0 \\ 0 & n \end{pmatrix}$과 어느 쪽으로 곱해도 $I_2$이므로 [[invertible-matrix|가역]]입니다. 그러나 극한 $L = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$은 둘째 행이 모두 $0$이어서, 어떤 $2 \times 2$ 행렬 $C$에 대해서도 $LC$의 $(2, 2)$ 성분이 $0 \cdot c_{1,2} + 0 \cdot c_{2,2} = 0$이므로 $LC = I_2$일 수 없고, 따라서 오른쪽 가역이 아니어서 가역이 아닙니다.
:::
