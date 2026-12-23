---
title: 걷기의 마팅게일과 도박꾼의 파산
title_en: Martingales of the Walk on the Integers and Gambler's Ruin
aliases: [드무아브르의 마팅게일, 왈드의 등식, 정수 위의 걷기의 마팅게일, de Moivre's martingale, Wald's identity, gambler's ruin by martingales]
kind: proposition
field: probability
msc: ["60G42", "60G50"]
level: undergrad
summary: 한 걸음에 확률 p 로 1 만큼 오르고 확률 q 로 1 만큼 내리는 정수 위의 걷기에서 마팅게일 셋을 만든다. 멈춤 시각에서 멈추면 멈춘 자리의 평균과 멈춘 시각의 평균을 잇는 등식이 나온다. 두 벽 사이의 걷기에 쓰면 벽에 닿을 확률과 걸리는 시간을 오차의 어림과 함께 얻고, 이것이 도박꾼의 파산 확률의 다른 증명이 된다.
requires: [set, function, mathematical-induction, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, real-power, finite-sum-of-reals, limit-of-sequence, basic-limits, limit-of-sum-and-product, squeeze-lemma, matrix-product, power-of-linear-map, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, product-probability-space, independent-random-variables, expectation, linearity-of-expectation, first-hitting-path-space, hitting-time-distribution, absorption-is-certain, gamblers-ruin, finite-martingale, optional-stopping-theorem]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: 1.1.6 The solution as a fair game (martingale) 와 연습문제 1.1.9–1.1.11 (p.9–11), 1.1.5 의 연습문제 1.1.5–1.1.8 (p.8), 2.3.2절 연습문제 2.3.3–2.3.5 (p.95)
    checked: original
    note: "출처 1.1.6(p.9)은 Peter 가 가진 돈의 기댓값이 게임이 끝날 때까지 유지된다면 x = p(x)N 이어서 p(x) = x/N 이라고 하고, p.9–10 에 증명 없이 적은 Martingale Stopping Theorem 이 이것을 정당화한다고 한다. 연습문제 1.1.9 는 치우친 걷기에서 (q/p)^x 가 공정한 게임임을 보이고 같은 정리로 이길 확률을 구하라는 것이며, (1)의 (iii)과 (3)의 (iii)이 여기에 해당한다. 이 항목은 유한한 시각 N 에서 멈춘 뒤, 아직 벽에 닿지 않은 경우의 몫을 어림해 N 을 키운다. 두 벽에 닿을 때까지의 평균 시간 x(N − x) 는 출처에서는 연습문제 1.1.5–1.1.8 에서 점화식으로 다룬다. 반례 '벽이 하나뿐인 걷기'는 출처 p.9 의, 0 에서 시작해 1 이 되면 그만두는 사람의 예를 유한한 시각에서 자른 것이다. 연습문제 2.3.4(p.95)도 이 평균 시간 x(N − x) 를 적고, 무한한 직선에서는 0 으로 돌아오는 시간의 기댓값이 무한대임을 증명하게 한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: 12.2절 Gambler's Ruin (p.486–490)과 연습문제 9, 10 (p.492), 6.1절 Example 6.15 (p.241), 11.2절 연습문제 24, 26 (p.427), 27 (p.428), 33 (p.431)
    checked: original
    note: "출처 p.489–490 은 David 의 책을 옮겨 드무아브르가 1711년의 책에서 도박꾼의 돈을 아래에서부터 q/p, (q/p)², … 의 명목 가치로 고쳐 매겨 공정하지 않은 게임을 공정한 게임으로 바꾸었다고 설명하고, 게임이 끝날 때에도 공정하다는 사실에는 증명이 필요하다고 적는다. 연습문제 9 는 (q/p) 의 거듭제곱을 바로 쓰는 더 짧은 꼴이고, (1)의 (iii)이 그 꼴이다. 파산 확률의 공식을 출처 본문은 점화식으로 구한다(p.487–488). 11.2절 연습문제 24 와 26 은 이길 확률과 평균 시간 x(n − x) 의 공식이다. 연습문제 33 은 f(i) = i 와 f(i) = (q/p)^i 가 조화함수임을 보이고, 연습문제 27 의 마지막 재산의 평균에 관한 등식으로 이길 확률을 얻게 한다. (1)의 (iii)과 (4)의 길과 같은 발상이다. Example 6.15(p.241)는 치우친 동전에서 다음 판 뒤의 평균을 다루며, (1)의 (i)은 그 치우침 p − q 를 판마다 빼 준 것이다. p.489 의 소절 Infinitely Rich Adversaries 는 벽 하나를 끝없이 멀리 보낸 극한을 다루고, p = q 이면 다른 벽에 닿을 확률이 1 로 간다고 한다. 반례 '벽이 하나뿐인 걷기'의 셈과 이어진다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 서로 독립인 확률변수는 [[independent-random-variables|독립인 확률변수]]의 것이며, 기댓값은 [[expectation|기댓값]]의 것이다. 역사의 자료, 마팅게일은 [[finite-martingale|유한 시각의 마팅게일]]의 것이고, 멈춤 시각과 멈춘 값은 [[optional-stopping-theorem|선택적 멈춤 정리]]의 것이다. 유한 합과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 양수 $\rho$와 정수 $k$에 대하여 $\rho^k$는 [[real-power|양수의 실수 거듭제곱]]의 것이고 $k \ge 0$이면 보통의 거듭제곱이다.

**걷기.** $p$를 $0 < p < 1$인 실수라 하고 $q = 1 - p$, $\rho = q/p$로 둔다. $N$을 자연수, $z$를 정수라 하고, 이산 확률공간 $(\Omega, m)$ 위에 값이 $1$이거나 $-1$인 서로 독립인 확률변수 $X_1, \dots, X_N$이 있어 모든 $i$에서
$$
P(X_i = 1) = p, \qquad P(X_i = -1) = q
$$
라 하자. $0 \le t \le N$인 정수 $t$에서
$$
s_t = z + \sum_{i=1}^{t} X_i
$$
로 두고, $s_0, \dots, s_N$을 $z$에서 시작하는 **$N$걸음 걷기**라 부른다. 역사의 자료는 $Z_0 = z$(상수함수), $1 \le i \le N$에서 $Z_i = X_i$로 둔다. $\{1, -1\}$ 위에서 $1$에 $p$, $-1$에 $q$를 주는 이산 확률공간 $N$개의 [[product-probability-space|곱 확률공간]]에서 좌표 함수가 이런 확률변수이므로([[independent-random-variables|독립인 확률변수]]의 (6)의 (i)), 모든 $p$, $N$, $z$에 이런 걷기가 있다.

다음이 성립한다.

1. (세 마팅게일) 다음 세 열은 마팅게일이다.
   - (i) $t$번째 항이 $s_t - (p - q)t$인 열.
   - (ii) $t$번째 항이 $\bigl(s_t - z - (p - q)t\bigr)^2 - 4pq\,t$인 열.
   - (iii) $t$번째 항이 $\rho^{s_t}$인 열.

   특히 $p = \tfrac{1}{2}$이면 $t$번째 항이 $s_t$인 열과 $s_t^2 - t$인 열은 마팅게일이다.
2. (멈춘 자리와 멈춘 시각) $\tau : \Omega \to \{0, \dots, N\}$이 멈춤 시각이면 다음이 성립한다.
   - (i) $\mathbb{E}(s_\tau) = z + (p - q)\,\mathbb{E}(\tau)$이다.
   - (ii) $\mathbb{E}\bigl((s_\tau - z - (p - q)\tau)^2\bigr) = 4pq\,\mathbb{E}(\tau)$이다. 특히 $p = \tfrac{1}{2}$이면 $\mathbb{E}\bigl((s_\tau - z)^2\bigr) = \mathbb{E}(\tau)$이다.
   - (iii) $\mathbb{E}(\rho^{s_\tau}) = \rho^z$이다.
3. (두 벽 사이에서 $N$걸음) $L$이 $2$ 이상인 정수이고 $0 \le z \le L$이라 하자. $s_t \in \{0, L\}$인 $t$가 $0, \dots, N$ 가운데 있으면 그런 $t$ 가운데 가장 작은 것, 없으면 $N$을 $\tau(\omega)$로 정한다. $\tau$는 멈춤 시각이다. $a_N = P(s_\tau = L)$, $c_N = P(0 < s_\tau < L)$로 두고
   $$
   w = \begin{cases} \dfrac{z}{L} & (p = \tfrac{1}{2}), \\[1ex] \dfrac{\rho^z - 1}{\rho^L - 1} & (p \ne \tfrac{1}{2}) \end{cases}
   $$
   로 둔다.
   - (i) $s_\tau$의 값은 $0$ 이상 $L$ 이하이다. $0 < s_\tau(\omega) < L$인 것은 정확히 $0 \le t \le N$인 모든 $t$에서 $s_t(\omega) \notin \{0, L\}$일 때이고, 이때 $\tau(\omega) = N$이다. 곧 $c_N$은 $N$걸음 안에 벽에 닿지 않을 확률이다.
   - (ii) $|a_N - w| \le c_N$이고 $|P(s_\tau = 0) - (1 - w)| \le 2c_N$이다.
   - (iii) $p = \tfrac{1}{2}$이면 $c_N \le L^2/N$이고 $|\mathbb{E}(\tau) - z(L - z)| \le L^2 c_N$이다.
   - (iv) $p \ne \tfrac{1}{2}$이면 $c_N \le \dfrac{L}{|p - q|\,N}$이고
     $$
     \left| \mathbb{E}(\tau) - \frac{z - Lw}{q - p} \right| \le \frac{2L\,c_N}{|p - q|}
     $$
     이다.
4. (극한) $p$, $L$, $z$를 고정하고 자연수 $N$마다 (3)과 같은 걷기를 하나씩, 예를 들어 곱 확률공간의 좌표 함수로, 정하자. $N$번째 항이 $c_N$, $a_N$인 수열은 $0$과 $w$로 수렴하고, $N$번째 항이 $\mathbb{E}(\tau)$인 수열은 $p = \tfrac{1}{2}$이면 $z(L - z)$로, $p \ne \tfrac{1}{2}$이면 $(z - Lw)/(q - p)$로 수렴한다.
5. (도박꾼의 파산 연쇄와의 관계) [[gamblers-ruin|도박꾼의 파산]]의 연쇄에서 그 항목의 $M$을 $L$로 둔 $(L + 1) \times (L + 1)$ 전이행렬을 여기서는 $K$로, 그 흡수 상태의 집합 $\{1, L + 1\}$을 $A$로 쓰자. 모든 자연수 $N$에서
   $$
   \begin{aligned}
   a_N &= (K^N)_{z+1,\,L+1} \\
   &= P_{z+1}^{A}(T \le N, \\
   &\qquad\quad X_T = L + 1)
   \end{aligned}
   $$
   이다. 따라서 $P_{z+1}^{A}(X_T = L + 1) = \lim_{N \to \infty} a_N = w$이다.
:::

:::english
Discrete probability spaces are as in the entry on discrete probability spaces, mutually independent random variables are as in the entry on independent random variables, and expected values are as in the entry on expected value. History data and martingales are as in the entry on finite-time martingales, and stopping times and stopped values are as in the entry on the optional stopping theorem. Finite sums and the empty sum are as in the entry on finite sums of reals. For a positive number $\rho$ and an integer $k$, $\rho^k$ is as in the entry on real powers of positive numbers, and it is the usual power if $k \ge 0$.

**The walk.** Let $p$ be a real number with $0 < p < 1$ and put $q = 1 - p$, $\rho = q/p$. Let $N$ be a natural number and $z$ an integer, and let $X_1, \dots, X_N$ be mutually independent random variables with values $1$ or $-1$ on a discrete probability space $(\Omega, m)$ such that for all $i$
$$
P(X_i = 1) = p, \qquad P(X_i = -1) = q.
$$
For integers $t$ with $0 \le t \le N$ put
$$
s_t = z + \sum_{i=1}^{t} X_i,
$$
and call $s_0, \dots, s_N$ the **$N$-step walk** starting at $z$. As history data take $Z_0 = z$ (a constant function) and $Z_i = X_i$ for $1 \le i \le N$. On the product probability space of $N$ copies of the discrete probability space on $\{1, -1\}$ giving $p$ to $1$ and $q$ to $-1$, the coordinate functions are such random variables ((i) of (6) of the entry on independent random variables), so there is such a walk for all $p$, $N$, $z$.

The following hold.

1. (Three martingales) The following three sequences are martingales.
   - (i) The sequence with $t$-th term $s_t - (p - q)t$.
   - (ii) The sequence with $t$-th term $\bigl(s_t - z - (p - q)t\bigr)^2 - 4pq\,t$.
   - (iii) The sequence with $t$-th term $\rho^{s_t}$.

   In particular, if $p = \tfrac{1}{2}$, then the sequences with $t$-th term $s_t$ and $s_t^2 - t$ are martingales.
2. (Stopped position and stopping time) If $\tau : \Omega \to \{0, \dots, N\}$ is a stopping time, then the following hold.
   - (i) $\mathbb{E}(s_\tau) = z + (p - q)\,\mathbb{E}(\tau)$.
   - (ii) $\mathbb{E}\bigl((s_\tau - z - (p - q)\tau)^2\bigr) = 4pq\,\mathbb{E}(\tau)$. In particular, if $p = \tfrac{1}{2}$, then $\mathbb{E}\bigl((s_\tau - z)^2\bigr) = \mathbb{E}(\tau)$.
   - (iii) $\mathbb{E}(\rho^{s_\tau}) = \rho^z$.
3. ($N$ steps between two walls) Let $L$ be an integer with $L \ge 2$ and let $0 \le z \le L$. Define $\tau(\omega)$ to be the least $t$ among $0, \dots, N$ with $s_t \in \{0, L\}$ if there is such a $t$, and $N$ otherwise. Then $\tau$ is a stopping time. Put $a_N = P(s_\tau = L)$, $c_N = P(0 < s_\tau < L)$, and
   $$
   w = \begin{cases} \dfrac{z}{L} & (p = \tfrac{1}{2}), \\[1ex] \dfrac{\rho^z - 1}{\rho^L - 1} & (p \ne \tfrac{1}{2}). \end{cases}
   $$
   - (i) The values of $s_\tau$ are at least $0$ and at most $L$. We have $0 < s_\tau(\omega) < L$ exactly when $s_t(\omega) \notin \{0, L\}$ for all $t$ with $0 \le t \le N$, and then $\tau(\omega) = N$. That is, $c_N$ is the probability of not reaching a wall within $N$ steps.
   - (ii) $|a_N - w| \le c_N$ and $|P(s_\tau = 0) - (1 - w)| \le 2c_N$.
   - (iii) If $p = \tfrac{1}{2}$, then $c_N \le L^2/N$ and $|\mathbb{E}(\tau) - z(L - z)| \le L^2 c_N$.
   - (iv) If $p \ne \tfrac{1}{2}$, then $c_N \le \dfrac{L}{|p - q|\,N}$ and
     $$
     \left| \mathbb{E}(\tau) - \frac{z - Lw}{q - p} \right| \le \frac{2L\,c_N}{|p - q|}.
     $$
4. (Limits) Fix $p$, $L$, $z$ and choose for each natural number $N$ a walk as in (3), for example by the coordinate functions of a product probability space. The sequences with $N$-th term $c_N$ and $a_N$ converge to $0$ and $w$, and the sequence with $N$-th term $\mathbb{E}(\tau)$ converges to $z(L - z)$ if $p = \tfrac{1}{2}$ and to $(z - Lw)/(q - p)$ if $p \ne \tfrac{1}{2}$.
5. (Relation to the gambler's ruin chain) For the chain in the entry on gambler's ruin with $L$ in place of the $M$ of that entry, write $K$ for its $(L + 1) \times (L + 1)$ transition matrix and $A$ for its set of absorbing states $\{1, L + 1\}$. For every natural number $N$
   $$
   \begin{aligned}
   a_N &= (K^N)_{z+1,\,L+1} \\
   &= P_{z+1}^{A}(T \le N, \\
   &\qquad\quad X_T = L + 1).
   \end{aligned}
   $$
   Hence $P_{z+1}^{A}(X_T = L + 1) = \lim_{N \to \infty} a_N = w$.
:::

## 직관

한 걸음의 평균은 $p - q$이므로 $t$걸음 뒤의 자리에서 $(p - q)t$를 빼면 공정한 내기가 됩니다. 이것이 (1)의 (i)입니다. (ii)는 한 걸음의 분산 $4pq$만큼을 매번 빼서 제곱을 공정하게 맞춘 것입니다. (iii)은 돈의 값을 고쳐 매기는 것입니다. 자리 $k$의 값을 $\rho^k$로 매기면, 오를 때는 $\rho$배, 내릴 때는 $\rho^{-1}$배가 되고 그 평균은 $p\rho + q\rho^{-1} = q + p = 1$배입니다.

이 마팅게일들을 벽에 닿을 때 멈추면 멈춘 자리에 관한 등식이 하나씩 나옵니다. $p = \tfrac{1}{2}$이고 벽이 $0$과 $L$이면, 멈춘 자리는 거의 언제나 $0$이거나 $L$이고 그 평균은 처음 자리 $z$입니다. 그래서 $L$에 닿을 확률은 거의 $z/L$입니다. "거의"의 오차는 $N$걸음 안에 벽에 닿지 않을 확률 $c_N$으로 눌리고, $c_N$은 다시 $\mathbb{E}(\tau)$로 눌립니다. 벽에 닿지 않은 경우에는 $\tau = N$이므로 $N c_N \le \mathbb{E}(\tau)$이고, $\mathbb{E}(\tau)$는 (2)에 의해 $N$과 무관한 수 이하입니다.

[[gamblers-ruin|도박꾼의 파산]]은 같은 $w$를 연립방정식을 풀어 얻었습니다. 여기서는 풀 방정식이 없고, 알맞은 마팅게일을 하나 찾으면 답이 나옵니다.

## 증명

:::idea
(1)은 [[finite-martingale|유한 시각의 마팅게일]]의 (7)의 (i)을 한 걸음마다 쓰는 것이고, (2)는 [[optional-stopping-theorem|선택적 멈춤 정리]]의 (3)의 (i)을 쓰는 것입니다. (3)에서는 벽에 닿지 않은 사건 위의 몫을 따로 떼어 어림합니다.
:::

:::hint
$p = \tfrac{1}{2}$일 때 $c_N$을 누르려면 $\mathbb{E}\bigl((s_\tau - z)^2\bigr) = \mathbb{E}(\tau)$의 왼쪽이 $L^2$ 이하라는 것을 씁니다.
:::

:::proof
[[finite-martingale|유한 시각의 마팅게일]]의 번호를 "마팅게일의 (4)"처럼, [[linearity-of-expectation|기댓값의 선형성]]의 번호를 "선형성의 (2)"처럼 쓴다.

$z$와 $X_i$의 값이 정수이고 $|X_i| \le 1$이므로 $s_t$의 값은 $|s_t - z| \le N$인 정수, 곧 유한 개의 정수 가운데 하나이다. 따라서 $s_t$로 정해지는 확률변수는 모두 유계이고 선형성의 (4)에 의해 기댓값이 있다. $s_t$는 $X_1, \dots, X_t$의 값으로 정해지므로 시각 $t$까지로 정해진다.

$X_i$의 값은 $1$이거나 $-1$이므로, 함수 $\varphi : \mathbb{R} \to \mathbb{R}$에 대하여 $\varphi(X_i) = \varphi(1)\,\chi_{\{X_i = 1\}} + \varphi(-1)\,\chi_{\{X_i = -1\}}$이고, 선형성의 (2)와 [[expectation|기댓값]]의 (4)에 의해 $\mathbb{E}(\varphi(X_i)) = p\,\varphi(1) + q\,\varphi(-1)$이다. 이것을 (가)라 부른다.

**1의 증명.** (i) (가)에 의해 $\mathbb{E}(X_i) = p - q$이므로, $s_t - (p - q)t = z + \sum_{i=1}^{t}(X_i - \mathbb{E}(X_i))$이고, 마팅게일의 (7)의 (ii)에 의해 마팅게일이다.

(ii) $U_t = s_t - z - (p - q)t$로 두고, $0 \le t < N$, $A = \{Z_{\le t} = h\}$라 하자. $D = X_{t+1} - (p - q)$로 두면 $U_{t+1} = U_t + D$이다. $A$가 공집합이면 보일 것이 없으므로 $A \ne \emptyset$이라 하고, $A$ 위에서의 $U_t$의 값을 $u$라 하자. $\mathbb{E}(D) = 0$이고, $X_{t+1}^2 = 1$이므로
$$
\begin{aligned}
\mathbb{E}(D^2) &= 1 - 2(p - q)^2 + (p - q)^2 \\
&= (p + q)^2 - (p - q)^2 \\
&= 4pq
\end{aligned}
$$
이다. 마팅게일의 (7)의 (i)에 의해 $\mathbb{E}(D\,\chi_A) = 0$이고 $\mathbb{E}(D^2\,\chi_A) = 4pq\,P(A)$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}(U_{t+1}^2\,\chi_A) \\
&\quad = \mathbb{E}(U_t^2\,\chi_A) + 2u\,\mathbb{E}(D\,\chi_A) \\
&\qquad + \mathbb{E}(D^2\,\chi_A) \\
&\quad = \mathbb{E}(U_t^2\,\chi_A) + 4pq\,P(A)
\end{aligned}
$$
이다. 양쪽에서 $\mathbb{E}(4pq\,(t + 1)\,\chi_A) = 4pq\,(t + 1)\,P(A)$를 빼면 마팅게일의 셋째 조건이다. 나머지 두 조건은 첫머리에서 보였다.

(iii) $\rho^{s_{t+1}} = \rho^{s_t}\,\rho^{X_{t+1}}$이고([[real-power|양수의 실수 거듭제곱]]의 (4)의 (ii)), (가)에 의해 $\mathbb{E}(\rho^{X_{t+1}}) = p\rho + q\rho^{-1} = q + p = 1$이다. $A = \{Z_{\le t} = h\}$가 공집합이 아니면 그 위에서의 $\rho^{s_t}$의 값을 $v$라 할 때, 마팅게일의 (7)의 (i)에 의해
$$
\begin{aligned}
\mathbb{E}(\rho^{s_{t+1}}\,\chi_A) &= v\,\mathbb{E}(\rho^{X_{t+1}}\,\chi_A) \\
&= v\,P(A) \\
&= \mathbb{E}(\rho^{s_t}\,\chi_A)
\end{aligned}
$$
이다. $A$가 공집합이면 양쪽이 $0$이다.

$p = \tfrac{1}{2}$이면 $p - q = 0$, $4pq = 1$이므로 (i)의 열은 $s_t$이고 (ii)의 열은 $(s_t - z)^2 - t$이다. $s_t^2 - t = \bigl((s_t - z)^2 - t\bigr) + 2z\,s_t - z^2$이므로 마팅게일의 (6)에 의해 이것도 마팅게일이다.

**2의 증명.** (1)의 세 마팅게일에 [[optional-stopping-theorem|선택적 멈춤 정리]]의 (3)의 (i)을 쓴다. $\tau$에서 멈춘 값은 차례로 $s_\tau - (p - q)\tau$, $(s_\tau - z - (p - q)\tau)^2 - 4pq\,\tau$, $\rho^{s_\tau}$이고, 처음 값은 $z$, $0$, $\rho^z$이다. $\tau$는 유계이므로 기댓값이 있고, 선형성의 (2)에 의해 세 등식이 나온다.

**3의 증명.** $E_t = \{s_t \in \{0, L\}\}$는 시각 $t$까지로 정해지는 사건이므로, 선택적 멈춤 정리의 (1)의 (iii)에 의해 $\tau$는 멈춤 시각이다.

(i) $\omega$를 고정하고 $0 \le t \le \tau(\omega)$인 모든 $t$에서 $0 \le s_t(\omega) \le L$임을 귀납법으로 보인다. $t = 0$이면 $s_0(\omega) = z$이다. $t < \tau(\omega)$이고 $0 \le s_t(\omega) \le L$이라 하자. $\tau$의 정의에 의해 $s_t(\omega) \notin \{0, L\}$이므로 정수 $s_t(\omega)$는 $1$ 이상 $L - 1$ 이하이고, $s_{t+1}(\omega)$는 이것과 $1$ 차이이므로 $0$ 이상 $L$ 이하이다. 특히 $0 \le s_\tau(\omega) \le L$이다. $\{0, L\}$에 드는 $s_t(\omega)$가 있으면 $\tau(\omega)$가 그런 첫 시각이므로 $s_\tau(\omega) \in \{0, L\}$이다. 없으면 $\tau(\omega) = N$이고 $s_\tau(\omega) \notin \{0, L\}$이다. 이로써 (i)이 나온다.

$C = \{0 < s_\tau < L\}$로 두자. $P(C) = c_N$이고, $\{s_\tau = 0\}$, $\{s_\tau = L\}$, $C$는 $\Omega$를 나눈다. $C$ 위에서 $\tau = N$이므로 모든 $\omega$에서 $N\chi_C(\omega) \le \tau(\omega)$이고, 선형성의 (3)의 (ii)에 의해
$$
N c_N \le \mathbb{E}(\tau)
$$
이다. 이것을 (나)라 부른다.

(iii) $p = \tfrac{1}{2}$이라 하자. $s_\tau$와 $z$는 모두 $0$ 이상 $L$ 이하이므로 $(s_\tau - z)^2 \le L^2$이고, (2)의 (ii)에 의해 $\mathbb{E}(\tau) \le L^2$이다. (나)에서 $c_N \le L^2/N$이다. 또 $s_\tau(L - s_\tau)$는 $\{0, L\}$에서 $0$이고 $C$에서 $0$ 이상 $L^2$ 이하이므로
$$
0 \le \mathbb{E}\bigl(s_\tau(L - s_\tau)\bigr) \le L^2 c_N
$$
이다. (2)의 (i)에 의해 $\mathbb{E}(s_\tau) = z$이고, (2)의 (ii)를 펼치면 $\mathbb{E}(s_\tau^2) = \mathbb{E}(\tau) + 2z\,\mathbb{E}(s_\tau) - z^2 = \mathbb{E}(\tau) + z^2$이다. 따라서 가운데 값은 $Lz - \mathbb{E}(\tau) - z^2 = z(L - z) - \mathbb{E}(\tau)$이다.

(ii) 먼저 $p = \tfrac{1}{2}$이라 하자. $s_\tau = L\chi_{\{s_\tau = L\}} + s_\tau \chi_C$이므로 $z = \mathbb{E}(s_\tau) = L a_N + \mathbb{E}(s_\tau \chi_C)$이고, $0 \le \mathbb{E}(s_\tau \chi_C) \le L c_N$이다. $L$로 나누면 $0 \le w - a_N \le c_N$이다.

$p \ne \tfrac{1}{2}$이라 하자. $\rho \ne 1$이므로 $\rho^L \ne 1$이다([[power-of-a-real-number]]의 (6)의 (iv)). 같은 (iv)에 의해 $0 \le k \le L$인 정수 $k$에서 $\rho^k$는 $1$과 $\rho^L$ 사이에 있으므로 $|\rho^k - 1| \le |\rho^L - 1|$이다. $\rho^{s_\tau} - 1$은 $s_\tau = 0$인 곳에서 $0$이므로
$$
\begin{aligned}
\rho^{s_\tau} - 1 &= (\rho^L - 1)\,\chi_{\{s_\tau = L\}} \\
&\quad + (\rho^{s_\tau} - 1)\,\chi_C
\end{aligned}
$$
이고, (2)의 (iii)에 의해
$$
\begin{aligned}
\rho^z - 1 &= (\rho^L - 1)\,a_N \\
&\quad + \mathbb{E}\bigl((\rho^{s_\tau} - 1)\,\chi_C\bigr)
\end{aligned}
$$
이다. 마지막 항의 절댓값은 선형성의 (4)에 의해 $|\rho^L - 1|\,c_N$ 이하이다. $\rho^L - 1$로 나누면 $|w - a_N| \le c_N$이다. 끝으로 두 경우 모두 $P(s_\tau = 0) = 1 - a_N - c_N$이므로 $|P(s_\tau = 0) - (1 - w)| \le |w - a_N| + c_N \le 2c_N$이다.

(iv) (2)의 (i)에 의해 $|p - q|\,\mathbb{E}(\tau) = |\mathbb{E}(s_\tau) - z| \le \mathbb{E}(|s_\tau - z|) \le L$이므로 (나)에서 $c_N \le L/(|p - q| N)$이다. 또
$$
\begin{aligned}
(p - q)\,\mathbb{E}(\tau) &= \mathbb{E}(s_\tau) - z \\
&= L a_N + \mathbb{E}(s_\tau \chi_C) - z
\end{aligned}
$$
이므로, (ii)에 의해
$$
\begin{aligned}
&\bigl|(p - q)\,\mathbb{E}(\tau) - (Lw - z)\bigr| \\
&\quad \le L\,|a_N - w| + \mathbb{E}(s_\tau \chi_C) \\
&\quad \le 2L c_N
\end{aligned}
$$
이다. $|p - q|$로 나누고 $(Lw - z)/(p - q) = (z - Lw)/(q - p)$를 쓰면 된다.

**4의 증명.** (3)의 (iii), (iv)에 의해 $N$과 무관한 실수 $R$이 있어 모든 $N$에서 $0 \le c_N \le R/N$이다. [[basic-limits]]의 (2)와 [[limit-of-sum-and-product]]의 (5)에 의해 $R/N$은 $0$으로 수렴하므로 [[squeeze-lemma|조임 정리]]에 의해 $c_N$도 $0$으로 수렴한다. (3)의 (ii)–(iv)에서 나머지 수열과 극한의 차의 절댓값은 $c_N$에 $N$과 무관한 수를 곱한 것 이하이므로, 같은 까닭으로 그 차는 $0$으로 수렴한다.

**5의 증명.** $0 \le t \le N$에서 $Y_t = s_{\min\{\tau, t\}}$로 두자. $Y_N = s_\tau$이고, $0 \le \min\{\tau, t\} \le \tau$이므로 (3)의 (i)의 증명에 의해 $Y_t$의 값은 $\{0, \dots, L\}$에 있다. $Y_t(\omega)$는, $r < t$이고 $\tau(\omega) = r$이면 $s_r(\omega)$, $\tau(\omega) \ge t$이면 $s_t(\omega)$이고, $r < t$마다 $\{\tau = r\}$와 $\{\tau \ge t\}$가 시각 $t$까지로 정해지므로 $Y_t$도 시각 $t$까지로 정해진다.

$0 \le t \le N$인 모든 $t$와 $0 \le j \le L$인 모든 $j$에서 $P(Y_t = j) = (K^t)_{z+1,\,j+1}$임을 $t$에 대한 귀납법으로 보인다. $t = 0$이면 $Y_0 = z$이고 $K^0$은 단위행렬이므로 성립한다. $0 \le t < N$에서 성립한다고 하고 $F_i = \{Y_t = i\}$로 두자.

- $i \in \{0, L\}$이면 $F_i$ 위에서 $Y_{t+1} = i$이다. $\tau \ge t + 1$이면 $Y_t = s_t \notin \{0, L\}$이므로 $F_i$ 위에서는 $\tau \le t$이고, 그러면 $Y_{t+1} = Y_t$이기 때문이다. 따라서 $P(F_i \cap \{Y_{t+1} = j\})$는 $j = i$이면 $P(F_i)$, 아니면 $0$이다. $K$의 $i + 1$번째 행은 $(i + 1, i + 1)$ 성분만 $1$이므로 이것은 $P(F_i)\,k_{i+1,\,j+1}$이다.
- $0 < i < L$이면 $F_i$ 위에서 $\tau \ge t + 1$이다. $\tau \le t$이면 $Y_t = s_\tau$가 $0$과 $L$ 사이에 있어 (3)의 (i)에 의해 $\tau = N > t$가 되기 때문이다. 그러면 $Y_t = s_t = i$이고 $Y_{t+1} = s_{t+1} = i + X_{t+1}$이다. $F_i$는 시각 $t$까지로 정해지므로 마팅게일의 (7)의 (i)을 한 점 $j - i$의 지시함수에 쓰면
  $$
  \begin{aligned}
  &P(F_i \cap \{Y_{t+1} = j\}) \\
  &\quad = P(F_i \cap \{X_{t+1} = j - i\}) \\
  &\quad = P(F_i)\,P(X_{t+1} = j - i) \\
  &\quad = P(F_i)\,k_{i+1,\,j+1}
  \end{aligned}
  $$
  이다. 마지막 등식은 $K$의 정의에서 $k_{i+1,\,i+2} = p$, $k_{i+1,\,i} = q$이고 그 행의 나머지 성분이 $0$이라는 것이다.

$F_0, \dots, F_L$은 $\Omega$를 나누므로 [[properties-of-probability|확률의 기본 성질]]의 (6)의 (i)과 귀납 가정, [[matrix-product|행렬의 곱]]의 (2)에 의해
$$
\begin{aligned}
P(Y_{t+1} = j) &= \sum_{l=1}^{L+1} (K^t)_{z+1,\,l}\,k_{l,\,j+1} \\
&= (K^{t+1})_{z+1,\,j+1}
\end{aligned}
$$
이다($l = i + 1$로 번호를 매겼다). 귀납이 끝났다.

$t = N$, $j = L$로 두면 $a_N = P(Y_N = L) = (K^N)_{z+1,\,L+1}$이다. $K$는 [[gamblers-ruin|도박꾼의 파산]]의 (1)에 의해 흡수 연쇄이고 $L + 1$은 흡수 상태이므로, [[absorption-is-certain|흡수는 확실하다]]의 (2)의 (ii)에 의해 이것은 $P_{z+1}^{A}(T \le N,\ X_T = L + 1)$이다. 이 값과 $P_{z+1}^{A}(X_T = L + 1)$의 차는 $P_{z+1}^{A}(T > N,\ X_T = L + 1)$이고, 이것은 $0$ 이상이며 $P_{z+1}^{A}(T > N)$ 이하이다. 같은 항목의 (3)의 (iii)에 의해 뒤의 것은 $0$으로 수렴하므로 $P_{z+1}^{A}(X_T = L + 1) = \lim_{N \to \infty} a_N$이고, (4)에 의해 이것은 $w$이다.
:::

## 예시와 반례

:::example[$L = 4$, $z = 1$, $p = \tfrac{1}{2}$에서 세 걸음]
첫걸음이 $-1$이면 $0$에 닿아 $\tau = 1$입니다(확률 $\tfrac{1}{2}$). 첫걸음이 $1$이면 자리는 $2$이고, 남은 두 걸음에 따라 다음과 같습니다.

| 세 걸음 | 확률 | $\tau$ | $s_\tau$ |
|---|---|---|---|
| $1, 1, 1$ | $1/8$ | $3$ | $4$ |
| $1, 1, -1$ | $1/8$ | $3$ | $2$ |
| $1, -1, 1$ | $1/8$ | $3$ | $2$ |
| $1, -1, -1$ | $1/8$ | $3$ | $0$ |

$\mathbb{E}(s_\tau) = \tfrac{1}{8}(4 + 2 + 2) = 1 = z$이고, $\mathbb{E}(\tau) = \tfrac{1}{2} \cdot 1 + \tfrac{1}{2} \cdot 3 = 2$이며, $\mathbb{E}\bigl((s_\tau - 1)^2\bigr) = \tfrac{1}{2} \cdot 1 + \tfrac{1}{8}(9 + 1 + 1 + 1) = 2$입니다. (2)의 등식이 맞습니다. $a_3 = \tfrac{1}{8}$, $c_3 = \tfrac{1}{4}$이고 $w = \tfrac{1}{4}$이므로 $|a_3 - w| = \tfrac{1}{8} \le c_3$입니다.
:::

:::example[$L = 5$, $z = 2$, $N = 30$]
$p = \tfrac{1}{2}$이면 $w = 0.4$이고, 서른 걸음 뒤의 값은 $a_{30} \approx 0.3989$, $c_{30} \approx 0.0020$, $\mathbb{E}(\tau) \approx 5.989$입니다. 극한은 $z(L - z) = 6$입니다. $p = \tfrac{2}{5}$이면 $\rho = \tfrac{3}{2}$이고
$$
w = \frac{(3/2)^2 - 1}{(3/2)^5 - 1} = \frac{40}{211} \approx 0.1896
$$
이며 $a_{30} \approx 0.1893$, $c_{30} \approx 0.0010$입니다. $\mathbb{E}(\tau) \approx 5.256$이고 극한은 $(2 - 5w)/(q - p) = \tfrac{1110}{211} \approx 5.261$입니다. (3)이 주는 $c_{30}$의 어림은 두 경우 모두 $\tfrac{25}{30} \approx 0.83$으로 훨씬 크지만, 극한을 얻는 데는 충분합니다.
:::

:::counterexample[벽이 하나뿐인 걷기]
$p = \tfrac{1}{2}$이고 $z = 0$이라 하고, $s_t = 1$인 첫 시각, 그런 시각이 $0, \dots, N$에 없으면 $N$을 $\sigma$라 합시다. (2)에 의해 모든 $N$에서 $\mathbb{E}(s_\sigma) = 0$입니다. 그런데 $P(s_\sigma = 1)$은 $N$이 커질 때 $1$로 수렴합니다.

증명은 (3)에서 나옵니다. 자연수 $R$를 정하고, 자리를 모두 $R$만큼 옮긴 걷기 $s_t + R$를 두 벽 $0$과 $L = R + 1$ 사이에서 봅니다. 처음 자리는 $R$입니다. 이 걷기가 $L$에서 멈추면 $s_t = 1$인 시각이 있으므로
$$
\begin{aligned}
P(s_\sigma = 1) &\ge a_N \ge \frac{R}{R + 1} - c_N \\
&\ge \frac{R}{R + 1} - \frac{(R + 1)^2}{N}
\end{aligned}
$$
입니다. $\varepsilon > 0$이 주어지면 $\tfrac{1}{R + 1} < \tfrac{\varepsilon}{2}$인 $R$를 잡고, 그다음 $\tfrac{(R + 1)^2}{N} < \tfrac{\varepsilon}{2}$인 $N$에서는 언제나 $P(s_\sigma = 1) > 1 - \varepsilon$입니다.

멈춘 자리의 평균은 늘 $0$인데, $N$이 크면 $1$에 가까운 확률로 $1$에서 멈춥니다. 남은 작은 확률로 멀리 내려가 있는 경우가 평균을 $0$으로 맞춥니다. 벽이 둘이면 멈춘 자리가 유계여서 그런 일이 없습니다.
:::

:::counterexample[치우친 걷기의 $s_t$]
$p \ne \tfrac{1}{2}$이면 $t$번째 항이 $s_t$인 열은 마팅게일이 아닙니다. $\mathbb{E}(s_1) = z + (p - q) \ne z$이기 때문입니다. $p > \tfrac{1}{2}$이면 하방 마팅게일입니다. 마팅게일 $s_t - (p - q)t$에 하방 마팅게일 $(p - q)t$를 더한 것이기 때문입니다.
:::

## 확인 질문

:::check[(3)에서 $z = 0$이나 $z = L$이면 무엇을 말하는가?]
시각 $0$에 이미 벽에 있으므로 $\tau = 0$이고 $c_N = 0$입니다. $z = 0$이면 $a_N = 0 = w$, $z = L$이면 $a_N = 1 = w$이고 $\mathbb{E}(\tau) = 0$입니다. $p \ne \tfrac{1}{2}$일 때의 극한 $(z - Lw)/(q - p)$도 두 경우에 $0$입니다.
:::

:::check[$p \ne \tfrac{1}{2}$일 때 $\rho^{s_t}$ 대신 $s_t - (p - q)t$만으로 이길 확률을 구할 수 있는가?]
그것만으로는 모자랍니다. (2)의 (i)은 $\mathbb{E}(s_\tau) = z + (p - q)\,\mathbb{E}(\tau)$이고, 여기에는 이길 확률과 함께 $\mathbb{E}(\tau)$라는 모르는 수가 하나 더 있습니다. $\rho^{s_t}$에는 시각 $t$가 따로 들어 있지 않아서 멈춘 자리만의 등식이 나옵니다. 그것으로 $w$를 구한 뒤 (2)의 (i)에서 평균 시간을 구합니다.
:::
