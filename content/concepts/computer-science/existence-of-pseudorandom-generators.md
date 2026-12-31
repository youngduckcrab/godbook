---
title: 무작위로 고른 함수는 의사난수 생성기이다
title_en: Existence of Pseudorandom Generators by Counting
aliases: [의사난수 생성기의 존재, 계산을 묻지 않는 의사난수 생성기, 확률적 방법과 의사난수, existence of pseudorandom generators, inefficient pseudorandom generator, probabilistic method]
kind: theorem
field: computer-science
msc: ["94A60", "05D40"]
level: undergrad
summary: 씨앗의 길이가 회로의 크기와 이점의 역수의 로그의 상수 배보다 조금 길면, 정해진 크기의 회로를 모두 속이는 함수가 있다는 것을 체르노프 부등식과 회로의 개수로 증명한다. 이 증명은 그런 함수가 있다는 것만 말하고, 어느 함수인지도 그 함수를 어떻게 계산하는지도 말하지 않는다.
requires: [pseudorandom-generator, computational-indistinguishability, adversary-with-queries, most-boolean-functions-need-large-circuits, chernoff-bound, uniform-distribution, product-probability-space, independent-random-variables, properties-of-probability, natural-logarithm, exponential-function, laws-of-exponential-function, derivative-rules, derivative-and-monotonicity, order-properties-of-reals]
proof: full
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Non-constructive existence of pseudorandom generators, lec_03_pseudorandom-generators.md:536–591, #prgexist"
    checked: original
    note: "출처는 상수를 정하지 않고 씨앗의 길이가 로그의 어떤 상수 배보다 길면 된다고 적으며, 체르노프 부등식을 차가 정해진 꼴로 쓴다. 이 항목은 조건의 상수를 15 로 계산했고, 이 사이트의 곱셈 꼴 체르노프 부등식을 쓰므로 확률 p 가 ε 보다 작은 경우를 따로 다룬다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$U_n$과 의사난수 생성기는 [[pseudorandom-generator|의사난수 생성기]]의 것이고, $\approx_{s,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]이다. $k, m \ge 1$과 $s \ge 0$은 정수, $\varepsilon$은 $0 < \varepsilon \le 1$인 실수이고 $t = m + s + 2$라 하자.
$$
\varepsilon^2\, 2^k > 15\, t \ln t
$$
이면 다음이 성립한다.

1. (존재) $G(U_k) \approx_{s,\varepsilon} U_m$인 함수 $G : \{0, 1\}^k \to \{0, 1\}^m$이 있다. 특히 $k < m$이면 $\{0, 1\}^k$에서 $\{0, 1\}^m$으로 가는 $(s, \varepsilon)$-의사난수 생성기가 있다.
2. (나쁜 함수의 비율) $\{0, 1\}^k$에서 $\{0, 1\}^m$으로 가는 함수 가운데 (1)의 조건을 만족하지 않는 것의 비율은
   $$
   2t(2t^2)^t \exp\Bigl(-\frac{\varepsilon^2\, 2^k}{3}\Bigr) < 1
   $$
   이하이다.

$G$를 계산하는 회로의 크기에 관해서는 아무것도 말하지 않는다.
:::

:::english
$U_n$ and pseudorandom generators are as in the entry on pseudorandom generators, $\approx_{s,\varepsilon}$ is as in the entry on computational indistinguishability, and $\ln$ is the natural logarithm. Let $k, m \ge 1$ and $s \ge 0$ be integers, let $\varepsilon$ be real with $0 < \varepsilon \le 1$, and put $t = m + s + 2$. If
$$
\varepsilon^2\, 2^k > 15\, t \ln t,
$$
then the following hold.

1. (Existence) There is a function $G : \{0, 1\}^k \to \{0, 1\}^m$ with $G(U_k) \approx_{s,\varepsilon} U_m$. In particular, if $k < m$, there is an $(s, \varepsilon)$-pseudorandom generator from $\{0, 1\}^k$ to $\{0, 1\}^m$.
2. (Proportion of bad functions) Among the functions from $\{0, 1\}^k$ to $\{0, 1\}^m$, the proportion of those not satisfying the condition in (1) is at most
   $$
   2t(2t^2)^t \exp\Bigl(-\frac{\varepsilon^2\, 2^k}{3}\Bigr) < 1.
   $$

Nothing is said about the size of a circuit computing $G$.
:::

## 직관

여론조사를 떠올려 봅시다. 나라 전체에서 어떤 질문에 "예"라고 답할 사람의 비율을 알려면 모두에게 물을 필요가 없고, 무작위로 뽑은 수천 명이면 됩니다. 질문이 백만 개라도 표본을 조금만 늘리면, 백만 개의 질문 모두에서 표본의 비율과 전체의 비율이 비슷합니다. 한 질문에서 크게 틀릴 확률이 표본의 수에 따라 아주 빨리 줄기 때문입니다.

여기서 전체는 길이 $m$인 단어 $2^m$개이고, 표본은 $G$의 값 $2^k$개이며, 질문은 크기가 $s$ 이하인 판별자입니다. 판별자 $D$가 "예"라고 답하는 단어의 비율이 전체에서와 표본에서 $\varepsilon$ 넘게 차이 나지 않는다는 것이 바로 $G(U_k) \approx_{s,\varepsilon} U_m$입니다. 작은 회로는 개수가 많지 않으므로, $2^k$개의 표본이 모든 작은 회로의 질문에 한꺼번에 맞게 할 수 있습니다.

이 정리는 우리가 쓸 수 있는 생성기를 주지 않습니다. 무작위로 고른 함수 $G$를 적으려면 표가 $2^k$줄이고, 그 표를 그대로 회로로 옮기면 크기가 $2^k$에 비례합니다. 정리의 조건에서 $2^k$은 $s$보다 크므로, 이렇게 만든 회로는 공격자보다 큽니다. 암호에 쓰려면 $G$를 작은 회로로 계산할 수 있어야 하는데, 이 증명은 거기에 대해 아무 말도 하지 않습니다. 다만 정의가 모순이 아니라는 것, 그리고 [[pseudorandom-generator|의사난수 생성기]]의 한계 (1), (2)가 크게 나쁘지 않은 한계라는 것을 알려 줍니다.

## 증명

:::idea
$G$의 값을 모두 독립으로 고르게 뽑는다. 판별자 하나가 $G$의 값들과 고른 단어를 $\varepsilon$ 넘게 구별할 확률은 체르노프 부등식에 의해 아주 작고, 판별자의 개수를 곱해도 $1$보다 작다.
:::

:::hint
판별자 $D$를 하나 고정하고, $D(G(x)) = 1$인 $x$의 개수를 센다. 이 수는 서로 독립인 $2^k$개의 $0$, $1$의 합이다.
:::

:::hint
평균이 아주 작으면 체르노프 부등식의 $\delta$가 $1$보다 커진다. 이때는 위쪽으로만 크게 벗어날 수 있다는 것을 쓴다.
:::

:::proof
[[chernoff-bound|체르노프 부등식 (곱셈 꼴)]]의 번호를 "CB"를 붙여 인용한다. $N = 2^k$으로 둔다.

**준비.** 먼저 $\ln 2 \ge \frac{2}{3}$를 보인다. $x \ge 1$에서 $\varphi(x) = \ln x - \dfrac{2(x - 1)}{x + 1}$로 두면
$$
\begin{aligned}
\varphi'(x) &= \frac{1}{x} - \frac{4}{(x + 1)^2} \\
&= \frac{(x - 1)^2}{x(x + 1)^2} \ge 0
\end{aligned}
$$
이고 $\varphi(1) = 0$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $\varphi(2) = \ln 2 - \frac{2}{3} \ge 0$이다. 다음으로 $\delta \ge 1$이면
$$
(1 + \delta)\ln(1 + \delta) - \delta \ge \frac{\delta}{3}
$$
임을 보인다. 왼쪽에서 오른쪽을 뺀 함수 $g(\delta) = (1 + \delta)\ln(1 + \delta) - \frac{4}{3}\delta$는 $g(1) = 2\ln 2 - \frac{4}{3} \ge 0$이고 $g'(\delta) = \ln(1 + \delta) - \frac{1}{3} \ge \ln 2 - \frac{1}{3} > 0$이므로 같은 항목의 (3)에 의해 $g(\delta) \ge g(1) \ge 0$이다.

**판별자 하나.** $x \in \{0, 1\}^k$마다 $G(x)$를 $\{0, 1\}^m$에서 균등하게, 서로 독립으로 뽑는다. 곧 $\{0, 1\}^m$ 위의 균등 확률공간 $N$개의 [[product-probability-space|곱 확률공간]]을 쓰고, $x$번째 좌표를 $G(x)$라 한다. 이 공간의 원소는 $\{0, 1\}^k$에서 $\{0, 1\}^m$으로 가는 함수이고 확률은 모두 $(2^{-m})^N$으로 같다. 따라서 사건의 확률은 그 사건을 이루는 함수의 비율이다.

함수 $D : \{0, 1\}^m \to \{0, 1\}$을 하나 고정하고 $p = P(D(U_m) = 1)$, $X_x = D(G(x))$, $S = \sum_x X_x$라 하자. [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)과 (4)의 (ii)에 의해 $X_x$들은 서로 독립이고 $P(X_x = 1) = p$이다. $S$의 평균은 $\mu = Np$이다. $G$가 정해지면 $P(D(G(U_k)) = 1) = S/N$이므로, $D$의 이점이 $\varepsilon$보다 큰 것은 정확히 $|S - \mu| > \varepsilon N$일 때이다. 이 사건을 $B_D$라 하고
$$
P(B_D) \le 2\exp\Bigl(-\frac{\varepsilon^2 N}{3}\Bigr)
$$
를 보이자.

- $p = 0$이면 $D$는 모든 단어에서 $0$이므로 $S = 0 = \mu$이고 $P(B_D) = 0$이다.
- $p > 0$이고 $\delta = \varepsilon/p \le 1$이면 $\varepsilon N = \delta\mu$이므로 CB (6)에 의해 $P(B_D) \le 2\exp(-\delta^2\mu/3)$이다. $\delta^2\mu = \varepsilon^2 N/p \ge \varepsilon^2 N$이므로 부등식이 성립한다.
- $p > 0$이고 $\delta = \varepsilon/p > 1$이면 $\varepsilon N > \mu$이다. $S \ge 0$이므로 $\mu - S \le \mu < \varepsilon N$이고, $B_D$에서는 $S > \mu + \varepsilon N = (1 + \delta)\mu$이다. CB (3)과 준비의 부등식에 의해 $P(B_D) \le \exp(-\mu\delta/3) = \exp(-\varepsilon N/3)$이다. $\varepsilon \le 1$이므로 $\varepsilon \ge \varepsilon^2$이고 부등식이 성립한다.

**판별자 모두.** 크기가 $s$ 이하인 판별자가 나타내는 함수는 [[adversary-with-queries|공격자와 응답자]]의 (3)에 의해 크기가 $s + 2$ 이하인 회로로 계산된다. [[most-boolean-functions-need-large-circuits|큰 회로가 필요한 함수]]의 (1)을 입력 $m$개, 크기 $s + 2$에 쓰면 이런 함수는
$$
\begin{aligned}
&(m + s + 2) \\
&\quad \cdot \bigl(2(m + s + 2)^2\bigr)^{s + 2} \\
&\le t(2t^2)^t
\end{aligned}
$$
개 이하이다. [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해, 이런 $D$ 가운데 하나라도 $B_D$가 일어날 확률은 $2t(2t^2)^t\exp(-\varepsilon^2N/3)$ 이하이다. $B_D$가 하나도 일어나지 않은 $G$가 (1)의 조건을 만족하는 함수이므로, (2)의 비율에 관한 주장이 나왔다.

**$1$보다 작다는 것.** 가정에 의해 $\varepsilon^2 N/3 > 5t\ln t$이므로 $\exp(-\varepsilon^2N/3) < t^{-5t}$이다. $m \ge 1$이므로 $t \ge 3$이고, $3t - 1 \ge t + 1$이므로
$$
\begin{aligned}
2t(2t^2)^t &= t \cdot 2^{t+1} \cdot t^{2t} \\
&\le t \cdot t^{3t-1} \cdot t^{2t} \\
&= t^{5t}
\end{aligned}
$$
이다. 따라서 (2)의 수는 $1$보다 작고, 나쁘지 않은 함수가 적어도 하나 있다. 이것이 (1)이다.
:::

## 예시와 반례

:::example[씨앗 40글자로 1024글자]
$k = 40$, $m = s = 1024$, $\varepsilon = 2^{-10}$이라 합시다. $t = 2050$이고 $\ln t < 7.63$이므로 $15\,t\ln t < 235000$입니다. $\varepsilon^2\,2^k = 2^{20} = 1048576$이 이보다 큽니다. 따라서 $40$글자를 $1024$글자로 늘리면서, 크기가 $1024$ 이하인 회로는 이점 $2^{-10}$을 넘지 못하는 함수가 있습니다. $k = 37$이면 $\varepsilon^2\,2^k = 2^{17} = 131072$여서 정리가 아무 말도 하지 않습니다. 없다는 뜻은 아닙니다.
:::

:::example[한계와 견주기]
[[pseudorandom-generator|의사난수 생성기]]의 (1)에 의하면 $(s, \varepsilon)$-의사난수 생성기에서 $\varepsilon < \frac{1}{2}$이면 $10 \cdot 2^k > s + 4$여야 합니다. 곧 $k$는 $s$의 로그보다 조금 작은 수 이상입니다. 이 정리는 $\varepsilon$을 정해 두고 $m \le s$이면, $k$가 $s\ln s$의 상수 배의 로그를 넘을 때 생성기가 있다고 말합니다. 두 조건의 차이는 $\log_2 \ln s$에 상수를 더한 정도입니다.
:::

:::counterexample[거의 모든 함수가 좋아도 눈에 띄는 함수는 나쁘다]
$k < m$일 때 $x$ 뒤에 $0$을 $m - k$개 붙인 단어를 값으로 하는 함수를 $G$라 합시다. 마지막 글자를 그대로 내는 크기 $0$인 판별자가 이점 $\frac{1}{2}$로 구별합니다. (2)에 의하면 정리의 조건에서 $\varepsilon^2\,2^k$이 크면 나쁜 함수의 비율이 아주 작지만, 규칙으로 쉽게 적을 수 있는 함수가 좋은 쪽에 드는지는 이 비율이 알려 주지 않습니다.
:::

## 확인 질문

:::check[조건 $\varepsilon^2\,2^k > 15\,t\ln t$에서 $k \ge 1$은 따로 적지 않아도 되는가?]
저절로 따라옵니다. $t \ge 3$이면 $15\,t\ln t > 15$이고 $\varepsilon \le 1$이므로 $2^k > 15$, 곧 $k \ge 4$입니다.
:::

:::check[이 정리로 "작은 회로로 계산되는 의사난수 생성기가 있다"고 말할 수 있는가?]
없습니다. 증명은 함수 전체에서 하나를 뽑습니다. 뽑은 함수가 작은 회로로 계산되는지는 살피지 않았습니다. 오히려 [[most-boolean-functions-need-large-circuits|큰 회로가 필요한 함수]]의 (2)처럼 대부분의 함수는 큰 회로가 있어야 계산됩니다.
:::
