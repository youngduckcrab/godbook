---
title: 0 위에 머문 시간
title_en: Time Spent on the Positive Side
aliases: [앞서 있던 시간, 양의 쪽에 머문 시간, 걷기의 체류 시간, time in the lead, occupation time of the positive half-line]
kind: theorem
field: probability
msc: ["60G50", "60C05"]
level: undergrad
summary: 2m 걸음의 단순 걷기에서 0 위에 있는 걸음의 개수는 언제나 짝수이고, 그것이 2k 일 확률은 마지막으로 0 에 있던 시각이 2k 일 확률과 같다. 줄곧 한쪽에 머무는 경우가 가장 그럴듯하고 절반씩 머무는 경우가 가장 드물다.
requires: [simple-walk-on-integers, last-visit-to-zero, random-variable-and-its-distribution, first-return-of-simple-walk, strong-induction]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.3 Arc Sine Laws, Theorem 12.4 p.494–495 (25020–25112줄), Exercises 의 1 p.496 (25153–25165줄); 1.1 Simulation of Discrete Probabilities, Example 1.4 p.5–7 (403–476줄)"
    checked: original
    note: "(2)가 Theorem 12.4 이고 증명의 길도 출처와 같다: 처음 돌아온 시각으로 경우를 나누고 귀납 가정과 갱신 등식(출처의 Theorem 12.2)을 쓴다. 출처는 걸음 뒤의 위치가 양수이거나, 그 위치가 0 이고 바로 앞의 위치가 양수일 때 앞선 것으로 정하고, 이것은 이 항목의 정의와 같은 조건이다. 출처의 귀납 단계는 길이를 2m 으로 두고 시작해 'm < n' 이라고 가정한 뒤 식의 첨자에 2n 과 2m 을 섞어 쓴다. k = 0 과 k = m 은 연습문제 12.1.7 로 미루는데, 그 연습문제는 0 으로 돌아오지 않을 확률을 묻고 줄곧 0 이상일 확률은 연습문제 12.1.8 에 있다. Example 1.4 는 동전을 40번 던지는 놀이에서 앞선 횟수의 분포를 모의실험으로 보이고, 앞선 횟수가 20 인 경우가 가장 드물고 0 이나 40 인 경우가 가장 잦다고 적는다. 12.3절의 연습문제 1 은 걸음이 어느 쪽에 있는지를 1 과 −1 로 적은 것의 평균의 극한 분포를 구하게 한다. 예시 '마흔 번 던지기에서 앞선 횟수'가 Example 1.4 의 놀이이다. 12.3절도 Theorem 12.4 뒤에 40번 던지는 놀이를 10,000번 모의실험한 분포를 그림(Figure 12.2, p.495)으로 싣는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathsf{W}_n$, 위치 $s_t(\omega)$, 확률 $P_n$, $u_{2m} = P_{2m}(s_{2m} = 0)$은 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 것이고, $\mathsf{L}_{2m}$은 [[last-visit-to-zero|마지막으로 0 에 있던 시각]]의 것이다. 같은 분포를 갖는다는 말은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다.

$n$이 $0$ 이상인 정수이고 $\omega \in \mathsf{W}_n$이며 $1 \le t \le n$이라 하자. $s_{t-1}(\omega) > 0$이거나 $s_t(\omega) > 0$일 때 $\omega$의 $t$번째 걸음이 **$0$ 위에 있다**고 하고, $s_{t-1}(\omega) < 0$이거나 $s_t(\omega) < 0$일 때 **$0$ 아래에 있다**고 한다. $0$ 이상인 정수 $m$과 $\omega \in \mathsf{W}_{2m}$에 대하여 $0$ 위에 있는 걸음의 개수를 $\mathsf{U}_{2m}(\omega)$로 쓴다.

다음이 성립한다. 아래에서 $m$은 $0$ 이상인 정수이다.

1. (두 쪽 가운데 하나) 모든 걸음은 $0$ 위에 있거나 $0$ 아래에 있고, 둘 다인 걸음은 없다. $\omega \in \mathsf{W}_{2m}$이면 $\mathsf{U}_{2m}(-\omega) = 2m - \mathsf{U}_{2m}(\omega)$이다. $\mathsf{U}_{2m}(\omega) = 2m$인 것은 정확히 $0 \le t \le 2m$인 모든 정수 $t$에서 $s_t(\omega) \ge 0$일 때이다.
2. (분포) $\mathsf{U}_{2m}(\omega)$는 언제나 짝수이고, $0 \le k \le m$인 정수 $k$에 대하여
   $$
   P_{2m}(\mathsf{U}_{2m} = 2k) = u_{2k}\,u_{2m-2k}
   $$
   이다.
3. (마지막으로 $0$에 있던 시각과의 비교) $\mathsf{U}_{2m}$과 $\mathsf{L}_{2m}$은 같은 분포를 갖는다. $m \ge 1$이면 두 함수는 서로 다르다.
:::

:::english
The set $\mathsf{W}_n$, the positions $s_t(\omega)$, the probability $P_n$ and $u_{2m} = P_{2m}(s_{2m} = 0)$ are as in the entry on the simple walk on the integers, and $\mathsf{L}_{2m}$ is as in the entry on the last visit to $0$. Being identically distributed is as in the entry on random variables and their distributions.

Let $n$ be a nonnegative integer, $\omega \in \mathsf{W}_n$ and $1 \le t \le n$. We say that the $t$th step of $\omega$ is **above $0$** when $s_{t-1}(\omega) > 0$ or $s_t(\omega) > 0$, and that it is **below $0$** when $s_{t-1}(\omega) < 0$ or $s_t(\omega) < 0$. For an integer $m \ge 0$ and $\omega \in \mathsf{W}_{2m}$, the number of steps above $0$ is written $\mathsf{U}_{2m}(\omega)$.

The following hold. Below, $m$ is a nonnegative integer.

1. (One of two sides) Every step is above $0$ or below $0$, and no step is both. If $\omega \in \mathsf{W}_{2m}$, then $\mathsf{U}_{2m}(-\omega) = 2m - \mathsf{U}_{2m}(\omega)$. We have $\mathsf{U}_{2m}(\omega) = 2m$ exactly when $s_t(\omega) \ge 0$ for every integer $t$ with $0 \le t \le 2m$.
2. (Distribution) $\mathsf{U}_{2m}(\omega)$ is always even, and for an integer $k$ with $0 \le k \le m$,
   $$
   P_{2m}(\mathsf{U}_{2m} = 2k) = u_{2k}\,u_{2m-2k}.
   $$
3. (Comparison with the last visit to $0$) $\mathsf{U}_{2m}$ and $\mathsf{L}_{2m}$ are identically distributed. If $m \ge 1$, they are different functions.
:::

## 직관

경로를 꺾은선으로 그리면 $t$번째 걸음은 시각 $t - 1$과 $t$ 사이의 선분입니다. 한 걸음에 한 칸만 옮기므로 이 선분은 수평축을 가로지르지 않고 축의 위쪽이나 아래쪽에만 있습니다. $\mathsf{U}_{2m}$은 위쪽에 있는 선분의 개수이고, 동전 던지기 놀이에서는 앞서 있던 횟수입니다. 점수가 같아진 순간의 걸음은 바로 앞에 앞서 있던 쪽의 것으로 칩니다.

공정한 놀이이니 앞서 있던 횟수는 절반쯤일 것 같습니다. 그러나 $m \ge 2$이면 확률은 양 끝이 가장 크고 가운데로 갈수록 작아집니다. 한번 한쪽으로 멀어지면 $0$으로 돌아오는 데 오래 걸리는 일이 잦아서, 한쪽에 오래 머무는 경로가 많기 때문입니다.

증명은 경로를 처음 $0$으로 돌아온 시각에서 자릅니다. 그때까지는 줄곧 한쪽에 있었고, 그 뒤는 더 짧은 걷기입니다. 처음 토막이 위쪽이었느냐 아래쪽이었느냐에 따라 나오는 두 합이 [[first-return-of-simple-walk|단순 걷기가 처음 0 으로 돌아오는 시각]]의 갱신 등식 (3)으로 똑같이 정리됩니다.

## 증명

:::idea
$m$에 대한 강한 귀납법을 씁니다. 줄곧 한쪽에 머무는 경로는 따로 세고, 나머지는 처음 $0$으로 돌아온 시각에서 잘라 짧은 걷기로 옮깁니다.
:::

:::hint
$0 < 2k < 2m$이면 경로는 $0$으로 돌아온 적이 있습니다. 처음 돌아온 시각이 $2j$이고 그때까지 위쪽에 있었다면, 남은 $2m - 2j$걸음 가운데 $0$ 위에 있는 것은 몇 개일까요?
:::

:::hint
합 $\sum_{j=1}^{k} f_{2j}\,u_{2k-2j}$는 무엇과 같을까요?
:::

:::proof
[[simple-walk-on-integers|정수 위의 단순 걷기]]의 번호를 "걷기의 (4)"처럼, [[first-return-of-simple-walk|단순 걷기가 처음 0 으로 돌아오는 시각]]의 번호를 "귀환의 (2)"처럼 쓰고 $f_{2j}$도 그 항목의 것이다.

**1의 증명.** $s_{t-1}(\omega)$와 $s_t(\omega)$는 차가 $1$인 두 정수이다. 둘이 모두 $0$일 수 없으므로 하나는 양수이거나 음수이고, 하나가 양수이고 다른 하나가 음수이면 차가 $2$ 이상이어서 모순이다. 이것이 첫 문장이다. $s_t(-\omega) = -s_t(\omega)$이므로 $-\omega$에서 $0$ 위에 있는 걸음은 정확히 $\omega$에서 $0$ 아래에 있는 걸음이고, 첫 문장에 의해 그 개수는 $2m - \mathsf{U}_{2m}(\omega)$이다. $\mathsf{U}_{2m}(\omega) = 2m$인 것은 정확히 $0$ 아래에 있는 걸음이 없을 때, 곧 $0 \le t \le 2m$인 어느 $t$에서도 $s_t(\omega) < 0$이 아닐 때이다($m = 0$이면 시각은 $0$뿐이고 $s_0(\omega) = 0$이다).

**2의 증명.** $m$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $m = 0$이면 $\mathsf{U}_0 = 0$이고 확률은 $1 = u_0 u_0$이다. $m \ge 1$이고 $m$보다 작은 $0$ 이상의 정수에서 모두 성립한다고 하자.

*줄곧 한쪽에 있는 경로.* (1)과 귀환의 (2)의 (ii)에 의해 $P_{2m}(\mathsf{U}_{2m} = 2m) = u_{2m} = u_{2m} u_0$이다. (1)과 걷기의 (5)에 의해 $P_{2m}(\mathsf{U}_{2m} = 0) = P_{2m}(\mathsf{U}_{2m} = 2m) = u_{2m} = u_0 u_{2m}$이다. 이것이 $k = m$과 $k = 0$인 경우이다.

*처음 돌아온 시각에서 자르기.* $\omega$가 처음 $0$으로 돌아오는 시각이 $2j$($1 \le j \le m$)라 하자. 걷기의 (1)의 (ii)에 의해 $0 < t < 2j$인 $s_t(\omega)$는 모두 양수이거나 모두 음수이므로 처음 $2j$걸음은 모두 $0$ 위에 있거나 모두 $0$ 아래에 있다. $\beta = \omega_{> 2j}$로 두면 $s_{2j+i}(\omega) = s_i(\beta)$이므로 나머지 걸음 가운데 $0$ 위에 있는 것은 $\mathsf{U}_{2m-2j}(\beta)$개이다. 따라서
$$
\begin{gathered}
\mathsf{U}_{2m}(\omega) = 2j + \mathsf{U}_{2m-2j}(\beta) \\
\text{또는} \\
\mathsf{U}_{2m}(\omega) = \mathsf{U}_{2m-2j}(\beta)
\end{gathered}
$$
이고, 앞의 것은 처음 $2j$걸음이 $0$ 위에 있을 때, 뒤의 것은 $0$ 아래에 있을 때이다. 귀납 가정에 의해 $\mathsf{U}_{2m-2j}(\beta)$는 짝수이므로 $\mathsf{U}_{2m}(\omega)$도 짝수이다. $0$으로 돌아오지 않는 $\omega$에서는 위치가 시각 $1$부터 모두 양수이거나 모두 음수이므로 $\mathsf{U}_{2m}(\omega)$는 $2m$이거나 $0$이고 역시 짝수이다.

*$1 \le k \le m - 1$인 경우.* $\mathsf{U}_{2m}(\omega) = 2k$이면 $\omega$는 $0$으로 돌아온 적이 있다. 처음 돌아오는 시각이 $2j$이고 처음 $2j$걸음이 $0$ 위에 있는 $\mathsf{W}_{2j}$의 열의 확률은 걷기의 (5)에 의해 $\tfrac12 f_{2j}$이고, $0$ 아래에 있는 것도 $\tfrac12 f_{2j}$이다. 위쪽일 때 $\mathsf{U}_{2m}(\omega) = 2k$인 것은 $\mathsf{U}_{2m-2j}(\beta) = 2k - 2j$일 때이고 이것은 $j \le k$에서만 가능하다. 이때 $0 \le k - j \le m - j$이다. 아래쪽일 때는 $\mathsf{U}_{2m-2j}(\beta) = 2k$일 때이고 이것은 $k \le m - j$, 곧 $j \le m - k$에서만 가능하다. 걷기의 (4)의 (ii)와 귀납 가정에 의해
$$
\begin{aligned}
&P_{2m}(\mathsf{U}_{2m} = 2k) \\
&\ = \frac12 \sum_{j=1}^{k} f_{2j}\,u_{2k-2j}\,u_{2m-2k} \\
&\quad + \frac12 \sum_{j=1}^{m-k} f_{2j}\,u_{2k}\,u_{2m-2k-2j}
\end{aligned}
$$
이다. $k$와 $m - k$는 자연수이므로 귀환의 (3)에 의해 첫째 합은 $u_{2k}\,u_{2m-2k}$이고 둘째 합도 $u_{2k}\,u_{2m-2k}$이다. 그러므로 확률은 $u_{2k}\,u_{2m-2k}$이다.

**3의 증명.** (2)와 [[last-visit-to-zero|마지막으로 0 에 있던 시각]]의 (1)에 의해 $0 \le k \le m$에서 두 확률이 같다. 두 함수의 값은 모두 $0$ 이상 $2m$ 이하인 짝수이므로 다른 값의 확률은 둘 다 $0$이다. $m \ge 1$이고 $\omega$의 모든 항이 $1$이면 $\mathsf{U}_{2m}(\omega) = 2m$이고 $\mathsf{L}_{2m}(\omega) = 0$이다.
:::

## 예시와 반례

:::example[두 걸음의 네 경로]
$m = 1$이면 경로 $1, 1$과 $1, -1$에서 $\mathsf{U}_2 = 2$이고 $-1, 1$과 $-1, -1$에서 $\mathsf{U}_2 = 0$입니다. $\mathsf{L}_2$는 차례로 $0, 2, 2, 0$입니다. 두 확률변수는 $0$과 $2$를 $\tfrac12$씩 갖는 같은 분포이지만, $1, 1$에서 값이 $2$와 $0$으로 다르고 $1, -1$에서는 둘 다 $2$입니다.
:::

:::example[마흔 번 던지기에서 앞선 횟수]
$m = 20$이면 줄곧 앞서거나 한 번도 앞서지 않을 확률은 각각 $u_{40}$, 약 $0.1254$이고 합하면 약 $\tfrac14$입니다. 꼭 스무 번 앞설 확률은 $u_{20}^2$, 약 $0.0310$으로 가장 작습니다. [[last-visit-to-zero|마지막으로 0 에 있던 시각]]의 (3)이 이 확률들의 크기 순서를 말해 줍니다.
:::

:::counterexample[양수인 위치의 개수로 바꾸어 센 두 걸음]
걸음 대신 $s_t(\omega) > 0$인 시각 $t$의 개수를 세면 다른 분포가 나옵니다. $m = 1$이면 경로 $1, 1$에서 $2$, $1, -1$에서 $1$, 나머지 둘에서 $0$이어서 홀수가 나오고 분포도 대칭이 아닙니다. $0$에 닿은 걸음을 바로 앞에 있던 쪽의 것으로 치는 약속이 (1)과 (2)의 짝수와 대칭을 만듭니다.
:::

## 확인 질문

:::check[경로 1, −1, −1, 1, 1, 1 에서 U₆ 과 L₆ 은 얼마인가?]
위치는 $0, 1, 0, -1, 0, 1, 2$입니다. $0$ 위에 있는 걸음은 첫째, 둘째, 다섯째, 여섯째의 넷이므로 $\mathsf{U}_6 = 4$이고, 마지막으로 $0$에 있던 시각은 $\mathsf{L}_6 = 4$입니다. 이 경로에서는 우연히 값이 같습니다.
:::

:::check[증명에서 k = 0 과 k = m 을 따로 다룬 까닭은 무엇인가?]
$k = m$이면 $0$으로 돌아오지 않고 줄곧 위에 있는 경로도 $\mathsf{U}_{2m} = 2m$을 만족하므로, 처음 돌아온 시각으로 나누는 합에 이 경로들이 빠집니다. 식으로도 둘째 합이 빈 합이 되어 $m - k \ge 1$일 때의 갱신 등식을 쓸 수 없습니다. $k = 0$에서는 첫째 합이 그렇습니다.
:::
