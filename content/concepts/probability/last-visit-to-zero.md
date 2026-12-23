---
title: 마지막으로 0 에 있던 시각
title_en: Last Visit to 0
aliases: [마지막 귀환 시각, 마지막 균등 시각, 이산 아크사인 분포, last equalization, last return to the origin, discrete arcsine distribution]
kind: theorem
field: probability
msc: ["60G50", "60C05"]
level: undergrad
summary: 2m 걸음의 단순 걷기가 마지막으로 0 에 있던 시각이 2k 일 확률은, 시각 2k 에 0 에 있을 확률과 시각 2m − 2k 에 0 에 있을 확률의 곱이다. 이 분포는 좌우가 대칭이고 양 끝에서 가장 크며, 가운데로 갈수록 작아진다.
requires: [simple-walk-on-integers, finite-sums-in-a-ring, first-return-of-simple-walk, well-ordering-principle, properties-of-probability]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1 Random Walks in Euclidean Space, Exercises 의 6 p.482 (24364–24381줄); 12.3 Arc Sine Laws p.493 (24972–24976, 25015–25018줄), Theorem 12.5 p.495 (25117–25124줄)"
    checked: original
    note: "(1)은 연습문제 6 의 (a)이고, 출처의 힌트도 경로를 마지막으로 0 에 있던 시각에서 잘라 두 토막을 따로 센다. (4)의 m 이 홀수인 경우가 (b)이고 힌트는 (3)의 (i)의 대칭이다. 12.3절은 이 확률을 α_{2k,2m} 으로 쓰고, 어림한 함수의 그래프가 x = 1/2 에서 가장 작고 그 점에 대하여 대칭이라고 적은 뒤 'half of the walks of length 2m have no equalizations after time m' 이라고 한다. m 이 짝수일 때 정확한 값은 (4)의 둘째 식이다. (3)의 (ii)는 어림이 아니라 확률 자체를 견준 것이다. Theorem 12.5 는 길이 2m 인 걷기가 마지막 위치 S_{2m} 에 처음 있던 시각도 (1)과 같은 분포를 갖는다고 증명 없이 적는다."
  - ref: keller-trotter-applied-combinatorics
    loc: "An Application of the Binomial Theorem, 절 끝의 따름정리, source/s_genfunction_binom-app.ptx:73–81"
    checked: original
    note: "확인 질문 '(2)를 이항계수의 등식으로 쓰면 무엇이 되는가?'의 등식이다. 출처는 중심 이항계수의 생성함수 (1 − 4x)^{−1/2} 을 제곱해 얻고, 이 항목은 마지막으로 0 에 있던 시각의 확률을 모두 더해 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathsf{W}_n$, 위치 $s_t(\omega)$, 확률 $P_n$, $u_{2m} = P_{2m}(s_{2m} = 0)$은 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 것이다. 합의 기호 $\sum_{k=r}^{s}$는 $(\mathbb{R}, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.

$0$ 이상인 정수 $m$과 $\omega \in \mathsf{W}_{2m}$에 대하여, $0 \le t \le 2m$이고 $s_t(\omega) = 0$인 정수 $t$ 가운데 가장 큰 것을 $\mathsf{L}_{2m}(\omega)$로 쓰고 $\omega$가 **마지막으로 $0$에 있던 시각**이라 한다. $s_0(\omega) = 0$이므로 이 시각은 언제나 있고, 짝수이다. 다음이 성립한다. 아래에서 $m$은 $0$ 이상인 정수이다.

1. (분포) $0 \le k \le m$인 정수 $k$에 대하여
   $$
   P_{2m}(\mathsf{L}_{2m} = 2k) = u_{2k}\,u_{2m-2k}
   $$
   이다.
2. (합)
   $$
   \sum_{k=0}^{m} u_{2k}\,u_{2m-2k} = 1
   $$
   이다.
3. (대칭과 모양)
   - (i) $0 \le k \le m$이면 $P_{2m}(\mathsf{L}_{2m} = 2k) = P_{2m}(\mathsf{L}_{2m} = 2m - 2k)$이다.
   - (ii) $0 \le k \le m - 1$인 정수 $k$에 대하여, $P_{2m}(\mathsf{L}_{2m} = 2k + 2)$는 $2k + 1 < m$이면 $P_{2m}(\mathsf{L}_{2m} = 2k)$보다 작고, $2k + 1 = m$이면 그것과 같고, $2k + 1 > m$이면 그것보다 크다. 따라서 $1 \le k \le m - 1$이면
     $$
     \begin{aligned}
     &P_{2m}(\mathsf{L}_{2m} = 2k) < u_{2m} \\
     &\quad = P_{2m}(\mathsf{L}_{2m} = 0) \\
     &\quad = P_{2m}(\mathsf{L}_{2m} = 2m)
     \end{aligned}
     $$
     이다.
4. (뒤쪽 절반) $m \ge 1$이라 하자. $m \le t \le 2m$인 모든 정수 $t$에서 $s_t(\omega) \ne 0$인 $\omega \in \mathsf{W}_{2m}$의 사건의 확률은, $m$이 홀수이면 $\tfrac12$이고 $m$이 짝수이면 $\tfrac12(1 - u_m^2)$이다.
:::

:::english
The set $\mathsf{W}_n$, the positions $s_t(\omega)$, the probability $P_n$ and $u_{2m} = P_{2m}(s_{2m} = 0)$ are as in the entry on the simple walk on the integers. The symbol $\sum_{k=r}^{s}$ is the finite sum in $(\mathbb{R}, +)$ as in the entry on finite sums in a ring.

For an integer $m \ge 0$ and $\omega \in \mathsf{W}_{2m}$, the greatest integer $t$ with $0 \le t \le 2m$ and $s_t(\omega) = 0$ is written $\mathsf{L}_{2m}(\omega)$ and called the **time of the last visit** of $\omega$ to $0$. Since $s_0(\omega) = 0$, this time always exists, and it is even. The following hold. Below, $m$ is a nonnegative integer.

1. (Distribution) For an integer $k$ with $0 \le k \le m$,
   $$
   P_{2m}(\mathsf{L}_{2m} = 2k) = u_{2k}\,u_{2m-2k}.
   $$
2. (Sum)
   $$
   \sum_{k=0}^{m} u_{2k}\,u_{2m-2k} = 1.
   $$
3. (Symmetry and shape)
   - (i) If $0 \le k \le m$, then $P_{2m}(\mathsf{L}_{2m} = 2k) = P_{2m}(\mathsf{L}_{2m} = 2m - 2k)$.
   - (ii) For an integer $k$ with $0 \le k \le m - 1$, the probability $P_{2m}(\mathsf{L}_{2m} = 2k + 2)$ is less than $P_{2m}(\mathsf{L}_{2m} = 2k)$ if $2k + 1 < m$, equal to it if $2k + 1 = m$, and greater than it if $2k + 1 > m$. Hence, if $1 \le k \le m - 1$, then
     $$
     \begin{aligned}
     &P_{2m}(\mathsf{L}_{2m} = 2k) < u_{2m} \\
     &\quad = P_{2m}(\mathsf{L}_{2m} = 0) \\
     &\quad = P_{2m}(\mathsf{L}_{2m} = 2m).
     \end{aligned}
     $$
4. (The second half) Let $m \ge 1$. The event of all $\omega \in \mathsf{W}_{2m}$ with $s_t(\omega) \ne 0$ for every integer $t$ with $m \le t \le 2m$ has probability $\tfrac12$ if $m$ is odd and $\tfrac12(1 - u_m^2)$ if $m$ is even.
:::

## 직관

두 사람이 동전 던지기로 한 점씩 주고받는 놀이를 $2m$번 한다고 합시다. 마지막으로 점수가 같았던 때는 언제쯤일까요? 놀이가 길면 비기는 일이 고르게 흩어져 있어서 마지막 비김은 거의 끝 무렵일 것 같습니다. 그런데 (3)에 따르면 $m \ge 2$일 때 가장 그럴듯한 때는 맨 처음과 맨 끝이고, 가운데로 갈수록 드물어집니다. (4)에 따르면 $m$이 홀수일 때 놀이의 뒤쪽 절반 동안 한 번도 비기지 않을 확률이 꼭 절반입니다.

식이 곱의 꼴인 까닭은 경로를 마지막으로 $0$에 있던 시각에서 자를 수 있기 때문입니다. 앞 토막은 $0$에서 $0$으로 가는 경로이고, 뒤 토막은 $0$에서 떠나 돌아오지 않는 경로입니다. 돌아오지 않을 확률이 다시 $u$로 적힌다는 [[first-return-of-simple-walk|단순 걷기가 처음 0 으로 돌아오는 시각]]의 (2)의 (i) 덕분에 두 인수가 같은 꼴이 되고, 그래서 대칭이 생깁니다.

## 증명

:::idea
마지막으로 $0$에 있던 시각에서 경로를 자릅니다. 모양은 이웃한 두 확률의 비를 $1$과 견주어 정합니다.
:::

:::hint
시각 $2k$에서 자른 뒤 토막이 만족해야 하는 조건은 무엇이고, 그 확률은 얼마일까요?
:::

:::hint
$\dfrac{u_{2k+2}}{u_{2k}}$를 구해 이웃한 두 확률의 비를 적고, 분자와 분모의 차를 보세요.
:::

:::proof
[[simple-walk-on-integers|정수 위의 단순 걷기]]의 번호를 "걷기의 (4)"처럼 쓴다. $\mathsf{L}_{2m}(\omega)$가 있다는 것은 [[well-ordering-principle|정렬 원리]]의 (나)이고, 짝수라는 것은 걷기의 (1)의 (i)이다.

**1의 증명.** $\mathsf{L}_{2m}(\omega) = 2k$인 것은 정확히 $s_{2k}(\omega) = 0$이고 $2k < t \le 2m$인 모든 $t$에서 $s_t(\omega) \ne 0$일 때이다. 걷기의 (4)의 (i)에 의해 이것은 $s_{2k}(\omega_{\le 2k}) = 0$이고 $1 \le i \le 2m - 2k$인 모든 $i$에서 $s_i(\omega_{> 2k}) \ne 0$이라는 것이다. 걷기의 (4)의 (ii)와 [[first-return-of-simple-walk|단순 걷기가 처음 0 으로 돌아오는 시각]]의 (2)의 (i)($m$ 대신 $m - k$, $k = m$이면 $m = 0$인 경우)에 의해 확률은 $u_{2k}\,u_{2m-2k}$이다.

**2의 증명.** $0 \le k \le m$인 $k$마다의 사건 $\{\mathsf{L}_{2m} = 2k\}$는 둘씩 서로소이고 합집합이 $\mathsf{W}_{2m}$이다. [[properties-of-probability|확률의 기본 성질]]의 (3)에 의해 확률의 합은 $1$이다.

**3의 증명.** (i) (1)의 식은 $k$와 $m - k$를 바꾸어도 같다.

(ii) $u$의 값은 모두 양수이다. 걷기의 (6)의 (ii)에 의해 $u_{2k+2} = \tfrac{2k+1}{2k+2} u_{2k}$이고 $u_{2m-2k} = \tfrac{2m-2k-1}{2m-2k} u_{2m-2k-2}$이므로
$$
\begin{aligned}
&\frac{u_{2k+2}\,u_{2m-2k-2}}{u_{2k}\,u_{2m-2k}} \\
&\quad = \frac{(2k + 1)(2m - 2k)}{(2k + 2)(2m - 2k - 1)}
\end{aligned}
$$
이다. 분모는 양수이고, 분자에서 분모를 뺀 값은 $(2k + 1) - (2m - 2k - 1) = 2(2k + 1 - m)$이다. 따라서 비는 $2k + 1$이 $m$보다 작으면 $1$보다 작고, 같으면 $1$이고, 크면 $1$보다 크다.

$1 \le k \le m - 1$이라 하자. (i)에 의해 $2k \le m$인 경우만 보면 된다. $0 \le j < k$이면 $2j + 1 < 2k \le m$이므로, $j = 0$부터 $j = k - 1$까지 이웃한 확률이 차례로 작아진다. 따라서 $P_{2m}(\mathsf{L}_{2m} = 2k) < P_{2m}(\mathsf{L}_{2m} = 0) = u_0 u_{2m} = u_{2m}$이다. $k = m$일 때의 값도 $u_{2m} u_0 = u_{2m}$이다.

**4의 증명.** 사건은 $\mathsf{L}_{2m}(\omega) < m$이라는 것이다. (3)의 (i)에 의해 $\{\mathsf{L}_{2m} < m\}$과 $\{\mathsf{L}_{2m} > m\}$의 확률은 같다. $m$이 홀수이면 $\mathsf{L}_{2m}$의 값이 짝수여서 $m$이 될 수 없으므로 두 확률의 합이 $1$이고 각각 $\tfrac12$이다. $m$이 짝수이면 (1)에 의해 $P_{2m}(\mathsf{L}_{2m} = m) = u_m\,u_{2m-m} = u_m^2$이므로 각각 $\tfrac12(1 - u_m^2)$이다.
:::

## 예시와 반례

:::example[스무 걸음의 분포]
$m = 10$이면 $k = 0, 1, 2, 3, 4, 5$에서의 확률은 약 $0.1762$, $0.0927$, $0.0736$, $0.0655$, $0.0617$, $0.0606$이고 $k = 6$부터는 거꾸로 되풀이됩니다. $k = 5$가 가장 작고, 양 끝의 값은 그 세 배 가까이 됩니다.
:::

:::example[여섯 걸음의 경로를 세어 보기]
$m = 3$이면 마지막으로 $0$에 있던 시각이 $0, 2, 4, 6$인 경로는 차례로 $20, 12, 12, 20$개이고 합은 $64$입니다. $k = 1$일 때 $2k + 1 = 3 = m$이므로 (3)의 (ii)대로 $k = 1$과 $k = 2$의 값이 같습니다. 시각 $3$부터 $6$까지 $0$에 있지 않은 경로는 $20 + 12 = 32$개로 꼭 절반입니다.
:::

:::counterexample[m = 2 의 뒤쪽 절반]
$m = 2$이면 시각 $2, 3, 4$에 $0$에 있지 않을 확률은 $\tfrac12$이 아닙니다. (1)에 의해 $\mathsf{L}_4 = 0$일 확률 $u_4 = \tfrac38$이고, (4)의 식도 $\tfrac12(1 - \tfrac14) = \tfrac38$입니다. $m$이 짝수이면 $\mathsf{L}_{2m} = m$인 경로가 있어서 대칭인 두 사건의 확률의 합이 $1$보다 작습니다. $m$이 커지면 $u_m$이 $0$으로 가므로 이 확률은 $\tfrac12$로 갑니다.
:::

## 확인 질문

:::check[m = 0 과 m = 1 에서 분포는 무엇인가?]
$m = 0$이면 경로가 하나이고 $\mathsf{L}_0 = 0$이며 확률은 $u_0 u_0 = 1$입니다. $m = 1$이면 $\mathsf{L}_2$의 값은 $0$과 $2$이고 확률은 둘 다 $\tfrac12$입니다. 두 걸음의 네 경로 가운데 둘은 $0$으로 돌아오고 둘은 돌아오지 않습니다.
:::

:::check[(2)를 이항계수의 등식으로 쓰면 무엇이 되는가?]
$u_{2k} = C(2k, k)/4^k$이므로 양변에 $4^m$을 곱하면
$$
\begin{aligned}
&\sum_{k=0}^{m} C(2k, k)\,C(2m - 2k, m - k) \\
&\quad = 4^m
\end{aligned}
$$
입니다. $m = 2$이면 $1 \cdot 6 + 2 \cdot 2 + 6 \cdot 1 = 16$입니다.
:::
