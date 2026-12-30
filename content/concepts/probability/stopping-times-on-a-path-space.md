---
title: 경로 공간 위의 멈춤 시각과 선택적 멈춤
title_en: Stopping Times on a Path Space and Optional Stopping
aliases: [무한 시각의 멈춤 시각, 선택적 멈춤 정리, 멈춘 과정, 처음 닿는 시각, 기다리는 시간의 평균, 상방 마팅게일의 최대 부등식, optional stopping theorem, stopped process, hitting time, maximal inequality for nonnegative supermartingales]
kind: theorem
field: probability
msc: ["60G40", "60G42"]
level: undergrad
summary: "끝내 오지 않을 수도 있는 멈춤 시각을 경로 공간 위에 정하고, 멈춘 뒤의 마팅게일의 평균이 처음의 평균과 같아지는 조건 세 가지를 증명한다. 0 이상인 상방 마팅게일에서는 조건 없이 부등식이 성립하고, 여기서 언젠가 큰 값에 이를 확률의 상계를 얻는다."
requires: [path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, almost-sure-limits-and-expectations, independent-coordinates-and-transfer, martingale-on-a-path-space, finite-martingale, optional-stopping-theorem, indicator-function, well-ordering-principle]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 1절, Definition 1.8, Proposition 1.10 (p.97), 2절, Proposition 2.9 (p.103), Corollary 2.11, Exercise 2.12 (p.104)"
    checked: original
    note: "Proposition 1.10 은 멈춤 시각의 성질을 모은 것이고 (1)과 겹친다. Proposition 2.9 는 멈춘 과정이 마팅게일(하방, 상방)이라는 것이고 (2)에 해당한다. (3)의 세 조건은 Exercise 2.12 의 세 경우에 해당한다. 출처는 상방 마팅게일의 부등식을 연습문제로 두고 증명을 적지 않는다. 이 항목은 (b)를 X 대신 멈춘 과정이 유계인 것으로, (c)를 증분이 유계인 것 대신 증분의 평균이 유계인 것으로 약하게 했다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.4절, Definition 2.4.1 과 그 뒤의 이산 시각의 정의 (p.30), Theorem 2.4.3 (p.31), Theorem 2.4.5 (p.32), Example 2.4.6 (p.32–33), Example 2.4.7 (p.33)"
    checked: original
    note: "값이 무한일 수 있는 멈춤 시각의 정의와 멈춘 과정, 선택적 멈춤을 적고 두 정리의 증명은 생략한다. Theorem 2.4.5 의 조건은 균등적분가능성이고, 이 항목의 조건과 다르다. 예시 '두 벽 사이의 걷기'는 Example 2.4.6 과 같은 걷기이다. 반례 '거의 확실히 멈추지만 등식이 깨지는 0 이상인 마팅게일'은 Example 2.4.7 의 마팅게일과 그것이 처음 0 이 되는 시각이다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/04-more-random-walks.Rmd:509 (Stopping times), source/04-more-random-walks.Rmd:735, source/04-more-random-walks.Rmd:826, source/04-more-random-walks.Rmd:884"
    checked: original
    note: "멈춤 시각을 정하고, 정해진 시간 안에서 최댓값에 처음 이르는 시각이 멈춤 시각이 아님을 보인다. 확인 질문 '처음 $10$번 가운데 마지막으로 앞면이 나온 시각(없으면 $0$)은 멈춤 시각인가?'가 같은 발상이다. 826행의 도박꾼의 파산은 예시 '두 벽 사이의 걷기'와, 884행의 1 에 처음 닿는 시각의 평균이 무한하다는 문제는 반례 '하나를 딸 때까지 계속하기'와 같은 대상이다. 출처는 뒤의 둘을 왈드 등식으로 푼다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.1절, Example 10.7 Heads or Tails (p.372–374)"
    checked: original
    note: "동전 내기에서 처음으로 1 만큼 앞서는 시각의 분포를 생성함수로 구한다. 반례 '하나를 딸 때까지 계속하기'는 p = 1/2 인 경우와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$S$, $\Omega = S^{\mathbb{Z}_{\ge 0}}$, $\mathcal{C}$, $P$, 좌표 $X_0, X_1, \dots$와 마팅게일, 하방 마팅게일, 상방 마팅게일은 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 것이고, $F$로 정해지는 집합은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 거의 확실히와 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $\infty$는 모든 정수보다 크다고 한다. $m$, $n$, $N$은 $0$ 이상인 정수이다.

**멈춤 시각.** 함수 $\tau : \Omega \to \mathbb{Z}_{\ge 0} \cup \{\infty\}$가 모든 $n$에서 "$\{\tau = n\}$은 $\{0, \dots, n\}$으로 정해지는 집합이다"를 만족하면 $\tau$를 **멈춤 시각**(stopping time)이라 한다. $\tau(x) = \infty$는 경로 $x$에서 끝내 멈추지 않는다는 뜻이다.

**멈춘 값과 멈춘 과정.** $(M_n)_{n \ge 0}$이 $M_n : \Omega \to \mathbb{R}$의 열일 때, $\tau(x) < \infty$이면 $M_\tau(x) = M_{\tau(x)}(x)$, $\tau(x) = \infty$이면 $M_\tau(x) = 0$으로 정한다. $x$에서의 값이 $M_{\min\{\tau(x), n\}}(x)$인 함수를 $M_{\min\{\tau, n\}}$으로 쓰고, 열 $(M_{\min\{\tau, n\}})_{n \ge 0}$을 $\tau$에서 **멈춘 과정**(stopped process)이라 한다.

**멈춤 시각의 평균.** $[0, \infty]$의 원소
$$
\mathbb{E}(\tau) = \sum_{n=0}^{\infty} P(\tau > n)
$$
을 $\tau$의 평균이라 한다.

다음이 성립한다. $\tau$, $\sigma$는 멈춤 시각이다.

1. (멈춤 시각의 성질)
   - (i) 함수 $\tau : \Omega \to \mathbb{Z}_{\ge 0} \cup \{\infty\}$가 멈춤 시각인 것은 정확히 모든 $n$에서 $\{\tau \le n\}$이 $\{0, \dots, n\}$으로 정해지는 집합일 때이다. 이때 $\{\tau > n\}$도 그렇다. $\{\tau < \infty\}$의 확률이 정해지고 $P(\tau < \infty) = \lim_{n \to \infty} P(\tau \le n)$이다.
   - (ii) 상수함수, $\min\{\tau, \sigma\}$, $\max\{\tau, \sigma\}$는 멈춤 시각이다. $n$마다 $\{0, \dots, n\}$으로 정해지는 집합 $E_n$이 정해져 있을 때, $x \in E_n$인 가장 작은 $n$(없으면 $\infty$)을 $\tau(x)$로 정하면 $\tau$는 멈춤 시각이다.
   - (iii) (유한 시각과의 관계) $\min\{\tau(x), N\} = \tau_N(x|_{\{0, \dots, N\}})$인 함수 $\tau_N$이 있고, $\tau_N$은 이산 확률공간 $S^{\{0, \dots, N\}}$에서 좌표들을 역사의 자료로 하는 [[optional-stopping-theorem|선택적 멈춤 정리]]의 멈춤 시각이다.
   - (iv) (평균의 뜻) $\sum_{k=0}^{n-1} P(\tau > k) = \mathbb{E}(\min\{\tau, n\})$이므로 $\mathbb{E}(\tau) = \lim_{n \to \infty} \mathbb{E}(\min\{\tau, n\})$이다. $\mathbb{E}(\tau) < \infty$이면 거의 확실히 $\tau < \infty$이고, $\tau < \infty$이면 $\tau$, 아니면 $0$인 함수는 적분가능하며 그 기댓값은 $\mathbb{E}(\tau)$이다.
2. (멈춘 과정) $(M_n)$이 마팅게일이면 $(M_{\min\{\tau, n\}})_{n \ge 0}$도 마팅게일이고, 모든 $n$에서 $\mathbb{E}(M_{\min\{\tau, n\}}) = \mathbb{E}(M_0)$이다. $(M_n)$이 하방 마팅게일이면 멈춘 과정도 하방 마팅게일이고 $\mathbb{E}(M_0) \le \mathbb{E}(M_{\min\{\tau, n\}}) \le \mathbb{E}(M_n)$이다. 상방 마팅게일에서는 부등호의 방향이 바뀐다.
3. (선택적 멈춤) $(M_n)$이 마팅게일이고 다음 가운데 하나가 성립하면, $M_\tau$는 적분가능하고 $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$이다.
   - (a) 모든 $x$에서 $\tau(x) \le N$인 정수 $N$이 있다.
   - (b) 거의 확실히 $\tau < \infty$이고, 실수 $K$가 있어 거의 확실히 모든 $n$에서 $|M_{\min\{\tau, n\}}| \le K$이다.
   - (c) $\mathbb{E}(\tau) < \infty$이고, 실수 $c$가 있어 모든 $n$에서 $\mathbb{E}\bigl(|M_{n+1} - M_n|\,\chi_{\{\tau > n\}}\bigr) \le c\,P(\tau > n)$이다. 모든 $n$에서 $|M_{n+1} - M_n| \le c$이면 이 부등식이 성립한다.

   같은 조건 아래에서 $(M_n)$이 하방 마팅게일이면 $\mathbb{E}(M_\tau) \ge \mathbb{E}(M_0)$, 상방 마팅게일이면 $\mathbb{E}(M_\tau) \le \mathbb{E}(M_0)$이다.
4. ($0$ 이상인 상방 마팅게일) $(M_n)$이 상방 마팅게일이고 모든 $M_n \ge 0$이면, 모든 멈춤 시각 $\tau$에서 $M_\tau$는 적분가능하고 $\mathbb{E}(M_\tau) \le \mathbb{E}(M_0)$이다.
5. (언젠가 큰 값에 이를 확률) (4)의 $(M_n)$과 양의 실수 $\lambda$에 대하여
   $$
   \begin{aligned}
   &P\bigl(\text{어떤 } n \text{에서 } M_n \ge \lambda\bigr) \\
   &\quad \le \frac{\mathbb{E}(M_0)}{\lambda}
   \end{aligned}
   $$
   이다.
:::

:::english
$S$, $\Omega = S^{\mathbb{Z}_{\ge 0}}$, $\mathcal{C}$, $P$, the coordinates $X_0, X_1, \dots$, and martingales, submartingales and supermartingales are as in the entry on martingales on a path space; sets determined by $F$ as in the entry on path space over countably many times; "almost surely" and events with determined probability as in the entry on events with determined probability. $\infty$ is taken to be greater than every integer. $m$, $n$, $N$ are nonnegative integers.

**Stopping time.** A function $\tau : \Omega \to \mathbb{Z}_{\ge 0} \cup \{\infty\}$ is a **stopping time** if for every $n$ the set $\{\tau = n\}$ is determined by $\{0, \dots, n\}$. $\tau(x) = \infty$ means that the path $x$ never stops.

**Stopped value and stopped process.** For a sequence $(M_n)_{n \ge 0}$ of functions $M_n : \Omega \to \mathbb{R}$, put $M_\tau(x) = M_{\tau(x)}(x)$ if $\tau(x) < \infty$ and $M_\tau(x) = 0$ if $\tau(x) = \infty$. The function whose value at $x$ is $M_{\min\{\tau(x), n\}}(x)$ is written $M_{\min\{\tau, n\}}$, and the sequence $(M_{\min\{\tau, n\}})_{n \ge 0}$ is called the **stopped process** at $\tau$.

**Mean of a stopping time.** The element
$$
\mathbb{E}(\tau) = \sum_{n=0}^{\infty} P(\tau > n)
$$
of $[0, \infty]$ is called the mean of $\tau$.

The following hold. $\tau$, $\sigma$ are stopping times.

1. (Properties of stopping times)
   - (i) A function $\tau : \Omega \to \mathbb{Z}_{\ge 0} \cup \{\infty\}$ is a stopping time exactly when $\{\tau \le n\}$ is determined by $\{0, \dots, n\}$ for every $n$. Then so is $\{\tau > n\}$. The probability of $\{\tau < \infty\}$ is determined and $P(\tau < \infty) = \lim_{n \to \infty} P(\tau \le n)$.
   - (ii) Constant functions, $\min\{\tau, \sigma\}$ and $\max\{\tau, \sigma\}$ are stopping times. If a set $E_n$ determined by $\{0, \dots, n\}$ is given for each $n$, and $\tau(x)$ is the least $n$ with $x \in E_n$ ($\infty$ if there is none), then $\tau$ is a stopping time.
   - (iii) (Relation to finite times) There is a function $\tau_N$ with $\min\{\tau(x), N\} = \tau_N(x|_{\{0, \dots, N\}})$, and $\tau_N$ is a stopping time in the sense of the optional stopping theorem on the discrete probability space $S^{\{0, \dots, N\}}$ with the coordinates as history data.
   - (iv) (Meaning of the mean) $\sum_{k=0}^{n-1} P(\tau > k) = \mathbb{E}(\min\{\tau, n\})$, so $\mathbb{E}(\tau) = \lim_{n \to \infty} \mathbb{E}(\min\{\tau, n\})$. If $\mathbb{E}(\tau) < \infty$, then almost surely $\tau < \infty$, and the function equal to $\tau$ where $\tau < \infty$ and to $0$ elsewhere is integrable with expectation $\mathbb{E}(\tau)$.
2. (Stopped process) If $(M_n)$ is a martingale, so is $(M_{\min\{\tau, n\}})_{n \ge 0}$, and $\mathbb{E}(M_{\min\{\tau, n\}}) = \mathbb{E}(M_0)$ for every $n$. If $(M_n)$ is a submartingale, so is the stopped process, and $\mathbb{E}(M_0) \le \mathbb{E}(M_{\min\{\tau, n\}}) \le \mathbb{E}(M_n)$. For supermartingales the inequalities are reversed.
3. (Optional stopping) If $(M_n)$ is a martingale and one of the following holds, then $M_\tau$ is integrable and $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$.
   - (a) There is an integer $N$ with $\tau(x) \le N$ for every $x$.
   - (b) Almost surely $\tau < \infty$, and there is a real number $K$ such that almost surely $|M_{\min\{\tau, n\}}| \le K$ for every $n$.
   - (c) $\mathbb{E}(\tau) < \infty$, and there is a real number $c$ with $\mathbb{E}\bigl(|M_{n+1} - M_n|\,\chi_{\{\tau > n\}}\bigr) \le c\,P(\tau > n)$ for every $n$. This inequality holds if $|M_{n+1} - M_n| \le c$ for every $n$.

   Under the same conditions, $\mathbb{E}(M_\tau) \ge \mathbb{E}(M_0)$ if $(M_n)$ is a submartingale, and $\mathbb{E}(M_\tau) \le \mathbb{E}(M_0)$ if it is a supermartingale.
4. (Nonnegative supermartingales) If $(M_n)$ is a supermartingale with every $M_n \ge 0$, then for every stopping time $\tau$ the function $M_\tau$ is integrable and $\mathbb{E}(M_\tau) \le \mathbb{E}(M_0)$.
5. (Probability of ever reaching a large value) For $(M_n)$ as in (4) and a positive real number $\lambda$,
   $$
   \begin{aligned}
   &P\bigl(M_n \ge \lambda \text{ for some } n\bigr) \\
   &\quad \le \frac{\mathbb{E}(M_0)}{\lambda}.
   \end{aligned}
   $$
:::

## 직관

멈춤 시각은 "지금 멈출지"를 지금까지 본 것만으로 정하는 규칙입니다. "처음으로 앞면이 나오면 멈춘다"는 멈춤 시각이고 "마지막 앞면에서 멈춘다"는 멈춤 시각이 아닙니다. 마지막인지는 앞으로의 일을 보아야 알기 때문입니다. 끝나는 시각 $N$을 미리 정한 [[optional-stopping-theorem|선택적 멈춤 정리]]에서는 멈춤 시각의 값이 언제나 $N$ 이하였습니다. 이제는 "돈을 딸 때까지 계속한다"처럼 언제 끝날지, 끝나기는 하는지 모르는 규칙도 다룹니다. 그래서 값 $\infty$를 허락합니다.

공정한 내기는 언제 멈추어도 공정할까요? 시각 $n$에서 억지로 끊은 $\min\{\tau, n\}$에서는 언제나 그렇습니다((2)). 문제는 $n$을 끝없이 키울 때 생깁니다. 공정한 걷기를 $1$에 닿을 때까지 계속하면 거의 확실히 언젠가 닿고, 멈춘 값은 $1$입니다. 그런데 처음 값은 $0$이었습니다. 끊은 시각마다 평균이 $0$이었던 것은 아직 $1$에 닿지 못한 드문 경로들이 아주 큰 빚을 지고 있어서입니다. 극한에서는 그 경로들의 확률이 $0$이 되면서 빚이 평균에서 사라집니다.

(3)의 세 조건은 빚이 이렇게 사라지지 못하게 하는 방법입니다. (a)는 멈추는 시각이, (b)는 멈출 때까지의 돈이 유계일 때이고, (c)는 한 번에 움직이는 양과 기다리는 시간의 평균이 유한할 때입니다. $0$ 이상인 상방 마팅게일에서는 빚을 질 수 없으므로 사라지는 것은 남은 돈뿐이고, 그래서 한쪽 부등식은 언제나 성립합니다((4)).

(5)는 [[doob-maximal-inequality|두브의 최대 부등식]]과 같은 생각을 끝이 없는 시각에 쓴 것입니다. 가진 돈이 $1$이고 불리하거나 공정한 내기만 하는 사람이 빚 없이 언젠가 $\lambda$를 가질 확률은 $1/\lambda$을 넘지 못합니다.

$\mathbb{E}(\tau)$를 꼬리의 확률의 합으로 정한 것은 $\tau$가 $\infty$일 수도 있어 곧바로 기댓값을 쓸 수 없기 때문입니다. 자연수 값의 확률변수에서 평균이 꼬리의 합과 같았던 것과 맞습니다.

## 증명

:::idea
멈춘 과정은 "아직 멈추지 않았으면 $1$, 멈추었으면 $0$"을 판돈으로 건 내기이다. 이것으로 (2)가 나온다. $\tau(x) < \infty$이면 $M_{\min\{\tau, n\}}(x)$는 언젠가부터 $M_\tau(x)$로 멈추어 있으므로, (3)은 극한과 기댓값을 바꾸는 문제이다. (b)에서는 유계 수렴, (c)에서는 지배 수렴을 쓴다. (4)에서는 끊은 시각까지 멈춘 경로만 남긴 열이 늘어난다는 것을 쓴다.
:::

:::hint
$\{\tau \ge s\} = \{\tau > s - 1\}$은 시각 $s - 1$까지로 정해진다. $M_{\min\{\tau, n\}} = M_0 + \sum_{s=1}^{n} \chi_{\{\tau \ge s\}}(M_s - M_{s-1})$이다.
:::

:::hint
(c)에서 $|M_{\min\{\tau, n\}}|$은 모든 $n$에서 $|M_0| + \sum_{k=0}^{\infty} |M_{k+1} - M_k|\,\chi_{\{\tau > k\}}$ 이하이다. 이 합의 기댓값을 항마다 셈한다.
:::

:::proof
[[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[events-with-determined-probability|확률이 정해지는 사건]], [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]], [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 번호를 차례로 "기댓값의 (n)", "사건의 (n)", "극한의 (n)", "마팅게일의 (n)"으로 인용한다. $\{0, \dots, n\}$으로 정해지는 집합들은 여집합과 유한 번의 합집합, 교집합에 닫혀 있고, $m \le n$이면 $\{0, \dots, m\}$으로 정해지는 집합은 $\{0, \dots, n\}$으로도 정해진다([[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 (1)).

**(1)** (i) $\{\tau \le n\}$은 $\{\tau = k\}$($k \le n$)들의 합집합이고, $\{\tau = n\}$은 $n = 0$이면 $\{\tau \le 0\}$, $n \ge 1$이면 $\{\tau \le n\} - \{\tau \le n-1\}$이다. $\{\tau > n\}$은 $\{\tau \le n\}$의 여집합이다. $\{\tau < \infty\}$는 늘어나는 집합 $\{\tau \le n\} \in \mathcal{C}$들의 합집합이므로 사건의 (3)의 (ii)를 쓴다.

(ii) 상수함수에서는 $\{\tau = n\}$이 $\emptyset$이거나 $\Omega$이다. $\{\min\{\tau, \sigma\} \le n\} = \{\tau \le n\} \cup \{\sigma \le n\}$, $\{\max\{\tau, \sigma\} \le n\} = \{\tau \le n\} \cap \{\sigma \le n\}$이고, 마지막 $\tau$에서는 $\{\tau \le n\} = E_0 \cup \dots \cup E_n$이다. (i)의 판정을 쓴다.

(iii) $n < N$이면 $\{\min\{\tau, N\} = n\} = \{\tau = n\}$이고 $\{\min\{\tau, N\} = N\} = \{\tau > N - 1\}$($N = 0$이면 $\Omega$)이다. 모두 $\{0, \dots, N\}$으로 정해지는 집합이므로 $\min\{\tau, N\}$은 $\{0, \dots, N\}$의 함수이고 $\tau_N$이 있다. $n < N$이면 $\{\tau = n\}$이 $\{0, \dots, n\}$으로 정해지므로 $\{\tau_N = n\}$은 시각 $n$까지로 정해지는 사건이고, $\{\tau_N = N\}$은 $S^{\{0, \dots, N\}}$의 다른 모든 부분집합처럼 시각 $N$까지로 정해진다.

(iv) $\min\{\tau, n\} = \sum_{k=0}^{n-1} \chi_{\{\tau > k\}}$의 기댓값을 셈하면 첫 등식이다. $\mathbb{E}(\tau) < \infty$이면 $P(\tau > n)$은 $0$으로 수렴하고 $P(\tau < \infty) = 1$이다. $\min\{\tau, n\}$은 $n$이 커질 때 줄지 않고 기댓값이 $\mathbb{E}(\tau)$ 이하이며, $\tau(x) < \infty$인 모든 $x$에서 $\tau(x)$로 수렴한다. 극한의 (3)을 쓴다.

**(2)** 자연수 $s$에 대하여 $B_s = \chi_{\{\tau \ge s\}}$로 두자. $\{\tau \ge s\} = \{\tau > s-1\}$이므로 $B_s$는 $\{0, \dots, s-1\}$의 함수이고 값이 $0$이나 $1$이다. $s \le \min\{\tau(x), n\}$인 $s$에서만 $B_s(x) = 1$이므로
$$
\begin{aligned}
&M_{\min\{\tau, n\}} \\
&\quad = M_0 + \sum_{s=1}^{n} B_s\,(M_s - M_{s-1})
\end{aligned}
$$
이다. 마팅게일의 (3)의 (ii)에 의해 멈춘 과정은 마팅게일(하방, 상방 마팅게일)이고, 마팅게일의 (2)에서 $\mathbb{E}(M_0)$과의 비교를 얻는다($M_{\min\{\tau, 0\}} = M_0$). 하방 마팅게일이면
$$
\begin{aligned}
&\mathbb{E}(M_n) - \mathbb{E}(M_{\min\{\tau, n\}}) \\
&\quad = \sum_{s=1}^{n} \mathbb{E}\bigl((1 - B_s)(M_s - M_{s-1})\bigr)
\end{aligned}
$$
이고, $1 - B_s$는 $0$ 이상이고 유계인 $\{0, \dots, s-1\}$의 함수이므로 마팅게일의 (2)에 의해 각 항이 $0$ 이상이다. 상방 마팅게일은 $(-M_n)$에 이것을 쓴 것이다.

**(3)** $Y_n = M_{\min\{\tau, n\}}$으로 쓰자. $Y_n$은 적분가능한 유한 시각의 함수이므로 표준 급수 표현들이 $(Y_n)$의 급수 표현의 족이다. $\tau(x) < \infty$이면 $n \ge \tau(x)$인 모든 $n$에서 $Y_n(x) = M_\tau(x)$이다.

(a) $Y_N = M_\tau$이므로 (2)이다. (b) 거의 확실히 $Y_n \to M_\tau$이고 $|Y_n| \le K$이므로 극한의 (5)의 (ii)에 의해 $M_\tau$는 적분가능하고 $\mathbb{E}(M_\tau) = \lim_{n \to \infty} \mathbb{E}(Y_n)$이다. (2)를 쓴다.

(c) (1)의 (iv)에 의해 거의 확실히 $\tau < \infty$이고 $Y_n \to M_\tau$이다. $D_0 = |M_0|$, 자연수 $k$에 대하여 $D_k = |M_k - M_{k-1}|\,\chi_{\{\tau > k-1\}}$로 두자. 이들은 적분가능한 유한 시각의 함수이므로 표준 급수 표현들의 족이 있고
$$
\sum_{k=0}^{\infty} \mathbb{E}(D_k) \le \mathbb{E}(|M_0|) + c\,\mathbb{E}(\tau) < \infty
$$
이다. 합 $\sum_{k=0}^{\infty} D_k(x)$가 유한하면 그 값, 아니면 $0$을 $Z(x)$로 두면, 기댓값의 (5)의 (iii)에 의해 합은 거의 확실히 유한하고 $Z$는 적분가능하다. (2)의 증명의 식에 의해 $|Y_n| \le \sum_{k=0}^{n} D_k$이므로 거의 확실히 모든 $n$에서 $|Y_n| \le Z$이다. 극한의 (5)의 (i)에 의해 $M_\tau$는 적분가능하고 $\mathbb{E}(M_\tau) = \lim_{n \to \infty} \mathbb{E}(Y_n)$이며, (2)를 쓴다. $|M_{n+1} - M_n| \le c$이면 $|M_{n+1} - M_n|\,\chi_{\{\tau > n\}} \le c\,\chi_{\{\tau > n\}}$이다.

하방, 상방 마팅게일에서도 $\mathbb{E}(M_\tau) = \lim_{n \to \infty} \mathbb{E}(Y_n)$까지는 같고, (2)의 부등식이 극한에서 남는다.

**(4)** $W_n = M_\tau\,\chi_{\{\tau \le n\}} = \sum_{k=0}^{n} M_k\,\chi_{\{\tau = k\}}$로 두자. $W_n$은 적분가능한 $\{0, \dots, n\}$의 함수이고, $M_k \ge 0$이므로 $0 \le W_n \le W_{n+1}$이다. $\tau(x) \le n$이면 $W_n(x) = M_{\min\{\tau, n\}}(x)$이고 아니면 $W_n(x) = 0 \le M_{\min\{\tau, n\}}(x)$이므로, (2)에 의해 $\mathbb{E}(W_n) \le \mathbb{E}(M_{\min\{\tau, n\}}) \le \mathbb{E}(M_0)$이다. 모든 $x$에서 $W_n(x) \to M_\tau(x)$이므로($\tau(x) = \infty$이면 모두 $0$이다) 극한의 (3)에 의해 $M_\tau$는 적분가능하고 $\mathbb{E}(M_\tau) = \lim_{n \to \infty} \mathbb{E}(W_n) \le \mathbb{E}(M_0)$이다.

**(5)** $E_n = \{M_n \ge \lambda\}$로 두고 (1)의 (ii)의 처음 일어나는 시각을 $\tau$라 하자. 부등식의 왼쪽은 $P(\tau < \infty)$이고 이 확률은 (1)의 (i)에 의해 정해진다. $\tau(x) < \infty$이면 $M_\tau(x) \ge \lambda$이고 $\tau(x) = \infty$이면 $M_\tau(x) = 0$이므로 $\lambda\,\chi_{\{\tau < \infty\}} \le M_\tau$이다. 기댓값을 비교하고 (4)를 쓴다.
:::

## 예시와 반례

:::example[두 벽 사이의 걷기]
$S = \{1, -1\}$이고 좌표가 서로 독립이며 모든 자연수 $t$에서 $P(X_t = 1) = P(X_t = -1) = \tfrac{1}{2}$이라 하자([[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)). $S_n = X_1 + \dots + X_n$은 마팅게일이고, 바로 셈하면 $S_n^2 - n$도 마팅게일이다. 자연수 $a$, $b$에 대하여 $\sigma$를 $S_n \in \{-a, b\}$인 가장 작은 $n$이라 하자. 멈춘 과정의 값은 $-a$와 $b$ 사이에 있다. (2)를 $S_n^2 - n$에 쓰면 $\mathbb{E}(\min\{\sigma, n\}) = \mathbb{E}(S_{\min\{\sigma, n\}}^2) \le a^2 + b^2$이므로 $\mathbb{E}(\sigma) < \infty$이고 거의 확실히 $\sigma < \infty$이다. (3)의 (b)에 의해 $\mathbb{E}(S_\sigma) = 0$이다. $b$에 먼저 닿을 확률을 $w$라 하면 $bw - a(1 - w) = 0$이므로 $w = \tfrac{a}{a + b}$이다. 거의 확실히 $S_{\min\{\sigma, n\}}^2 \to S_\sigma^2$이고 이 열은 유계이므로 $\mathbb{E}(\sigma) = \mathbb{E}(S_\sigma^2) = b^2 w + a^2(1 - w) = ab$이다.
:::

:::counterexample[하나를 딸 때까지 계속하기]
위의 걷기에서 $\tau$를 $S_n = 1$인 가장 작은 $n$이라 하자. 자연수 $a$에 대하여 $b = 1$인 위의 $\sigma$를 보면 $P(\tau < \infty) \ge P(S_\sigma = 1) = \tfrac{a}{a + 1}$이다. $a$는 아무 자연수여도 되므로 $P(\tau < \infty) = 1$이다. 거의 확실히 $S_\tau = 1$이므로 $\mathbb{E}(S_\tau) = 1$인데 $\mathbb{E}(S_0) = 0$이다. (3)의 결론이 성립하지 않으므로 세 조건은 모두 거짓이다. $|S_{n+1} - S_n| = 1$이므로 (c)가 거짓인 까닭은 $\mathbb{E}(\tau) = \infty$이다. 하나를 따는 일은 거의 확실히 일어나지만 기다리는 시간의 평균은 유한하지 않다.
:::

:::counterexample[거의 확실히 멈추지만 등식이 깨지는 0 이상인 마팅게일]
같은 동전에서 $M_0 = 1$이고, 처음 $n$번이 모두 앞면이면 $M_n = 2^n$, 아니면 $M_n = 0$이라 하자. $\tau$를 처음 뒷면이 나온 시각이라 하면 $P(\tau > n) = (\tfrac{1}{2})^n$이고 $\mathbb{E}(\tau) = 2$이다. 거의 확실히 $\tau < \infty$이고 $M_\tau = 0$이므로 $\mathbb{E}(M_\tau) = 0 < 1 = \mathbb{E}(M_0)$이다. (4)의 부등식은 등식이 아닐 수 있다. (c)에서 $\mathbb{E}(\tau) < \infty$는 성립하지만 $\mathbb{E}\bigl(|M_{n+1} - M_n|\,\chi_{\{\tau > n\}}\bigr) = 2^n P(\tau > n)$이므로 증분의 조건이 거짓이다.
:::

:::example[큰 돈을 딸 확률의 상계가 맞아떨어지는 경우]
바로 앞의 $(M_n)$에서 $\lambda = 2^k$($k$는 자연수)이면, 어떤 $n$에서 $M_n \ge 2^k$인 것은 처음 $k$번이 모두 앞면인 것이고 그 확률은 $(\tfrac{1}{2})^k$이다. (5)의 상계 $\mathbb{E}(M_0)/\lambda$와 같다.
:::

## 확인 질문

:::check[처음 $10$번 가운데 마지막으로 앞면이 나온 시각(없으면 $0$)은 멈춤 시각인가?]
아니다. 이 시각을 $\sigma$라 하면 $\{\sigma = 1\}$은 $X_1$이 앞면이고 $X_2, \dots, X_{10}$이 모두 뒷면이라는 사건이다. 첫째가 앞면인 두 경로가 둘째에서 갈릴 수 있으므로 이 사건은 $\{0, 1\}$로 정해지는 집합이 아니다.
:::

:::check[$\tau$가 언제나 $1$ 이상인 멈춤 시각일 때 $\tau + 1$과 $\tau - 1$은 멈춤 시각인가?]
$\{\tau + 1 = n\} = \{\tau = n - 1\}$은 $\{0, \dots, n - 1\}$로 정해지므로 $\tau + 1$은 멈춤 시각이다. $\{\tau - 1 = n\} = \{\tau = n + 1\}$은 $\{0, \dots, n + 1\}$로 정해진다고만 말할 수 있다. 처음 앞면이 나온 시각의 바로 앞 시각은 다음 결과를 미리 보아야 알 수 있고 멈춤 시각이 아니다.
:::
