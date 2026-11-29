---
title: 리만 합의 극한으로 본 리만 적분
title_en: The Riemann Integral as a Limit of Riemann Sums
aliases: [리만 합으로 정의한 적분, 리만 합의 극한, 다르부 적분과 리만 적분의 일치, Riemann sums and Darboux integral, Riemann integral as a limit of Riemann sums]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: "[a, b] 위의 함수 f 가 리만 적분가능하고 적분이 I 인 것은 정확히, 모든 ε 에 δ 가 있어 메시가 δ 보다 작은 모든 분할과 그 모든 표본점 함수에서 리만 합이 I 에 ε 보다 가까울 때이다. 리만 합으로 정한 적분가능이 다르부 합으로 정한 적분가능과 같고 그 값도 같다는 것, 그런 I 는 하나뿐이라는 것, 메시가 작은 두 리만 합은 서로 가깝다는 것, 메시가 0 으로 가는 분할들의 리만 합의 수열이 적분으로 수렴한다는 것, 유계가 아닌 함수의 리만 합은 메시가 작아도 흩어진다는 것을 함께 진술한다."
requires: [proof-by-contradiction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, upper-bound-and-supremum, real-valued-function, bounded-function, sequence, limit-of-sequence, interval, derivative-and-monotonicity, finite-sum-of-reals, linearity-and-order-of-finite-sums, partition-of-an-interval, darboux-sums, riemann-integral, monotone-implies-integrable, riemann-integral-examples, riemann-sum, riemann-sums-and-darboux-sums, mesh-of-a-partition, darboux-sums-and-mesh]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "3.1 Definition of the Integral, Definition 3.1.1 (trench_real_analysis.tex:8655–8671), Example 3.1.1 (tex:8685–8705), 연습문제 3.1.1, 3.1.2, 3.1.3 (tex:9253–9280); 3.2 Existence of the Integral, Theorem 3.2.3 과 그 증명 (tex:9538–9618), Theorem 3.2.5 와 그 증명 (tex:9670–9700), Theorem 3.2.6 (tex:9702–9715), 연습문제 3.2.2 (tex:9832–9835)"
    checked: original
    note: "출처는 적분가능과 적분을 리만 합으로 정의한다(Definition 3.1.1: 모든 ε > 0 에 δ > 0 이 있어 ‖P‖ < δ 인 분할 위의 모든 리만 합 σ 에서 |σ − L| < ε 인 수 L 이 있을 때). 이 사이트는 리만 적분 강의에서 적분을 다르부 합으로 정의했으므로 새 이름을 두지 않고, 두 정의의 일치를 (1)의 동치로 진술한다. 출처는 Theorem 3.2.3(적분가능하면 하적분 = 상적분 = 적분)과 Theorem 3.2.5(유계이고 하적분 = 상적분 = L 이면 적분가능하고 적분이 L)를 합쳐 Theorem 3.2.6 으로 적는다. 출처의 Theorem 3.2.3 의 증명(tex:9600–9612)은 상합이 리만 합들의 상한이라는 것에서 |S(P) − σ| < ε/3 인 리만 합 σ 를 'we may choose' 한다. 이 항목의 (1)의 (ii)에서 (i)로 가는 증명은 리만 합을 고르지 않고, 메시가 작은 분할 위의 모든 리만 합이 I − ε/2 와 I + ε/2 사이에 있다는 것과 riemann-sums-and-darboux-sums 의 (1)(상한과 하한)로 상합과 하합을 누른다. 출처에서는 Theorem 3.1.2 가 리만 합의 뜻으로 적분가능한 함수가 유계라는 것을 주고, 이 항목은 메시가 작은 분할 하나에서 리만 합 전체의 집합이 유계라는 것과 riemann-sums-and-darboux-sums 의 (4)로 유계를 얻는다. (2)의 유일성은 출처 연습문제 3.1.1(tex:9253–9254)이고, (3)은 연습문제 3.1.2 의 (a)(tex:9257–9262)이며, (5)는 Theorem 3.1.2 와 연습문제 3.1.2 의 (b)(tex:9265–9269)를 합친 것이다. 하적분이 적분과 같다는 출처 연습문제 3.2.2(tex:9832–9835)는 이 사이트에서는 riemann-integral 의 정의에 들어 있다. 예시 '한 점에서만 0 이 아닌 함수'의 함수는 riemann-integral-examples 의 (4)와 같은 함수이다. 확인 질문 '값이 $k$인 상수함수에서 (1)의 (ii)의 $\\delta$는 어떻게 잡을 수 있는가?'는 출처 Example 3.1.1(tex:8685–8705)이 값이 1 인 상수함수의 모든 리만 합이 b − a 라는 것에서 ∫_a^b dx = b − a 를 얻는 것과 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: 5.1절(5.1.4 소절) 연습문제 5.1.6, 5.1.7 (p.189), 연습문제 5.1.13 (p.190)
    checked: original
    note: "(1)은 출처 연습문제 5.1.13(p.190: f ∈ R[a, b] 인 것은 정확히 어떤 I 가 있어 모든 ε 에 δ 가 있고, 모든 i 에서 Δx_i < δ 인 분할과 c_i ∈ [x_{i−1}, x_i] 인 모든 {c_1, …, c_n} 에서 |Σ f(c_i)Δx_i − I| < ε 일 때이며, 그때 I = ∫ f)와 같은 진술이다. 출처는 그 합을 'the standard definition of Riemann integral, which you have most likely seen in calculus' 라 부르고, 연습문제 5.1.12 와 5.1.7 의 증명의 발상을 쓰라고 한다. 출처 연습문제 5.1.7(p.189)은 적분가능하면 모든 표본점의 모임에서 리만 합이 적분에 ε 보다 가까운 분할이 하나 있다는 것으로, (1)의 (ii)를 메시가 δ 보다 작은 분할 하나에 쓰면 나온다. 예시 '한 점에서만 0 이 아닌 함수'의 함수는 출처 연습문제 5.1.6(p.189)의 함수와 같다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 표본점 고르기를 한 좌표씩 바꾸는 귀납으로 바꿨고 Trench Lemma 3.2.4 의 δ 를 고쳐 썼다"
added: 2026-11-29
---

:::statement
$[a, b]$의 분할은 [[partition-of-an-interval]]의 것이고, 메시 $\operatorname{mesh} P$는 [[mesh-of-a-partition]]의 것이며, 표본점 함수와 리만 합 $R(P, c, f)$는 [[riemann-sum]]의 것이다. 리만 적분가능과 $\int_a^b f$는 [[riemann-integral]]의 것이고, 함수의 유계는 [[bounded-function]]의 것이며, 수열과 그 수렴은 [[sequence]], [[limit-of-sequence]]의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수이고 $f : [a, b] \to \mathbb{R}$이다. $f$가 유계라는 것은 가정하지 않는다.

1. (리만 합으로 하는 판정) 실수 $I$에 대하여 다음 두 조건은 서로 같은 말이다.
   - (i) $f$는 리만 적분가능하고 $\int_a^b f = I$이다.
   - (ii) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\operatorname{mesh} P < \delta$인 $[a, b]$의 모든 분할 $P$와 $P$의 모든 표본점 함수 $c$에서 $|R(P, c, f) - I| < \varepsilon$이다.
2. (하나뿐인 값) (1)의 (ii)를 만족하는 실수 $I$가 있는 것은 정확히 $f$가 리만 적분가능할 때이고, 그때 그런 $I$는 $\int_a^b f$ 하나뿐이다.
3. (서로 가까운 리만 합) $f$가 리만 적분가능하면, 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, 메시가 $\delta$보다 작은 $[a, b]$의 모든 분할 $P_1$, $P_2$와 각각의 모든 표본점 함수 $c_1$, $c_2$에서 $|R(P_1, c_1, f) - R(P_2, c_2, f)| < \varepsilon$이다.
4. (수열 꼴) $f$가 리만 적분가능하다고 하자. 자연수 $k$마다 $[a, b]$의 분할 $P^{(k)}$와 $P^{(k)}$의 표본점 함수 $c^{(k)}$가 식이나 이미 정해진 대상으로 하나씩 정해져 있고(괄호 안의 $k$는 번호이다), $k$번째 항이 $\operatorname{mesh} P^{(k)}$인 수열이 $0$으로 수렴하면, $k$번째 항이 $R(P^{(k)}, c^{(k)}, f)$인 수열은 $\int_a^b f$로 수렴한다.
5. (유계가 아닌 함수) $f$가 유계가 아니면, 모든 양수 $\delta$와 모든 실수 $M$에 대하여 $\operatorname{mesh} P < \delta$인 $[a, b]$의 분할 $P$와 $P$의 표본점 함수 $c$, $c'$이 있어 $|R(P, c', f) - R(P, c, f)| > M$이다. 따라서 (1)의 (ii)를 만족하는 실수 $I$는 없다.
:::

:::english
Partitions of $[a, b]$ are those of the entry on partitions of an interval, the mesh $\operatorname{mesh} P$ is that of the entry on the mesh of a partition, and sample-point functions and Riemann sums $R(P, c, f)$ are those of the entry on Riemann sums. Riemann integrability and $\int_a^b f$ are those of the entry on the Riemann integral, boundedness of a function is that of the entry on bounded functions, and sequences and their convergence are those of the entries on sequences and limits of sequences. Below, $a$ and $b$ are real numbers with $a < b$ and $f : [a, b] \to \mathbb{R}$. It is not assumed that $f$ is bounded.

1. (A test by Riemann sums) For a real number $I$, the following two conditions are equivalent.
   - (i) $f$ is Riemann integrable and $\int_a^b f = I$.
   - (ii) For every positive number $\varepsilon$ there is a positive number $\delta$ such that $|R(P, c, f) - I| < \varepsilon$ for every partition $P$ of $[a, b]$ with $\operatorname{mesh} P < \delta$ and every sample-point function $c$ of $P$.
2. (Only one value) There is a real number $I$ satisfying (ii) of (1) exactly when $f$ is Riemann integrable, and then the only such $I$ is $\int_a^b f$.
3. (Riemann sums close to each other) If $f$ is Riemann integrable, then for every positive number $\varepsilon$ there is a positive number $\delta$ such that $|R(P_1, c_1, f) - R(P_2, c_2, f)| < \varepsilon$ for all partitions $P_1$, $P_2$ of $[a, b]$ with mesh less than $\delta$ and all their sample-point functions $c_1$, $c_2$, respectively.
4. (Sequence form) Suppose $f$ is Riemann integrable. If for each natural number $k$ a partition $P^{(k)}$ of $[a, b]$ and a sample-point function $c^{(k)}$ of $P^{(k)}$ are given by a formula or an already determined object (the $k$ in parentheses is an index), and the sequence whose $k$-th term is $\operatorname{mesh} P^{(k)}$ converges to $0$, then the sequence whose $k$-th term is $R(P^{(k)}, c^{(k)}, f)$ converges to $\int_a^b f$.
5. (Unbounded functions) If $f$ is not bounded, then for every positive number $\delta$ and every real number $M$ there are a partition $P$ of $[a, b]$ with $\operatorname{mesh} P < \delta$ and sample-point functions $c$, $c'$ of $P$ such that $|R(P, c', f) - R(P, c, f)| > M$. Hence no real number $I$ satisfies (ii) of (1).
:::

## 직관

미적분학에서 흔히 보는 적분의 정의는 "작은 구간을 잘게 하면 어디서 재든 리만 합이 한 수에 가까워진다"는 것이고, 리만 적분 강의는 그 대신 다르부 합으로 적분을 정의했습니다. (1)은 두 정의가 같은 함수를 적분가능하다고 하고 같은 값을 준다는 것입니다. 그래서 이 사이트에서 "리만 적분가능"이라는 말은 어느 쪽으로 읽어도 됩니다.

한쪽 방향은 다르부 합이 리만 합을 위아래에서 누른다는 데서 나옵니다. 메시가 작으면 상합과 하합이 모두 적분에 가깝고, 리만 합은 그 사이에 있습니다. 거꾸로 메시가 작은 분할 위의 모든 리만 합이 $I$ 근처에 있으면, 상합과 하합은 그 리만 합들의 상한과 하한이므로 역시 $I$ 근처에 있습니다. 이 방향에서는 리만 합을 하나 골라 상합에 가깝게 할 필요가 없고, "모든 리만 합"이라는 가정이 상한과 하한까지 한꺼번에 누릅니다.

함수가 유계가 아니면 어느 작은 구간 안에서 표본점 하나만 옮겨도 리만 합이 얼마든지 바뀌므로, 메시를 아무리 작게 해도 리만 합들이 한 수 근처에 모이지 않습니다((5)).

## 증명

:::idea
(i)에서 (ii)는 메시가 작은 분할의 다르부 합이 적분에 가깝다는 것과 리만 합이 다르부 합 사이에 있다는 것이다. (ii)에서 (i)는 먼저 메시가 작은 분할 하나로 $f$가 유계임을 보이고, 상합과 하합이 리만 합들의 상한과 하한이라는 것으로 상합과 하합을 $I$ 근처로 누른 뒤 메시로 하는 판정을 쓴다.
:::

:::hint
(ii)를 $\varepsilon/2$에 쓰면 $\operatorname{mesh} P < \delta$인 분할에서 $I + \varepsilon/2$는 리만 합 전체의 집합의 상계이다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)로, 순서는 [[real-order-axioms]]와 [[order-properties-of-reals]]로 다룬다. "리만 합 ($k$)", "리만 합과 다르부 ($k$)", "메시 ($k$)", "메시와 다르부 ($k$)"는 각각 [[riemann-sum]], [[riemann-sums-and-darboux-sums]], [[mesh-of-a-partition]], [[darboux-sums-and-mesh]]의 번호이고, $\mathcal{E}_P$는 리만 합과 다르부의 기호, 곧 $f$의 $P$ 위의 리만 합 전체의 집합이다.

**1의 증명.** (i)에서 (ii): $f$가 적분가능하면 [[riemann-integral]]의 정의에 의해 유계이다. $\varepsilon > 0$이라 하고 메시와 다르부 (4)의 $\delta$를 잡는다. $\operatorname{mesh} P < \delta$인 분할 $P$와 표본점 함수 $c$에서 리만 합 (3)에 의해 $L(P, f) \le R(P, c, f) \le U(P, f)$이고, 메시와 다르부 (4)에 의해 $U(P, f) < I + \varepsilon$이고 $I - \varepsilon < L(P, f)$이다. 따라서 $I - \varepsilon < R(P, c, f) < I + \varepsilon$이고, [[absolute-value]]의 (8)에 의해 $|R(P, c, f) - I| < \varepsilon$이다.

(ii)에서 (i): 먼저 $f$가 유계임을 보인다. (ii)를 $\varepsilon = 1$에 써서 $\delta_1$을 얻고, 메시 (5)에 의해 $\operatorname{mesh} P_1 < \delta_1$인 분할 $P_1$이 있다. $P_1$의 모든 표본점 함수 $c$에서 $|R(P_1, c, f) - I| < 1$이므로 [[absolute-value]]의 (8)에 의해 $I - 1 < R(P_1, c, f) < I + 1$이다. 곧 $I - 1$은 $\mathcal{E}_{P_1}$의 하계, $I + 1$은 상계이고 $\mathcal{E}_{P_1}$은 유계이다. 리만 합과 다르부 (4)에 의해 $f$는 유계이다.

다음으로 $\varepsilon > 0$이라 하자. (ii)를 $\varepsilon/2$에 써서 $\delta$를 얻는다([[order-properties-of-reals]]의 (8)에 의해 $\varepsilon/2 > 0$). $\operatorname{mesh} P < \delta$인 분할 $P$에서 모든 표본점 함수 $c$에 대해 $I - \varepsilon/2 < R(P, c, f) < I + \varepsilon/2$이다. 그래서 $I + \varepsilon/2$는 $\mathcal{E}_P$의 상계이고, 리만 합과 다르부 (1)과 [[upper-bound-and-supremum]]의 상한의 정의에 의해 $U(P, f) = \sup \mathcal{E}_P \le I + \varepsilon/2$이다. 또 리만 합 (1)에 의해 표본점 함수 $c$가 있고, 리만 합 (3)에 의해 $I - \varepsilon/2 < R(P, c, f) \le U(P, f)$이다. 따라서 $I - \varepsilon/2 < U(P, f) \le I + \varepsilon/2$이고 [[absolute-value]]의 (8)에 의해 $|U(P, f) - I| \le \varepsilon/2 < \varepsilon$이다. 같은 방법으로 $I - \varepsilon/2$는 $\mathcal{E}_P$의 하계이므로 $L(P, f) = \inf \mathcal{E}_P \ge I - \varepsilon/2$이고, $L(P, f) \le R(P, c, f) < I + \varepsilon/2$이므로 $|L(P, f) - I| < \varepsilon$이다. 이것이 모든 양수 $\varepsilon$에서 성립하므로 메시와 다르부 (5)의 (ii)가 성립하고, 그 (5)에 의해 $f$는 적분가능하며 $\int_a^b f = I$이다.

**2의 증명.** $f$가 적분가능하면 (1)에 의해 $I = \int_a^b f$가 (ii)를 만족한다. 거꾸로 실수 $I$가 (ii)를 만족하면 (1)에 의해 $f$는 적분가능하고 $I = \int_a^b f$이다. 따라서 그런 $I$는 $\int_a^b f$ 하나뿐이다.

**3의 증명.** $\varepsilon > 0$이라 하고 (1)을 $I = \int_a^b f$와 $\varepsilon/2$에 써서 $\delta$를 얻는다. 메시가 $\delta$보다 작은 분할 $P_1$, $P_2$와 표본점 함수 $c_1$, $c_2$에서 [[triangle-inequality]]의 (4)에 의해
$$
\begin{aligned}
&|R(P_1, c_1, f) - R(P_2, c_2, f)| \\
&\quad \le \Bigl|R(P_1, c_1, f) - \int_a^b f\Bigr| \\
&\qquad + \Bigl|\int_a^b f - R(P_2, c_2, f)\Bigr| \\
&\quad < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
이다(둘째 절댓값은 [[absolute-value]]의 (3)으로 $|R(P_2, c_2, f) - \int_a^b f|$와 같다).

**4의 증명.** [[sequence]]의 (1)에 의해 $\operatorname{mesh} P^{(k)}$와 $R(P^{(k)}, c^{(k)}, f)$를 $k$번째 항으로 하는 수열이 정해진다. $\varepsilon > 0$이라 하고 (1)을 $I = \int_a^b f$에 써서 $\delta$를 얻는다. 메시의 수열이 $0$으로 수렴하므로 [[limit-of-sequence]]의 정의에 의해 자연수 $N$이 있어 $k \ge N$이면 $|\operatorname{mesh} P^{(k)} - 0| < \delta$이고, 메시 (1)에 의해 메시는 양수이므로 [[absolute-value]]의 (1)에 의해 $\operatorname{mesh} P^{(k)} < \delta$이다. 그런 $k$에서 (1)에 의해 $|R(P^{(k)}, c^{(k)}, f) - \int_a^b f| < \varepsilon$이다. 따라서 리만 합의 수열은 $\int_a^b f$로 수렴한다.

**5의 증명.** $f$가 유계가 아니라 하고 $\delta > 0$, 실수 $M$이 주어졌다고 하자. 메시 (5)에 의해 $\operatorname{mesh} P < \delta$인 분할 $P$가 있고, 리만 합 (1)에 의해 $P$의 왼쪽 끝 표본점 함수 $c$가 있다. 리만 합과 다르부 (3)의 (ii)에 의해 $|R(P, c', f) - R(P, c, f)| > M$인 $P$의 표본점 함수 $c'$이 있다. 끝으로 (1)의 (ii)를 만족하는 $I$가 있다면 (1)에 의해 $f$는 적분가능하고, [[riemann-integral]]의 (6)에 의해 유계이다. 이것은 가정과 맞지 않으므로([[proof-by-contradiction|귀류법]]) 그런 $I$는 없다. $\blacksquare$
:::

## 예시와 반례

:::example[한 점에서만 0 이 아닌 함수]
$a < p < b$인 실수 $p$와 $0$이 아닌 실수 $d$에 대하여 $f(p) = d$이고 $x \ne p$이면 $f(x) = 0$인 함수 $f : [a, b] \to \mathbb{R}$를 봅시다. 분할 $P$와 표본점 함수 $c$에서 $f(c_i) \ne 0$인 것은 $c_i = p$일 때뿐입니다. $c_i = p = c_j$이고 $i < j$이면 $p$가 $i$번째와 $j$번째 작은 구간에 함께 들므로 [[partition-of-an-interval|구간의 분할]]의 (3)의 (ii)에 의해 $j = i + 1$입니다. 그래서 $c_i = p$인 $i$는 많아야 두 개이고, 리만 합은 많아야 두 항 $d\Delta x_i$의 합이므로
$$
|R(P, c, f)| \le 2|d| \operatorname{mesh} P
$$
입니다. 양수 $\varepsilon$에 대하여 $\delta = \varepsilon/(2|d|)$로 두면 $\operatorname{mesh} P < \delta$인 모든 분할과 표본점 함수에서 $|R(P, c, f) - 0| < \varepsilon$이므로, (1)의 (ii)가 $I = 0$으로 성립하고 $f$는 적분가능하며 $\int_a^b f = 0$입니다. 이 값은 [[riemann-integral-examples|리만 적분의 예]]의 (4)와 맞습니다.
:::

:::counterexample[점이 많아도 메시가 큰 분할]
$[0, 2]$ 위에서 $x < 1$이면 $g(x) = 0$, $1 \le x$이면 $g(x) = 1$인 함수 $g$는 단조증가이므로 [[monotone-implies-integrable|단조함수의 적분가능성]]의 (4)에 의해 적분가능합니다. 자연수 $m$마다 분할 $Q_m = \{0\} \cup \{i/(2m) : 1 \le i \le m\} \cup \{2\}$를 봅시다. 점은 $m + 2$개로 얼마든지 많아지지만, 마지막 작은 구간은 $[1/2, 2]$이고 길이가 $3/2$이어서 메시는 늘 $3/2$입니다.

이 작은 구간의 표본점을 $1/2$로 두면 리만 합은 $0$이고, $2$로 두면 $3/2$입니다(앞의 작은 구간들은 $[0, 1/2]$ 안에 있어 $g = 0$입니다). 두 리만 합의 차가 $3/2$이므로 둘이 함께 어떤 수에 $3/4$보다 가까울 수는 없고, 점의 개수를 늘려도 리만 합들이 $\int_0^2 g$에 모인다고 할 수 없습니다. 점의 개수만 늘리는 조건으로는 (1)의 (ii)를 대신할 수 없습니다.
:::

## 확인 질문

:::check[값이 $k$인 상수함수에서 (1)의 (ii)의 $\delta$는 어떻게 잡을 수 있는가?]
아무 양수나 됩니다. [[riemann-sum|리만 합]]의 (5)에 의해 모든 분할과 모든 표본점 함수에서 리만 합이 $k(b - a)$이므로, $I = k(b - a)$이면 $|R(P, c, f) - I| = 0 < \varepsilon$입니다.
:::

:::check[(2)를 (1)을 쓰지 않고 보일 수 있는가?]
있습니다. $I$와 $I'$이 모두 (1)의 (ii)를 만족한다고 하고 $\varepsilon > 0$에 대해 두 $\delta$ 가운데 작은 것보다 메시가 작은 분할 $P$와 표본점 함수 $c$를 잡으면([[mesh-of-a-partition|분할의 메시]]의 (5)와 [[riemann-sum|리만 합]]의 (1)), [[triangle-inequality|삼각부등식]]의 (4)에 의해 $|I - I'| \le |I - R(P, c, f)| + |R(P, c, f) - I'| < 2\varepsilon$입니다. $\varepsilon$ 대신 $\varepsilon/2$를 쓰면 $|I - I'| < \varepsilon$이 모든 양수 $\varepsilon$에서 성립하므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (9)와 [[absolute-value|절댓값]]의 (2)에 의해 $I = I'$입니다.
:::
