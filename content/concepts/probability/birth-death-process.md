---
title: 출생–사망 과정
title_en: Birth–Death Processes
aliases: [출생사망과정, 생사 과정, 출생 비율, 사망 비율, M/M/s 대기행렬, M/M/1/N 대기행렬, birth-death process, birth-and-death chain, M/M/s queue, M/M/1/N queue]
kind: theorem
field: probability
msc: ["60J80", "60K25"]
level: undergrad
summary: "0 이상의 정수 위에서 한 칸씩만 오르내리는 연속시간 연쇄의 정상측도를 이웃한 비율의 비의 곱으로 구하고, 두 급수의 합이 유한한지로 되돌아오지 않는 경우, 영으로 되돌아오는 경우, 양으로 되돌아오는 경우를 가른다. 자리의 수나 창구의 수가 유한한 대기행렬의 정상분포를 구한다."
requires: [stationary-distribution-in-continuous-time, uniformized-transition-semigroup, recurrence-by-a-lyapunov-function, sum-of-nonnegative-terms-over-a-set, geometric-series]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "6.3절, Exemple 6.3.8 (p.91), 7.2절, Exemple 7.2.2 (pp.99–100), Exemple 7.2.3 (pp.100–101), 7.4절, Exercice 7.2 (p.105)"
    checked: original
    note: "Exemple 6.3.8 은 상태가 0 부터 N 까지인 출생–사망 과정의 정상분포를 상세 균형으로 구한다((5)). Exemple 7.2.2 와 7.2.3 이 (6)의 두 대기행렬이고, 바쁜 창구의 수의 평균이 λ/μ 인 것은 (7.2.14)–(7.2.16)이다. 출처는 λ/μ 가 s 이상일 때 정상분포가 없다고 적고, 이 예들에서 되돌아오는지는 말하지 않는다. 예시 '의자가 둘인 이발소'는 Exercice 7.2 의 미용실과 비율과 자리의 수가 같다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.2절, Example 5.2.9 (p.74)"
    checked: original
    note: "0 이상의 정수 위의 출생–사망 과정에서 (2)의 정상분포와 그것이 있을 조건을 적고, 균형 방정식에 바로 넣어 확인할 수 있다고 말한다. (3)의 되돌아옴의 판정은 이 예에서 다루지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
비율행렬, 균등화 상수, 비율행렬의 기약은 [[uniformized-transition-semigroup|비율행렬과 전이 반군]]의 것이고, 비율행렬의 정상측도와 정상분포, 상세 균형, 되돌아온다, 되돌아오지 않는다, 양으로·영으로 되돌아온다는 것은 [[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]]의 것이다. $[0, \infty]$에서의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이고, 빈 곱은 $1$이다.

**출생–사망 과정.** $S = \mathbb{Z}_{\ge 0}$이라 하고, 양의 실수 $\lambda_n$($n \ge 0$)과 $\mu_n$($n \ge 1$)이 위로 유계라 하자. $\mu_0 = 0$으로 둔다. 비율행렬
$$
\begin{gathered}
q(n, n+1) = \lambda_n \ (n \ge 0), \\
q(n, n-1) = \mu_n \ (n \ge 1), \\
q(n, n) = -(\lambda_n + \mu_n)
\end{gathered}
$$
(나머지 $q(n, m)$은 $0$)의 연속시간 마르코프 연쇄를 **출생–사망 과정**(birth–death process)이라 하고, $\lambda_n$을 상태 $n$의 **출생 비율**, $\mu_n$을 **사망 비율**이라 한다. $n \ge 0$에 대하여
$$
\begin{aligned}
\gamma(n) &= \prod_{k=1}^{n} \frac{\lambda_{k-1}}{\mu_k}, \\
\rho_n &= \prod_{k=1}^{n} \frac{\mu_k}{\lambda_k}
\end{aligned}
$$
로 둔다. $\gamma(0) = \rho_0 = 1$이고 $\rho_n = \dfrac{\lambda_0}{\lambda_n\,\gamma(n)}$이다.

다음이 성립한다. (1)–(4)의 $q$는 위의 것이다.

1. (정상측도) $q$는 기약이다. $\gamma$는 $q$에 대하여 상세 균형을 이루는 정상측도이고, $q$의 모든 정상측도는 $\gamma$의 양수배이다.
2. (정상분포) $q$의 정상분포가 있는 것은 정확히 $s = \sum_{n=0}^{\infty} \gamma(n) < \infty$일 때이고, 이때 정상분포는 $\pi(n) = \dfrac{\gamma(n)}{s}$ 하나뿐이다.
3. (되돌아옴) $q$가 되돌아오는 것은 정확히 $\sum_{n=0}^{\infty} \rho_n = \infty$일 때이다.
4. (세 경우) $\sum \rho_n < \infty$이면 $q$는 되돌아오지 않고 $\sum \gamma(n) = \infty$이다. $\sum \rho_n = \infty$이고 $\sum \gamma(n) = \infty$이면 $q$는 영으로 되돌아온다. $\sum \gamma(n) < \infty$이면 $\sum \rho_n = \infty$이고 $q$는 양으로 되돌아온다.
5. (상태가 유한 개일 때) $N$을 자연수라 하고, $S = \{0, \dots, N\}$에서 $0 \le n < N$이면 $q(n, n+1) = \lambda_n > 0$, $1 \le n \le N$이면 $q(n, n-1) = \mu_n > 0$이고 이웃하지 않은 두 상태 사이의 비율은 $0$이라 하자. $q$는 기약이고 양으로 되돌아오며, 정상분포는
   $$
   \pi(n) = \frac{\gamma(n)}{\gamma(0) + \dots + \gamma(N)}
   $$
   이다.
6. (두 대기행렬) $\lambda$, $\mu$가 양의 실수이고 $r = \dfrac{\lambda}{\mu}$라 하자.
   - (i) (자리가 $N$개인 줄, M/M/1/N) (5)에서 모든 $\lambda_n = \lambda$, $\mu_n = \mu$이면 $r \ne 1$일 때 $\pi(n) = \dfrac{(1 - r)\,r^n}{1 - r^{N+1}}$이고, $r = 1$일 때 $\pi(n) = \dfrac{1}{N + 1}$이다.
   - (ii) (창구가 $s_0$개인 줄, M/M/s) $s_0$이 자연수이고 $\lambda_n = \lambda$, $\mu_n = \min\{n, s_0\}\,\mu$이면
     $$
     \begin{aligned}
     \gamma(n) &= \frac{r^n}{n!} \ \ (n \le s_0), \\
     \gamma(n) &= \frac{r^{s_0}}{s_0!}\Bigl(\frac{r}{s_0}\Bigr)^{n - s_0} \\
     &\qquad (n \ge s_0)
     \end{aligned}
     $$
     이다. $r < s_0$이면 양으로 되돌아오고, $r = s_0$이면 영으로 되돌아오고, $r > s_0$이면 되돌아오지 않는다. $r < s_0$일 때 정상분포 $\pi$에서 일하는 창구의 수의 평균은
     $$
     \sum_{n=0}^{\infty} \min\{n, s_0\}\,\pi(n) = r
     $$
     이다.
:::

:::english
Rate matrices, uniformization constants and irreducibility of a rate matrix are as in the entry on rate matrices and transition semigroups; stationary measures and stationary distributions of a rate matrix, detailed balance, and being recurrent, transient, positive recurrent and null recurrent are as in the entry on stationary distributions and convergence in continuous time. Sums in $[0, \infty]$ are as in the entry on sums of nonnegative terms over a set, and an empty product is $1$.

**Birth–death processes.** Let $S = \mathbb{Z}_{\ge 0}$ and let positive real numbers $\lambda_n$ ($n \ge 0$) and $\mu_n$ ($n \ge 1$) be bounded above. Put $\mu_0 = 0$. The continuous-time Markov chain with rate matrix
$$
\begin{gathered}
q(n, n+1) = \lambda_n \ (n \ge 0), \\
q(n, n-1) = \mu_n \ (n \ge 1), \\
q(n, n) = -(\lambda_n + \mu_n)
\end{gathered}
$$
(all other $q(n, m)$ being $0$) is called a **birth–death process**; $\lambda_n$ is called the **birth rate** and $\mu_n$ the **death rate** in state $n$. For $n \ge 0$ put
$$
\begin{aligned}
\gamma(n) &= \prod_{k=1}^{n} \frac{\lambda_{k-1}}{\mu_k}, \\
\rho_n &= \prod_{k=1}^{n} \frac{\mu_k}{\lambda_k}.
\end{aligned}
$$
Then $\gamma(0) = \rho_0 = 1$ and $\rho_n = \dfrac{\lambda_0}{\lambda_n\,\gamma(n)}$.

The following hold. In (1)–(4), $q$ is as above.

1. (Stationary measures) $q$ is irreducible. $\gamma$ is a stationary measure satisfying detailed balance with respect to $q$, and every stationary measure of $q$ is a positive multiple of $\gamma$.
2. (Stationary distribution) $q$ has a stationary distribution if and only if $s = \sum_{n=0}^{\infty} \gamma(n) < \infty$, and then the only stationary distribution is $\pi(n) = \dfrac{\gamma(n)}{s}$.
3. (Recurrence) $q$ is recurrent if and only if $\sum_{n=0}^{\infty} \rho_n = \infty$.
4. (Three cases) If $\sum \rho_n < \infty$, then $q$ is transient and $\sum \gamma(n) = \infty$. If $\sum \rho_n = \infty$ and $\sum \gamma(n) = \infty$, then $q$ is null recurrent. If $\sum \gamma(n) < \infty$, then $\sum \rho_n = \infty$ and $q$ is positive recurrent.
5. (Finitely many states) Let $N$ be a natural number, and on $S = \{0, \dots, N\}$ let $q(n, n+1) = \lambda_n > 0$ for $0 \le n < N$ and $q(n, n-1) = \mu_n > 0$ for $1 \le n \le N$, the rate between two states that are not neighbours being $0$. Then $q$ is irreducible and positive recurrent, and its stationary distribution is
   $$
   \pi(n) = \frac{\gamma(n)}{\gamma(0) + \dots + \gamma(N)}.
   $$
6. (Two queues) Let $\lambda$ and $\mu$ be positive real numbers and $r = \dfrac{\lambda}{\mu}$.
   - (i) (A line with $N$ places, M/M/1/N) If all $\lambda_n = \lambda$ and $\mu_n = \mu$ in (5), then $\pi(n) = \dfrac{(1 - r)\,r^n}{1 - r^{N+1}}$ when $r \ne 1$, and $\pi(n) = \dfrac{1}{N + 1}$ when $r = 1$.
   - (ii) (A line with $s_0$ servers, M/M/s) If $s_0$ is a natural number, $\lambda_n = \lambda$ and $\mu_n = \min\{n, s_0\}\,\mu$, then
     $$
     \begin{aligned}
     \gamma(n) &= \frac{r^n}{n!} \ \ (n \le s_0), \\
     \gamma(n) &= \frac{r^{s_0}}{s_0!}\Bigl(\frac{r}{s_0}\Bigr)^{n - s_0} \\
     &\qquad (n \ge s_0)
     \end{aligned}
     $$
     It is positive recurrent if $r < s_0$, null recurrent if $r = s_0$ and transient if $r > s_0$. If $r < s_0$, the mean number of busy servers under the stationary distribution $\pi$ is
     $$
     \sum_{n=0}^{\infty} \min\{n, s_0\}\,\pi(n) = r.
     $$
:::

## 직관

연못의 물고기 수를 세고 있다고 합시다. 물고기는 한 마리씩 태어나고 한 마리씩 죽습니다. 수가 $n$일 때 태어나는 비율이 $\lambda_n$, 죽는 비율이 $\mu_n$입니다. 줄을 선 손님의 수도 마찬가지입니다. 손님이 오면 하나 늘고, 일을 마치면 하나 줄어듭니다. 이런 연쇄는 이웃한 두 수 사이만 오가므로 계산이 놀랄 만큼 쉬워집니다.

$n$과 $n + 1$ 사이에 담을 하나 세워 봅시다. 왼쪽에서 오른쪽으로 가려면 이 담을 넘어야 하고, 돌아올 때에도 이 담을 넘어야 합니다. 오래 지켜보면 넘어간 횟수와 넘어온 횟수는 많아야 하나 차이 납니다. 그러니 머무는 모습이 변하지 않는 상태에서는 $\pi(n)\lambda_n = \pi(n+1)\mu_{n+1}$이어야 합니다. 담마다 이 식을 세워 왼쪽부터 차례로 풀면 $\gamma$가 나옵니다.

멀리 달아나 돌아오지 않을지는 다른 급수가 정합니다. $\rho_n$은 $n$과 $n + 1$ 사이를 넘어가기가 얼마나 힘든지를 재는 수로 읽을 수 있습니다. 죽는 비율이 태어나는 비율보다 큰 상태를 많이 지나야 할수록 $\rho_n$이 큽니다. 이 힘든 정도를 모두 더해도 유한하면 무한히 먼 곳도 끝내 닿을 수 있는 거리에 있는 셈이고, 연쇄는 달아납니다. 합이 무한하면 언제나 돌아옵니다. 돌아오더라도 $\gamma$의 합이 무한하면 돌아오는 데 걸리는 시간의 평균이 무한합니다.

## 증명

:::idea
이웃한 상태 사이의 상세 균형이 $\gamma$를 정한다. 되돌아옴은 $h(n) = \rho_0 + \dots + \rho_{n-1}$이 $0$을 뺀 모든 상태에서 한 걸음의 평균이 자기 자신인 함수라는 것에서 판정한다.
:::

:::hint
$n \ge 1$에서 $\lambda_n\rho_n = \mu_n\rho_{n-1}$이다.
:::

:::hint
$\sum \rho_n$이 유한한 값 $H$이면 $H - h$를 본다.
:::

:::proof
$c$를 $q$의 균등화 상수, $R = R^{(c)}$라 하자. [[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]]의 번호를 "정상의 (n)"으로 인용한다. $\lambda_n$과 $\mu_n$이 위로 유계이므로 $q$는 비율행렬이다.

**(1)** 이웃한 두 상태 사이의 비율이 양쪽 모두 양수이므로 어느 두 상태 사이에도 [[uniformized-transition-semigroup|비율행렬과 전이 반군]]의 (4)의 (iii)의 길이 있고 $q$는 기약이다. $\gamma(n+1)\mu_{n+1} = \gamma(n)\lambda_n$이므로 이웃한 상태에서 상세 균형의 등식이 성립하고, 다른 두 상태에서는 양쪽이 $0$이거나 같은 식이다. 정상의 (3)에 의해 $\gamma$는 정상측도이다.

$\gamma'$이 정상측도라 하자. $d_n = \gamma'(n+1)\mu_{n+1} - \gamma'(n)\lambda_n$으로 두면, 상태 $0$의 균형 방정식 $\gamma'(1)\mu_1 = \gamma'(0)\lambda_0$에서 $d_0 = 0$이다. $n \ge 1$의 균형 방정식
$$
\begin{aligned}
&\gamma'(n-1)\lambda_{n-1} + \gamma'(n+1)\mu_{n+1} \\
&\quad = \gamma'(n)(\lambda_n + \mu_n)
\end{aligned}
$$
은 $d_n = d_{n-1}$이라는 것이므로 모든 $d_n = 0$이다. 따라서 $\gamma'(n+1) = \gamma'(n)\frac{\lambda_n}{\mu_{n+1}}$이고 $\gamma' = \gamma'(0)\gamma$이다. $\gamma'$의 값이 모두 $0$은 아니므로 $\gamma'(0) > 0$이다.

**(2)** (1)과 정상의 (4)의 (ii), (iii)이다.

**(3)** $h(n) = \sum_{k=0}^{n-1} \rho_k$로 두면 $h(0) = 0$이고 $h$는 순증가한다. $n \ge 1$이면 $\lambda_n\rho_n = \mu_n\rho_{n-1}$이므로
$$
\begin{aligned}
&c\bigl((Rh)(n) - h(n)\bigr) \\
&= \lambda_n(h(n+1) - h(n)) \\
&\quad - \mu_n(h(n) - h(n-1)) \\
&= \lambda_n\rho_n - \mu_n\rho_{n-1} = 0
\end{aligned} \quad (*)
$$
이고, $n = 0$에서는 $c((Rh)(0) - h(0)) = \lambda_0\rho_0 = \lambda_0$이다.

$\sum \rho_n = \infty$이면 $h$가 한없이 커지므로 어떤 실수 $C$에서도 $\{n : h(n) \le C\}$는 유한집합이고, $n \ge 1$에서 $(Rh)(n) = h(n)$이다. [[recurrence-by-a-lyapunov-function|함수 하나로 하는 되돌아옴의 판정]]의 (1)을 $D = \{0\}$으로 쓰면 $R$은 되돌아오는 연쇄이다. $\sum \rho_n = H < \infty$이면 $g = H - h$는 값이 $0$ 이상이고 상수함수가 아니다. $(*)$에 의해 $n \ge 1$에서 $(Rg)(n) = g(n)$이고, $(Rg)(0) = g(0) - \frac{\lambda_0}{c} \le g(0)$이다. 같은 항목의 (4)에 의해 $R$은 되돌아오지 않는 연쇄이다. $R$의 되돌아옴이 $q$의 되돌아옴이다(정상의 (4)의 (i)).

**(4)** $\sum \gamma(n) < \infty$이면 정상분포가 있으므로 정상의 (4)의 (ii)에 의해 $q$는 양으로 되돌아오고, (3)에 의해 $\sum \rho_n = \infty$이다. 나머지는 이것의 대우와 (2), (3)이다.

**(5)** (1)과 같이 $q$는 기약이고 $\gamma$는 상세 균형을 이룬다. 합이 유한하므로 정상의 (4)의 (ii), (iii)에 의해 $\gamma$를 그 합으로 나눈 것이 정상분포이고 $q$는 양으로 되돌아온다.

**(6)** (i) $\gamma(n) = r^n$이고 $r \ne 1$이면 $\sum_{n=0}^{N} r^n = \frac{1 - r^{N+1}}{1 - r}$이다.

(ii) $n \le s_0$이면 $\gamma(n) = \prod_{k=1}^{n} \frac{r}{k}$이고, 그 뒤로는 한 칸마다 $\frac{r}{s_0}$가 곱해진다. $n \ge s_0$이면 $\rho_n = \rho_{s_0}\bigl(\frac{s_0}{r}\bigr)^{n - s_0}$이다. [[geometric-series|등비급수]]에 의해 $\sum \gamma(n) < \infty$인 것은 정확히 $r < s_0$일 때이고, $\sum \rho_n < \infty$인 것은 정확히 $\frac{s_0}{r} < 1$일 때이다. 세 경우는 (4)에서 나온다. $r < s_0$이면 상세 균형에 의해 $n \ge 1$에서 $\min\{n, s_0\}\,\mu\,\pi(n) = \lambda\,\pi(n-1)$이므로 양쪽을 더해 $\mu\sum_{n \ge 1} \min\{n, s_0\}\,\pi(n) = \lambda$이다.
:::

## 예시와 반례

:::example[의자가 둘인 이발소]
이발사가 한 명이고 자르고 있는 손님까지 셋이 들어갈 수 있는 이발소에 손님이 한 시간에 평균 $5$명 오고, 한 명을 자르는 데 평균 $15$분이 걸린다고 합시다. 자리가 없으면 손님은 돌아갑니다. $\lambda = 5$, $\mu = 4$, $r = \tfrac{5}{4}$, $N = 3$이므로 $\gamma = (1, \tfrac{5}{4}, \tfrac{25}{16}, \tfrac{125}{64})$이고 합은 $\tfrac{369}{64}$입니다. 가게가 꽉 차 있을 확률은 $\tfrac{125}{369} \approx 0.339$, 비어 있을 확률은 $\tfrac{64}{369} \approx 0.173$입니다. $r > 1$이어도 자리가 유한하므로 정상분포가 있습니다.
:::

:::example[창구를 하나 더 열면]
손님이 비율 $\lambda = 3$으로 오고 창구 하나가 비율 $\mu = 2$로 일을 처리한다고 합시다. 창구가 하나이면 $r = \tfrac{3}{2} > 1$이어서 되돌아오지 않습니다. 줄은 끝없이 길어집니다. 창구가 둘이면 $r < 2$이므로 양으로 되돌아옵니다. $\gamma(0) = 1$이고 $n \ge 1$에서 $\gamma(n) = \tfrac{3}{2}(\tfrac{3}{4})^{n-1}$이므로 합은 $1 + 6 = 7$이고, 아무도 없을 확률은 $\tfrac{1}{7}$입니다. 일하는 창구의 수의 평균은 $\tfrac{3}{2}$입니다.
:::

:::counterexample[언제나 줄어드는 쪽이 우세해도 정상분포가 없을 수 있다]
모든 $n$에서 $\lambda_n < \mu_n$이어도 정상분포가 없을 수 있습니다. $\mu_n = 1$($n \ge 1$)이고 $\lambda_n = \tfrac{n+1}{n+2}$($n \ge 0$)라 합시다. $\gamma(n) = \tfrac{1}{2} \cdot \tfrac{2}{3} \cdots \tfrac{n}{n+1} = \tfrac{1}{n+1}$이므로 합이 무한하고, $\rho_n = \tfrac{\lambda_0}{\lambda_n\gamma(n)} = \tfrac{n+2}{2}$의 합도 무한합니다. 줄어드는 비율이 늘어나는 비율보다 크지만 그 차이가 $0$으로 줄어들어, 영으로 되돌아옵니다.
:::

:::counterexample[사망 비율 하나가 $0$이면 기약이 아니다]
$\mu_1 = 0$으로 바꾸고 다른 비율은 양수로 두면 $1$에서 $0$으로 갈 수 없습니다. $0$에서 출발하면 언젠가 $1$로 가고 다시는 $0$에 오지 않습니다. $\gamma$의 식은 $\mu_1$로 나누므로 뜻을 잃습니다. 이때에는 $\{1, 2, \dots\}$만 따로 떼어 살펴야 합니다.
:::

## 확인 질문

:::check[정상분포가 있으려면 $\sum \gamma(n)$만 보면 되는데, (3)은 왜 필요한가?]
정상분포가 없을 때 연쇄가 언젠가는 돌아오는지, 아니면 달아나는지를 가르기 위해서입니다. $\sum \gamma(n) = \infty$라는 것만으로는 둘 가운데 어느 쪽인지 알 수 없습니다.
:::

:::check[모든 비율에 양수 $a$를 곱하면 $\gamma$와 $\rho_n$은 달라지는가?]
둘 다 비율의 비의 곱이므로 달라지지 않습니다. 시간의 단위를 바꾼 것과 같습니다.
:::
