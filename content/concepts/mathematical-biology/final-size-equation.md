---
title: 최종 규모 방정식
title_en: The Final Size Equation
aliases: [최종 크기 방정식, 유행의 최종 규모, 최종 규모 식, final size equation, final size relation, final size of an epidemic]
kind: theorem
field: mathematical-biology
msc: ["92D30", "26A48", "34D05"]
level: undergrad
proof: full
summary: "SIR 모형에서 감염이 끝났을 때 한 번이라도 걸린 비율을 미분방정식을 풀지 않고 방정식 하나의 해로 구한다. 그 해가 언제 0 뿐이고 언제 양수인 것이 하나 더 있는지를 재생산수로 가르고, 처음 감염된 비율을 0 으로 보낼 때의 극한을 구한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative, chain-rule, one-sided-limit, limit-at-infinity, derivative-rules, sir-epidemic-model, exponential-function, natural-logarithm, derivative-and-monotonicity, laws-of-logarithm, intermediate-value-theorem]
sources:
  - ref: britton-pardoux-stochastic-epidemics
    loc: "1부 2.1절 식 (2.1.2)와 그 유도, Figure 2.1.2 (p.24), 식 (2.1.3)과 Exercise 2.1.1 (p.25), 3.3절 식 (3.3.2) (p.51)"
    checked: original
    note: "출처의 z 와 R0 가 이 항목의 z 와 𝓡 이다. (2.1.2)는 처음 감염된 비율 ε 을 작다고 보아 버린 식이고, 이 항목의 (3)이 ε 을 남긴 식과 그 극한을 따로 적는다. 해의 개수는 출처의 Exercise 2.1.1 과 3.3절의 (3.3.2) 아래에 있는 내용이다. 연습문제의 힌트는 f(z) = e^(−R0 z) + z − 1 의 모양을 보라는 것이고, 이 항목은 방정식을 𝓡 에 대하여 풀어 −ln(1 − z)/z 가 순증가임을 쓴다. 출처의 (2.1.3)은 처음부터 면역인 비율이 있는 꼴이고, 이 항목의 (1)에서 회복한 사람의 처음 비율이 0 이 아닌 경우에 해당한다. Figure 2.1.2 는 최종 규모를 R0 의 함수로 그린 것이고, 예시 '재생산수마다 본 최종 규모' 는 그 그래프의 값을 몇 곳에서 적은 것과 같은 발상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\beta$, $\gamma$는 양수이고 $\mathcal{R} = \beta/\gamma$이다. 집합 $M$, 최대 해 $\varphi_x = (S, I, R)$와 극한 $S_\infty$는 이 $\beta$, $\gamma$의 [[sir-epidemic-model|SIR 모형]]의 것이고, $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]], 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 다음이 성립한다.

1. (한 해의 최종 규모) $x \in M$이고 $x_1$과 $x_2$가 양수이면, $S_\infty$는 $0 < y \le x_1$인 실수 $y$ 가운데
   $$
   \ln\frac{x_1}{y} = \mathcal{R}(1 - x_3 - y)
   $$
   를 만족하는 단 하나의 수이다.
2. (최종 규모 방정식) $0 \le z \le 1$인 $z$에 대한 방정식
   $$
   1 - z = \exp(-\mathcal{R}z)
   $$
   를 **최종 규모 방정식**(final size equation)이라 한다. $z = 0$은 언제나 그 해이다.
   - (i) $\mathcal{R} \le 1$이면 해는 $0$뿐이다.
   - (ii) $1 < \mathcal{R}$이면 $0$이 아닌 해가 정확히 하나 있다. 그것을 $z(\mathcal{R})$로 쓰면
     $$
     \begin{aligned}
     1 - \frac{1}{\mathcal{R}} &< z(\mathcal{R}), \\
     z(\mathcal{R}) &< 1 - \exp(-\mathcal{R}), \\
     z(\mathcal{R}) &< 2(\mathcal{R} - 1)
     \end{aligned}
     $$
     이다.
   - (iii) $1 < \mathcal{R}$에서 $z(\mathcal{R})$는 $\mathcal{R}$에 대하여 순증가하고, $\mathcal{R}$이 $1$에 오른쪽에서 다가갈 때 $0$으로, $\infty$로 갈 때 $1$로 수렴한다.
3. (처음 감염된 비율이 작을 때) $0 < \varepsilon < 1$이고 $x = (1 - \varepsilon, \varepsilon, 0)$이라 하자. $z_\varepsilon = 1 - S_\infty$라 하면 $\varepsilon < z_\varepsilon < 1$이고, $z_\varepsilon$은 $0 \le z \le 1$에서
   $$
   \begin{aligned}
   &1 - z \\
   &\quad = (1 - \varepsilon)\exp(-\mathcal{R}z)
   \end{aligned}
   $$
   의 단 하나의 해이다. $z_0$을 $\mathcal{R} \le 1$이면 $0$, $1 < \mathcal{R}$이면 $z(\mathcal{R})$라 하자. $z_\varepsilon$은 $\varepsilon$에 대하여 순증가하고 $z_0 < z_\varepsilon$이며, $\varepsilon$이 $0$에 오른쪽에서 다가갈 때 $z_0$으로 수렴한다.
:::

:::english
Let $\beta$, $\gamma$ be positive and $\mathcal{R} = \beta/\gamma$. The set $M$, the maximal solution $\varphi_x = (S, I, R)$ and the limit $S_\infty$ are those of the SIR model with these $\beta$, $\gamma$, $\exp$ and $\ln$ are those of the entries on the exponential function and the natural logarithm, and strict increase is that of the entry on derivatives and monotonicity. Then the following hold.

1. (Final size of one solution) If $x \in M$ and $x_1$ and $x_2$ are positive, then $S_\infty$ is the only real $y$ with $0 < y \le x_1$ that satisfies
   $$
   \ln\frac{x_1}{y} = \mathcal{R}(1 - x_3 - y).
   $$
2. (Final size equation) The equation
   $$
   1 - z = \exp(-\mathcal{R}z)
   $$
   for $z$ with $0 \le z \le 1$ is called the **final size equation**. $z = 0$ is always a solution.
   - (i) If $\mathcal{R} \le 1$, then $0$ is the only solution.
   - (ii) If $1 < \mathcal{R}$, there is exactly one solution other than $0$. Writing $z(\mathcal{R})$ for it, we have
     $$
     \begin{aligned}
     1 - \frac{1}{\mathcal{R}} &< z(\mathcal{R}), \\
     z(\mathcal{R}) &< 1 - \exp(-\mathcal{R}), \\
     z(\mathcal{R}) &< 2(\mathcal{R} - 1).
     \end{aligned}
     $$
   - (iii) For $1 < \mathcal{R}$, $z(\mathcal{R})$ is strictly increasing in $\mathcal{R}$, and it converges to $0$ as $\mathcal{R}$ tends to $1$ from the right and to $1$ as $\mathcal{R}$ tends to $\infty$.
3. (A small initial infected fraction) Let $0 < \varepsilon < 1$ and $x = (1 - \varepsilon, \varepsilon, 0)$. Put $z_\varepsilon = 1 - S_\infty$. Then $\varepsilon < z_\varepsilon < 1$, and $z_\varepsilon$ is the only solution of
   $$
   \begin{aligned}
   &1 - z \\
   &\quad = (1 - \varepsilon)\exp(-\mathcal{R}z)
   \end{aligned}
   $$
   in $0 \le z \le 1$. Let $z_0$ be $0$ if $\mathcal{R} \le 1$ and $z(\mathcal{R})$ if $1 < \mathcal{R}$. Then $z_\varepsilon$ is strictly increasing in $\varepsilon$, $z_0 < z_\varepsilon$, and $z_\varepsilon$ converges to $z_0$ as $\varepsilon$ tends to $0$ from the right.
:::

## 직관

처음에 회복한 사람이 없었다면, 감염이 끝났을 때 한 번이라도 걸린 사람의 비율은 $z = 1 - S_\infty$입니다. 걸리지 않고 남은 비율 $1 - z$는 얼마일까요. 한 사람이 끝까지 걸리지 않을 몫은, 그동안 모든 감염된 사람이 그 사람에게 준 압력을 지수에 올린 것입니다. 그 압력의 합은 걸린 사람의 비율 $z$에 한 사람이 옮기는 수 $\mathcal{R}$을 곱한 것이고, 그래서 $1 - z = \exp(-\mathcal{R}z)$가 됩니다. 압력이 $z$로 정해지고 $z$가 다시 압력으로 정해지므로 양쪽에 $z$가 나타납니다.

양변의 그래프를 그리면 $z = 0$에서 만나는 직선과 볼록한 곡선입니다. 곡선의 처음 기울기 $-\mathcal{R}$이 직선의 기울기 $-1$보다 더 가파를 때에만 곡선이 아래로 내려갔다가 직선을 다시 만납니다. 두 번째 만나는 점이 $z(\mathcal{R})$입니다.

이 항목의 좋은 점은 시간을 잊어도 된다는 것입니다. 해가 어떤 길로 갔는지 몰라도 어디에서 끝나는지는 방정식 하나가 정합니다.

## 증명

:::idea
(1)은 SIR 모형에서 얻은 $S_\infty$의 식을 로그로 옮긴 것이고, 해가 하나뿐임은 두 변의 차의 증감에서 나온다. (2)는 방정식을 $\mathcal{R}$에 대하여 풀어 $\mathcal{R} = -\ln(1 - z)/z$로 읽고, 오른쪽이 $z$에 대하여 순증가함을 보인다. (3)도 방정식을 $\varepsilon$에 대하여 푼다.
:::

:::hint
(2)에서 $0 < z < 1$일 때 방정식을 $\mathcal{R} = \cdots$의 꼴로 고쳐 보라.
:::

:::hint
$0 < w < 1$에서 $-\ln(1 - w)$는 $w/(1 - w)$보다 작다. 이것을 몫의 도함수에 넣어 보라.
:::

:::hint
(3)의 방정식을 $\varepsilon = \cdots$로 고치고, 오른쪽이 $1 - 1/\mathcal{R} < z$에서 순증가함을 보여라.
:::

:::proof
**(1)** SIR 모형의 (3)에 의해 $0 < S_\infty < x_1$이고 $S_\infty = x_1\exp(-\mathcal{R}(1 - S_\infty - x_3))$이다. 지수함수의 (1)에 의해 $S_\infty$는 적어 둔 식을 만족한다. 해가 하나뿐임을 보인다. 양수 $y$에 대하여
$$
\begin{aligned}
F(y) &= \ln y - \ln x_1 \\
&\quad + \mathcal{R}(1 - x_3 - y)
\end{aligned}
$$
라 하자. [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 적어 둔 식은 $F(y) = 0$과 같다. $F'(y) = 1/y - \mathcal{R}$이므로 도함수와 증가·감소의 (3), (4)에 의해 $F$는 $0 < y \le 1/\mathcal{R}$에서 순증가하고 $1/\mathcal{R} \le y$에서 순감소한다. 또 $F(x_1) = \mathcal{R}(1 - x_3 - x_1) = \mathcal{R}x_2 > 0$이다. $x_1 \le 1/\mathcal{R}$이면 $F$는 $0 < y \le x_1$에서 순증가하므로 거기에서 $0$인 점은 많아야 하나이다. $1/\mathcal{R} < x_1$이면 $1/\mathcal{R} \le y \le x_1$에서 $F(y) \ge F(x_1) > 0$이므로 $0$인 점은 $0 < y < 1/\mathcal{R}$에만 있고, 거기에서 $F$가 순증가하므로 많아야 하나이다.

**(2)** $z = 0$은 해이고, $z = 1$은 $0 < \exp(-\mathcal{R})$이므로 해가 아니다. $0 < w < 1$인 $w$에 대하여
$$
q(w) = \frac{-\ln(1 - w)}{w}
$$
라 하자. 지수함수의 (1)에 의해 $0 < z < 1$인 $z$가 해인 것은 정확히 $q(z) = \mathcal{R}$일 때이다.

먼저 $0 < w < 1$에서
$$
\begin{aligned}
w + \frac{w^2}{2} &< -\ln(1 - w) \\
&< \frac{w}{1 - w}
\end{aligned}
$$
임을 보인다. 둘째 부등식은 자연로그의 (6)의 $1 - u^{-1} < \ln u$에 $u = 1 - w$를 넣은 것이다. $0 \le w < 1$에서 $-\ln(1 - w) - w - w^2/2$의 도함수는
$$
\frac{1}{1 - w} - 1 - w = \frac{w^2}{1 - w}
$$
이고 $0 < w$에서 양수이므로, 이 함수는 $w = 0$에서의 값 $0$보다 $0 < w < 1$에서 크다. 이것이 첫째 부등식이다. $w$로 나누면
$$
1 + \frac{w}{2} < q(w) < \frac{1}{1 - w}
$$
이다. 이 두 부등식을 $q$의 어림이라 부르자. 또
$$
\begin{aligned}
q'(w) &= \frac{1}{w^2}\Bigl(\frac{w}{1 - w} \\
&\qquad + \ln(1 - w)\Bigr)
\end{aligned}
$$
는 둘째 부등식에 의해 양수이므로 $q$는 순증가한다.

(i) $\mathcal{R} \le 1$이면 $q$의 어림에 의해 $0 < w < 1$에서 $\mathcal{R} \le 1 < q(w)$이므로 $0$ 이외의 해가 없다.

(ii) $1 < \mathcal{R}$이라 하자. $a = 1 - 1/\mathcal{R}$, $b = 1 - \exp(-\mathcal{R})$라 하면 둘은 $0$과 $1$ 사이의 수이다. $q$의 어림에 의해 $q(a) < 1/(1 - a) = \mathcal{R}$이고, $b < 1$이므로 $q(b) = \mathcal{R}/b > \mathcal{R}$이다. $q$가 순증가하므로 $a < b$이고, $q$는 연속이므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $q(z) = \mathcal{R}$인 $z$가 $a$와 $b$ 사이에 있다. $q$가 순증가하므로 그런 $z$는 하나뿐이다. 이 $z$에서 $q$의 어림에 의해 $1 + z/2 < \mathcal{R}$이므로 $z < 2(\mathcal{R} - 1)$이다.

(iii) $1 < \mathcal{R} < \mathcal{R}'$이면 $q(z(\mathcal{R})) < q(z(\mathcal{R}'))$이고 $q$가 순증가하므로 $z(\mathcal{R}) < z(\mathcal{R}')$이다. (ii)에서 $0 < z(\mathcal{R}) < 2(\mathcal{R} - 1)$이고 $1 - 1/\mathcal{R} < z(\mathcal{R}) < 1$이므로 두 극한이 나온다.

**(3)** $x \in M$이고 $x_1 = 1 - \varepsilon$, $x_2 = \varepsilon$은 양수이다. SIR 모형의 (3)에 의해 $0 < S_\infty < 1 - \varepsilon$이므로 $\varepsilon < z_\varepsilon < 1$이고, $S_\infty = 1 - z_\varepsilon$을 그 항목의 $S_\infty$의 식에 넣으면 $z_\varepsilon$은 해이다. 또 그 항목의 (3)의 (ii)에 의해 $1 - 1/\mathcal{R} < z_\varepsilon$이다.

해가 하나뿐임을 보인다. $z = 1$이면 왼쪽은 $0$이고 오른쪽은 양수이므로 해가 아니다. $0 \le z < \varepsilon$이면 오른쪽은 $1 - \varepsilon$ 이하이고 왼쪽은 $1 - \varepsilon$보다 크므로 해가 아니다. $\varepsilon \le z < 1$인 해 $z$에 대하여 $y = 1 - z$는 $0 < y \le x_1$이고 (1)의 식을 만족하므로 $y = S_\infty$, 곧 $z = z_\varepsilon$이다.

$0 \le z \le 1$에서
$$
e(z) = 1 - (1 - z)\exp(\mathcal{R}z)
$$
라 하자. 방정식은 $e(z) = \varepsilon$과 같으므로 $e(z_\varepsilon) = \varepsilon$이고, $z_0$은 최종 규모 방정식의 해이므로 $e(z_0) = 0$이다. 도함수는
$$
\begin{aligned}
e'(z) &= \exp(\mathcal{R}z) \\
&\quad \cdot \bigl(1 - \mathcal{R}(1 - z)\bigr)
\end{aligned}
$$
이고 $1 - 1/\mathcal{R} < z$에서 양수이다. $d$를 $0$과 $1 - 1/\mathcal{R}$ 가운데 작지 않은 수라 하면 $d < 1$이고, $e$는 연속이며 $d < z \le 1$에서 도함수가 양수이므로 $d \le z \le 1$에서 순증가한다. (2)의 (ii)에 의해 $1 < \mathcal{R}$이면 $d < z_0$이고, $\mathcal{R} \le 1$이면 $d = 0 = z_0$이다. 어느 경우에나 $z_0$과 모든 $z_\varepsilon$은 $d \le z \le 1$에 든다.

따라서 $e$의 값의 크기 순서가 $z$의 크기 순서와 같다. $e(z_0) = 0 < \varepsilon = e(z_\varepsilon)$에서 $z_0 < z_\varepsilon$이고, $\varepsilon < \varepsilon'$이면 $z_\varepsilon < z_{\varepsilon'}$이다. $\eta$가 $z_0 + \eta < 1$인 양수이면 $0 < e(z_0 + \eta)$이고, $0 < \varepsilon < e(z_0 + \eta)$인 모든 $\varepsilon < 1$에서 $z_0 < z_\varepsilon < z_0 + \eta$이다. 이것이 $z_\varepsilon$이 $z_0$으로 수렴한다는 뜻이다.
:::

## 예시와 반례

:::example[재생산수마다 본 최종 규모]
계산기로 방정식을 풀면 $z(1.1)$은 약 $0.176$, $z(1.2)$는 약 $0.314$, $z(2)$는 약 $0.797$, $z(2.5)$는 약 $0.893$입니다. 재생산수는 모두 만든 수입니다. $\mathcal{R}$이 $1$을 조금 넘을 때 $z(\mathcal{R})$는 $0$에서부터 이어져 올라가고, 그 값은 (2)의 어림 $2(\mathcal{R} - 1)$, 곧 $\mathcal{R} = 1.1$이면 $0.2$보다 조금 작습니다.
:::

:::example[처음 감염된 비율을 남긴 식]
$\mathcal{R} = 2$이고 $\varepsilon = 0.01$이면 $z_\varepsilon$은 약 $0.800$이고, $\varepsilon = 0.1$이면 약 $0.828$입니다. $\varepsilon$을 $0$으로 보낸 값은 $z(2)$, 약 $0.797$입니다. $z_\varepsilon$에는 처음부터 감염되어 있던 비율 $\varepsilon$도 들어 있습니다.
:::

:::example[재생산수가 정확히 1 일 때]
$\mathcal{R} = 1$이면 최종 규모 방정식의 해는 $0$뿐입니다. 그러나 $\varepsilon = 0.01$일 때 $z_\varepsilon$은 약 $0.135$로, $\varepsilon$의 열 배가 넘습니다. $\varepsilon$을 $0$으로 보내면 $z_\varepsilon$도 $0$으로 가지만 $\varepsilon$에 비례해서 작아지지는 않습니다.
:::

:::counterexample[S 가 문턱에 닿는 순간 새 감염이 멈춘다는 짐작]
$1 < \mathcal{R}$이고 처음에 거의 모두가 아직 걸리지 않았다고 합시다. $S$가 $1/\mathcal{R}$까지 내려오면 $I$는 줄기 시작합니다. 그러나 그때 $I$는 가장 큰 값을 가지므로 새로 감염되는 사람은 계속 생깁니다. 그래서 마지막에 걸린 비율은 $1 - 1/\mathcal{R}$을 넘습니다. $\mathcal{R} = 2$이면 $1 - 1/\mathcal{R}$은 $0.5$이지만 $z(2)$는 약 $0.797$입니다.
:::

## 확인 질문

:::check[$1 < \mathcal{R}$일 때 해 $z = 0$은 어떤 처음 값에 해당합니까?]
감염된 사람이 처음부터 없는 경우입니다. 그때는 $S = 1$이 그대로 유지되므로 걸린 비율이 $0$입니다. 처음에 회복한 사람이 없고 감염된 비율이 양수이면 (3)에 의해 걸리는 비율은 $z(\mathcal{R})$보다 크고, 그 비율을 아무리 줄여도 $0$에 가까워지지 않습니다.
:::

:::check[처음에 회복한 사람의 비율 $x_3$이 있으면 (1)의 식은 어떻게 달라집니까?]
$x_3$이 양수이면 $1 - x_3 - y$는 그동안 새로 회복한 사람의 비율입니다. 처음부터 회복해 있던 사람은 아무에게도 옮기지 않으므로 그만큼을 빼는 것입니다. $x_3 = 0$이고 $x_1$을 $1$로 바꾸어 쓰면 $y = 1 - z$에 대한 최종 규모 방정식이 됩니다.
:::
