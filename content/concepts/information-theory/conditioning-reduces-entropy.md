---
title: 조건을 걸면 엔트로피는 커지지 않는다
title_en: Conditioning Does Not Increase Entropy
aliases: [엔트로피의 준가법성, 조건부 엔트로피와 엔트로피의 비교, conditioning reduces entropy, subadditivity of entropy, independence bound on entropy]
kind: theorem
field: information-theory
msc: ["94A17"]
level: undergrad
summary: 다른 함수의 값이 주어졌을 때의 조건부 엔트로피는 원래의 엔트로피 이하이고, 결합 엔트로피는 엔트로피의 합 이하이다. 두 부등식 모두 독립일 때만 등호가 된다. 함수가 여럿일 때의 등호 조건은 쌍마다 독립이 아니라 서로 독립이다.
requires: [set, function, finite-set, finite-product-of-reals, mathematical-induction, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, sum-over-a-finite-set, discrete-probability-space, conditional-probability, random-variable-and-its-distribution, joint-distribution, independent-random-variables, entropy-of-a-finite-distribution, joint-and-conditional-entropy, chain-rule-for-entropy, mutual-information]
proof: full
sources:
  - ref: galvin-entropy-and-counting
    loc: "2.4절 Property 2.7 (p.5); 2.7절 Property 2.11 과 그 증명 (p.8); 2.8절의 첫 문단 (p.8)"
    checked: original
    note: "(1)의 부등식이 Property 2.11 의 첫 부등식, (3)의 부등식이 Property 2.7 이다. 출처는 첫 부등식을 옌센 부등식으로 직접 증명하고, 준가법성을 연쇄 법칙과 조건 떼기에서 얻는다. 이 항목은 상호정보량이 0 이상이라는 것에서 (1)과 (2)를 얻고, (3)은 등호 조건을 함께 보이려고 함수의 개수에 대한 귀납으로 증명한다. 출처의 두 진술에는 등호 조건이 없다."
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.3절 Relative Entropy, 식 (2.25), (2.26)과 그 사이의 문장 (p.7)"
    checked: original
    note: "출처의 (2.26)이 (2)의 부등식이고 이름도 subadditivity 이다. 출처는 상호정보량이 0 이상이라는 것에서 얻는다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:210 (entropy_fdist_rV), 1493 (le_centropy), 1496 (centropy_indep), 1536 (inde_RV_joint_entropyE), 1555 (independence_bound_on_entropy)"
    checked: original
    note: "1493행이 (1), 1555행이 (3)의 부등식이다. 210행은 같은 분포의 n 번 곱의 엔트로피가 한 번의 n 배라는 것으로, (4)에서 서로 독립인 경우이고 예시 '동전을 열 번 던지기'가 쓰는 사실이다. 출처는 1555행 위의 주석에서 독립인 경우의 등호를 아직 증명하지 않은 것으로 적는다."
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:740 (entropy_pair_le_add), 770 (entropy_pair_eq_add), 778 (iIndepFun.entropy_eq_add), 1076 (condEntropy_le_entropy)"
    checked: original
    note: "770행이 등호 조건을 넣은 (2)이고, 778행이 서로 독립이면 (3)의 등호가 성립한다는 방향이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 Lemma 12.9, (12.46), (12.48), Exercise 12.10 (p.119); 1절의 각주 49 (p.14); 14절의 Exercise 14.11 (p.143)"
    checked: original
    note: "출처는 확률공간의 유한 분할로 적는다. (12.46)이 (1)의 부등식, (12.48)이 (2)의 부등식이고, 증명은 옌센 부등식을 쓰라는 힌트와 함께 Exercise 12.10 으로 남긴다. 각주 49 는 (2)를 등호 조건까지 함께 엔트로피를 특징짓는 공리의 하나로 든다. Exercise 14.11 은 밀도행렬의 엔트로피에 대한 (2)와 같은 꼴의 부등식과 등호 조건이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
결합 엔트로피, 조건부 엔트로피는 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 것이고, 두 함수의 독립과 여러 함수의 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. $\operatorname{PM}(A)$와 엔트로피는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다.

$(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다. $S$, $T$는 집합이고 $X : \Omega \to S$, $Y : \Omega \to T$는 값 전체의 집합이 유한집합인 함수이다. $n$은 자연수이고 $W$는 집합이며, $1 \le i \le n$인 정수 $i$마다 $X_i : \Omega \to W$는 값 전체의 집합이 유한집합인 함수이다.

1. (조건을 걸기) $\operatorname{H}(X \mid Y) \le \operatorname{H}(X)$이다. 등호가 성립하는 것은 정확히 $X$와 $Y$가 독립일 때이다.
2. (두 함수의 준가법성) $\operatorname{H}(X, Y) \le \operatorname{H}(X) + \operatorname{H}(Y)$이다. 등호가 성립하는 것은 정확히 $X$와 $Y$가 독립일 때이다.
3. (여러 함수의 준가법성)
   $$
   \operatorname{H}(X_1, \dots, X_n) \le \sum_{i=1}^{n} \operatorname{H}(X_i)
   $$
   이다. 등호가 성립하는 것은 정확히 $X_1, \dots, X_n$이 서로 독립일 때이다.
4. (독립이고 같은 분포) $A$가 $W$의 공집합이 아닌 유한 부분집합이고 $p \in \operatorname{PM}(A)$이며 모든 $X_i$가 $(A, p)$를 따르면 $\operatorname{H}(X_1, \dots, X_n) \le n \operatorname{H}(p)$이다. 등호가 성립하는 것은 정확히 $X_1, \dots, X_n$이 서로 독립일 때이다.
:::

:::english
Joint and conditional entropy, the independence of two functions and the mutual independence of several functions, $\operatorname{PM}(A)$ and entropy are as in the linked entries.

$(\Omega, m)$ is a discrete probability space with probability $P$. $S$, $T$ are sets, and $X : \Omega \to S$, $Y : \Omega \to T$ are functions with finite sets of values. $n$ is a natural number, $W$ is a set, and for each integer $i$ with $1 \le i \le n$, $X_i : \Omega \to W$ is a function with a finite set of values.

1. (Conditioning) $\operatorname{H}(X \mid Y) \le \operatorname{H}(X)$, with equality exactly when $X$ and $Y$ are independent.
2. (Subadditivity for two functions) $\operatorname{H}(X, Y) \le \operatorname{H}(X) + \operatorname{H}(Y)$, with equality exactly when $X$ and $Y$ are independent.
3. (Subadditivity for several functions) $\operatorname{H}(X_1, \dots, X_n) \le \sum_{i=1}^{n} \operatorname{H}(X_i)$, with equality exactly when $X_1, \dots, X_n$ are mutually independent.
4. (Independent and identically distributed) If $A$ is a nonempty finite subset of $W$, $p \in \operatorname{PM}(A)$, and every $X_i$ follows $(A, p)$, then $\operatorname{H}(X_1, \dots, X_n) \le n \operatorname{H}(p)$, with equality exactly when $X_1, \dots, X_n$ are mutually independent.
:::

## 직관

$Y$를 알게 된 사람은 $X$에 대해 평균적으로 더 불확실해지지 않습니다. 들은 소식을 무시하는 것도 언제나 할 수 있는 일이기 때문입니다. "평균적으로"라는 말은 뺄 수 없습니다. 어떤 $y$ 하나를 들었을 때의 $\operatorname{H}(X \mid Y = y)$는 $\operatorname{H}(X)$보다 클 수 있습니다. [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 반례가 그런 경우입니다.

여러 함수를 함께 볼 때의 불확실함은 하나씩 따로 본 것을 더한 것 이하입니다. 함수들 사이에 관계가 있으면 하나를 아는 것이 다른 것을 짐작하는 데 도움이 되고, 그만큼 합에서 겹쳐 센 것이 생깁니다. 겹친 것이 전혀 없는 경우가 서로 독립입니다. 둘씩 보아 관계가 없는 것으로는 모자랍니다.

## 증명

:::idea
(1)과 (2)는 상호정보량이 $0$ 이상이고 독립일 때만 $0$이라는 것을 옮겨 적은 것이다. (3)은 앞의 $n - 1$개를 한 함수로 묶어 (2)를 쓰는 귀납이다.
:::

:::hint
(3)의 등호가 성립하면 귀납의 두 부등식이 모두 등식이어야 한다. 그 두 등식은 각각 무엇이 독립이라는 말인가?
:::

:::proof
**(1), (2)의 증명.** [[mutual-information|상호정보량]]의 정의와 (3)에 의해
$$
\begin{aligned}
&\operatorname{H}(X) - \operatorname{H}(X \mid Y) = \operatorname{I}(X; Y), \\
&\operatorname{H}(X) + \operatorname{H}(Y) - \operatorname{H}(X, Y) \\
&\quad = \operatorname{I}(X; Y)
\end{aligned}
$$
이다. 같은 항목의 (2)에 의해 $\operatorname{I}(X; Y)$는 $0$ 이상이고, $0$인 것은 정확히 $X$와 $Y$가 독립일 때이다.

**(3)의 증명.** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 증명한다. $n = 1$이면 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 (8)의 (ii)에 의해 등호가 성립하고, [[independent-random-variables|독립인 확률변수]]의 (1)의 (iii)에 의해 $X_1$은 서로 독립이다.

$n \ge 2$라 하고 $X_1, \dots, X_{n-1}$의 결합 함수를 $\vec{Y}$라 하자. $\{1, \dots, n\} = \{1, \dots, n-1\} \cup \{n\}$이므로 같은 (8)의 (ii)에 의해 $\operatorname{H}(X_1, \dots, X_n) = \operatorname{H}(\vec{Y}, X_n)$이다(한 원소 $n$으로 묶은 함수를 $X_n$으로 바꾸는 것은 그 항목의 (5)의 (ii)이다). (2)와 귀납 가정에 의해
$$
\begin{aligned}
&\operatorname{H}(X_1, \dots, X_n) \\
&\quad \le \operatorname{H}(X_1, \dots, X_{n-1}) + \operatorname{H}(X_n) \\
&\quad \le \sum_{i=1}^{n-1} \operatorname{H}(X_i) + \operatorname{H}(X_n)
\end{aligned}
$$
이다. 양 끝이 같은 것은 정확히 두 부등식이 모두 등식일 때이고, (2)와 귀납 가정에 의해 이것은 $\vec{Y}$와 $X_n$이 독립이고, 또 $X_1, \dots, X_{n-1}$이 서로 독립이라는 말이다.

이 둘이 성립하면 모든 $x_1, \dots, x_n \in W$에서, 결합분포의 정의와 [[joint-distribution|결합분포와 주변분포]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
&P(X_1 = x_1, \dots, X_n = x_n) \\
&= P(X_1 = x_1, \dots, X_{n-1} = x_{n-1}) \\
&\qquad \cdot P(X_n = x_n) \\
&= P(X_1 = x_1) \cdots P(X_n = x_n)
\end{aligned}
$$
이므로 $X_1, \dots, X_n$은 서로 독립이다. 거꾸로 $X_1, \dots, X_n$이 서로 독립이면, [[independent-random-variables|독립인 확률변수]]의 (5)에 의해 $\vec{Y}$와 $X_n$이 독립이고, 그 항목의 (4)의 (i)에 의해 $X_1, \dots, X_{n-1}$이 서로 독립이다.

**(4)의 증명.** [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (3)의 (i)에 의해 모든 $i$에서 $\operatorname{H}(X_i) = \operatorname{H}(p)$이다. (3)에 넣는다.
:::

## 예시와 반례

:::example[동전을 열 번 던지기]
앞면의 확률이 $1/4$인 동전을 서로 독립으로 열 번 던진 결과를 $X_1, \dots, X_{10}$이라 하면 (4)에 의해 결합 엔트로피는 한 번 던진 것의 $10$배입니다. 한 번의 엔트로피는 $2\ln 2 - \frac{3}{4}\ln 3 \approx 0.5623$이므로 약 $5.623$입니다. 결과의 열은 $2^{10}$개이고 모두 같은 확률이라면 $10\ln 2 \approx 6.931$이었을 것입니다.
:::

:::example[같은 동전을 두 번 적기]
$X$가 공정한 동전의 결과이고 $Y = X$이면 $\operatorname{H}(X, Y) = \ln 2$이고 $\operatorname{H}(X) + \operatorname{H}(Y) = 2\ln 2$입니다. 둘째 적은 것은 새로운 것을 하나도 더하지 않습니다.
:::

:::counterexample[쌍마다 독립이지만 등호가 아닌 경우]
$X_1$, $X_2$가 독립이고 각각 $0$, $1$을 반반으로 가지며, $X_3$은 $X_1 + X_2$가 짝수이면 $0$, 홀수이면 $1$이라 합시다. 어느 둘을 골라도 네 가지 값의 쌍이 $1/4$씩이므로 쌍마다 독립입니다. 그러나 앞의 둘이 셋째를 정하므로
$$
\operatorname{H}(X_1, X_2, X_3) = 2\ln 2
$$
이고 세 엔트로피의 합 $3\ln 2$보다 작습니다. (3)의 등호 조건은 서로 독립이고, 쌍마다 독립으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$Y$가 상수이면 (1)은 등식인가?]
그렇습니다. 상수인 함수는 어떤 함수와도 독립입니다. $Y = c$이면 $P(X = x, Y = c) = P(X = x)$이고 $P(Y = c) = 1$이기 때문입니다.
:::

:::check[$\operatorname{H}(X \mid Y) = \operatorname{H}(X)$이면 $\operatorname{H}(Y \mid X) = \operatorname{H}(Y)$인가?]
그렇습니다. (1)에 의해 첫 등식은 $X$와 $Y$가 독립이라는 말이고, 독립은 두 함수에 대하여 대칭이므로 둘째 등식도 성립합니다.
:::
