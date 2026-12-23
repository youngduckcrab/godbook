---
title: 미타그레플레르 정리
title_en: Mittag-Leffler Theorem
aliases: [미타그-레플러 정리, 주요부를 정한 함수, 정함수의 보간, Mittag-Leffler theorem]
kind: theorem
field: complex-analysis
msc: ["30D30", "30E05"]
level: undergrad
summary: "집적점을 갖지 않는 점들과 그 점마다의 주요부를 정하면 그 점들에서 그 주요부를 갖는 정칙함수가 있다. 주요부를 그대로 더하지 않고 테일러 다항식을 빼서 수렴하게 만들며, 빼는 차수는 가장 작은 것으로 정한다. 따름으로 점마다 값을 정한 정함수를 얻는다."
requires: [weierstrass-product-theorem, principal-part, isolated-singularity, pole-and-its-order, meromorphic-function, laurent-expansion-on-punctured-disk, series-of-holomorphic-functions, holomorphic-functions-have-power-series, radius-of-convergence-of-complex-power-series, zeros-of-holomorphic-functions, complex-derivative, complex-derivative-rules, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, geometric-series, sum-of-a-series, well-ordering-principle, recursion-theorem, limit-of-complex-function, complex-plane-as-metric-space, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, singularity-examples, harmonic-series-diverges]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "9.4절, Theorem 9.4.1 과 그 증명, pp.217–218; Exercise 9.4.5, 9.4.6, p.219"
    checked: original
    note: "(1)–(3)의 근거이다. 출처의 정리는 아무 열린집합 U 에서 극의 주요부 P_p 를 정한 유리형 함수가 있다는 것이고, U 를 콤팩트 집합의 열로 채우고 룽게 정리로 얻은 유리함수 R_n 을 빼서 급수를 만든다. 이 항목은 U 를 ℂ 로 좁히고, 룽게 정리 대신 점마다의 주요부의 0 을 중심으로 한 테일러 다항식을 뺀다. 오차를 2^{−n} 으로 누르는 것은 출처의 증명과 같다. 출처의 Exercise 9.4.5 가 극의 주요부 대신 진성 특이점의 주요부로 같은 정리를 증명하라고 하며, 이 항목의 (2)는 두 경우를 함께 진술한다. 직관이 말하는 곱 정리와의 닮음은 출처 p.219 에도 있다. 출처는 두 정리를 'sister theorem' 이라 부르고, Exercise 9.4.6 에서 이 정리로 곱 정리를 증명하게 한다."
  - ref: lebl-guide-complex-analysis
    loc: "9.4절, Example 9.4.2, pp.218–219; Example 9.4.3, Exercise 9.4.1, 9.4.2, p.219"
    checked: original
    note: "출처 Example 9.4.3 은 자연수 p 마다 주요부 −p/(z − p) 를 정하면 항을 어떻게 묶어도 급수가 수렴하지 않는다는 예이고, Exercise 9.4.2 는 그 R_n 을 유한 등비합으로 구하라고 한다. '자연수마다 주요부 $1/(z - n)$' 예와 첫째 확인 질문이 같은 종류의 계산이다. 출처 Example 9.4.2 는 정수마다 주요부가 1/(z − p) 인 함수를 두 항씩 묶어 만든다. 다항식을 빼지 않아도 되는 경우라는 점에서 예 '모든 정수에서 주요부가 $1/(z - n)^2$인 함수'와 견줄 수 있다. 그 예에서는 항을 묶지 않아도 수렴한다."
  - ref: lebl-guide-complex-analysis
    loc: "8.2.1 소절, Exercise 8.2.5, p.202"
    checked: original
    note: "(5)가 이 연습문제의 진술이다. 출처의 도움말은 정한 점에서 값이 1 이고 원판에서 작은 함수를 만들라는 길을 준다. 이 항목은 (2)와 바이어슈트라스 곱 정리로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 정칙함수와 정함수는 [[complex-derivative|복소 미분]], 고립 특이점은 [[isolated-singularity|고립 특이점]], 극의 위수는 [[pole-and-its-order|극과 극의 위수]], 주요부는 [[principal-part|주요부]]의 것이다. "집적점을 갖지 않는다"와 크기순 열거는 [[weierstrass-product-theorem|바이어슈트라스 곱 정리]], $\mathbb{C}$ 위의 유리형 함수는 [[meromorphic-function|유리형 함수]]의 것이다. $0$부터의 유한 합 $\sum_{j=0}^{K-1}$과 그 빈 합($K = 0$)은 [[complex-finite-sum]], 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]]의 것이다.

$S \subseteq \mathbb{C}$가 집적점을 갖지 않는다고 하자. [[meromorphic-function|유리형 함수]]의 (1)에 의해 $\mathbb{C} - S$는 열린집합이고 $S$의 모든 점은 정칙함수 $\mathbb{C} - S \to \mathbb{C}$의 고립 특이점이다.

**주요부를 정하기.** $S$의 원소 $s$마다 정칙함수 $P_s : \mathbb{C} - \{s\} \to \mathbb{C}$가 정해져 있고, $P_s$의 $s$에서의 주요부가 $P_s$ 자신이라 하자. 예를 들어 $m$이 자연수이고 $d_1, \dots, d_m$이 복소수일 때 $z$에서의 값이 $\sum_{k=1}^{m} d_k (z - s)^{-k}$인 함수가 그렇다. 모든 값이 $0$인 함수도 허락한다.

**빼는 다항식.** $S$가 무한집합이면 $S - \{0\}$의 크기순 열거를 $(a_n)$이라 하고 $p_n = P_{a_n}$으로 둔다. $p_n$은 $B(0, |a_n|)$에서 정칙이므로 [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (2)에 의해 $0$을 중심으로 한 멱급수로 전개된다. 그 계수를 $(t_{n,j})_{j \ge 0}$이라 하고, $0$ 이상인 정수 $K$에 대하여
$$
q_{n,K}(z) = \sum_{j=0}^{K-1} t_{n,j}\, z^j
$$
으로 둔다. $q_{n,0}$은 영함수이다. $0$ 이상인 정수의 수열 $(K_n)$이 다음을 만족하면 **알맞은 차수의 열**이라 한다: 모든 실수 $R > 0$에 대하여 자연수 $N$과 급수가 수렴하는 실수열 $(M_n)$이 있어, $n > N$인 모든 자연수 $n$에서 $|a_n| > R$이고, $|z| \le R$인 모든 $z$에서 $|p_n(z) - q_{n,K_n}(z)| \le M_n$이다.

다음이 성립한다.

1. (**차수를 정하는 규칙**) $S$가 무한집합이라 하자. 모든 자연수 $n$에 대하여, $|z| \le |a_n|/2$인 모든 $z$에서
   $$
   |p_n(z) - q_{n,K}(z)| \le 2^{-n}
   $$
   인 $0$ 이상의 정수 $K$가 있다. 이런 $K$ 가운데 가장 작은 것을 $K_n$으로 두면 $(K_n)$은 알맞은 차수의 열이다. 따라서 알맞은 차수의 열은 늘 있다.
2. (**미타그레플레르 정리**) $0 \in S$이면 $e = P_0$으로 두고, $0 \notin S$이면 $e$를 영함수라 하자.
   - (i) $S$가 무한집합이고 $(K_n)$이 알맞은 차수의 열이면, $\mathbb{C} - S$의 모든 $z$에서
     $$
     \begin{aligned}
     &f(z) = e(z) \\
     &\quad + \sum_{n=1}^{\infty} \bigl( p_n(z) - q_{n,K_n}(z) \bigr)
     \end{aligned}
     $$
     의 급수는 절대수렴한다. $f : \mathbb{C} - S \to \mathbb{C}$는 정칙함수이고, 모든 $s \in S$에서 $f$의 $s$에서의 주요부는 $P_s$이다.
   - (ii) $S$가 유한집합이고 $S - \{0\}$의 크기순 열거가 $a_1, \dots, a_k$이면 $f(z) = e(z) + \sum_{n=1}^{k} P_{a_n}(z)$가 그런 정칙함수이다. $S = \emptyset$이면 $f$는 영함수이다.
3. (극) 모든 $s \in S$에서 자연수 $m_s$와 복소수 $d_{s,1}, \dots, d_{s,m_s}$가 있어 $d_{s,m_s} \ne 0$이고
   $$
   P_s(z) = \sum_{k=1}^{m_s} d_{s,k} (z - s)^{-k}
   $$
   이면, 모든 $s \in S$에서 주요부가 $P_s$인 정칙함수 $f : \mathbb{C} - S \to \mathbb{C}$는 $\mathbb{C}$ 위의 유리형 함수이다. 극의 집합은 $S$이고 극 $s$의 위수는 $m_s$이다.
4. (주요부가 같은 함수) $f_1 : \mathbb{C} - S \to \mathbb{C}$가 정칙함수이고 모든 $s \in S$에서 주요부가 $P_s$라 하자. 정칙함수 $f_2 : \mathbb{C} - S \to \mathbb{C}$에서도 그런 것은 정확히 $\mathbb{C} - S$의 모든 $z$에서 $f_2(z) = f_1(z) + g(z)$인 정함수 $g$가 있을 때이다.
5. (**값을 정한 정함수**) $c : S \to \mathbb{C}$가 함수이면, 모든 $s \in S$에서 $F(s) = c(s)$인 정함수 $F$가 있다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in the place of complex numbers those of the entry on the complex field, absolute values those of the entry on the modulus, and powers those of the entry on powers of a complex number. Holomorphic and entire functions are those of the entry on the complex derivative, isolated singularities those of the entry on isolated singularities, orders of poles those of the entry on poles and their orders, and principal parts those of the entry on principal parts. "Has no accumulation point" and enumerations by size are those of the entry on the Weierstrass product theorem, and meromorphic functions on $\mathbb{C}$ those of the entry on meromorphic functions. Finite sums $\sum_{j=0}^{K-1}$ from $0$ and the empty sum ($K = 0$) are those of the entry on finite sums of complex numbers, and sums of series and absolute convergence those of the entries on complex series and their absolute convergence.

Let $S \subseteq \mathbb{C}$ have no accumulation point. By (1) of the entry on meromorphic functions, $\mathbb{C} - S$ is an open set and every point of $S$ is an isolated singularity of any holomorphic function $\mathbb{C} - S \to \mathbb{C}$.

**Prescribing principal parts.** For each element $s$ of $S$ let a holomorphic function $P_s : \mathbb{C} - \{s\} \to \mathbb{C}$ be given whose principal part at $s$ is $P_s$ itself. For example, when $m$ is a natural number and $d_1, \dots, d_m$ are complex numbers, the function with value $\sum_{k=1}^{m} d_k (z - s)^{-k}$ at $z$ is of this kind. The function all of whose values are $0$ is also allowed.

**The polynomials to subtract.** If $S$ is infinite, let $(a_n)$ be the enumeration of $S - \{0\}$ by size and put $p_n = P_{a_n}$. Since $p_n$ is holomorphic on $B(0, |a_n|)$, by (2) of the entry on power series expansions of holomorphic functions it has a power series expansion centred at $0$. Let $(t_{n,j})_{j \ge 0}$ be its coefficients, and for an integer $K$ at least $0$ put
$$
q_{n,K}(z) = \sum_{j=0}^{K-1} t_{n,j}\, z^j.
$$
$q_{n,0}$ is the zero function. We call a sequence $(K_n)$ of integers at least $0$ a **suitable sequence of degrees** when it satisfies the following: for every real $R > 0$ there are a natural number $N$ and a real sequence $(M_n)$ whose series converges such that for all natural numbers $n > N$ we have $|a_n| > R$ and $|p_n(z) - q_{n,K_n}(z)| \le M_n$ for all $z$ with $|z| \le R$.

The following hold.

1. (**A rule for the degrees**) Let $S$ be infinite. For every natural number $n$ there is an integer $K$ at least $0$ with
   $$
   |p_n(z) - q_{n,K}(z)| \le 2^{-n}
   $$
   for all $z$ with $|z| \le |a_n|/2$. If $K_n$ is the smallest such $K$, then $(K_n)$ is a suitable sequence of degrees. Hence a suitable sequence of degrees always exists.
2. (**Mittag-Leffler theorem**) Put $e = P_0$ if $0 \in S$, and let $e$ be the zero function if $0 \notin S$.
   - (i) If $S$ is infinite and $(K_n)$ is a suitable sequence of degrees, then for all $z$ in $\mathbb{C} - S$ the series in
     $$
     \begin{aligned}
     &f(z) = e(z) \\
     &\quad + \sum_{n=1}^{\infty} \bigl( p_n(z) - q_{n,K_n}(z) \bigr)
     \end{aligned}
     $$
     converges absolutely. The function $f : \mathbb{C} - S \to \mathbb{C}$ is holomorphic, and for every $s \in S$ the principal part of $f$ at $s$ is $P_s$.
   - (ii) If $S$ is finite and the enumeration of $S - \{0\}$ by size is $a_1, \dots, a_k$, then $f(z) = e(z) + \sum_{n=1}^{k} P_{a_n}(z)$ is such a holomorphic function. If $S = \emptyset$, then $f$ is the zero function.
3. (Poles) Suppose that for every $s \in S$ there are a natural number $m_s$ and complex numbers $d_{s,1}, \dots, d_{s,m_s}$ with $d_{s,m_s} \ne 0$ and
   $$
   P_s(z) = \sum_{k=1}^{m_s} d_{s,k} (z - s)^{-k}.
   $$
   Then a holomorphic function $f : \mathbb{C} - S \to \mathbb{C}$ whose principal part at every $s \in S$ is $P_s$ is a meromorphic function on $\mathbb{C}$. Its set of poles is $S$, and the order of the pole $s$ is $m_s$.
4. (Functions with the same principal parts) Let $f_1 : \mathbb{C} - S \to \mathbb{C}$ be a holomorphic function whose principal part at every $s \in S$ is $P_s$. A holomorphic function $f_2 : \mathbb{C} - S \to \mathbb{C}$ has the same property if and only if there is an entire function $g$ with $f_2(z) = f_1(z) + g(z)$ for all $z$ in $\mathbb{C} - S$.
5. (**Entire functions with prescribed values**) If $c : S \to \mathbb{C}$ is a function, then there is an entire function $F$ with $F(s) = c(s)$ for all $s \in S$.
:::

## 직관

바이어슈트라스 곱 정리는 영점을 정해 놓고 정함수를 만들었습니다. 이번에는 특이점과 그 가까이에서의 모양, 곧 주요부를 정해 놓고 함수를 만듭니다. 점이 유한 개라면 주요부를 모두 더하면 끝입니다. 한 점의 주요부는 다른 점 가까이에서 정칙이어서 서로 방해하지 않습니다.

점이 무한히 많으면 더한 것이 수렴하지 않을 수 있습니다. 그래서 항마다 조금씩 고칩니다. 멀리 있는 점 $a_n$의 주요부 $p_n$은 $0$ 가까이의 큰 원판에서 정칙이므로 다항식으로 아주 가깝게 흉내낼 수 있습니다. 그 다항식을 $p_n$에서 빼면 원판 위에서는 거의 $0$이 되고, 다항식은 정함수이므로 주요부는 그대로입니다. 곱 정리에서 $1 - z/a_n$에 지수함수를 곱해 $1$에 가깝게 만든 것과 같은 수법입니다.

몇 차까지 뺄지는 (1)이 정해 줍니다. 조건을 만족하는 차수 가운데 가장 작은 것을 쓰므로 점마다 하나를 고르는 일이 없습니다. 실제 계산에서는 이 규칙이 주는 차수보다 훨씬 낮은 차수로도 충분할 때가 많아서, (2)는 알맞은 차수의 열이면 무엇이든 쓸 수 있게 진술했습니다.

(5)는 (2)와 곱 정리를 함께 쓴 것입니다. 정한 점에서 $0$이 되는 정함수 $W$에 그 점에서 단순극을 갖는 함수를 곱하면, $0$과 극이 지워지면서 원하는 값만 남습니다.

## 증명

"주요부 (n)"은 [[principal-part|주요부]], "로랑 (n)"은 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 번호입니다.

:::idea
원판 하나를 정하면 그 안에 있는 점은 유한 개이다. 그 점들의 항은 유한 합으로 떼어 내고, 나머지 항은 원판 전체에서 정칙이며 급수가 정칙함수로 수렴한다.
:::

:::hint
(1)에서는 $|z| = |a_n|/2$에서의 멱급수의 절대수렴이 $|z| \le |a_n|/2$ 전체에서의 어림을 한꺼번에 줍니다.
:::

:::hint
(5)에서는 $P_s(z) = \dfrac{c(s)}{W'(s)(z - s)}$로 두세요. $W$는 $S$에서만 중복도 $1$로 $0$이 되는 정함수입니다.
:::

:::proof
**앞의 말의 확인.** $P_s(z) = \sum_{k=1}^{m} d_k (z - s)^{-k}$이면 이 식은 $s$를 중심으로 한 로랑 급수이므로, 로랑 (6)에 의해 음의 거듭제곱 쪽의 계수가 $d_1, \dots, d_m, 0, 0, \dots$이고 나머지 계수는 $0$이다. 따라서 $P_s$의 $s$에서의 주요부는 $P_s$이다.

**1의 증명.** $n$을 자연수라 하고 $\rho = |a_n|/2$로 두자. $\rho > 0$이다. $|w| = \frac{3}{4}|a_n|$인 $w$에서 $0$을 중심으로 한 $p_n$의 멱급수가 수렴하므로 [[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (5)의 (i)에 의해 $z = \rho$에서 절대수렴한다. 곧 $j \ge 0$에서 정해진 $|t_{n,j}|\rho^j$의 급수가 수렴한다. $|z| \le \rho$이면
$$
\begin{aligned}
&|p_n(z) - q_{n,K}(z)| \\
&\quad = \Bigl| \sum_{j=K}^{\infty} t_{n,j} z^j \Bigr|
\le \sum_{j=K}^{\infty} |t_{n,j}| \rho^j
\end{aligned}
$$
이고, 오른쪽의 꼬리의 합은 $K$가 커지면 $0$으로 간다([[sum-of-a-series|급수의 합의 기호]]의 (2)). 따라서 조건을 만족하는 $K$가 있다. 그런 $K$ 전체는 $0$ 이상인 정수의 공집합이 아닌 집합이므로 가장 작은 원소를 갖는다([[well-ordering-principle|정렬 원리]]의 (3)). 그것이 $n$마다 하나로 정해지므로 수열 $(K_n)$이 있다([[recursion-theorem|재귀 정리]]의 (1)).

$R > 0$이라 하자. 크기순 열거의 성질(곱 정리의 (2)의 (i))에 의해 $|a_n| \le 2R$인 $n$은 유한 개이므로, $n > N$이면 $|a_n| > 2R$인 자연수 $N$이 있다. $n > N$이고 $|z| \le R$이면 $|z| \le |a_n|/2$이므로 $|p_n(z) - q_{n,K_n}(z)| \le 2^{-n}$이다. $M_n = 2^{-n}$의 급수는 수렴한다([[geometric-series|등비급수]]의 (2)).

**2의 증명.** (i) $b$를 복소수라 하고 $R = |b| + 1$, $V = B(0, R)$로 두자. 이 $R$에 대한 $N$과 $(M_n)$을 잡는다. $n > N$이면 $|a_n| > R$이므로 $p_n - q_{n,K_n}$은 $V$에서 정칙이고 그 절댓값은 $M_n$ 이하이다. $n > N$인 항만으로 만든 함수의 열은 $V$에서 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 원판마다 누르는 조건을 만족하므로, 그 (1)과 (2)에 의해 급수는 $V$의 모든 점에서 절대수렴하고 합 $h : V \to \mathbb{C}$는 정칙함수이다. $V - S$의 모든 $z$에서
$$
\begin{aligned}
&f(z) = e(z) + h(z) \\
&\quad + \sum_{n=1}^{N} \bigl( p_n(z) - q_{n,K_n}(z) \bigr)
\end{aligned}
$$
이고 이 $z$에서 $f$의 급수는 절대수렴한다. 모든 복소수 $b$가 이런 $V$에 속하므로 첫 문장이 나온다.

오른쪽의 함수들은 $V - S$에서 정칙이므로 $b \notin S$이면 $f$는 $b$에서 미분가능하다. 따라서 $f$는 정칙함수이다. $b \in S$라 하자. $V' = V - (S - \{b\})$는 $b$를 원소로 갖는 열린집합이고 $V' - \{b\} = V - S$이다. $b = 0$이면 $e = P_b$이고 다른 항은 모두 $V'$에서 정칙이다. $b \ne 0$이면 $a_n = b$인 $n$이 정확히 하나 있고, $|a_n| < R$이므로 $n \le N$이다. 그 항은 $P_b - q_{n,K_n}$이고, $q_{n,K_n}$과 다른 항은 모두 $V'$에서 정칙이다. 어느 경우에나 정칙함수 $H : V' \to \mathbb{C}$가 있어 $V' - \{b\}$에서 $f = P_b + H$이다. 로랑 (5)에 의해 $H$의 $b$에서의 주요부는 영함수이므로, 주요부 (6)과 (5)의 (i)에 의해 $f$의 $b$에서의 주요부는 $P_b$이다.

(ii) $f$는 유한 개의 정칙함수의 합이고, $b \in S$에서 $P_b$가 아닌 항은 모두 $b$ 가까이에서 정칙이므로 마지막 문단의 논법이 그대로 통한다.

**3의 증명.** $s \in S$라 하자. 주요부 (3)에 의해 $s$는 $f - P_s$의 제거가능 특이점이다. $\mathbb{C} - \{s\}$에서 $(z - s)^{m_s} P_s(z) = \sum_{k=1}^{m_s} d_{s,k} (z - s)^{m_s - k}$이고, 오른쪽은 $s$에서의 값이 $d_{s,m_s} \ne 0$인 정함수이다. [[pole-and-its-order|극과 극의 위수]]의 (1)에 의해 $s$는 $P_s$의 위수 $m_s$인 극이고, 그 항목의 (5)에 의해 $f = P_s + (f - P_s)$에서도 그렇다. $S$는 집적점을 갖지 않으므로 $f$는 유리형 함수이다.

**4의 증명.** $f_2 = f_1 + g$이고 $g$가 정함수이면 로랑 (5)와 주요부 (6)에 의해 $f_2$의 주요부는 $f_1$과 같다. 거꾸로 두 함수의 주요부가 $S$의 모든 점에서 같다고 하자. 주요부 (6)에 의해 $f_2 - f_1$의 주요부는 모든 $s \in S$에서 영함수이고, 주요부 (3)에 의해 $s$는 $f_2 - f_1$의 제거가능 특이점이다. [[meromorphic-function|유리형 함수]]의 (3)에 의해 $\mathbb{C} - S$에서 $f_2 - f_1$과 같고 극이 없는 유리형 함수, 곧 정함수 $g$가 있다.

**5의 증명.** 곱 정리의 (5)에 의해 영점의 집합이 $S$이고 중복도가 모두 $1$인 정함수 $W$가 있다. $s \in S$이면 $W(z) = (z - s)v_s(z)$인 정함수 $v_s$가 있고 $v_s(s) = W'(s) \ne 0$이다([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)과 (3)의 (ii)).
$$
P_s(z) = \frac{c(s)}{W'(s)\,(z - s)}
$$
로 두고 (2)의 함수 $f : \mathbb{C} - S \to \mathbb{C}$를 잡는다. 주요부 (3)에 의해 $f - P_s$를 $s$에서 채운 함수 $H_s$는 $s$ 가까이에서 정칙이고, $s$를 뺀 그 가까이에서
$$
\begin{aligned}
W(z)f(z) &= \frac{c(s)}{W'(s)}\,v_s(z) \\
&\quad + W(z)H_s(z)
\end{aligned}
$$
이다. 오른쪽은 $s$에서도 정칙이고 $s$에서의 값이 $c(s) + 0 = c(s)$이다. 따라서 $S$의 모든 점은 $Wf$의 제거가능 특이점이고, [[meromorphic-function|유리형 함수]]의 (3)에 의해 $\mathbb{C} - S$에서 $Wf$와 같은 정함수 $F$가 있으며 $F(s) = c(s)$이다.
:::

## 예시와 반례

:::example[모든 정수에서 주요부가 $1/(z - n)^2$인 함수]
$S = \mathbb{Z}$이고 $P_n(z) = 1/(z - n)^2$이라 합시다. $\mathbb{Z} - \{0\}$의 크기순 열거는 $-1, 1, -2, 2, \dots$이고 $|a_n| \ge n/2$입니다. 이때 모든 $K_n$을 $0$으로 두어도 됩니다. $|z| \le R$이고 $n > 4R$이면 $|a_n| \ge n/2 > 2R$이므로 $|z - a_n| \ge |a_n| - R \ge |a_n|/2 \ge n/4$이고
$$
\frac{1}{|z - a_n|^2} \le \frac{16}{n^2}
$$
이기 때문입니다. (2)와 (3)에 의해
$$
f(z) = \frac{1}{z^2} + \sum_{n=1}^{\infty} \frac{1}{(z - a_n)^2}
$$
은 $\mathbb{C}$ 위의 유리형 함수이고, 모든 정수가 위수 $2$인 극입니다.
:::

:::example[자연수마다 주요부 $1/(z - n)$]
$S = \mathbb{N}$이고 $P_n(z) = 1/(z - n)$이라 합시다. $a_n = n$이고 $|z| < n$에서
$$
\frac{1}{z - n} = -\sum_{j=0}^{\infty} \frac{z^j}{n^{j+1}}
$$
이므로 $t_{n,j} = -1/n^{j+1}$입니다. 아무것도 빼지 않으면 $z = 0$에서 항이 $-1/n$인 급수가 되어 발산합니다. 상수항 하나만 빼면, 곧 모든 $K_n$을 $1$로 두면
$$
\begin{aligned}
p_n(z) - q_{n,1}(z) &= \frac{1}{z - n} + \frac{1}{n} \\
&= \frac{z}{n(z - n)}
\end{aligned}
$$
이고, $|z| \le R$, $n > 2R$일 때 절댓값이 $2R/n^2$ 이하입니다. 따라서 $(K_n)$은 알맞은 차수의 열이고 $f(z) = \sum_{n=1}^{\infty} \dfrac{z}{n(z - n)}$는 자연수에서만 단순극을 갖습니다.
:::

:::example[두 점에서 값을 정하기]
$S = \{0, 1\}$에서 (5)의 증명을 따라가 봅시다. $W(z) = z(1 - z)$이면 $W'(z) = 1 - 2z$이므로 $W'(0) = 1$, $W'(1) = -1$이고
$$
f(z) = \frac{c(0)}{z} - \frac{c(1)}{z - 1}
$$
입니다. $F(z) = W(z)f(z) = c(0)(1 - z) + c(1)z$이고, 두 점을 지나는 일차 이하의 다항함수가 나옵니다. (5)는 이런 보간을 무한히 많은 점에서 합니다.
:::

:::counterexample[주요부가 무한 합인 경우]
$S = \{0\}$이고 $P_0(z) = \exp(1/z) - 1$이라 합시다. $z \ne 0$에서 $P_0(z) = \sum_{k=1}^{\infty} z^{-k}/k!$이므로 $P_0$의 $0$에서의 주요부는 $P_0$ 자신이고 (2)를 쓸 수 있습니다. 그러나 $0$은 $f = P_0$의 진성 특이점이므로([[singularity-examples|고립 특이점의 예]]의 (3)) $f$는 $\mathbb{C}$ 위의 유리형 함수가 아닙니다. (3)에서 $P_s$가 유한 합이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$P_n(z) = 1/(z - n)$($n \in \mathbb{N}$)일 때 (1)의 규칙이 주는 $K_4$는 얼마인가?]
$p_n(z) - q_{n,K}(z) = -\sum_{j=K}^{\infty} z^j/n^{j+1} = \dfrac{z^K}{n^K(z - n)}$입니다. $|z| \le n/2$에서 절댓값은 $z = n/2$일 때 가장 크고 그 값은 $2^{-K} \cdot \dfrac{2}{n}$입니다. 이것이 $2^{-n}$ 이하인 것은 $2^K \ge 2^{n+1}/n$일 때입니다. $n = 4$이면 $2^K \ge 8$이므로 $K_4 = 3$입니다. 위의 예에서 본 것처럼 $K_n = 1$로도 충분하므로, 이 규칙이 주는 차수는 필요한 것보다 큽니다.
:::

:::check[모든 $P_s$가 영함수이면 (2)는 무엇을 말하는가?]
$q_{n,K}$도 모두 영함수이므로 $f$는 $\mathbb{C} - S$에서 $0$입니다. (4)에 의해, $S$의 모든 점에서 주요부가 영함수인 정칙함수 $\mathbb{C} - S \to \mathbb{C}$는 정확히 정함수를 $\mathbb{C} - S$로 제한한 것입니다.
:::

:::check[$S = \{1/n : n \in \mathbb{N}\}$에서 주요부 $1/(z - 1/n)$을 정하면 이 정리를 쓸 수 있는가?]
쓸 수 없습니다. $0$이 $S$의 집적점입니다. $\mathbb{C} - S$는 열린집합도 아닙니다. $0 \in \mathbb{C} - S$이지만 $0$을 중심으로 하는 모든 열린 공에 $S$의 점이 있기 때문입니다.
:::
