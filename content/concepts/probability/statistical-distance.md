---
title: 통계적 거리
title_en: Statistical Distance
aliases: [전변동 거리, 총변동 거리, 두 분포의 거리, 구별 확률, statistical distance, total variation distance, statistical difference]
kind: definition
field: probability
msc: ["60E05", "94A60"]
level: undergrad
summary: 유한 개의 값을 갖는 두 무작위 원소의 분포가 다른 정도를, 값마다의 확률의 차의 절댓값을 더해 반으로 나눈 수로 잰다. 이 수가 한 사건의 확률의 차 가운데 가장 큰 것과 같다는 것, 거리의 성질을 갖는다는 것, 함수를 씌우면 커지지 않는다는 것, 독립인 것을 묶으면 많아야 더해진다는 것을 증명한다.
requires: [symmetric-encryption-scheme, sum-over-a-finite-set, discrete-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, conditional-probability, properties-of-probability, finite-product-of-reals, absolute-value, mathematical-induction]
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_12_lattices.md:369–372, #Leftoverhashlem 의 증명의 Step 2; lec_18_SFE_part2.md:166–171, #productstatisticialdistlem"
    checked: original
    note: "출처는 남은 해시 보조정리의 증명 안에서 두 분포의 통계적 차이를 확률의 차의 절댓값의 합의 반으로 적어 쓴다. 정의는 이것과 같다. (4)는 #productstatisticialdistlem 과 겹친다. 그 보조정리는 1/2 을 곱하지 않은 합으로 모든 자리의 분포가 같은 경우를 적고, 증명은 혼성 논법의 연습으로 남긴다. (1)–(7)의 진술은 이 강의가 쓰는 꼴로 정리한 것이고 증명은 유한 합의 계산만 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
무작위 원소와 고정하기는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. $S$는 집합이고 $X$, $Y$는 $S$의 무작위 원소이다. 두 무작위 원소는 서로 다른 확률공간 위에 있어도 되고, 확률은 모두 $P$로 쓴다.

**통계적 거리.** $A \subseteq S$가 $X$와 $Y$의 값을 모두 포함하는 유한집합일 때
$$
\begin{aligned}
&\operatorname{sd}(X, Y) \\
&= \frac{1}{2}\sum_{x \in A} \bigl|P(X = x) - P(Y = x)\bigr|
\end{aligned}
$$
를 $X$와 $Y$의 **통계적 거리**(statistical distance)라 한다. $A$를 넓혀도 더해지는 항이 $0$이므로 이 수는 $A$에 관계없고, $X$와 $Y$의 분포로만 정해진다.

실수 $c$에 대하여 $c^+ = \max\{c, 0\}$이다. 다음이 성립한다.

1. (사건의 확률의 차)
   $$
   \begin{aligned}
   &\operatorname{sd}(X, Y) \\
   &= \sum_{x \in A} \bigl(P(X = x) \\
   &\qquad\qquad - P(Y = x)\bigr)^+ \\
   &= 1 - \sum_{x \in A} \min\{P(X = x), \\
   &\qquad\qquad P(Y = x)\}
   \end{aligned}
   $$
   이다. 모든 $B \subseteq S$에서 $|P(X \in B) - P(Y \in B)| \le \operatorname{sd}(X, Y)$이고, $B = \{x \in A : P(X = x) > P(Y = x)\}$이면 $P(X \in B) - P(Y \in B) = \operatorname{sd}(X, Y)$이다.
2. (거리의 성질) $0 \le \operatorname{sd}(X, Y) \le 1$이고 $\operatorname{sd}(X, Y) = \operatorname{sd}(Y, X)$이다. $Z$도 $S$의 무작위 원소이면 $\operatorname{sd}(X, Z) \le \operatorname{sd}(X, Y) + \operatorname{sd}(Y, Z)$이다. $\operatorname{sd}(X, Y) = 0$인 것은 정확히 $X$와 $Y$가 같은 분포를 가질 때이고, $\operatorname{sd}(X, Y) = 1$인 것은 정확히 $P(X = x) > 0$이고 $P(Y = x) > 0$인 $x \in S$가 없을 때이다.
3. (함수를 씌우기) $V$, $T$가 집합이라 하자.
   - (i) $f : S \to T$가 함수이면 $\operatorname{sd}(f(X), f(Y)) \le \operatorname{sd}(X, Y)$이다. $f$가 단사이면 등호가 성립한다.
   - (ii) $R$, $R'$이 같은 분포를 갖는 $V$의 무작위 원소이고 $R$는 $X$와, $R'$은 $Y$와 독립이면 $\operatorname{sd}((X, R), (Y, R')) = \operatorname{sd}(X, Y)$이다. 따라서 $\varphi : S \times V \to T$가 함수이면 $\operatorname{sd}(\varphi(X, R), \varphi(Y, R')) \le \operatorname{sd}(X, Y)$이다.
4. (독립인 것을 묶기) $n$이 자연수이고 $X_1, \dots, X_n$이 서로 독립, $Y_1, \dots, Y_n$이 서로 독립인 $S$의 무작위 원소이면
   $$
   \begin{aligned}
   &\operatorname{sd}\bigl((X_1, \dots, X_n), (Y_1, \dots, Y_n)\bigr) \\
   &\le \sum_{i=1}^{n} \operatorname{sd}(X_i, Y_i)
   \end{aligned}
   $$
   이다.
5. (나쁜 사건을 빼면 같은 경우) $E$가 $X$의 확률공간의 사건, $E'$이 $Y$의 확률공간의 사건이고 모든 $x \in S$에서 $P(\{X = x\} \cap E) = P(\{Y = x\} \cap E')$이면 $\operatorname{sd}(X, Y) \le 1 - P(E)$이다. 특히 $X$와 $Y$가 한 확률공간 위에 있으면 $\operatorname{sd}(X, Y) \le P(X \ne Y)$이다.
6. (앞부분이 같은 경우) $V$가 집합이고 $R$, $R'$이 같은 분포를 갖는 $V$의 무작위 원소로서 $R$는 $X$와, $R'$은 $Y$와 같은 확률공간 위에 있다고 하자. $P(R = r) > 0$인 $r$마다 $X_r$, $Y_r$를 분포가 차례로 $P(X = x \mid R = r)$, $P(Y = x \mid R' = r)$인 $S$의 무작위 원소라 하면
   $$
   \begin{aligned}
   &\operatorname{sd}\bigl((R, X), (R', Y)\bigr) \\
   &= \sum_{r} P(R = r)\,\operatorname{sd}(X_r, Y_r)
   \end{aligned}
   $$
   이다. 합은 $P(R = r) > 0$인 $r \in V$ 전체에 대한 것이다.
7. (어느 쪽인지 맞히기) $b$가 $\{0, 1\}$에서 균등하고 $X$, $Y$와 독립이며 세 무작위 원소가 한 확률공간 위에 있다고 하자. $b = 0$이면 $Z = X$, $b = 1$이면 $Z = Y$라 하면, 모든 함수 $D : S \to \{0, 1\}$에서
   $$
   P(D(Z) = b) \le \frac{1}{2} + \frac{1}{2}\operatorname{sd}(X, Y)
   $$
   이고, 등호가 성립하는 $D$가 있다. 여기서 "$b$가 $X$, $Y$와 독립"은 $b$와 $X$가 독립이고 $b$와 $Y$가 독립이라는 뜻이다.
:::

:::english
Let $S$ be a set and $X$, $Y$ random elements of $S$, possibly on different probability spaces; all probabilities are written $P$.

**Statistical distance.** If $A \subseteq S$ is a finite set containing all values of $X$ and $Y$, then $\operatorname{sd}(X, Y) = \frac{1}{2}\sum_{x \in A} |P(X = x) - P(Y = x)|$ is called the **statistical distance** of $X$ and $Y$. Enlarging $A$ adds only zero terms, so this number does not depend on $A$, and it is determined by the distributions of $X$ and $Y$.

For real $c$ put $c^+ = \max\{c, 0\}$. The following hold.

1. (Differences of probabilities of events) $\operatorname{sd}(X, Y) = \sum_{x \in A} (P(X = x) - P(Y = x))^+ = 1 - \sum_{x \in A} \min\{P(X = x), P(Y = x)\}$. For every $B \subseteq S$, $|P(X \in B) - P(Y \in B)| \le \operatorname{sd}(X, Y)$, and for $B = \{x \in A : P(X = x) > P(Y = x)\}$ we have $P(X \in B) - P(Y \in B) = \operatorname{sd}(X, Y)$.
2. (Properties of a distance) $0 \le \operatorname{sd}(X, Y) \le 1$ and $\operatorname{sd}(X, Y) = \operatorname{sd}(Y, X)$. If $Z$ is also a random element of $S$, then $\operatorname{sd}(X, Z) \le \operatorname{sd}(X, Y) + \operatorname{sd}(Y, Z)$. We have $\operatorname{sd}(X, Y) = 0$ if and only if $X$ and $Y$ have the same distribution, and $\operatorname{sd}(X, Y) = 1$ if and only if there is no $x \in S$ with $P(X = x) > 0$ and $P(Y = x) > 0$.
3. (Applying functions) Let $V$, $T$ be sets.
   - (i) If $f : S \to T$ is a function, then $\operatorname{sd}(f(X), f(Y)) \le \operatorname{sd}(X, Y)$, with equality if $f$ is injective.
   - (ii) If $R$, $R'$ are random elements of $V$ with the same distribution, $R$ independent of $X$ and $R'$ independent of $Y$, then $\operatorname{sd}((X, R), (Y, R')) = \operatorname{sd}(X, Y)$. Hence $\operatorname{sd}(\varphi(X, R), \varphi(Y, R')) \le \operatorname{sd}(X, Y)$ for every function $\varphi : S \times V \to T$.
4. (Joining independent elements) If $n$ is a natural number and $X_1, \dots, X_n$ are mutually independent and $Y_1, \dots, Y_n$ are mutually independent random elements of $S$, then $\operatorname{sd}((X_1, \dots, X_n), (Y_1, \dots, Y_n)) \le \sum_{i=1}^{n} \operatorname{sd}(X_i, Y_i)$.
5. (Equality outside bad events) If $E$ is an event of the space of $X$ and $E'$ an event of the space of $Y$ with $P(\{X = x\} \cap E) = P(\{Y = x\} \cap E')$ for all $x \in S$, then $\operatorname{sd}(X, Y) \le 1 - P(E)$. In particular, if $X$ and $Y$ are on one probability space, then $\operatorname{sd}(X, Y) \le P(X \ne Y)$.
6. (A common first part) Let $V$ be a set and $R$, $R'$ random elements of $V$ with the same distribution, $R$ on the space of $X$ and $R'$ on the space of $Y$. For $r$ with $P(R = r) > 0$ let $X_r$, $Y_r$ be random elements of $S$ with distributions $P(X = x \mid R = r)$ and $P(Y = x \mid R' = r)$. Then $\operatorname{sd}((R, X), (R', Y)) = \sum_r P(R = r)\,\operatorname{sd}(X_r, Y_r)$, the sum being over all $r \in V$ with $P(R = r) > 0$.
7. (Guessing which one) Let $b$ be uniform on $\{0, 1\}$ and independent of $X$ and of $Y$, all three on one probability space. Put $Z = X$ if $b = 0$ and $Z = Y$ if $b = 1$. Then $P(D(Z) = b) \le \frac{1}{2} + \frac{1}{2}\operatorname{sd}(X, Y)$ for every function $D : S \to \{0, 1\}$, and equality holds for some $D$.
:::

## 직관

두 분포를 막대그래프로 그려 겹쳐 놓습니다. 막대의 넓이의 합은 둘 다 $1$입니다. 겹치지 않는 부분은 첫째 그래프만 솟은 곳과 둘째 그래프만 솟은 곳으로 나뉘고, 전체 넓이가 같으므로 두 부분의 넓이가 같습니다. 통계적 거리는 그 한쪽의 넓이입니다. 정의에 붙은 $\tfrac{1}{2}$은 양쪽을 다 더한 것을 한쪽으로 되돌립니다. 겹친 부분의 넓이가 $1 - \operatorname{sd}(X, Y)$입니다.

이 수가 쓸모 있는 까닭은 (1)과 (7)에 있습니다. 누군가 두 분포 가운데 하나에서 뽑은 값을 보여 주며 어느 쪽인지 맞혀 보라고 합니다. 가장 좋은 방법은 값마다 확률이 더 큰 쪽을 대는 것이고, 그래도 동전 던지기보다 거리의 반만큼만 더 잘 맞힙니다. 거리가 $2^{-50}$이면 아무리 똑똑한 사람도 두 분포를 거의 구별하지 못합니다.

나머지 성질은 이 뜻에서 읽힙니다. 본 값을 가공한다고 새 정보가 생기지 않습니다((3)). 여러 자리에서 조금씩 다르면 전체의 차이는 많아야 그 합입니다((4)). 드물게만 어긋나는 두 과정은 그 드문 일의 확률만큼만 다릅니다((5)).

## 성질의 증명

:::proof
$P(X = x) - P(Y = x)$를 모두 더하면 $0$이므로 양수인 항의 합과 음수인 항의 절댓값의 합이 같고, 각각이 통계적 거리이다. 나머지는 이것과 유한 합의 계산에서 나온다.

$p(x) = P(X = x)$, $q(x) = P(Y = x)$로 쓴다. $\sum_{x \in A} p(x) = \sum_{x \in A} q(x) = 1$이다. "합 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이다.

**(1)** 실수 $c$에서 $|c| = c^+ + (-c)^+$이고 $c = c^+ - (-c)^+$이다. $\sum_{x \in A}(p(x) - q(x)) = 0$이므로 $\sum_{x \in A}(p(x) - q(x))^+ = \sum_{x \in A}(q(x) - p(x))^+$이고, 두 합을 더한 것이 $2\operatorname{sd}(X, Y)$이다. 이것이 첫 등호이다. $(p - q)^+ = p - \min\{p, q\}$이므로 둘째 등호가 성립한다. $B \subseteq S$이면
$$
\begin{aligned}
&P(X \in B) - P(Y \in B) \\
&= \sum_{x \in A \cap B} (p(x) - q(x)) \\
&\le \sum_{x \in A \cap B} (p(x) - q(x))^+ \\
&\le \operatorname{sd}(X, Y)
\end{aligned}
$$
이다. $X$와 $Y$를 바꾸어도 같으므로 절댓값에 관한 부등식이 나온다. $B = \{x \in A : p(x) > q(x)\}$이면 두 부등호가 모두 등호이다.

**(2)** 정의에서 거리는 $0$ 이상이고 대칭이며, (1)의 둘째 식에서 $1$ 이하이다. 세 무작위 원소의 값을 모두 포함하는 유한집합에서 값마다 $|p - r| \le |p - q| + |q - r|$를 더하면 삼각부등식이다. 거리가 $0$이면 $0$ 이상인 항이 모두 $0$이므로 $p = q$이고, 거꾸로도 그렇다. 거리가 $1$인 것은 $\sum_{x \in A} \min\{p(x), q(x)\} = 0$, 곧 모든 $x$에서 $\min\{p(x), q(x)\} = 0$이라는 것과 같다.

**(3)** (i) $B \subseteq T$이면 $\{f(X) \in B\} = \{X \in f^{-1}(B)\}$이므로 (1)에 의해 $P(f(X) \in B) - P(f(Y) \in B) \le \operatorname{sd}(X, Y)$이다. 왼쪽이 $\operatorname{sd}(f(X), f(Y))$가 되는 $B$가 있다. $f$가 단사이면 $P(f(X) = f(x)) = p(x)$이고 $f(Y)$도 그러하므로 정의의 두 합이 같다.

(ii) $\rho(r) = P(R = r) = P(R' = r)$로 쓰면 독립에 의해 $(x, r)$에서의 확률은 $p(x)\rho(r)$와 $q(x)\rho(r)$이다. 합 (8)에 의해
$$
\begin{aligned}
&\frac{1}{2}\sum_{(x, r)} |p(x) - q(x)|\,\rho(r) \\
&= \operatorname{sd}(X, Y) \sum_{r} \rho(r) = \operatorname{sd}(X, Y)
\end{aligned}
$$
이다. 뒷부분은 (i)을 $\varphi$에 쓴 것이다.

**(4)** $p_i$, $q_i$를 $X_i$, $Y_i$의 확률이라 하고, 모든 값을 포함하는 유한집합을 $A$라 하자. $0 \le i \le n$에 대하여 $A$의 원소의 길이 $n$인 열 $(x_1, \dots, x_n)$에서의 값이
$$
\begin{aligned}
h_i = {}&q_1(x_1) \cdots q_i(x_i) \\
&\cdot p_{i+1}(x_{i+1}) \cdots p_n(x_n)
\end{aligned}
$$
인 함수를 보자. 합 (8)을 되풀이해 쓰면 값의 합이 $1$이므로 $h_i$는 확률 질량 함수이다. $h_0$은 $(X_1, \dots, X_n)$의, $h_n$은 $(Y_1, \dots, Y_n)$의 분포이다. $1 \le i \le n$이면 $h_{i-1}$과 $h_i$는 $i$번째 인수만 다르고 나머지 인수의 합은 각각 $1$이므로, $|h_{i-1} - h_i|$의 합의 반은 $\operatorname{sd}(X_i, Y_i)$이다. (2)의 삼각부등식을 되풀이해 쓰면 결론이다.

**(5)** 가정에 의해
$$
\begin{aligned}
p(x) - q(x) &= P(\{X = x\} - E) \\
&\quad - P(\{Y = x\} - E') \\
&\le P(\{X = x\} - E)
\end{aligned}
$$
이고 오른쪽은 $0$ 이상이므로 $(p(x) - q(x))^+$도 그 이하이다. $x \in A$에 대해 더하면 (1)에 의해 $\operatorname{sd}(X, Y) \le 1 - P(E)$이다. 한 확률공간 위에 있으면 $E = E' = \{X = Y\}$로 둔다. 이때 $\{X = x\} \cap E = \{Y = x\} \cap E$이다.

**(6)** $P(R = r) = 0$이면 $(r, x)$에서의 두 확률이 모두 $0$이다. $P(R = r) > 0$이면 두 확률은 $P(R = r)P(X_r = x)$와 $P(R = r)P(Y_r = x)$이다. 차의 절댓값의 반을 $x$에 대해 더하고 $r$에 대해 더한다.

**(7)** $b$가 $X$와 독립이고 $Y$와 독립이므로
$$
\begin{aligned}
&P(D(Z) = b) \\
&= \tfrac{1}{2}P(D(X) = 0) + \tfrac{1}{2}P(D(Y) = 1) \\
&= \tfrac{1}{2} + \tfrac{1}{2}\bigl(P(X \in B) - P(Y \in B)\bigr)
\end{aligned}
$$
이다. 여기서 $B = \{x \in S : D(x) = 0\}$이다. (1)에 의해 이것은 $\tfrac{1}{2} + \tfrac{1}{2}\operatorname{sd}(X, Y)$ 이하이고, (1)의 $B$에서 $0$, 그 밖에서 $1$인 $D$에서 등호가 성립한다.
:::

## 예시와 반례

:::example[기운 동전]
$X$가 $\{0, 1\}$에서 균등하고 $P(Y = 1) = \tfrac{1}{2} + \theta$($0 \le \theta \le \tfrac{1}{2}$)이면 $\operatorname{sd}(X, Y) = \tfrac{1}{2}(\theta + \theta) = \theta$입니다. 한 번 던진 결과를 보고 고른 동전인지 기운 동전인지 맞힐 확률은 많아야 $\tfrac{1}{2} + \tfrac{\theta}{2}$입니다.
:::

:::example[일부만 쓰는 균등 분포]
$A$가 원소 $N$개의 집합이고 $B \subseteq A$의 원소가 $k \ge 1$개라 합시다. $X$가 $A$에서, $Y$가 $B$에서 균등하면 $\min$의 합은 $k \cdot \tfrac{1}{N}$이므로 $\operatorname{sd}(X, Y) = 1 - k/N$입니다. 주사위의 여섯 눈과 짝수 눈만 나오는 주사위의 거리는 $\tfrac{1}{2}$입니다.
:::

:::counterexample[독립이 아닌 것을 묶기]
$X_1$, $X_2$가 $\{0, 1\}$에서 독립이고 균등하며, $Y_1$이 $\{0, 1\}$에서 균등하고 $Y_2 = Y_1$이라 합시다. 자리마다 보면 $\operatorname{sd}(X_1, Y_1) = \operatorname{sd}(X_2, Y_2) = 0$입니다. 그런데 $(Y_1, Y_2)$는 $(0, 0)$과 $(1, 1)$에만 확률 $\tfrac{1}{2}$씩 가지므로 $(X_1, X_2)$와의 거리는 $1 - 2 \cdot \tfrac{1}{4} = \tfrac{1}{2}$입니다. (4)는 서로 독립이라는 가정 없이는 성립하지 않습니다.
:::

:::counterexample[값마다의 차가 작아도 거리는 큰 예]
$N$이 자연수이고 $X$가 $\{1, \dots, 2N\}$에서, $Y$가 $\{1, \dots, N\}$에서 균등하면 값 하나에서 확률의 차는 어디서나 $\tfrac{1}{2N}$입니다. $N$이 크면 아주 작지만 거리는 언제나 $\tfrac{1}{2}$입니다. 값마다의 차가 아니라 그 합을 보아야 합니다.
:::

## 확인 질문

:::check[$X$가 $1, 2, 3$에서 확률 $\tfrac{1}{2}, \tfrac{1}{3}, \tfrac{1}{6}$을, $Y$가 확률 $\tfrac{1}{6}, \tfrac{1}{3}, \tfrac{1}{2}$을 가질 때 거리는 얼마이고, 가장 잘 구별하는 사건은 무엇인가요?]
$\tfrac{1}{2}(\tfrac{1}{3} + 0 + \tfrac{1}{3}) = \tfrac{1}{3}$입니다. $X$의 확률이 더 큰 값은 $1$뿐이므로 $B = \{1\}$에서 $P(X \in B) - P(Y \in B) = \tfrac{1}{3}$입니다. $B = \{1, 2\}$에서도 차가 $\tfrac{5}{6} - \tfrac{1}{2} = \tfrac{1}{3}$으로 같습니다.
:::

:::check[(5)의 부등식 $\operatorname{sd}(X, Y) \le P(X \ne Y)$에서 등호가 성립하지 않는 예가 있나요?]
있습니다. $X$가 $\{0, 1\}$에서 균등하고 $Y = 1 - X$이면 $Y$도 균등하므로 거리는 $0$이지만 $P(X \ne Y) = 1$입니다. 거리는 두 분포로만 정해지고, 오른쪽은 두 무작위 원소가 함께 어떻게 놓였는지에 따라 달라집니다.
:::
