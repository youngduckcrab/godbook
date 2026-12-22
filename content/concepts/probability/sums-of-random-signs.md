---
title: 공정한 부호의 합
title_en: Sums of Fair Random Signs
aliases: [공정한 부호, 대칭 단순 걷기의 위치, random signs, Rademacher random variables, sum of fair signs]
kind: proposition
field: probability
msc: ["60G50", "60F05"]
level: undergrad
summary: 값이 1 과 −1 이고 확률이 1/2 씩인 서로 독립인 확률변수 m 개의 합 T_m 의 넷째까지의 적률을 구하고, |T_m|³ 의 기댓값이 √3·m√m 이하라는 것, T_m/√m 이 표준정규 누적함수로 분포수렴한다는 것, T_{2k} 가 0 일 확률이 C(2k, k)/4^k 라는 것을 증명한다.
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, finite-sum-of-reals, binomial-coefficient, even-and-odd, discrete-probability-space, uniform-distribution, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, joint-distribution, expectation, expectation-from-distribution, linearity-of-expectation, expectation-of-product-of-independent, variance, cauchy-schwarz-inequality-for-expectations, product-probability-space, binomial-distribution, standard-normal-cumulative-function, normal-cumulative-function-values, de-moivre-laplace-for-bernoulli-trials, cumulative-distribution-function, convergence-in-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1 Random Walks in Euclidean Space, 소절 Random Walks on the Real Line 과 Returns and First Returns, Theorem 12.1 p.472–473 (23776–23827줄); 9.2 Central Limit Theorem for Discrete Independent Trials, 연습문제 2 p.354 (17809–17812줄); 1.1 Simulation of Discrete Probabilities, Example 1.4 p.5–6 (403–447줄); 4.1 Discrete Conditional Probability, 연습문제 7 p.151 (7619–7625줄)"
    checked: original
    note: "12.1절은 값이 ±1 이고 확률이 1/2 씩인 X_n 의 합 S_n 을 직선 위의 걷기로 다루고, Theorem 12.1 이 시각 2m 에 원점으로 돌아올 확률을 u_{2m} = C(2m, m)2^{−2m}, 홀수 시각에는 0 이라고 한다. (4)와, m 이 홀수일 때를 묻는 확인 질문의 답이 이것이고, 출처의 증명은 원점에서 시작해 원점에서 끝나는 길의 개수를 세는 것이며 이 항목은 이항분포로 옮겨 쓴다. 9.2절 연습문제 2 는 같은 걷기가 100걸음 뒤 출발점에서 10걸음보다 멀리 있을 확률을 어림하게 한다. 예시 '백 걸음 뒤에 열 걸음 안에 있을 확률'은 그 여사건이다. 1.1절의 Example 1.4 는 공정한 동전을 40번 던져 앞면이면 1페니를 따고 뒷면이면 1페니를 잃는 놀이로 T_40 과 같은 대상을 다루고, 딴 돈이 0 일 확률이 가장 크리라고 추측한 뒤 모의실험의 결과를 보인다. 4.1절 연습문제 7 은 동전 두 번의 첫째가 앞면, 둘째가 앞면, 둘이 같다는 세 사건이 쌍마다 독립이지만 독립이 아님을 보이게 한다. 반례의 세 부호는 이 세 사건을 1 과 −1 로 적은 것이다. 적률 (1), (2)는 이 사이트의 기댓값 항목으로 증명했다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 서로 독립인 확률변수는 [[independent-random-variables|독립인 확률변수]]의 것이다. 기댓값 $\mathbb{E}$와 $|X|$는 [[expectation|기댓값]]의 것, 확률변수의 합 $X_1 + \cdots + X_m$은 [[linearity-of-expectation|기댓값의 선형성]]의 것, $\operatorname{Var}$는 [[variance|분산]]의 것이다. 확률변수 $X$와 자연수 $r$에 대하여 $\omega$에서의 값이 $X(\omega)^r$, $|X(\omega)|^r$인 확률변수를 $X^r$, $|X|^r$로 쓴다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고 실수로 본다. 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이며, 확률공간의 열에 관한 말과 분포수렴은 [[cumulative-distribution-function|누적분포함수]]와 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다.

**공정한 부호.** 이산 확률공간 위의 확률변수 $\zeta$가
$$
P(\zeta = 1) = P(\zeta = -1) = \tfrac12
$$
을 만족할 때 $\zeta$를 **공정한 부호**(fair random sign)라 한다. 치환의 부호와는 다른 말이다.

**합 $T_m$.** $m$을 $0$ 이상인 정수라 하고, 이산 확률공간 $(\Omega, m_\Omega)$ 위에 서로 독립인 공정한 부호 $\zeta_1, \dots, \zeta_m$이 정해져 있다고 하자. $1 \le m$이면 $T_m = \zeta_1 + \cdots + \zeta_m$으로, $m = 0$이면 $T_0$을 값이 $0$인 상수 확률변수로 둔다. $m = 0$일 때는 부호에 관한 가정이 없다.

다음이 성립한다.

1. (적률) $T_m$, $T_m^2$, $T_m^3$, $T_m^4$의 기댓값이 있고
   $$
   \begin{aligned}
   \mathbb{E}(T_m) &= 0, \\
   \mathbb{E}(T_m^2) &= m, \\
   \mathbb{E}(T_m^3) &= 0, \\
   \mathbb{E}(T_m^4) &= 3m^2 - 2m \le 3m^2
   \end{aligned}
   $$
   이다. 특히 $T_m$의 분산이 있고 $\operatorname{Var}(T_m) = m$이다.
2. (절대 셋째 적률) $|T_m|^3$의 기댓값이 있고
   $$
   \mathbb{E}(|T_m|^3) \le \sqrt{3}\,m\sqrt{m}
   $$
   이다.
3. (분포수렴) 자연수 $m$마다 이산 확률공간 $(\Omega_m, m_m)$과 그 위의 서로 독립인 공정한 부호 $\zeta_{m,1}, \dots, \zeta_{m,m}$이 정해져 있고 $T_m = \zeta_{m,1} + \cdots + \zeta_{m,m}$이라 하자. $m$이 커질 때 $T_m/\sqrt{m}$은 $\Phi$로 분포수렴한다. 따라서 양의 실수 $c$에 대하여 $m$번째 항이 $P_m(|T_m| \le c\sqrt{m})$인 수열은 $\Phi(c) - \Phi(-c)$로 수렴한다.
4. ($0$으로 돌아올 확률) $k$가 $0$ 이상인 정수이고 $m = 2k$이면
   $$
   P(T_{2k} = 0) = \frac{C(2k, k)}{4^k}
   $$
   이다.
5. (그런 부호가 있다) 자연수 $m$에 대하여, $\{1, -1\}$ 위의 균등 확률공간 $m$개의 곱 확률공간의 좌표 함수 $\zeta_1, \dots, \zeta_m$은 서로 독립인 공정한 부호이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and mutually independent random variables as in the entry on independent random variables. The expected value $\mathbb{E}$ and $|X|$ are as in the entry on expected value, sums $X_1 + \cdots + X_m$ of random variables as in the entry on linearity of expectation, and $\operatorname{Var}$ as in the entry on variance. For a random variable $X$ and a natural number $r$, we write $X^r$, $|X|^r$ for the random variables with values $X(\omega)^r$, $|X(\omega)|^r$ at $\omega$. The binomial coefficient $C(n, k)$ is regarded as a real number. Square roots are as in the entry on the existence of square roots, the terminology for sequences of probability spaces and convergence in distribution are as in the entries on cumulative distribution functions and on convergence in distribution to a continuous distribution function, and $\Phi$ is the standard normal cumulative distribution function.

**Fair signs.** A random variable $\zeta$ on a discrete probability space with
$$
P(\zeta = 1) = P(\zeta = -1) = \tfrac12
$$
is called a **fair random sign**. This is unrelated to the sign of a permutation.

**The sum $T_m$.** Let $m$ be a nonnegative integer, and suppose mutually independent fair signs $\zeta_1, \dots, \zeta_m$ are given on a discrete probability space $(\Omega, m_\Omega)$. Put $T_m = \zeta_1 + \cdots + \zeta_m$ if $1 \le m$, and let $T_0$ be the constant random variable with value $0$. When $m = 0$ there is no assumption about signs.

The following hold.

1. (Moments) $T_m$, $T_m^2$, $T_m^3$, $T_m^4$ have expected values, and
   $$
   \begin{aligned}
   \mathbb{E}(T_m) &= 0, \\
   \mathbb{E}(T_m^2) &= m, \\
   \mathbb{E}(T_m^3) &= 0, \\
   \mathbb{E}(T_m^4) &= 3m^2 - 2m \le 3m^2 .
   \end{aligned}
   $$
   In particular $T_m$ has a variance and $\operatorname{Var}(T_m) = m$.
2. (Absolute third moment) $|T_m|^3$ has an expected value, and
   $$
   \mathbb{E}(|T_m|^3) \le \sqrt{3}\,m\sqrt{m} .
   $$
3. (Convergence in distribution) Suppose that for each natural number $m$ a discrete probability space $(\Omega_m, m_m)$ and mutually independent fair signs $\zeta_{m,1}, \dots, \zeta_{m,m}$ on it are given, and let $T_m = \zeta_{m,1} + \cdots + \zeta_{m,m}$. As $m$ grows, $T_m/\sqrt{m}$ converges in distribution to $\Phi$. Hence, for a positive real $c$, the sequence with $m$th term $P_m(|T_m| \le c\sqrt{m})$ converges to $\Phi(c) - \Phi(-c)$.
4. (Probability of returning to $0$) If $k$ is a nonnegative integer and $m = 2k$, then
   $$
   P(T_{2k} = 0) = \frac{C(2k, k)}{4^k} .
   $$
5. (Such signs exist) For a natural number $m$, the coordinate functions $\zeta_1, \dots, \zeta_m$ of the product probability space of $m$ copies of the uniform probability space on $\{1, -1\}$ are mutually independent fair signs.
:::

## 직관

곧은길 위에 서서 동전을 던져 앞면이면 오른쪽으로, 뒷면이면 왼쪽으로 한 걸음씩 옮긴다고 합시다. $m$걸음 뒤의 자리가 $T_m$입니다. 왼쪽과 오른쪽이 공평하므로 평균 자리는 $0$입니다. 그러나 떠난 자리 가까이에만 머물지는 않습니다. (1)에 의해 거리의 제곱의 평균이 정확히 걸음 수 $m$이어서, 거리는 대략 $\sqrt{m}$만큼입니다. $100$걸음을 걸어도 보통은 $10$걸음쯤 떨어진 곳에 있다는 말입니다.

홀수 번째 적률이 $0$인 것은 왼쪽과 오른쪽을 바꾸어도 확률이 같기 때문이고, 증명에서는 $\zeta$와 $\zeta^3$의 기댓값이 $0$이라는 것으로 나타납니다. 짝수 번째 적률의 계산에서는 $\zeta^2$과 $\zeta^4$이 확률 $1$로 $1$이라는 것과, 새 걸음이 지금까지의 자리와 독립이라는 것을 씁니다. (2)는 넷째 적률까지 알면 그 사이의 절대 셋째 적률을 코시–슈바르츠 부등식으로 누를 수 있다는 것입니다.

(3)은 새로운 정리가 아니라 드무아브르–라플라스 정리를 옮겨 적은 것입니다. 앞면을 $1$, 뒷면을 $0$으로 세던 것을 앞면을 $1$, 뒷면을 $-1$로 센 것뿐이고, 한 걸음의 평균이 $0$이고 분산이 $1$이어서 식이 $T_m/\sqrt{m}$으로 짧아집니다.

## 증명

:::idea
(1)은 $m$에 대한 귀납이다. $T_{m+1} = T_m + \zeta_{m+1}$을 전개하고, 두 확률변수가 독립이라는 것과 $\zeta$의 네 적률이 $0, 1, 0, 1$이라는 것을 쓴다. (2)는 $|T|^3 = |T| \cdot T^2$에 코시–슈바르츠 부등식을 쓴다. (3)과 (4)는 $(1 + \zeta_j)/2$가 성공 확률 $\tfrac12$인 베르누이 확률변수라는 것으로 이항분포에 옮긴다.
:::

:::hint
$(T + \zeta)^4$을 전개한 다섯 항 가운데 $\zeta$의 홀수 거듭제곱이 든 항의 기댓값은 $0$입니다. 남는 세 항은 무엇일까요?
:::

:::hint
$X_j = (1 + \zeta_j)/2$로 두면 $T_m = 2(X_1 + \cdots + X_m) - m$입니다. $T_m/\sqrt{m}$을 $X_1 + \cdots + X_m$으로 써 보세요.
:::

:::proof
[[independent-random-variables|독립인 확률변수]]의 번호를 "독립의 (5)"처럼, [[expectation|기댓값]]의 번호를 "기댓값의 (5)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이고, 거듭제곱은 [[power-of-a-real-number]]의 것이다.

**부호 하나.** $\zeta$를 공정한 부호라 하자. $\zeta$는 $\{1, -1\}$ 위의 균등 분포를 따르므로 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (ii)에 의해, 자연수 $r$마다 $\zeta^r$의 기댓값이 있고 그 값은 $\tfrac12 \cdot 1^r + \tfrac12 \cdot (-1)^r$이다. 따라서
$$
\begin{aligned}
\mathbb{E}(\zeta) = \mathbb{E}(\zeta^3) &= 0, \\
\mathbb{E}(\zeta^2) = \mathbb{E}(\zeta^4) &= 1
\end{aligned}
$$
이다.

**1의 증명.** $0$ 이상인 정수 $m$에 관한 명제 $R_m$을 "어느 이산 확률공간 위의 서로 독립인 공정한 부호 $m$개의 합 $T_m$에 대해서도 (1)의 네 기댓값이 있고 네 등식이 성립한다"로 두고 [[mathematical-induction|수학적 귀납법]]을 쓴다.

$m = 0$이면 $T_0$과 그 거듭제곱은 값이 $0$인 상수 확률변수이므로 기댓값의 (4)에 의해 네 기댓값이 모두 $0$이고, $3 \cdot 0 - 2 \cdot 0 = 0$이다.

$R_m$이 참이라 하고 $\zeta_1, \dots, \zeta_{m+1}$을 서로 독립인 공정한 부호라 하자. $T = T_m$을 앞의 $m$개로 만든 합($m = 0$이면 상수 $0$), $\zeta = \zeta_{m+1}$로 두면 $T_{m+1} = T + \zeta$이다. $1 \le m$이면 독립의 (4)의 (i)에 의해 $\zeta_1, \dots, \zeta_m$은 서로 독립이므로 $R_m$을 $T$에 쓸 수 있고, 독립의 (5)에 의해 $T$와 $\zeta$는 독립이다. $m = 0$이면 $T$는 상수이고, 모든 실수 $x$, $y$에서 $P(T = x, \zeta = y) = P(T = x)\,P(\zeta = y)$이므로($x = 0$이면 두 쪽이 $P(\zeta = y)$이고 $x \ne 0$이면 두 쪽이 $0$이다) 역시 독립이다. 독립의 (2)의 (ii)에 의해 자연수 $i$, $j$마다 $T^i$와 $\zeta^j$는 독립이고, $i, j \le 4$이면 둘 다 기댓값이 있으므로 [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)에 의해 $\mathbb{E}(T^i\zeta^j) = \mathbb{E}(T^i)\,\mathbb{E}(\zeta^j)$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (2)를 되풀이해 쓰면 아래 네 전개식의 기댓값이 있고
$$
\begin{aligned}
\mathbb{E}(T + \zeta) &= 0 + 0 = 0, \\
\mathbb{E}\bigl((T + \zeta)^2\bigr) &= \mathbb{E}(T^2) + 2\,\mathbb{E}(T\zeta) \\
&\quad + \mathbb{E}(\zeta^2) \\
&= m + 0 + 1, \\
\mathbb{E}\bigl((T + \zeta)^3\bigr) &= \mathbb{E}(T^3) + 3\,\mathbb{E}(T^2\zeta) \\
&\quad + 3\,\mathbb{E}(T\zeta^2) + \mathbb{E}(\zeta^3) \\
&= 0 + 0 + 0 + 0
\end{aligned}
$$
이며
$$
\begin{aligned}
&\mathbb{E}\bigl((T + \zeta)^4\bigr) \\
&\quad = \mathbb{E}(T^4) + 4\,\mathbb{E}(T^3\zeta) \\
&\qquad + 6\,\mathbb{E}(T^2\zeta^2) \\
&\qquad + 4\,\mathbb{E}(T\zeta^3) + \mathbb{E}(\zeta^4) \\
&\quad = (3m^2 - 2m) + 0 + 6m + 0 + 1 \\
&\quad = 3(m + 1)^2 - 2(m + 1)
\end{aligned}
$$
이다. 마지막 등식은 두 쪽이 모두 $3m^2 + 4m + 1$이라는 것이다. 따라서 $R_{m+1}$이 참이고, 귀납법에 의해 모든 $R_m$이 참이다.

$0 \le 2m$이므로 $3m^2 - 2m \le 3m^2$이다. $\mathbb{E}(T_m^2) = m$은 실수이므로 $T_m$의 분산이 있고, [[variance|분산]]의 (2)에 의해 $\operatorname{Var}(T_m) = m - 0^2 = m$이다.

**2의 증명.** (1)에 의해 $\mathbb{E}(|T_m|^2) = \mathbb{E}(T_m^2) = m$이고 $\mathbb{E}\bigl((T_m^2)^2\bigr) = \mathbb{E}(T_m^4) = 3m^2 - 2m$이므로 $|T_m|$과 $T_m^2$은 분산이 있다. $|T_m|^3 = |T_m| \cdot T_m^2$이므로 [[cauchy-schwarz-inequality-for-expectations|기댓값의 코시–슈바르츠 부등식]]의 (1)에 의해 $|T_m|^3$의 기댓값이 있고, $0$ 이상이며,
$$
\begin{aligned}
\mathbb{E}(|T_m|^3) &\le \sqrt{m}\,\sqrt{3m^2 - 2m} \\
&\le \sqrt{m}\,\sqrt{3m^2} \\
&= \sqrt{3}\,m\sqrt{m}
\end{aligned}
$$
이다. 둘째 부등식과 마지막 등식은 [[square-root-exists|제곱근의 존재]]의 (2)에 의한 것이다.

**베르누이 확률변수로 옮기기.** 자연수 $m$과 (1)의 $\zeta_1, \dots, \zeta_m$에 대하여 $X_j = (1 + \zeta_j)/2$로 두자. $\{X_j = 1\} = \{\zeta_j = 1\}$, $\{X_j = 0\} = \{\zeta_j = -1\}$이므로 [[binomial-distribution|베르누이 분포와 이항분포]]의 (3)에 의해 $X_j$는 성공 확률이 $\tfrac12$인 베르누이 분포를 따르고, 독립의 (4)의 (ii)에 의해 $X_1, \dots, X_m$은 서로 독립이다. $B_m = X_1 + \cdots + X_m$으로 두면
$$
B_m = \frac{m + T_m}{2}, \qquad T_m = 2B_m - m
$$
이다.

**3의 증명.** 자연수 $m$마다 $(\Omega_m, m_m)$ 위에서 위의 $B_m$을 만들자. $p = q = \tfrac12$이면 $\sqrt{mpq} = \sqrt{m}/2$이므로
$$
\frac{B_m - mp}{\sqrt{mpq}} = \frac{T_m/2}{\sqrt{m}/2} = \frac{T_m}{\sqrt{m}}
$$
이다. [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 (4)와 (5)에 의해 모든 실수 $t$에서 $P_m(T_m/\sqrt{m} \le t)$의 수열은 $\Phi(t)$로 수렴한다. 곧 $T_m/\sqrt{m}$은 $\Phi$로 분포수렴한다. $\{|T_m| \le c\sqrt{m}\} = \{-c \le T_m/\sqrt{m} \le c\}$이고 $-c < c$이므로, 뒷문장은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (ii)이다.

**4의 증명.** $k = 0$이면 $T_0$은 상수 $0$이므로 왼쪽이 $1$이고, $C(0, 0)/4^0 = 1$이다. $1 \le k$라 하자. $T_{2k} = 2B_{2k} - 2k$이므로 $\{T_{2k} = 0\} = \{B_{2k} = k\}$이다. 베르누이 분포와 이항분포의 (4)에 의해 $B_{2k}$는 이항분포 $b_{2k,1/2}$를 따르므로
$$
\begin{aligned}
P(T_{2k} = 0) &= b_{2k,1/2}(k) \\
&= C(2k, k)\Bigl(\frac12\Bigr)^{k}\Bigl(\frac12\Bigr)^{k} \\
&= \frac{C(2k, k)}{4^k}
\end{aligned}
$$
이다.

**5의 증명.** [[uniform-distribution|균등 분포]]의 (1)에 의해 $\{1, -1\}$ 위의 균등 확률공간은 두 원소의 확률이 $\tfrac12$씩인 이산 확률공간이다. 독립의 (6)의 (i)에 의해 그 $m$개의 [[product-probability-space|곱 확률공간]]의 좌표 함수는 서로 독립이고 각각 이 균등 분포를 따른다. 곧 $P(\zeta_j = 1) = P(\zeta_j = -1) = \tfrac12$이다.
:::

## 예시와 반례

:::example[두 부호의 합]
$m = 2$이면 $T_2$의 값은 $-2$, $0$, $2$이고 확률은 차례로 $\tfrac14$, $\tfrac12$, $\tfrac14$입니다. $\mathbb{E}(T_2^2) = 4 \cdot \tfrac12 = 2$이고 $\mathbb{E}(T_2^4) = 16 \cdot \tfrac12 = 8$입니다. (1)의 식은 $3 \cdot 4 - 4 = 8$로 같습니다. $\mathbb{E}(|T_2|^3) = 8 \cdot \tfrac12 = 4$이고 (2)의 오른쪽은 $2\sqrt{6}$, 약 $4.90$입니다. (4)의 식은 $k = 1$에서 $C(2, 1)/4 = \tfrac12$로 $P(T_2 = 0)$과 같습니다.
:::

:::example[백 걸음 뒤에 열 걸음 안에 있을 확률]
(3)을 $c = 1$에 쓰면 $P_m(|T_m| \le \sqrt{m})$의 수열은 $\Phi(1) - \Phi(-1)$로 수렴하고, [[normal-cumulative-function-values|표준정규 누적함수의 값 어림]]의 (3)에 의해 이 극한은 $\tfrac23$과 $\tfrac34$ 사이에 있습니다. $m = 100$이면 $|T_{100}| \le 10$은 앞면의 수가 $45$ 이상 $55$ 이하라는 것이고, 이항확률을 직접 더하면 약 $0.7287$입니다. 극한은 약 $0.6827$이므로 $m = 100$에서는 아직 차가 약 $0.046$입니다. $T_{100}$의 값은 짝수뿐이고 끝점 $\pm 10$에 놓인 두 점의 확률이 함께 더해지기 때문에 이만큼 벌어집니다. $\{|T_m| \le \sqrt{m}\}$의 확률이 언제 극한에 가까워지는지는 (3)이 말해 주지 않습니다.
:::

:::counterexample[쌍마다 독립인 세 부호의 셋째 적률]
$\{1, -1\}$ 위의 균등 확률공간 두 개의 곱 확률공간에서 좌표 함수 $\zeta_1$, $\zeta_2$를 잡고 $\zeta_3 = \zeta_1\zeta_2$로 둡시다. 네 결과의 확률은 $\tfrac14$씩이고 $(\zeta_1, \zeta_2, \zeta_3)$의 값은 $(1, 1, 1)$, $(1, -1, -1)$, $(-1, 1, -1)$, $(-1, -1, 1)$입니다. 셋은 모두 공정한 부호이고, 어느 둘을 보아도 네 쌍의 값이 확률 $\tfrac14$씩이어서 쌍마다 독립입니다. 그러나 합의 값은 $3$이 한 번, $-1$이 세 번이므로 셋째 적률은 $(27 - 3)/4 = 6$이고 $0$이 아닙니다. 둘째 적률은 $(9 + 3)/4 = 3$으로 (1)과 같습니다. 귀납 단계는 $\zeta_3$이 합 $\zeta_1 + \zeta_2$와 독립이라는 것을 쓰는데, 여기서는 합이 $2$이면 $\zeta_3$이 $1$로 정해지므로 독립이 아닙니다.
:::

## 확인 질문

:::check[$T_4$의 분포를 써서 $\mathbb{E}(T_4^4)$를 구하고 (1)과 견주어 보라.]
$T_4$의 값은 $\pm 4$가 확률 $\tfrac1{16}$씩, $\pm 2$가 $\tfrac4{16}$씩, $0$이 $\tfrac6{16}$입니다. $\mathbb{E}(T_4^4) = 2 \cdot 256 \cdot \tfrac1{16} + 2 \cdot 16 \cdot \tfrac4{16} = 32 + 8 = 40$이고, (1)의 식은 $3 \cdot 16 - 8 = 40$입니다. $P(T_4 = 0) = \tfrac6{16}$은 (4)의 $C(4, 2)/4^2$과 같습니다.
:::

:::check[$m$이 홀수일 때 $P(T_m = 0)$은 얼마인가?]
$0$입니다. $B_m = (m + T_m)/2$는 확률 $1$로 $0$ 이상 $m$ 이하인 정수이므로, 확률 $1$로 $T_m = 2B_m - m$은 홀수입니다. 홀수는 $0$이 아닙니다. (4)가 짝수 번째만 말하는 까닭이 이것입니다.
:::
