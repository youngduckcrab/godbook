---
title: 도이치–조자 알고리즘
title_en: The Deutsch–Jozsa algorithm
aliases: [도이치-조자 알고리즘, 도이치–조사 알고리즘, 도이치-조사 알고리즘, 도이치 알고리즘, 도이치 문제, 균형인 함수, Deutsch-Jozsa algorithm, "Deutsch's algorithm", balanced function]
kind: theorem
field: quantum-theory
msc: ["81P68", "68Q12"]
level: undergrad
summary: "값이 모두 같은 함수와 0 과 1 을 똑같이 자주 갖는 함수를 한 번 물어 확률 1 로 가르는 양자 알고리즘입니다. 결정적 고전 알고리즘은 2^{n−1}+1 번 물어야 하고, 확률적 고전 알고리즘이 T 번 물을 때 피할 수 없는 오류의 크기를 정확히 구합니다."
requires: [quantum-query-algorithm, hadamard-transform-on-qubits, quantum-register, partial-measurement-of-a-joint-register, projective-measurement, pauli-and-hadamard-operators, joint-register, bell-basis, binomial-coefficient, number-of-subsets-of-given-size, mathematical-induction, counting-by-fibres]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 5, 5.2 Deutsch's algorithm, pp.133–137; 5.3 The Deutsch–Jozsa algorithm, pp.138–142"
    checked: original
    note: "pp.138–139 가 문제를, p.141 이 0 의 확률의 식과 결정적 고전 알고리즘에 2^{n−1}+1 번이 필요하다는 것을 적는다. (1)–(3)과 같은 내용이다. p.139 의 상수도 균형도 아닌 함수는 두 비트에서 한 점에서만 1 인 것이고, '약속을 만족하지 않는 함수'와 같은 발상이다. p.142 는 고르게 뽑은 비트열 k 개를 물어 답이 모두 같으면 상수라고 답할 때의 오류를 2^{−k+1} 로 적고 k = 11 을 예로 든다. 둘째 확인 질문이 이것과 이어진다. 이 항목은 서로 다른 점을 뽑고, 답이 모두 같을 때에도 정해진 확률로 균형이라고 답하게 하여 (4)의 값을 얻는다."
  - ref: cleve-quantum-algorithms-revisited
    loc: "2절, pp.4–5; 3절, pp.6–7"
    checked: original
    note: "2절은 도이치 문제를 한 번 물어 확률 1 로 푸는 회로이고, 3절은 n 비트로 넓힌 것이다. '도이치 문제'와 (1), (2)에 해당한다."
  - ref: de-wolf-quantum-computing
    loc: "2.4.1절 Deutsch-Jozsa, pp.18–19; 2장 연습문제 12, p.21"
    checked: original
    note: "같은 문제와 알고리즘, 고전 알고리즘에 필요한 물음의 수를 적는다. p.18 의 각주는 답 큐비트가 (e_0 + e_1)/√2 이면 물음이 아무 일도 하지 않는다는 것이고 첫째 확인 질문과 같은 내용이다. 연습문제 12 는 두 번 묻고 확률 2/3 이상으로 푸는 고전 알고리즘을 묻는다. (4)의 (i)에서 T = 2 인 경우와 이어진다. 이 항목의 증명은 스스로 쓴 것이다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/DeutschJozsa.v:94, deutsch_jozsa_success_probability; 215, deutsch_jozsa_correct"
    checked: original
    note: "94행의 정리는 0 의 확률이 (1 − 2·count0/2^n)² 이라는 형식 증명이다. count0 은 0 부터 세기 시작하여 f 의 값이 참인 점의 개수를 센 것이고, 이 항목의 M_f 이다. (1)의 (ii)와 같은 식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
물음 작용소 $O_f$, 위상 물음 $S_f$, $T$번 묻는 양자 알고리즘과 결정적·확률적 고전 알고리즘, 물음 문제와 약속, 확률 $p$ 이상으로 푼다는 말은 [[quantum-query-algorithm|물음 알고리즘]]의 것이고, $\mathsf{H}^{\otimes n}$은 [[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]], $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $e_x$와 $\mathbb{Z}_2^n$은 [[quantum-register|레지스터와 상태공간]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], $(-1)^c$는 [[bell-basis|벨 상태벡터]]의 것이다. 레지스터의 한쪽만 재는 것은 [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]], 이항계수 $C(k, l)$은 [[binomial-coefficient|이항계수]]의 것이다.

$n$이 자연수이고 $f : \mathbb{Z}_2^n \to \mathbb{Z}_2$라 하자. $M_f$를 $f(x) = 1$인 $x \in \mathbb{Z}_2^n$의 개수라 한다. $M_f = 0$이거나 $M_f = 2^n$이면 $f$는 **상수**이고, $M_f = 2^{n-1}$이면 $f$를 **균형인 함수**(balanced function)라 한다.

**도이치–조자 문제.** $f$가 상수이거나 균형이라는 약속 아래에서, $f$가 상수이면 "상수", 균형이면 "균형"이 맞는 결과인 물음 문제를 $n$ 비트의 **도이치–조자 문제**(Deutsch–Jozsa problem)라 한다.

**알고리즘.** $n + 1$ 큐비트 $\mathbb{Z}_2^n \times \mathbb{Z}_2$에서 다음 차례로 한다. 작업 레지스터는 원소가 하나인 집합이고 적지 않는다.

- 상태벡터 $e_0 \otimes e_1$에서 시작하여 $\mathsf{H}^{\otimes n} \otimes \mathsf{H}$를 쓴다.
- $f$에 한 번 묻는다. 곧 $O_f$를 쓴다.
- $\mathsf{H}^{\otimes n} \otimes \mathsf{H}$를 쓴다.
- 처음 $n$ 큐비트를 기준 측정으로 잰다.

나온 $y \in \mathbb{Z}_2^n$이 $0$이면 "상수", 아니면 "균형"이라고 답한다. $y$를 그대로 결과로 하는 것을 **도이치–조자 회로로 $y$를 얻는다**고 한다.

다음이 성립한다.

1. (나오는 값의 확률) $f$가 약속을 만족하지 않아도 된다.
   - (i) 재기 전의 상태벡터는 $u_f \otimes e_1$이다. 여기서 $u_f = \mathsf{H}^{\otimes n}S_f\mathsf{H}^{\otimes n}e_0$이고
     $$
     u_f(y) = \frac{1}{2^n} \sum_{x \in \mathbb{Z}_2^n} (-1)^{f(x) + x \cdot y}
     $$
     이다. $y$가 나올 확률은 $u_f(y)^2$이다.
   - (ii) $0$이 나올 확률은
     $$
     \Bigl(1 - \frac{M_f}{2^{n-1}}\Bigr)^2
     $$
     이다. 이것이 $1$인 것은 정확히 $f$가 상수일 때이고, $0$인 것은 정확히 $f$가 균형일 때이다.
2. (한 번의 물음) 이 알고리즘은 한 번 묻는 양자 알고리즘이고, $n$ 비트의 도이치–조자 문제를 확률 $1$로 푼다.
3. (결정적 고전 알고리즘) $T \ge 0$일 때, $T$번 묻는 결정적 고전 알고리즘으로서 $n$ 비트의 도이치–조자 문제를 푸는 것이 있는 것은 정확히 $T \ge 2^{n-1} + 1$일 때이다.
4. (확률적 고전 알고리즘) $1 \le T \le 2^n$이고
   $$
   \delta_T = \frac{2\,C(2^{n-1}, T)}{C(2^n, T)}
   $$
   라 하자.
   - (i) $0 \le \varepsilon \le 1$일 때, $T$번 묻는 확률적 고전 알고리즘으로서 $n$ 비트의 도이치–조자 문제를 확률 $1 - \varepsilon$ 이상으로 푸는 것이 있는 것은 정확히
     $$
     \varepsilon \ge \frac{\delta_T}{1 + \delta_T}
     $$
     일 때이다.
   - (ii) $\delta_1 = 1$이고 $\delta_T \le 2^{1-T}$이다. $\delta_T = 0$인 것은 정확히 $T \ge 2^{n-1} + 1$일 때이다.
:::

:::english
Query operators $O_f$, phase queries $S_f$, quantum algorithms and deterministic and randomized classical algorithms making $T$ queries, query problems and promises, and solving with probability at least $p$ are as in the item on query algorithms; $\mathsf{H}^{\otimes n}$ is the Hadamard transform on $n$ qubits; $\mathsf{H}$, $e_x$, $\mathbb{Z}_2^n$, $\otimes$, $(-1)^c$, measuring one part of a joint register, and the binomial coefficients $C(k, l)$ are as in the items of those names.

Let $n$ be a positive integer and $f : \mathbb{Z}_2^n \to \mathbb{Z}_2$. Let $M_f$ be the number of $x \in \mathbb{Z}_2^n$ with $f(x) = 1$. If $M_f = 0$ or $M_f = 2^n$, then $f$ is constant; if $M_f = 2^{n-1}$, then $f$ is called a **balanced function**.

**Deutsch–Jozsa problem.** The **Deutsch–Jozsa problem** on $n$ bits is the query problem with the promise that $f$ is constant or balanced, in which the correct result is "constant" if $f$ is constant and "balanced" if $f$ is balanced.

**Algorithm.** On $n + 1$ qubits $\mathbb{Z}_2^n \times \mathbb{Z}_2$ proceed in the following order. The workspace register is a set with one element and is not written.

- Start with the state vector $e_0 \otimes e_1$ and apply $\mathsf{H}^{\otimes n} \otimes \mathsf{H}$.
- Make one query to $f$; that is, apply $O_f$.
- Apply $\mathsf{H}^{\otimes n} \otimes \mathsf{H}$.
- Measure the first $n$ qubits with the standard basis measurement.

If the outcome $y \in \mathbb{Z}_2^n$ is $0$, answer "constant"; otherwise answer "balanced". Taking $y$ itself as the result is called **obtaining $y$ from the Deutsch–Jozsa circuit**.

The following hold.

1. (Probabilities of the outcomes) Here $f$ need not satisfy the promise.
   - (i) The state vector before the measurement is $u_f \otimes e_1$, where $u_f = \mathsf{H}^{\otimes n}S_f\mathsf{H}^{\otimes n}e_0$ and
     $$
     u_f(y) = \frac{1}{2^n} \sum_{x \in \mathbb{Z}_2^n} (-1)^{f(x) + x \cdot y} .
     $$
     The probability of the outcome $y$ is $u_f(y)^2$.
   - (ii) The probability of the outcome $0$ is
     $$
     \Bigl(1 - \frac{M_f}{2^{n-1}}\Bigr)^2 .
     $$
     It is $1$ if and only if $f$ is constant, and $0$ if and only if $f$ is balanced.
2. (One query) This is a quantum algorithm making one query, and it solves the Deutsch–Jozsa problem on $n$ bits with probability $1$.
3. (Deterministic classical algorithms) For $T \ge 0$, there is a deterministic classical algorithm making $T$ queries that solves the Deutsch–Jozsa problem on $n$ bits if and only if $T \ge 2^{n-1} + 1$.
4. (Randomized classical algorithms) Let $1 \le T \le 2^n$ and
   $$
   \delta_T = \frac{2\,C(2^{n-1}, T)}{C(2^n, T)} .
   $$
   - (i) For $0 \le \varepsilon \le 1$, there is a randomized classical algorithm making $T$ queries that solves the Deutsch–Jozsa problem on $n$ bits with probability at least $1 - \varepsilon$ if and only if
     $$
     \varepsilon \ge \frac{\delta_T}{1 + \delta_T} .
     $$
   - (ii) $\delta_1 = 1$ and $\delta_T \le 2^{1-T}$. We have $\delta_T = 0$ if and only if $T \ge 2^{n-1} + 1$.
:::

## 직관

모든 $x$를 같은 계수로 더한 상태벡터에 위상 물음을 쓰면 $f(x) = 1$인 자리의 부호만 바뀝니다. 그다음의 아다마르 변환에서 $0$의 자리의 값은 이 계수들의 합에 비례합니다. $f$가 상수이면 부호가 모두 같아서 합의 절댓값이 가장 크고, 균형이면 $1$과 $-1$이 반씩이어서 합이 $0$입니다. 그래서 $0$이 나오는지 보는 것으로 두 경우가 갈립니다.

이 측정이 $f$의 값을 여러 개 알려 주는 것은 아닙니다. 한 번 재면 $n$ 비트의 $y$ 하나가 나올 뿐입니다. 부호의 합이 $0$인지 아닌지라는, $f$ 전체에 걸친 성질 하나를 볼 수 있도록 상태벡터를 준비한 것입니다. 약속이 없으면 그 답도 믿을 수 없습니다. 상수에 가까운 함수에서는 $0$이 나올 확률이 $1$에 가깝습니다.

고전 알고리즘은 서로 다른 답 두 개를 보면 곧바로 균형이라고 말할 수 있습니다. 어려운 것은 답이 모두 같을 때입니다. 확률 $1$로 맞혀야 한다면 절반보다 하나 많이 물을 때까지 균형일 가능성을 버릴 수 없습니다. 조금 틀려도 된다면 사정이 다릅니다. (4)에 의해 $T$번 물으면 오류를 $2^{1-T}$ 이하로 줄일 수 있습니다. 이 문제에서 양자 알고리즘과 고전 알고리즘의 물음의 수가 $n$과 함께 얼마든지 벌어지는 것은 확률 $1$을 요구할 때입니다.

## 증명

:::idea
(1)은 위상 물음과 아다마르 변환의 식을 이은 것입니다. (3)과 (4)의 하한에서는 모든 답이 $0$인 경우와 모든 답이 $1$인 경우를 봅니다. 답이 모두 같은 균형인 함수는 상수와 구별되지 않습니다. (4)에서는 상수와 균형에 적당한 무게를 주어 평균을 내면, 알고리즘이 어느 쪽으로 답하든 잃는 것이 같아집니다.
:::

:::hint
(3)에서 답이 늘 $0$이라고 해 보세요. $T \le 2^{n-1}$번 물은 점에서 모두 $0$이면서 균형인 함수가 있습니까?
:::

:::hint
(4)에서 $T$개의 점을 고정하고 균형인 함수를 고르게 뽑으면, 그 점에서 값이 모두 $0$일 확률과 모두 $1$일 확률은 각각 $\delta_T/2$입니다.
:::

:::hint
(4)의 알고리즘은 답이 모두 같을 때에도 가끔 "균형"이라고 답해야 합니다. 상수에서의 오류와 균형에서의 오류가 같아지도록 그 확률을 정해 보세요.
:::

:::proof
$N = 2^n$, $X = \mathbb{Z}_2^n$으로 쓴다. $N/2 = 2^{n-1}$은 자연수이다.

**(1)의 증명.** (i) $h_1 = \mathsf{H}e_1$이라 하자. 첫 단계 뒤의 상태벡터는 $\mathsf{H}^{\otimes n}e_0 \otimes h_1$이다. [[quantum-query-algorithm|물음 알고리즘]]의 (2)의 (i)에 의해 물은 뒤의 상태벡터는 $S_f\mathsf{H}^{\otimes n}e_0 \otimes h_1$이다. $\mathsf{H}h_1 = e_1$이므로 셋째 단계 뒤의 상태벡터는 $u_f \otimes e_1$이다. [[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]]의 (1)에 의해 $S_f\mathsf{H}^{\otimes n}e_0$의 $x$에서의 값은 $2^{-n/2}(-1)^{f(x)}$이고, 같은 식을 한 번 더 쓰면
$$
\begin{aligned}
u_f(y) &= \tfrac{1}{\sqrt{2^n}} \sum_{x \in X} (-1)^{x \cdot y}\, \tfrac{(-1)^{f(x)}}{\sqrt{2^n}} \\
&= \tfrac{1}{2^n} \sum_{x \in X} (-1)^{f(x) + x \cdot y}
\end{aligned}
$$
이다. 이 값은 실수이다. [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (1)의 (ii)에 의해 처음 $n$ 큐비트를 재어 $y$가 나올 확률은 $\lVert u_f(y)e_1 \rVert^2 = u_f(y)^2$이다.

(ii) $y = 0$이면 합은 $f(x) = 0$인 $x$마다 $1$, $f(x) = 1$인 $x$마다 $-1$을 더한 것이므로 $u_f(0) = 2^{-n}(2^n - 2M_f) = 1 - M_f/2^{n-1}$이다. $0 \le M_f \le 2^n$이므로 이 수는 $-1$ 이상 $1$ 이하이다. 제곱이 $1$인 것은 정확히 $M_f = 0$이거나 $M_f = 2^n$일 때이고, $0$인 것은 정확히 $M_f = 2^{n-1}$일 때이다.

**(2)의 증명.** 물음 알고리즘의 정의에서 $T = 1$, $v_0 = e_0 \otimes e_1$, $U_0 = U_1 = \mathsf{H}^{\otimes n} \otimes \mathsf{H}$이고, 측정은 $(y, c) \in \mathbb{Z}_2^n \times \mathbb{Z}_2$에서의 값이 $y = 0$이면 "상수", 아니면 "균형"인 함수의 값을 재는 것이다([[projective-measurement|사영 측정]]의 (4)의 (ii)). (1)의 (ii)에 의해 $f$가 상수이면 확률 $1$로 "상수"이고, 균형이면 확률 $1$로 "균형"이다.

**(3)의 증명.** $T \ge N/2 + 1$이라 하자. 물음 알고리즘의 (3)의 (iii)에 의해 $T = N/2 + 1$인 경우만 보면 된다. $N/2 + 1 \le N$이므로 서로 다른 점 $N/2 + 1$개를 정해 놓고 모두 묻는다. 답이 모두 같으면 "상수", 아니면 "균형"이라고 답한다. 균형인 함수는 $0$과 $1$을 각각 $N/2$번만 가지므로 답이 모두 같을 수 없고, 상수에서는 답이 모두 같다.

거꾸로 $T \le N/2$이고 $D$가 $T$번 묻는 결정적 고전 알고리즘이라 하자. 늘 $0$인 함수를 $f_0$이라 하고, $f_0$에 대하여 $D$가 묻는 점들의 집합을 $K$라 하자. $|K| \le T \le N/2$이므로 $K$와 만나지 않고 원소가 $N/2$개인 $E \subseteq X$가 있다. $E$에서 $1$이고 나머지에서 $0$인 함수 $g$는 균형이고, $K$에서 $f_0$과 같다. 물음 알고리즘의 (3)의 (i)에 의해 $D(g) = D(f_0)$이므로 $D$는 $f_0$과 $g$ 가운데 하나에서 틀린다.

**(4)의 증명.** 균형인 함수는 값이 $1$인 점의 집합, 곧 원소가 $N/2$개인 $X$의 부분집합으로 정해지므로 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(N, N/2)$개이다. 먼저 다음을 보인다.

(가) $K \subseteq X$이고 $|K| = T$이며 $c \in \mathbb{Z}_2$이면, 균형인 함수 가운데 $K$에서 늘 $c$인 것은 $\tfrac{\delta_T}{2}\, C(N, N/2)$개이다.

그런 함수는 $c$가 아닌 값을 갖는 점의 집합, 곧 $K$와 만나지 않고 원소가 $N/2$개인 집합 $E$로 정해지므로 $C(N - T, N/2)$개이다. $|K| = T$, $|E| = N/2$이고 서로 만나지 않는 쌍 $(K, E)$를 $K$부터 세면 $C(N, T)\, C(N - T, N/2)$개이고, $E$부터 세면 $C(N, N/2)\, C(N/2, T)$개이다([[counting-by-fibres|섬유로 나누어 세기]]의 (3)). 두 수가 같으므로
$$
\begin{aligned}
&C(N - T, N/2) \\
&\quad = \frac{C(N/2, T)}{C(N, T)}\, C(N, N/2) \\
&\quad = \frac{\delta_T}{2}\, C(N, N/2)
\end{aligned}
$$
이다.

(i) $\rho = \delta_T/(1 + \delta_T)$로 둔다. $\rho$ 이상인 $\varepsilon$에서 알고리즘이 있다는 것은 $\varepsilon = \rho$일 때만 보이면 된다. 원소가 $T$개인 $X$의 부분집합 $K$와 $j \in \{0, 1\}$의 쌍 $(K, j)$ 전체의 집합을 $\Omega$로 두고, $\mu(K, 1) = \rho/C(N, T)$, $\mu(K, 0) = (1 - \rho)/C(N, T)$로 둔다. 이 값들은 $0$ 이상이고 합이 $1$이다. $D_{(K, j)}$는 $K$의 점을 정해 둔 순서로 모두 묻고, 답이 모두 같지 않으면 "균형", 모두 같으면 $j = 1$일 때 "균형", $j = 0$일 때 "상수"라고 답한다.

- $f$가 상수이면 답은 늘 모두 같으므로 틀릴 확률은 $j = 1$일 확률 $\rho$이다.
- $f$가 균형이면, 원소가 $T$개인 집합 $K$ 가운데 $f$가 $K$에서 상수인 것은 $f(x) = 0$인 점들에서 고른 것과 $f(x) = 1$인 점들에서 고른 것이 $C(N/2, T)$개씩이다. $T \ge 1$이므로 둘은 겹치지 않고, 그 비율은 $\delta_T$이다. 틀리는 것은 이런 $K$와 $j = 0$일 때이므로 그 확률은 $\delta_T(1 - \rho) = \delta_T/(1 + \delta_T) = \rho$이다.

따라서 이 알고리즘은 확률 $1 - \rho$ 이상으로 푼다.

거꾸로 $T$번 묻는 확률적 고전 알고리즘 $R$이 확률 $1 - \varepsilon$ 이상으로 푼다고 하자. 두 상수 함수에 각각 $\rho/2$, 균형인 함수에 각각 $(1 - \rho)/C(N, N/2)$를 주는 함수 $\nu$는 확률 질량 함수이다. 물음 알고리즘의 (5)에 의해 결정적 고전 알고리즘 $D$로서, $D(f)$가 맞는 $f$에서의 $\nu(f)$의 합이 $1 - \varepsilon$ 이상인 것이 있다. 곧 $D(f)$가 틀리는 $f$에서의 $\nu(f)$의 합을 $\varepsilon_D$라 하면 $\varepsilon_D \le \varepsilon$이다. $T \le N$이므로 물음 알고리즘의 (3)의 (iii)에 의해 $D$는 모든 답의 열에서 서로 다른 $T$개의 점을 묻는다고 해도 된다.

$c \in \mathbb{Z}_2$일 때 모든 값이 $c$인 답의 열을 $\mathbf{c}$라 하고, 이때 $D$가 묻는 점의 집합을 $K_c$라 하자. $|K_c| = T$이다. $K_c$에서 늘 $c$인 함수의 답의 열은 $\mathbf{c}$이다. 답의 열이 $\mathbf{c}$일 때의 결과를 두 경우로 나누어 $\varepsilon_D$에 들어가는 양을 센다.

- 결과가 "균형"이면 늘 $c$인 함수에서 틀린다. 그 $\nu$의 값은 $\rho/2$이다.
- 결과가 "상수"이면 $K_c$에서 늘 $c$인 균형인 함수에서 모두 틀린다. (가)에 의해 그 $\nu$의 합은 $(1 - \rho)\delta_T/2 = \rho/2$이다.

$T \ge 1$이므로 $\mathbf{0} \ne \mathbf{1}$이고, 답의 열이 다른 함수는 서로 다르다. 그래서 $c = 0$과 $c = 1$에서 센 것은 겹치지 않고 $\varepsilon \ge \varepsilon_D \ge \rho/2 + \rho/2 = \rho$이다.

(ii) $C(k, 1) = k$이므로 $\delta_1 = 2 \cdot (N/2)/N = 1$이다. $C(N/2, T) = 0$인 것은 정확히 $T > N/2$일 때이다([[binomial-coefficient|이항계수]]의 (2)). 나머지는 다음에서 나온다.

(나) $a \ge 0$, $b \ge T \ge 1$이 정수이고 $2a \le b$이면 $C(a, T) \le 2^{-T}C(b, T)$이다.

$T$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $T = 1$이면 $a \le b/2$이다. $T \ge 2$이고 $T - 1$에서 성립한다고 하자. $a = 0$이면 왼쪽이 $0$이다. $a \ge 1$이면 $2(a - 1) \le b - 1$이고 $b - 1 \ge T - 1$이므로, 이항계수의 (4)와 귀납 가정에 의해
$$
\begin{aligned}
C(a, T) &= \tfrac{a}{T}\, C(a - 1, T - 1) \\
&\le \tfrac{b}{2T} \cdot 2^{-(T-1)}\, C(b - 1, T - 1) \\
&= 2^{-T}\, C(b, T)
\end{aligned}
$$
이다.

(나)에서 $a = N/2$, $b = N$으로 두면 $\delta_T \le 2 \cdot 2^{-T} = 2^{1-T}$이다.
:::

## 예시와 반례

:::example[도이치 문제]
$n = 1$이면 $f : \mathbb{Z}_2 \to \mathbb{Z}_2$는 네 개뿐이고, 상수가 둘, 균형이 둘입니다. 그래서 약속은 저절로 만족됩니다. 물어야 할 것은 $f(0)$과 $f(1)$이 같은지입니다. 알고리즘에서
$$
\begin{aligned}
u_f(0) &= \tfrac{1}{2}\bigl((-1)^{f(0)} + (-1)^{f(1)}\bigr), \\
u_f(1) &= \tfrac{1}{2}\bigl((-1)^{f(0)} - (-1)^{f(1)}\bigr)
\end{aligned}
$$
이므로 $f(0) = f(1)$이면 $0$이, $f(0) \ne f(1)$이면 $1$이 확률 $1$로 나옵니다. 나온 값은 $f(0) + f(1)$입니다. (3)에 의해 결정적 고전 알고리즘은 두 번 물어야 하고, (4)에서 $\delta_1 = 1$이므로 한 번 묻는 확률적 고전 알고리즘의 오류는 $\tfrac{1}{2}$ 아래로 내려가지 않습니다. 묻지 않고 동전을 던져 답해도 오류는 $\tfrac{1}{2}$입니다.
:::

:::example[세 비트에서의 오류]
$n = 3$이면 $2^n = 8$이고 $2^{n-1} = 4$입니다. $\delta_2 = 2 \cdot 6/28 = \tfrac{3}{7}$, $\delta_3 = 2 \cdot 4/56 = \tfrac{1}{7}$, $\delta_4 = 2 \cdot 1/70 = \tfrac{1}{35}$이고 $\delta_5 = 0$입니다. $T = 1, 2, 3, 4, 5$번 물을 때 줄일 수 있는 가장 작은 오류는 차례로 $\tfrac{1}{2}$, $\tfrac{3}{10}$, $\tfrac{1}{8}$, $\tfrac{1}{36}$, $0$입니다. 양자 알고리즘은 한 번 물어 오류가 $0$입니다.
:::

:::counterexample[약속을 만족하지 않는 함수]
$n = 2$이고 $f$가 $00$에서만 $1$이면 $M_f = 1$이고 $f$는 상수도 균형도 아닙니다. (1)의 (ii)에 의해 $0$이 나올 확률은 $(1 - \tfrac{1}{2})^2 = \tfrac{1}{4}$입니다. $u_f(y) = \tfrac{1}{4}(-1 + \cdots)$를 네 $y$에서 계산하면 $y = 00$에서 $\tfrac{1}{2}$, 나머지 셋에서 $-\tfrac{1}{2}$이므로 네 값이 모두 확률 $\tfrac{1}{4}$로 나옵니다. 이런 함수에서 "상수"나 "균형"이라는 답은 뜻이 없습니다.
:::

:::counterexample[한 번도 묻지 않을 때의 식]
(4)의 식에 $T = 0$을 넣으면 $C(k, 0) = 1$이므로 $\delta_0 = 2$이고 $\delta_0/(1 + \delta_0) = \tfrac{2}{3}$입니다. 그러나 묻지 않고 확률 $\tfrac{1}{2}$씩으로 답하면 오류는 $\tfrac{1}{2}$입니다. 묻지 않으면 답의 열이 하나뿐이어서, 모두 $0$인 답의 열과 모두 $1$인 답의 열이 다르다는 단계가 성립하지 않습니다. 그래서 (4)는 $T \ge 1$에서만 말합니다.
:::

## 확인 질문

:::check[답 큐비트를 $e_1$이 아니라 $e_0$으로 시작하면 이 알고리즘은 어떻게 됩니까?]
$f$에 관해 아무것도 알 수 없습니다. 답 큐비트가 $h_0 = \mathsf{H}e_0$이 되고, [[quantum-query-algorithm|물음 알고리즘]]의 (2)의 (i)에 의해 $O_f$가 상태벡터를 바꾸지 않습니다. 그래서 어떤 $f$에서든 확률 $1$로 $0$이 나옵니다.
:::

:::check[$n = 10$일 때 오류를 $\tfrac{1}{1000}$ 이하로 하려면 확률적 고전 알고리즘은 몇 번 물으면 충분합니까?]
$11$번이면 충분합니다. (4)의 (ii)에 의해 $\delta_{11} \le 2^{-10} = \tfrac{1}{1024}$이고 $\delta_{11}/(1 + \delta_{11}) \le \delta_{11}$이기 때문입니다. 결정적 고전 알고리즘은 $2^9 + 1 = 513$번을 물어야 합니다.
:::
