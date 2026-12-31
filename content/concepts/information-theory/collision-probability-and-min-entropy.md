---
title: 충돌 확률과 최소 엔트로피
title_en: Collision Probability and Min-Entropy
aliases: [충돌 확률, 최소 엔트로피, 민엔트로피, 맞힐 확률, collision probability, min-entropy, guessing probability]
kind: definition
field: information-theory
msc: ["94A17", "94A60"]
level: undergrad
summary: 무작위 원소가 얼마나 맞히기 어려운지를 두 수로 잰다. 독립으로 두 번 뽑은 값이 같을 확률이 충돌 확률이고, 가장 큰 확률의 로그에 음의 부호를 붙인 것이 최소 엔트로피이다. 두 수와 섀넌의 엔트로피를 견주고, 독립인 것을 묶거나 함수를 씌울 때 어떻게 바뀌는지 증명한다.
requires: [symmetric-encryption-scheme, random-variable-and-its-distribution, joint-distribution, independent-random-variables, uniform-distribution, sum-over-a-finite-set, properties-of-probability, entropy-of-a-finite-distribution, bounds-of-entropy, natural-logarithm, laws-of-logarithm, cauchy-schwarz-inequality, square-root-exists]
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_08_hash_functions_part2.md:150–153, 175–178, 184, 199–208"
    checked: original
    note: "출처는 최소 엔트로피를 정의하고 섀넌의 엔트로피보다 크지 않으며 균등한 분포에서 같다고 증명 없이 적는다. 충돌 확률은 다른 증명 안에서 두 표본이 같을 확률로 쓰고, 값마다의 확률이 2^(−2n) 이하이면 충돌 확률도 그렇다는 것을 쓴다. 이것은 (2)의 가운데 부등식이다. 예 '글자가 모자란 열쇠'는 고른 단어의 글자 하나를 알면 엔트로피가 1 줄어든다는 150–153줄의 예와 겹친다. (2)–(5)의 부등식과 등호의 조건은 정의에서 바로 증명한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
무작위 원소는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이다. $X$가 집합 $A$의 무작위 원소일 때 $P(X = x) > 0$인 $x \in A$의 집합을 $\operatorname{supp} X$로 쓴다. 이것은 공집합이 아닌 유한집합이다. 양수 $x$에 대하여 $\log_2 x = \ln x/\ln 2$이고, $\ln$은 [[natural-logarithm|자연로그]]이다.

**충돌 확률과 최소 엔트로피.**
$$
\begin{aligned}
\operatorname{cp}(X) &= \sum_{x \in \operatorname{supp} X} P(X = x)^2, \\
\operatorname{p}_{\max}(X) &= \max_{x \in \operatorname{supp} X} P(X = x), \\
\operatorname{H}_\infty(X) &= -\log_2 \operatorname{p}_{\max}(X)
\end{aligned}
$$
로 정의한다. $\operatorname{cp}(X)$를 $X$의 **충돌 확률**(collision probability), $\operatorname{H}_\infty(X)$를 **최소 엔트로피**(min-entropy)라 한다. 세 수는 $X$의 분포로만 정해진다.

다음이 성립한다. $\operatorname{H}(X)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]이며 자연로그로 정의된 것이다.

1. (두 번 뽑기) $X$와 $X'$이 독립이고 같은 분포를 가지면 $\operatorname{cp}(X) = P(X = X')$이다.
2. (두 수의 비교)
   $$
   \begin{aligned}
   \frac{1}{|\operatorname{supp} X|} &\le \operatorname{cp}(X) \\
   &\le \operatorname{p}_{\max}(X) \\
   &\le \sqrt{\operatorname{cp}(X)}
   \end{aligned}
   $$
   이다. 첫째 부등식의 등호가 성립하는 것은 정확히 $X$가 $\operatorname{supp} X$에서 균등할 때이고, 둘째 부등식의 등호도 그렇다.
3. (엔트로피와의 비교)
   $$
   \begin{aligned}
   0 \le \operatorname{H}_\infty(X) &\le \frac{\operatorname{H}(X)}{\ln 2} \\
   &\le \log_2 |\operatorname{supp} X|
   \end{aligned}
   $$
   이다. $X$가 $\operatorname{supp} X$에서 균등하면 뒤의 두 부등식이 모두 등식이다. 특히 $X$가 $\{0, 1\}^n$에서 균등하면 $\operatorname{H}_\infty(X) = n$이다.
4. (독립인 것을 묶기) $X$와 $Y$가 독립이면 $\operatorname{cp}((X, Y)) = \operatorname{cp}(X)\operatorname{cp}(Y)$, $\operatorname{p}_{\max}((X, Y)) = \operatorname{p}_{\max}(X)\operatorname{p}_{\max}(Y)$이고 $\operatorname{H}_\infty((X, Y)) = \operatorname{H}_\infty(X) + \operatorname{H}_\infty(Y)$이다.
5. (함수를 씌우기) $f$가 $A$에서 정의된 함수이면 $\operatorname{cp}(f(X)) \ge \operatorname{cp}(X)$, $\operatorname{p}_{\max}(f(X)) \ge \operatorname{p}_{\max}(X)$이고 $\operatorname{H}_\infty(f(X)) \le \operatorname{H}_\infty(X)$이다. $f$가 $\operatorname{supp} X$에서 단사이면 세 곳에서 모두 등호가 성립한다.
:::

:::english
For a random element $X$ of a set $A$, write $\operatorname{supp} X$ for the set of $x \in A$ with $P(X = x) > 0$; it is a nonempty finite set. For positive $x$ put $\log_2 x = \ln x/\ln 2$.

**Collision probability and min-entropy.** Define $\operatorname{cp}(X) = \sum_{x \in \operatorname{supp} X} P(X = x)^2$, $\operatorname{p}_{\max}(X) = \max_{x \in \operatorname{supp} X} P(X = x)$ and $\operatorname{H}_\infty(X) = -\log_2 \operatorname{p}_{\max}(X)$. The number $\operatorname{cp}(X)$ is called the **collision probability** and $\operatorname{H}_\infty(X)$ the **min-entropy** of $X$. All three are determined by the distribution of $X$.

The following hold, where $\operatorname{H}(X)$ is the entropy defined with the natural logarithm.

1. (Drawing twice) If $X$ and $X'$ are independent with the same distribution, then $\operatorname{cp}(X) = P(X = X')$.
2. (Comparison of the two numbers) $\frac{1}{|\operatorname{supp} X|} \le \operatorname{cp}(X) \le \operatorname{p}_{\max}(X) \le \sqrt{\operatorname{cp}(X)}$. Equality holds in the first inequality if and only if $X$ is uniform on $\operatorname{supp} X$, and the same is true of the second.
3. (Comparison with entropy) $0 \le \operatorname{H}_\infty(X) \le \frac{\operatorname{H}(X)}{\ln 2} \le \log_2 |\operatorname{supp} X|$. If $X$ is uniform on $\operatorname{supp} X$, the last two inequalities are equalities. In particular $\operatorname{H}_\infty(X) = n$ if $X$ is uniform on $\{0, 1\}^n$.
4. (Joining independent elements) If $X$ and $Y$ are independent, then $\operatorname{cp}((X, Y)) = \operatorname{cp}(X)\operatorname{cp}(Y)$, $\operatorname{p}_{\max}((X, Y)) = \operatorname{p}_{\max}(X)\operatorname{p}_{\max}(Y)$ and $\operatorname{H}_\infty((X, Y)) = \operatorname{H}_\infty(X) + \operatorname{H}_\infty(Y)$.
5. (Applying a function) If $f$ is a function defined on $A$, then $\operatorname{cp}(f(X)) \ge \operatorname{cp}(X)$, $\operatorname{p}_{\max}(f(X)) \ge \operatorname{p}_{\max}(X)$ and $\operatorname{H}_\infty(f(X)) \le \operatorname{H}_\infty(X)$. If $f$ is injective on $\operatorname{supp} X$, equality holds in all three.
:::

## 직관

누군가의 비밀번호를 한 번에 맞혀야 한다면 가장 흔한 비밀번호를 대는 것이 가장 좋습니다. 그때 맞힐 확률이 $\operatorname{p}_{\max}$이고, 최소 엔트로피는 그것을 동전의 개수로 바꾸어 적은 것입니다. $\operatorname{H}_\infty(X) = 20$이라는 말은 가장 잘 맞히는 사람도 동전 스무 개를 모두 맞히는 만큼밖에 운이 좋을 수 없다는 뜻입니다.

섀넌의 엔트로피는 평균을 재므로 암호에는 알맞지 않을 때가 있습니다. 절반의 사람이 같은 비밀번호를 쓰고 나머지가 아주 제각각이라면 평균은 크지만, 공격자는 절반의 확률로 단번에 들어갑니다. 최소 엔트로피는 이 가장 나쁜 경우를 봅니다.

충돌 확률은 두 사람의 비밀번호가 같을 확률입니다. 제곱의 합이라 계산하기 좋아서 증명에서는 이 수를 쓰고, (2)로 $\operatorname{p}_{\max}$와 잇습니다. 함수를 씌우면 서로 다르던 값이 합쳐지기만 하므로 맞히기가 쉬워질 뿐 어려워지지 않습니다. (5)가 그 말입니다. 계산으로 난수를 늘릴 수 없다는 뜻이기도 합니다.

## 성질의 증명

:::proof
$p(x) = P(X = x)$, $A_0 = \operatorname{supp} X$로 쓴다. $\sum_{x \in A_0} p(x) = 1$이다.

**(1)** 독립이므로 $P(X = X') = \sum_{x \in A_0} P(X = x, X' = x) = \sum_{x \in A_0} p(x)^2$이다.

**(2)** $N = |A_0|$이라 하자. $\sum_{x \in A_0}(p(x) - 1/N)^2 = \operatorname{cp}(X) - 2/N + 1/N = \operatorname{cp}(X) - 1/N$이다. 왼쪽은 $0$ 이상이고, $0$인 것은 정확히 모든 $x \in A_0$에서 $p(x) = 1/N$일 때이다. 다음으로 $\operatorname{cp}(X) = \sum p(x) \cdot p(x) \le \operatorname{p}_{\max}(X) \sum p(x) = \operatorname{p}_{\max}(X)$이고, $p(x) > 0$이므로 등호는 모든 $x \in A_0$에서 $p(x) = \operatorname{p}_{\max}(X)$일 때, 곧 균등할 때이다. 끝으로 $\operatorname{p}_{\max}(X)^2$은 $\operatorname{cp}(X)$의 한 항이고 다른 항은 양수이므로 $\operatorname{p}_{\max}(X)^2 \le \operatorname{cp}(X)$이다.

**(3)** $0 < \operatorname{p}_{\max}(X) \le 1$이므로 $\operatorname{H}_\infty(X) \ge 0$이다. [[bounds-of-entropy|엔트로피의 한계]]의 (4)를 $M = \operatorname{p}_{\max}(X)$로 쓰면 $-\ln \operatorname{p}_{\max}(X) \le \operatorname{H}(X)$이고, (3)에 의해 $\operatorname{H}(X) \le \ln |A_0|$이다. $\ln 2 > 0$으로 나눈다. 균등하면 $\operatorname{p}_{\max}(X) = 1/|A_0|$이므로 양 끝이 같다. $\{0, 1\}^n$에서 균등하면 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\log_2 2^n = n$이다.

**(4)** $P(X = x, Y = y) = P(X = x)P(Y = y)$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (8)에 의해 제곱의 합은 두 합의 곱이다. 가장 큰 값도 두 가장 큰 값의 곱이고, 로그의 성질의 (1)로 최소 엔트로피의 식을 얻는다.

**(5)** $y$에 대하여 $P(f(X) = y) = \sum_{x \in A_0, f(x) = y} p(x)$이다. $p(x) > 0$이므로 $f(x) = y$인 각 $x \in A_0$에서 $P(f(X) = y) \ge p(x)$이고, 가장 큰 $p(x)$를 갖는 $x$를 잡으면 둘째 부등식이다. $\ln$이 증가하므로 셋째 부등식이다. 양수의 합의 제곱은 제곱의 합 이상이므로 $P(f(X) = y)^2 \ge \sum_{x \in A_0, f(x) = y} p(x)^2$이고 $y$에 대해 더하면 첫째 부등식이다. $f$가 $A_0$에서 단사이면 각 합의 항이 많아야 하나이므로 모두 등호이다.
:::

## 예시와 반례

:::example[기운 동전]
$P(X = 1) = \tfrac{3}{4}$, $P(X = 0) = \tfrac{1}{4}$이면 $\operatorname{cp}(X) = \tfrac{9}{16} + \tfrac{1}{16} = \tfrac{5}{8}$, $\operatorname{p}_{\max}(X) = \tfrac{3}{4}$이고 $\operatorname{H}_\infty(X) = \log_2 \tfrac{4}{3} \approx 0.415$입니다. 이 동전을 독립으로 $100$번 던진 결과의 최소 엔트로피는 (4)에 의해 약 $41.5$입니다. (2)의 부등식은 $\tfrac{1}{2} \le \tfrac{5}{8} \le \tfrac{3}{4} \le \sqrt{5/8} \approx 0.79$입니다.
:::

:::example[글자가 모자란 열쇠]
$\{0, 1\}^{128}$에서 고르게 뽑은 열쇠의 처음 $40$글자가 남에게 알려졌다고 합시다. 알려진 값이 주어졌을 때 열쇠는 $2^{88}$개의 단어에서 균등하므로 그 분포의 최소 엔트로피는 $88$입니다.
:::

:::counterexample[엔트로피는 크지만 맞히기 쉬운 예]
$X$가 확률 $\tfrac{1}{2}$로 정해진 값 $a$이고, 나머지 확률 $\tfrac{1}{2}$은 다른 값 $2^{100}$개에 고르게 퍼져 있다고 합시다. $\operatorname{H}(X)/\ln 2 = \tfrac{1}{2} \cdot 1 + \tfrac{1}{2} \cdot 101 = 51$이지만 $\operatorname{H}_\infty(X) = 1$입니다. $a$라고 말하면 절반은 맞습니다.
:::

:::counterexample[독립이 아니면 더해지지 않는 예]
$X$가 $\{0, 1\}^n$($n \ge 1$)에서 균등하고 $Y = X$이면 $\operatorname{H}_\infty((X, Y)) = n$입니다. 두 최소 엔트로피의 합은 $2n$입니다. (4)는 독립이 필요합니다.
:::

## 확인 질문

:::check[$\operatorname{H}_\infty(X) = 0$인 것은 언제인가요?]
$\operatorname{p}_{\max}(X) = 1$일 때, 곧 $X$가 확률 $1$로 한 값을 가질 때입니다. 이때 $\operatorname{cp}(X) = 1$이고 엔트로피도 $0$입니다.
:::

:::check[$X$의 값이 $\{0, 1\}^{10}$에 있고 $\operatorname{H}_\infty(X) \ge 9$이면 $X$는 적어도 몇 개의 값을 양의 확률로 갖나요?]
(3)에 의해 $\log_2 |\operatorname{supp} X| \ge 9$이므로 $512$개 이상입니다. 꼭 $512$개이면 모든 값의 확률이 $2^{-9}$ 이하이고 합이 $1$이므로 $X$는 그 $512$개에서 균등합니다.
:::
