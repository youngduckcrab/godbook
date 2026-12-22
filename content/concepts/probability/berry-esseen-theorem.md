---
title: 베리–에센 정리
title_en: The Berry–Esseen Theorem
aliases: [베리-에센 정리, 베리–에센 부등식, 베리–에센 어림, Berry–Esseen bound, Berry–Esseen inequality]
kind: theorem
field: probability
msc: ["60F05", "60E15"]
level: undergrad
summary: "셋째 적률이 있는 서로 독립인 확률변수의 합을 기댓값 0, 분산 1 이 되게 옮기고 나누면, 그 누적분포함수와 Φ 의 차는 모든 점에서 셋째 절대 적률의 합의 8배 이하이다. 항의 분포는 서로 달라도 된다. 항이 모두 평균에서 A 이하로 떨어져 있으면 차는 8A/s 이하이다. s 는 합의 표준편차이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, linearity-and-order-of-finite-sums, upper-bound-and-supremum, continuous-function, properties-of-probability, discrete-probability-space, random-variable-and-its-distribution, independent-random-variables, expectation, linearity-of-expectation, variance, variance-of-a-sum, sums-of-random-signs, trigonometric-values-and-pi-estimates, standard-normal-cumulative-function, cumulative-distribution-function, leave-one-out-identity, concentration-inequality-for-sums]
proof: full
sources:
  - ref: vershynin-berry-esseen
    loc: "Theorem 0.1 p.1; Part II, 6–11절 p.9–17; References [1], [4], [5] p.17"
    checked: original
    note: "Theorem 0.1 은 분산의 합이 1 이고 기댓값이 0 인 독립인 확률변수의 합에서 sup |P{Sₙ ≤ a} − P{G ≤ a}| ≤ C ΣE|X_k|³ 이라고 진술하며 C 를 'an absolute constant' 라고만 한다. (1)은 C 를 8 로 적은 것이다. 출처의 둘째 증명은 스타인의 방법과 지시함수를 매끄럽게 하기, n 에 대한 귀납으로 한다. 이 항목은 귀납과 매끄럽게 하기 대신 집중 부등식을 쓴다. 출처의 귀납의 첫 단계(p.17)는 항이 하나이면 차가 1 이하이고 셋째 적률이 1 이상이라는 것으로 끝나는데, 확인 질문 'n = 1 이면 (1)은 무엇을 말하는가?'가 같은 계산이다. 식 (10.3) 뒤(p.14)에서 차가 1 이하라는 것만으로 어림이 자명한 경우를 떼어 내는 것은 이 항목의 증명이 β > 1/8 을 다루는 방법과 같다."
  - ref: barbour-chen-stein-magic-method
    loc: "6 The concentration inequality approach, 식 (6.1) p.10 과 식 (6.8) 뒤의 문단 p.12; 1 Introduction p.1"
    checked: original
    note: "출처는 같은 분포를 갖는 항의 베리–에센 정리 (6.1)을 상수 C 로 진술하고, 집중 부등식을 쓰면 식 (6.8)의 오른쪽이 요구되는 크기로 눌린다고 적은 뒤 집중 부등식만 증명한다. 이 항목의 증명은 그 길을 따라 상수를 계산한다. 출처의 1절은 베리와 에센의 정리가 1941년에야 증명되었다고 적는다."
  - ref: ross-fundamentals-stein-method
    loc: "1 Introduction, Theorem 1.1 p.2"
    checked: original
    note: "출처는 기댓값 0, 분산 1 이고 같은 분포를 갖는 항에서 상수가 1.88 인 꼴을 다른 문헌을 인용해 진술하고 증명하지 않는다. 이 항목은 분포가 서로 달라도 되는 꼴을 증명하며 상수가 더 크다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 기댓값 $\mathbb{E}$는 [[expectation|기댓값]], $\operatorname{Var}$는 [[variance|분산]], $|X|^3$은 [[sums-of-random-signs|공정한 부호의 합]], $\{W \le x\}$, $\{W < x\}$ 꼴의 사건은 [[cumulative-distribution-function|누적분포함수]]의 것이다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다.

1. (독립 합의 가정 아래) [[leave-one-out-identity|하나를 뺀 합으로 쓴 항등식]]의 독립 합의 가정이 성립하고 $W$와 $\beta = \sum_{i=1}^{n}\mathbb{E}(|\xi_i|^3)$이 그 항목의 것이면, 모든 실수 $x$에서
   $$
   |P(W \le x) - \Phi(x)| \le 8\beta
   $$
   이다.

(2)–(4)에서 $n$은 자연수이고, $Y_1, \dots, Y_n$은 이산 확률공간 $(\Omega, m)$ 위의 서로 독립인 확률변수이며, 모든 $i$에서 $Y_i$의 분산이 있다고 하자. $a_i = \mathbb{E}(Y_i)$, $S = Y_1 + \cdots + Y_n$으로 두고
$$
\begin{aligned}
M &= \mathbb{E}(S) = \sum_{i=1}^{n} a_i, \\
s &= \sqrt{\operatorname{Var}(S)}, \\
s^2 &= \sum_{i=1}^{n}\operatorname{Var}(Y_i)
\end{aligned}
$$
이며 $s > 0$이라 하자.

2. (일반 꼴) 모든 $i$에서 $\mathbb{E}(|Y_i - a_i|^3) < \infty$이면, 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - M}{s} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{8}{s^3}\sum_{i=1}^{n}\mathbb{E}(|Y_i - a_i|^3)
   \end{aligned}
   $$
   이다. 모든 $i$에서 $\mathbb{E}(|Y_i|^3) < \infty$이면 이 가정이 성립한다.
3. (평균에서 멀지 않은 항) 실수 $A$가 있어 모든 $i$에서 $P(|Y_i - a_i| \le A) = 1$이면, (2)의 가정이 성립하고 모든 실수 $x$에서
   $$
   \Bigl|P\Bigl(\frac{S - M}{s} \le x\Bigr) - \Phi(x)\Bigr| \le \frac{8A}{s}
   $$
   이다.
4. (진짜 부등호와 구간) $B$가 실수이고 모든 실수 $x$에서 $\bigl|P\bigl(\frac{S - M}{s} \le x\bigr) - \Phi(x)\bigr| \le B$라 하자. 예를 들어 $B$는 (2)나 (3)의 오른쪽일 수 있다. 그러면 모든 실수 $x$에서
   $$
   \Bigl|P\Bigl(\frac{S - M}{s} < x\Bigr) - \Phi(x)\Bigr| \le B
   $$
   이고, $x \le y$인 모든 실수 $x$, $y$에서
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(x \le \frac{S - M}{s} \le y\Bigr) \\
   &\qquad - (\Phi(y) - \Phi(x))\Bigr| \le 2B
   \end{aligned}
   $$
   이다. 특히 $P\bigl(\frac{S - M}{s} = x\bigr) \le 2B$이다.
:::

:::english
Discrete probability spaces, mutual independence, expectation $\mathbb{E}$, $\operatorname{Var}$, $|X|^3$ and events of the form $\{W \le x\}$, $\{W < x\}$ are those of the corresponding entries. $\Phi$ is the standard normal cumulative distribution function.

1. (Under the assumptions on the independent sum) If the assumptions on the independent sum of the entry on the leave-one-out identity hold and $W$ and $\beta = \sum_{i=1}^{n}\mathbb{E}(|\xi_i|^3)$ are as there, then for every real $x$
   $$
   |P(W \le x) - \Phi(x)| \le 8\beta.
   $$

In (2)–(4) let $n$ be a natural number and let $Y_1, \dots, Y_n$ be mutually independent random variables on a discrete probability space $(\Omega, m)$, each having a variance. Put $a_i = \mathbb{E}(Y_i)$, $S = Y_1 + \cdots + Y_n$ and
$$
\begin{aligned}
M &= \mathbb{E}(S) = \sum_{i=1}^{n} a_i, \\
s &= \sqrt{\operatorname{Var}(S)}, \\
s^2 &= \sum_{i=1}^{n}\operatorname{Var}(Y_i),
\end{aligned}
$$
and suppose $s > 0$.

2. (General form) If $\mathbb{E}(|Y_i - a_i|^3) < \infty$ for every $i$, then for every real $x$
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - M}{s} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{8}{s^3}\sum_{i=1}^{n}\mathbb{E}(|Y_i - a_i|^3).
   \end{aligned}
   $$
   The hypothesis holds if $\mathbb{E}(|Y_i|^3) < \infty$ for every $i$.
3. (Terms not far from their means) If there is a real $A$ with $P(|Y_i - a_i| \le A) = 1$ for every $i$, then the hypothesis of (2) holds and for every real $x$
   $$
   \Bigl|P\Bigl(\frac{S - M}{s} \le x\Bigr) - \Phi(x)\Bigr| \le \frac{8A}{s}.
   $$
4. (Strict inequalities and intervals) Let $B$ be a real number with $\bigl|P\bigl(\frac{S - M}{s} \le x\bigr) - \Phi(x)\bigr| \le B$ for every real $x$; for example, $B$ may be the right side of (2) or of (3). Then for every real $x$
   $$
   \Bigl|P\Bigl(\frac{S - M}{s} < x\Bigr) - \Phi(x)\Bigr| \le B,
   $$
   and for all reals $x \le y$
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(x \le \frac{S - M}{s} \le y\Bigr) \\
   &\qquad - (\Phi(y) - \Phi(x))\Bigr| \le 2B.
   \end{aligned}
   $$
   In particular $P\bigl(\frac{S - M}{s} = x\bigr) \le 2B$.
:::

## 직관

중심극한정리는 항이 많아지면 표준화한 합의 누적분포함수가 $\Phi$에 가까워진다고 말하지만, 정해진 $n$에서 얼마나 가까운지는 말하지 않습니다. 이 정리는 그 물음에 답합니다. 극한이 나오지 않고, $n$은 처음부터 하나로 정해져 있습니다. 항의 분포가 서로 같을 필요도 없습니다.

오른쪽의 $\beta$는 항들이 얼마나 고르게 작은지를 잽니다. 둘째 적률의 합을 $1$로 맞추었으므로, 항의 크기가 모두 $\eta$ 이하이면 $|\xi_i|^3 \le \eta\,\xi_i^2$이어서 $\beta \le \eta$입니다. (3)이 이것입니다. 작은 항 여러 개로 이루어진 합은 $\Phi$에 가깝고, 큰 항 하나가 합을 좌우하면 $\beta$가 작지 않습니다.

증명은 앞의 두 항목을 끼워 맞추는 일입니다. [[leave-one-out-identity|하나를 뺀 합으로 쓴 항등식]]의 (6)은 뺀 합이 짧은 구간에 들 확률을 알면 차를 누를 수 있다고 말하고, [[concentration-inequality-for-sums|합의 집중 부등식]]은 그 확률을 줍니다. $\beta$가 $1/8$보다 크면 오른쪽이 $1$을 넘으므로 할 일이 없습니다. 그래서 집중 부등식의 가정 $\beta \le 1/8$은 아무것도 잃지 않습니다.

상수 $8$은 이 증명이 주는 것을 정수로 올린 것이고, 가장 작은 상수가 아닙니다. 괄호 안의 수를 그대로 두면 약 $7.52$입니다. 실제 차가 이 어림보다 얼마나 작은지는 아래의 예와 [[berry-esseen-examples|베리–에센 어림의 예]]에서 수치로 봅니다.

## 증명

:::idea
$\beta > \frac18$이면 자명하다. $\beta \le \frac18$이면 집중 부등식의 (1)을 항등식의 (6)에 넣고 상수를 계산한다. 일반 꼴은 $\xi_i = (Y_i - a_i)/s$로 두어 옮긴다.
:::

:::hint
집중 부등식의 (1)은 $a_0 = \frac{16}{15}$, $b_0 = \frac{32}{15}\beta$로 항등식의 (6)의 가정을 채웁니다.
:::

:::hint
남는 수치 부등식은 $\frac{\sqrt{2\pi}}{2} \le \frac{26}{15}$입니다. 제곱해서 $\pi < \frac{16}{5}$를 쓰세요.
:::

:::hint
(4)에서 $P(W < x)$는 $x$보다 작은 $t$에서의 $P(W \le t)$의 상한입니다. $\Phi$는 연속입니다.
:::

:::proof
**1의 증명.** 확률과 $\Phi(x)$는 모두 $0$ 이상 $1$ 이하이므로 왼쪽은 $1$ 이하이다. $\beta > \frac18$이면 오른쪽이 $1$보다 크므로 성립한다.

$\beta \le \frac18$이라 하자. [[concentration-inequality-for-sums|합의 집중 부등식]]의 (1)에 의해 모든 $i$와 $t \le t'$인 모든 실수 $t$, $t'$에서
$$
\begin{aligned}
&P(t \le W_i \le t') \\
&\quad \le \frac{16}{15}(t' - t) + \frac{32}{15}\beta
\end{aligned}
$$
이다. 하나를 뺀 합으로 쓴 항등식의 (6)을 $a_0 = \frac{16}{15}$, $b_0 = \frac{32}{15}\beta$에 쓰면, $c = \sqrt{2\pi}/4$이므로
$$
\begin{aligned}
&|P(W \le x) - \Phi(x)| \\
&\le 2\Bigl(1 + \frac{\sqrt{2\pi}}{4} + \frac{16}{15}\Bigr)\beta + \frac{32}{15}\beta \\
&= \Bigl(2 + \frac{\sqrt{2\pi}}{2} + \frac{64}{15}\Bigr)\beta
\end{aligned}
$$
이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi < \frac{16}{5}$이므로
$$
2\pi < \frac{32}{5} < \frac{2704}{225} = \Bigl(\frac{52}{15}\Bigr)^2
$$
이고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{2\pi} < \frac{52}{15}$이다. 따라서 괄호 안의 수는
$$
2 + \frac{26}{15} + \frac{64}{15} = 8
$$
보다 작다. $\beta > 0$이므로 (1)이 성립한다.

**2의 증명.** $\xi_i = (Y_i - a_i)/s$로 두자. 각 $\xi_i$는 $Y_i$에 함수를 합성한 것이므로 [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $\xi_1, \dots, \xi_n$은 서로 독립이다. [[linearity-of-expectation|기댓값의 선형성]]에 의해 $\mathbb{E}(\xi_i) = 0$이고, $\mathbb{E}(|\xi_i|^3) = \mathbb{E}(|Y_i - a_i|^3)/s^3 < \infty$이다. [[variance-of-a-sum|합의 분산]]의 (3)에 의해 $\operatorname{Var}(S) = \sum_i\operatorname{Var}(Y_i)$이므로
$$
\begin{aligned}
\sum_{i=1}^{n}\mathbb{E}(\xi_i^2) &= \frac{1}{s^2}\sum_{i=1}^{n}\operatorname{Var}(Y_i) \\
&= 1
\end{aligned}
$$
이다. 독립 합의 가정이 성립하고 $W = (S - M)/s$, $\beta = \frac{1}{s^3}\sum_i\mathbb{E}(|Y_i - a_i|^3)$이므로 (1)이 원하는 부등식이다.

$\mathbb{E}(|Y_i|^3) < \infty$라 하자. 모든 실수 $y$에서 $|y - a_i| \le |y| + |a_i| \le 2\max\{|y|, |a_i|\}$이므로
$$
|y - a_i|^3 \le 8(|y|^3 + |a_i|^3)
$$
이고, 따라서 $\mathbb{E}(|Y_i - a_i|^3) \le 8(\mathbb{E}(|Y_i|^3) + |a_i|^3) < \infty$이다.

**3의 증명.** $P(|Y_i - a_i| \le A) = 1$이면 [[properties-of-probability|확률의 기본 성질]]의 (9)에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $|Y_i(\omega) - a_i| \le A$이고, 따라서 $|Y_i(\omega) - a_i|^3 \le A(Y_i(\omega) - a_i)^2$이다. 기댓값의 선형성의 (3)의 (iii)에 의해
$$
\mathbb{E}(|Y_i - a_i|^3) \le A\operatorname{Var}(Y_i) < \infty
$$
이다. $i$에 대하여 더하면 합은 $As^2$ 이하이므로, (2)의 오른쪽은 $\frac{8As^2}{s^3} = \frac{8A}{s}$ 이하이다.

**4의 증명.** $V = (S - M)/s$로 두자. 누적분포함수의 (4)의 (i)에 의해 $P(V < x)$는 집합 $\{P(V \le t) : t < x\}$의 상한이다. $t < x$이면 $\Phi(t) \le \Phi(x)$이므로 $P(V \le t) \le \Phi(t) + B \le \Phi(x) + B$이고, 따라서 $P(V < x) \le \Phi(x) + B$이다. 아래쪽을 보이려고 $\varepsilon > 0$이라 하자. $\Phi$는 연속이므로 $\Phi(t) > \Phi(x) - \varepsilon$인 $t < x$가 있고
$$
\begin{aligned}
P(V < x) &\ge P(V \le t) \\
&\ge \Phi(t) - B \\
&> \Phi(x) - B - \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양의 실수이므로 $P(V < x) \ge \Phi(x) - B$이다.

$x \le y$이면 사건 $\{V < x\}$는 $\{V \le y\}$의 부분집합이고, 그 차가 $\{x \le V \le y\}$이므로 확률의 기본 성질의 (1)에 의해
$$
\begin{aligned}
&P(x \le V \le y) - (\Phi(y) - \Phi(x)) \\
&= (P(V \le y) - \Phi(y)) \\
&\quad - (P(V < x) - \Phi(x))
\end{aligned}
$$
이다. 오른쪽 두 괄호의 절댓값은 $B$ 이하이므로 왼쪽의 절댓값은 $2B$ 이하이다. $y = x$로 두면 $P(V = x) \le 2B$이다.
:::

## 예시와 반례

:::example[공정한 부호 100개의 합]
$Y_i$가 서로 독립인 공정한 부호이고 $n = 100$이면 $a_i = 0$, $s = 10$이고 $|Y_i| = 1$이므로 (3)을 $A = 1$에 쓸 수 있습니다. 어림은 $\frac{8}{10}$입니다. 실제 차가 가장 큰 곳은 $x = 0$이고 그 값은 약 $0.0398$입니다. 어림을 $0.1$ 이하로 하려면 $n \ge 6400$이 필요합니다.
:::

:::example[8 이 아무 말도 하지 않는 작은 n]
같은 부호의 합에서 $n \le 64$이면 $\frac{8}{\sqrt{n}} \ge 1$입니다. 이때 정리는 확률의 차가 $1$ 이하라는 말과 다르지 않습니다. 정리가 틀린 것이 아니라 상수가 커서 쓸모가 없는 것입니다.
:::

:::counterexample[모두 같은 부호 하나를 되풀이한 합]
$\zeta$가 공정한 부호이고 $Y_1 = \cdots = Y_n = \zeta$이면 $\sum_i\operatorname{Var}(Y_i) = n$이고 $\sum_i\mathbb{E}(|Y_i|^3) = n$입니다. $s^2$을 이 분산의 합 $n$으로 두면 (2)의 오른쪽은 $\frac{8}{\sqrt{n}}$이어서 $n$이 커지면 $0$으로 갑니다. 그런데 $S/s = \sqrt{n}\,\zeta$이므로 $n \ge 2$이면 $P(S/s \le 1) = \frac12$이고, $\Phi(1)$은 약 $0.841$이어서 $x = 1$에서의 차는 $n$이 커져도 약 $0.341$ 그대로입니다. 서로 독립이라는 가정을 뺄 수 없습니다.
:::

## 역사와 맥락

정리의 이름은 베리(A. C. Berry)와 에센(C.-G. Esseen)에게서 왔습니다. Barbour 와 Chen 의 글은 이 정리가 1941년에야 증명되었다고 적고, Vershynin 의 글은 베리의 1941년 논문과 에센의 1942년, 1945년 논문을 인용합니다. 스타인의 방법은 그보다 뒤의 것입니다. Barbour 와 Chen 에 따르면 스타인은 1972년 논문에서 이 방법을 처음 발표했고, 같은 분포를 갖는 항의 베리–에센 정리에 대한 그의 증명에서 집중 부등식이 꼭 필요한 단계였습니다.

상수의 크기에 대해서는, Ross 의 글이 항이 모두 같은 분포를 갖는 경우를 상수 $1.88$로 진술합니다. 이 항목의 $8$은 그보다 크고, 분포가 서로 다른 항에도 쓰는 상수입니다.

## 확인 질문

:::check[n = 1 이면 (1)은 무엇을 말하는가?]
$W = \xi_1$이고 $\mathbb{E}(\xi_1^2) = 1$이므로 $\beta \ge 1$입니다. 오른쪽이 $8$ 이상이어서 새로운 내용이 없습니다. 항이 하나뿐이면 $\Phi$에 가까울 까닭이 없으므로 당연합니다.
:::

:::check[분산이 0 인 상수 항을 몇 개 섞으면 (3)의 어림이 달라지는가?]
달라지지 않습니다. 상수 $Y_i$에서는 $|Y_i - a_i| = 0$이어서 $A$를 바꿀 필요가 없고, $s$도 그대로입니다. 다만 모든 항이 상수이면 $s = 0$이어서 가정이 깨지고 $(S - M)/s$를 쓸 수 없습니다.
:::
