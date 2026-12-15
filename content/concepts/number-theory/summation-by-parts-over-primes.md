---
title: 소수 위에서 부분합으로 바꾸어 더하기
title_en: Summation by Parts over Primes
aliases: [소수 위의 아벨 합, 소수의 역수 합의 부분합 꼴, summation by parts over primes, Abel summation over primes]
kind: theorem
field: number-theory
msc: ["11N05", "40A05"]
level: undergrad
summary: 소수 p 에서 정해진 g(p) 와 2 이상인 정수에서 정해진 h(n) 에 대하여, N 이하인 소수에 걸친 g(p)h(p) 의 합을 부분합 G(n)(n 이하인 소수에 걸친 g(p) 의 합)과 h 의 차로 다시 쓴다. g = 1 이면 소수의 개수 |Pr(n)| 이 나타나고, h(n) = 1/n 이면 N 이하인 소수의 역수의 합이 |Pr(N)|/N 과 |Pr(n)|/(n(n+1)) 들의 합으로 쓰인다.
requires: [set, function, finite-set, number-of-elements-is-unique, mathematical-induction, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, sequence, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, sum-over-a-finite-set, summation-by-parts, prime-counting]
proof: full
sources:
  - ref: villarino-mertens-proof
    loc: 2.1절 'Partial Summation' 의 Theorem 5 와 (2.1.1) (p. 5), 2.2절 'The Relation with π(x)' 의 Example 1 과 (2.2.1) (p. 5), 3.4절 'Mertens’ Use of Partial Summation' 의 (3.4.1) 과 그 뒤의 계산 (pp. 10–11)
    checked: original
    note: "출처의 Theorem 5 (Abel Summation)는 y < x 이고 f 가 [y, x] 위에서 연속인 도함수를 가질 때 Σ_{y<r⩽x} a(r)f(r) = A(x)f(x) − A(y)f(y) − ∫_y^x A(t)f′(t) dt 를 진술하고((2.1.1)), Example 1 은 a(r) 를 소수의 특성함수, f(r) = 1/r, y = 2 로 두어 Σ_{p⩽x} 1/p = π(x)/x + ∫_2^x π(t)/t² dt 를 얻는다((2.2.1)). 이 항목의 (3)은 같은 선택을 정수 N 에서 적분 없이 한 것이고, x = N 이면 π(t) 가 [n, n + 1) 에서 일정하므로 적분이 (3)의 합과 같은 값이 된다(∫_n^{n+1} t⁻² dt = 1/(n(n+1))). 3.4절은 메르텐스가 a(n) 을 n 이 소수 p 일 때 ln p/p, 아닐 때 0 으로, f(n) = 1/(n^ρ ln n) 으로 두고 무한급수에 Σ a(n)f(n) = Σ [A(n) − A(n − 1)]f(n) ((3.4.1))을 써서 A(n)(f(n) − f(n + 1)) 의 급수로 옮기는 계산을 적는다. 이 항목의 (1)은 그 옮기기를 유한 합으로 진술한 것이다."
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Chebyshev.lean 의 primeCounting_eq_theta_div_log_add_integral (Chebyshev.lean:695–730), theta_eq_primeCounting_mul_log_sub_integral (732–754)
    checked: original
    note: "출처의 두 정리는 π x = θ x / log x + ∫_2^x θ t / (t log² t) dt 와 θ x = π x · log x − ∫_2^x π t / t dt 를 적분 꼴 부분합으로 증명한다. 이 항목의 (1)에 g(p) = ln p, h(n) = 1/ln n 을 넣거나 g = 1, h(n) = ln n 을 넣은 것이 이 둘의 이산 꼴이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. ψ(16) = ln 720720, Σ_{p≤13} 1/p 재계산, Villarino 의 Λ·Mangoldt 검색 재확인."
added: 2026-12-15
---

:::statement
수열은 [[sequence|수열]]의 것이고, [[summation-by-parts|부분합으로 바꾸어 더하기]]는 급수와 멱급수의 그 항목이다. $\operatorname{Pr}(x)$, $|\operatorname{Pr}(x)|$와 소수 위의 합 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, 실수의 유한 합 $\sum_{n=m}^{N}$과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

소수 $p$마다 실수 $g(p)$가 정해져 있고, $2$ 이상인 정수 $n$마다 실수 $h(n)$이 정해져 있다고 하자. 실수 $y$에 대하여
$$
G(y) = \sum_{p \le y} g(p)
$$
로 둔다($y < 2$이면 $G(y) = 0$이다). $N$을 $N \ge 2$인 정수라 하자.

1. (**부분합으로 바꾸어 더하기**)
   $$
   \begin{aligned}
   &\sum_{p \le N} g(p)\, h(p) \\
   &\quad = G(N)\, h(N) \\
   &\qquad + \sum_{n=2}^{N-1} G(n) \\
   &\qquad\quad \cdot \bigl(h(n) - h(n+1)\bigr)
   \end{aligned}
   $$
   이다. $N = 2$이면 오른쪽의 합은 빈 합 $0$이다.
2. (소수의 개수로) $g(p) = 1$이면 $G(y) = |\operatorname{Pr}(y)|$이고
   $$
   \begin{aligned}
   &\sum_{p \le N} h(p) \\
   &\quad = |\operatorname{Pr}(N)|\, h(N) \\
   &\qquad + \sum_{n=2}^{N-1} |\operatorname{Pr}(n)| \\
   &\qquad\quad \cdot \bigl(h(n) - h(n+1)\bigr)
   \end{aligned}
   $$
   이다.
3. (소수의 역수의 합)
   $$
   \begin{aligned}
   \sum_{p \le N} \frac{1}{p} &= \frac{|\operatorname{Pr}(N)|}{N} \\
   &\quad + \sum_{n=2}^{N-1} \frac{|\operatorname{Pr}(n)|}{n(n+1)}
   \end{aligned}
   $$
   이다.
:::

:::english
Sequences are as in the entry on sequences, and summation by parts is the entry of that name in the course on series and power series. $\operatorname{Pr}(x)$, $|\operatorname{Pr}(x)|$ and the sum over primes $\sum_{p \le x}$ are as in the entry on the set and number of primes up to $x$, and finite sums $\sum_{n=m}^{N}$ and empty sums are as in the entry on finite sums of real numbers.

Suppose a real number $g(p)$ is given for each prime $p$ and a real number $h(n)$ for each integer $n \ge 2$. For a real number $y$, let
$$
G(y) = \sum_{p \le y} g(p)
$$
(so $G(y) = 0$ if $y < 2$). Let $N \ge 2$ be an integer.

1. (**Summation by parts**)
   $$
   \begin{aligned}
   &\sum_{p \le N} g(p)\, h(p) \\
   &\quad = G(N)\, h(N) \\
   &\qquad + \sum_{n=2}^{N-1} G(n) \\
   &\qquad\quad \cdot \bigl(h(n) - h(n+1)\bigr).
   \end{aligned}
   $$
   For $N = 2$ the sum on the right is the empty sum $0$.
2. (With the number of primes) If $g(p) = 1$, then $G(y) = |\operatorname{Pr}(y)|$ and
   $$
   \begin{aligned}
   &\sum_{p \le N} h(p) \\
   &\quad = |\operatorname{Pr}(N)|\, h(N) \\
   &\qquad + \sum_{n=2}^{N-1} |\operatorname{Pr}(n)| \\
   &\qquad\quad \cdot \bigl(h(n) - h(n+1)\bigr).
   \end{aligned}
   $$
3. (Sum of reciprocals of primes)
   $$
   \begin{aligned}
   \sum_{p \le N} \frac{1}{p} &= \frac{|\operatorname{Pr}(N)|}{N} \\
   &\quad + \sum_{n=2}^{N-1} \frac{|\operatorname{Pr}(n)|}{n(n+1)}.
   \end{aligned}
   $$
:::

## 직관

소수 위의 합 $\sum_{p \le N} g(p) h(p)$는 $1$부터 $N$까지의 정수 위의 합으로 보면, 소수가 아닌 자리의 항이 $0$인 합입니다. 그러면 급수와 멱급수의 부분합으로 바꾸어 더하기를 그대로 쓸 수 있고, 그때 나타나는 부분합이 $G(n)$입니다. 무게 $g(p)$를 잘 아는 함수의 부분합으로 옮기고, 남은 인수 $h$는 차 $h(n) - h(n+1)$로만 남기는 것이 이 공식의 쓸모입니다. $h$가 천천히 변하면 그 차가 작아서 어림하기 쉬워집니다.

(3)에서 $h(n) = 1/n$의 차는 $1/(n(n+1))$이고, 소수의 개수 $|\operatorname{Pr}(n)|$은 체비쇼프의 소수 어림으로 위아래가 잡혀 있으므로 소수의 역수의 합을 어림할 수 있게 됩니다. 같은 방법으로 $g(p) = \ln p/p$, $h(n) = 1/\ln n$으로 두면 $\sum_{p \le N} 1/p$를 $\ln p/p$의 부분합으로 다시 쓸 수 있습니다.

## 증명

:::proof
**소수 위의 합을 정수 위의 합으로.** 소수 $p$마다 실수 $f(p)$가 정해져 있다고 하자. 자연수 $k$마다 $k$가 소수이면 $u_k = f(k)$, 그렇지 않으면 $u_k = 0$으로 둔 수열 $(u_k)$에 대하여, $0$ 이상인 모든 정수 $m$에서
$$
\sum_{p \le m} f(p) = \sum_{k=1}^{m} u_k
$$
임을 $m$에 대한 귀납으로 보인다. $m = 0$, $m = 1$이면 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (i)에 의해 왼쪽은 $0$이고, 오른쪽은 빈 합 $0$이거나 $u_1 = 0$($1$은 소수가 아니다)이다. $m \ge 2$에서 $m - 1$일 때 성립한다고 하자. x 이하인 소수의 집합과 개수의 (4)의 (ii)에 의해 왼쪽은 $\sum_{p \le m-1} f(p) + u_m$이고, [[finite-sum-of-reals|실수의 유한 합]]의 (3)에 의해 오른쪽은 $\sum_{k=1}^{m-1} u_k + u_m$이므로 둘은 같다.

**(1)** 자연수 $k$마다 $k$가 소수이면 $a_k = g(k)$, 그렇지 않으면 $a_k = 0$으로 두고, $b_1 = 0$, $k \ge 2$이면 $b_k = h(k)$로 두자. $(a_k)$의 부분합을 $A_k = \sum_{i=1}^{k} a_i$($A_0 = 0$)라 하면 위의 것을 $f = g$에 써서 $0$ 이상인 모든 정수 $k$에서 $A_k = G(k)$이다. 또 $k$가 소수이면 $k \ge 2$이므로 $a_k b_k$는 $k$가 소수일 때 $g(k) h(k)$, 아닐 때 $0$이고, 위의 것을 $f(p) = g(p) h(p)$에 써서
$$
\sum_{p \le N} g(p)\, h(p) = \sum_{k=1}^{N} a_k b_k
$$
이다. [[summation-by-parts|부분합으로 바꾸어 더하기]]의 (2)를 $n = N$에 쓰면
$$
\begin{aligned}
\sum_{k=1}^{N} a_k b_k &= A_N b_N \\
&\quad + \sum_{k=1}^{N-1} A_k (b_k - b_{k+1})
\end{aligned}
$$
이다. $N - 1 \ge 1$이므로 [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (1)과 실수의 유한 합의 (2)에 의해 마지막 합은 $k = 1$인 항 $A_1(b_1 - b_2)$와 $\sum_{k=2}^{N-1} A_k(b_k - b_{k+1})$의 합이고, $A_1 = G(1) = 0$이므로 첫 항은 $0$이다. $2 \le k \le N - 1$이면 $b_k = h(k)$, $b_{k+1} = h(k+1)$이고 $A_k = G(k)$이며, $A_N b_N = G(N) h(N)$이다. 따라서 (1)이 성립한다.

**(2)** $g(p) = 1$이면 x 이하인 소수의 집합과 개수의 (4)의 (i)에 의해 $G(y) = |\operatorname{Pr}(y)|$이고, (1)에서 $g(p) h(p) = h(p)$이다.

**(3)** (2)를 $h(n) = 1/n$에 쓴다. $2 \le n$이면
$$
\begin{aligned}
\frac{1}{n} - \frac{1}{n+1} &= \frac{(n+1) - n}{n(n+1)} \\
&= \frac{1}{n(n+1)}
\end{aligned}
$$
이므로([[real-number-arithmetic|실수의 계산 법칙]]) $|\operatorname{Pr}(n)|(h(n) - h(n+1)) = |\operatorname{Pr}(n)|/(n(n+1))$이고, $|\operatorname{Pr}(N)| h(N) = |\operatorname{Pr}(N)|/N$이다.
:::

## 예시와 반례

:::example[N = 3 에서]
$\sum_{p \le 3} 1/p = 1/2 + 1/3 = 5/6$입니다. (3)의 오른쪽은 $|\operatorname{Pr}(3)|/3 + |\operatorname{Pr}(2)|/(2 \cdot 3) = 2/3 + 1/6 = 5/6$으로 같습니다. $N = 2$이면 오른쪽의 합이 비어 있어 $|\operatorname{Pr}(2)|/2 = 1/2$이고, 이것도 $\sum_{p \le 2} 1/p = 1/2$입니다.
:::

:::counterexample[부분합의 첨자를 하나 밀면]
(1)의 $G(n)$ 자리에 $G(n+1)$을 쓰면 틀립니다. $N = 3$, $g(p) = 1$, $h(n) = 1/n$이면 그렇게 바꾼 오른쪽은
$$
\frac{|\operatorname{Pr}(3)|}{3} + \frac{|\operatorname{Pr}(3)|}{2 \cdot 3} = \frac{2}{3} + \frac{1}{3} = 1
$$
이지만 왼쪽은 $1/2 + 1/3 = 5/6$입니다. (1)의 오른쪽에서 소수 $p \le N$의 $g(p)$에 곱해지는 것은 $h(N) + \sum_{n=p}^{N-1} \bigl(h(n) - h(n+1)\bigr) = h(p)$인데, 첨자를 밀면 $3 \le p \le N$인 소수에서는 합이 $n = p - 1$부터 시작해 $h(p - 1)$이 곱해집니다. 위의 계산에서 $g(3)$에 $h(2) = 1/2$이 곱해진 것이 그것입니다.
:::

## 확인 질문

:::check[(2)에서 $h(n) = 1$로 두면 무엇이 되는가?]
$h(n) - h(n+1) = 0$이므로 오른쪽의 합은 $0$이고 $\sum_{p \le N} 1 = |\operatorname{Pr}(N)|$이 남습니다. 이것은 x 이하인 소수의 집합과 개수의 (4)의 (i)과 같습니다.
:::

:::check[(1)에서 $g(p) = \ln p$, $h(n) = 1$이면?]
마찬가지로 차가 $0$이어서 $\sum_{p \le N} \ln p = G(N)$이 남습니다. 여기서 $G(N) = \sum_{p \le N} \ln p$는 체비쇼프 함수 $\vartheta(N)$과 같은 수입니다.
:::
