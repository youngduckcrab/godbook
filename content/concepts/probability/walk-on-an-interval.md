---
title: 구간 위의 걷기
title_en: Random Walk on an Interval
aliases: [구간 위의 무작위 걷기, 한 줄 회로망의 도달 확률, 직렬 저항과 도달 확률, random walk on an interval, gambler's ruin on a line network]
kind: proposition
field: probability
msc: ["60G50", "60J45"]
level: undergrad
summary: 전도도가 제각각인 한 줄의 회로망에서 한쪽 끝에 먼저 닿을 확률을 저항의 합의 비로 구하고, 오른쪽과 왼쪽으로 갈 확률이 일정한 걷기에서 도박꾼의 파산 확률을 다시 얻으며, 한쪽으로 끝없는 줄에서 0 에 닿을 확률의 극한을 구한다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, harmonic-function-on-a-network, maximum-principle-on-a-network, hitting-probability-in-a-network, set-operations, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-sum-of-reals, archimedean-property, sequence, limit-of-sequence, limit-is-unique, monotone-convergence-theorem, tail-of-a-sequence, limit-of-sum-and-product, limits-preserve-inequalities, geometric-series, gamblers-ruin, harmonic-series-diverges]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1.4 (p.4–5), Exercise 1.1.2, Exercise 1.1.3 (p.6), 1.1.5 (p.7–8), Exercise 1.1.4 (p.8), Exercise 1.1.9 (p.10–11), Exercise 1.1.10 (p.11); 2.1.7, Exercise 2.1.5, Exercise 2.1.6 (p.72); 2.3.2, Exercise 2.3.2, Exercise 2.3.3 (p.95)"
    checked: original
    note: "출처 1.1.5(p.7–8)는 저항이 모두 같을 때 답이 x/N 임을 유일성으로 보인다. (2)가 이것이다. Exercise 1.1.3(p.6)은 저항이 서로 다른 한 줄에서 안쪽 점의 전압이 양옆의 전압의 무게를 준 평균임을 보이라는 문제이고, 그 전압의 값이 (1)이다. 같은 문제의 끝은 저항을 어떻게 골라야 Exercise 1.1.2 의 걷기가 되는지 묻는데, (3)의 전도도가 그 답이다. Exercise 1.1.2(p.6)와 1.1.4(p.8)는 오른쪽으로 갈 확률이 p, 왼쪽으로 갈 확률이 q 인 걷기의 조화함수가 A(q/p)^x + B 꼴임을 묻고, Exercise 1.1.9(p.10–11)는 ((q/p)^x − 1)/((q/p)^N − 1) 을 준다. (3)은 이 걷기를 전도도 (p/q)^k 의 회로망으로 보고 (1)에서 얻는다. Exercise 1.1.10(p.11)은 같은 식에서 p < 1/2 일 때의 파산 확률을 셈하게 한다. Exercise 2.3.2(p.95)는 1.1.5 의 x/N 을 써서 한 줄 위의 공정한 걷기가 출발점으로 되돌아옴을 보이게 하고, Exercise 2.3.3(p.95)은 p > 1/2 일 때 0 에 닿을 확률이 (q/p)^x 임을 묻는다. (4)의 (iv)에서 각각 p = 1/2, p > 1/2 인 경우에 해당한다. Exercise 2.1.5(p.72)는 저항이 1/2^n 인 줄, Exercise 2.1.6(p.72)은 점마다 오른쪽으로 갈 확률 p_n 이 다른 0 이상인 정수 위의 걷기를 다루며 회로망을 찾아 되돌아오는지의 판정을 p_n 으로 적게 한다. (4)의 (iii)이 저항의 합으로 적은 판정이고, 반례 '오른쪽으로 더 자주 가지만 0 에 닿을 확률의 극한이 1 인 반직선'이 그런 걷기의 한 예이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.2절 Gambler's Ruin, 소절 The Gambler's Ruin Problem 과 Infinitely Rich Adversaries (p.487–489), Exercise 1 (p.490)"
    checked: original
    note: "(3)은 출처 p.487–489 의 식이다. 소절 Infinitely Rich Adversaries(p.489)는 M 을 한없이 키워 q < p 이면 파산 확률이 (q/p)^z 로, q ≥ p 이면 1 로 간다고 한다. (4)의 (iv)가 이것이고, (4)의 (ii)는 M 을 키운 극한이 반직선 위에서 걸음 수 N 을 키운 극한과 같다는 것을 더한다. Exercise 1(p.490)은 1 에서 출발해 0 에 닿기까지의 시간 T 의 생성함수 h 를 적고 h(1) 이 q ≤ p 이면 q/p, q ≥ p 이면 1 임을 보이라는 문제이고, 걸음 수를 키운 극한 쪽에서 본 (4)의 (iv)의 k = 1 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
줄 회로망, 구간 회로망과 반직선 회로망은 [[examples-of-networks|회로망의 예]]의 (2)의 것이고, 전이확률 $p(k, l)$과 $\mathrm{P}^k_N$은 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이며, $h^D_{E,N}$과 $h^D_E$, $0$부터 번호가 붙은 실수열의 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 것이다. 유한 합은 [[finite-sum-of-reals]], 정수 지수의 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. $M$은 자연수이고, 구간 $\{0, \dots, M\}$이나 반직선에 전도도 $\gamma_k > 0$의 줄 회로망이 주어져 있다고 하자. 이 줄 회로망의 $0$ 이상인 점 $k$에 대하여
$$
R_k = \sum_{i=1}^{k} \frac{1}{\gamma_{i-1}}
$$
로 쓴다. $0$과 $k$ 사이의 저항을 차례로 더한 것이고 $R_0 = 0$이다. $D_M = \{1, \dots, M - 1\}$로 두면(집합 $\{k : 1 \le k \le M - 1\}$이고, $M = 1$이면 공집합이다) $0 \le k \le M$인 $k$에서 출발한 걷기가 $D_M$을 처음 벗어난 점은 $0$이거나 $M$이다. $h^{D_M}_{\{M\}}(k)$를 $k$에서 출발해 **$0$보다 먼저 $M$에 닿을 확률**, $h^{D_M}_{\{0\}}(k)$를 **$M$보다 먼저 $0$에 닿을 확률**이라 한다. 다음이 성립한다.

1. (저항의 비) $0 \le k \le M$이면
   $$
   \begin{aligned}
   h^{D_M}_{\{M\}}(k) &= \frac{R_k}{R_M}, \\
   h^{D_M}_{\{0\}}(k) &= 1 - \frac{R_k}{R_M}
   \end{aligned}
   $$
   이다. 구간 $\{0, \dots, M\}$에서도, 반직선에서도 같다.
2. (저항이 모두 같을 때) 모든 $\gamma_k$가 같은 수이면 $0 \le k \le M$에서 $h^{D_M}_{\{M\}}(k) = \frac{k}{M}$이다.
3. (오른쪽으로 갈 확률이 $p$인 걷기) $0 < p < 1$, $q = 1 - p$, $\rho = \frac{q}{p}$이고 모든 $k$에서 $\gamma_k = \left(\frac{p}{q}\right)^k$이라 하자. $k - 1$과 $k + 1$이 모두 회로망의 점이면 $p(k, k + 1) = p$, $p(k, k - 1) = q$이다. $0 \le k \le M$에서
   $$
   h^{D_M}_{\{M\}}(k) = \begin{cases} \dfrac{k}{M} & (p = \tfrac{1}{2}), \\[1.5ex] \dfrac{\rho^k - 1}{\rho^M - 1} & (p \ne \tfrac{1}{2}) \end{cases}
   $$
   이다. $M \ge 2$이면 이 수는 [[gamblers-ruin|도박꾼의 파산]]의 (2)의 $w_k$이다.
4. (반직선에서 $0$에 닿을 확률) 반직선 회로망에서 $k$가 $0$ 이상인 정수라 하자. $N$걸음 안에 $0$에 닿을 확률을
   $$
   \begin{aligned}
   &a_N(k) = \mathrm{P}^k_N(\{\omega : \omega(t) = 0\text{인} \\
   &\qquad 0 \le t \le N\text{이 있다}\})
   \end{aligned}
   $$
   으로 쓴다.
   - (i) $M \ge k$인 자연수 $M$에서 $h^{D_M}_{\{0\}}(k) \le h^{D_{M+1}}_{\{0\}}(k)$이고, $(a_N(k))_{N \ge 0}$은 단조증가이고 $1$ 이하이다.
   - (ii) 두 극한 $\lim_{N \to \infty} a_N(k)$와 $\lim_{M \to \infty} h^{D_M}_{\{0\}}(k)$는 모두 있고 같은 수이다. 뒤의 극한은 $M \ge k$인 $M$에서만 값을 본 것이다.
   - (iii) 수열 $(R_M)$이 위로 유계가 아니면 이 수는 $1$이다. $(R_M)$이 $R$로 수렴하면 $1 - \frac{R_k}{R}$이다.
   - (iv) $\gamma_k$가 (3)의 것이면 이 수는 $p \le \tfrac{1}{2}$일 때 $1$, $p > \tfrac{1}{2}$일 때 $\rho^k$이다.
:::

:::english
Line networks, interval networks and half-line networks are as in (2) of the entry on examples of networks; the transition probability $p(k, l)$ and $\mathrm{P}^k_N$ are as in the entry on random walk on a network and its path spaces; $h^D_{E,N}$, $h^D_E$ and limits of sequences indexed from $0$ are as in the entry on exit probabilities and the Dirichlet problem. Finite sums are as in the entry on finite sums of real numbers, and powers with integer exponents are as in the entry on powers of a real number. Let $M$ be a natural number, and let a line network with conductances $\gamma_k > 0$ be given on the interval $\{0, \dots, M\}$ or on the half-line. For a point $k \ge 0$ of this line network write
$$
R_k = \sum_{i=1}^{k} \frac{1}{\gamma_{i-1}}.
$$
This is the sum of the successive resistances between $0$ and $k$, and $R_0 = 0$. Put $D_M = \{1, \dots, M - 1\}$ (the set $\{k : 1 \le k \le M - 1\}$, which is empty for $M = 1$). For a walk started at $k$ with $0 \le k \le M$, the first point outside $D_M$ is $0$ or $M$. We call $h^{D_M}_{\{M\}}(k)$ the probability of **reaching $M$ before $0$** and $h^{D_M}_{\{0\}}(k)$ the probability of **reaching $0$ before $M$** when starting at $k$. The following hold.

1. (Ratio of resistances) If $0 \le k \le M$, then
   $$
   \begin{aligned}
   h^{D_M}_{\{M\}}(k) &= \frac{R_k}{R_M}, \\
   h^{D_M}_{\{0\}}(k) &= 1 - \frac{R_k}{R_M}.
   \end{aligned}
   $$
   This holds both on the interval $\{0, \dots, M\}$ and on the half-line.
2. (Equal resistances) If all $\gamma_k$ are the same number, then $h^{D_M}_{\{M\}}(k) = \frac{k}{M}$ for $0 \le k \le M$.
3. (The walk with probability $p$ of moving right) Let $0 < p < 1$, $q = 1 - p$, $\rho = \frac{q}{p}$, and let $\gamma_k = \left(\frac{p}{q}\right)^k$ for all $k$. If $k - 1$ and $k + 1$ are both points of the network, then $p(k, k + 1) = p$ and $p(k, k - 1) = q$. For $0 \le k \le M$
   $$
   h^{D_M}_{\{M\}}(k) = \begin{cases} \dfrac{k}{M} & (p = \tfrac{1}{2}), \\[1.5ex] \dfrac{\rho^k - 1}{\rho^M - 1} & (p \ne \tfrac{1}{2}). \end{cases}
   $$
   If $M \ge 2$, this number is $w_k$ in (2) of the entry on the gambler's ruin.
4. (Reaching $0$ on the half-line) On a half-line network let $k$ be a nonnegative integer. We write
   $$
   \begin{aligned}
   &a_N(k) = \mathrm{P}^k_N(\{\omega : \omega(t) = 0 \\
   &\qquad \text{for some } 0 \le t \le N\})
   \end{aligned}
   $$
   for the probability of reaching $0$ within $N$ steps.
   - (i) $h^{D_M}_{\{0\}}(k) \le h^{D_{M+1}}_{\{0\}}(k)$ for natural numbers $M \ge k$, and $(a_N(k))_{N \ge 0}$ is increasing and at most $1$.
   - (ii) The two limits $\lim_{N \to \infty} a_N(k)$ and $\lim_{M \to \infty} h^{D_M}_{\{0\}}(k)$ both exist and are the same number. In the second limit only $M \ge k$ are considered.
   - (iii) If the sequence $(R_M)$ is not bounded above, this number is $1$. If $(R_M)$ converges to $R$, it is $1 - \frac{R_k}{R}$.
   - (iv) If the $\gamma_k$ are as in (3), this number is $1$ for $p \le \tfrac{1}{2}$ and $\rho^k$ for $p > \tfrac{1}{2}$.
:::

## 직관

저항을 한 줄로 이은 회로에서 왼쪽 끝을 $0$, 오른쪽 끝을 $1$로 두면 가운데의 높이는 지나온 저항에 비례해 올라갑니다. (1)은 걷는 사람이 오른쪽 끝에 먼저 닿을 확률이 바로 그 높이라는 말입니다. 저항이 모두 같으면 확률은 거리에 비례하고((2)), 저항이 큰 도선이 사이에 있으면 그 너머로 넘어가기 어렵습니다.

오른쪽으로 갈 확률이 $p$인 걷기는 오른쪽으로 갈수록 전도도가 $\frac{p}{q}$배씩 달라지는 줄로 볼 수 있습니다. $p > \tfrac{1}{2}$이면 저항이 등비로 줄어들어, 끝없이 이어진 줄의 저항을 모두 더해도 유한합니다. 그래서 $0$에 닿지 않고 오른쪽으로 가 버릴 여지가 남습니다. $p \le \tfrac{1}{2}$이면 저항의 합이 한없이 커지고, $0$에 닿을 확률의 극한이 $1$이 됩니다.

(4)의 (ii)는 "언젠가 $0$에 닿는다"를 두 가지로 읽어도 같다는 것입니다. 하나는 걸음 수 $N$을 늘려 가는 것이고, 하나는 오른쪽 끝 $M$을 멀리 보내는 것입니다.

## 증명

:::idea
$\frac{R_k}{R_M}$이 $D_M$에서 조화이고 $0$에서 $0$, $M$에서 $1$이라는 것을 확인하고 유일성을 쓴다. (4)의 (ii)는 $N$걸음 안에는 $k + N$보다 오른쪽으로 갈 수 없다는 것으로 두 극한을 서로 어림한다.
:::

:::hint
조화라는 것은 $\gamma_{k-1}(v(k) - v(k - 1)) = \gamma_k(v(k + 1) - v(k))$라는 것입니다. $v(k) = \frac{R_k}{R_M}$이면 양변이 모두 $\frac{1}{R_M}$입니다.
:::

:::proof
처음 벗어나는 점의 확률과 디리클레 문제를 "디리클레 문제 항목"이라 하고 번호로 인용한다. 줄 회로망은 회로망의 예의 (2)의 (i)에 의해 고리가 없는 연결 회로망이고, $D_M$은 유한집합이며 $0 \notin D_M$이다. $\gamma_i > 0$이므로 $R_0 < R_1 < R_2 < \cdots$이다. $k \in D_M$이면 이웃 $k - 1$, $k + 1$이 $\{0, \dots, M\}$에 들므로 $\partial D_M \subseteq \{0, M\}$이다. $k = 0$이나 $k = M$이면 시각 $0$에 이미 벗어난 것이고, $k \in D_M$이면 디리클레 문제 항목의 (1)의 (iv)의 증명에서 보았듯 처음 벗어난 점은 $\partial D_M$에 든다.

**(1)의 증명.** 회로망의 점 $k$에서 $k \le M$이면 $v(k) = \frac{R_k}{R_M}$, $k > M$이면 $v(k) = 1$로 정한다. $1 \le k \le M - 1$이면
$$
\begin{aligned}
\mathrm{L}_c v(k) &= \gamma_{k-1}\bigl(v(k) - v(k-1)\bigr) \\
&\quad - \gamma_k\bigl(v(k+1) - v(k)\bigr) \\
&= \frac{1}{R_M} - \frac{1}{R_M} = 0
\end{aligned}
$$
이다. $v$는 $D_M$에서 조화이고 $v(0) = 0$이며 $k \ge M$에서 $1$이다. $E = \{k : k \ge M\}$으로 두면 디리클레 문제 항목의 (2)에 의해 $v = h^{D_M}_E$이다. $k \in D_M$이면 $E \cap \partial D_M \subseteq \{M\}$이므로 (1)의 (iv)에 의해 $h^{D_M}_E(k) = h^{D_M}_{\{M\}}(k)$이다($M \notin \partial D_M$인 것은 $D_M = \emptyset$일 때뿐이다). $k = 0$, $k = M$에서는 (1)의 (i)에 의해 둘 다 $0$, $1$이다. 둘째 식은 (3)의 $h^{D_M}_{\{0\}} + h^{D_M}_{E} = 1$이다($V - (D_M \cup \{0\}) = E$).

**(2)의 증명.** $\gamma_k = \gamma$이면 $R_k = \frac{k}{\gamma}$이다.

**(3)의 증명.** $k - 1$과 $k + 1$이 점이면 $c_k = \gamma_{k-1} + \gamma_k = \gamma_k\left(\frac{q}{p} + 1\right) = \frac{\gamma_k}{p}$이므로 $p(k, k + 1) = p$이고 $p(k, k - 1) = 1 - p = q$이다. $\frac{1}{\gamma_{i-1}} = \rho^{i-1}$이므로 $R_k = \sum_{i=1}^{k} \rho^{i-1}$이다. $p = \tfrac{1}{2}$이면 $\rho = 1$이고 $R_k = k$이다. $p \ne \tfrac{1}{2}$이면 $\rho \ne 1$이고 [[geometric-series]]의 (1)에 의해 $R_k = \frac{\rho^k - 1}{\rho - 1}$이다($k = 0$에서도 맞다). (1)에 넣으면 진술의 식이고, 이것은 도박꾼의 파산의 (2)의 식과 같다.

**(4)의 증명.** (i) $R_M \le R_{M+1}$이므로 (1)에 의해 첫 부등식이 성립한다. $a_N(k)$는 $\omega|_{\{0, \dots, N\}}$이 $0$을 지나는 사건의 확률이므로 걷기의 (2)에 의해 $a_N(k) \le a_{N+1}(k)$이다.

(ii) [[monotone-convergence-theorem]]의 (1)에 의해 $(a_N(k))$는 어떤 $\alpha$로 수렴한다. $M \ge k$인 $M$에서의 값 $h^{D_M}_{\{0\}}(k)$도 단조증가이고 $1$ 이하이므로 어떤 $\beta$로 수렴한다($M = k + n$으로 번호를 붙인다. [[tail-of-a-sequence]]). $M \ge k$라 하자. $D_M$을 $N$걸음 안에 벗어나고 처음 벗어난 점이 $0$인 경로는 $N$걸음 안에 $0$을 지나므로 $h^{D_M}_{\{0\},N}(k) \le a_N(k) \le \alpha$이다. $N$의 극한을 취하면 $h^{D_M}_{\{0\}}(k) \le \alpha$이고, 다시 $M$의 극한을 취하면 $\beta \le \alpha$이다([[limits-preserve-inequalities]]의 (3)). 거꾸로 $N$에 대하여 $M = k + N + 1$로 두자. 한 걸음에 값이 많아야 $1$ 커지므로 $\omega \in \operatorname{Pa}_N(k)$의 값은 모두 $k + N$ 이하이다. 그래서 $\omega$가 $0$을 지나면 처음 $0$인 시각까지의 앞의 값은 모두 $1$ 이상 $M - 1$ 이하이고, $\omega$가 $D_M$을 처음 벗어난 점은 $0$이다. 따라서 $a_N(k) \le h^{D_M}_{\{0\},N}(k) \le h^{D_M}_{\{0\}}(k) \le \beta$이고 $\alpha \le \beta$이다.

(iii) 이 수는 $\lim_{M \to \infty} \left(1 - \frac{R_k}{R_M}\right)$이다. $(R_M)$이 위로 유계가 아니라 하고 $\varepsilon > 0$이라 하자. $R_{M_0} > \frac{R_k}{\varepsilon}$인 $M_0$이 있고, $(R_M)$이 단조증가이므로 $M \ge M_0$이면 $0 \le \frac{R_k}{R_M} < \varepsilon$이다. 그래서 극한은 $1$이다. $(R_M)$이 $R$로 수렴하면 $R \ge R_1 > 0$이므로 [[limit-of-sum-and-product]]의 (4), (5)에 의해 극한은 $1 - \frac{R_k}{R}$이다.

(iv) $p \le \tfrac{1}{2}$이면 $\rho \ge 1$이므로 $\rho^{i-1} \ge 1$이고 $R_M \ge M$이다. [[archimedean-property]]에 의해 $(R_M)$은 위로 유계가 아니다. $p > \tfrac{1}{2}$이면 $0 < \rho < 1$이고 [[geometric-series]]의 (2)에 의해 $R = \frac{1}{1 - \rho}$이며
$$
\frac{R_k}{R} = \frac{1 - \rho^k}{1 - \rho} \cdot (1 - \rho) = 1 - \rho^k
$$
이다. (iii)에 넣으면 $\rho^k$이다.
:::

## 예시와 반례

:::example[저항이 1, 2, 3 인 구간]
구간 $\{0, 1, 2, 3\}$에서 $\gamma_0 = 1$, $\gamma_1 = \tfrac{1}{2}$, $\gamma_2 = \tfrac{1}{3}$이면 $R_1 = 1$, $R_2 = 3$, $R_3 = 6$입니다. $0$보다 먼저 $3$에 닿을 확률은 $1$에서 $\tfrac{1}{6}$, $2$에서 $\tfrac{1}{2}$입니다. $1$에서 확인하면 $c_1 = \tfrac{3}{2}$이므로 오른쪽으로 갈 확률이 $\tfrac{1}{3}$이고 $\tfrac{1}{3} \cdot \tfrac{1}{2} = \tfrac{1}{6}$입니다.
:::

:::example[오른쪽으로 갈 확률이 2/3 인 걷기]
$p = \tfrac{2}{3}$이면 $\rho = \tfrac{1}{2}$입니다. $M = 4$, $k = 1$에서 $4$에 먼저 닿을 확률은 $\frac{1 - 1/2}{1 - 1/16} = \tfrac{8}{15}$입니다. 반직선에서 $1$에서 출발해 $0$에 닿을 확률의 극한은 $\tfrac{1}{2}$이고, $3$에서 출발하면 $\tfrac{1}{8}$입니다. 걸음마다 유리한 쪽으로 가더라도 $1$에서는 절반의 확률로 $0$에 닿습니다.
:::

:::counterexample[오른쪽으로 더 자주 가지만 0 에 닿을 확률의 극한이 1 인 반직선]
반직선에서 $\gamma_k = k + 1$이면 $k \ge 1$에서 $c_k = 2k + 1$이고 오른쪽으로 갈 확률은 $\frac{k+1}{2k+1} > \tfrac{1}{2}$입니다. 하지만 $R_M$은 $1 + \tfrac{1}{2} + \cdots + \tfrac{1}{M}$이고 위로 유계가 아니므로([[harmonic-series-diverges|조화급수의 발산]]) (4)의 (iii)에 의해 $0$에 닿을 확률의 극한은 $1$입니다. 점마다 오른쪽이 유리하다는 것만으로는 부족하고, 저항의 합이 유계인지가 가릅니다.
:::

## 확인 질문

:::check[$M = 1$ 일 때 (1)은 무엇을 말하는가?]
$D_1 = \emptyset$이라서 걷기는 시각 $0$에 이미 벗어나 있습니다. $k = 0$이면 $\frac{R_0}{R_1} = 0$, $k = 1$이면 $\frac{R_1}{R_1} = 1$입니다. 출발한 점이 곧 처음 벗어난 점이라는 뜻입니다.
:::

:::check[모든 전도도를 같은 배수로 늘리면 (1)과 (4)의 값은 달라지는가?]
달라지지 않습니다. 모든 $\gamma_k$에 $\kappa > 0$을 곱하면 $R_k$는 모두 $\kappa$로 나눈 값이 되고, 비 $\frac{R_k}{R_M}$과 $\frac{R_k}{R}$는 그대로입니다. 전이확률이 그대로이니 당연한 일이기도 합니다.
:::
