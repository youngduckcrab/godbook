---
title: 무게를 단 걷기의 반사 원리
title_en: Reflection Principle for the Weighted Walk
aliases: [치우친 걷기의 반사 원리, 비대칭 걷기의 최댓값의 분포, reflection principle for the biased walk, maximum of an asymmetric random walk]
kind: theorem
field: probability
msc: ["60G50", "05A15"]
level: undergrad
summary: 오른쪽으로 갈 확률이 p 이고 왼쪽으로 갈 확률이 1 − p 인 n 걸음의 정수 위의 걷기에서, 최댓값이 b 이상이고 마지막 위치가 a 인 확률을 마지막 위치만의 확률로 적는다. 걸음의 열의 확률이 마지막 위치로 정해지므로 반사 원리로 센 개수에 무게만 곱하면 된다. 반사한 쪽에는 p/(1 − p) 의 b 제곱이 곱해진다.
requires: [real-number-arithmetic, order-properties-of-reals, real-power, even-and-odd, number-of-elements-is-unique, sum-over-a-finite-set, discrete-probability-space, product-probability-space, independent-random-variables, random-variable-and-its-distribution, expectation, linearity-of-expectation, maximum-of-finite-set, injective-surjective-bijective, simple-walk-on-integers, walk-reflection-principle]
proof: full
sources:
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/BarrierReflection.lean, reflection_principle_card (68줄), binomial_upAndIn_reflection (250줄), binomial_maximal_distribution (308줄)"
    checked: original
    note: "출처의 세 정리는 두 걸음의 확률이 같은 경우이다. reflection_principle_card 는 개수의 등식으로 반사 원리 항목의 (1)과 같고, binomial_upAndIn_reflection 은 p = 1/2 일 때의 (3), binomial_maximal_distribution 은 p = 1/2 일 때의 (4)에 해당한다. 이 항목은 같은 개수의 등식에 마지막 위치로 정해지는 무게를 곱해 0 < p < 1 인 모든 p 로 넓힌다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
걸음의 열의 집합 $\mathsf{W}_n = \{1, -1\}^{\{1, \dots, n\}}$, 위치 $s_t(\omega)$, 경로의 개수 $N(n, a)$는 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 것이고, 최댓값 $\mathsf{M}_n(\omega) = \max\{s_t(\omega) : 0 \le t \le n\}$은 [[walk-reflection-principle|단순 걷기의 반사 원리]]의 것이다. 양수의 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이므로 지수가 정수가 아니어도 된다. $n$은 $0$ 이상인 정수이고 $p$는 $0 < p < 1$인 실수이다.

**무게를 단 걷기.** $\omega \in \mathsf{W}_n$마다
$$
w_{n,p}(\omega) = p^{(n + s_n(\omega))/2}(1 - p)^{(n - s_n(\omega))/2}
$$
으로 둔다. 아래 (1)에 의해 $(\mathsf{W}_n, w_{n,p})$는 [[discrete-probability-space|이산 확률공간]]이다. 그 확률과 [[expectation|기댓값]]을 $P_{n,p}$와 $\mathbb{E}_{n,p}$로 쓰고, 이 확률공간과 그 위의 위치 $s_0, \dots, s_n$을 오른쪽으로 갈 확률이 $p$인 $n$걸음의 **무게를 단 걷기**(weighted walk)라 한다. $p = 1/2$이면 $w_{n,p}(\omega) = 2^{-n}$이므로 단순 걷기이다.

다음이 성립한다. 아래에서 $b$는 $0$ 이상인 정수, $a$는 정수, $g : \mathbb{Z} \to \mathbb{R}$는 함수이고 $r = p/(1 - p)$이다.

1. (걸음과 마지막 위치)
   - (i) $\omega \in \mathsf{W}_n$의 항 가운데 $1$의 개수는 $(n + s_n(\omega))/2$이고 $-1$의 개수는 $(n - s_n(\omega))/2$이다. $w_{n,p}$는 확률 질량 함수이다.
   - (ii) $n \ge 1$이면 $(\mathsf{W}_n, w_{n,p})$는 $1$의 확률이 $p$이고 $-1$의 확률이 $1 - p$인 $\{1, -1\}$ 위의 확률공간 $n$개의 [[product-probability-space|곱 확률공간]]이다. 따라서 $\omega$를 $\omega(i)$로 보내는 확률변수 $n$개는 서로 [[independent-random-variables|독립]]이고, 모든 $i$에서 $P_{n,p}(\omega(i) = 1) = p$이다.
   - (iii) $P_{n,p}(s_n = a) = N(n, a)\,p^{(n + a)/2}(1 - p)^{(n - a)/2}$이다.
2. (**반사 원리**) $a \le b$이면
   $$
   \begin{aligned}
   &P_{n,p}(\mathsf{M}_n \ge b,\ s_n = a) \\
   &\quad = N(n, 2b - a)\,p^{(n + a)/2} \\
   &\qquad\quad \cdot (1 - p)^{(n - a)/2} \\
   &\quad = r^b\,P_{n,p}(s_n = a - 2b)
   \end{aligned}
   $$
   이고, $a \ge b$이면 $P_{n,p}(\mathsf{M}_n \ge b,\ s_n = a) = P_{n,p}(s_n = a)$이다.
3. (높이 $b$에 닿은 경로 위의 기댓값)
   $$
   \begin{aligned}
   &\mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{\mathsf{M}_n \ge b\}}\bigr) \\
   &\quad = \mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{s_n \ge b\}}\bigr) \\
   &\qquad + r^b\,\mathbb{E}_{n,p}\bigl(g(s_n + 2b)\,\chi_{\{s_n < -b\}}\bigr)
   \end{aligned}
   $$
   이다.
4. (최댓값의 꼬리)
   $$
   \begin{aligned}
   &P_{n,p}(\mathsf{M}_n \ge b) \\
   &\quad = P_{n,p}(s_n \ge b) \\
   &\qquad + r^b\,P_{n,p}(s_n < -b)
   \end{aligned}
   $$
   이다.
5. (최솟값) $\mathsf{m}_n(\omega) = \min\{s_t(\omega) : 0 \le t \le n\}$으로 두면
   $$
   \begin{aligned}
   &\mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{\mathsf{m}_n \le -b\}}\bigr) \\
   &\quad = \mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{s_n \le -b\}}\bigr) \\
   &\qquad + r^{-b}\,\mathbb{E}_{n,p}\bigl(g(s_n - 2b)\,\chi_{\{s_n > b\}}\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
$\mathsf{W}_n = \{1, -1\}^{\{1, \dots, n\}}$ is the set of step sequences, $s_t(\omega)$ the position, $N(n, a)$ the number of paths, and $\mathsf{M}_n(\omega) = \max\{s_t(\omega) : 0 \le t \le n\}$ the maximum. Powers of positive numbers are real powers, so exponents need not be integers. $n$ is an integer $\ge 0$ and $p$ a real number with $0 < p < 1$.

**The weighted walk.** For $\omega \in \mathsf{W}_n$ put
$$
w_{n,p}(\omega) = p^{(n + s_n(\omega))/2}(1 - p)^{(n - s_n(\omega))/2}.
$$
By (1) below, $(\mathsf{W}_n, w_{n,p})$ is a discrete probability space. Its probability and expectation are written $P_{n,p}$ and $\mathbb{E}_{n,p}$, and this space together with the positions $s_0, \dots, s_n$ on it is called the $n$-step **weighted walk** with probability $p$ of a step to the right. If $p = 1/2$, then $w_{n,p}(\omega) = 2^{-n}$, and it is the simple walk.

The following hold. Here $b$ is an integer $\ge 0$, $a$ an integer, $g : \mathbb{Z} \to \mathbb{R}$ a function, and $r = p/(1 - p)$.

1. (Steps and the last position)
   - (i) Among the terms of $\omega \in \mathsf{W}_n$ the number of $1$'s is $(n + s_n(\omega))/2$ and the number of $-1$'s is $(n - s_n(\omega))/2$. $w_{n,p}$ is a probability mass function.
   - (ii) If $n \ge 1$, $(\mathsf{W}_n, w_{n,p})$ is the product of $n$ copies of the probability space on $\{1, -1\}$ in which $1$ has probability $p$ and $-1$ has probability $1 - p$. Hence the $n$ random variables sending $\omega$ to $\omega(i)$ are mutually independent, and $P_{n,p}(\omega(i) = 1) = p$ for every $i$.
   - (iii) $P_{n,p}(s_n = a) = N(n, a)\,p^{(n + a)/2}(1 - p)^{(n - a)/2}$.
2. (**Reflection principle**) If $a \le b$, then
   $$
   \begin{aligned}
   &P_{n,p}(\mathsf{M}_n \ge b,\ s_n = a) \\
   &\quad = N(n, 2b - a)\,p^{(n + a)/2} \\
   &\qquad\quad \cdot (1 - p)^{(n - a)/2} \\
   &\quad = r^b\,P_{n,p}(s_n = a - 2b),
   \end{aligned}
   $$
   and if $a \ge b$, then $P_{n,p}(\mathsf{M}_n \ge b,\ s_n = a) = P_{n,p}(s_n = a)$.
3. (Expectation over the paths that reach $b$)
   $$
   \begin{aligned}
   &\mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{\mathsf{M}_n \ge b\}}\bigr) \\
   &\quad = \mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{s_n \ge b\}}\bigr) \\
   &\qquad + r^b\,\mathbb{E}_{n,p}\bigl(g(s_n + 2b)\,\chi_{\{s_n < -b\}}\bigr).
   \end{aligned}
   $$
4. (Tail of the maximum)
   $$
   \begin{aligned}
   &P_{n,p}(\mathsf{M}_n \ge b) \\
   &\quad = P_{n,p}(s_n \ge b) \\
   &\qquad + r^b\,P_{n,p}(s_n < -b).
   \end{aligned}
   $$
5. (Minimum) With $\mathsf{m}_n(\omega) = \min\{s_t(\omega) : 0 \le t \le n\}$,
   $$
   \begin{aligned}
   &\mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{\mathsf{m}_n \le -b\}}\bigr) \\
   &\quad = \mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{s_n \le -b\}}\bigr) \\
   &\qquad + r^{-b}\,\mathbb{E}_{n,p}\bigl(g(s_n - 2b)\,\chi_{\{s_n > b\}}\bigr).
   \end{aligned}
   $$
:::

## 직관

동전이 공정하지 않으면 길이가 같은 두 경로의 확률이 다를 수 있습니다. 그래도 확률을 정하는 것은 앞면이 몇 번 나왔는가뿐이고, 그것은 마지막 위치로 알 수 있습니다. 마지막 위치가 같은 경로들은 모두 같은 확률을 갖습니다.

그러므로 높이 $b$에 닿았는지를 따질 때에도 마지막 위치별로 나누어 경로를 세고 공통의 확률을 곱하면 됩니다. 세는 일은 단순 걷기의 반사 원리가 이미 했습니다. 높이 $b$에 닿고 $a$에서 끝나는 경로의 수는 $2b - a$에서 끝나는 경로의 수이고, 좌우를 뒤집으면 $a - 2b$에서 끝나는 경로의 수입니다.

인수 $r^b$은 무게를 맞추는 값입니다. $a$에서 끝나는 경로는 $a - 2b$에서 끝나는 경로보다 오른쪽 걸음이 $b$개 많고 왼쪽 걸음이 $b$개 적습니다. 그래서 확률이 $r^b$배입니다. 공정한 동전이면 이 인수가 $1$이 되어 보이지 않습니다.

## 증명

:::idea
사건 $\{\mathsf{M}_n \ge b,\ s_n = a\}$의 모든 결과는 확률이 같다. 개수는 단순 걷기의 반사 원리의 (1)로 센다.
:::

:::hint
$N(n, 2b - a) = N(n, a - 2b)$입니다. 마지막 위치가 $a$인 결과 하나의 확률과 $a - 2b$인 결과 하나의 확률의 비를 구해 보세요.
:::

:::proof
**(1)의 증명.** $\omega$의 항 가운데 $1$의 개수를 $k$, $-1$의 개수를 $l$이라 하면 $k + l = n$이고 $k - l = s_n(\omega)$이므로 $k = (n + s_n(\omega))/2$, $l = (n - s_n(\omega))/2$이다. 따라서 $w_{n,p}(\omega) = p^k(1 - p)^l$이다.

$n = 0$이면 $\mathsf{W}_0$의 원소는 하나이고 그 값은 $1$이므로 확률 질량 함수이다. $n \ge 1$이라 하자. $1$에서 $p$, $-1$에서 $1 - p$인 함수 $\mu$에 대하여 $(\{1, -1\}, \mu)$는 이산 확률공간이고, 그 $n$개의 곱 확률공간의 표본공간은 $\mathsf{W}_n$이며 확률 질량 함수의 $\omega$에서의 값은 $\mu(\omega(1)) \cdots \mu(\omega(n))$이다. $i$번째 항이 $(\omega(i) + 1)/2$인 열 $\varepsilon \in \{0, 1\}^{\{1, \dots, n\}}$을 생각하면 이 곱은 성공 확률이 $p$인 베르누이 시행에서 $\varepsilon$의 확률 질량 함수의 값과 인수마다 같고, 곱 확률공간 항목의 (5)의 (ii)에 의해 $p^k(1 - p)^{n-k} = w_{n,p}(\omega)$이다. 따라서 그 항목의 (3)에 의해 $w_{n,p}$는 확률 질량 함수이고, (i)과 (ii)의 처음 부분이 성립한다. 독립과 $P_{n,p}(\omega(i) = 1) = p$는 독립인 확률변수 항목의 (6)의 (i)이다.

(iii) 사건 $\{s_n = a\}$의 결과는 $N(n, a)$개이고 확률 질량 함수의 값이 모두 $w_a = p^{(n + a)/2}(1 - p)^{(n - a)/2}$이다. 따라서 그 확률은 $N(n, a)\,w_a$이다. 결과가 없으면 양변이 $0$이다.

**(2)의 증명.** 사건 $\{\mathsf{M}_n \ge b,\ s_n = a\}$의 결과도 모두 값이 $w_a$이다. $a \le b$이면 반사 원리 항목의 (1)에 의해 그 개수는 $N(n, 2b - a)$이므로 첫 등식을 얻는다. 단순 걷기 항목의 (3)의 (i)에 의해 $N(n, 2b - a) = N(n, a - 2b)$이고,
$$
\begin{aligned}
w_a &= p^{(n + a - 2b)/2 + b}(1 - p)^{(n - a + 2b)/2 - b} \\
&= r^b\,w_{a - 2b}
\end{aligned}
$$
이므로 (1)의 (iii)에 의해 둘째 등식을 얻는다. $a \ge b$이면 $s_n(\omega) = a$인 모든 $\omega$에서 $\mathsf{M}_n(\omega) \ge a \ge b$이므로 두 사건이 같다.

**(3)의 증명.** $\mathsf{W}_n$의 원소를 마지막 위치 $a$에 따라 나누어 더한다([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)). 마지막 위치는 $|a| \le n$인 정수이므로 아래의 합에는 $0$이 아닌 항이 유한 개뿐이고, $a$는 그런 정수 가운데에서 움직인다. (2)에 의해
$$
\begin{aligned}
&\mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{\mathsf{M}_n \ge b\}}\bigr) \\
&\quad = \sum_{a \ge b} g(a)\,P_{n,p}(s_n = a) \\
&\qquad + r^b\sum_{a < b} g(a)\,P_{n,p}(s_n = a - 2b)
\end{aligned}
$$
이다. 둘째 합에서 $c = a - 2b$로 두면 $a < b$는 $c < -b$이고 $g(a) = g(c + 2b)$이므로 둘째 합은 $\mathbb{E}_{n,p}(g(s_n + 2b)\,\chi_{\{s_n < -b\}})$이다.

**(4)의 증명.** (3)에서 $g$를 값이 $1$인 상수함수로 둔다.

**(5)의 증명.** $\omega$를 $-\omega$로 보내는 전단사 $\mathsf{W}_n \to \mathsf{W}_n$에서 $s_t(-\omega) = -s_t(\omega)$이므로 $\mathsf{m}_n(\omega) = -\mathsf{M}_n(-\omega)$이고 $w_{n,p}(\omega) = w_{n,1-p}(-\omega)$이다. 따라서 모든 함수 $G : \mathsf{W}_n \to \mathbb{R}$에서 $\mathbb{E}_{n,p}(G)$는 $\omega$에서의 값이 $G(-\omega)$인 함수의 $\mathbb{E}_{n,1-p}$와 같다(유한집합 위의 합의 (3)). $h(a) = g(-a)$로 두고 (3)을 $1 - p$와 $h$에 쓰면, $(1 - p)/p = r^{-1}$이므로
$$
\begin{aligned}
&\mathbb{E}_{n,p}\bigl(g(s_n)\,\chi_{\{\mathsf{m}_n \le -b\}}\bigr) \\
&\quad = \mathbb{E}_{n,1-p}\bigl(h(s_n)\,\chi_{\{\mathsf{M}_n \ge b\}}\bigr) \\
&\quad = \mathbb{E}_{n,1-p}\bigl(h(s_n)\,\chi_{\{s_n \ge b\}}\bigr) \\
&\qquad + r^{-b}\,\mathbb{E}_{n,1-p}\bigl(h(s_n + 2b)\,\chi_{\{s_n < -b\}}\bigr)
\end{aligned}
$$
이다. 다시 $\omega$를 $-\omega$로 바꾸면 $h(-s_n) = g(s_n)$, $h(-s_n + 2b) = g(s_n - 2b)$이므로 진술의 식이 된다.
:::

## 예시와 반례

:::example[세 걸음, $p = \frac{2}{3}$, $b = 1$]
$r = 2$입니다. 최댓값이 $1$ 이상이 아닌 경로는 위치가 늘 $0$ 이하인 것이고, $(-1, -1, -1)$, $(-1, -1, 1)$, $(-1, 1, -1)$ 셋입니다. 확률은 $\frac{1}{27}$, $\frac{2}{27}$, $\frac{2}{27}$이므로 $P(\mathsf{M}_3 \ge 1) = 1 - \frac{5}{27} = \frac{22}{27}$입니다.

(4)로 계산하면 $s_3 \ge 1$의 확률이 $\frac{12}{27} + \frac{8}{27} = \frac{20}{27}$이고 $s_3 < -1$, 곧 $s_3 = -3$의 확률이 $\frac{1}{27}$이므로 $\frac{20}{27} + 2 \cdot \frac{1}{27} = \frac{22}{27}$입니다.
:::

:::counterexample[무게를 빠뜨린 꼴]
단순 걷기에서는 $P(\mathsf{M}_n \ge b) = P(s_n \ge b) + P(s_n > b)$입니다. 이 식은 $p = \frac{2}{3}$, $n = 3$, $b = 1$일 때 $\frac{20}{27} + \frac{8}{27} = \frac{28}{27}$이 되어 확률일 수 없습니다. 개수는 반사해도 그대로이지만 무게는 그대로가 아닙니다.
:::

## 확인 질문

:::check[$b = 0$이면 (4)는 무엇을 말합니까?]
$\mathsf{M}_n \ge 0$은 언제나 성립하므로 왼쪽은 $1$입니다. $r^0 = 1$이므로 오른쪽은 $P(s_n \ge 0) + P(s_n < 0) = 1$입니다.
:::

:::check[$b > n$이면 (4)의 양변은 얼마입니까?]
둘 다 $0$입니다. $n$걸음으로 $b$에 닿을 수 없고, $s_n \ge b$나 $s_n < -b$인 경로도 없습니다.
:::
