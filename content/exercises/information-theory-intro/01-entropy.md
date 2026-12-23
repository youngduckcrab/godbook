---
written_by: Claude
status: reviewed
sources:
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:215 (prob_ge_exp_neg_entropy) — 문제 '가장 큰 확률과 엔트로피'의 1과 같은 발상(출처는 확률이 exp(−H) 이상인 값이 있다는 것을 보인다. 이 문제는 그 어림에서 1 − H 로 한 번 더 내려간다)"
added: 2026-12-23
---

:::exercise[확률이 1/3, 1/3, 1/6, 1/6인 분포]
$A = \{1, 2, 3, 4\}$이고 $p = (\frac{1}{3}, \frac{1}{3}, \frac{1}{6}, \frac{1}{6})$이라 하자.

1. 정의로 직접 계산하여 $\operatorname{H}(p) = \ln 3 + \frac{1}{3}\ln 2$임을 보여라.
2. $1$과 $2$를 한 조각으로, $3$과 $4$를 다른 조각으로 묶어, 묶음 등식으로 같은 값을 얻어라.
3. 1의 값을 쓰지 않고 $\ln 3 < \operatorname{H}(p) < \ln 4$임을 보여라.
:::

:::solution
**1.** [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 정의에 의해
$$
\begin{aligned}
\operatorname{H}(p) &= 2\operatorname{nlog}(\tfrac{1}{3}) + 2\operatorname{nlog}(\tfrac{1}{6}) \\
&= \tfrac{2}{3}\ln 3 + \tfrac{1}{3}\ln 6 \\
&= \ln 3 + \tfrac{1}{3}\ln 2
\end{aligned}
$$
이다. 마지막 등식은 $\ln 6 = \ln 2 + \ln 3$([[laws-of-logarithm|로그의 성질]]의 (1))에서 나온다.

**2.** $B = \{1, 2\}$이고 $\varphi(1) = \varphi(2) = 1$, $\varphi(3) = \varphi(4) = 2$라 하자. [[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 기호로 $q = (\frac{2}{3}, \frac{1}{3})$이고, 두 조각 안에서의 비율 $p_1$, $p_2$는 모두 $\frac{1}{2}$, $\frac{1}{2}$이므로 $\operatorname{H}(p_1) = \operatorname{H}(p_2) = \ln 2$이다. 그 항목의 (2)에 의해
$$
\begin{aligned}
\operatorname{H}(p) &= \operatorname{H}(q) + \tfrac{2}{3}\ln 2 + \tfrac{1}{3}\ln 2 \\
&= \tfrac{2}{3}\ln\tfrac{3}{2} + \tfrac{1}{3}\ln 3 + \ln 2 \\
&= \ln 3 - \tfrac{2}{3}\ln 2 + \ln 2 \\
&= \ln 3 + \tfrac{1}{3}\ln 2
\end{aligned}
$$
이다.

**3.** 모든 $a$에서 $p(a) \le \frac{1}{3}$이므로 [[bounds-of-entropy|엔트로피의 범위]]의 (4)에 의해 $\ln 3 \le \operatorname{H}(p)$이다. $p(3) = \frac{1}{6}$은 $0$도 $\frac{1}{3}$도 아니므로 같은 번호의 등호 조건에 의해 $\ln 3 < \operatorname{H}(p)$이다. 또 $p$는 균등 분포가 아니므로 엔트로피의 범위의 (2)에 의해 $\operatorname{H}(p) < \ln 4$이다.
:::

:::exercise[12와의 최대공약수]
$\Omega = \{1, 2, \dots, 12\}$ 위의 균등 확률공간에서, $m \in \{3, 4, 12\}$에 대하여 $g_m(a) = \gcd(a, m)$으로 정한 함수 $g_m : \Omega \to \mathbb{Z}$를 생각하자. $\gcd$는 [[greatest-common-divisor|최대공약수]]이다.

1. $\operatorname{H}(g_{12})$를 구하라.
2. $\operatorname{H}(g_3)$과 $\operatorname{H}(g_4)$를 구하고 $\operatorname{H}(g_{12}) = \operatorname{H}(g_3) + \operatorname{H}(g_4)$임을 확인하라.
:::

:::solution
[[entropy-examples|엔트로피의 계산 예]]의 (2)를 쓴다. 값마다 그 값을 갖는 $a$의 개수를 세면 된다.

**1.** $g_{12}$의 값과 그 값을 갖는 $a$는 다음과 같다.

- 값 $1$: $1, 5, 7, 11$의 $4$개
- 값 $2$: $2, 10$의 $2$개
- 값 $3$: $3, 9$의 $2$개
- 값 $4$: $4, 8$의 $2$개
- 값 $6$: $6$의 $1$개
- 값 $12$: $12$의 $1$개

$1 \cdot \ln 1 = 0$이므로
$$
\begin{aligned}
&\operatorname{H}(g_{12}) \\
&= \ln 12 - \tfrac{1}{12}(4\ln 4 + 3 \cdot 2\ln 2) \\
&= \ln 12 - \tfrac{14}{12}\ln 2 \\
&= \ln 3 + \tfrac{5}{6}\ln 2
\end{aligned}
$$
이다.

**2.** $g_3$은 $3$의 배수 $4$개에서 $3$, 나머지 $8$개에서 $1$이므로
$$
\begin{aligned}
\operatorname{H}(g_3) &= \ln 12 - \tfrac{1}{12}(8\ln 8 + 4\ln 4) \\
&= \ln 12 - \tfrac{32}{12}\ln 2 \\
&= \ln 3 - \tfrac{2}{3}\ln 2
\end{aligned}
$$
이다. $g_4$는 홀수 $6$개에서 $1$, $2, 6, 10$에서 $2$, $4, 8, 12$에서 $4$이므로
$$
\begin{aligned}
&\operatorname{H}(g_4) \\
&= \ln 12 - \tfrac{1}{12}(6\ln 6 + 2 \cdot 3\ln 3) \\
&= \ln 12 - \tfrac{1}{2}\ln 6 - \tfrac{1}{2}\ln 3 \\
&= \tfrac{3}{2}\ln 2
\end{aligned}
$$
이다. 두 수를 더하면 $\ln 3 + (\frac{3}{2} - \frac{2}{3})\ln 2 = \ln 3 + \frac{5}{6}\ln 2$이고 1의 값과 같다.
:::

:::exercise[이진 엔트로피 함수를 아래에서 누르는 직선]
$\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이다.

1. $0 \le t \le \frac{1}{2}$이면 $2t\ln 2 \le \operatorname{h}(t)$이고, 등호가 성립하는 것은 정확히 $t = 0$이거나 $t = \frac{1}{2}$일 때임을 보여라.
2. 모든 $t \in [0, 1]$에서 $2\min\{t, 1 - t\}\ln 2 \le \operatorname{h}(t)$임을 보여라.
:::

:::solution
**1.** $s = 2t$로 두면 $0 \le s \le 1$이고 $t = (1 - s) \cdot 0 + s \cdot \frac{1}{2}$이다. 이진 엔트로피 함수의 (3)에 의해 $\operatorname{h}$는 순오목이고 (1)에 의해 $\operatorname{h}(0) = 0$, $\operatorname{h}(\frac{1}{2}) = \ln 2$이므로
$$
\begin{aligned}
\operatorname{h}(t) &\ge (1 - s)\operatorname{h}(0) + s\operatorname{h}(\tfrac{1}{2}) \\
&= 2t\ln 2
\end{aligned}
$$
이다. $0 < s < 1$이면 $0 \ne \frac{1}{2}$이므로 순오목의 정의([[convex-function|볼록함수]])에 의해 부등호는 순부등호이다. $s = 0$, $s = 1$, 곧 $t = 0$, $t = \frac{1}{2}$에서는 두 변이 각각 $0$, $\ln 2$로 같다.

**2.** $t \le \frac{1}{2}$이면 $\min\{t, 1 - t\} = t$이므로 1이다. $t > \frac{1}{2}$이면 $\min\{t, 1 - t\} = 1 - t \in [0, \frac{1}{2}]$이므로 1에 의해 $2(1 - t)\ln 2 \le \operatorname{h}(1 - t)$이고, 이진 엔트로피 함수의 (1)에 의해 $\operatorname{h}(1 - t) = \operatorname{h}(t)$이다.
:::

:::exercise[가장 큰 확률과 엔트로피]
$A$가 공집합이 아닌 유한집합이고 $p \in \operatorname{PM}(A)$이며 $M = \max\{p(a) : a \in A\}$라 하자.

1. $1 - \operatorname{H}(p) \le M$임을 보여라.
2. 등호가 성립하는 것은 정확히 $\operatorname{H}(p) = 0$일 때임을 보여라.
:::

:::solution
**1.** [[bounds-of-entropy|엔트로피의 범위]]의 (4)에 의해 $0 < M$이고 $-\ln M \le \operatorname{H}(p)$이다. [[x-log-x-function|함수 −x ln x]]의 (6)에서 $x = 1$, $y = M$으로 두면 $0 = \operatorname{nlog}(1) \le -\ln M + (M - 1)$이므로 $1 - M \le -\ln M$이다. 따라서
$$
1 - M \le -\ln M \le \operatorname{H}(p)
$$
이고, 옮겨 적으면 $1 - \operatorname{H}(p) \le M$이다.

**2.** $1 - \operatorname{H}(p) = M$이면 위의 두 부등식이 모두 등식이다. 특히 $1 - M = -\ln M$이므로 함수 −x ln x 의 (6)의 등호 조건에 의해 $M = 1$이고, $\operatorname{H}(p) = 1 - M = 0$이다. 거꾸로 $\operatorname{H}(p) = 0$이면 엔트로피의 범위의 (1)에 의해 $p(a) = 1$인 $a$가 있으므로 $M = 1$이고, $1 - \operatorname{H}(p) = 1 = M$이다.
:::

:::exercise[한 점의 확률을 정해 놓았을 때의 최댓값]
$A$가 원소를 $n \ge 2$개 갖는 집합이고 $a_0 \in A$이며 $p \in \operatorname{PM}(A)$라 하자. $s = p(a_0)$으로 쓴다.

1. $\operatorname{H}(p) \le \operatorname{h}(s) + (1 - s)\ln(n - 1)$임을 보여라.
2. 등호가 성립하는 것은 정확히 $a \ne a_0$인 모든 $a \in A$에서 $p(a) = \dfrac{1 - s}{n - 1}$일 때임을 보여라.
3. $A = \{1, \dots, 6\}$이고 $p(6) = \frac{1}{2}$일 때 $\operatorname{H}(p)$의 최댓값을 구하라.
:::

:::solution
**1.** 먼저 $s = 1$이면 [[bounds-of-entropy|엔트로피의 범위]]의 (1)에 의해 $\operatorname{H}(p) = 0$이고, 오른쪽도 $\operatorname{h}(1) + 0 = 0$이다.

$s < 1$이라 하자. $\varphi(a_0) = 1$이고 $a \ne a_0$이면 $\varphi(a) = 0$인 함수 $\varphi : A \to \{0, 1\}$로 [[grouping-property-of-entropy|엔트로피의 묶음 성질]]을 쓴다. 그 항목의 기호로 $q(1) = s$, $q(0) = 1 - s > 0$이고, [[binary-entropy-function|이진 엔트로피 함수]]의 (2)의 (i)에 의해 $\operatorname{H}(q) = \operatorname{h}(s)$이다. $s > 0$이면 조각 $A_1 = \{a_0\}$에서 $p_1(a_0) = 1$이므로 $\operatorname{H}(p_1) = 0$이고, $s = 0$이면 $1 \notin \operatorname{supp} q$이다. 어느 쪽이든 묶음 등식 (2)는
$$
\operatorname{H}(p) = \operatorname{h}(s) + (1 - s)\operatorname{H}(p_0)
$$
가 된다. $p_0$은 원소가 $n - 1$개인 $A_0 = A - \{a_0\}$ 위의 분포이므로 엔트로피의 범위의 (2)에 의해 $\operatorname{H}(p_0) \le \ln(n - 1)$이고, 부등식을 얻는다.

**2.** $s < 1$이면 $1 - s > 0$이므로, 등호가 성립하는 것은 정확히 $\operatorname{H}(p_0) = \ln(n - 1)$일 때이고, 엔트로피의 범위의 (2)에 의해 이것은 정확히 모든 $a \in A_0$에서 $p_0(a) = \frac{p(a)}{1 - s} = \frac{1}{n - 1}$일 때이다. $s = 1$이면 1에서 본 대로 등호가 늘 성립한다. 이때 합이 $1$이므로 $a \ne a_0$에서 $p(a) = 0 = \frac{1 - s}{n - 1}$이고, 조건도 늘 성립한다.

**3.** $n = 6$, $a_0 = 6$, $s = \frac{1}{2}$이므로 최댓값은 $\ln 2 + \frac{1}{2}\ln 5$이고, 2에 의해 $p(1) = \cdots = p(5) = \frac{1}{10}$일 때 이 값이 된다.
:::

:::exercise[앞면이 나오면 멈추는 동전]
$0 < t \le 1$이고 $n$이 자연수라 하자. 앞면이 나올 확률이 $t$인 동전을 앞면이 처음 나올 때까지 던지되, $n$번을 던져도 나오지 않으면 그만둔다. $k$번째에 앞면이 처음 나온 결과를 $k$로, 끝까지 나오지 않은 결과를 $0$으로 적어, $\{0, 1, \dots, n\}$ 위의 함수 $p_n$을
$$
\begin{gathered}
p_n(k) = t(1 - t)^{k-1} \quad (1 \le k \le n), \\
p_n(0) = (1 - t)^n
\end{gathered}
$$
으로 정한다. $0$ 이상인 정수 $j$에 대한 $(1 - t)^j$에서 $(1 - t)^0 = 1$이다.

1. $p_n \in \operatorname{PM}(\{0, 1, \dots, n\})$임을 보여라.
2. $\operatorname{H}(p_{n+1}) = \operatorname{h}(t) + (1 - t)\operatorname{H}(p_n)$임을 보여라.
3. 모든 자연수 $n$에서
   $$
   \operatorname{H}(p_n) = \frac{1 - (1 - t)^n}{t}\operatorname{h}(t)
   $$
   임을 보여라.
4. 공정한 주사위를 $6$이 나올 때까지 던지되 $n$번에서 그만둔다. 던질 수 있는 횟수 $n$을 아무리 늘려도 $\operatorname{H}(p_n) < 6\ln 6 - 5\ln 5$임을 보여라.
:::

:::solution
**1.** 값은 모두 $0$ 이상이다. 합이 $1$인 것을 $n$에 대한 귀납법으로 보인다. $n = 1$이면 합은 $t + (1 - t) = 1$이다. $p_{n+1}$의 합은 $p_n$의 합에서 $(1 - t)^n$을 빼고 $t(1 - t)^n + (1 - t)^{n+1} = (1 - t)^n$을 더한 것이므로 $p_n$의 합과 같다.

**2.** $t = 1$이면 $p_{n+1}(1) = 1$이므로 [[bounds-of-entropy|엔트로피의 범위]]의 (1)에 의해 왼쪽은 $0$이고, 오른쪽도 $\operatorname{h}(1) + 0 = 0$이다.

$0 < t < 1$이라 하자. $\varphi(1) = 1$이고 $k \ne 1$이면 $\varphi(k) = 2$인 함수 $\varphi : \{0, 1, \dots, n+1\} \to \{1, 2\}$로 묶는다. [[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 기호로 $q(1) = t$, $q(2) = 1 - t$이고, [[binary-entropy-function|이진 엔트로피 함수]]의 (2)의 (i)에 의해 $\operatorname{H}(q) = \operatorname{h}(t)$이다. 첫 조각은 점이 하나이므로 그 분포의 엔트로피는 $0$이다. 둘째 조각 $\{0, 2, 3, \dots, n+1\}$에서의 비율을 $r$라 하면
$$
\begin{gathered}
r(k) = t(1 - t)^{k-2} \\
(2 \le k \le n+1), \\
r(0) = (1 - t)^n
\end{gathered}
$$
이다. $\psi(0) = 0$이고 $1 \le k \le n$이면 $\psi(k) = k + 1$인 함수 $\psi$는 $\{0, 1, \dots, n\}$에서 둘째 조각으로의 전단사이고 $r \circ \psi = p_n$이다. [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (2)에 의해 $\operatorname{H}(r) = \operatorname{H}(p_n)$이므로, 묶음 성질의 (2)가 바라는 등식이다.

**3.** $n$에 대한 귀납법으로 보인다. $n = 1$이면 $p_1$은 점이 둘인 분포이고 $\operatorname{H}(p_1) = \operatorname{h}(t)$이다. $n$에서 성립하면 2에 의해
$$
\begin{aligned}
&\operatorname{H}(p_{n+1}) \\
&= \Bigl(1 + (1 - t)\tfrac{1 - (1 - t)^n}{t}\Bigr)\operatorname{h}(t) \\
&= \tfrac{t + (1 - t) - (1 - t)^{n+1}}{t}\operatorname{h}(t) \\
&= \tfrac{1 - (1 - t)^{n+1}}{t}\operatorname{h}(t)
\end{aligned}
$$
이다.

**4.** $t = \frac{1}{6}$이다. 이진 엔트로피 함수의 (1)에 의해 $\operatorname{h}(\frac{1}{6}) > 0$이고 $(\frac{5}{6})^n > 0$이므로, 3에 의해
$$
\begin{aligned}
\operatorname{H}(p_n) &< 6\operatorname{h}(\tfrac{1}{6}) \\
&= 6\bigl(\tfrac{1}{6}\ln 6 + \tfrac{5}{6}\ln\tfrac{6}{5}\bigr) \\
&= 6\ln 6 - 5\ln 5
\end{aligned}
$$
이다.
:::

:::exercise[0 덧붙이기 조건만 어기는 양]
자연수 $n$마다 함수 $\Phi_n : \operatorname{Mix}_n \to \mathbb{R}$를 $\Phi_n(p) = \operatorname{H}(p) + \ln n$으로 정하자. [[khinchin-characterization-of-entropy|엔트로피를 정하는 성질]]의 다섯 조건 (가)–(마)를 생각한다.

1. (가), (나), (라), (마)가 성립함을 보여라.
2. (다)는 성립하지 않음을 보여라.
3. 모든 $n$과 $p \in \operatorname{Mix}_n$에서 $\Phi_n(p) = c\operatorname{H}(p)$인 실수 $c$가 없음을 보여라. 그 항목의 (2)에서 가정 (다)를 빼도 결론이 성립하는가?
:::

:::solution
엔트로피를 정하는 성질의 (1)에서 $c = 1$로 두면, $p$를 $\operatorname{H}(p)$로 보내는 함수들은 다섯 조건을 모두 만족한다.

**1.** (가) 연속함수에 상수 $\ln n$을 더한 함수는 연속이다.

(나) $\operatorname{H}(p \circ \sigma) = \operatorname{H}(p)$이고 두 경우에 $n$이 같으므로 $\Phi_n(p \circ \sigma) = \Phi_n(p)$이다.

(라) $\operatorname{H}(p) \le \operatorname{H}(\mathbf{u}_n)$의 두 변에 $\ln n$을 더하면 된다.

(마) $\ln(nm) = \ln n + \ln m$이고 $\sum_{i=1}^{n} p_i = 1$이므로
$$
\begin{aligned}
&\Phi_{nm}\bigl(p[q_1, \dots, q_n]\bigr) \\
&= \operatorname{H}(p) + \sum_{i=1}^{n} p_i\operatorname{H}(q_i) \\
&\qquad + \ln n + \ln m \\
&= \operatorname{H}(p) + \ln n \\
&\qquad + \sum_{i=1}^{n} p_i\bigl(\operatorname{H}(q_i) + \ln m\bigr) \\
&= \Phi_n(p) + \sum_{i=1}^{n} p_i\,\Phi_m(q_i)
\end{aligned}
$$
이다.

**2.** $n = 1$이고 $p = (1)$이면 $\Phi_1(p) = 0 + \ln 1 = 0$이지만 $\Phi_2(1, 0) = 0 + \ln 2 \ne 0$이다.

**3.** $\operatorname{H}(1, 0) = 0$이므로 어떤 $c$에서도 $c\operatorname{H}(1, 0) = 0 \ne \ln 2 = \Phi_2(1, 0)$이다. 따라서 그런 $c$는 없다. 이 $\Phi_n$은 (다)를 뺀 네 조건을 모두 만족하므로, (2)에서 가정 (다)를 빼면 결론이 성립하지 않는다.
:::
