---
title: 균등 분할의 리만 합
title_en: Riemann Sums of Uniform Partitions
aliases: [균등 분할의 오른쪽 끝 합, 균등 분할의 왼쪽 끝 합, 가운데점 합, uniform right-hand rule, Riemann sums of uniform partitions]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: "[a, b] 의 n등분 균등 분할의 오른쪽 끝, 왼쪽 끝, 가운데 표본점 함수의 리만 합을 식으로 쓰고, f 가 적분가능하면 이 합들의 수열(더 일반적으로 균등 분할마다 정한 표본점 함수의 리만 합의 수열)이 적분으로 수렴함을 보인다. 거꾸로는 성립하지 않아서 디리클레 함수는 균등 분할의 오른쪽 끝 리만 합이 늘 1 이지만 적분가능하지 않다. 유계함수의 균등 분할 다르부 합이 하적분과 상적분으로 수렴한다는 것, 단조함수에서는 균등 분할의 리만 합과 적분의 차가 |f(b) − f(a)|(b − a)/n 이하라는 것을 함께 진술한다."
requires: [rational-and-irrational-numbers, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, real-valued-function, bounded-function, sequence, limit-of-sequence, interval, derivative-and-monotonicity, finite-sum-of-reals, linearity-and-order-of-finite-sums, partition-of-an-interval, uniform-partition, darboux-sums, lower-and-upper-integrals, dirichlet-function, riemann-integral, monotone-implies-integrable, riemann-sum, mesh-of-a-partition, darboux-sums-and-mesh, riemann-integral-as-limit-of-riemann-sums, riemann-integral-examples, linearity-of-the-integral, sum-of-integers-and-squares, power-of-a-real-number]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.1절(5.1.4 소절) 연습문제 5.1.10, 5.1.11 (p.189); 5.1절(5.1.1 소절) Example 5.1.4 (p.183)
    checked: original
    note: "출처 연습문제 5.1.11(p.189, Challenging)은 유계인 f : [0, 1] → ℝ 에 대해 R_n = (1/n)Σ_{i=1}^n f(i/n)('the uniform right-hand rule')을 두고, a) f 가 적분가능하면 ∫_0^1 f = lim R_n 임을 보이고 b) 적분가능하지 않은데 lim R_n 이 있는 f 를 찾으라는 물음이다. 이 항목의 (1)의 오른쪽 끝 합에서 a = 0, b = 1 로 두면 R_n 이고, (2)는 a) 를 [a, b] 와 아무 표본점 함수로 넓힌 것이며, (3)의 디리클레 함수는 b) 의 한 답이고, 출처 Example 5.1.4(p.183)의 디리클레 함수와 같다. 확인 질문 '유계인 $f : [0, 1] \\to \\mathbb{R}$에서 $(1/n)\\sum_{i=1}^{n} f(i/n)$은 (1)의 어느 합이고, 그 수열이 수렴하면 $f$는 적분가능한가?'는 연습문제 5.1.11 의 R_n 과 그 b) 를 묻는다. 출처 연습문제 5.1.10(p.189)은 [0, 1] 의 균등 분할 P_n 에서 L(P_n, f) 가 늘 단조인지 묻는데, (4)는 단조성 없이 L(P_n, f) 가 하적분으로 수렴한다는 것이다."
  - ref: trench-real-analysis
    loc: "3.1 Definition of the Integral, Example 3.1.2 (trench_real_analysis.tex:8707–8760), Example 3.1.5 (tex:9037–9061), 연습문제 3.1.3, 3.1.10 (tex:9273–9280, 9354–9360); 3.2 Existence of the Integral, Theorem 3.2.9 의 증명 (tex:9793–9816)"
    checked: original
    note: "출처 연습문제 3.1.10(tex:9354–9360)은 ∫_a^b e^x dx 가 있다는 것을 받아들이고 등비 합 공식으로 '어떤' 리만 합을 계산해 그 값을 구하라는 물음이고, 힌트로 연습문제 3.1.3(적분가능하고, 모든 ε, δ 에 메시가 δ 보다 작은 분할 위의 리만 합이 A 에 ε 보다 가까운 것이 있으면 ∫ = A)을 가리킨다. 이 항목의 (2)는 그런 계산에 쓸 수 있는 꼴(균등 분할마다 정한 표본점 함수의 리만 합의 수열)이다. (4)는 르베그 강의의 uniform-partitions-suffice 의 (3)과 같은 진술이다(이 항목은 그 항목을 쓰지 않고 darboux-sums-and-mesh 의 (6)으로 얻는다). (5)의 어림은 출처 Theorem 3.2.9 의 증명(tex:9793–9816)의 S(P) − s(P) ≤ ‖P‖(f(b) − f(a)) 를 균등 분할에 쓰고 리만 합과 적분이 그 사이에 있다는 것을 더한 것이다. 예시 '일차함수의 균등 분할 리만 합'은 출처 Example 3.1.2(f(x) = x 의 리만 합, tex:8707–8760)와 같은 종류의 함수(일차함수)이다. (3)의 디리클레 함수는 출처 Example 3.1.5(tex:9037–9061)가 m_j = 0, M_j = 1 을 계산하는 함수와 같다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 표본점 고르기를 한 좌표씩 바꾸는 귀납으로 바꿨고 Trench Lemma 3.2.4 의 δ 를 고쳐 썼다"
added: 2026-11-29
---

:::statement
$[a, b]$의 $n$등분 균등 분할 $P_n$과 $h_n = (b - a)/n$은 [[uniform-partition]]의 것이고, 메시는 [[mesh-of-a-partition]]의 것이며, 표본점 함수, 왼쪽 끝·오른쪽 끝·가운데 표본점 함수와 리만 합 $R(P, c, f)$는 [[riemann-sum]]의 것이다. 다르부 합은 [[darboux-sums]]의 것이고, 하적분과 상적분은 [[lower-and-upper-integrals]]의 것이며, 리만 적분가능과 $\int_a^b f$는 [[riemann-integral]]의 것이다. 수열과 그 수렴은 [[sequence]], [[limit-of-sequence]]의 것이고, 단조함수는 [[monotone-implies-integrable]]의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수, $f : [a, b] \to \mathbb{R}$, $n$은 자연수이다.

1. (세 리만 합의 식) $P_n$의 오른쪽 끝, 왼쪽 끝, 가운데 표본점 함수에 대한 $f$의 리만 합은 차례로
   $$
   \begin{aligned}
   &h_n \sum_{i=1}^{n} f(a + i h_n), \\
   &h_n \sum_{i=1}^{n} f\bigl(a + (i - 1)h_n\bigr), \\
   &h_n \sum_{i=1}^{n} f\Bigl(a + \bigl(i - \tfrac{1}{2}\bigr)h_n\Bigr)
   \end{aligned}
   $$
   이다.
2. (적분가능하면 수렴한다) $f$가 리만 적분가능하고, 자연수 $n$마다 $P_n$의 표본점 함수 $c^{(n)}$이 식이나 이미 정해진 대상으로 하나씩 정해져 있으면(괄호 안의 $n$은 번호이다), $n$번째 항이 $R(P_n, c^{(n)}, f)$인 수열은 $\int_a^b f$로 수렴한다. 특히 (1)의 세 식을 $n$번째 항으로 하는 세 수열은 모두 $\int_a^b f$로 수렴한다.
3. (거꾸로는 성립하지 않는다) $[0, 1]$ 위의 디리클레 함수 $D$에서 모든 자연수 $n$에 대해 $P_n$의 오른쪽 끝과 왼쪽 끝 표본점 함수에 대한 리만 합은 모두 $1$이다. 따라서 두 수열은 $1$로 수렴하지만 $D$는 리만 적분가능하지 않다.
4. (균등 분할의 다르부 합) $f$가 유계이면 $n$번째 항이 $U(P_n, f)$인 수열은 $\overline{\int_a^b} f$로, $L(P_n, f)$인 수열은 $\underline{\int_a^b} f$로 수렴한다.
5. (단조함수의 어림) $f$가 단조이면 $P_n$의 모든 표본점 함수 $c$에서
   $$
   \begin{aligned}
   &\Bigl|R(P_n, c, f) - \int_a^b f\Bigr| \\
   &\quad \le |f(b) - f(a)|\,h_n
   \end{aligned}
   $$
   이다.
:::

:::english
The uniform partition $P_n$ of $[a, b]$ into $n$ parts and $h_n = (b - a)/n$ are those of the entry on uniform partitions, the mesh is that of the entry on the mesh of a partition, and sample-point functions, the left-endpoint, right-endpoint and midpoint sample-point functions, and Riemann sums $R(P, c, f)$ are those of the entry on Riemann sums. Darboux sums are those of the entry on Darboux sums, lower and upper integrals are those of the entry on lower and upper integrals, and Riemann integrability and $\int_a^b f$ are those of the entry on the Riemann integral. Sequences and their convergence are those of the entries on sequences and limits of sequences, and monotone functions are those of the entry on integrability of monotone functions. Below, $a$ and $b$ are real numbers with $a < b$, $f : [a, b] \to \mathbb{R}$, and $n$ is a natural number.

1. (Formulas for three Riemann sums) The Riemann sums of $f$ for the right-endpoint, left-endpoint and midpoint sample-point functions of $P_n$ are, in this order,
   $$
   \begin{aligned}
   &h_n \sum_{i=1}^{n} f(a + i h_n), \\
   &h_n \sum_{i=1}^{n} f\bigl(a + (i - 1)h_n\bigr), \\
   &h_n \sum_{i=1}^{n} f\Bigl(a + \bigl(i - \tfrac{1}{2}\bigr)h_n\Bigr) .
   \end{aligned}
   $$
2. (Convergence for integrable functions) If $f$ is Riemann integrable and for each natural number $n$ a sample-point function $c^{(n)}$ of $P_n$ is given by a formula or an already determined object (the $n$ in parentheses is an index), then the sequence whose $n$-th term is $R(P_n, c^{(n)}, f)$ converges to $\int_a^b f$. In particular, the three sequences whose $n$-th terms are the three expressions in (1) all converge to $\int_a^b f$.
3. (The converse fails) For the Dirichlet function $D$ on $[0, 1]$, the Riemann sums for the right-endpoint and left-endpoint sample-point functions of $P_n$ are both $1$ for every natural number $n$. Hence both sequences converge to $1$, yet $D$ is not Riemann integrable.
4. (Darboux sums of uniform partitions) If $f$ is bounded, the sequence whose $n$-th term is $U(P_n, f)$ converges to $\overline{\int_a^b} f$, and the one whose $n$-th term is $L(P_n, f)$ converges to $\underline{\int_a^b} f$.
5. (An estimate for monotone functions) If $f$ is monotone, then for every sample-point function $c$ of $P_n$
   $$
   \begin{aligned}
   &\Bigl|R(P_n, c, f) - \int_a^b f\Bigr| \\
   &\quad \le |f(b) - f(a)|\,h_n .
   \end{aligned}
   $$
:::

## 직관

균등 분할은 메시가 $h_n$이고 $n$을 키우면 $h_n$이 $0$으로 가므로, [[riemann-integral-as-limit-of-riemann-sums|리만 합의 극한으로 본 리만 적분]]의 수열 꼴을 그대로 쓸 수 있습니다. 그래서 적분가능한 함수의 적분은 "구간을 $n$등분하고 끝점이나 가운데점의 값으로 만든 합"의 극한으로 계산할 수 있습니다((2)). 오른쪽 끝 합은 $f$의 값을 등간격으로 $n$번 재어 평균을 낸 것에 구간의 길이를 곱한 것과 같습니다.

거꾸로 균등 분할의 합이 수렴한다고 해서 적분가능한 것은 아닙니다((3)). 균등 분할의 점과 그 가운데점은 $a + ih_n$, $a + (i - \tfrac{1}{2})h_n$ 꼴의 점뿐이어서(디리클레 함수와 $[0, 1]$에서는 모두 유리수), 함수가 그 점들 밖에서 어떻게 움직이는지를 보지 못할 수 있습니다. 적분가능성은 메시가 작은 **모든** 분할과 **모든** 표본점 함수를 요구합니다.

단조함수에서는 리만 합과 적분이 모두 같은 분할의 하합과 상합 사이에 있고, 그 차가 $|f(b) - f(a)|h_n$이므로 오차를 수로 누를 수 있습니다((5)). 단조가 아니면 이 어림은 성립하지 않을 수 있습니다(아래 반례).

## 증명

:::idea
(1)은 균등 분할의 점이 $a + ih_n$이라는 것이다. (2)와 (4)는 $\operatorname{mesh} P_n = h_n$이 $0$으로 수렴한다는 것과 리만 합·다르부 합의 수열 꼴이다. (3)은 균등 분할의 점이 모두 유리수라는 것이고, (5)는 단조함수의 상합과 하합의 차이다.
:::

:::hint
$|h_n - 0| < \delta$인 $n$은 [[uniform-partition|균등 분할]]의 (2)가 준다.
:::

:::hint
$[0, 1]$의 $P_n$의 점은 $i/n$이고, 정수의 비이므로 유리수이다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)로, 순서는 [[real-order-axioms]]와 [[order-properties-of-reals]]로 다룬다. "균등 ($k$)", "메시 ($k$)", "리만 합 ($k$)", "메시와 다르부 ($k$)", "리만 합의 극한 ($k$)"은 각각 [[uniform-partition]], [[mesh-of-a-partition]], [[riemann-sum]], [[darboux-sums-and-mesh]], [[riemann-integral-as-limit-of-riemann-sums]]의 번호이다.

**작은 사실.** $n$번째 항이 $h_n$인 수열([[sequence]]의 (1))은 $0$으로 수렴한다. $\delta > 0$이면 균등 (2)에 의해 자연수 $N$이 있어 $n \ge N$이면 $h_n < \delta$이고, 균등 (1)에 의해 $h_n > 0$이므로 [[absolute-value]]의 (1)에 의해 $|h_n - 0| = h_n < \delta$이기 때문이다. 메시 (5)에 의해 $\operatorname{mesh} P_n = h_n$이므로, $n$번째 항이 $\operatorname{mesh} P_n$인 수열도 $0$으로 수렴한다. 이것을 (가)라 부른다.

**1의 증명.** 균등 (1)에 의해 $P_n$의 점은 $x_i = a + ih_n$($0 \le i \le n$)이고 모든 작은 구간의 길이는 $h_n$이다. 리만 합 (1)에 의해 오른쪽 끝의 리만 합은 $\sum_{i=1}^{n} f(x_i)\Delta x_i = \sum_{i=1}^{n} f(a + ih_n)h_n$이고, [[linearity-and-order-of-finite-sums]]의 (1)로 $h_n$을 밖으로 내면 첫째 식이다. 왼쪽 끝은 $x_{i-1} = a + (i - 1)h_n$으로 같은 계산이다. 가운데 표본점은 $(x_{i-1} + x_i)/2 = a + (i - 1)h_n + h_n/2 = a + (i - \tfrac{1}{2})h_n$이고, 리만 합은 $\sum_{i=1}^{n} f(c_i)\Delta x_i$이므로 같은 계산으로 셋째 식이다.

**2의 증명.** (가)에 의해 메시의 수열은 $0$으로 수렴하므로, 리만 합의 극한 (4)를 $P^{(k)} = P_k$와 $c^{(k)}$에 쓰면 된다. 세 표본점 함수는 리만 합 (1)에서 $P_n$의 점으로 식으로 정해지므로 그 경우이다.

**3의 증명.** $[0, 1]$에서 $h_n = 1/n$이고 $P_n$의 점은 $x_i = i/n$($0 \le i \le n$)이다. $i$와 $n$은 정수이고 $n \ne 0$이므로 [[rational-and-irrational-numbers]]의 정의에 의해 $x_i$는 유리수이고 $D(x_i) = 1$이다. 따라서 (1)에 의해 오른쪽 끝의 리만 합은 $h_n \sum_{i=1}^{n} 1 = (1/n) \cdot n = 1$이고([[linearity-and-order-of-finite-sums]]의 (2)), 왼쪽 끝의 리만 합도 $1$이다. 모든 항이 $1$인 수열은 $1$로 수렴한다([[absolute-value]]의 (2)에 의해 모든 $n$에서 $|1 - 1| = 0$). [[riemann-integral]]의 (5)에 의해 $D$는 적분가능하지 않다.

**4의 증명.** (가)에 의해 메시의 수열이 $0$으로 수렴하므로, 메시와 다르부 (6)을 $P^{(k)} = P_k$에 쓰면 된다.

**5의 증명.** [[monotone-implies-integrable]]의 (1)과 (4)에 의해 $f$는 유계이고 적분가능하다. 리만 합 (3)과 [[riemann-integral]]의 (1)에 의해 $R(P_n, c, f)$와 $\int_a^b f$는 모두 $L(P_n, f)$ 이상 $U(P_n, f)$ 이하이다. 그래서 두 수의 차는 $-(U(P_n, f) - L(P_n, f))$ 이상 $U(P_n, f) - L(P_n, f)$ 이하이고, [[absolute-value]]의 (7)에 의해 그 절댓값은 $U(P_n, f) - L(P_n, f)$ 이하이다. [[monotone-implies-integrable]]의 (3)에 의해 이 값은 $|f(b) - f(a)|h_n$이다. $\blacksquare$
:::

## 예시와 반례

:::example[일차함수의 균등 분할 리만 합]
$[0, 2]$ 위의 $f(x) = 3x + 1$에서 $h_n = 2/n$이고 오른쪽 끝의 리만 합은
$$
\begin{aligned}
&\frac{2}{n} \sum_{i=1}^{n} \Bigl(3 \cdot \frac{2i}{n} + 1\Bigr) \\
&\quad = \frac{2}{n}\Bigl(\frac{6}{n} \cdot \frac{n(n + 1)}{2} + n\Bigr) \\
&\quad = 8 + \frac{6}{n}
\end{aligned}
$$
입니다([[sum-of-integers-and-squares|1부터 n까지의 합]]의 (1)). [[riemann-integral-examples|리만 적분의 예]]의 (1)에 의해 $f$는 적분가능하고 $\int_0^2 (3x + 1)\,dx = 3 \cdot 4/2 + 2 = 8$이므로, (2)대로 이 수열은 $8$로 수렴하고 리만 합과 적분의 차는 $6/n$입니다. $f$는 단조증가이고 $|f(2) - f(0)|h_n = 6 \cdot 2/n = 12/n$이므로, (5)의 어림대로 그 차는 $12/n$ 이하입니다.
:::

:::counterexample[단조가 아닌 함수에서 (5)의 어림]
$[0, 1]$ 위의 $g(x) = x(1 - x)$는 $g(0) = g(1) = 0$이므로, (5)의 오른쪽을 그대로 쓰면 $|g(1) - g(0)|h_n = 0$이 됩니다. 그러나 [[riemann-integral-examples|리만 적분의 예]]의 (1), (2)와 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $\int_0^1 g = 1/2 - 1/3 = 1/6$이고, 오른쪽 끝의 리만 합은 [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (1), (2)에 의해
$$
\begin{aligned}
&\frac{1}{n} \sum_{i=1}^{n} \frac{i}{n}\Bigl(1 - \frac{i}{n}\Bigr) \\
&\quad = \frac{n + 1}{2n} - \frac{(n + 1)(2n + 1)}{6n^2} \\
&\quad = \frac{n^2 - 1}{6n^2}
\end{aligned}
$$
입니다. 이 값은 모든 $n$에서 $1/6$보다 작으므로 차가 $0$ 이하일 수 없습니다. $g(0) = 0 < 1/4 = g(1/2)$이고 $g(1/2) > g(1) = 0$이므로 $g$는 단조가 아니고, (5)는 단조함수에 대한 것입니다.
:::

## 확인 질문

:::check[$[0, 3]$의 균등 분할 $P_n$의 메시가 $1/100$보다 작게 되는 $n$은?]
[[mesh-of-a-partition|분할의 메시]]의 (5)에 의해 $\operatorname{mesh} P_n = 3/n$이므로, $3/n < 1/100$, 곧 $n > 300$인 자연수 $n$입니다. 가장 작은 것은 $301$입니다.
:::

:::check[유계인 $f : [0, 1] \to \mathbb{R}$에서 $(1/n)\sum_{i=1}^{n} f(i/n)$은 (1)의 어느 합이고, 그 수열이 수렴하면 $f$는 적분가능한가?]
$a = 0$, $b = 1$에서 $h_n = 1/n$이고 점이 $i/n$이므로 오른쪽 끝 표본점 함수의 리만 합입니다. 수렴해도 적분가능하다고 할 수 없습니다. (3)의 디리클레 함수가 그 예입니다. 적분가능하면 (2)에 의해 그 극한이 $\int_0^1 f$입니다.
:::
