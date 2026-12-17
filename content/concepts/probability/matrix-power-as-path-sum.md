---
title: 행렬의 거듭제곱과 경로의 합
title_en: Matrix Powers as Sums over Paths
aliases: [n단계 경로, 경로의 합, 거듭제곱의 성분, "Ω_n(i, j)", θ_A(ω), path sum, n-step path, entries of matrix powers]
kind: theorem
field: probability
msc: ["15B51", "60J10"]
level: undergrad
summary: 상태 1, …, r 위에서 {0, …, n} 을 정의역으로 하는 함수를 n단계 경로라 하고, r × r 행렬 A 의 n제곱의 (i, j) 성분이 i 에서 시작해 j 에서 끝나는 n단계 경로마다 지나는 성분을 곱한 값의 합이라는 것을 증명한다. A 의 성분이 0 이상이면 거듭제곱의 성분이 양수인 것은 성분이 모두 양수인 경로가 있을 때이고 (A^{m+n})_{i,k} ≥ (A^m)_{i,j}(Aⁿ)_{j,k} 이며, 전이행렬이면 i 에서 시작하는 n단계 경로의 곱을 모두 더하면 1 이다.
requires: [function, adding-or-removing-an-element, finite-set, subset-of-finite-set, number-of-functions, mathematical-induction, real-number-arithmetic, order-properties-of-reals, finite-product-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, power-of-linear-map, stochastic-matrix]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, 소절 Transition Matrix 의 p_13^(2) 와 p_ij^(2) 의 식 (p.406–407), Theorem 11.1 (p.407), 연습문제 17 (p.415); 11.3절 Definition 11.5 뒤 문단 (p.433)
    checked: original
    note: "출처는 Example 11.1 의 P 로 비 오는 날에서 이틀 뒤 눈 오는 날로 가는 확률을 내일의 날씨 셋으로 나눈 세 사건의 합으로 쓰고, 그것이 p_13^(2) = p_11 p_13 + p_12 p_23 + p_13 p_33 이며 P 의 첫째 행과 셋째 열의 곱이라고 적은 뒤(p.406–407), 일반의 p_ij^(2) = Σ_k p_ik p_kj 를 적는다. Theorem 11.1(p.407)은 P^n 의 ij 성분이 i 에서 시작한 연쇄가 n 단계 뒤 j 에 있을 확률이라고 하고, 증명은 연습문제 17(p.415)로 남기며 'easy to prove by using the above observation and induction' 이라고 적는다. 이 항목의 (3)은 그 확률 해석을 떼어 낸 대수 부분, 곧 거듭제곱의 성분을 경로마다의 곱의 합으로 쓰는 등식을 아무 r × r 행렬에 대해 진술하고 n 에 대한 귀납법으로 증명한 것이다. 출처의 위 식은 이 항목의 (3)의 n = 2 경우와 같다. 확인 질문 '(4)의 (iii)의 부등식은 등호가 아닐 수 있는가?' 의 P 는 Example 11.1(p.406)의 P 이고, 그 왼쪽의 세 항은 위 p_13^(2) 의 식과 같다. Definition 11.5 뒤 문단(p.433)의 'it is possible to go from any state to any state in exactly n steps' 는 (4)의 (ii)가 말하는, 성분이 모두 양수인 경로로 거듭제곱의 성분이 양수인 것을 읽는 방식과 같다. 상태를 s_1, …, s_r 대신 번호 1, …, r 로, 시각을 0, …, n 으로 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 두 상태 연쇄의 Pⁿ 닫힌 꼴과 수렴 조건 0 < a + b < 2 를 다시 유도해 표본 확인했다."
added: 2026-12-03
---

:::statement
행렬, 성분, 단위행렬 $I_r$는 [[matrix|행렬]]의 것이고, 곱은 [[matrix-product|행렬의 곱]], 거듭제곱 $A^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. 성분별 순서 $A \ge O$와 전이행렬은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. 함수 전체의 집합 $B^X$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 제한 $f|_X$는 [[adding-or-removing-an-element]]의 것이다. 실수의 열의 곱 $a_1 \cdots a_n$과 빈 곱 $1$은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 아래에서 $r$은 자연수이고 $A$는 $r \times r$ 행렬이다.

**n단계 경로.** $0$ 이상인 정수 $n$에 대하여 $\{0, \dots, n\} = \{t \in \mathbb{Z} : 0 \le t \le n\}$으로 쓴다. 함수 $\omega : \{0, \dots, n\} \to \{1, \dots, r\}$를 **$n$단계 경로**($n$-step path)라 하고, $t$를 **시각**, $\omega(t)$를 시각 $t$의 상태라 부른다. $n$단계 경로 전체의 집합을 $\Omega_n$으로 쓴다. 곧 $\Omega_n = \{1, \dots, r\}^{\{0, \dots, n\}}$이다($r$은 문맥에서 정해진다). $i, j \in \{1, \dots, r\}$에 대하여
$$
\begin{aligned}
&\Omega_n(i, j) \\
&\quad = \{\omega \in \Omega_n : \omega(0) = i,\ \omega(n) = j\}
\end{aligned}
$$
로 쓴다. $n$단계 경로는 같은 상태를 여러 번 지나도 된다. 조합론과 그래프 이론 강의의 그래프의 "경로"(꼭짓점이 서로 다른 걸음)와 다른 말이다.

**경로를 따른 곱.** $\omega \in \Omega_n$이면 $1 \le t \le n$인 정수 $t$마다 $t - 1$과 $t$가 $\{0, \dots, n\}$에 들므로 실수 $a_{\omega(t-1), \omega(t)}$가 정해진다. $t$번째 항이 $a_{\omega(t-1), \omega(t)}$인 길이 $n$인 실수의 열의 곱을
$$
\begin{aligned}
&\theta_A(\omega) \\
&\quad = a_{\omega(0), \omega(1)} \, a_{\omega(1), \omega(2)} \\
&\qquad \cdots a_{\omega(n-1), \omega(n)}
\end{aligned}
$$
으로 쓰고, $\omega$를 **따른 $A$의 곱**이라 한다. $n = 0$이면 빈 곱이므로 $\theta_A(\omega) = 1$이다.

다음이 성립한다. 아래에서 $n$, $m$은 $0$ 이상인 정수이고 $i, j, k \in \{1, \dots, r\}$이다.

1. ($n$단계 경로의 집합)
   - (i) $\{0, \dots, n\}$은 원소를 $n + 1$개 갖는다. $\Omega_n$은 원소를 $r^{n+1}$개 갖는 유한집합이고, $\Omega_n(i, j)$는 유한집합이다.
   - (ii) $\Omega_0(i, i)$의 원소는 $0$에서의 값이 $i$인 함수 하나뿐이고, $i \ne j$이면 $\Omega_0(i, j) = \emptyset$이다.
   - (iii) (끝 시각 떼기) $\eta \in \Omega_{n+1}$에 순서쌍 $(\eta|_{\{0, \dots, n\}}, \eta(n+1))$을 대응시키는 함수 $\Omega_{n+1} \to \Omega_n \times \{1, \dots, r\}$는 전단사이다. 또 $\eta$를 $\eta|_{\{0, \dots, n\}}$으로 보내는 함수는 $\{\eta \in \Omega_{n+1}(i, j) : \eta(n) = k\}$에서 $\Omega_n(i, k)$로의 전단사이다.
2. (곱의 끝항 떼기) $\eta \in \Omega_{n+1}$이고 $\omega = \eta|_{\{0, \dots, n\}}$이면 $\theta_A(\eta) = \theta_A(\omega)\, a_{\eta(n), \eta(n+1)}$이다.
3. (경로의 합) 모든 $r \times r$ 행렬 $A$에서
   $$
   (A^n)_{i,j} = \sum_{\omega \in \Omega_n(i, j)} \theta_A(\omega)
   $$
   이다. $n = 0$이면 오른쪽은 $i = j$일 때 $1$, $i \ne j$일 때 빈 집합 위의 합 $0$이다.
4. (성분이 $0$ 이상인 행렬) $A \ge O$라 하자.
   - (i) 모든 $\omega \in \Omega_n(i, j)$에서 $0 \le \theta_A(\omega) \le (A^n)_{i,j}$이다. $\theta_A(\omega) > 0$인 것은 정확히 $1 \le t \le n$인 모든 정수 $t$에서 $a_{\omega(t-1), \omega(t)} > 0$일 때이다.
   - (ii) $(A^n)_{i,j} > 0$인 것은 정확히 $1 \le t \le n$인 모든 정수 $t$에서 $a_{\omega(t-1), \omega(t)} > 0$인 $\omega \in \Omega_n(i, j)$가 있을 때이다.
   - (iii) $(A^{m+n})_{i,k} \ge (A^m)_{i,j} \, (A^n)_{j,k}$이다.
5. (전이행렬) $P$가 $r \times r$ 전이행렬이라 하자.
   - (i) 모든 $\omega \in \Omega_n$에서 $0 \le \theta_P(\omega) \le 1$이다.
   - (ii) $\{\omega \in \Omega_n : \omega(0) = i\}$는 유한집합이고
     $$
     \sum_{\omega \in \Omega_n,\ \omega(0) = i} \theta_P(\omega) = 1
     $$
     이다. 왼쪽은 $\{\omega \in \Omega_n : \omega(0) = i\}$ 위의 합이다.
:::

:::english
Matrices, entries and the identity matrix $I_r$ are as in the entry on matrices, products as in the entry on the matrix product, and the power $A^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices. The entrywise order $A \ge O$ and transition matrices are as in the entry on probability vectors and transition matrices. The set $B^X$ of all functions is as in the entry on the number of functions, and the restriction $f|_X$ as in the entry on adding or removing an element. Products $a_1 \cdots a_n$ of sequences of reals and the empty product $1$ are as in the entry on finite products of reals, and sums $\sum_{x \in A}$ over finite sets as in the entry on sums over a finite set. Below, $r$ is a natural number and $A$ is an $r \times r$ matrix.

**n-step paths.** For an integer $n \ge 0$ write $\{0, \dots, n\} = \{t \in \mathbb{Z} : 0 \le t \le n\}$. A function $\omega : \{0, \dots, n\} \to \{1, \dots, r\}$ is called an **$n$-step path**; $t$ is called a **time** and $\omega(t)$ the state at time $t$. The set of all $n$-step paths is denoted $\Omega_n$, that is, $\Omega_n = \{1, \dots, r\}^{\{0, \dots, n\}}$ ($r$ is fixed by the context). For $i, j \in \{1, \dots, r\}$ we write
$$
\begin{aligned}
&\Omega_n(i, j) \\
&\quad = \{\omega \in \Omega_n : \omega(0) = i,\ \omega(n) = j\}.
\end{aligned}
$$
An $n$-step path may pass through the same state several times. This is a different word from a "path" in a graph (a walk with distinct vertices) in the course on combinatorics and graph theory.

**Product along a path.** If $\omega \in \Omega_n$, then for each integer $t$ with $1 \le t \le n$ both $t - 1$ and $t$ lie in $\{0, \dots, n\}$, so the real number $a_{\omega(t-1), \omega(t)}$ is defined. The product of the sequence of reals of length $n$ whose $t$th term is $a_{\omega(t-1), \omega(t)}$ is written
$$
\begin{aligned}
&\theta_A(\omega) \\
&\quad = a_{\omega(0), \omega(1)} \, a_{\omega(1), \omega(2)} \\
&\qquad \cdots a_{\omega(n-1), \omega(n)}
\end{aligned}
$$
and is called the **product of $A$ along $\omega$**. If $n = 0$ it is the empty product, so $\theta_A(\omega) = 1$.

The following hold. Below, $n$ and $m$ are nonnegative integers and $i, j, k \in \{1, \dots, r\}$.

1. (The sets of $n$-step paths)
   - (i) $\{0, \dots, n\}$ has $n + 1$ elements. $\Omega_n$ is a finite set with $r^{n+1}$ elements, and $\Omega_n(i, j)$ is a finite set.
   - (ii) The only element of $\Omega_0(i, i)$ is the function whose value at $0$ is $i$, and $\Omega_0(i, j) = \emptyset$ if $i \ne j$.
   - (iii) (Removing the last time) The function $\Omega_{n+1} \to \Omega_n \times \{1, \dots, r\}$ sending $\eta$ to the pair $(\eta|_{\{0, \dots, n\}}, \eta(n+1))$ is a bijection. Moreover, sending $\eta$ to $\eta|_{\{0, \dots, n\}}$ is a bijection from $\{\eta \in \Omega_{n+1}(i, j) : \eta(n) = k\}$ to $\Omega_n(i, k)$.
2. (Removing the last factor) If $\eta \in \Omega_{n+1}$ and $\omega = \eta|_{\{0, \dots, n\}}$, then $\theta_A(\eta) = \theta_A(\omega)\, a_{\eta(n), \eta(n+1)}$.
3. (Sum over paths) For every $r \times r$ matrix $A$,
   $$
   (A^n)_{i,j} = \sum_{\omega \in \Omega_n(i, j)} \theta_A(\omega).
   $$
   If $n = 0$, the right side is $1$ when $i = j$ and the sum $0$ over the empty set when $i \ne j$.
4. (Matrices with nonnegative entries) Let $A \ge O$.
   - (i) For every $\omega \in \Omega_n(i, j)$, $0 \le \theta_A(\omega) \le (A^n)_{i,j}$. Moreover $\theta_A(\omega) > 0$ exactly when $a_{\omega(t-1), \omega(t)} > 0$ for every integer $t$ with $1 \le t \le n$.
   - (ii) $(A^n)_{i,j} > 0$ exactly when there is $\omega \in \Omega_n(i, j)$ with $a_{\omega(t-1), \omega(t)} > 0$ for every integer $t$ with $1 \le t \le n$.
   - (iii) $(A^{m+n})_{i,k} \ge (A^m)_{i,j} \, (A^n)_{j,k}$.
5. (Transition matrices) Let $P$ be an $r \times r$ transition matrix.
   - (i) $0 \le \theta_P(\omega) \le 1$ for every $\omega \in \Omega_n$.
   - (ii) $\{\omega \in \Omega_n : \omega(0) = i\}$ is a finite set and
     $$
     \sum_{\omega \in \Omega_n,\ \omega(0) = i} \theta_P(\omega) = 1,
     $$
     where the left side is the sum over $\{\omega \in \Omega_n : \omega(0) = i\}$.
:::

## 직관

$A^2$의 $(i, j)$ 성분은 $a_{i,1} a_{1,j} + \cdots + a_{i,r} a_{r,j}$입니다. 항 하나 $a_{i,k} a_{k,j}$를 "$i$에서 $k$를 거쳐 $j$로 가는 두 걸음"에 붙은 수로 읽으면, $A^2$의 성분은 가운데 상태 $k$를 모두 훑어 더한 것입니다. $A^3 = A^2 A$의 성분은 같은 셈을 한 번 더 한 것이므로 가운데 상태 둘을 모두 훑어 더한 것이 되고, 일반적으로 $A^n$의 $(i, j)$ 성분은 시각 $0$에 $i$, 시각 $n$에 $j$에 있는 모든 $n$단계 경로에 대해 지나는 성분을 곱해 더한 값입니다((3)). 귀납법의 한 단계는 경로의 마지막 시각을 떼어 내는 것이고((1)의 (iii), (2)), 마지막 바로 앞의 상태 $k$에 따라 경로를 나누는 것이 곱의 공식 $\sum_k (A^n)_{i,k} a_{k,j}$의 합에 해당합니다.

전이행렬에서 $p_{i,j}$를 "$i$에서 한 단계에 $j$로 갈 몫"으로 읽으면 $\theta_P(\omega)$는 경로 $\omega$를 그대로 따라갈 몫이고, (3)은 이 몫을 $j$에서 끝나는 경로에 대해 모은 것이 $P^n$의 성분이라는 말입니다. 성분이 모두 $0$ 이상이면 더하는 항이 서로 지워지지 않으므로, 성분이 양수인 것은 곱이 양수인 경로가 하나라도 있다는 것과 같습니다((4)의 (ii)). 그래서 "$n$단계 뒤에 $j$에 있을 수 있는가"에 "있다"고 답할 때는 $P^n$을 계산하지 않고 그런 경로 하나를 보이면 됩니다. 성분에 음수가 있으면 이 판정이 깨집니다(아래 반례).

## 증명

:::idea
(1)은 [[number-of-functions|함수의 개수]]의 (2)와 (3)을 정의역 $\{0, \dots, n\}$에 쓴 것이다. (3)은 $n$에 대한 귀납법이다. 곱의 공식으로 $(A^{n+1})_{i,j} = \sum_k (A^n)_{i,k} a_{k,j}$를 쓰고, 귀납 가정으로 $(A^n)_{i,k}$를 경로의 합으로 바꾼 뒤, 마지막 바로 앞의 상태 $k$로 $\Omega_{n+1}(i, j)$를 나눈다. (4), (5)는 (3)의 항이 모두 $0$ 이상이라는 것에서 나온다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 인용한다.

**(1)의 증명.** (i) $1 \le s \le n + 1$인 것은 정확히 $0 \le s - 1 \le n$일 때이므로, $h(s) = s - 1$로 정한 함수 $h : \{1, \dots, n+1\} \to \{0, \dots, n\}$가 있고, $t$를 $t + 1$로 보내는 함수 $\{0, \dots, n\} \to \{1, \dots, n+1\}$이 그 역함수이므로 $h$는 전단사이다. 따라서 $\{0, \dots, n\}$은 원소를 $n + 1$개 갖는다([[finite-set|유한집합]]의 정의). [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)과 [[finite-set]]의 (F2)에 의해 $\Omega_n = \{1, \dots, r\}^{\{0, \dots, n\}}$은 유한집합이고 원소를 $r^{n+1}$개 갖는다. $\Omega_n(i, j) \subseteq \Omega_n$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다.

(ii) $\{0, \dots, 0\} = \{0\}$이므로 $\Omega_0$의 원소는 $0$에서의 값 하나로 정해진다([[function]]의 같음). $\omega \in \Omega_0(i, j)$이면 $\omega(0) = i$이고 $\omega(0) = j$이므로 $i = j$이다. $i = j$이면 $0$에서의 값이 $i$인 함수 $\{(0, i)\}$가 $\Omega_0(i, i)$의 원소이고, 다른 원소는 위의 이유로 이것과 같다.

(iii) $\{0, \dots, n+1\} = \{0, \dots, n\} \cup \{n + 1\}$이고 $n + 1 \notin \{0, \dots, n\}$이다. 함수의 개수의 (2)를 $A = \{0, \dots, n\}$, $x = n + 1$, $B = \{1, \dots, r\}$에 쓰면 첫 함수가 전단사이다. 둘째 문장: $\eta \in \Omega_{n+1}(i, j)$이고 $\eta(n) = k$이면 $\omega = \eta|_{\{0, \dots, n\}}$은 $\omega(0) = \eta(0) = i$, $\omega(n) = \eta(n) = k$이므로 $\Omega_n(i, k)$에 든다. 서로 다른 두 $\eta$, $\eta'$의 제한이 같으면 첫 함수의 단사성에 의해 $\eta(n+1) \ne \eta'(n+1)$인데 둘 다 $j$이므로 그럴 수 없다. 거꾸로 $\omega \in \Omega_n(i, k)$이면 첫 함수의 전사성에 의해 제한이 $\omega$이고 $\eta(n+1) = j$인 $\eta \in \Omega_{n+1}$이 있고, $\eta(0) = \omega(0) = i$, $\eta(n) = \omega(n) = k$이므로 $\eta$는 왼쪽 집합에 든다.

**(2)의 증명.** $\theta_A(\eta)$는 $t$번째 항이 $a_{\eta(t-1), \eta(t)}$인 길이 $n + 1$인 열의 곱이다. $1 \le t \le n$이면 $t - 1$, $t$가 $\{0, \dots, n\}$에 들므로 이 항은 $a_{\omega(t-1), \omega(t)}$이다. 곧 이 열의 처음 $n$개는 $\theta_A(\omega)$를 정하는 열이다. [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해 $\theta_A(\eta) = \theta_A(\omega)\, a_{\eta(n), \eta(n+1)}$이다.

**(3)의 증명.** $i$, $j$를 가리지 않고 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$: $A^0 = I_r$이고, [[matrix|행렬]]의 (6)에 의해 그 $(i, j)$ 성분은 $i = j$이면 $1$, 아니면 $0$이다. $i = j$이면 (1)의 (ii)에 의해 $\Omega_0(i, i)$는 원소 하나 $\omega$로 된 집합이고 $\theta_A(\omega) = 1$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (1)의 (iii)에 의해 오른쪽은 $1$이다. $i \ne j$이면 $\Omega_0(i, j) = \emptyset$이므로 그 (1)의 (ii)에 의해 오른쪽은 $0$이다.

$n$에서 모든 $i$, $j$에 대해 성립한다고 하자. 거듭제곱의 정의 $A^{n+1} = A^n A$와 [[matrix-product|행렬의 곱]]의 (2), 유한집합 위의 합의 (2)의 (ii)에 의해
$$
\begin{aligned}
&(A^{n+1})_{i,j} \\
&\quad = \sum_{k \in \{1, \dots, r\}} (A^n)_{i,k}\, a_{k,j} \\
&\quad = \sum_{k \in \{1, \dots, r\}} \sum_{\omega \in \Omega_n(i, k)} \theta_A(\omega)\, a_{k,j}
\end{aligned}
$$
이다. 둘째 줄은 귀납 가정과 유한집합 위의 합의 (4)의 (i)(상수배)이다. $k$마다 $B_k = \{\eta \in \Omega_{n+1}(i, j) : \eta(n) = k\}$로 두자. (1)의 (iii)의 둘째 전단사를 $\varphi_k : B_k \to \Omega_n(i, k)$라 하면, $\eta \in B_k$에서 (2)에 의해 $\theta_A(\eta) = \theta_A(\varphi_k(\eta))\, a_{k,j}$이다. 유한집합 위의 합의 (3)(전단사로 옮기기)에 의해
$$
\sum_{\eta \in B_k} \theta_A(\eta) = \sum_{\omega \in \Omega_n(i, k)} \theta_A(\omega)\, a_{k,j}
$$
이다. 한편 $\Omega_{n+1}(i, j)$는 (1)의 (i)에 의해 유한집합이고, $p(\eta) = \eta(n)$으로 정한 함수 $p : \Omega_{n+1}(i, j) \to \{1, \dots, r\}$에 대해 $\{\eta : p(\eta) = k\} = B_k$이므로, 유한집합 위의 합의 (6)에 의해 $\sum_{\eta \in \Omega_{n+1}(i, j)} \theta_A(\eta) = \sum_{k} \sum_{\eta \in B_k} \theta_A(\eta)$이다. 세 식을 합치면 $n + 1$에서도 성립한다.

**(4)의 증명.** (i) $\theta_A(\omega)$의 항은 모두 $A$의 성분이므로 $0$ 이상이다. 곱이 $0$ 이상이라는 것은 열의 길이에 대한 귀납법과 실수의 유한 곱의 (1), 순서의 성질 (4)의 (iv)로 보인다(빈 곱 $1$은 순서의 성질 (5)의 (ii)에 의해 양수). (3)의 합의 다른 항도 모두 $0$ 이상이므로, 유한집합 위의 합의 (5)의 (iii)을 $E = \{\omega\}$에 쓰고 그 (1)의 (iii)을 쓰면 $\theta_A(\omega) \le (A^n)_{i,j}$이다. 실수의 유한 곱의 (5)에 의해 $\theta_A(\omega) = 0$인 것은 정확히 어떤 $t$에서 $a_{\omega(t-1), \omega(t)} = 0$일 때이다. 항과 곱이 모두 $0$ 이상이므로, $0$ 이상인 수가 $0$이 아닌 것은 정확히 양수일 때라는 것(순서의 성질 (1)의 (i)–(iii))으로 둘째 문장을 얻는다.

(ii) 그런 $\omega$가 있으면 (i)에 의해 $0 < \theta_A(\omega) \le (A^n)_{i,j}$이다. 그런 $\omega$가 없으면 (i)에 의해 모든 $\omega \in \Omega_n(i, j)$에서 $\theta_A(\omega) = 0$이므로, (3)과 유한집합 위의 합의 (4)의 (iv)에 의해 $(A^n)_{i,j} = 0$이다.

(iii) [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $A^{m+n} = A^m A^n$이므로, 행렬의 곱의 (2)와 유한집합 위의 합의 (2)의 (ii)에 의해 $(A^{m+n})_{i,k} = \sum_{l \in \{1, \dots, r\}} (A^m)_{i,l} (A^n)_{l,k}$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (4)의 (ii)에 의해 $A^m \ge O$, $A^n \ge O$이므로 모든 항이 $0$ 이상이다(순서의 성질 (4)의 (iv)). 유한집합 위의 합의 (5)의 (iii)을 $E = \{j\}$에 쓰면 $(A^m)_{i,j}(A^n)_{j,k} \le (A^{m+n})_{i,k}$이다.

**(5)의 증명.** (i) 확률벡터와 전이행렬의 (1)의 (iii)에 의해 $P$의 성분은 $0$ 이상 $1$ 이하이다. 길이에 대한 귀납법으로, 항이 모두 $0$ 이상 $1$ 이하인 열의 곱이 $0$ 이상 $1$ 이하임을 보인다. 빈 곱은 $1$이다. 처음 $n$개의 곱 $q$가 $0 \le q \le 1$이고 마지막 항 $a$가 $0 \le a \le 1$이면, 실수의 유한 곱의 (1)에 의해 전체의 곱은 $qa$이고, 순서의 성질 (4)의 (iv)에 의해 $0 \le qa$, 순서의 성질 (11)의 (i)에 의해 $qa \le 1 \cdot 1 = 1$이다.

(ii) $C = \{\omega \in \Omega_n : \omega(0) = i\}$는 $\Omega_n$의 부분집합이므로 유한집합이다. $p(\omega) = \omega(n)$으로 정한 $p : C \to \{1, \dots, r\}$에 대해 $\{\omega \in C : p(\omega) = j\} = \Omega_n(i, j)$이므로, 유한집합 위의 합의 (6)과 (3)에 의해
$$
\sum_{\omega \in C} \theta_P(\omega) = \sum_{j \in \{1, \dots, r\}} (P^n)_{i,j}
$$
이다. 확률벡터와 전이행렬의 (2)에 의해 $P^n$은 전이행렬이므로, 유한집합 위의 합의 (2)의 (ii)로 오른쪽은 $P^n$의 $i$번째 행의 합 $1$이다.
:::

## 예시와 반례

:::example[2 × 2 행렬의 제곱의 (1, 2) 성분]
$A = \begin{pmatrix} a_{1,1} & a_{1,2} \\ a_{2,1} & a_{2,2} \end{pmatrix}$이면 $\Omega_2(1, 2)$의 원소는 시각 $1$의 상태가 $1$인 경로와 $2$인 경로 두 개입니다((1)의 (iii)에 의해 시각 $1$의 상태로 정해집니다). 첫째 경로를 따른 곱은 $a_{1,1} a_{1,2}$, 둘째는 $a_{1,2} a_{2,2}$이므로 (3)에 의해 $(A^2)_{1,2} = a_{1,1} a_{1,2} + a_{1,2} a_{2,2}$이고, 이것은 곱의 공식으로 계산한 값과 같습니다. 예를 들어 $A = \begin{pmatrix} 2 & 3 \\ 5 & 7 \end{pmatrix}$이면 $2 \cdot 3 + 3 \cdot 7 = 27$입니다.
:::

:::counterexample[음의 성분이 있으면 양수인 곱의 경로가 있어도 성분이 0 일 수 있다]
$A = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$이면 $A^2 = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$입니다. $\Omega_2(1, 2)$의 두 경로를 따른 곱은 $a_{1,1} a_{1,2} = 1$과 $a_{1,2} a_{2,2} = -1$이고, 첫째 경로는 지나는 성분이 모두 양수인데도 둘이 지워져 $(A^2)_{1,2} = 0$입니다. 그래서 (4)의 (ii)에는 $A \ge O$라는 가정이 필요합니다.
:::

## 확인 질문

:::check[(4)의 (iii)의 부등식은 등호가 아닐 수 있는가?]
있습니다. (3)에 의해 $(P^{m+n})_{i,k}$는 시각 $m$에 $j$를 지나는 경로뿐 아니라 다른 상태를 지나는 경로의 곱도 더한 것입니다. 예를 들어 $P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{4} & \tfrac{1}{4} \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{1}{4} & \tfrac{1}{2} \end{pmatrix}$, $m = n = 1$, $i = j = 1$, $k = 3$이면 오른쪽은 $p_{1,1} p_{1,3} = \tfrac{1}{8}$이고 왼쪽은 $p_{1,1} p_{1,3} + p_{1,2} p_{2,3} + p_{1,3} p_{3,3} = \tfrac{3}{8}$입니다.
:::

:::check[n = 1 이면 (3)은 무엇을 말하는가?]
$\Omega_1(i, j)$의 원소는 시각 $0$에 $i$, 시각 $1$에 $j$인 함수 하나뿐이고 그것을 따른 곱은 길이 $1$인 열의 곱 $a_{i,j}$입니다. 따라서 (3)은 $(A^1)_{i,j} = a_{i,j}$, 곧 $A^1 = A$라는 것과 같습니다.
:::
