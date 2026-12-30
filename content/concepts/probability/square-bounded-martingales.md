---
title: 제곱의 평균이 유계인 마팅게일
title_en: Martingales Bounded in Mean Square
aliases: [L2 유계 마팅게일, 제곱적분가능한 마팅게일의 수렴, 두브의 L2 부등식, 독립인 급수의 수렴, 부호를 무작위로 고른 급수, L2-bounded martingale, Doob's L2 inequality, convergence of random series]
kind: theorem
field: probability
msc: ["60G42", "60G50"]
level: undergrad
summary: "제곱의 평균이 유계인 마팅게일은 거의 확실히 수렴할 뿐 아니라 차의 제곱의 평균도 0 으로 가고, 극한은 평균과 제곱의 평균을 지킨다. 지나온 값 가운데 가장 큰 것의 제곱의 평균을 마지막 값으로 누르는 부등식과, 분산의 합이 유한한 독립인 급수의 수렴을 함께 증명한다."
requires: [path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, almost-sure-limits-and-expectations, independent-coordinates-and-transfer, martingale-on-a-path-space, martingale-convergence-theorem, finite-sum-of-reals, maximum-of-finite-set, harmonic-series-diverges, indicator-function]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.4절 Example 2.4.7 (p.33), 6.7절, Theorem 6.7.4 (p.94–95), Theorem 6.7.5 (p.95–96)"
    checked: original
    note: "Theorem 6.7.5 는 제곱의 평균이 유계인 마팅게일이 거의 확실히, 또 제곱의 평균에서 수렴한다는 것이다. 출처는 최대 부등식(Theorem 6.7.4)으로 경로가 거의 확실히 코시 수열임을 보이고 파투의 보조정리로 제곱의 평균의 수렴을 얻는다. 이 항목은 거의 확실한 수렴을 앞의 수렴 정리에서 가져오고, 제곱의 평균은 제곱들이 평균에서 코시라는 것으로 보인다. 반례 '수렴하지만 제곱의 평균이 유계가 아닌 마팅게일'은 Example 2.4.7 의 마팅게일이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 3절, Theorem 3.5, Remark 3.6 (p.106–107), Corollary 3.7 (p.107), 8.2절 Martingales bounded in L2 and random series, Theorem 8.10, 8.11, Example 8.12 (p.121–123)"
    checked: original
    note: "Remark 3.6 에 E[max X_k²] ≤ 4 E[X_n²] 이 있다. 출처는 p 제곱의 부등식을 최대 부등식과 적분으로 증명하고 p = 2 로 둔다. (2)의 (i)은 경로 하나에서 성립하는 부등식을 먼저 보이고 기댓값을 셈하는 다른 증명이며, 오른쪽에 처음 값의 항이 하나 더 있다. Corollary 3.7 은 모든 시각에 걸친 상한의 부등식이고 (2)의 (ii)에 해당한다. Theorem 8.10 은 제곱의 평균이 유계인 것과 증분의 제곱의 평균의 합이 유한한 것이 같고, 그때 거의 확실히, 또 제곱의 평균에서 수렴한다는 것이며 (1)에 해당한다. Theorem 8.11 의 (i)이 (3)이다. Example 8.12 는 동전으로 부호를 정한 급수 Σ a_n ξ_n 이 거의 확실히 수렴하는 것과 Σ a_n² < ∞ 가 같다는 것이다. 예시 '부호를 동전으로 정한 조화급수'는 a_n = 1/n, 반례 '제곱의 평균이 유계가 아니면 수렴하지 않는 걷기'는 a_n = 1 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\Omega = S^{\mathbb{Z}_{\ge 0}}$, $P$, 좌표, $\{0, \dots, n\}$의 함수와 마팅게일은 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 것이고, $M_\infty$는 [[martingale-convergence-theorem|마팅게일 수렴 정리]]의 것이다. 곧 $(M_n(x))$가 실수로 수렴하는 $x$에서는 그 극한이고 나머지에서는 $0$이다. $(M_n)_{n \ge 0}$은 마팅게일이고 모든 $M_n^2$이 적분가능하다고 하자. $\ell_n = \mathbb{E}(M_n^2)$으로 쓴다. [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (5)에 의해 $m \le n$이면 $\mathbb{E}\bigl((M_n - M_m)^2\bigr) = \ell_n - \ell_m$이므로 $\ell_n$은 줄지 않는다.

다음이 성립한다.

1. (수렴) 모든 $n$에서 $\ell_n \le C$인 실수 $C$가 있다고 하고 $\ell = \lim_{n \to \infty} \ell_n$이라 하자. 이 가정은 $\sum_{n=0}^{\infty} \mathbb{E}\bigl((M_{n+1} - M_n)^2\bigr) < \infty$라는 것과 같다.
   - (i) 거의 확실히 $M_n \to M_\infty$이다.
   - (ii) $M_\infty$와 $M_\infty^2$은 적분가능하고, 모든 $n$에서
     $$
     \begin{gathered}
     \mathbb{E}\bigl((M_\infty - M_n)^2\bigr) = \ell - \ell_n, \\
     \mathbb{E}(M_\infty^2) = \ell
     \end{gathered}
     $$
     이다. 특히 $\mathbb{E}\bigl((M_\infty - M_n)^2\bigr)$과 $\mathbb{E}(|M_\infty - M_n|)$은 $0$으로 수렴한다.
   - (iii) $\{0, \dots, n\}$으로 정해지는 모든 집합 $A$에서 $\mathbb{E}(M_\infty\,\chi_A) = \mathbb{E}(M_n\,\chi_A)$이다. 특히 $\mathbb{E}(M_\infty) = \mathbb{E}(M_0)$이다.
2. (가장 큰 값의 제곱)
   - (i) 모든 $N \ge 0$에서
     $$
     \begin{aligned}
     &\mathbb{E}\Bigl(\max_{0 \le n \le N} M_n^2\Bigr) \\
     &\quad \le 4\,\mathbb{E}(M_N^2) - 2\,\mathbb{E}(M_0^2)
     \end{aligned}
     $$
     이다.
   - (ii) (1)의 가정 아래에서 거의 확실히 $\{M_n(x)^2 : n \ge 0\}$은 위로 유계이다. 유계인 $x$에서 그 상한, 나머지에서 $0$인 함수는 적분가능하고 그 기댓값은 $4\ell$ 이하이다.
3. (독립인 항의 급수) $P$가 이산 확률공간들 $(S, \rho_t)$가 정하는, 좌표가 서로 독립인 확률이고([[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)), 자연수 $n$마다 함수 $f_n : S \to \mathbb{R}$가 정해져 $\xi_n = f_n(X_n)$의 제곱이 적분가능하고 $\mathbb{E}(\xi_n) = 0$이라 하자. $\sum_{n=1}^{\infty} \mathbb{E}(\xi_n^2) < \infty$이면, 거의 확실히 급수 $\sum_{n=1}^{\infty} \xi_n(x)$는 실수로 수렴한다. 그 합을 $Z$라 하면(수렴하지 않으면 $0$) $\mathbb{E}(Z) = 0$이고 $\mathbb{E}(Z^2) = \sum_{n=1}^{\infty} \mathbb{E}(\xi_n^2)$이다.
:::

:::english
$\Omega = S^{\mathbb{Z}_{\ge 0}}$, $P$, the coordinates, functions of $\{0, \dots, n\}$ and martingales are as in the entry on martingales on a path space, and $M_\infty$ is as in the martingale convergence theorem: it is the limit of $(M_n(x))$ at those $x$ where this converges to a real number, and $0$ elsewhere. Let $(M_n)_{n \ge 0}$ be a martingale with every $M_n^2$ integrable, and write $\ell_n = \mathbb{E}(M_n^2)$. By part (5) of the entry on martingales on a path space, $\mathbb{E}\bigl((M_n - M_m)^2\bigr) = \ell_n - \ell_m$ for $m \le n$, so $\ell_n$ does not decrease.

The following hold.

1. (Convergence) Let $C$ be a real number with $\ell_n \le C$ for every $n$, and let $\ell = \lim_{n \to \infty} \ell_n$. This hypothesis is the same as $\sum_{n=0}^{\infty} \mathbb{E}\bigl((M_{n+1} - M_n)^2\bigr) < \infty$.
   - (i) Almost surely $M_n \to M_\infty$.
   - (ii) $M_\infty$ and $M_\infty^2$ are integrable, and for every $n$
     $$
     \begin{gathered}
     \mathbb{E}\bigl((M_\infty - M_n)^2\bigr) = \ell - \ell_n, \\
     \mathbb{E}(M_\infty^2) = \ell.
     \end{gathered}
     $$
     In particular $\mathbb{E}\bigl((M_\infty - M_n)^2\bigr)$ and $\mathbb{E}(|M_\infty - M_n|)$ converge to $0$.
   - (iii) $\mathbb{E}(M_\infty\,\chi_A) = \mathbb{E}(M_n\,\chi_A)$ for every set $A$ determined by $\{0, \dots, n\}$. In particular $\mathbb{E}(M_\infty) = \mathbb{E}(M_0)$.
2. (Square of the largest value)
   - (i) For every $N \ge 0$,
     $$
     \begin{aligned}
     &\mathbb{E}\Bigl(\max_{0 \le n \le N} M_n^2\Bigr) \\
     &\quad \le 4\,\mathbb{E}(M_N^2) - 2\,\mathbb{E}(M_0^2).
     \end{aligned}
     $$
   - (ii) Under the hypothesis of (1), almost surely $\{M_n(x)^2 : n \ge 0\}$ is bounded above. The function equal to its supremum at those $x$ and to $0$ elsewhere is integrable with expectation at most $4\ell$.
3. (Series of independent terms) Let $P$ be the probability with independent coordinates determined by discrete probability spaces $(S, \rho_t)$ (part (1) of the entry on independent coordinates and transfer), and for each natural number $n$ let a function $f_n : S \to \mathbb{R}$ be given such that the square of $\xi_n = f_n(X_n)$ is integrable and $\mathbb{E}(\xi_n) = 0$. If $\sum_{n=1}^{\infty} \mathbb{E}(\xi_n^2) < \infty$, then almost surely the series $\sum_{n=1}^{\infty} \xi_n(x)$ converges to a real number. If $Z$ is its sum ($0$ where it does not converge), then $\mathbb{E}(Z) = 0$ and $\mathbb{E}(Z^2) = \sum_{n=1}^{\infty} \mathbb{E}(\xi_n^2)$.
:::

## 직관

[[martingale-convergence-theorem|마팅게일 수렴 정리]]는 극한이 있다고 말하지만 평균이 극한까지 따라간다고는 말하지 않습니다. $1$에서 시작해 두 배가 되거나 $0$이 되는 내기에서는 극한이 거의 확실히 $0$이고 평균 $1$은 사라집니다. 사라지는 까닭은 아주 작은 확률에 아주 큰 값이 실려 있기 때문입니다. 제곱의 평균이 유계이면 그런 일이 일어나지 못합니다. 확률 $\varepsilon$에 값 $1/\varepsilon$이 실리면 평균은 $1$이지만 제곱의 평균은 $1/\varepsilon$으로 커지기 때문입니다.

기하로 보면 이렇습니다. 증분들은 서로 직교하므로 제곱의 평균은 증분의 길이의 제곱을 더한 것입니다. 서로 수직인 걸음을 계속 옮기면서 원점에서의 거리가 유계이면, 남은 걸음을 모두 더해도 짧습니다. 그래서 점은 어떤 곳으로 다가갑니다. $\ell - \ell_n$은 시각 $n$ 뒤에 남은 걸음의 길이의 제곱입니다.

(3)은 이 그림의 좋은 보기입니다. 조화급수 $1 + \tfrac{1}{2} + \tfrac{1}{3} + \cdots$는 발산합니다. 항마다 동전을 던져 부호를 정하면 어떻게 될까요? 분산의 합 $\sum \tfrac{1}{n^2}$이 유한하므로 거의 확실히 수렴합니다. 부호가 서로 지우는 힘은 항의 크기의 합이 아니라 제곱의 합으로 잽니다.

(2)는 [[doob-maximal-inequality|두브의 최대 부등식]]과 견줄 만합니다. 거기에서는 가장 큰 값이 $\lambda$ 이상일 확률을 누르고, 여기에서는 가장 큰 값의 제곱의 평균을 바로 누릅니다. 지나온 값 가운데 가장 큰 것이 마지막 값보다 평균하여 네 배를 넘지 않는다는 뜻입니다(제곱으로 재었을 때).

## 증명

:::idea
$\mathbb{E}\bigl((M_n - M_m)^2\bigr) = \ell_n - \ell_m$이므로 $\ell_n$이 수렴하면 차의 제곱의 평균이 작다. 거의 확실한 수렴은 수렴 정리에서 얻고, 제곱들의 열이 평균에서 코시라는 것을 보여 극한까지 등식을 옮긴다. (2)는 $|M_0|, \dots, |M_N|$에 대하여 열 하나에서 성립하는 부등식을 만든 다음, 지금까지의 가장 큰 값을 판돈으로 건 내기의 평균이 $0$ 이상이라는 것을 쓴다.
:::

:::hint
$|a^2 - b^2| \le \tfrac{1}{2\varepsilon}(a - b)^2 + \varepsilon(a^2 + b^2)$이다. $a = M_j - M_n$, $b = M_i - M_n$으로 두면 $a - b = M_j - M_i$이다.
:::

:::hint
(2)에서 $s_i = |M_i|$, $r_i = \max\{s_0, \dots, s_i\}$로 두자. $r_{i+1} > r_i$이면 $s_{i+1} = r_{i+1}$이다. $\sum r_i(s_{i+1} - s_i)$를 $r_N$과 $s_N$으로 누른다.
:::

:::proof
[[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]], [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 번호를 차례로 "기댓값의 (n)", "극한의 (n)", "마팅게일의 (n)"으로 인용한다. 아래의 유한 시각의 함수들은 모두 적분가능하므로 표준 급수 표현의 족이 있다.

**(1)** 마팅게일의 (5)에 의해 $\ell_n = \ell_0 + \sum_{k=0}^{n-1} \mathbb{E}\bigl((M_{k+1} - M_k)^2\bigr)$이므로 두 가정은 같다. (i) $|M_n| \le 1 + M_n^2$이므로 $\mathbb{E}(|M_n|) \le 1 + C$이고, [[martingale-convergence-theorem|마팅게일 수렴 정리]]의 (1)을 쓴다.

(ii) 실수 $a$, $b$와 양의 실수 $\varepsilon$에 대하여
$$
\begin{aligned}
|a^2 - b^2| &= |a - b|\,|a + b| \\
&\le \tfrac{1}{2\varepsilon}(a - b)^2 + \tfrac{\varepsilon}{2}(a + b)^2 \\
&\le \tfrac{1}{2\varepsilon}(a - b)^2 + \varepsilon(a^2 + b^2)
\end{aligned}
$$
이다. $n$을 고정하고 $n \le i \le j$일 때 $a = M_j - M_n$, $b = M_i - M_n$으로 두면
$$
\begin{aligned}
&\mathbb{E}\bigl(|(M_j - M_n)^2 - (M_i - M_n)^2|\bigr) \\
&\quad \le \tfrac{1}{2\varepsilon}(\ell_j - \ell_i) + 2\varepsilon\,\ell
\end{aligned}
$$
이다. 양의 실수 $\eta$가 주어지면 $2\varepsilon\ell \le \tfrac{\eta}{2}$인 $\varepsilon$을 정하고, $i$가 충분히 크면 $\ell_j - \ell_i \le \ell - \ell_i \le \varepsilon\eta$이므로 오른쪽은 $\eta$ 이하이다. 거의 확실히 $j \to \infty$일 때 $(M_j - M_n)^2 \to (M_\infty - M_n)^2$이므로, 열 $\bigl((M_{n+j} - M_n)^2\bigr)_{j \ge 0}$에 극한의 (4)를 쓰면 $(M_\infty - M_n)^2$은 적분가능하고
$$
\begin{aligned}
&\mathbb{E}\bigl((M_\infty - M_n)^2\bigr) \\
&\quad = \lim_{j \to \infty} (\ell_j - \ell_n) = \ell - \ell_n
\end{aligned}
$$
이다. $a = M_j$, $b = M_i$로 두고 같은 셈을 하면 $M_\infty^2$이 적분가능하고 $\mathbb{E}(M_\infty^2) = \ell$이다. 또 $|M_j - M_i| \le \tfrac{\varepsilon}{2} + \tfrac{1}{2\varepsilon}(M_j - M_i)^2$이므로 같은 방법으로 $(M_n)$은 극한의 (4)의 가정을 만족하고, $M_\infty$는 적분가능하며 $\mathbb{E}(|M_\infty - M_n|)$은 $0$으로 수렴한다.

(iii) $m \ge n$이면 마팅게일의 (2)에 의해 $\mathbb{E}(M_m\chi_A) = \mathbb{E}(M_n\chi_A)$이다. 기댓값의 (5)의 (iv)에 의해 $|\mathbb{E}(M_\infty\chi_A) - \mathbb{E}(M_m\chi_A)| \le \mathbb{E}(|M_\infty - M_m|)$이고, $m$을 키우면 오른쪽은 $0$으로 간다.

**(2)** (i) $s_0, \dots, s_N$이 $0$ 이상인 실수이고 $r_i = \max\{s_0, \dots, s_i\}$라 하자. 먼저
$$
\begin{aligned}
&r_N^2 + 4\sum_{i=0}^{N-1} r_i\,(s_{i+1} - s_i) \\
&\quad \le 4s_N^2 - 2s_0^2
\end{aligned}
$$
임을 보인다. $r_i(s_{i+1} - s_i) = (r_{i+1}s_{i+1} - r_i s_i) - s_{i+1}(r_{i+1} - r_i)$이다. $r_{i+1} = r_i$이거나 $s_{i+1} = r_{i+1}$이므로
$$
\begin{aligned}
s_{i+1}(r_{i+1} - r_i) &= r_{i+1}(r_{i+1} - r_i) \\
&\ge \tfrac{1}{2}(r_{i+1}^2 - r_i^2)
\end{aligned}
$$
이다. 부등식은 $(r_{i+1} - r_i)^2 \ge 0$을 정리한 것이다. $i$에 걸쳐 더하면 $r_0 = s_0$이므로
$$
\begin{aligned}
&\sum_{i=0}^{N-1} r_i\,(s_{i+1} - s_i) \\
&\quad \le r_N s_N - s_0^2 - \tfrac{1}{2}(r_N^2 - s_0^2) \\
&\quad = r_N s_N - \tfrac{1}{2}r_N^2 - \tfrac{1}{2}s_0^2
\end{aligned}
$$
이다. 네 배 하고 $r_N^2$을 더하면 $4r_N s_N - r_N^2 - 2s_0^2$이고, $(2s_N - r_N)^2 \ge 0$이므로 이것은 $4s_N^2 - 2s_0^2$ 이하이다.

$s_i = |M_i(x)|$로 두고 $r_i$를 $x$의 함수로 보아 $R_i$로 쓰자. $R_i \ge 0$은 $\{0, \dots, i\}$의 함수이고 $R_i^2 \le M_0^2 + \dots + M_i^2$이므로 $R_i^2$은 적분가능하다. $R_i|M_{i+1}| \le R_i^2 + M_{i+1}^2$이므로 $R_i|M_{i+1}|$도 적분가능하고 $R_i|M_i|$도 그렇다. $u : \{0, \dots, i\} \to S$이고 $[u]$ 위의 $R_i$의 값을 $c_u$라 하면, $(|M_n|)$이 하방 마팅게일이므로(마팅게일의 (4))
$$
\begin{aligned}
&\mathbb{E}\bigl(R_i(|M_{i+1}| - |M_i|)\chi_{[u]}\bigr) \\
&\quad = c_u\,\mathbb{E}\bigl((|M_{i+1}| - |M_i|)\chi_{[u]}\bigr) \ge 0
\end{aligned}
$$
이다. 기댓값의 (4)에 의해 $u$에 걸쳐 더하면 $\mathbb{E}\bigl(R_i(|M_{i+1}| - |M_i|)\bigr) \ge 0$이다. 위의 부등식의 기댓값을 셈하면 진술의 부등식을 얻는다. $R_N^2 = \max_{0 \le n \le N} M_n^2$이다.

(ii) $R_N^2$은 $N$이 커질 때 줄지 않고, (i)에 의해 기댓값이 $4\ell$ 이하이다. 극한의 (3)에 의해 거의 확실히 $(R_N(x)^2)$은 수렴하고, 그 극한은 $\{M_n(x)^2 : n \ge 0\}$의 상한이며 기댓값은 $4\ell$ 이하이다.

**(3)** $|\xi_n| \le 1 + \xi_n^2$이므로 $\xi_n$은 적분가능하다. $M_n = \sum_{k=1}^{n} \xi_k$($M_0 = 0$)는 마팅게일의 (7)의 (ii)에 의해 마팅게일이고, $M_n^2 \le n\sum_{k=1}^{n} \xi_k^2$이므로($n \ge 1$) 모든 $M_n^2$이 적분가능하다. 마팅게일의 (5)에 의해 $\ell_n = \sum_{k=1}^{n} \mathbb{E}(\xi_k^2)$이고 이것은 유계이다. (1)을 쓰면 되고, $Z = M_\infty$이다.
:::

## 예시와 반례

:::example[부호를 동전으로 정한 조화급수]
$S = \{1, -1\}$에서 좌표가 서로 독립이고 $P(X_n = 1) = P(X_n = -1) = \tfrac{1}{2}$이라 하고 $\xi_n = X_n/n$으로 두자. $\mathbb{E}(\xi_n) = 0$이고 $\mathbb{E}(\xi_n^2) = \tfrac{1}{n^2}$이다. $\sum_{n=1}^{\infty} \tfrac{1}{n^2} < \infty$이므로 (3)에 의해 $\sum_{n=1}^{\infty} \tfrac{X_n}{n}$은 거의 확실히 수렴한다. 모든 부호가 $+$인 경로에서는 [[harmonic-series-diverges|조화급수]]가 되어 발산하므로 "거의 확실히"를 "모든 경로에서"로 바꿀 수는 없다.
:::

:::example[남은 거리의 셈]
같은 동전에서 $M_n = \sum_{k=1}^{n} (\tfrac{1}{2})^k X_k$라 하자. $\ell_n = \sum_{k=1}^{n} (\tfrac{1}{4})^k = \tfrac{1}{3}\bigl(1 - (\tfrac{1}{4})^n\bigr)$이므로 $\ell = \tfrac{1}{3}$이고 $\mathbb{E}\bigl((M_\infty - M_n)^2\bigr) = \tfrac{1}{3}(\tfrac{1}{4})^n$이다. 여기서는 급수가 모든 경로에서 절대수렴하고 $|M_\infty - M_n| \le (\tfrac{1}{2})^n$이다. 제곱의 평균은 이 상계의 제곱의 $\tfrac{1}{3}$이다.
:::

:::counterexample[수렴하지만 제곱의 평균이 유계가 아닌 마팅게일]
같은 동전에서 $M_0 = 1$, 처음 $n$번이 모두 $1$이면 $M_n = 2^n$, 아니면 $M_n = 0$이라 하자. $0$ 이상인 마팅게일이므로 거의 확실히 수렴하고, 극한은 거의 확실히 $0$이다. 그러나 $\ell_n = 4^n (\tfrac{1}{2})^n = 2^n$은 유계가 아니다. $\mathbb{E}(M_\infty) = 0 \ne 1 = \mathbb{E}(M_0)$이므로 (1)의 (iii)의 결론도 성립하지 않는다.
:::

:::counterexample[제곱의 평균이 유계가 아니면 수렴하지 않는 걷기]
공정한 걷기 $S_n = X_1 + \dots + X_n$에서는 $\ell_n = n$이고, 증분의 크기가 언제나 $1$이므로 어느 경로에서도 수렴하지 않는다. (3)에서 $\sum \mathbb{E}(\xi_n^2) < \infty$라는 가정을 빼면 결론이 거짓일 수 있다.
:::

## 확인 질문

:::check[(1)의 가정에서 $M_\infty$로 $M_n$을 되찾을 수 있는가?]
그렇다. (iii)에 의해 $P([u]) > 0$인 $u : \{0, \dots, n\} \to S$에서 $[u]$ 위의 $M_n$의 값은 $\mathbb{E}(M_\infty\chi_{[u]})/P([u])$이다. $M_n$은 시각 $n$까지 보고 $M_\infty$를 예측한 값이다. 두 배가 되거나 $0$이 되는 마팅게일에서는 이렇게 되찾을 수 없다.
:::

:::check[(2)의 (i)에서 $N = 0$이면 부등식은 무엇인가?]
$\mathbb{E}(M_0^2) \le 4\,\mathbb{E}(M_0^2) - 2\,\mathbb{E}(M_0^2) = 2\,\mathbb{E}(M_0^2)$이고 참이다. $M_0 = 0$이면 $\mathbb{E}(\max_{n \le N} M_n^2) \le 4\,\mathbb{E}(M_N^2)$이고, 처음 값이 $0$이 아니어도 이 꼴의 부등식은 언제나 성립한다.
:::
