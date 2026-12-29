---
title: 폴리아 항아리
title_en: Pólya's Urn
aliases: [폴리아의 항아리, 폴리아 항아리 모형, 뽑은 색을 더 넣는 항아리, 강화 과정, Polya urn, Polya's urn model, reinforcement, urn with contagion]
kind: theorem
field: probability
msc: ["60G42", "60C05", "60J10"]
level: undergrad
summary: "항아리에서 공을 하나 뽑아 돌려놓고 같은 색의 공을 하나 더 넣기를 되풀이하면, 한 색의 비율은 거의 확실히 수렴하지만 그 극한은 정해진 수가 아니라 무작위이다. 두 색이 하나씩일 때 시작하면 극한은 영과 일 사이에 고르게 퍼져 있다는 것을 증명한다."
requires: [markov-chain-on-countable-states, martingale-on-a-path-space, martingale-convergence-theorem, expectation-on-a-path-space, events-with-determined-probability, almost-sure-limits-and-expectations, binomial-coefficient, factorial-from-zero, squeeze-lemma, absolute-value]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 연습문제 20 (p.152)"
    checked: original
    note: "흰 공 하나와 검은 공 하나로 시작하는 항아리를 컴퓨터로 모의하고, 여러 번 뽑은 뒤의 비율에 대하여 예측할 수 있는 것이 있는지 묻는 연습문제이다. (3)의 a = b = 1 인 경우가 이것이고, (3)이 그 물음에 대한 답이 된다. 이 항목의 진술과 증명은 이 사이트에서 적었다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 4절, Corollary 4.4 (p.109)"
    checked: original
    note: "0 이상인 상방 마팅게일의 거의 확실한 수렴이다. (1)의 수렴은 비율이 마팅게일이라는 것과 이런 수렴 정리에서 나온다. 항아리는 이 자리에 나오지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
가산 상태의 마르코프 연쇄, 전이함수, 처음 상태가 $i$인 연쇄의 확률 $P_i$와 기댓값 $\mathbb{E}_i$, 좌표 $X_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, 거의 확실히와 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다.

**폴리아 항아리.** 빨간 공 $r$개와 파란 공 $w$개가 든 항아리에서 공 하나를 어느 공이나 같은 확률로 뽑아 돌려놓고, 뽑은 것과 같은 색의 공 하나를 더 넣는다. 이것을 되풀이하는 것을 상태의 집합이 $S = \mathbb{N} \times \mathbb{N}$이고 전이함수가
$$
\begin{aligned}
p\bigl((r, w), (r + 1, w)\bigr) &= \frac{r}{r + w}, \\
p\bigl((r, w), (r, w + 1)\bigr) &= \frac{w}{r + w}
\end{aligned}
$$
이며 나머지 값은 $0$인 연쇄로 정한다. 자연수 $a$, $b$에 대하여 처음 상태를 $(a, b)$로 하고 $P = P_{(a,b)}$, $\mathbb{E} = \mathbb{E}_{(a,b)}$로 쓴다. $X_n = (R_n, B_n)$이라 하고
$$
M_n = \frac{R_n}{R_n + B_n}
$$
으로 둔다. $n$번 뽑은 뒤의 빨간 공의 비율이다. $1 \le l \le n$이고 $R_l = R_{l-1} + 1$이면 $l$번째에 빨강을, $B_l = B_{l-1} + 1$이면 파랑을 뽑았다고 한다.

다음이 성립한다. $n$은 $0$ 이상인 정수이다.

1. (비율의 수렴) 거의 확실히 모든 $n$에서 $R_n + B_n = a + b + n$이다. $(M_n)$은 $P$에 대한 마팅게일이고, 거의 확실히 $M_n \to U$인 적분가능한 함수 $U$가 있으며 $0 \le U \le 1$, $\mathbb{E}(U) = \dfrac{a}{a + b}$이다.
2. (색의 차례) $n \ge 1$이고 길이 $n$인 색의 열에 빨강이 $k$번, 파랑이 $n - k$번 나온다고 하자. 처음 $n$번 뽑은 색이 이 열일 확률은
   $$
   \frac{\prod_{i=0}^{k-1} (a + i)\ \prod_{i=0}^{n-k-1} (b + i)}{\prod_{i=0}^{n-1} (a + b + i)}
   $$
   이다. 빈 곱은 $1$이다. 곧 이 확률은 $k$에만 달려 있고 색이 나온 차례에는 달려 있지 않다. $0 \le k \le n$인 정수 $k$에서 $P(R_n = a + k)$는 이 수의 $C(n, k)$배이다.
3. (하나씩 넣고 시작할 때) $a = b = 1$이라 하자.
   - (i) $0 \le k \le n$인 모든 정수 $k$에서 $P(R_n = 1 + k) = \dfrac{1}{n + 1}$이다.
   - (ii) $0 \le x \le 1$인 모든 실수 $x$에서 $\{U \le x\}$의 확률이 정해지고
     $$
     P(U \le x) = x
     $$
     이다. 특히 모든 실수 $x$에서 $P(U = x) = 0$이다.
:::

:::english
Markov chains on countably many states, transition functions, the probability $P_i$ and expectation $\mathbb{E}_i$ of the chain with initial state $i$, and the coordinates $X_n$ are as in the entry on Markov chains on countable states; "almost surely" and events with determined probability are as in the entry on events with determined probability. The binomial coefficient $C(n, k)$ is as in the entry on binomial coefficients.

**Pólya's urn.** From an urn with $r$ red and $w$ blue balls, draw a ball, every ball being equally likely, put it back, and add one more ball of the colour drawn. The repetition of this is defined as the chain with state set $S = \mathbb{N} \times \mathbb{N}$ and transition function
$$
\begin{aligned}
p\bigl((r, w), (r + 1, w)\bigr) &= \frac{r}{r + w}, \\
p\bigl((r, w), (r, w + 1)\bigr) &= \frac{w}{r + w},
\end{aligned}
$$
all other values being $0$. For natural numbers $a$, $b$ let the initial state be $(a, b)$ and write $P = P_{(a,b)}$, $\mathbb{E} = \mathbb{E}_{(a,b)}$. Write $X_n = (R_n, B_n)$ and put
$$
M_n = \frac{R_n}{R_n + B_n}.
$$
This is the proportion of red balls after $n$ draws. For $1 \le l \le n$ we say that the $l$-th draw is red if $R_l = R_{l-1} + 1$, and blue if $B_l = B_{l-1} + 1$.

The following hold. $n$ is a nonnegative integer.

1. (Convergence of the proportion) Almost surely $R_n + B_n = a + b + n$ for all $n$. $(M_n)$ is a martingale with respect to $P$, and there is an integrable function $U$ with $M_n \to U$ almost surely, $0 \le U \le 1$ and $\mathbb{E}(U) = \dfrac{a}{a + b}$.
2. (Order of the colours) Let $n \ge 1$, and let a sequence of colours of length $n$ contain red $k$ times and blue $n - k$ times. The probability that the colours of the first $n$ draws form this sequence is
   $$
   \frac{\prod_{i=0}^{k-1} (a + i)\ \prod_{i=0}^{n-k-1} (b + i)}{\prod_{i=0}^{n-1} (a + b + i)}.
   $$
   Empty products are $1$. So this probability depends only on $k$ and not on the order in which the colours appear. For integers $0 \le k \le n$, $P(R_n = a + k)$ is $C(n, k)$ times this number.
3. (Starting with one of each) Let $a = b = 1$.
   - (i) $P(R_n = 1 + k) = \dfrac{1}{n + 1}$ for every integer $0 \le k \le n$.
   - (ii) For every real $x$ with $0 \le x \le 1$ the probability of $\{U \le x\}$ is determined and
     $$
     P(U \le x) = x.
     $$
     In particular $P(U = x) = 0$ for every real $x$.
:::

## 직관

빨간 공 하나와 파란 공 하나로 시작합니다. 빨간 공을 뽑으면 빨간 공이 둘이 되고, 다음에 빨강을 뽑을 확률은 $\tfrac23$으로 커집니다. 앞선 쪽이 더 앞서기 쉬운 규칙입니다. 공이 많아지면 하나를 더 넣어도 비율이 거의 변하지 않습니다. 그래서 비율은 어떤 값에 자리를 잡습니다. 문제는 그 값이 얼마인지입니다.

실험마다 다릅니다. 어떤 항아리는 빨강이 $80$퍼센트인 곳에, 어떤 항아리는 $30$퍼센트인 곳에 자리를 잡습니다. (3)은 어느 값도 다른 값보다 흔하지 않다고 말합니다. 동전 던지기의 앞면의 비율이 언제나 $\tfrac12$로 가는 것과 견주어 보면 차이가 뚜렷합니다. 항아리에서는 처음 몇 번의 우연이 지워지지 않고 끝까지 남습니다.

비율이 마팅게일이라는 것은 규칙이 겉보기보다 공정하다는 뜻입니다. 빨강이 앞서 있으면 빨강을 뽑을 확률이 크지만, 비율이 오르는 폭은 내리는 폭보다 작습니다. 둘이 정확히 맞아떨어져 다음 비율의 평균은 지금의 비율입니다. 유계인 마팅게일이므로 [[martingale-convergence-theorem|마팅게일 수렴 정리]]가 수렴을 보장합니다. 이 정리는 극한이 어떻게 퍼져 있는지는 말해 주지 않으므로, 그것은 유한한 시각의 확률을 직접 세어 얻습니다.

(2)도 뜻밖입니다. 뽑는 확률은 그때그때 달라지는데, "빨빨파"와 "파빨빨"의 확률이 같습니다. 분모는 공의 수가 하나씩 늘어나므로 차례와 관계없고, 분자는 빨강끼리, 파랑끼리 모으면 차례와 관계없는 곱이 됩니다.

## 증명

:::idea
한 걸음 뒤의 비율의 평균이 지금의 비율이라는 것을 확인하고 마팅게일 수렴 정리를 쓴다. 색의 열의 확률은 경로 하나의 확률이므로 전이확률의 곱이다. $a = b = 1$이면 $n$번 뒤의 비율이 $\tfrac{1}{n+2}, \dots, \tfrac{n+1}{n+2}$ 위에 고르게 있고, 극한으로 옮길 때는 $\{U \le x\}$의 지시함수를 위아래에서 이어진 함수로 끼운다.
:::

:::hint
빨강이 $r$개, 파랑이 $w$개일 때 다음 비율은 확률 $\tfrac{r}{r+w}$로 $\tfrac{r+1}{r+w+1}$, 확률 $\tfrac{w}{r+w}$로 $\tfrac{r}{r+w+1}$이다.
:::

:::hint
$C(n, k)\,k!\,(n - k)! = n!$이다.
:::

:::proof
**(1)** 한 걸음의 전이확률이 양수이려면 두 좌표의 합이 $1$ 늘어야 하므로, $n$마다 $P(R_n + B_n = a + b + n) = 1$이다. 유한 시각으로 정해지는 집합의 열이므로 [[events-with-determined-probability|확률이 정해지는 사건]]의 (3)의 (i)을 여집합들에 쓰면 거의 확실히 모든 $n$에서 성립한다. $h(r, w) = \tfrac{r}{r + w}$로 두면 $0 < h < 1$이므로 모든 $h(X_n) = M_n$은 적분가능하다. 한 걸음의 평균은
$$
\begin{aligned}
&\frac{r}{r + w} \cdot \frac{r + 1}{r + w + 1} \\[1ex]
&\quad + \frac{w}{r + w} \cdot \frac{r}{r + w + 1} \\[1ex]
&= \frac{r(r + w + 1)}{(r + w)(r + w + 1)} \\
&= h(r, w)
\end{aligned}
$$
이므로 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (6)에 의해 $(M_n)$은 마팅게일이다. $|M_n| \le 1$이므로 [[martingale-convergence-theorem|마팅게일 수렴 정리]]의 (3)에 의해 그 항목의 $M_\infty$를 $U$라 하면 거의 확실히 $M_n \to U$이고 $U$는 적분가능하며 $\mathbb{E}(U) = \mathbb{E}(M_0) = \tfrac{a}{a + b}$이다. $M_\infty$는 $[0, 1]$에 드는 수들의 극한이거나 $0$이므로 $0 \le U \le 1$이다.

**(2)** 색의 열이 주어졌을 때 $l$번째까지 나온 빨강의 수를 $k_l$이라 하자. 처음 상태가 $(a, b)$가 아니거나 시각 $n$까지에 전이확률이 $0$인 걸음이 있는 경로 전체의 확률은 $0$이다. 그런 경로를 빼면, 처음 $n$번의 색이 이 열인 것은 정확히 $0 \le l \le n$인 모든 $l$에서 $X_l = (a + k_l,\ b + l - k_l)$일 때이다. 이 확률은 시각 $n$까지의 경로 하나의 확률이므로 전이확률 $n$개의 곱이다. $l$번째 전이확률의 분모는 $a + b + l - 1$이다. $i$번째로 나온 빨강의 분자는 그때까지의 빨간 공의 수 $a + i - 1$이고, $i$번째로 나온 파랑의 분자는 $b + i - 1$이다. 곱하면 진술의 식이다. $(a, b)$에서 시작해 모든 걸음의 전이확률이 양수이고 $R_n = a + k$인 시각 $n$까지의 경로는 빨강이 $k$번 나오는 색의 열에 하나씩 대응하고, 그런 열은 $C(n, k)$개이다. $n = 0$이면 $P(R_0 = a) = 1$이고 식의 값도 $1$이다.

**(3)** (i) (2)에서 $a = b = 1$이면 $\prod_{i=0}^{k-1} (1 + i) = k!$이고 분모는 $2 \cdot 3 \cdots (n + 1) = (n + 1)!$이므로
$$
\begin{aligned}
&P(R_n = 1 + k) \\
&\quad = C(n, k)\,\frac{k!\,(n - k)!}{(n + 1)!} \\
&\quad = \frac{n!}{(n + 1)!} = \frac{1}{n + 1}
\end{aligned}
$$
이다.

(ii) 먼저 실수 $y$에 대하여 $F_n(y) = P(M_n \le y)$로 두고 $0 \le y \le 1$이면 $F_n(y) \to y$임을 보인다. (1)과 (i)에 의해 $M_n$은 확률 $1$로 $\tfrac{j}{n + 2}$($1 \le j \le n + 1$) 가운데 하나이고 각각의 확률은 $\tfrac{1}{n + 1}$이다. $j \le y(n + 2)$이고 $1 \le j \le n + 1$인 정수 $j$의 개수는 $y(n + 2) - 1$ 이상이고 $y(n + 2)$ 이하이다. ($y(n + 2)$ 이하인 가장 큰 정수를 $g$라 하면 $0 \le g \le n + 2$이고 개수는 $\min\{g, n + 1\}$이다. $g = n + 2$인 것은 $y = 1$일 때뿐이고 이때 개수는 $n + 1 = y(n + 2) - 1$이다.) 따라서
$$
\begin{aligned}
\frac{y(n + 2) - 1}{n + 1} &\le F_n(y) \\
&\le \frac{y(n + 2)}{n + 1}
\end{aligned}
$$
이고 양쪽이 $y$로 수렴한다([[squeeze-lemma|조임 정리]]).

$0 \le x \le 1$이라 하고 자연수 $m$에 대하여 함수 $\psi_m^+, \psi_m^- : \mathbb{R} \to [0, 1]$을
$$
\begin{aligned}
&\psi_m^+(z) \\
&\ = \min\{1, \max\{0,\, 1 - m(z - x)\}\}, \\
&\psi_m^-(z) \\
&\ = \min\{1, \max\{0,\, m(x - z)\}\}
\end{aligned}
$$
로 정하자. $\psi_m^+$는 $z \le x$에서 $1$, $z \ge x + \tfrac1m$에서 $0$이고, $\psi_m^-$는 $z \le x - \tfrac1m$에서 $1$, $z \ge x$에서 $0$이다. 두 함수는 모든 $z$, $z'$에서 $|\psi(z) - \psi(z')| \le m|z - z'|$을 만족한다. 따라서 모든 경로에서
$$
\psi_m^-(U) \le \chi_{\{U \le x\}} \le \psi_m^+(U)
$$
이다. $U$는 적분가능한 함수 하나이므로 급수 표현을 하나 정하면, [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (5)의 (ii)에 의해 $\psi_m^+(U)$, $\psi_m^-(U)$($m \in \mathbb{N}$)의 급수 표현의 족이 그것과 $x$만으로 정해진다.

$m$을 고정하면 거의 확실히 $\psi_m^{\pm}(M_n) \to \psi_m^{\pm}(U)$이고 값이 $[0, 1]$에 드는 유한 시각의 함수들이므로 [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]]의 (5)의 (ii)에 의해 기댓값도 수렴한다. $\psi_m^+(z) \le 1$이고 $z > x + \tfrac1m$이면 $\psi_m^+(z) = 0$이므로 $\mathbb{E}(\psi_m^+(M_n)) \le F_n(x + \tfrac1m)$이고
$$
\mathbb{E}(\psi_m^+(U)) \le x + \frac1m
$$
이다($x + \tfrac1m > 1$이면 왼쪽이 $1$ 이하이므로 분명하다). 마찬가지로 $\mathbb{E}(\psi_m^-(M_n)) \ge F_n(x - \tfrac1m)$에서
$$
\mathbb{E}(\psi_m^-(U)) \ge x - \frac1m
$$
이다($x - \tfrac1m < 0$이면 왼쪽이 $0$ 이상이므로 분명하다). 따라서 $\mathbb{E}(\psi_m^+(U) - \psi_m^-(U)) \le \tfrac2m$이고, 확률이 정해지는 사건의 (5)의 (i)을 함수 $\chi_{\{U \le x\}}$ 하나에 쓰면 $\{U \le x\}$의 확률이 정해지고 모든 $m$에서
$$
\begin{aligned}
\mathbb{E}(\psi_m^-(U)) &\le P(U \le x) \\
&\le \mathbb{E}(\psi_m^+(U))
\end{aligned}
$$
이다. 이 확률과 $x$는 모두 $\mathbb{E}(\psi_m^-(U))$와 $\mathbb{E}(\psi_m^+(U))$를 넓힌 구간 $[x - \tfrac2m, x + \tfrac2m]$에 들므로 $P(U \le x) = x$이다.

마지막 문장은 다음과 같다. $x < 0$이거나 $x > 1$이면 $\{U = x\} = \emptyset$이다. $0 \le x \le 1$이면 $U = x$인 경로에서 $\psi_m^+(U) = 1$, $\psi_m^-(U) = 0$이므로 모든 경로에서
$$
0 \le \chi_{\{U = x\}} \le \psi_m^+(U) - \psi_m^-(U)
$$
이고 오른쪽의 기댓값은 $\tfrac2m$ 이하이다. 같은 (5)의 (i)에 의해 $\{U = x\}$의 확률이 정해지고 그 값은 $0$이다.
:::

## 예시와 반례

:::example[세 번 뽑은 뒤]
$a = b = 1$, $n = 3$이면 색의 열은 $8$개이다. "빨빨파"의 확률은 $\tfrac12 \cdot \tfrac23 \cdot \tfrac14 = \tfrac1{12}$이고 "파빨빨"은 $\tfrac12 \cdot \tfrac13 \cdot \tfrac24 = \tfrac1{12}$이다. 빨강이 두 번인 열이 $3$개이므로 $P(R_3 = 3) = \tfrac14$이다. "빨빨빨"의 확률은 $\tfrac12 \cdot \tfrac23 \cdot \tfrac34 = \tfrac14$이다. 빨강이 $0$, $1$, $2$, $3$번 나올 확률이 모두 $\tfrac14$이다.
:::

:::example[동전 던지기와 견주기]
$a = b = 1$이면 (3)에 의해 극한이 $0.4$와 $0.6$ 사이에 들 확률은 $0.2$이다. 다섯 번에 네 번은 두 색 가운데 하나가 $60$퍼센트를 넘게 된다. 공정한 동전을 던져 앞면이면 빨간 공, 뒷면이면 파란 공을 넣는 항아리에서는 큰 수의 강법칙에 의해 비율이 거의 확실히 $\tfrac12$로 간다. 두 항아리 모두 처음에는 대칭이고 비율의 평균은 언제나 $\tfrac12$이지만, 하나하나의 항아리가 가는 곳은 전혀 다르다.
:::

:::counterexample[다른 색을 넣는 항아리]
뽑은 색과 다른 색의 공을 하나 더 넣으면 비율은 마팅게일이 아니다. 빨강이 $1$개, 파랑이 $2$개일 때 다음 비율의 평균은 $\tfrac13 \cdot \tfrac14 + \tfrac23 \cdot \tfrac24 = \tfrac5{12}$로 지금의 $\tfrac13$보다 크다. 이 규칙은 적은 쪽을 늘린다. 마팅게일 수렴 정리를 이 비율에 바로 쓸 수는 없다.
:::

## 확인 질문

:::check[둘째로 뽑은 공이 빨강일 확률은?]
$\tfrac{a}{a + b}$이다. (2)에 의해 "파빨"과 "빨파"의 확률이 같으므로 $P(\text{둘째가 빨강}) = P(\text{빨빨}) + P(\text{파빨}) = P(\text{빨빨}) + P(\text{빨파}) = P(\text{첫째가 빨강})$이다. 첫 결과를 모르면 둘째도 첫째와 같다.
:::

:::check[공을 하나 대신 둘씩 더 넣어도 비율이 수렴하는가?]
한 걸음의 평균은 $\tfrac{r(r + 2) + wr}{(r + w)(r + w + 2)} = \tfrac{r}{r + w}$이므로 여전히 마팅게일이고, 유계이므로 거의 확실히 수렴한다. 다만 (3)의 셈은 하나씩 넣는 경우의 것이다. $a = b = 1$이고 두 번 뽑으면 "빨빨"의 확률은 $\tfrac12 \cdot \tfrac34 = \tfrac38$로 $\tfrac13$이 아니다.
:::
