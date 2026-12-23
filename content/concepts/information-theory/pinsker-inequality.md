---
title: 핀스커 부등식
title_en: Pinsker's Inequality
aliases: [핀스커의 부등식, 상대 엔트로피와 확률의 차, Pinsker's inequality, Pinsker inequality]
kind: theorem
field: information-theory
msc: ["94A17", "26D15"]
level: undergrad
summary: 두 분포의 확률의 차의 절댓값을 모두 더한 수의 제곱은 상대 엔트로피의 두 배 이하이다. 그래서 상대 엔트로피가 작으면 모든 사건의 확률이 두 분포에서 비슷하다. 두 점 위의 분포로 줄인 뒤 도함수의 부호로 증명한다.
requires: [set, set-operations, subset, function, finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, interval, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, natural-logarithm, laws-of-logarithm, sum-over-a-finite-set, discrete-probability-space, entropy-of-a-finite-distribution, binary-entropy-function, relative-entropy, mutual-information, monotonicity-of-relative-entropy]
proof: full
sources:
  - ref: infotheo-rocq-formalization
    loc: "probability/pinsker.v:238 (pinsker_fun'_le0), 251, 268 (감소와 증가), 296 (pinsker_fun_pos), 444 (Pinsker_2_inequality), 473 (Pinsker_inequality), 525 (Pinsker_inequality_weak)"
    checked: original
    note: "473행이 (2)의 부등식이다. 출처의 로그는 밑이 2 여서 상수가 (2 ln 2) 의 역수로 적혀 있다. 증명은 이 항목과 같은 길이다. 확률의 크기를 견주어 집합을 둘로 나누고 묶은 뒤, 두 점 위의 분포에서 도함수의 부호를 본다. 525행은 제곱근을 씌운 꼴이고, 상수 ln 2 를 1 로 바꾸어 473행보다 약하다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "14절의 식 (14.31)과 각주 270 (p.142)"
    checked: original
    note: "밀도행렬의 상대 엔트로피에 대한 같은 꼴의 부등식이다. 출처는 증명하지 않고 다른 책을 가리킨다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, "지배된다"와 $\operatorname{D}(p \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, 막대 안에 실수가 든 것은 [[absolute-value|절댓값]]이다. $A$는 공집합이 아닌 유한집합이고, $p, q \in \operatorname{PM}(A)$이며 $p$는 $q$로 지배된다고 하자.

1. (차의 합) $A_+ = \{a \in A : q(a) \le p(a)\}$로 두면
   $$
   \begin{aligned}
   &\sum_{a \in A} |p(a) - q(a)| \\
   &\quad = 2 \sum_{a \in A_+} \bigl(p(a) - q(a)\bigr)
   \end{aligned}
   $$
   이다.
2. (핀스커 부등식)
   $$
   \Bigl( \sum_{a \in A} |p(a) - q(a)| \Bigr)^2 \le 2 \operatorname{D}(p \,\|\, q)
   $$
   이다. 등호가 성립하는 것은 정확히 $p = q$일 때이다.
3. (사건의 확률) 모든 $G \subseteq A$에서
   $$
   \begin{aligned}
   &\Bigl| \sum_{a \in G} p(a) - \sum_{a \in G} q(a) \Bigr| \\
   &\quad \le \frac{1}{2} \sum_{a \in A} |p(a) - q(a)| \\
   &\quad \le \sqrt{\tfrac{1}{2} \operatorname{D}(p \,\|\, q)}
   \end{aligned}
   $$
   이고, $G = A_+$이면 첫 부등식은 등식이다.
4. (상호정보량) $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이며, $S_0$, $T_0$가 유한집합이고 $X : \Omega \to S_0$, $Y : \Omega \to T_0$가 함수라 하자. $d(x, y) = P(X = x, Y = y) - P(X = x)\,P(Y = y)$로 쓰면
   $$
   \begin{aligned}
   &\Bigl( \sum_{(x, y) \in S_0 \times T_0} |d(x, y)| \Bigr)^2 \\
   &\quad \le 2 \operatorname{I}(X; Y)
   \end{aligned}
   $$
   이다. $\operatorname{I}(X; Y)$는 [[mutual-information|상호정보량]]이다.
:::

:::english
$\operatorname{PM}(A)$, "dominated", $\operatorname{D}(p \,\|\, q)$, sums over finite sets and absolute values are as in the linked entries. Let $A$ be a nonempty finite set and let $p, q \in \operatorname{PM}(A)$ with $p$ dominated by $q$.

1. (Sum of the differences) With $A_+ = \{a \in A : q(a) \le p(a)\}$ we have $\sum_{a \in A} |p(a) - q(a)| = 2 \sum_{a \in A_+} (p(a) - q(a))$.
2. (Pinsker's inequality) $\bigl( \sum_{a \in A} |p(a) - q(a)| \bigr)^2 \le 2 \operatorname{D}(p \,\|\, q)$, with equality exactly when $p = q$.
3. (Probabilities of events) For every $G \subseteq A$, $\bigl| \sum_{a \in G} p(a) - \sum_{a \in G} q(a) \bigr| \le \frac{1}{2} \sum_{a \in A} |p(a) - q(a)| \le \sqrt{\frac{1}{2} \operatorname{D}(p \,\|\, q)}$, and the first inequality is an equality for $G = A_+$.
4. (Mutual information) Let $(\Omega, m)$ be a discrete probability space with probability $P$, let $S_0$, $T_0$ be finite sets, and let $X : \Omega \to S_0$, $Y : \Omega \to T_0$ be functions. With $d(x, y) = P(X = x, Y = y) - P(X = x)\,P(Y = y)$ we have $\bigl( \sum_{(x, y) \in S_0 \times T_0} |d(x, y)| \bigr)^2 \le 2 \operatorname{I}(X; Y)$, where $\operatorname{I}(X; Y)$ is the mutual information.
:::

## 직관

깁스 부등식은 $\operatorname{D}(p \,\|\, q) = 0$이면 $p = q$라고 말합니다. 그렇다면 $\operatorname{D}(p \,\|\, q)$가 $0$은 아니지만 아주 작을 때는 어떨까요? 핀스커 부등식은 이때 $p$와 $q$가 점마다, 나아가 사건마다 가깝다고 답합니다. (3)에 의해 상대 엔트로피가 $0.0002$이면 어떤 사건의 확률도 두 분포에서 $0.01$ 넘게 다르지 않습니다.

거꾸로는 되지 않습니다. 확률이 모두 비슷해도 상대 엔트로피는 클 수 있습니다. $q$가 아주 작은 확률을 준 점에 $p$가 조금 큰 확률을 주면 로그가 커지기 때문입니다.

증명에서는 $A$를 $p$가 큰 쪽 $A_+$와 $q$가 큰 쪽으로 나눕니다. 이렇게 두 묶음으로 묶어도 차의 합은 그대로이고 상대 엔트로피는 줄거나 그대로입니다. 그러므로 두 점 위의 분포에서만 부등식을 확인하면 됩니다.

## 증명

:::idea
[[monotonicity-of-relative-entropy|상대 엔트로피의 볼록성과 단조성]]의 (1)로 두 점 위의 분포로 줄인다. 두 점의 경우는 $q$ 쪽의 확률 $y$를 변수로 보고 도함수의 부호를 본다.
:::

:::hint
$0 < y < 1$이면 $y(1 - y) \le 1/4$이다. 두 점의 경우의 도함수에서 이 부등식이 쓰이는 곳을 찾아보라.
:::

:::proof
**(1)의 증명.** $x = \sum_{a \in A_+} p(a)$, $y = \sum_{a \in A_+} q(a)$로 두자. $A - A_+$에서 $p(a) < q(a)$이므로
$$
\begin{aligned}
&\sum_{a \in A} |p(a) - q(a)| = (x - y) \\
&\quad + \bigl((1 - y) - (1 - x)\bigr) \\
&\quad = 2(x - y)
\end{aligned}
$$
이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)).

**두 점의 경우.** $0 \le x \le 1$, $0 \le y \le 1$이고, $\{0, 1\}$ 위의 두 분포를 $\mu(1) = x$, $\mu(0) = 1 - x$, $\nu(1) = y$, $\nu(0) = 1 - y$로 정하자. $\mu$가 $\nu$로 지배된다고 하면
$$
2(x - y)^2 \le \operatorname{D}(\mu \,\|\, \nu)
\quad (*)
$$
이고, 등호는 $x = y$일 때만 성립한다는 것을 보인다. $x = y$이면 양쪽이 $0$이므로 $x \ne y$라 하고 순부등식을 보이면 된다.

*$0 < x < 1$일 때.* 지배되므로 $0 < y < 1$이다. $t \in (0, 1)$에서
$$
\begin{aligned}
&w(t) = x(\ln x - \ln t) \\
&\quad + (1 - x)\bigl(\ln(1 - x) - \ln(1 - t)\bigr) \\
&\quad - 2(x - t)^2
\end{aligned}
$$
로 두면 $w(x) = 0$이고, [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $w(y) = \operatorname{D}(\mu \,\|\, \nu) - 2(x - y)^2$이다. [[natural-logarithm|자연로그]]의 (2)와 [[derivative-rules|미분의 법칙]], [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
w'(t) &= -\frac{x}{t} + \frac{1 - x}{1 - t} + 4(x - t) \\
&= (t - x) \Bigl( \frac{1}{t(1 - t)} - 4 \Bigr) \\
&= (t - x)\,\frac{(1 - 2t)^2}{t(1 - t)}
\end{aligned}
$$
이다. 그러므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $w$는 $[x, 1)$에서 단조증가이고 $(0, x]$에서 단조감소이며, 어느 쪽이든 $w(y) \ge w(x) = 0$이다. $w(y) = 0$이면 $x$와 $y$ 사이에서 $w$는 단조이고 양 끝의 값이 같으므로 상수이고, 그 사이의 모든 $t$에서 $w'(t) = 0$이다. 그러나 $x$와 $y$ 사이에서 $w'(t) = 0$이 되는 $t$는 많아야 $1/2$ 하나이다. 따라서 $w(y) > 0$이다.

*$x = 1$일 때.* 지배되므로 $y > 0$이고, $x \ne y$이므로 $y < 1$이다. $\operatorname{D}(\mu \,\|\, \nu) = -\ln y$이다. $t \in (0, 1]$에서 $w_1(t) = -\ln t - 2(1 - t)^2$로 두면 $w_1(1) = 0$이고
$$
\begin{aligned}
w_1'(t) &= -\frac{1}{t} + 4(1 - t) \\
&= -\frac{(1 - 2t)^2}{t}
\end{aligned}
$$
이다. $w_1$은 단조감소이고, 앞과 같은 까닭으로 $w_1(y) > w_1(1) = 0$이다.

*$x = 0$일 때.* $\{0, 1\}$의 두 점을 맞바꾸면 $x$, $y$가 $1 - x$, $1 - y$로 바뀌어 $x = 1$인 경우가 된다. $(x - y)^2$은 바뀌지 않고, $\operatorname{D}(\mu \,\|\, \nu)$도 상대 엔트로피와 깁스 부등식의 (4)의 (ii)에 의해 바뀌지 않는다.

**(2)의 증명.** $x$, $y$를 (1)의 증명의 것으로 두자. $A_+$에서 $1$, $A - A_+$에서 $0$인 함수 $A \to \{0, 1\}$로 $p$와 $q$를 묶으면 두 점의 경우의 $\mu$와 $\nu$가 된다. 상대 엔트로피의 볼록성과 단조성의 (1)에 의해 $\mu$는 $\nu$로 지배되고 $\operatorname{D}(\mu \,\|\, \nu) \le \operatorname{D}(p \,\|\, q)$이다. (1)과 $(*)$에 의해
$$
\begin{aligned}
&\Bigl( \sum_{a \in A} |p(a) - q(a)| \Bigr)^2 \\
&\quad = 4(x - y)^2 \\
&\quad \le 2\operatorname{D}(\mu \,\|\, \nu) \le 2\operatorname{D}(p \,\|\, q)
\end{aligned}
$$
이다. $p = q$이면 양 끝이 $0$이다. 거꾸로 양 끝이 같으면 $(*)$가 등식이므로 $x = y$이고, 왼쪽이 $0$이어서 모든 $a$에서 $p(a) = q(a)$이다.

**(3)의 증명.** $G - A_+$에서 $p(a) - q(a) < 0$이고 $A_+$에서 $p(a) - q(a) \ge 0$이므로
$$
\begin{aligned}
&\sum_{a \in G} \bigl(p(a) - q(a)\bigr) \\
&\quad \le \sum_{a \in G \cap A_+} \bigl(p(a) - q(a)\bigr) \\
&\quad \le x - y
\end{aligned}
$$
이다. $A - G$에 같은 부등식을 쓰면, 두 집합 위의 차의 합을 더한 것이 $0$이므로 $-\sum_{a \in G} (p(a) - q(a)) \le x - y$이다. 그러므로 절댓값은 $x - y$ 이하이고, 이것은 (1)에 의해 첫 부등식이다. $G = A_+$이면 왼쪽이 $x - y$이다. 둘째 부등식은 (2)를 $4$로 나누고 [[square-root-exists|제곱근]]을 씌운 것이다($0$ 이상인 수의 제곱의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)이다).

**(4)의 증명.** 상호정보량의 (1)에 의해 $r(x, y) = P(X = x, Y = y)$는 $s(x, y) = P(X = x)\,P(Y = y)$로 지배되고 $\operatorname{I}(X; Y) = \operatorname{D}(r \,\|\, s)$이다. (2)를 $r$와 $s$에 쓴다.
:::

## 예시와 반례

:::example[조금 치우친 동전]
$A = \{0, 1\}$에서 $p = (3/5, 2/5)$, $q = (1/2, 1/2)$이라 합시다. 차의 합은 $1/10 + 1/10 = 1/5$이고 그 제곱은 $0.04$입니다. $2\operatorname{D}(p \,\|\, q) = 2(\ln 2 - \operatorname{h}(2/5)) \approx 0.0403$입니다. 두 수가 아주 가깝습니다. 여기서 $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]입니다.
:::

:::example[한 점에 몰린 분포]
$p = (1, 0)$, $q = (1/2, 1/2)$이면 차의 합은 $1$이고 $2\operatorname{D}(p \,\|\, q) = 2\ln 2 \approx 1.3863$입니다. 앞의 예보다 두 변이 더 벌어져 있습니다.
:::

:::counterexample[확률은 비슷하지만 상대 엔트로피가 큰 경우]
$p = (9/10, 1/10)$이고 $q = (1 - \delta, \delta)$라 합시다($0 < \delta < 1/10$). 차의 합은 늘 $1/5$보다 작습니다. 그러나
$$
\begin{aligned}
&\operatorname{D}(p \,\|\, q) = \tfrac{9}{10} \ln \frac{9/10}{1 - \delta} \\
&\quad + \tfrac{1}{10} \ln \frac{1/10}{\delta}
\end{aligned}
$$
이고, $\delta = \exp(-100)$이면 이 값은 약 $9.67$입니다. $\delta$를 더 작게 하면 얼마든지 커집니다. 차의 합으로 상대 엔트로피를 위에서 누르는 부등식은 $q$에 대한 다른 가정 없이는 얻을 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 $p$와 $q$를 바꾼 부등식도 성립하는가?]
$q$가 $p$로 지배되면 성립합니다. 왼쪽은 바꾸어도 같으므로, 두 분포가 서로를 지배하면 왼쪽은 $2\operatorname{D}(p \,\|\, q)$와 $2\operatorname{D}(q \,\|\, p)$ 가운데 작은 것 이하입니다.
:::

:::check[$\operatorname{I}(X; Y)$가 아주 작으면 (4)는 무엇을 말하는가?]
모든 $(x, y)$에서 $P(X = x, Y = y)$가 $P(X = x)\,P(Y = y)$에 가깝다는 것, 곧 $X$와 $Y$가 독립에 가깝다는 것입니다. $\operatorname{I}(X; Y) = 0$이면 모든 차가 $0$이므로 정확히 독립입니다.
:::
