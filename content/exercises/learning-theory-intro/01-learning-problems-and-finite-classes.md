---
written_by: Claude
status: reviewed
sources:
  - ref: shashua-introduction-to-machine-learning
    loc: "9.1절 A Polynomial Bound on the Sample Size m for PAC Learning, p. 91 — 문제 '문턱값에 필요한 표본의 길이'와 같은 발상(정답과 다른 곳을 왼쪽과 오른쪽의 두 구간으로 나누어, 확률이 큰 구간에 표본의 점이 들어가는지를 본다). 출처의 예는 [0, 1] 위의 구간이고 균등분포이다"
  - ref: orabona-online-learning
    loc: "3.2절 Application: Agnostic PAC Learning, Theorem 3.17과 그 앞의 설명, pp. 31–32 — 문제 '남겨 둔 표본으로 고르기'와 같은 발상(표본의 일부를 남겨 두고, 그 위에서 경험위험이 가장 작은 것을 고른다)"
added: 2027-01-02
---

:::exercise[문턱값만 쓸 때의 손해]
$X = \{1, 2, 3\}$, $Y = \{0, 1\}$이고 자료분포 $\mu$는 다음 표와 같다.

| $x$ | $\mu(x, 0)$ | $\mu(x, 1)$ |
|---|---|---|
| $1$ | $\tfrac{3}{20}$ | $\tfrac{1}{20}$ |
| $2$ | $\tfrac{1}{10}$ | $\tfrac{3}{10}$ |
| $3$ | $\tfrac{1}{4}$ | $\tfrac{3}{20}$ |

$a \in \{1, 2, 3, 4\}$에 대하여 $x \ge a$이면 $h_a(x) = 1$, $x < a$이면 $h_a(x) = 0$이라 하고 $\mathcal{H} = \{h_1, h_2, h_3, h_4\}$라 하자.

1. 베이즈 분류기와 그 위험을 구하라.
2. $\mathcal{H}$의 네 가설의 위험을 구하고, $\operatorname{risk}_\mu(\mathcal{H})$가 베이즈 분류기의 위험보다 얼마나 큰지 말하라.
3. 표본 $s = ((2, 1), (3, 0), (1, 0), (2, 0))$에서 $\operatorname{ERM}_{\mathcal{H}}(s)$를 구하고, 그 가설의 위험을 $\operatorname{risk}_\mu(\mathcal{H})$와 견주어라.
:::

:::solution
**1.** [[bayes-classifier|베이즈 분류기]]의 기호로 $m(1) = \tfrac15$, $m(2) = m(3) = \tfrac25$이고
$$
\eta(1) = \tfrac14, \quad \eta(2) = \tfrac34, \quad \eta(3) = \tfrac38
$$
이다. $\eta(x) \ge \tfrac12$인 것은 $x = 2$뿐이므로 $h^*(1) = 0$, $h^*(2) = 1$, $h^*(3) = 0$이다. 같은 항목의 (3)에 의해 위험은
$$
\begin{aligned}
&\tfrac15 \cdot \tfrac14 + \tfrac25 \cdot \tfrac14 + \tfrac25 \cdot \tfrac38 \\
&\quad = \tfrac{1}{20} + \tfrac{1}{10} + \tfrac{3}{20} = \tfrac{3}{10}
\end{aligned}
$$
이다.

**2.** 가설마다 틀리는 자료점의 확률을 더한다.

| 가설 | $(h(1), h(2), h(3))$ | 위험 |
|---|---|---|
| $h_1$ | $(1, 1, 1)$ | $\tfrac{3}{20} + \tfrac{1}{10} + \tfrac14 = \tfrac12$ |
| $h_2$ | $(0, 1, 1)$ | $\tfrac{1}{20} + \tfrac{1}{10} + \tfrac14 = \tfrac25$ |
| $h_3$ | $(0, 0, 1)$ | $\tfrac{1}{20} + \tfrac{3}{10} + \tfrac14 = \tfrac35$ |
| $h_4$ | $(0, 0, 0)$ | $\tfrac{1}{20} + \tfrac{3}{10} + \tfrac{3}{20} = \tfrac12$ |

따라서 $\operatorname{risk}_\mu(\mathcal{H}) = \tfrac25$이고 $h_2$에서 얻는다. 베이즈 분류기의 위험보다 $\tfrac{1}{10}$ 크다. 이 차이는 가설류를 $\mathcal{H}$로 정한 데에서 생긴 것이라 표본을 늘려도 $\mathcal{H}$ 안에서는 없앨 수 없다.

**3.** $s$의 네 자료점에서 틀리는 횟수는 $h_1$이 $3$번($(3, 0)$, $(1, 0)$, $(2, 0)$), $h_2$가 $2$번($(3, 0)$, $(2, 0)$), $h_3$이 $2$번($(2, 1)$, $(3, 0)$), $h_4$가 $1$번($(2, 1)$)이다. 경험위험은 차례로 $\tfrac34$, $\tfrac12$, $\tfrac12$, $\tfrac14$이므로 [[empirical-risk-minimization|경험위험과 경험위험 최소화]]의 정의에 의해 $\operatorname{ERM}_{\mathcal{H}}(s) = \{h_4\}$이다. 그 위험은 $\tfrac12$이고 $\operatorname{risk}_\mu(\mathcal{H})$보다 $\tfrac{1}{10}$ 크다. 이 차이는 표본이 짧아서 생긴 것이다.
:::

:::exercise[잘못 적힌 라벨]
$Y = \{0, 1\}$이고 $\mu$가 $X \times Y$ 위의 자료분포, $T$가 그 표본공간이라 하자. $0 \le p < \tfrac12$인 실수 $p$에 대하여
$$
\begin{aligned}
\nu(x, y) &= (1 - p)\,\mu(x, y) \\
&\quad + p\,\mu(x, 1 - y)
\end{aligned}
$$
라 하자. $T$의 원소 $(x, y)$와 그 라벨을 바꾼 $(x, 1 - y)$를 모두 모은 집합을 $\nu$의 표본공간으로 둔다. 자료점마다 라벨이 확률 $p$로 거꾸로 적힌다는 뜻이다.

1. $\nu$가 자료분포이고, 모든 가설 $h$에서 $\operatorname{risk}_\nu(h) = p + (1 - 2p)\operatorname{risk}_\mu(h)$임을 보여라.
2. $\mathcal{H}$가 공집합이 아닌 유한한 가설류이고 $0 < \varepsilon$, $0 < \delta < 1$이라 하자. $\nu$에서 뽑은 길이 $n$인 표본 $s$만 본다고 하자. 다음 조건이면, 확률 $P_{\nu^n}$이 $1 - \delta$ 이상으로 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서 $\operatorname{risk}_\mu(h) \le \operatorname{risk}_\mu(\mathcal{H}) + \varepsilon$임을 보여라.
   $$
   n \ge \frac{2\ln(2|\mathcal{H}|/\delta)}{(1 - 2p)^2\varepsilon^2}
   $$
3. $p = \tfrac12$로 두면 1의 식은 무엇이 되는가? 그때 $\nu$의 표본으로 $\mu$에서의 위험이 작은 가설을 가려낼 수 없는 까닭을 말하라.
:::

:::solution
**1.** $\beta(y) = 1 - y$는 $Y$에서 $Y$로의 전단사이다. [[supervised-learning-problem|학습 문제와 위험]]의 (3)에 의해 $\mu'(x, y) = \mu(x, 1 - y)$는 자료분포이고, 그 표본공간 $T'$은 $T$의 원소의 라벨을 바꾼 것 전체이다. $\nu$의 표본공간은 $T \cup T'$이고 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]에 의해 가산집합이다. $T$ 밖에서 $\mu$를, $T'$ 밖에서 $\mu'$을 $0$으로 쓰면 $\nu = (1 - p)\mu + p\mu'$이므로 $\nu$의 값은 $0$ 이상이고 그 합은 $(1 - p) + p = 1$이다. 따라서 $\nu$는 자료분포이고, 모든 $B \subseteq X \times Y$에서
$$
P_\nu(B) = (1 - p)P_\mu(B) + p\,P_{\mu'}(B)
$$
이다. $B = \{(x, y) : h(x) \ne y\}$로 두자. $P_{\mu'}(B)$는 $h(x) \ne 1 - y$인 $(x, y)$의 $\mu$에 관한 확률이고, 라벨이 둘뿐이므로 이 조건은 $h(x) = y$와 같다. 곧 $P_{\mu'}(B) = 1 - \operatorname{risk}_\mu(h)$이다. 그러므로
$$
\begin{aligned}
\operatorname{risk}_\nu(h) &= (1 - p)\operatorname{risk}_\mu(h) \\
&\quad + p\,(1 - \operatorname{risk}_\mu(h)) \\
&= p + (1 - 2p)\operatorname{risk}_\mu(h)
\end{aligned}
$$
이다.

**2.** $1 - 2p > 0$이므로 1의 식에서 $\mathcal{H}$ 위의 최솟값을 잡으면 $\operatorname{risk}_\nu(\mathcal{H}) = p + (1 - 2p)\operatorname{risk}_\mu(\mathcal{H})$이다. 두 식을 빼면 모든 $h \in \mathcal{H}$에서
$$
\begin{aligned}
&\operatorname{risk}_\nu(h) - \operatorname{risk}_\nu(\mathcal{H}) \\
&\quad = (1 - 2p)\bigl(\operatorname{risk}_\mu(h) - \operatorname{risk}_\mu(\mathcal{H})\bigr)
\end{aligned}
$$
이다. [[uniform-bound-for-finite-classes|유한 가설류의 균등한 어림]]의 (3)을 자료분포 $\nu$와 오차 $(1 - 2p)\varepsilon > 0$에 쓰면, 주어진 $n$에서 확률 $1 - \delta$ 이상으로 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서 왼쪽이 $(1 - 2p)\varepsilon$ 이하이다. 양변을 $1 - 2p$로 나누면 된다. 예컨대 $p = \tfrac25$이면 $(1 - 2p)^2 = \tfrac{1}{25}$이므로 라벨이 바르게 적힌 경우의 한계의 $25$배이다.

**3.** 모든 $h$에서 $\operatorname{risk}_\nu(h) = \tfrac12$이다. 이때 $\nu(x, 0) = \nu(x, 1) = \tfrac12(\mu(x, 0) + \mu(x, 1))$이므로 $\nu$는 입력의 확률만으로 정해진다. 입력의 확률이 같고 라벨이 서로 반대인 두 자료분포 $\mu$와 $\mu'$은 같은 $\nu$를 주어 표본의 확률도 같다. 그런데 $\operatorname{risk}_{\mu'}(h) = 1 - \operatorname{risk}_\mu(h)$이므로 $\mu$에서 위험이 작은 가설은 $\mu'$에서 위험이 크다. 표본은 둘 가운데 어느 쪽인지 알려 주지 않는다.
:::

:::exercise[실현가능할 때에만 배우는 규칙]
$X = \{1\}$, $Y = \{0, 1\}$이고 $c_0$, $c_1$을 값이 $0$, $1$인 가설, $\mathcal{H} = \{c_0, c_1\}$이라 하자. 한 값 규칙 $\mathcal{A}$를 다음과 같이 정한다. 표본의 라벨이 모두 같으면 그 라벨을 값으로 하는 가설을 내놓는다. 두 라벨이 모두 나오면 **더 적게** 나온 라벨을 값으로 하는 가설을 내놓고, 똑같이 나오면 $c_0$을 내놓는다.

1. $\mathcal{A}$가 실현가능한 경우에 $\mathcal{H}$를 PAC 학습함을 보여라.
2. $\mathcal{A}$가 $\mathcal{H}$를 불가지론적으로 PAC 학습하지 않음을 보여라.
:::

:::solution
**1.** $\mu$가 $\mathcal{H}$로 실현가능하면 $\operatorname{risk}_\mu(c_y) = 0$인 $y$가 있다. [[supervised-learning-problem|학습 문제와 위험]]의 (4)의 (ii)에 의해 확률 $1$로 표본의 라벨은 모두 $y$이고, 이때 $\mathcal{A}(s) = c_y$의 위험은 $0$이다. 따라서 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 정의에서 모든 $\varepsilon$, $\delta$에 대하여 $N = 1$로 둘 수 있다.

**2.** $\mu(1, 1) = \tfrac34$, $\mu(1, 0) = \tfrac14$이라 하자. $\operatorname{risk}_\mu(c_1) = \tfrac14$, $\operatorname{risk}_\mu(c_0) = \tfrac34$이므로 $\operatorname{risk}_\mu(\mathcal{H}) = \tfrac14$이다. $\mathcal{A}(s) = c_1$이려면 라벨이 모두 $1$이거나, 라벨 $1$이 라벨 $0$보다 적게 나와야 한다.

앞의 일이 일어날 확률은 $(\tfrac34)^n$이다. 뒤의 일이 일어나면 $\operatorname{risk}_s(c_1) > \tfrac12$이므로 $\operatorname{risk}_s(c_1) - \operatorname{risk}_\mu(c_1) \ge \tfrac14$이고, [[empirical-risk-minimization|경험위험과 경험위험 최소화]]의 (3)의 둘째 부등식에 의해 그 확률은 $\exp(-2n/16) = \exp(-n/8)$ 이하이다. $n \ge 40$이면 두 수의 합은
$$
\bigl(\tfrac34\bigr)^{40} + \exp(-5) < 0.01
$$
이하이다. 따라서 $n \ge 40$인 모든 $n$에서 확률 $0.99$ 이상으로 $\mathcal{A}(s) = c_0$이고, 이때
$$
\begin{aligned}
\operatorname{risk}_\mu(c_0) &= \tfrac34 > \tfrac14 + \tfrac14 \\
&= \operatorname{risk}_\mu(\mathcal{H}) + \tfrac14
\end{aligned}
$$
이다. $\varepsilon = \tfrac14$, $\delta = \tfrac12$에 대하여 정의의 조건을 만족하는 $N$이 없으므로 $\mathcal{A}$는 불가지론적으로 학습하지 않는다. 학습 규칙과 PAC 학습가능성의 (1)의 역은 이 규칙에서 성립하지 않는다.
:::

:::exercise[문턱값에 필요한 표본의 길이]
$k$가 자연수, $X = \{1, \dots, k\}$, $Y = \{0, 1\}$이고 $1 \le a \le k + 1$인 정수 $a$마다 $x \ge a$이면 $h_a(x) = 1$, $x < a$이면 $h_a(x) = 0$이라 하자. $\mathcal{H} = \{h_1, \dots, h_{k+1}\}$이고 $\mu$는 $\mathcal{H}$로 실현가능한 자료분포, $n$은 자연수, $0 \le \varepsilon \le 1$이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{어떤 } h \in \operatorname{ERM}_{\mathcal{H}}(s) \text{에서} \\
   &\qquad \operatorname{risk}_\mu(h) > \varepsilon\bigr) \le 2(1 - \varepsilon)^n
   \end{aligned}
   $$
2. $k = 10^6$, $\varepsilon = 0.1$, $\delta = 0.05$일 때, 1로 충분한 표본의 길이와 [[realizable-bound-for-finite-classes|유한 가설류의 실현가능한 학습]]의 (3)으로 충분한 표본의 길이를 견주어라.
:::

:::solution
**1.** $\operatorname{risk}_\mu(h_b) = 0$인 $b$를 잡는다. [[supervised-learning-problem|학습 문제와 위험]]의 (2)에 의해 $\mu(x, y) > 0$이면 $y = h_b(x)$이다. $h_a$와 $h_b$의 값이 다른 $x$ 전체의 집합을 $D(a)$라 하면
$$
D(a) =
\begin{cases}
\{x : a \le x < b\} & (a \le b) \\
\{x : b \le x < a\} & (a > b)
\end{cases}
$$
이고, $\operatorname{risk}_\mu(h_a)$는 입력이 $D(a)$에 들 확률이다. 따라서 $a' \le a \le b$이거나 $b \le a \le a'$이면 $D(a) \subseteq D(a')$이고 $\operatorname{risk}_\mu(h_a) \le \operatorname{risk}_\mu(h_{a'})$이다.

같은 항목의 (4)의 (ii)에 의해 $\operatorname{risk}_s(h_b) = 0$인 $s$의 확률은 $1$이다. 그런 $s$만 생각하자. [[empirical-risk-minimization|경험위험과 경험위험 최소화]]의 (1)의 (ii)에 의해 $h_a \in \operatorname{ERM}_{\mathcal{H}}(s)$인 것은 정확히 $\operatorname{risk}_s(h_a) = 0$일 때이다. 모든 $i$에서 $y_i = h_b(x_i)$이므로, 이것은 $D(a)$에 드는 $x_i$가 없다는 것과 같다.

*왼쪽.* $a < b$이고 $\operatorname{risk}_\mu(h_a) > \varepsilon$인 $a$가 있으면 그 가운데 가장 큰 것을 $a_1$이라 하자. 그런 모든 $a$에서 $a \le a_1 < b$이므로 $D(a_1) \subseteq D(a)$이다. 그래서 그런 $h_a$ 가운데 하나라도 $\operatorname{ERM}_{\mathcal{H}}(s)$에 들면 $D(a_1)$에 드는 $x_i$가 없고 $\operatorname{risk}_s(h_{a_1}) = 0$이다. 유한 가설류의 실현가능한 학습의 (1)에 의해 이 일의 확률은
$$
(1 - \operatorname{risk}_\mu(h_{a_1}))^n \le (1 - \varepsilon)^n
$$
이하이다. 그런 $a$가 없으면 확률은 $0$이다.

*오른쪽.* $a > b$이고 $\operatorname{risk}_\mu(h_a) > \varepsilon$인 $a$가 있으면 그 가운데 가장 작은 것을 $a_2$라 하자. 그런 모든 $a$에서 $D(a_2) \subseteq D(a)$이므로 같은 계산으로, 그런 $h_a$가 $\operatorname{ERM}_{\mathcal{H}}(s)$에 하나라도 들 확률은 $(1 - \varepsilon)^n$ 이하이다.

$h_b$의 위험은 $0$이므로 위험이 $\varepsilon$보다 큰 가설은 두 경우 가운데 하나에 든다. 두 확률을 더하면([[properties-of-probability|확률의 기본 성질]]의 (4)) 주장을 얻는다.

**2.** [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $2(1 - \varepsilon)^n \le 2\exp(-\varepsilon n)$이고, 이것은 $n \ge \ln(2/\delta)/\varepsilon$이면 $\delta$ 이하이다. 수를 넣으면 $10\ln 40 \approx 36.9$이므로 $n = 37$이면 충분하다. 유한 가설류의 한계로는 $10(\ln(10^6 + 1) + \ln 20) \approx 168.1$이므로 $n = 169$가 필요하다. 1의 한계에는 $k$가 나오지 않는다. 가설마다의 확률을 모두 더하지 않고, 나쁜 가설들의 사건이 포개져 있다는 것을 썼기 때문이다.
:::

:::exercise[입력의 개수와 표본의 길이]
$X$가 원소를 $K \ge 2$개 갖는 유한집합이고 $\mathcal{H} = \{0, 1\}^X$라 하자.

1. $\mathcal{A}$가 아무 학습 규칙이고 $n$이 $n \le K/2$인 자연수이면, $\mathcal{H}$로 실현가능한 자료분포 $\mu$가 있어
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{어떤 } h \in \mathcal{A}(s) \text{에서} \\
   &\qquad \operatorname{risk}_\mu(h) > \tfrac{1}{10}\bigr) \ge \tfrac17
   \end{aligned}
   $$
   임을 보여라.
2. $n \ge 10(K\ln 2 + \ln 10)$이면, $\mathcal{H}$로 실현가능한 모든 자료분포 $\mu$에서 위험이 $\tfrac{1}{10}$보다 큰 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$가 있을 확률이 $\tfrac{1}{10}$ 이하임을 보여라.
3. $K = 100$일 때, $\varepsilon = \delta = \tfrac{1}{10}$에 대한 PAC 학습의 $N$으로서 모든 학습 규칙에서 쓸 수 없는 것과 경험위험 최소화에서 쓸 수 있는 것을 1과 2로 말하라.
:::

:::solution
**1.** $2n \le K$이므로 원소가 $2n$개인 $C \subseteq X$를 잡을 수 있다. [[no-free-lunch-theorem|공짜 점심은 없다]]의 (1)을 $m = n$으로 쓰면 함수 $f : C \to \{0, 1\}$이 있어
$$
P_{\mu_f^n}\Bigl(\operatorname{risk}_{\mu_f}(\mathcal{A}(s)) \ge \frac18\Bigr) \ge \frac17
$$
이다. $f$를 $C$ 밖에서 $0$으로 넓힌 가설은 $\mathcal{H}$의 원소이고 $\mu_f$에서 위험이 $0$이므로 $\mu_f$는 $\mathcal{H}$로 실현가능하다. $\operatorname{risk}_{\mu_f}(\mathcal{A}(s))$는 $\mathcal{A}(s)$의 가설의 위험의 상한이다. 모든 $h \in \mathcal{A}(s)$에서 위험이 $\tfrac{1}{10}$ 이하이면 이 상한도 $\tfrac{1}{10}$ 이하이고 $\tfrac18$보다 작다. 따라서 상한이 $\tfrac18$ 이상이면 위험이 $\tfrac{1}{10}$보다 큰 $h \in \mathcal{A}(s)$가 있고, $\mu = \mu_f$로 두면 된다.

**2.** [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $|\mathcal{H}| = 2^K$이고 $\ln|\mathcal{H}| = K\ln 2$이다. [[realizable-bound-for-finite-classes|유한 가설류의 실현가능한 학습]]의 (3)에 $\varepsilon = \delta = \tfrac{1}{10}$을 넣은 것이다.

**3.** 1에서 $n = 50$이면 확률이 $\tfrac17 > \tfrac{1}{10}$이므로, 어느 학습 규칙에서도 $N \le 50$으로는 안 된다. $10(100\ln 2 + \ln 10) \approx 716.2$이므로 경험위험 최소화에서는 $N = 717$이면 된다. 두 수의 차이는 크지만, 1의 $K/2$와 2의 한계는 모두 $K$의 일차식이다.
:::

:::exercise[좌표 몇 개만 보는 규칙]
$d$가 자연수, $X = \{0, 1\}^d$, $Y = \{0, 1\}$이고 $0 \le k \le d$인 정수 $k$에 대하여 $J_k$를 다음과 같은 가설 $h$ 전체의 집합이라 하자. 원소가 $k$개인 $S \subseteq \{1, \dots, d\}$가 있어, 모든 $i \in S$에서 $x_i = x'_i$인 모든 $x, x' \in X$에서 $h(x) = h(x')$이다. $h$가 $J_k$에 드는 가장 작은 $k$를 $k(h)$로 쓴다.

1. 모든 가설에서 $k(h)$가 정해지고 $|J_k| \le C(d, k)\,2^{2^k}$임을 보여라.
2. 가설 $h$에 $k = k(h)$로 정한 무게
   $$
   w(h) = \frac{1}{2^{k+1}\,C(d, k)\,2^{2^k}}
   $$
   를 주면 무게의 합이 $1$ 이하임을 보여라.
3. $d = 100$, $n = 2000$이라 하자. 모든 자료분포에서, 확률 $0.95$ 이상으로 $k(h) = 2$인 모든 $h$에서 $\operatorname{risk}_\mu(h) < \operatorname{risk}_s(h) + 0.064$임을 보여라. 어느 두 좌표를 볼지는 표본을 보고 정해도 되는가?
:::

:::solution
**1.** $S = \{1, \dots, d\}$이면 조건은 $x = x'$일 때 $h(x) = h(x')$이라는 말이므로 모든 가설이 $J_d$에 든다. 따라서 $h \in J_k$인 $k$가 있고 그 가운데 가장 작은 것이 정해진다.

$S$를 하나 정하자. 조건을 만족하는 $h$의 값 $h(x)$는 $x$의 $S$에 있는 좌표들만으로 정해진다. 곧 $h$는 $\{0, 1\}^S$에서 $\{0, 1\}$로의 함수로 정해지고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 그런 함수는 $2^{2^k}$개이다. 원소가 $k$개인 $S$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(d, k)$개이므로 $|J_k| \le C(d, k)\,2^{2^k}$이다.

**2.** $k(h) = k$인 $h$는 $J_k$의 원소이므로 $C(d, k)\,2^{2^k}$개 이하이고, 그 무게의 합은 $2^{-k-1}$ 이하이다. $k$에 대하여 더하면 전체의 합은
$$
\sum_{k=0}^{d} 2^{-k-1} = 1 - 2^{-d-1} < 1
$$
이하이다.

**3.** 가설은 모두 유한 개이므로 $\mathcal{H}_0 = \{0, 1\}^X$와 2의 무게에 [[occam-bound|오컴 한계]]의 (1)을 쓸 수 있다. $k(h) = 2$이면 $C(100, 2) = 4950$이므로
$$
\begin{aligned}
\ln\frac{1}{w(h)} &= \ln(2^3 \cdot 4950 \cdot 2^4) \\
&= 7\ln 2 + \ln 4950
\end{aligned}
$$
이다. $\delta = 0.05$로 두면
$$
\begin{aligned}
r(h)^2 &= \frac{7\ln 2 + \ln 4950 + \ln 20}{4000} \\
&\approx 0.00409
\end{aligned}
$$
이고 $r(h) \approx 0.0639 < 0.064$이다. 오컴 한계의 (1)에 의해 확률 $0.95$ 이상으로 모든 $h$에서 $\operatorname{risk}_\mu(h) < \operatorname{risk}_s(h) + r(h)$이다.

표본을 보고 정해도 된다. 부등식은 $k(h) = 2$인 모든 $h$에서 한꺼번에 성립하므로, 두 좌표와 그 위의 함수를 어떻게 골랐든 쓸 수 있다. 미리 정해야 하는 것은 무게뿐이다.
:::

:::exercise[남겨 둔 표본으로 고르기]
$k$가 자연수이고 $\mathcal{A}_1, \dots, \mathcal{A}_k$가 한 값 규칙이라 하자. $m$, $l$이 자연수일 때 길이 $m + l$인 표본을 $(s, t)$로 나눈다. $s$의 길이는 $m$, $t$의 길이는 $l$이다. $\mathcal{A}_1(s), \dots, \mathcal{A}_k(s)$ 가운데 $t$에서의 경험위험이 가장 작은 것(여럿이면 번호가 가장 작은 것)을 $\mathcal{B}(s, t)$라 하자.

1. $\mu$가 자료분포이고 $0 < \delta < 1$이면, $P_{\mu^{m+l}}$에 관하여 확률 $1 - \delta$ 이상으로
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(\mathcal{B}(s, t)) \\
   &\quad \le \min_{1 \le i \le k} \operatorname{risk}_\mu(\mathcal{A}_i(s)) \\
   &\qquad + \sqrt{\frac{2\ln(2k/\delta)}{l}}
   \end{aligned}
   $$
   임을 보여라.
2. $\mathcal{H}_1, \dots, \mathcal{H}_k$가 공집합이 아닌 가설류이고 $i$마다 $\mathcal{A}_i$가 $\mathcal{H}_i$를 불가지론적으로 PAC 학습한다고 하자. $n \ge 2$일 때 $m = \lfloor n/2 \rfloor$, $l = n - m$으로 두고 $\mathcal{B}$를 쓰는 규칙이 $\mathcal{H}_1 \cup \dots \cup \mathcal{H}_k$를 불가지론적으로 PAC 학습함을 보여라. $n = 1$에서는 아무 가설이나 하나 정해 둔다.
:::

:::solution
**1.** $s \in T^m$을 정하고 $\mathcal{H}_s = \{\mathcal{A}_1(s), \dots, \mathcal{A}_k(s)\}$라 하자. 이것은 원소가 $1$개 이상 $k$개 이하인 유한한 가설류이고 $t$와 무관하며, $\mathcal{B}(s, t) \in \operatorname{ERM}_{\mathcal{H}_s}(t)$이다. [[uniform-bound-for-finite-classes|유한 가설류의 균등한 어림]]의 (2)를 $\mathcal{H}_s$와 표본 $t$에 쓰면, $P_{\mu^l}$에 관하여 확률 $1 - \delta$ 이상으로
$$
\begin{aligned}
&\operatorname{risk}_\mu(\mathcal{B}(s, t)) \\
&\quad \le \operatorname{risk}_\mu(\mathcal{H}_s) + 2\sqrt{\frac{\ln(2|\mathcal{H}_s|/\delta)}{2l}} \\
&\quad \le \min_i \operatorname{risk}_\mu(\mathcal{A}_i(s)) \\
&\qquad + \sqrt{\frac{2\ln(2k/\delta)}{l}}
\end{aligned}
$$
이다. 마지막 부등식이 깨지는 $(s, t)$에서 $1$, 나머지에서 $0$인 함수를 $g$라 하자. 방금 보인 것은 모든 $s \in T^m$에서 $\mathbb{E}_{\mu^l}(g(s, \cdot)) \le \delta$라는 것이다. [[supervised-learning-problem|학습 문제와 위험]]의 (5)의 (iii)에 의해 $\mathbb{E}_{\mu^{m+l}}(g)$는 이 수들의 $s$에 대한 평균이므로 $\delta$ 이하이다. 이것이 부등식이 깨질 확률이다.

**2.** $\mathcal{H} = \mathcal{H}_1 \cup \dots \cup \mathcal{H}_k$라 하면 $\operatorname{risk}_\mu(\mathcal{H}) = \min_i \operatorname{risk}_\mu(\mathcal{H}_i)$이다. $0 < \varepsilon < 1$, $0 < \delta < 1$이라 하자. [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 정의를 $\mathcal{A}_i$와 $\tfrac{\varepsilon}{2}$, $\tfrac{\delta}{2k}$에 쓰면 자연수 $N_i$가 있어, $m \ge N_i$이면 모든 자료분포에서 $\operatorname{risk}_\mu(\mathcal{A}_i(s)) > \operatorname{risk}_\mu(\mathcal{H}_i) + \tfrac{\varepsilon}{2}$일 확률이 $\tfrac{\delta}{2k}$ 이하이다.

자연수 $N \ge 2$를 $n \ge N$이면 모든 $i$에서 $m \ge N_i$이고
$$
\sqrt{\frac{2\ln(4k/\delta)}{l}} \le \frac{\varepsilon}{2}
$$
이 되게 잡는다. $n$이 커지면 $m$과 $l$이 한없이 커지므로 그런 $N$이 있고, $\mu$와 무관하다. $n \ge N$이고 $\mu$가 아무 자료분포라 하자. $s$에 관한 사건의 $P_{\mu^{m+l}}$에 관한 확률은 학습 문제와 위험의 (5)의 (iii)에 의해 $P_{\mu^m}$에 관한 확률과 같다. 그러므로 $k$개의 확률을 더하면([[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)) 확률 $1 - \tfrac{\delta}{2}$ 이상으로 모든 $i$에서 $\operatorname{risk}_\mu(\mathcal{A}_i(s)) \le \operatorname{risk}_\mu(\mathcal{H}_i) + \tfrac{\varepsilon}{2}$이다. 1을 $\tfrac{\delta}{2}$에 쓴 부등식도 확률 $1 - \tfrac{\delta}{2}$ 이상으로 성립한다. 둘이 모두 성립할 확률은 $1 - \delta$ 이상이고, 그때
$$
\begin{aligned}
&\operatorname{risk}_\mu(\mathcal{B}(s, t)) \\
&\quad \le \min_i \operatorname{risk}_\mu(\mathcal{A}_i(s)) + \frac{\varepsilon}{2} \\
&\quad \le \min_i \operatorname{risk}_\mu(\mathcal{H}_i) + \varepsilon \\
&\quad = \operatorname{risk}_\mu(\mathcal{H}) + \varepsilon
\end{aligned}
$$
이다. 따라서 이 규칙은 $\mathcal{H}$를 불가지론적으로 PAC 학습한다.
:::
