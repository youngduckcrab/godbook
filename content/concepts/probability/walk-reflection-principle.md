---
title: 걷기의 반사 원리
title_en: Reflection Principle for the Walk
aliases: [반사 원리(정수 위의 걷기), 최댓값의 분포, 처음 b 에 닿는 시각, reflection principle for random walks, first passage time of simple walk, maximum of a simple walk]
kind: theorem
field: probability
msc: ["60G50", "60C05", "05A15"]
level: undergrad
summary: 정수 위의 단순 걷기가 높이 b 에 처음 닿은 뒤의 걸음의 부호를 모두 바꾸면, b 에 닿은 적이 있으면서 b 아래에서 끝나는 경로와 b 위에서 끝나는 경로가 하나씩 대응한다. 이것으로 n 걸음까지의 최댓값의 분포와 b 에 처음 닿는 시각의 분포를 구한다.
requires: [simple-walk-on-integers, maximum-of-finite-set, uniform-distribution, well-ordering-principle, prime-number, properties-of-probability]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1 Random Walks in Euclidean Space, Example 12.3 의 끝 p.481 (24300–24311줄), Exercises 의 9 p.483–484 (24399–24515줄)"
    checked: original
    note: "(3)은 연습문제 9 의 첫머리가 펠러의 책의 정리로 옮겨 적은 것과 같은 진술이다. 출처는 최댓값의 확률을 r 과 n 의 짝홀에 따라 두 경우로 적고, 1 ≤ k ≤ n 의 위치의 최댓값이라고 쓴다. Example 12.3 의 끝(p.481)은 0 ≤ k ≤ n 의 최댓값이라고 적는다. 이 항목의 최댓값은 시각 0 의 위치 0 도 넣은 것이다. 출처의 식이 r = 0 에서 맞으려면 시각 0 을 넣어야 한다(n = 1 이면 시각 1 만의 최댓값은 확률 1/2 로 −1 이다). 출처는 이 정리를 증명하지 않고 최댓값의 기댓값을 구하는 데 쓰며, Example 12.3 의 끝에 그 기댓값의 어림을 적는다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Ubiquitous Nature of Binomial Coefficients, 대각선을 넘지 않는 격자경로의 예, source/s_strings_bin-coeff.ptx:111–173"
    checked: original
    note: "대각선을 처음 넘은 곳 뒤의 글자를 모두 바꾸는 전단사로 대각선을 넘는 격자경로를 센다. 위로 가는 걸음을 1, 오른쪽으로 가는 걸음을 −1 로 읽으면 (1)에서 걸음 수가 2n 이고 a = 0, b = 1 인 경우이다."
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1.6 The solution as a fair game (martingale) (p.9); 2.3.2, Exercise 2.3.5 (p.95)"
    checked: original
    note: "p.9 는 0 에서 시작한 걷기가 오래 기다리면 1 에 닿는다고 말하고, 그래서 한 푼 앞설 때 그만두는 방법을 이야기한다. (5)의 극한에서 b = 1 인 경우가 이 말을 유한한 걸음 수로 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$\mathsf{W}_n$, 위치 $s_t(\omega)$, 확률 $P_n$, 경로의 개수 $N(n, k)$, $u_{2m}$은 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 것이다. 유한집합의 최댓값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. 편미분방정식 강의에서 조화함수를 경계 너머로 넓히는 반사나 계산 가능성 강의의 반사 원리와는 다른 정리이다.

$0$ 이상인 정수 $n$과 $\omega \in \mathsf{W}_n$에 대하여 시각 $n$까지의 위치의 최댓값을
$$
\mathsf{M}_n(\omega) = \max\{s_t(\omega) : 0 \le t \le n\}
$$
으로 쓴다. $s_0(\omega) = 0$이므로 $\mathsf{M}_n(\omega) \ge 0$이다. 다음이 성립한다. 아래에서 $n$, $b$는 $0$ 이상인 정수이고 $a$는 정수이다.

1. (반사 원리) $\mathsf{M}_n(\omega) \ge b$이고 $s_n(\omega) = a$인 $\omega \in \mathsf{W}_n$의 개수는, $a \le b$이면 $N(n, 2b - a)$이고 $a \ge b$이면 $N(n, a)$이다.
2. (최댓값의 꼬리)
   $$
   \begin{aligned}
   &P_n(\mathsf{M}_n \ge b) \\
   &\quad = P_n(s_n \ge b) + P_n(s_n > b)
   \end{aligned}
   $$
   이다.
3. (최댓값의 분포)
   $$
   \begin{aligned}
   &P_n(\mathsf{M}_n = b) \\
   &\quad = P_n(s_n = b) \\
   &\qquad + P_n(s_n = b + 1)
   \end{aligned}
   $$
   이다. $n + b$가 짝수이면 오른쪽의 둘째 항이, 홀수이면 첫째 항이 $0$이다.
4. (처음 닿는 시각) $n \ge 1$이고 $b \ge 1$이라 하자. $s_n(\omega) = b$이고 $0 \le t < n$인 모든 정수 $t$에서 $s_t(\omega) \ne b$인 $\omega \in \mathsf{W}_n$의 개수는 $\dfrac{b}{n}\,N(n, b)$이다. 곧 처음 $b$에 닿는 시각이 $n$일 확률은 $\dfrac{b}{n}\,P_n(s_n = b)$이다.
5. (높이 $b$에 닿지 않을 확률) $b \ge 1$이라 하자. 그러면
   $$
   \begin{aligned}
   &1 - P_n(\mathsf{M}_n \ge b) \\
   &\quad = P_n(-b \le s_n \le b - 1)
   \end{aligned}
   $$
   이고, $n = 2m$이거나 $n = 2m + 1$인 정수 $m \ge 0$에 대하여 이 값은 $b\,u_{2m}$ 이하이다. 따라서 $\lim_{n \to \infty} P_n(\mathsf{M}_n \ge b) = 1$이다.
:::

:::english
The set $\mathsf{W}_n$, the positions $s_t(\omega)$, the probability $P_n$, the numbers of paths $N(n, k)$ and $u_{2m}$ are as in the entry on the simple walk on the integers. The maximum of a finite set is as in the entry on maxima and minima of finite sets. This is a different theorem from the reflection of harmonic functions across a boundary in the course on partial differential equations and from the reflection principle in the course on computability.

For an integer $n \ge 0$ and $\omega \in \mathsf{W}_n$, the maximum of the positions up to time $n$ is written
$$
\mathsf{M}_n(\omega) = \max\{s_t(\omega) : 0 \le t \le n\}.
$$
Since $s_0(\omega) = 0$, we have $\mathsf{M}_n(\omega) \ge 0$. The following hold. Below, $n$ and $b$ are nonnegative integers and $a$ is an integer.

1. (Reflection principle) The number of $\omega \in \mathsf{W}_n$ with $\mathsf{M}_n(\omega) \ge b$ and $s_n(\omega) = a$ is $N(n, 2b - a)$ if $a \le b$, and $N(n, a)$ if $a \ge b$.
2. (Tail of the maximum)
   $$
   \begin{aligned}
   &P_n(\mathsf{M}_n \ge b) \\
   &\quad = P_n(s_n \ge b) + P_n(s_n > b).
   \end{aligned}
   $$
3. (Distribution of the maximum)
   $$
   \begin{aligned}
   &P_n(\mathsf{M}_n = b) \\
   &\quad = P_n(s_n = b) \\
   &\qquad + P_n(s_n = b + 1).
   \end{aligned}
   $$
   The second term on the right is $0$ if $n + b$ is even, and the first is $0$ if $n + b$ is odd.
4. (First passage time) Let $n \ge 1$ and $b \ge 1$. The number of $\omega \in \mathsf{W}_n$ with $s_n(\omega) = b$ and $s_t(\omega) \ne b$ for every integer $t$ with $0 \le t < n$ is $\dfrac{b}{n}\,N(n, b)$. That is, the probability that $b$ is first reached at time $n$ is $\dfrac{b}{n}\,P_n(s_n = b)$.
5. (Probability of not reaching height $b$) Let $b \ge 1$. Then
   $$
   \begin{aligned}
   &1 - P_n(\mathsf{M}_n \ge b) \\
   &\quad = P_n(-b \le s_n \le b - 1),
   \end{aligned}
   $$
   and for the integer $m \ge 0$ with $n = 2m$ or $n = 2m + 1$ this value is at most $b\,u_{2m}$. Hence $\lim_{n \to \infty} P_n(\mathsf{M}_n \ge b) = 1$.
:::

## 직관

경로의 그림에 높이 $b$인 수평선을 긋습니다. 경로가 이 선에 처음 닿은 순간부터 뒤쪽을 선에 대하여 뒤집으면, 선 아래 $a$에서 끝나던 경로가 선 위 $2b - a$에서 끝나는 경로로 바뀝니다. 다시 뒤집으면 처음 경로로 돌아옵니다. 선 위에서 끝나는 경로는 $0$에서 떠났으니 반드시 선에 닿았으므로, "닿은 적이 있다"는 다루기 어려운 조건이 "어디서 끝난다"는 셀 수 있는 조건으로 바뀝니다.

뒤집는 자리는 뒤집은 뒤에도 같은 규칙으로 다시 찾을 수 있어야 합니다. 처음 닿은 시각까지의 앞부분은 뒤집어도 그대로이므로 처음 닿은 시각은 바뀌지 않고, 그래서 두 번 뒤집으면 제자리로 옵니다.

(2)는 선 위에서 끝나는 경로를 두 번 센 것으로 읽습니다. $b$보다 위에서 끝나는 경로마다 $b$보다 아래에서 끝나는 짝이 하나 있고, 둘 다 $b$에 닿았습니다. $b$에서 끝나는 경로는 자기 자신이 짝입니다.

(5)의 극한은 높이 $b$가 아무리 커도 걸음 수를 늘리면 $b$에 닿은 적이 있을 확률이 $1$에 가까워진다는 뜻입니다. 끝없이 걷는 경로의 확률을 말하는 것이 아니라 $n$마다 따로 구한 확률의 극한입니다.

:::figure{name="walk-reflection-principle" alt="스무 걸음의 경로가 높이 2인 수평선에 시각 10에 처음 닿은 뒤 −4에서 끝난다. 그 시각 뒤를 수평선에 대하여 뒤집은 점선은 8에서 끝난다."}
가로는 시각, 세로는 위치이고 걸음 수는 $n = 20$입니다. 점선은 처음 높이 $b$에 닿은 시각 $\tau$ 뒤를 수평선에 대하여 뒤집은 경로이고, 끝 위치는 $a$에서 $2b - a$로 바뀝니다. 아래의 개수는 (1)의 것입니다. $b$를 키우면 선에 닿지 않아 뒤집을 수 없는 경로도 나옵니다.
:::

## 증명

:::idea
처음 $b$에 닿은 시각 뒤의 부호를 바꾸는 함수가 자기 자신의 역함수임을 보이고, 두 집합의 원소의 개수를 견줍니다. 나머지는 끝 위치마다 나누어 더하거나 마지막 걸음을 떼어 (1)로 옮깁니다.
:::

:::hint
$b$에 닿은 적이 있는 경로에서 처음 닿은 시각을 $\tau$라 할 때, $\tau$ 뒤의 걸음의 부호를 바꾼 경로도 처음 $b$에 닿는 시각이 $\tau$인지 확인해 보세요.
:::

:::hint
(4)에서는 $n$번째 걸음이 $+1$이어야 합니다. $n - 1$걸음 뒤에 $b - 1$에 있는 경로에서 $b$에 닿은 적이 있는 것을 (1)로 빼 보세요.
:::

:::proof
[[simple-walk-on-integers|정수 위의 단순 걷기]]의 번호를 "걷기의 (1)"처럼 쓴다. 사건의 확률은 원소의 개수를 $2^n$으로 나눈 것이다([[uniform-distribution|균등 분포]]의 (2)). 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8)로 다룬다.

**1의 증명.** $s_t(\omega) = b$이고 $0 \le t \le n$인 $t$가 있는 $\omega \in \mathsf{W}_n$ 전체의 집합을 $H$라 하고, $\omega \in H$마다 그런 $t$ 가운데 가장 작은 것을 $\tau(\omega)$라 하자([[well-ordering-principle|정렬 원리]]). 걷기의 (1)의 (ii)와 $s_0(\omega) = 0 \le b$에 의해, $\mathsf{M}_n(\omega) \ge b$이면 $\omega \in H$이고, 거꾸로 $\omega \in H$이면 $\mathsf{M}_n(\omega) \ge b$이다.

$\omega \in H$에 대하여 $i \le \tau(\omega)$이면 $\omega(i)$, $i > \tau(\omega)$이면 $-\omega(i)$를 $i$번째 항으로 하는 열을 $R(\omega) \in \mathsf{W}_n$이라 하자. 걷기의 (4)의 (i)과 (5)의 (i)에 의해, $t \le \tau(\omega)$이면 $s_t(R(\omega)) = s_t(\omega)$이고 $t \ge \tau(\omega)$이면
$$
\begin{aligned}
s_t(R(\omega)) &= b - (s_t(\omega) - b) \\
&= 2b - s_t(\omega)
\end{aligned}
$$
이다. 앞의 식에 의해 $R(\omega) \in H$이고 $\tau(R(\omega)) = \tau(\omega)$이다. 따라서 $R(R(\omega)) = \omega$이고 $R : H \to H$는 전단사이다. 또 $s_n(R(\omega)) = 2b - s_n(\omega)$이다.

$a \ge b$이면 $s_n(\omega) = a$인 $\omega$는 모두 $\mathsf{M}_n(\omega) \ge a \ge b$이므로 개수는 $N(n, a)$이다. $a \le b$라 하자. $R$은 $s_n(\omega) = a$인 $H$의 원소들을 $s_n(\omega) = 2b - a$인 $H$의 원소들로 전단사로 옮긴다. $2b - a \ge b$이므로 앞의 경우에 의해 뒤의 집합의 원소는 $N(n, 2b - a)$개이다. $a = b$이면 두 식은 같은 수이다.

**2의 증명.** 끝 위치로 나눈다. $s_n(\omega) \ge b$이고 $\mathsf{M}_n(\omega) \ge b$인 $\omega$는 $s_n(\omega) \ge b$인 $\omega$와 같으므로 그 확률은 $P_n(s_n \ge b)$이다. $s_n(\omega) < b$이고 $\mathsf{M}_n(\omega) \ge b$인 것은 $s_n(\omega) < b$인 $H$의 원소이고, $R$에 의해 $s_n(\omega) > b$인 $H$의 원소, 곧 $s_n(\omega) > b$인 $\omega$ 전체와 하나씩 대응한다. 두 확률을 더한다.

**3의 증명.** $\{\mathsf{M}_n = b\}$는 $\{\mathsf{M}_n \ge b\}$에서 그 부분집합 $\{\mathsf{M}_n \ge b + 1\}$을 뺀 것이므로, [[properties-of-probability|확률의 기본 성질]]의 (1)과 위의 (2)를 $b$와 $b + 1$에 쓰면
$$
\begin{aligned}
&P_n(\mathsf{M}_n = b) \\
&\quad = P_n(s_n \ge b) + P_n(s_n > b) \\
&\qquad - P_n(s_n \ge b + 1) \\
&\qquad - P_n(s_n > b + 1)
\end{aligned}
$$
이다. 첫째 항에서 셋째 항을 빼면 $P_n(s_n = b)$이고, 둘째 항에서 넷째 항을 빼면 $P_n(s_n = b + 1)$이다. 마지막 문장은 걷기의 (2)에서 나온다.

**4의 증명.** 조건을 만족하는 $\omega$ 전체의 집합을 $F$라 하자. $\omega \in F$이면 $s_0(\omega) = 0 < b$이고 $t < n$에서 $b$에 닿지 않으므로 걷기의 (1)의 (ii)에 의해 $s_{n-1}(\omega) < b$이고, $s_n(\omega) = b$이므로 $\omega(n) = 1$, $s_{n-1}(\omega) = b - 1$이다. 거꾸로 $\alpha \in \mathsf{W}_{n-1}$이 $s_{n-1}(\alpha) = b - 1$이고 $\mathsf{M}_{n-1}(\alpha) < b$이면, 끝에 $1$을 붙인 열은 $F$의 원소이다. 따라서 $|F|$는 그런 $\alpha$의 개수이고, (1)을 $n - 1$과 $a = b - 1$에 쓰면
$$
\begin{aligned}
|F| &= N(n - 1, b - 1) \\
&\quad - N(n - 1, b + 1)
\end{aligned}
$$
이다. 걷기의 (3)의 (iii)에 의해 이 수는 $\tfrac{b}{n} N(n, b)$이다. $2^n$으로 나누면 확률의 식이다.

**5의 증명.** (2)와 여사건의 확률에 의해 왼쪽은 $P_n(s_n \le b - 1) - P_n(s_n > b)$이다. 걷기의 (5)에 의해 $P_n(s_n > b) = P_n(s_n < -b)$이고, $-b \le b - 1$이므로 $\{s_n < -b\} \subseteq \{s_n \le b - 1\}$이다. 확률의 기본 성질의 (1)에 의해 그 차는 $P_n(-b \le s_n \le b - 1)$이다.

$-b$부터 $b - 1$까지의 정수 $2b$개를 이웃한 둘씩 $-b + 2i$, $-b + 2i + 1$($0 \le i \le b - 1$)로 묶으면 묶음마다 짝수와 홀수가 하나씩 있다. 걷기의 (2)에 의해 묶음마다 $P_n(s_n = k)$가 $0$이 아닐 수 있는 $k$는 하나 이하이고, 그 값은 걷기의 (6)의 (iv)에 의해 $u_{2m}$ 이하이다. 묶음이 $b$개이므로 합은 $b\,u_{2m}$ 이하이다.

$\varepsilon > 0$이라 하자. 걷기의 (6)의 (iii)에 의해 자연수 $K$가 있어 $m \ge K$이면 $b\,u_{2m} < \varepsilon$이다. $n \ge 2K$이면 위의 $m$은 $K$ 이상이므로 $1 - \varepsilon < P_n(\mathsf{M}_n \ge b) \le 1$이다.
:::

## 예시와 반례

:::example[네 걸음의 최댓값의 분포]
$n = 4$이면 $\mathsf{W}_4$의 원소는 $16$개이고 $N(4, 0) = 6$, $N(4, 2) = 4$, $N(4, 4) = 1$입니다. (3)에 의해 최댓값이 $0, 1, 2, 3, 4$인 경로는 차례로 $6, 4, 4, 1, 1$개이고 합은 $16$입니다. 최댓값이 $0$인 경로가 여섯 개라는 것은 $0$보다 오른쪽으로 가지 않는 경로가 여섯 개라는 뜻입니다.
:::

:::example[세 번째 걸음에 처음 1 에 닿는 경로]
(4)를 $n = 3$, $b = 1$에 쓰면 개수는 $\tfrac13 N(3, 1) = 1$입니다. 그 경로는 $-1, 1, 1$입니다. $n = 5$이면 $\tfrac15 N(5, 1) = \tfrac{10}{5} = 2$이고, $-1, 1, -1, 1, 1$과 $-1, -1, 1, 1, 1$ 둘입니다. $1, -1, 1, 1, -1$처럼 시각 $5$에 $1$에 있어도 그 전에 $1$에 닿은 경로는 세지 않습니다.
:::

:::counterexample[오른쪽 걸음의 확률이 3/4 인 두 걸음]
걸음마다 서로 독립으로 $1$이 확률 $\tfrac34$, $-1$이 확률 $\tfrac14$로 나온다고 하면 (2)는 성립하지 않습니다. $n = 2$, $b = 1$에서 $1$에 닿을 확률은 첫 걸음이 $1$이거나 두 걸음이 $-1, 1$일 확률 $\tfrac34 + \tfrac{3}{16} = \tfrac{15}{16}$입니다. 그런데 $s_2 \ge 1$과 $s_2 > 1$은 둘 다 두 걸음이 모두 $1$이라는 뜻이어서 (2)의 오른쪽은 $\tfrac{9}{16} + \tfrac{9}{16} = \tfrac{18}{16}$입니다. 뒤집은 경로와 처음 경로의 확률이 같다는 것이 균등 확률에서 나오기 때문입니다.
:::

## 확인 질문

:::check[a 가 b 보다 크면 (1)의 첫째 식 N(n, 2b − a)를 쓸 수 없는 까닭은 무엇인가?]
$a > b$이면 $s_n(\omega) = a$인 경로는 모두 $b$에 닿으므로 개수는 $N(n, a)$입니다. 예컨대 $n = 2$, $b = 1$, $a = 2$이면 개수는 $1$인데 $N(2, 2b - a) = N(2, 0) = 2$입니다. $2b - a < b$인 자리에서 끝나는 경로 가운데에는 $b$에 닿지 않은 것이 있기 때문입니다. 경로 $-1, 1$이 그렇습니다.
:::

:::check[100 걸음 안에 높이 10 에 닿은 적이 있을 확률은 적어도 얼마인가?]
(5)를 $n = 100$, $m = 50$, $b = 10$에 쓰면 닿지 않을 확률은 $10\,u_{100}$ 이하이고 $u_{100}$은 약 $0.0796$이므로 닿을 확률은 적어도 약 $0.204$입니다. 이 어림은 $-10$부터 $9$까지의 짝수 열 곳의 확률을 모두 가장 큰 값 $u_{100}$으로 바꾼 것이라 넉넉합니다. 정확한 값은 (2)로 더하면 약 $0.320$입니다.
:::
