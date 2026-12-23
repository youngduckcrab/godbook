---
title: 선택적 멈춤 정리
title_en: Optional Stopping Theorem
aliases: [멈춤 시각, 마팅게일 멈춤 정리, 멈춘 과정, stopping time, martingale stopping theorem, optional sampling, stopped process]
kind: theorem
field: probability
msc: ["60G42", "60G40"]
level: undergrad
summary: 멈출지를 지금까지의 역사만 보고 정하는 유계인 시각을 멈춤 시각이라 한다. 마팅게일을 멈춤 시각에서 멈추어도 마팅게일이고, 멈춘 값의 기댓값은 처음 값의 기댓값과 같다. 거꾸로 모든 멈춤 시각에서 이 등식이 성립하면 마팅게일이다. 멈춤 시각이 유계가 아니면 등식이 깨지는 예를 든다.
requires: [set, subset, set-operations, function, mathematical-induction, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, finite-sum-of-reals, geometric-series, indicator-function, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, expectation, linearity-of-expectation, finite-martingale]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: 1.1.6 The solution as a fair game (martingale), Martingale Stopping Theorem (p.9–10), 2.3.2절 연습문제 2.3.5 (p.95)
    checked: original
    note: "출처의 Martingale Stopping Theorem(p.9–10)은 세상에 있는 돈이 유한하고 그 돈을 모두 따거나 그만큼 빚지면 멈춰야 한다는 조건 아래, 공정한 게임은 무작위 시각에 멈추어도 공정하다고 진술하며 증명은 적지 않는다. 유계인 것이 출처에서는 돈이고 이 항목에서는 멈춤 시각이므로 가정이 다르다. 출처는 정리 앞(p.9)에서 앞일을 아는 사람이 멈출 때를 고르면 공정함이 깨지고, 빚을 얼마든지 질 수 있는 사람이 재산이 1 이 될 때까지 하면 1 을 딴다고 적는다. 반례 '앞일을 보고 멈추기'가 앞의 것에 대응하고, 반례 '유계가 아닌 멈춤 시각'은 뒤의 것과 발상이 같은 예를 두 배 걸기로 든 것이다. 연습문제 2.3.5 는 신용에 한도가 없는 동전 맞추기가 마팅게일임을 보이고 반드시 돈을 따는 멈춤 방법을 적으라고 한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: 12.2절 Gambler's Ruin, 소절 Historical Remarks (p.489–490), 6.1절 연습문제 8, 10, 12 (p.248), 11.2절 연습문제 27 의 (c) (p.428)와 28 (p.428–429)
    checked: original
    note: "출처 p.490 은 드무아브르의 논법을 설명하면서, 공정한 게임을 이어 하다 멈추어도 기댓값이 유지된다는 사실에는 증명이 필요하고 그것이 마팅게일 이론의 중심 정리의 하나라고 적는다. 6.1절 연습문제 12 는 두 배 걸기를 이기거나 여섯 번 잇달아 지면 그만둘 때의 기대 수익을 묻는데, 예시 '두 배로 걸다가 이기거나 N 판을 지면 멈추기'에서 N = 6 으로 둔 것이다. 11.2절 연습문제 27 의 (c)의 괄호 안 글은 판 수에 한도가 없으면 상태가 무한한 공정한 게임이 끝까지 공정하지 않을 수 있다고 하고, 1 을 가지고 시작해 2 가 될 때까지 하는 동전 던지기를 예로 든다. 6.1절 연습문제 10 은 값이 1 달러 오르면 팔고 그만두는 규칙을 스무 날 동안 쓸 때의 이익을 묻는다. 예시 '$1$을 따면 멈추는 세 판의 동전 던지기'와 같은 규칙이고 시각의 끝만 다르다. 연습문제 8 은 아들을 낳거나 아이가 셋이 되면 멈추는 가족의 아들과 딸의 수의 기댓값을 묻는다. 11.2절 연습문제 28 은 정해진 무늬가 처음 나올 때까지 동전을 던지는 횟수의 기댓값을 공정한 내기의 들어온 돈과 나간 돈을 같게 놓아 구하고, 이 논법을 정당화하는 데 마팅게일 이론의 정리가 쓰였다고 적는다."
  - ref: mathlib4-ballot-and-martingales
    loc: "OptionalStopping.lean:38–61 (Submartingale.expected_stoppedValue_mono), 63–80 (submartingale_of_expected_stoppedValue_mono), 82–90 (submartingale_iff_expected_stoppedValue_mono), 92–107 (Submartingale.stoppedProcess)"
    checked: original
    note: "출처는 유계인 두 멈춤 시각 τ ≤ π 에서 하방 마팅게일을 τ 에서 멈춘 값의 기댓값이 π 에서 멈춘 값의 기댓값 이하라는 것, 곧 이 항목의 (3)의 (iii)을 먼저 증명하고, 그것으로 멈춘 과정이 하방 마팅게일임을 얻는다. 이 항목은 순서를 바꾸어 판돈을 거는 꼴(finite-martingale 의 (4))로 멈춘 과정을 먼저 얻고 거기서 (3)을 얻는다. (4)에서 한 사건 위에서는 t 에, 밖에서는 t + 1 에 멈추는 시각을 쓰는 것은 출처의 submartingale_of_expected_stoppedValue_mono 의 증명과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 사건 $\{X = x\}$, $\{X \in B\}$와 지시확률변수는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 기댓값은 [[expectation|기댓값]]의 것이다. 역사의 자료 $Z_0, \dots, Z_N$, $Z_{\le t}$, 시각 $t$까지로 정해지는 함수와 사건, 마팅게일, 하방 마팅게일은 [[finite-martingale|유한 시각의 마팅게일]]의 것이다. $\min\{a, b\}$와 $\max\{a, b\}$는 [[absolute-value]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간, $\mathbb{E}$는 그 위의 기댓값, $N$은 $0$ 이상인 정수이고, $Z_0, \dots, Z_N$은 역사의 자료이다.

**멈춤 시각.** 함수 $\tau : \Omega \to \{0, \dots, N\}$이 $0 \le t \le N$인 모든 정수 $t$에서 "사건 $\{\tau = t\}$는 시각 $t$까지로 정해진다"를 만족하면, $\tau$를 역사의 자료 $Z_0, \dots, Z_N$에 관한 **멈춤 시각**(stopping time)이라 한다.

**멈춘 값.** $M_0, \dots, M_N$이 확률변수의 열이고 $\sigma : \Omega \to \{0, \dots, N\}$이 함수이면, $\omega$에서의 값이 $M_{\sigma(\omega)}(\omega)$인 확률변수를 $M_\sigma$로 쓴다. 멈춤 시각 $\tau$와 $0 \le t \le N$인 정수 $t$에 대하여, $\omega$에서의 값이 $\min\{\tau(\omega), t\}$인 함수를 $\min\{\tau, t\}$로 쓴다. 확률변수의 열 $M_{\min\{\tau, 0\}}, \dots, M_{\min\{\tau, N\}}$을 $M_0, \dots, M_N$을 $\tau$에서 **멈춘 과정**(stopped process)이라 한다.

다음이 성립한다. 아래에서 $\tau$, $\tau'$은 멈춤 시각이고 $M_0, \dots, M_N$은 확률변수의 열이다.

1. (멈춤 시각의 판정과 예)
   - (i) 함수 $\sigma : \Omega \to \{0, \dots, N\}$이 멈춤 시각인 것은 정확히 $0 \le t \le N$인 모든 $t$에서 사건 $\{\sigma \le t\}$가 시각 $t$까지로 정해질 때이다. $1 \le t \le N$이면 사건 $\{\tau \ge t\}$는 시각 $t - 1$까지로 정해진다.
   - (ii) $\{0, \dots, N\}$에 값을 갖는 상수함수는 멈춤 시각이다. $\omega$에서의 값이 $\min\{\tau(\omega), \tau'(\omega)\}$, $\max\{\tau(\omega), \tau'(\omega)\}$인 함수는 멈춤 시각이다.
   - (iii) (처음 일어나는 시각) $0 \le t \le N$인 정수 $t$마다 시각 $t$까지로 정해지는 사건 $E_t$가 정해져 있다고 하자. $\omega \in E_t$인 $t$가 있으면 그런 $t$ 가운데 가장 작은 것, 없으면 $N$을 $\sigma(\omega)$로 정한 함수 $\sigma$는 멈춤 시각이다.
2. (멈춘 과정) $M_0, \dots, M_N$이 마팅게일이면 $M_{\min\{\tau, 0\}}, \dots, M_{\min\{\tau, N\}}$도 마팅게일이다. $M_0, \dots, M_N$이 하방 마팅게일이면 멈춘 과정도 하방 마팅게일이다.
3. (선택적 멈춤)
   - (i) $M_0, \dots, M_N$이 마팅게일이면 $M_\tau$의 기댓값이 있고 $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$이다.
   - (ii) $M_0, \dots, M_N$이 하방 마팅게일이면 $M_\tau$의 기댓값이 있고 $\mathbb{E}(M_0) \le \mathbb{E}(M_\tau) \le \mathbb{E}(M_N)$이다.
   - (iii) $M_0, \dots, M_N$이 하방 마팅게일이고 모든 $\omega$에서 $\tau'(\omega) \le \tau(\omega)$이면 $\mathbb{E}(M_{\tau'}) \le \mathbb{E}(M_\tau)$이다.
4. (역) $0 \le t \le N$인 모든 $t$에서 $M_t$의 기댓값이 있고 $M_t$가 시각 $t$까지로 정해진다고 하자. 모든 멈춤 시각 $\sigma$에서 $\mathbb{E}(M_\sigma) = \mathbb{E}(M_0)$이면 $M_0, \dots, M_N$은 마팅게일이다.
:::

:::english
Discrete probability spaces are as in the entry on discrete probability spaces; the events $\{X = x\}$, $\{X \in B\}$ and indicator random variables are as in the entry on random variables and their distributions; expected values are as in the entry on expected value. History data $Z_0, \dots, Z_N$, $Z_{\le t}$, functions and events determined by time $t$, martingales, and submartingales are as in the entry on finite-time martingales. $\min\{a, b\}$ and $\max\{a, b\}$ are as in the entry on absolute value. Below, $(\Omega, m)$ is a discrete probability space, $\mathbb{E}$ the expected value on it, $N$ a nonnegative integer, and $Z_0, \dots, Z_N$ history data.

**Stopping times.** If a function $\tau : \Omega \to \{0, \dots, N\}$ satisfies "the event $\{\tau = t\}$ is determined by time $t$" for all integers $t$ with $0 \le t \le N$, then $\tau$ is called a **stopping time** with respect to the history data $Z_0, \dots, Z_N$.

**Stopped values.** If $M_0, \dots, M_N$ is a sequence of random variables and $\sigma : \Omega \to \{0, \dots, N\}$ is a function, we write $M_\sigma$ for the random variable with value $M_{\sigma(\omega)}(\omega)$ at $\omega$. For a stopping time $\tau$ and an integer $t$ with $0 \le t \le N$, we write $\min\{\tau, t\}$ for the function with value $\min\{\tau(\omega), t\}$ at $\omega$. The sequence of random variables $M_{\min\{\tau, 0\}}, \dots, M_{\min\{\tau, N\}}$ is called the process $M_0, \dots, M_N$ **stopped** at $\tau$.

The following hold. Below, $\tau$, $\tau'$ are stopping times and $M_0, \dots, M_N$ is a sequence of random variables.

1. (Criterion and examples of stopping times)
   - (i) A function $\sigma : \Omega \to \{0, \dots, N\}$ is a stopping time exactly when the event $\{\sigma \le t\}$ is determined by time $t$ for all $t$ with $0 \le t \le N$. If $1 \le t \le N$, then the event $\{\tau \ge t\}$ is determined by time $t - 1$.
   - (ii) Constant functions with values in $\{0, \dots, N\}$ are stopping times. The functions with values $\min\{\tau(\omega), \tau'(\omega)\}$ and $\max\{\tau(\omega), \tau'(\omega)\}$ at $\omega$ are stopping times.
   - (iii) (First time something happens) Suppose that for each integer $t$ with $0 \le t \le N$ an event $E_t$ determined by time $t$ is given. The function $\sigma$ whose value $\sigma(\omega)$ is the least $t$ with $\omega \in E_t$ if there is such a $t$, and $N$ otherwise, is a stopping time.
2. (Stopped processes) If $M_0, \dots, M_N$ is a martingale, then so is $M_{\min\{\tau, 0\}}, \dots, M_{\min\{\tau, N\}}$. If $M_0, \dots, M_N$ is a submartingale, then so is the stopped process.
3. (Optional stopping)
   - (i) If $M_0, \dots, M_N$ is a martingale, then $M_\tau$ has an expected value and $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$.
   - (ii) If $M_0, \dots, M_N$ is a submartingale, then $M_\tau$ has an expected value and $\mathbb{E}(M_0) \le \mathbb{E}(M_\tau) \le \mathbb{E}(M_N)$.
   - (iii) If $M_0, \dots, M_N$ is a submartingale and $\tau'(\omega) \le \tau(\omega)$ for all $\omega$, then $\mathbb{E}(M_{\tau'}) \le \mathbb{E}(M_\tau)$.
4. (Converse) Suppose that for all $t$ with $0 \le t \le N$, $M_t$ has an expected value and is determined by time $t$. If $\mathbb{E}(M_\sigma) = \mathbb{E}(M_0)$ for all stopping times $\sigma$, then $M_0, \dots, M_N$ is a martingale.
:::

## 직관

멈춤 시각은 "지금까지 본 것만으로 지금 멈출지를 정할 수 있는" 규칙입니다. "돈이 $10$이 되면 멈춘다"는 멈춤 시각이고, "돈이 가장 많을 때 멈춘다"는 대개 아닙니다. 지금이 가장 많을 때인지는 끝까지 가 보아야 알기 때문입니다.

$\tau$에서 멈춘다는 것은 $\tau$까지는 판마다 $1$배로 걸고 그 뒤에는 $0$배로 거는 것과 같습니다. $s$번째 판에 거는지는 $\{\tau \ge s\}$인지로 정해지고, 이것은 시각 $s - 1$까지 본 것으로 알 수 있습니다((1)의 (i)). 그래서 판돈을 걸어도 마팅게일이라는 [[finite-martingale|유한 시각의 마팅게일]]의 (4)가 그대로 (2)가 되고, 시각 $N$에서 멈춘 과정의 값이 $M_\tau$이므로 (3)이 나옵니다.

(3)에는 $\tau$의 값이 $N$ 이하라는 가정이 들어 있습니다. 이 가정이 없으면 "이길 때까지 한다"는 규칙이 공정한 내기에서 반드시 돈을 따게 만듭니다. 아래 반례가 그것입니다.

## 증명

:::idea
멈춘 과정은 판돈 $B_s = \chi_{\{\tau \ge s\}}$를 건 과정입니다. (3)의 둘째 부등식은 $1 - B_s$를 판돈으로 걸면 나옵니다.
:::

:::proof
[[finite-martingale|유한 시각의 마팅게일]]의 번호를 "마팅게일의 (4)"처럼 쓴다.

**1의 증명.** (i) $\sigma$가 멈춤 시각이면 $\{\sigma \le t\}$는 $0 \le s \le t$인 $s$마다의 사건 $\{\sigma = s\}$의 합집합이고, 이 사건들은 마팅게일의 (1)의 (i)에 의해 모두 시각 $t$까지로 정해진다. 마팅게일의 (1)의 (iv)를 되풀이해 쓰면(합하는 사건의 개수에 대한 귀납법) $\{\sigma \le t\}$도 그렇다. 거꾸로 모든 $\{\sigma \le t\}$가 시각 $t$까지로 정해진다고 하자. $\{\sigma = 0\} = \{\sigma \le 0\}$이고, $t \ge 1$이면 $\{\sigma = t\} = \{\sigma \le t\} - \{\sigma \le t - 1\}$이다. $\{\sigma \le t - 1\}$은 시각 $t - 1$까지로, 따라서 시각 $t$까지로 정해지므로 $\{\sigma = t\}$도 그렇다. 끝으로 $1 \le t \le N$이면 $\tau$의 값은 정수이므로 $\{\tau \ge t\} = \Omega - \{\tau \le t - 1\}$이고, 이것은 시각 $t - 1$까지로 정해진다.

(ii) 상수함수 $\sigma$에서 $\{\sigma = t\}$는 $\emptyset$이거나 $\Omega$이다. 또
$$
\begin{aligned}
&\{\min\{\tau, \tau'\} \le t\} \\
&\quad = \{\tau \le t\} \cup \{\tau' \le t\}, \\
&\{\max\{\tau, \tau'\} \le t\} \\
&\quad = \{\tau \le t\} \cap \{\tau' \le t\}
\end{aligned}
$$
이므로 (i)과 마팅게일의 (1)의 (iv)에서 나온다.

(iii) $\{t : 0 \le t \le N,\ \omega \in E_t\}$가 공집합이 아니면 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소가 있고 (1)에 의해 하나뿐이므로 $\sigma(\omega)$가 정해진다. $t < N$이면 $\{\sigma \le t\}$는 $E_0, \dots, E_t$의 합집합이다. 실제로 $\omega \in E_s$인 $s \le t$가 있으면 $\sigma(\omega) \le s \le t$이고, 거꾸로 $\sigma(\omega) \le t < N$이면 $\sigma(\omega)$는 최소 원소로 정해진 것이어서 $\omega \in E_{\sigma(\omega)}$이다. 이 합집합은 마팅게일의 (1)의 (i)과 (iv)에 의해 시각 $t$까지로 정해진다. $t = N$이면 $\{\sigma \le N\} = \Omega$이다. (i)에 의해 $\sigma$는 멈춤 시각이다.

**2의 증명.** $1 \le s \le N$에서 $B_s = \chi_{\{\tau \ge s\}}$로 두자. (1)의 (i)에 의해 $B_s$는 시각 $s - 1$까지로 정해지고, 값이 $0$이거나 $1$이므로 유계이고 $0$ 이상이다. $0 \le t \le N$에서
$$
G_t = M_0 + \sum_{s=1}^{t} B_s\,(M_s - M_{s-1})
$$
로 두면 마팅게일의 (4)에 의해 $G_0, \dots, G_N$은 마팅게일(하방 마팅게일)이다. 그래서 모든 $t$와 $\omega$에서 $G_t(\omega) = M_{\min\{\tau, t\}}(\omega)$임을 $t$에 대한 귀납법으로 보이면 된다. $t = 0$이면 양쪽이 $M_0(\omega)$이다. $0 \le t < N$에서 성립한다고 하자. $\tau(\omega) \ge t + 1$이면 $\min\{\tau(\omega), t\} = t$, $\min\{\tau(\omega), t + 1\} = t + 1$이고 $B_{t+1}(\omega) = 1$이므로
$$
\begin{aligned}
G_{t+1}(\omega) &= M_t(\omega) \\
&\quad + \bigl(M_{t+1}(\omega) - M_t(\omega)\bigr) \\
&= M_{t+1}(\omega)
\end{aligned}
$$
이다. $\tau(\omega) \le t$이면 $\min\{\tau(\omega), t\}$와 $\min\{\tau(\omega), t + 1\}$은 모두 $\tau(\omega)$이고 $B_{t+1}(\omega) = 0$이므로 $G_{t+1}(\omega) = G_t(\omega) = M_{\tau(\omega)}(\omega)$이다. 두 경우 모두 $t + 1$에서 성립한다.

**3의 증명.** $\tau$의 값은 $N$ 이하이므로 $\min\{\tau, N\} = \tau$이고, 값이 $0$ 이상이므로 $\min\{\tau, 0\} = 0$이다. 따라서 멈춘 과정의 처음 값은 $M_0$, 마지막 값은 $M_\tau$이다. (2)와 마팅게일의 정의에 의해 $M_\tau$의 기댓값이 있고, 마팅게일의 (3)의 (iii)을 멈춘 과정에 쓰면 (i)과 (ii)의 첫 부등식이 나온다.

(ii)의 둘째 부등식을 보이자. $1 \le s \le N$에서 $B_s' = 1 - \chi_{\{\tau \ge s\}}$로 두면 이것도 시각 $s - 1$까지로 정해지고 값이 $0$이거나 $1$이다. 마팅게일의 (4)에 의해 $G_t' = M_0 + \sum_{s=1}^{t} B_s'(M_s - M_{s-1})$은 하방 마팅게일이다. (2)의 증명의 $G_t$와 함께, 모든 $t$에서
$$
G_t + G_t' = M_0 + M_t
$$
이다. 실제로 $t = 0$이면 양쪽이 $2M_0$이고, $t$에서 $t + 1$로 갈 때 양쪽이 모두 $M_{t+1} - M_t$만큼 늘어난다. $t = N$이면 $G_N' = M_0 + M_N - M_\tau$이고, 마팅게일의 (3)의 (iii)에 의해 $\mathbb{E}(G_N') \ge \mathbb{E}(G_0') = \mathbb{E}(M_0)$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 $\mathbb{E}(M_N) - \mathbb{E}(M_\tau) \ge 0$이다.

(iii) $M_t^{\ast} = M_{\min\{\tau, t\}}$로 두면 (2)에 의해 $M_0^{\ast}, \dots, M_N^{\ast}$은 하방 마팅게일이고 $M_N^{\ast} = M_\tau$이다. $\tau'(\omega) \le \tau(\omega)$이므로 $\min\{\tau(\omega), \tau'(\omega)\} = \tau'(\omega)$이고, 따라서 이 열을 $\tau'$에서 본 값은 $M^{\ast}_{\tau'} = M_{\tau'}$이다. (ii)의 둘째 부등식을 이 하방 마팅게일과 멈춤 시각 $\tau'$에 쓰면 $\mathbb{E}(M_{\tau'}) \le \mathbb{E}(M_\tau)$이다.

**4의 증명.** $0 \le t < N$이고 $h$가 $\{0, \dots, t\}$에서 $S$로의 함수이며($S$는 역사의 자료가 값을 갖는 집합이다) $A = \{Z_{\le t} = h\}$라 하자. $\omega \in A$이면 $t$, $\omega \notin A$이면 $t + 1$을 $\sigma(\omega)$로 정한다. $\{\sigma = t\} = A$와 $\{\sigma = t + 1\} = \Omega - A$는 시각 $t$까지로 정해지므로 뒤의 것은 시각 $t + 1$까지로도 정해지고, 다른 정수 $s$에서 $\{\sigma = s\} = \emptyset$이다. 따라서 $\sigma$는 멈춤 시각이다. 값이 $t + 1$인 상수함수도 (1)의 (ii)에 의해 멈춤 시각이다. 가정을 이 둘에 쓰면
$$
\begin{aligned}
\mathbb{E}(M_{t+1}) &= \mathbb{E}(M_0) = \mathbb{E}(M_\sigma) \\
&= \mathbb{E}(M_t\,\chi_A) \\
&\quad + \mathbb{E}\bigl(M_{t+1}\,(1 - \chi_A)\bigr) \\
&= \mathbb{E}(M_t\,\chi_A) + \mathbb{E}(M_{t+1}) \\
&\quad - \mathbb{E}(M_{t+1}\,\chi_A)
\end{aligned}
$$
이다. 그러므로 $\mathbb{E}(M_{t+1}\,\chi_A) = \mathbb{E}(M_t\,\chi_A)$이다. 나머지 두 조건은 가정이다.
:::

## 예시와 반례

:::example[$1$을 따면 멈추는 세 판의 동전 던지기]
서로 독립인 $X_1, X_2, X_3$이 각각 확률 $\tfrac{1}{2}$로 $1$, $-1$이고 $M_t = X_1 + \cdots + X_t$라 합시다. [[finite-martingale|유한 시각의 마팅게일]]의 (7)에 의해 마팅게일입니다. $M_t = 1$인 첫 시각에 멈추고, 그런 시각이 없으면 $3$에 멈춥니다. (1)의 (iii)에서 $E_t = \{M_t = 1\}$로 둔 멈춤 시각입니다.

| 앞의 결과 | 확률 | $\tau$ | $M_\tau$ |
|---|---|---|---|
| $1$ | $1/2$ | $1$ | $1$ |
| $-1, 1, 1$ | $1/8$ | $3$ | $1$ |
| $-1, 1, -1$ | $1/8$ | $3$ | $-1$ |
| $-1, -1, 1$ | $1/8$ | $3$ | $-1$ |
| $-1, -1, -1$ | $1/8$ | $3$ | $-3$ |

$\mathbb{E}(M_\tau) = \tfrac{1}{2} + \tfrac{1}{8}(1 - 1 - 1 - 3) = 0 = \mathbb{E}(M_0)$입니다. $1$을 따고 끝날 확률은 $\tfrac{5}{8}$이지만, 그만큼 크게 잃는 경우가 남습니다.
:::

:::example[두 배로 걸다가 이기거나 $N$판을 지면 멈추기]
이길 확률이 판마다 $\tfrac{1}{2}$인 서로 독립인 내기에서 $s$번째 판에 $2^{s-1}$을 걸고, 처음 이기면 그만두며, $N$판을 모두 져도 그만둡니다($N \ge 1$). $k$번째 판에서 처음 이기면 수익은 $2^{k-1} - (1 + 2 + \cdots + 2^{k-2}) = 1$이고, 모두 지면 $-(1 + 2 + \cdots + 2^{N-1}) = 1 - 2^N$입니다. 모두 질 확률은 $2^{-N}$이므로 기댓값은
$$
(1 - 2^{-N}) \cdot 1 + 2^{-N}(1 - 2^N) = 0
$$
이고, (3)의 (i)이 말하는 대로입니다. $N = 6$이면 확률 $\tfrac{63}{64}$로 $1$을 따고 확률 $\tfrac{1}{64}$로 $63$을 잃습니다.
:::

:::counterexample[유계가 아닌 멈춤 시각]
이산 확률공간 하나 위에서 앞 예의 $N$을 없앱니다. $\Omega = \mathbb{N}$이고 $k \in \mathbb{N}$에서 $m(k) = 2^{-k}$이라 합시다. [[geometric-series|등비급수]]의 합에 의해 이것은 이산 확률공간입니다. 결과 $k$는 "$k$번째 판에서 처음 이긴다"로 읽습니다. $0$ 이상인 모든 정수 $t$에서
$$
M_t(k) = \begin{cases} 1 & (k \le t) \\ 1 - 2^t & (k > t) \end{cases}
$$
로 두고 $Z_t = M_t$로 둡니다. $M_0 = 0$입니다.

모든 $N$에서 $M_0, \dots, M_N$은 마팅게일입니다. $M_t$는 값이 유한 개이므로 유계이고 기댓값이 있습니다. 시각 $t$까지의 역사는 $k \le t$이면 $k$를 알려 주고, $k > t$이면 그 사실만 알려 줍니다($1 - 2^s$은 $1$이 아니므로 $Z_s(k) = 1$인 것은 정확히 $k \le s$일 때입니다). $k \le t$인 역사에서는 $M_{t+1} = M_t = 1$입니다. $A = \{k : k > t\}$인 역사에서는 $P(A) = 2^{-t}$이고 $P(\{t + 1\}) = 2^{-t-1}$이므로
$$
\begin{aligned}
&\mathbb{E}(M_{t+1}\,\chi_A) \\
&\quad = 2^{-t-1} + 2^{-t-1}(1 - 2^{t+1}) \\
&\quad = 2^{-t} - 1 \\
&\quad = 2^{-t}(1 - 2^t) = \mathbb{E}(M_t\,\chi_A)
\end{aligned}
$$
입니다.

$\tau(k) = k$라 합시다. $t \ge 1$에서 $\{\tau = t\} = \{t\}$는 시각 $t$까지의 역사로 알 수 있고 $\{\tau = 0\} = \emptyset$이므로, $\tau$는 유계라는 것만 빼고 멈춤 시각의 조건을 모두 만족합니다. 그런데 모든 $k$에서 $M_{\tau(k)}(k) = 1$이므로 $\mathbb{E}(M_\tau) = 1$이고 $\mathbb{E}(M_0) = 0$입니다. $\min\{\tau, N\}$은 멈춤 시각이고, 모든 $N$에서 $\mathbb{E}(M_{\min\{\tau, N\}}) = 0$입니다.
:::

:::counterexample[앞일을 보고 멈추기]
$N = 1$이고 $X$가 확률 $\tfrac{1}{2}$로 $1$, $-1$, $Z_0 = 0$, $Z_1 = X$, $M_0 = 0$, $M_1 = X$라 합시다. $X = 1$이면 $\sigma = 1$, $X = -1$이면 $\sigma = 0$으로 두면 $M_\sigma = \max\{X, 0\}$이고 $\mathbb{E}(M_\sigma) = \tfrac{1}{2}$입니다. $\{\sigma = 0\} = \{X = -1\}$은 시각 $0$까지로 정해지지 않으므로 $\sigma$는 멈춤 시각이 아닙니다.
:::

## 확인 질문

:::check[$\tau$가 멈춤 시각이고 $N \ge 1$이면 $\min\{\tau + 1, N\}$과 $\max\{\tau - 1, 0\}$도 멈춤 시각인가?]
앞의 것은 그렇습니다. $t < N$이면 $\{\min\{\tau + 1, N\} \le t\}$는 $t = 0$일 때 $\emptyset$이고 $t \ge 1$일 때 $\{\tau \le t - 1\}$이어서 시각 $t$까지로 정해지고, $t = N$이면 $\Omega$입니다. 뒤의 것은 멈춤 시각이 아닐 수 있습니다. $X$가 확률 $\tfrac{1}{2}$로 $1$, $-1$이고 $N = 2$, $Z_0 = 0$, $Z_1 = Z_2 = X$라 하고, $X = 1$이면 $\tau = 1$, $X = -1$이면 $\tau = 2$라 합시다. $\tau$는 멈춤 시각이지만 $\{\max\{\tau - 1, 0\} = 0\} = \{X = 1\}$은 시각 $0$까지로 정해지지 않습니다.
:::

:::check[하방 마팅게일을 멈춘 값의 기댓값은 언제나 마지막 값의 기댓값과 같은가?]
아닙니다. $N = 1$이고 $M_0 = 0$, $M_1 = 1$(상수)이면 하방 마팅게일이고, $\tau = 0$에서 $\mathbb{E}(M_\tau) = 0 < 1 = \mathbb{E}(M_1)$입니다. (3)의 (ii)가 말하는 것은 $\mathbb{E}(M_0)$과 $\mathbb{E}(M_N)$ 사이에 있다는 것까지입니다.
:::
