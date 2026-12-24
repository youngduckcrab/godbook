---
title: 고르게 고른 함수를 되풀이할 때 겹치지 않을 확률
title_en: Probability of No Repetition When Iterating a Random Function
aliases: [무작위 함수의 되풀이, 무작위 함수의 생일 문제, 무작위 사상의 꼬리와 주기, random mapping, random function iteration, birthday paradox for random maps]
kind: theorem
field: number-theory
msc: ["11Y05", "60C05"]
level: undergrad
summary: 원소가 N 개인 집합 S 에서 S 로 가는 함수 f 를 고르게 고르고 정해 둔 점에서 되풀이하면, 처음 k + 1 개의 항이 모두 다를 확률은 (N − 1)(N − 2)⋯(N − k)/N^k 이다. 이것은 생일 문제에서 k + 1 개의 값이 모두 다를 확률과 같은 수이고, 꼬리의 길이와 주기의 합이 k 보다 클 확률이며, 플로이드의 방법이 k 번보다 오래 걸릴 확률의 위 어림이다.
proof: full
requires: [set, function, finite-set, number-of-elements-is-unique, disjoint-union-count, adding-or-removing-an-element, injective-surjective-bijective, number-of-functions, number-of-injections, double-counting, real-number-arithmetic, power-of-a-real-number, discrete-probability-space, properties-of-probability, uniform-distribution, birthday-problem, mathematical-induction, eventually-periodic-iteration]
sources:
  - ref: oi-wiki-primality-and-factoring
    loc: "Pollard Rho 算法, 引入, pollard-rho.md:44–46; 生日悖论, pollard-rho.md:48–88"
    checked: original
    note: "출처는 무작위 자기 사상 f : Z_p → Z_p 를 한 점에서 되풀이하면 기대 시간 O(√p) 안에 순환에 들어간다고 하고, 그것을 생일 역설에서 이해할 수 있다고 적는다. 생일 역설의 절은 k 명의 생일이 모두 다를 확률을 P(A) = ∏_{i=0}^{k−1} (n − i)/n 으로 적는다. 또 n = 365 에서 k ≥ 23 이면 그 확률이 1/2 이하라고 적는다(줄 78). 확인 질문 '$P(A_k)$가 $1/2$보다 작아지는 가장 작은 $k$는 $N = 365$에서 얼마입니까?'와 같은 셈이다. 이 항목은 생일이 아니라 함수 전체 위의 균등 확률공간에서 처음 k + 1 개의 항이 모두 다를 확률을 정확히 세고, 그것이 생일 문제의 값과 같은 수라는 것을 (2)에 진술한다. 기대 시간에 관한 출처의 말은 이 항목이 진술하지 않는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.1절 Permutations, 소절 Birthday Problem, Example 3.3 (pp.77–78), Table 3.1 (p.78)"
    checked: original
    note: "출처는 r 명의 생일이 모두 다를 확률을 365 · 364 · … · (365 − r + 1)/365^r 로 구하고, 22명에서 .5243047, 23명에서 .4927028 이라고 적는다. (2)의 둘째 꼴에서 N = 365, k + 1 = r 인 경우이고, 확인 질문 '$P(A_k)$가 $1/2$보다 작아지는 가장 작은 $k$는 $N = 365$에서 얼마입니까?'가 드는 값과 같은 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합, 원소의 개수, 함수 전체의 집합 $B^A$는 [[finite-set|유한집합]], [[number-of-elements-is-unique|원소의 개수의 유일성]], [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 순열의 수 $P(N, k)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 것이다. 이산 확률공간의 확률 $P(E)$는 [[discrete-probability-space|이산 확률공간]], 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 순열의 수는 두 정수를 받고 확률은 사건 하나를 받으므로 두 기호는 구별된다. 정수는 실수로도 보고, $N^k$는 [[power-of-a-real-number|실수의 거듭제곱]]이다. 되풀이한 수열, 꼬리의 길이 $\mu$, 주기 $\lambda$, 번호 $\nu$는 [[eventually-periodic-iteration|유한집합에서 함수를 되풀이한 수열]]의 것이다.

**설정.** $S$가 원소를 $N$개 갖는 집합($N \ge 1$)이고 $x_0 \in S$라 하자. $\Omega = S^S$는 원소를 $N^N$개 갖는 유한집합이다. $\Omega$ 위의 균등 확률공간을 생각한다. $f \in \Omega$마다 $x_0$에서 $f$를 되풀이한 수열을 $x_0, x_1(f), x_2(f), \dots$로 쓰고, 그 꼬리의 길이와 주기와 번호 $\nu$를 $\mu(f)$, $\lambda(f)$, $\nu(f)$로 쓴다. $0 \le k \le N$인 정수 $k$마다
$$
\begin{aligned}
A_k = \{&f \in \Omega : x_0, x_1(f), \dots, x_k(f) \\
&\text{이 서로 다르다}\}
\end{aligned}
$$
로 둔다.

1. (개수) $A_k$는 원소를 $P(N - 1, k) \cdot N^{N-k}$개 갖는다.
2. (확률) 
   $$
   \begin{aligned}
   P(A_k) &= \frac{P(N - 1, k)}{N^k} \\
   &= \frac{P(N, k + 1)}{N^{k+1}}
   \end{aligned}
   $$
   이다. 이 수는 [[birthday-problem|생일 문제]]의 (2)의 (i)에서 원소가 $N$개인 집합의 원소의 길이 $k + 1$인 열의 값이 모두 다를 확률과 같다. $P(A_0) = 1$, $P(A_N) = 0$이고, $0 \le k < N$이면 $P(A_{k+1}) \le P(A_k)$이다.
3. (꼬리와 주기) $f \in A_k$인 것은 정확히 $\mu(f) + \lambda(f) > k$일 때이다. 따라서 $\mu + \lambda > k$인 함수의 사건의 확률은 (2)의 수이다.
4. (플로이드의 방법이 오래 걸릴 확률) $\nu(f) > k$인 함수 전체의 사건의 확률은 $P(A_k)$ 이하이다.
:::

:::english
Finite sets, numbers of elements and the set $B^A$ of all functions are those of the entries on finite sets, the uniqueness of the number of elements, and the number of functions and of subsets; the number of permutations $P(N, k)$ is that of the entry on the number of injections. The probability $P(E)$ of a discrete probability space is that of the entry on discrete probability spaces, and uniform probability spaces are those of the entry on the uniform distribution. The number of permutations takes two integers while a probability takes one event, so the two symbols are distinguished. Integers are also regarded as real numbers, and $N^k$ is a power of a real number. The iterated sequence, the tail length $\mu$, the period $\lambda$ and the index $\nu$ are those of the entry on iterating a function on a finite set.

**Setting.** Let $S$ be a set with $N$ elements ($N \ge 1$) and $x_0 \in S$. Then $\Omega = S^S$ is a finite set with $N^N$ elements; consider the uniform probability space on $\Omega$. For $f \in \Omega$ write $x_0, x_1(f), x_2(f), \dots$ for the sequence obtained by iterating $f$ from $x_0$, and write $\mu(f)$, $\lambda(f)$, $\nu(f)$ for its tail length, period and index $\nu$. For each integer $k$ with $0 \le k \le N$ put
$$
\begin{aligned}
A_k = \{&f \in \Omega : x_0, x_1(f), \dots, x_k(f) \\
&\text{are distinct}\}.
\end{aligned}
$$

1. (Count) $A_k$ has $P(N - 1, k) \cdot N^{N-k}$ elements.
2. (Probability)
   $$
   \begin{aligned}
   P(A_k) &= \frac{P(N - 1, k)}{N^k} \\
   &= \frac{P(N, k + 1)}{N^{k+1}}.
   \end{aligned}
   $$
   It is the same number as the probability in (2)(i) of the entry on the birthday problem that a sequence of length $k + 1$ in a set with $N$ elements has distinct values. Moreover $P(A_0) = 1$, $P(A_N) = 0$, and $P(A_{k+1}) \le P(A_k)$ for $0 \le k < N$.
3. (Tail and period) $f \in A_k$ exactly when $\mu(f) + \lambda(f) > k$. Hence the event of functions with $\mu + \lambda > k$ has the probability in (2).
4. (Probability that Floyd's method takes long) The event consisting of all functions with $\nu(f) > k$ has probability at most $P(A_k)$.
:::

## 직관

함수 $f$를 고르게 고른다는 것은 $S$의 점마다 그 상을 따로따로 고르게 고르는 것과 같습니다. 되풀이한 수열은 새 점에 닿을 때마다 그 점의 상을 처음 보게 되므로, $x_1, x_2, \dots$는 한 걸음마다 새로 던지는 주사위처럼 보입니다. 다만 이미 지나간 점으로 돌아오면 그 뒤는 정해져 버립니다. 그래서 "처음 $k + 1$개가 모두 다르다"의 확률은 $k + 1$명의 생일이 모두 다를 확률과 똑같은 수가 됩니다. $x_0$은 정해져 있으므로 실제로 던지는 것은 $k$번이고, 그 $k$번이 차례로 앞의 $1, 2, \dots, k$개를 피해야 하므로, 확률은 $\dfrac{N - 1}{N} \cdot \dfrac{N - 2}{N} \cdots \dfrac{N - k}{N}$입니다.

생일 문제의 (4)에 의해 $N = 365$이면 $P(A_{22}) < 0.496$입니다. 원소가 $365$개여도 처음 $23$개의 항 $x_0, \dots, x_{22}$ 가운데 같은 것이 있을 확률이 절반을 넘습니다. 폴라드의 $\rho$ 방법은 이 현상에 기대지만, 그 방법이 쓰는 함수는 고르게 고른 함수가 아닙니다. 이 항목의 확률은 고르게 고른 함수에 관한 것일 뿐입니다.

## 증명

:::idea
$f \in A_k$이면 $x_1(f), \dots, x_k(f)$는 $S - \{x_0\}$의 원소의 단사인 열이다. 그 열을 정해 두면 $f$는 $k$개의 점에서 값이 정해지고 나머지 $N - k$개의 점에서는 아무 값이나 가진다.
:::

:::hint
열 $y_1, \dots, y_k$를 정했을 때 $f(x_0) = y_1$, $f(y_i) = y_{i+1}$($1 \le i \le k - 1$)인 $f$는 몇 개인가?
:::

:::proof
$|\Omega| = N^N$은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)이다. $T$를 $S - \{x_0\}$의 원소의 길이 $k$인 열 가운데 단사인 것 전체의 집합이라 하자. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 $S - \{x_0\}$은 원소가 $N - 1$개이고, [[number-of-injections|단사의 개수와 순열의 수]]의 (7)에 의해 $|T| = P(N - 1, k)$이다. $y = (y_1, \dots, y_k) \in T$에 대하여 $y_0 = x_0$으로 두고
$$
\begin{aligned}
B_y = \{&f \in \Omega : 0 \le i \le k - 1 \text{인} \\
&\text{모든 } i \text{에서 } f(y_i) = y_{i+1}\}
\end{aligned}
$$
라 하자($k = 0$이면 $T$는 빈 열 하나만 갖고 $B_y = \Omega$이다).

**$B_y$의 원소의 개수.** $Y = \{y_0, \dots, y_{k-1}\}$은 원소가 $k$개이고($y$가 단사이고 $y_i \ne x_0$이므로), $S - Y$는 원소가 $N - k$개이다. $f \in B_y$를 [[adding-or-removing-an-element|제한]] $f|_{S - Y}$로 보내는 함수 $B_y \to S^{S - Y}$는 [[injective-surjective-bijective|전단사]]이다. $B_y$의 두 원소는 $Y$에서 값이 같으므로 $S - Y$에서도 같으면 같은 함수이고, $g \in S^{S - Y}$이면 $g$에 순서쌍 $(y_i, y_{i+1})$($0 \le i \le k - 1$)을 더한 집합이 $S$에서 $S$로의 함수로서 $B_y$에 들고 그 제한이 $g$이기 때문이다. 함수의 개수의 (3)에 의해 $|B_y| = N^{N-k}$이다.

**(1)** $R = \{(y, f) \in T \times \Omega : f \in B_y\}$라 하자. [[double-counting|두 가지로 세기]]의 (4)에 의해 $|R| = P(N - 1, k) \cdot N^{N-k}$이다. $(y, f) \in R$이면 $i$에 대한 귀납으로 $0 \le i \le k$에서 $x_i(f) = y_i$이므로 $x_0, x_1(f), \dots, x_k(f)$는 서로 다르고 $f \in A_k$이다. 거꾸로 $f \in A_k$이면 $y_i = x_i(f)$($1 \le i \le k$)로 둔 $y$가 $T$에 들고 $f \in B_y$이며, $(y', f) \in R$이면 위에서 본 것에 의해 $y'_i = x_i(f) = y_i$이다. 따라서 $(y, f)$를 $f$로 보내는 함수 $R \to A_k$는 전단사이고 $|A_k| = |R|$이다.

**(2)** 균등 분포의 (2)에 의해 $P(A_k) = |A_k| / N^N$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 지수법칙에 의해 $N^N = N^{N-k} N^k$이므로 $P(A_k) = P(N - 1, k)/N^k$이다. 단사의 개수와 순열의 수의 (4)를 $n = N - 1$에 쓰면 $P(N, k + 1) = N \cdot P(N - 1, k)$이므로 둘째 등식이 성립한다. [[birthday-problem|생일 문제]]의 (2)의 (i)에 의해 그 항목에서 길이 $k + 1$인 열의 값이 모두 다를 확률은 $P(N, k + 1)(N^{k+1})^{-1}$이고, 이것이 같은 수이다. $P(N - 1, 0) = 1$이므로 $P(A_0) = 1$이고, $N > N - 1$이므로 같은 항목의 (3)에 의해 $P(N - 1, N) = 0$이고 $P(A_N) = 0$이다. 생일 문제의 (2)의 (iv)에 의해 그 확률은 길이에 대하여 늘지 않으므로 $P(A_{k+1}) \le P(A_k)$이다.

**(3)** $f$를 고정하고 $\mu = \mu(f)$, $\lambda = \lambda(f)$라 하자. $\mu + \lambda > k$이면 $x_0, \dots, x_k$는 유한집합에서 함수를 되풀이한 수열의 (2)의 (i)의 서로 다른 항들 가운데 일부이므로 서로 다르다. $\mu + \lambda \le k$이면 $x_\mu = x_{\mu+\lambda}$이고 두 번호가 모두 $k$ 이하이며 서로 다르므로 $f \notin A_k$이다.

**(4)** 유한집합에서 함수를 되풀이한 수열의 (3)에 의해 $\nu(f) \le \mu(f) + \lambda(f)$이므로 $\nu(f) > k$이면 $\mu(f) + \lambda(f) > k$이고, (3)에 의해 $f \in A_k$이다. 사건이 포함되므로 [[properties-of-probability|확률의 성질]]의 (1)에 의해 확률은 $P(A_k)$ 이하이다.
:::

## 예시와 반례

:::example[$N = 4$일 때의 확률]
$S$에서 $S$로의 함수는 $4^4 = 256$개입니다. (2)에 의해 $P(A_0), \dots, P(A_4)$는 차례로
$$
\begin{gathered}
1, \quad \frac{3}{4}, \quad \frac{3 \cdot 2}{16} = \frac{3}{8}, \\
\frac{3 \cdot 2 \cdot 1}{64} = \frac{3}{32}, \quad 0
\end{gathered}
$$
입니다. 예를 들어 $A_2$는 $f(x_0)$을 $x_0$이 아닌 $3$개 가운데, $f(x_1)$을 $x_0$, $x_1$이 아닌 $2$개 가운데 고르고 나머지 두 점의 값은 $4^2$가지로 고른 것이므로 $3 \cdot 2 \cdot 16 = 96$개이고 $96/256 = 3/8$입니다.
:::

:::counterexample[$N = 4$에서 전단사만 고르게 고를 때]
(2)는 함수를 $\Omega$ 전체에서 고르게 고를 때의 확률입니다. $N = 4$에서 전단사 $24$개만 고르게 고른다고 합시다. $x_1$이 $x_0$이 아닌 것이 $3$가지, $x_2$가 $x_0$, $x_1$이 아닌 것이 $2$가지이고 나머지 두 점의 값은 $2$가지로 정해지므로, 처음 세 항이 모두 다른 전단사는 $3 \cdot 2 \cdot 2 = 12$개이고 확률은 $\dfrac{1}{2}$입니다. (2)의 $\dfrac{3}{8}$과 다릅니다. 법 $n$의 $x^2 + c$처럼 정해진 꼴의 함수는 $\Omega$의 원소 하나일 뿐이고, 이 항목은 그런 함수 하나에 대해서는 아무것도 말하지 않습니다.
:::

## 확인 질문

:::check[$N = 1$이면 (2)는 무엇을 말합니까?]
$S = \{x_0\}$이고 함수는 하나뿐이며 $x_1 = x_0$입니다. $P(A_0) = 1$, $P(A_1) = P(1, 2)/1 = 0$입니다.
:::

:::check[$P(A_k)$가 $1/2$보다 작아지는 가장 작은 $k$는 $N = 365$에서 얼마입니까?]
(2)에 의해 $P(A_k)$는 생일 문제의 길이 $k + 1$의 확률입니다. 생일 문제의 (4)에 의해 그 확률이 $1/2$보다 작아지는 가장 작은 길이는 $23$이므로 $k = 22$입니다.
:::
