---
title: 파노 부등식
title_en: Fano's Inequality
aliases: [파노의 부등식, 틀릴 확률과 조건부 엔트로피, Fano's inequality, Fano inequality]
kind: theorem
field: information-theory
msc: ["94A17", "62B10"]
level: undergrad
summary: 관측한 값으로 X 를 추측할 때 틀릴 확률이 작으면, 관측한 뒤 X 에 남은 조건부 엔트로피도 작다. 거꾸로 남은 조건부 엔트로피가 크면 어떤 방법으로 추측해도 틀릴 확률이 어느 값 이상이다. 등호 조건과, 뒤에서 쓰기 쉬운 간단한 꼴을 함께 증명한다.
requires: [set, set-operations, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, natural-logarithm, sum-over-a-finite-set, discrete-probability-space, conditional-probability, random-variable-and-its-distribution, joint-distribution, independent-random-variables, uniform-distribution, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function, joint-and-conditional-entropy, chain-rule-for-entropy, mutual-information, conditioning-reduces-entropy, conditional-mutual-information]
proof: full
sources:
  - ref: peters-fano-type-learning-bounds
    loc: "1.1.1절 Classical and quantum hypothesis testing, 식 (1) (p.2); 2.1절 Classical learning lower bound via Fano method, Proposition 2 (p.6), 2.2절에서 식 (2)와 견주는 문장 (p.7)"
    checked: original
    note: "(4)를 (1)에 쓴 부등식이 출처의 (1)이다. 출처의 (1)은 맞힐 확률로 적혀 있고, 증명 없이 Fano 의 1952년 강의록을 인용한다. Proposition 2 는 조건부 엔트로피에서 1 을 뺀 것을 원소의 개수의 로그로 나눈 수에 정해진 허용 오차에서의 손실을 곱한 것으로 추정의 가장 나쁜 경우의 손실을 아래에서 누른다. 그 수가 (5)의 첫 부등식의 오른쪽과 같은 꼴이다. 출처는 p.7 에서 파노 부등식이 정확한(sharp) 부등식이라고 다른 문헌을 인용해 적으며, 예시 '등호가 성립하는 경우'가 그런 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
엔트로피는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 조건부 엔트로피와 $\operatorname{supp} m_Y$는 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 것이다. $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이고 $\operatorname{I}(X; Y)$는 [[mutual-information|상호정보량]]의 것이며, "균등 분포를 따른다"는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 원소의 개수 $|A|$는 실수로 본다.

$(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다. $A$는 공집합이 아닌 유한집합이고 $X, \hat{X} : \Omega \to A$는 함수이다. $\hat{X}$를 $X$를 추측한 값으로 보고, **틀릴 확률**을
$$
\eta = P(\{\omega \in \Omega : X(\omega) \ne \hat{X}(\omega)\})
$$
로 쓴다.

1. (파노 부등식) $|A| \ge 2$이면
   $$
   \operatorname{H}(X \mid \hat{X}) \le \operatorname{h}(\eta) + \eta \ln(|A| - 1)
   $$
   이다. 등호가 성립하는 것은 정확히, 모든 $\hat{x} \in \operatorname{supp} m_{\hat{X}}$와 $x \ne \hat{x}$인 모든 $x \in A$에서
   $$
   P(X = x \mid \hat{X} = \hat{x}) = \frac{\eta}{|A| - 1}
   $$
   일 때이다.
2. (끝의 경우) $|A| = 1$이면 $\eta = 0$이고 $\operatorname{H}(X \mid \hat{X}) = 0$이다. $\eta = 0$이면 $|A|$가 무엇이든 $\operatorname{H}(X \mid \hat{X}) = 0$이다.
3. (간단한 꼴) $|A|$가 무엇이든
   $$
   \operatorname{H}(X \mid \hat{X}) \le \ln 2 + \eta \ln |A|
   $$
   이다.
4. (관측한 값으로 추측하기) $T$가 집합이고 $Y : \Omega \to T$가 $Y(\Omega)$가 유한집합인 함수이며 $g : T \to A$가 함수이고 $\hat{X} = g(Y)$라 하자. 그러면 $\operatorname{H}(X \mid Y) \le \operatorname{H}(X \mid \hat{X})$이다. 따라서 (1)과 (3)의 부등식은 왼쪽을 $\operatorname{H}(X \mid Y)$로 바꾸어도 성립한다.
5. (틀릴 확률의 아래 끝) (4)에서 $|A| \ge 2$이면
   $$
   \eta \ge \frac{\operatorname{H}(X \mid Y) - \ln 2}{\ln |A|}
   $$
   이다. 이에 더해 $X$가 $A$ 위의 균등 분포를 따르면
   $$
   \eta \ge 1 - \frac{\operatorname{I}(X; Y) + \ln 2}{\ln |A|}
   $$
   이다.
:::

:::english
Entropy, conditional entropy, $\operatorname{supp} m_Y$, the binary entropy function $\operatorname{h}$, mutual information and "follows the uniform distribution" are as in the linked entries. The number of elements $|A|$ is regarded as a real number.

$(\Omega, m)$ is a discrete probability space with probability $P$. $A$ is a nonempty finite set and $X, \hat{X} : \Omega \to A$ are functions. We regard $\hat{X}$ as a guess of $X$ and write $\eta = P(\{\omega \in \Omega : X(\omega) \ne \hat{X}(\omega)\})$ for the **probability of error**.

1. (Fano's inequality) If $|A| \ge 2$, then $\operatorname{H}(X \mid \hat{X}) \le \operatorname{h}(\eta) + \eta \ln(|A| - 1)$. Equality holds exactly when $P(X = x \mid \hat{X} = \hat{x}) = \eta/(|A| - 1)$ for all $\hat{x} \in \operatorname{supp} m_{\hat{X}}$ and all $x \in A$ with $x \ne \hat{x}$.
2. (Extreme cases) If $|A| = 1$, then $\eta = 0$ and $\operatorname{H}(X \mid \hat{X}) = 0$. If $\eta = 0$, then $\operatorname{H}(X \mid \hat{X}) = 0$ whatever $|A|$ is.
3. (Simple form) Whatever $|A|$ is, $\operatorname{H}(X \mid \hat{X}) \le \ln 2 + \eta \ln |A|$.
4. (Guessing from an observation) Let $T$ be a set, $Y : \Omega \to T$ a function with $Y(\Omega)$ finite, $g : T \to A$ a function, and $\hat{X} = g(Y)$. Then $\operatorname{H}(X \mid Y) \le \operatorname{H}(X \mid \hat{X})$. Hence the inequalities in (1) and (3) remain true with $\operatorname{H}(X \mid Y)$ on the left.
5. (Lower bound for the probability of error) In (4), if $|A| \ge 2$, then $\eta \ge (\operatorname{H}(X \mid Y) - \ln 2)/\ln |A|$. If moreover $X$ follows the uniform distribution on $A$, then $\eta \ge 1 - (\operatorname{I}(X; Y) + \ln 2)/\ln |A|$.
:::

## 직관

추측한 값 $\hat{X}$를 들은 사람이 $X$를 마저 알아내려면 두 가지를 물으면 됩니다. 먼저 "이 추측이 맞는가?"를 묻습니다. 이 답의 엔트로피는 $\operatorname{h}(\eta)$입니다. 맞다면 더 물을 것이 없습니다. 틀렸다면, 이것은 확률 $\eta$로 일어나는 일인데, 남은 $|A| - 1$개의 값 가운데 어느 것인지를 물어야 하고 그 답의 엔트로피는 $\ln(|A| - 1)$ 이하입니다. 두 질문의 값을 더한 것이 (1)의 오른쪽입니다.

쓸 때는 흔히 거꾸로 읽습니다. 관측한 뒤에도 $X$에 엔트로피가 많이 남아 있다면, 추측하는 방법 $g$를 아무리 잘 골라도 틀릴 확률을 (5)의 값보다 작게 할 수 없습니다. 추측하는 방법을 하나하나 살피지 않고 모든 방법에 대해 한꺼번에 말한다는 것이 이 부등식의 쓸모입니다.

## 증명

:::idea
"틀렸는가"를 나타내는 지시확률변수 $E$를 끼워 넣어 $\operatorname{H}(E, X \mid \hat{X})$를 두 가지로 편다. $E$는 $X$와 $\hat{X}$가 정하므로 한쪽에서는 사라진다.
:::

:::hint
$E = 1$이고 $\hat{X} = \hat{x}$라는 것을 알 때 $X$가 가질 수 있는 값은 몇 개인가?
:::

:::proof
[[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 번호를 "조건부 엔트로피의 (1)"처럼 쓴다.

**(1)의 부등식.** $E$를 사건 $\{\omega : X(\omega) \ne \hat{X}(\omega)\}$의 지시확률변수라 하자. $P(E = 1) = \eta$이다. [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]의 (2)를 두 가지 차례로 쓰면
$$
\begin{aligned}
&\operatorname{H}(X \mid \hat{X}) + \operatorname{H}(E \mid X, \hat{X}) \\
&\quad = \operatorname{H}(E, X \mid \hat{X}) \\
&\quad = \operatorname{H}(E \mid \hat{X}) + \operatorname{H}(X \mid E, \hat{X})
\end{aligned}
$$
이다(둘째 등식에는 조건부 엔트로피의 (8)의 (i)도 썼다). $E$는 $(X, \hat{X})$에 함수를 합성한 것이므로 연쇄 법칙의 (4)의 (i)에 의해 $\operatorname{H}(E \mid X, \hat{X}) = 0$이다. 그러므로
$$
\begin{aligned}
&\operatorname{H}(X \mid \hat{X}) \\
&\quad = \operatorname{H}(E \mid \hat{X}) + \operatorname{H}(X \mid E, \hat{X})
\end{aligned}
$$
이다.

첫 항은 [[conditioning-reduces-entropy|조건을 걸면 엔트로피는 커지지 않는다]]의 (1)과 이진 엔트로피 함수의 (2)의 (ii)에 의해 $\operatorname{H}(E) = \operatorname{h}(\eta)$ 이하이다.

둘째 항은 $P(E = i, \hat{X} = \hat{x}) > 0$인 $(i, \hat{x})$에 걸친 $P(E = i, \hat{X} = \hat{x}) \operatorname{H}(X \mid E = i, \hat{X} = \hat{x})$의 합이다. $i = 0$이면 조건이 되는 사건 위에서 $X = \hat{x}$이므로 조건부 엔트로피의 (1)의 (ii)에 의해 이 엔트로피는 $0$이다. $i = 1$이면 조건이 되는 사건 위에서 $X$의 값은 $A - \{\hat{x}\}$에 든다. $|A| \ge 2$이므로 이 집합은 공집합이 아니고 원소가 $|A| - 1$개이며, 조건부 엔트로피의 (1)의 (i)에 의해 이 엔트로피는 $\ln(|A| - 1)$ 이하이다. $i = 1$인 항들의 확률의 합은 $P(E = 1) = \eta$이므로 둘째 항은 $\eta \ln(|A| - 1)$ 이하이다.

**(1)의 등호.** 등호가 성립하는 것은 정확히 다음 둘이 모두 성립할 때이다.

- (가) $\operatorname{H}(E \mid \hat{X}) = \operatorname{H}(E)$이다. 곧 $E$와 $\hat{X}$가 독립이고, 이것은 모든 $\hat{x} \in \operatorname{supp} m_{\hat{X}}$에서 $P(E = 1 \mid \hat{X} = \hat{x}) = \eta$라는 말이다.
- (나) $P(E = 1, \hat{X} = \hat{x}) > 0$인 모든 $\hat{x}$와 모든 $x \in A - \{\hat{x}\}$에서 $P(X = x \mid E = 1, \hat{X} = \hat{x}) = \frac{1}{|A| - 1}$이다.

(가)에서 $E$의 값이 $0$, $1$뿐이므로 $1$에서의 등식만 보면 된다. $x \ne \hat{x}$이면 $\{X = x, \hat{X} = \hat{x}\} \subseteq \{E = 1\}$이므로, $\hat{x} \in \operatorname{supp} m_{\hat{X}}$이고 $P(E = 1, \hat{X} = \hat{x}) > 0$일 때
$$
\begin{aligned}
&P(X = x \mid \hat{X} = \hat{x}) \\
&= P(E = 1 \mid \hat{X} = \hat{x}) \\
&\quad \cdot P(X = x \mid E = 1, \hat{X} = \hat{x})
\end{aligned}
$$
이다. $P(E = 1, \hat{X} = \hat{x}) = 0$이면 왼쪽은 $0$이다. 그러므로 (가)와 (나)가 성립하면 $P(X = x \mid \hat{X} = \hat{x}) = \eta/(|A| - 1)$이다($\eta = 0$이면 양쪽이 $0$이다). 거꾸로 이 등식이 진술의 모든 $x$, $\hat{x}$에서 성립하면, $x \in A - \{\hat{x}\}$에 걸쳐 더하여 (가)를 얻고, $P(E = 1, \hat{X} = \hat{x}) > 0$이면 $\eta > 0$이므로 위의 식을 $\eta$로 나누어 (나)를 얻는다.

**(2)의 증명.** $|A| = 1$이면 $X = \hat{X}$이므로 $\eta = 0$이다. $\eta = 0$이면 $X = \hat{X}$인 사건의 확률이 $1$이므로 조건부 엔트로피의 (4)에 의해 $\operatorname{H}(X \mid \hat{X}) = 0$이다.

**(3)의 증명.** $|A| = 1$이면 (2)에 의해 왼쪽은 $0$이고 오른쪽은 $\ln 2 > 0$이다. $|A| \ge 2$이면 (1)에서 $\operatorname{h}(\eta) \le \ln 2$이고(이진 엔트로피 함수의 (6)), [[natural-logarithm|자연로그]]는 순증가이므로 $\ln(|A| - 1) \le \ln |A|$이다.

**(4)의 증명.** [[conditional-mutual-information|조건부 상호정보량과 강한 준가법성]]의 (4)의 (ii)를 $\psi = g$로 쓴다.

**(5)의 증명.** (3)과 (4)에 의해 $\operatorname{H}(X \mid Y) \le \ln 2 + \eta \ln |A|$이고, $\ln |A| > 0$으로 나누면 첫 부등식이다. $X$가 $A$ 위의 균등 분포를 따르면 [[bounds-of-entropy|엔트로피의 범위]]의 (5)의 (ii)에 의해 $\operatorname{H}(X) = \ln |A|$이므로, 상호정보량의 (3)에 의해 $\operatorname{H}(X \mid Y) = \ln |A| - \operatorname{I}(X; Y)$이다. 첫 부등식에 넣는다.
:::

## 예시와 반례

:::example[등호가 성립하는 경우]
$|A| = 4$이고 $\hat{X}$가 $A$ 위의 균등 분포를 따르며, $\hat{X} = \hat{x}$일 때 $X$는 확률 $7/10$으로 $\hat{x}$, 나머지 세 값은 $1/10$씩이라 합시다. $\eta = 3/10$이고 등호 조건이 성립하므로
$$
\begin{aligned}
\operatorname{H}(X \mid \hat{X}) &= \operatorname{h}(3/10) + \tfrac{3}{10} \ln 3 \\
&\approx 0.9404
\end{aligned}
$$
입니다. 간단한 꼴 (3)이 주는 위 끝은 $\ln 2 + \frac{3}{10}\ln 4 \approx 1.1090$입니다.
:::

:::example[짝수인지만 듣고 맞히기]
$X$가 $A = \{1, \dots, 8\}$ 위의 균등 분포를 따르고 $Y$는 $X$가 짝수인지 홀수인지라고 합시다. $\operatorname{I}(X; Y) = \operatorname{H}(Y) = \ln 2$이므로 (5)에 의해 어떻게 추측해도
$$
\eta \ge 1 - \frac{2\ln 2}{3\ln 2} = \frac{1}{3}
$$
입니다. 실제로는 $Y$를 들은 뒤에도 네 값이 똑같이 남으므로 가장 잘 추측해도 틀릴 확률은 $3/4$입니다. (5)는 어떤 추측에도 통하는 대신 이렇게 느슨할 수 있습니다.
:::

:::counterexample[늘 틀리지만 남은 엔트로피가 $0$인 경우]
$A = \{0, 1\}$이고 $X$가 두 값을 반반으로 가지며 $\hat{X} = 1 - X$라 합시다. $\eta = 1$이지만 $\hat{X}$를 알면 $X$를 정확히 알므로 $\operatorname{H}(X \mid \hat{X}) = 0$입니다. (1)의 오른쪽도 $\operatorname{h}(1) + \ln 1 = 0$입니다. 틀릴 확률이 크다고 해서 남은 엔트로피가 큰 것은 아닙니다.
:::

## 확인 질문

:::check[$|A| = 2$이면 (1)은 무엇이 되는가?]
$\ln(|A| - 1) = \ln 1 = 0$이므로 $\operatorname{H}(X \mid \hat{X}) \le \operatorname{h}(\eta)$입니다. 틀렸다는 것을 알면 나머지 값이 하나뿐이어서 더 물을 것이 없습니다.
:::

:::check[$\operatorname{H}(X \mid Y) \le \ln 2$이면 (5)의 첫 부등식은 무엇을 말해 주는가?]
오른쪽이 $0$ 이하이므로 새로운 것을 말해 주지 않습니다. 이때는 (1)을 써야 합니다. 예를 들어 $|A| = 2$이고 $\operatorname{H}(X \mid Y) = \ln 2$이면 (1)과 (4)에서 $\operatorname{h}(\eta) \ge \ln 2$, 곧 $\eta = 1/2$이 나옵니다.
:::
