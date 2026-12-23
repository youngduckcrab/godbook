---
title: 단순 걷기가 처음 0 으로 돌아오는 시각
title_en: First Return of the Simple Walk to 0
aliases: [첫 귀환, 처음 0 으로 돌아올 확률, 0 으로 돌아오지 않을 확률, 0 에 있는 횟수의 기댓값, first return to the origin, renewal equation for simple walk, number of equalizations]
kind: theorem
field: probability
msc: ["60G50", "60C05", "05A19"]
level: undergrad
summary: 정수 위의 단순 걷기가 처음 0 으로 돌아오는 시각이 2m 일 확률을 구한다. 2m 걸음 동안 0 으로 돌아오지 않을 확률은 시각 2m 에 0 에 있을 확률과 같고, 그래서 돌아온 적이 있을 확률은 걸음 수를 늘리면 1 로 가지만 기다리는 시간의 기댓값은 한없이 커진다.
requires: [simple-walk-on-integers, finite-sums-in-a-ring, expectation, walk-reflection-principle, properties-of-probability, expectation-by-indicators, mathematical-induction, sum-over-a-finite-set, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1 Random Walks in Euclidean Space, 소절 Returns and First Returns 와 Theorem 12.2 p.473 (23829–23855줄), Theorem 12.3 p.474–475 (23865–23951줄), Example 12.1 p.475–476 (23959–24009줄), Example 12.3 p.479–481 (24179–24299줄), Exercises 의 2, 3, 7, 8 p.481–483 (24320–24342, 24383–24397줄)"
    checked: original
    note: "(1)의 u_{2m}/(2m − 1) 꼴이 Theorem 12.3 이고, 차의 꼴은 연습문제 2 의 (a)이다. 출처는 (3)의 등식(Theorem 12.2)을 먼저 보이고 생성함수로 (1)을 얻는다. 이 항목은 (1)을 걷기의 반사 원리의 처음 닿는 시각으로 바로 얻는다. 출처의 Theorem 12.2 는 f_0 = 0 으로 두고 f_0 u_{2n} 도 합에 넣어 적는다. (2)의 (i)은 연습문제 7 (연습문제 2 의 (d)에도 있다), (ii)는 연습문제 8 이고, 출처의 힌트도 첫 걸음을 떼어 높이 1 위에 머무는 경로로 옮긴다. (4)는 연습문제 2 의 (b), (c)이다. 출처는 (c)를 무한급수의 합이 1 이라는 말로 적는다. Example 12.1 은 n 걸음 안에 돌아올 확률의 극한으로 언젠가 돌아올 확률을 정하고 그 값이 1 임을 생성함수로 보인다. 길이 n 인 경로의 유한한 표본공간만 쓰는 것이 (4)와 같다. (5)는 Example 12.3 이 생성함수로 구하는 g_{2m} 에 시각 0 의 한 번을 더한 것이다. 출처의 식에서 g_{2m}/2^{2m} = 2(m + 1)u_{2m+2} − 1 이고, 2(m + 1)u_{2m+2} = (2m + 1)u_{2m} 이므로 같은 값이다."
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.3.1 Recurrence is equivalent to an infinite expected number of returns (p.93–94), 2.3.2 Simple random walk in one dimension 과 Exercise 2.3.3, 2.3.4 (p.94–95)"
    checked: original
    note: "2.3.1절은 원점에 있는 횟수의 기댓값이 u_n 의 합임을 보이고, (5)의 왼쪽이 이것을 2m 걸음까지 자른 것이다. 2.3.2절은 그 합이 발산하므로 한 차원의 걷기가 확률 1 로 돌아온다고 맺는다. Exercise 2.3.4 는 0 으로 돌아오는 시각의 기댓값이 무한함을 보이게 하고, (6)이 그것을 유한한 걸음 수로 적은 것이다. Exercise 2.3.3 은 오른쪽 걸음의 확률이 1/2 보다 큰 걷기가 돌아오지 않을 수 있음을 0 에 닿을 확률의 식으로 보이게 하고, 반례 '오른쪽 걸음의 확률이 3/4 인 걷기의 돌아올 확률'은 같은 걷기를 경로의 개수로 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathsf{W}_n$, 위치 $s_t(\omega)$, 확률 $P_n$, $u_{2m} = P_{2m}(s_{2m} = 0)$은 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 것이다. 합의 기호 $\sum_{k=r}^{s}$는 덧셈군 $(\mathbb{R}, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이고, 기댓값은 [[expectation|기댓값]]의 것이다.

**처음 돌아오는 시각.** $n$이 $0$ 이상인 정수이고 $\omega \in \mathsf{W}_n$이라 하자. $1 \le t \le n$이고 $s_t(\omega) = 0$인 정수 $t$가 있으면 그 가운데 가장 작은 것을 $\omega$가 **처음 $0$으로 돌아오는 시각**이라 한다. 이 시각은 짝수이다. 자연수 $m$에 대하여, 처음 $0$으로 돌아오는 시각이 $2m$인 $\omega \in \mathsf{W}_{2m}$ 전체의 사건의 확률을 $f_{2m}$으로 쓴다. $n \ge 2m$이면 $\mathsf{W}_n$에서 처음 $0$으로 돌아오는 시각이 $2m$일 확률도 $f_{2m}$이다.

다음이 성립한다. 아래에서 $m$은 자연수이다.

1. (처음 돌아오는 시각의 분포)
   $$
   f_{2m} = \frac{u_{2m}}{2m - 1} = u_{2m-2} - u_{2m}
   $$
   이다.
2. (돌아오지 않을 확률) $\mathsf{W}_{2m}$에서 다음 두 사건의 확률은 둘 다 $u_{2m}$이다. $m = 0$이어도 그렇고, 이때 세 수는 모두 $1$이다.
   - (i) $1 \le t \le 2m$인 모든 정수 $t$에서 $s_t \ne 0$이다.
   - (ii) $0 \le t \le 2m$인 모든 정수 $t$에서 $s_t \ge 0$이다.
3. (갱신 등식)
   $$
   u_{2m} = \sum_{j=1}^{m} f_{2j}\,u_{2m-2j}
   $$
   이다.
4. ($2m$걸음 안에 돌아올 확률) $2m$걸음 안에 $0$으로 돌아올 확률은 $f_2 + f_4 + \cdots + f_{2m} = 1 - u_{2m}$이고, $\lim_{m \to \infty}(1 - u_{2m}) = 1$이다.
5. ($0$에 있는 횟수) $\omega \in \mathsf{W}_{2m}$에서의 값이 $0 \le t \le 2m$이고 $s_t(\omega) = 0$인 정수 $t$의 개수인 확률변수의 기댓값은
   $$
   \sum_{k=0}^{m} u_{2k} = (2m + 1)\,u_{2m}
   $$
   이다.
6. (기다리는 시간)
   $$
   \sum_{k=1}^{m} 2k\,f_{2k} = 2m\,u_{2m}
   $$
   이다. $\omega \in \mathsf{W}_{2m}$이 처음 $0$으로 돌아오는 시각을, 돌아오지 않으면 $2m$을 값으로 하는 확률변수의 기댓값은 $4m\,u_{2m}$이다. $2m\,u_{2m} \ge \dfrac{2m}{\sqrt{\pi(m + 1/2)}}$이므로, $m$이 자연수 전체를 움직일 때 이 두 수는 모두 위로 유계가 아니다.
:::

:::english
The set $\mathsf{W}_n$, the positions $s_t(\omega)$, the probability $P_n$ and $u_{2m} = P_{2m}(s_{2m} = 0)$ are as in the entry on the simple walk on the integers. The symbol $\sum_{k=r}^{s}$ is the finite sum in the additive group $(\mathbb{R}, +)$ as in the entry on finite sums in a ring, and expectations are as in the entry on expectation.

**Time of first return.** Let $n$ be a nonnegative integer and $\omega \in \mathsf{W}_n$. If there is an integer $t$ with $1 \le t \le n$ and $s_t(\omega) = 0$, the least such $t$ is called the **time of first return** of $\omega$ to $0$. This time is even. For a natural number $m$, the probability of the event of all $\omega \in \mathsf{W}_{2m}$ whose first return to $0$ is at time $2m$ is written $f_{2m}$.
If $n \ge 2m$, the probability in $\mathsf{W}_n$ that the first return to $0$ is at time $2m$ is also $f_{2m}$.

The following hold. Below, $m$ is a natural number.

1. (Distribution of the time of first return)
   $$
   f_{2m} = \frac{u_{2m}}{2m - 1} = u_{2m-2} - u_{2m}.
   $$
2. (Probability of no return) In $\mathsf{W}_{2m}$ each of the following two events has probability $u_{2m}$. This also holds for $m = 0$, when all three numbers are $1$.
   - (i) $s_t \ne 0$ for every integer $t$ with $1 \le t \le 2m$.
   - (ii) $s_t \ge 0$ for every integer $t$ with $0 \le t \le 2m$.
3. (Renewal equation)
   $$
   u_{2m} = \sum_{j=1}^{m} f_{2j}\,u_{2m-2j}.
   $$
4. (Probability of returning within $2m$ steps) The probability of returning to $0$ within $2m$ steps is $f_2 + f_4 + \cdots + f_{2m} = 1 - u_{2m}$, and $\lim_{m \to \infty}(1 - u_{2m}) = 1$.
5. (Number of times at $0$) The random variable whose value at $\omega \in \mathsf{W}_{2m}$ is the number of integers $t$ with $0 \le t \le 2m$ and $s_t(\omega) = 0$ has expectation
   $$
   \sum_{k=0}^{m} u_{2k} = (2m + 1)\,u_{2m}.
   $$
6. (Waiting time)
   $$
   \sum_{k=1}^{m} 2k\,f_{2k} = 2m\,u_{2m}.
   $$
   The random variable whose value at $\omega \in \mathsf{W}_{2m}$ is the time of first return to $0$, or $2m$ if there is no return, has expectation $4m\,u_{2m}$. Since $2m\,u_{2m} \ge \dfrac{2m}{\sqrt{\pi(m + 1/2)}}$, neither of these two numbers is bounded above as $m$ runs over the natural numbers.
:::

## 직관

$0$에서 떠난 걷기가 $0$으로 처음 돌아오는 때를 봅니다. 확률은 $f_2 = \tfrac12$, $f_4 = \tfrac18$, $f_6 = \tfrac1{16}$, $f_8 = \tfrac{5}{128}$로 줄어듭니다. 두 걸음 만에 돌아올 확률이 절반이고, 나머지 절반은 더 오래 기다려야 합니다.

(2)의 (i)은 뜻밖입니다. "시각 $2m$에 $0$에 있다"와 "시각 $2m$까지 한 번도 $0$으로 돌아오지 않는다"는 함께 일어날 수 없는 두 사건인데 확률이 같습니다. (1)의 차의 꼴 $f_{2m} = u_{2m-2} - u_{2m}$을 더해 가면 이웃한 항이 지워져 두 확률이 같다는 것이 나옵니다.

(4)와 (6)을 함께 읽어 보세요. 걸음 수를 넉넉히 주면 돌아올 확률은 얼마든지 $1$에 가깝습니다. 그런데 $2m$걸음에서 그만두기로 하고 기다린 시간의 기댓값은 $4m\,u_{2m}$이고, $m$을 늘리면 $\sqrt{m}$의 꼴로 한없이 커집니다. 드물지만 아주 오래 걸리는 경로들이 기댓값을 끌어올리기 때문입니다. 여기서 "돌아올 확률이 $1$로 간다"는 것은 $m$마다 따로 구한 확률의 극한이고, 끝없이 걷는 경로의 확률이 아닙니다.

(3)은 $0$에 있는 경로를 처음 돌아온 시각에서 자른 것입니다. 처음 돌아온 뒤에는 걷기가 새로 시작하는 것과 같으므로 나머지 토막은 다시 $u$로 셉니다.

## 증명

:::idea
첫 걸음을 떼면 $0$으로 돌아오는 일이 높이 $1$에 처음 닿는 일로 바뀌어 [[walk-reflection-principle|걷기의 반사 원리]]의 (4)를 쓸 수 있습니다. 그 뒤로는 경로를 처음 돌아온 시각에서 자르고, 이웃한 항이 지워지는 합을 씁니다.
:::

:::hint
첫 걸음이 $-1$인 경로가 시각 $2m$에 처음 $0$으로 돌아온다는 것을, 첫 걸음을 뗀 길이 $2m - 1$인 열의 말로 바꾸어 보세요.
:::

:::hint
$0$으로 돌아오지 않는 경로는 시각 $1$부터 줄곧 양수이거나 줄곧 음수입니다. 줄곧 양수인 경로의 첫 걸음을 떼면 어떤 경로가 될까요?
:::

:::proof
[[simple-walk-on-integers|정수 위의 단순 걷기]]의 번호를 "걷기의 (1)"처럼 쓴다. 걷기의 (1)의 (i)에 의해 홀수 시각의 위치는 홀수이므로 $0$이 아니다. 그래서 처음 돌아오는 시각은 짝수이다. 처음 돌아오는 시각이 $2m$이라는 것은 처음 $2m$걸음으로 정해지므로, $n \ge 2m$일 때의 확률이 같다는 것은 걷기의 (4)의 (ii)이다.

**1의 증명.** 처음 $0$으로 돌아오는 시각이 $2m$인 $\omega \in \mathsf{W}_{2m}$ 가운데 $\omega(1) = -1$인 것을 보자. 첫 걸음을 뗀 열을 $\beta \in \mathsf{W}_{2m-1}$이라 하면 걷기의 (4)의 (i)에 의해 $0 \le i \le 2m - 1$에서 $s_{1+i}(\omega) = -1 + s_i(\beta)$이다. 따라서 조건은 $s_{2m-1}(\beta) = 1$이고 $0 \le i < 2m - 1$에서 $s_i(\beta) \ne 1$이라는 것, 곧 $\beta$가 처음 $1$에 닿는 시각이 $2m - 1$이라는 것이다. 걷기의 (4)의 (ii)와 [[walk-reflection-principle|걷기의 반사 원리]]의 (4)에 의해 이런 $\omega$의 사건의 확률은
$$
\frac12 \cdot \frac{1}{2m - 1}\,P_{2m-1}(s_{2m-1} = 1)
$$
이다. 걷기의 (5)에 의해 $\omega(1) = 1$인 것의 확률도 같으므로 $f_{2m} = \tfrac{1}{2m-1} P_{2m-1}(s_{2m-1} = 1)$이다. 걷기의 (3)에 의해 $N(2m, 0) = N(2m - 1, -1) + N(2m - 1, 1) = 2N(2m - 1, 1)$이므로 $P_{2m-1}(s_{2m-1} = 1) = u_{2m}$이고 첫 등식이 나온다. 걷기의 (6)의 (ii)에 의해 $u_{2m-2} = \tfrac{2m}{2m - 1} u_{2m}$이므로
$$
\begin{aligned}
u_{2m-2} - u_{2m} &= \Bigl(\frac{2m}{2m - 1} - 1\Bigr) u_{2m} \\
&= \frac{u_{2m}}{2m - 1}
\end{aligned}
$$
이다.

**2와 4의 증명.** $1 \le j \le m$인 정수 $j$마다 $\mathsf{W}_{2m}$에서 처음 돌아오는 시각이 $2j$인 사건을 $E_j$라 하면 $E_1, \dots, E_m$은 둘씩 서로소이고 합집합은 $2m$걸음 안에 $0$으로 돌아오는 사건이다. [[properties-of-probability|확률의 기본 성질]]의 (3)과 (1)의 차의 꼴에 의해 그 확률은 망원 합([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (vi))으로
$$
\begin{aligned}
\sum_{j=1}^{m} (u_{2j-2} - u_{2j}) &= u_0 - u_{2m} \\
&= 1 - u_{2m}
\end{aligned}
$$
이다. 여사건의 확률은 $u_{2m}$이고 이것이 (2)의 (i)이다. 걷기의 (6)의 (iii)에 의해 $u_{2m}$의 극한은 $0$이므로 (4)의 극한은 $1$이다.

(2)의 (ii)를 보이자. $0 \le i \le 2m - 1$인 모든 정수 $i$에서 $s_i \ge 0$이라는 $\mathsf{W}_{2m-1}$의 사건의 확률을 $q$라 하자. $1 \le t \le 2m$에서 $s_t(\omega) \ne 0$이면 걷기의 (1)의 (ii)에 의해 이 위치들은 모두 양수이거나 모두 음수이다. 걷기의 (5)에 의해 두 경우의 확률은 같으므로 모두 양수일 확률은 $\tfrac12 u_{2m}$이다. 모두 양수이면 첫 걸음은 $1$이고, 첫 걸음을 뗀 열 $\beta \in \mathsf{W}_{2m-1}$에서 조건은 $0 \le i \le 2m - 1$인 모든 $i$에서 $1 + s_i(\beta) > 0$, 곧 $s_i(\beta) \ge 0$이라는 것이다. 걷기의 (4)의 (ii)에 의해 $\tfrac12 u_{2m} = \tfrac12 q$, 곧 $q = u_{2m}$이다. 한편 $\omega \in \mathsf{W}_{2m}$이 $0 \le t \le 2m - 1$에서 $s_t(\omega) \ge 0$이면 $s_{2m-1}(\omega)$는 $0$ 이상인 홀수이므로 $1$ 이상이고 $s_{2m}(\omega) \ge 0$이다. 그러므로 $\mathsf{W}_{2m}$에서 시각 $2m$까지 $0$ 이상이라는 사건은 시각 $2m - 1$까지 $0$ 이상이라는 사건과 같고, 그 확률은 걷기의 (4)의 (ii)에 의해 $q = u_{2m}$이다. $m = 0$이면 두 조건은 $\mathsf{W}_0$의 빈 열이 만족하므로 확률이 $1$이고 $u_0 = 1$이다.

**3의 증명.** $s_{2m}(\omega) = 0$이면 처음 돌아오는 시각이 있고 그것은 $1 \le j \le m$인 정수 $j$로 $2j$이다. 그 시각에서 자르면 $\omega$의 조건은 $\omega_{\le 2j}$가 처음 돌아오는 시각이 $2j$이고 $s_{2m-2j}(\omega_{> 2j}) = 0$이라는 것이다. 걷기의 (4)의 (ii)에 의해 $j$마다 확률은 $f_{2j}\,u_{2m-2j}$이고, 둘씩 서로소인 이 사건들의 확률을 더하면 된다.

**5의 증명.** [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 기댓값은 $0 \le t \le 2m$인 정수 $t$마다의 확률 $P_{2m}(s_t = 0)$의 합이다. 걷기의 (4)의 (ii)와 (6)의 (i)에 의해 이 확률은 $t = 2k$이면 $u_{2k}$, $t$가 홀수이면 $0$이다. 등식은 $m \ge 0$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $m = 0$이면 두 쪽이 $1$이다. $m - 1$에서 성립하면
$$
\begin{aligned}
\sum_{k=0}^{m} u_{2k} &= (2m - 1)\,u_{2m-2} + u_{2m} \\
&= 2m\,u_{2m} + u_{2m}
\end{aligned}
$$
이다. 걷기의 (6)의 (ii)를 $(2m - 1)\,u_{2m-2} = 2m\,u_{2m}$으로 썼다.

**6의 증명.** (1)과 걷기의 (6)의 (ii)에 의해 자연수 $k$에서 $2k f_{2k} = \tfrac{2k}{2k-1} u_{2k} = u_{2k-2}$이다. 따라서 번호를 옮기고 (5)를 $m - 1$에 쓰면($m = 1$이면 $u_0 = 1$이다)
$$
\begin{aligned}
\sum_{k=1}^{m} 2k f_{2k} &= \sum_{k=0}^{m-1} u_{2k} \\
&= (2m - 1)\,u_{2m-2} \\
&= 2m\,u_{2m}
\end{aligned}
$$
이다. 둘째 문장의 확률변수는 $E_k$ 위에서 $2k$이고, 확률이 $u_{2m}$인 나머지 사건 위에서 $2m$이다. [[expectation|기댓값]]의 (3)의 (iii)에 의해 기댓값은 $\mathsf{W}_{2m}$ 위의 유한 합이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)으로 이 사건들로 나누어 더하면 $2m\,u_{2m} + 2m\,u_{2m}$이다.

걷기의 (6)의 (iii)이 $2m\,u_{2m}$의 아래 어림을 준다. $m \ge 1$이면 $m + \tfrac12 \le 2m$이고 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi < 4$이므로 이 어림의 값은 $\tfrac{2m}{\sqrt{8m}} = \sqrt{m/2}$ 이상이다. 실수 $K > 0$에 대하여 $m > 2K^2$이면 이 값은 $K$보다 크므로 두 수는 위로 유계가 아니다.
:::

## 예시와 반례

:::example[네 걸음의 열여섯 경로]
$u_4 = \tfrac{6}{16}$입니다. 시각 $4$에 $0$에 있는 경로가 여섯, 시각 $1$부터 $4$까지 $0$으로 돌아오지 않는 경로도 여섯, 줄곧 $0$ 이상인 경로도 여섯입니다. 돌아오지 않는 것 가운데 양수 쪽은 $1$을 한 글자 $+$로 적으면 $++++$, $+++-$, $++-+$의 셋입니다. 줄곧 $0$ 이상인 것은 이 셋에 $++--$, $+-++$, $+-+-$를 더한 여섯입니다.
:::

:::example[갱신 등식을 m = 3 에서]
$f_2 u_4 + f_4 u_2 + f_6 u_0 = \tfrac12 \cdot \tfrac38 + \tfrac18 \cdot \tfrac12 + \tfrac1{16} = \tfrac{3 + 1 + 1}{16} = \tfrac{5}{16}$이고 이것이 $u_6$입니다. (5)의 식으로는 $1 + \tfrac12 + \tfrac38 + \tfrac5{16} = \tfrac{35}{16} = 7 \cdot \tfrac{5}{16}$입니다. 여섯 걸음 동안 $0$에 있는 횟수는, 떠나는 때를 넣어 평균 두 번을 조금 넘습니다.
:::

:::counterexample[오른쪽 걸음의 확률이 3/4 인 걷기의 돌아올 확률]
걸음마다 서로 독립으로 $1$이 확률 $\tfrac34$, $-1$이 확률 $\tfrac14$로 나온다고 합시다. 처음 돌아오는 시각이 $2m$인 경로는 $1$과 $-1$이 $m$번씩이므로 확률이 하나에 $(\tfrac{3}{16})^m$이고, 개수는 $4^m f_{2m}$이므로 그 확률은 $(\tfrac34)^m f_{2m}$입니다. $f_2 + \cdots + f_{2m} \le 1$이므로 $2m$걸음 안에 돌아올 확률은 $\tfrac34$ 이하이고, $m$을 늘려도 $1$로 가지 않습니다. (4)의 극한은 두 방향의 확률이 같을 때의 것입니다.
:::

## 확인 질문

:::check[100 걸음 동안 한 번도 0 으로 돌아오지 않을 확률은 얼마인가?]
(2)에 의해 $u_{100}$이고 약 $0.0796$입니다. 열두 번이나 열세 번에 한 번꼴입니다. 돌아온 적이 있을 확률은 약 $0.920$입니다.
:::

:::check[(6)에서 m = 1 이면 기다리는 시간의 기댓값은 얼마인가?]
$4 \cdot 1 \cdot u_2 = 2$입니다. 두 걸음에서 그만두므로 시각 $2$에 돌아오든 돌아오지 않든 값은 $2$입니다. $m = 2$이면 $8 u_4 = 3$이고, 직접 세면 확률 $\tfrac12$로 $2$, 나머지 $\tfrac12$로 $4$이므로 $1 + 2 = 3$입니다.
:::
