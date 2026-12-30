---
title: 양으로 되돌아오는 연쇄와 정상분포
title_en: Positive Recurrence and Stationary Distributions
aliases: [양재귀 연쇄, 양의 재귀성, 영재귀 연쇄, 정상분포의 존재와 유일성, 카츠의 공식, positive recurrent chain, null recurrent chain, existence and uniqueness of the stationary distribution, Kac's formula]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: "기약 연쇄에 정상분포가 있는 것은 정확히 돌아오는 시간의 평균이 유한할 때이고, 이때 정상분포는 하나뿐이며 상태마다의 값은 그 상태로 돌아오는 시간의 평균의 역수이다. 그래서 정상측도를 하나 찾아 그 값의 합이 유한한지만 보면 된다."
requires: [stationary-distribution, excursion-measure, recurrent-and-transient-states, communicating-classes, recurrence-of-irreducible-chains, markov-chain-on-countable-states, recurrence-by-a-lyapunov-function, recurrence-of-integer-walks, examples-of-countable-markov-chains, mean-recurrence-time-theorem, fixed-vector-of-an-ergodic-chain, mean-first-passage-and-recurrence-times, ergodic-and-regular-chains, sum-of-nonnegative-terms-over-a-set, extended-nonnegative-reals]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "2.4절 Distributions stationnaires, Théorème 2.4.3 (p.43–44), Définition 2.4.4, Exemple 2.4.5, Théorème 2.4.6 (p.44); 2.6절, Exercice 2.2 (p.47–48)"
    checked: original
    note: "Théorème 2.4.3 이 (1)과 (2)의 식이고, 증명도 소풍의 측도와 그 유일성으로 한다. 출처의 1 ⇒ 3 은 되돌아오는 연쇄에 대한 Proposition 2.4.2 를 바로 쓰는데, 이 항목은 정상분포가 있으면 되돌아온다는 것을 먼저 증명한다. Exemple 2.4.5 는 격자 위의 걷기에 정상분포가 없다는 것을 유일성과 평행이동으로 보이고, (6)의 (i)은 정상측도의 합이 무한하다는 것으로 보인다. Théorème 2.4.6 은 d = 1, 2 인 대칭 걷기가 영으로 되돌아온다는 것이다. 예시 '성공의 이어짐의 정상분포'에서 올라갈 확률이 모두 같은 경우는 정상분포를 구하는 Exercice 2.2 의 연쇄이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "4.4절 Stationary distributions and the limit theorem, Theorem 4.4.3 (p.59), Example 4.4.4 (pp.59–60)"
    checked: original
    note: "Theorem 4.4.3 은 (1)과 (2)의 진술을 증명 없이 적는다. 출처의 non-null persistent 가 이 사이트의 '양으로 되돌아온다'이다. Example 4.4.4 는 (6)의 (ii)와 예시 '막힌 걷기의 문턱'의 연쇄이다. 출처는 p < q 이면 정상분포와 평균 귀환 시각을 구하고, p > q 이면 되돌아오지 않는다고 적으며, p = q 이면 영으로 되돌아온다고 적고 확인이 필요하다는 말을 덧붙인다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 4절 Invariant measures, Corollary 4.11, Remark 4.12 (p.140)"
    checked: original
    note: "출처는 기약이고 되돌아오는 연쇄를 정상측도의 합이 유한한 경우와 무한한 경우로 나누어 앞의 것을 positive recurrent 라 하고, 앞의 경우에 E_x[H_x] = 1/µ(x) 임을 증명한다. (3)은 되돌아온다는 가정을 빼고 적은 것이다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/08-Stationary-Distributions.Rmd:317–359 (표준 분해와 정상분포), source/08-Stationary-Distributions.Rmd:393–408 (Kac's theorem)"
    checked: original
    note: "Kac's theorem 은 유한 기약 연쇄에 정상분포가 하나뿐이라는 것과 그 식이고, 출처는 증명을 생략한다고 적는다. (5)와 (2)에 해당한다. 앞의 자리에서는 유한 연쇄의 정상분포가 되돌아오지 않는 상태에서 0 이고 되돌아오는 류마다의 정상분포로 이루어진다는 것을 증명하며, (4)와 대응한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $p_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], 평균 귀환 시각 $m_i$와 양으로·영으로 되돌아오는 상태는 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]], 류와 기약은 [[communicating-classes|서로 오가는 상태의 류]], 되돌아오는 연쇄는 [[recurrence-of-irreducible-chains|기약 연쇄의 되돌아옴]], 정상측도와 정상분포는 [[stationary-distribution|정상분포와 정상측도]], 소풍의 측도 $\gamma_i$는 [[excursion-measure|소풍의 측도와 정상측도의 유일성]]의 것이다. $S$는 공집합이 아닌 가산집합이고 $p$는 $S$ 위의 전이함수이다. (1)–(3)에서 $p$는 **기약**이다.

다음이 성립한다.

1. (정상분포가 있을 때) 다음 셋은 서로 동치이다.
   - (i) $p$의 정상분포가 있다.
   - (ii) $m_i < \infty$인 $i \in S$가 있다.
   - (iii) 모든 $i \in S$에서 $m_i < \infty$이다.
2. (하나뿐이다) (1)의 셋이 성립하면 $p$는 되돌아오는 연쇄이고, 정상분포 $\pi$는 하나뿐이며 모든 $i, j \in S$에서
   $$
   \pi(i) = \frac{1}{m_i} > 0, \quad \gamma_i(j) = \frac{\pi(j)}{\pi(i)}
   $$
   이다. 이런 기약 연쇄를 **양으로 되돌아오는 연쇄**(positive recurrent chain)라 하고, 되돌아오는 연쇄이지만 그렇지 않은 것을 **영으로 되돌아오는 연쇄**(null recurrent chain)라 한다.
3. (정상측도로 하는 판정) $\gamma$가 $p$의 정상측도이고 $s = \sum_{j \in S} \gamma(j)$라 하자. $s < \infty$이면 $p$는 양으로 되돌아오는 연쇄이고 정상분포는 $\frac{1}{s}\gamma$이다. $s = \infty$이면 $p$에는 정상분포가 없다.
4. (기약이 아닐 때) $p$가 기약이라고 하지 않는다.
   - (i) $\pi$가 정상분포이고 $\pi(j) > 0$이면, $j$는 양으로 되돌아오는 상태이고 $C$를 $j$의 류라 할 때
     $$
     \pi(j) = \frac{1}{m_j} \sum_{i \in C} \pi(i)
     $$
     이다.
   - (ii) $p$의 정상분포가 있는 것은 정확히 양으로 되돌아오는 상태가 있을 때이다.
5. (상태가 유한 개일 때) $S$가 유한집합이면 $p$의 정상분포가 있고, 이에 더해 $p$가 기약이면 $p$는 양으로 되돌아오는 연쇄이다. $S = \{1, \dots, N\}$이고 $p$가 [[ergodic-and-regular-chains|에르고딕 연쇄]]의 전이행렬에서 나온 것이면, (2)의 등식은 [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (2)의 $w_j = \frac{1}{\rho_j}$이다. $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 하나뿐인 고정 확률벡터, $\rho_j$는 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 평균 귀환 시간이다.
6. (보기)
   - (i) $0 < a < 1$이면 [[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (3)의 정수 위의 걷기에는 정상분포가 없다. [[recurrence-of-integer-walks|정수 위의 걷기의 되돌아옴]]의 (5)의 $\mathbb{Z}^d$ 위의 걷기에도 없다. $d \le 2$이면 이것은 영으로 되돌아오는 연쇄이다.
   - (ii) [[stationary-distribution|정상분포와 정상측도]]의 (5)의 (ii)의 $0$에서 막힌 걷기는 $a < \tfrac{1}{2}$이면 양으로 되돌아오는 연쇄이고 $m_n = \dfrac{1}{(1 - q)\,q^n}$이다. $a = \tfrac{1}{2}$이면 영으로 되돌아오는 연쇄, $a > \tfrac{1}{2}$이면 되돌아오지 않는 연쇄이다.
:::

:::english
The transition function $p$ and $p_n$ are as in the entry on Markov chains on countably many states, the mean recurrence time $m_i$ and positive and null recurrent states as in the entry on recurrent and transient states, classes and irreducibility as in the entry on communicating classes, recurrent chains as in the entry on recurrence of irreducible chains, stationary measures and stationary distributions as in the entry of that name, and the excursion measure $\gamma_i$ as in the entry on the excursion measure. $S$ is a nonempty countable set and $p$ is a transition function on $S$. In (1)–(3), $p$ is **irreducible**.

The following hold.

1. (When a stationary distribution exists) The following three conditions are equivalent.
   - (i) $p$ has a stationary distribution.
   - (ii) $m_i < \infty$ for some $i \in S$.
   - (iii) $m_i < \infty$ for all $i \in S$.
2. (Uniqueness) If the conditions in (1) hold, then $p$ is a recurrent chain, the stationary distribution $\pi$ is unique, and
   $$
   \pi(i) = \frac{1}{m_i} > 0, \quad \gamma_i(j) = \frac{\pi(j)}{\pi(i)}
   $$
   for all $i, j \in S$. Such an irreducible chain is called a **positive recurrent chain**, and a recurrent chain that is not of this kind is called a **null recurrent chain**.
3. (Criterion by a stationary measure) Let $\gamma$ be a stationary measure of $p$ and $s = \sum_{j \in S} \gamma(j)$. If $s < \infty$, then $p$ is a positive recurrent chain with stationary distribution $\frac{1}{s}\gamma$. If $s = \infty$, then $p$ has no stationary distribution.
4. (Without irreducibility) Here $p$ is not assumed irreducible.
   - (i) If $\pi$ is a stationary distribution and $\pi(j) > 0$, then $j$ is a positive recurrent state, and if $C$ is the class of $j$, then
     $$
     \pi(j) = \frac{1}{m_j} \sum_{i \in C} \pi(i) .
     $$
   - (ii) $p$ has a stationary distribution if and only if there is a positive recurrent state.
5. (Finitely many states) If $S$ is finite, $p$ has a stationary distribution, and if in addition $p$ is irreducible, then $p$ is a positive recurrent chain. If $S = \{1, \dots, N\}$ and $p$ comes from the transition matrix of an ergodic chain, the equation in (2) is the equation $w_j = \frac{1}{\rho_j}$ of (2) of the mean recurrence time theorem. Here $w$ is the unique fixed probability vector of the entry on the fixed vector of an ergodic chain and $\rho_j$ is the mean recurrence time of the entry on mean first passage and recurrence times.
6. (Examples)
   - (i) If $0 < a < 1$, the walk on the integers of (3) of the entry on examples of countable Markov chains has no stationary distribution. Neither has the walk on $\mathbb{Z}^d$ of (5) of the entry on recurrence of walks on the integers. For $d \le 2$ this is a null recurrent chain.
   - (ii) The walk blocked at $0$ of (5)(ii) of the entry on stationary distributions and stationary measures is a positive recurrent chain with $m_n = \dfrac{1}{(1 - q)\,q^n}$ if $a < \tfrac{1}{2}$, a null recurrent chain if $a = \tfrac{1}{2}$, and a transient chain if $a > \tfrac{1}{2}$.
:::

## 직관

어떤 상태로 평균 $10$걸음마다 한 번 돌아온다면, 오랜 시간 가운데 그 상태에 있는 몫은 $\tfrac{1}{10}$일 것입니다. 정상분포에서 출발하면 아무 시각에나 그 상태에 있을 확률이 이 몫과 같아야 합니다. (2)의 $\pi(i) = \frac{1}{m_i}$은 이 셈을 정리로 만든 것입니다. 드물게 돌아오는 상태는 확률이 작고, 자주 돌아오는 상태는 확률이 큽니다.

그렇다면 돌아오는 시간의 평균이 무한한 연쇄에는 정상분포가 있을 수 없습니다. 상태마다의 몫이 모두 $0$이어야 하는데, $0$을 모두 더해서 $1$을 만들 수는 없기 때문입니다. 공정한 정수 걷기는 모든 정수를 무한히 자주 찾지만 돌아오는 시간의 평균이 무한해서 이 경우에 듭니다. 떠나지도 않고 자리를 잡지도 못하는 중간의 모습이 영으로 되돌아오는 연쇄입니다.

실제로 쓸 때 편한 것은 (3)입니다. 돌아오는 시간의 평균을 바로 구하기는 어려워도, 정상측도는 상세 균형 같은 식으로 찾을 수 있을 때가 많습니다. 찾은 다음에는 합이 유한한지만 보면 됩니다.

## 증명

:::idea
정상분포가 있으면 되돌아온다는 것부터 보인다. 되돌아오지 않으면 모든 상태의 확률이 $0$으로 가는데, 정상분포의 확률은 시간이 지나도 그대로이다. 되돌아오는 연쇄에서는 정상측도가 소풍의 측도의 상수배이고, 소풍의 측도의 합이 돌아오는 시간의 평균이다.
:::

:::hint
$\pi(j) = \sum_{i} \pi(i)\,p_n(i, j)$의 합을 $\pi$의 거의 전부를 담은 유한집합과 나머지로 나눈다.
:::

:::hint
(4)에서 $j$의 류 $C$ 밖의 상태 $i$가 $\pi(i) > 0$이면서 $C$로 한 걸음에 올 수 있는지 생각한다.
:::

:::proof
[[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 번호를 "판정의 (n)", [[communicating-classes|서로 오가는 상태의 류]]의 번호를 "류의 (n)", [[excursion-measure|소풍의 측도와 정상측도의 유일성]]의 번호를 "소풍의 (n)"으로 인용한다.

**(가) $p$가 기약이든 아니든, $\pi$가 정상분포이고 $\pi(j) > 0$이면 $j$는 되돌아오는 상태이다.** $j$가 되돌아오지 않는 상태라 하자. 판정의 (5)에 의해 모든 $i$에서 $p_n(i, j)$는 $0$으로 수렴한다. $\varepsilon > 0$이라 하자. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (2)의 (iv)와 (6)에 의해 $\sum_{i \in S - F} \pi(i) \le \varepsilon$인 유한집합 $F \subseteq S$가 있다. 정상분포와 정상측도의 (1)의 (i)에 의해 모든 $n$에서
$$
\begin{aligned}
\pi(j) &= \sum_{i \in S} \pi(i)\,p_n(i, j) \\
&\le \sum_{i \in F} p_n(i, j) + \varepsilon
\end{aligned}
$$
이다. $F$가 유한집합이므로 $n$을 키우면 $\pi(j) \le \varepsilon$이다. $\varepsilon$은 아무 양수이므로 $\pi(j) = 0$이다.

**(1), (2)** (i)이면 (iii)과 (2): $\pi$가 정상분포이면 $\pi(j) > 0$인 $j$가 있고, (가)에 의해 $p$는 되돌아오는 연쇄이다. $k \in S$라 하자. 소풍의 (4)에 의해 $\pi = \pi(k)\,\gamma_k$이고 $\pi(k) > 0$이다. 두 쪽의 값을 더하면 소풍의 (1)의 (i)에 의해 $1 = \pi(k)\,m_k$이다. 따라서 $m_k = \frac{1}{\pi(k)} < \infty$이다. $\pi(k) = \frac{1}{m_k}$이 모든 $k$에서 성립하므로 정상분포는 하나뿐이다. $\gamma_i(j) = \frac{\pi(j)}{\pi(i)}$도 소풍의 (4)이다. (iii)이면 (ii)는 $S$가 공집합이 아니라는 것이다. (ii)이면 (i): $m_i < \infty$이면 판정의 (6)의 (ii)에 의해 $i$는 되돌아오는 상태이다. 소풍의 (2)와 (1)의 (i)에 의해 $\gamma_i$는 값의 합이 $m_i$인 정상측도이므로 $\frac{1}{m_i}\gamma_i$는 정상분포이다.

**(3)** $s < \infty$이면 정상분포와 정상측도의 (1)의 (i)에 의해 $\frac{1}{s}\gamma$가 정상분포이고 (1), (2)를 쓴다. $s = \infty$인데 정상분포 $\pi$가 있다고 하자. (2)에 의해 $p$는 되돌아오는 연쇄이므로 소풍의 (4)에 의해 $\gamma$와 $\pi$는 모두 $\gamma_k$의 상수배이고, $\gamma = \frac{\gamma(k)}{\pi(k)}\pi$의 값의 합은 유한하다. 모순이다.

**(4)** (i) (가)에 의해 $j$는 되돌아오는 상태이고, 류의 (4)의 (ii)에 의해 $C$는 닫힌 집합이다. $i \in S - C$이고 $\pi(i) > 0$이며 어떤 $l \in C$에서 $p(i, l) > 0$이라 하자. (가)에 의해 $i$는 되돌아오는 상태이고 $i \to l$이므로, 류의 (3)에 의해 $l \to i$이고 $i$는 $l$의 류 $C$에 든다. 모순이다. 따라서 $l \in C$이면
$$
\begin{aligned}
\pi(l) &= \sum_{i \in S} \pi(i)\,p(i, l) \\
&= \sum_{i \in C} \pi(i)\,p(i, l)
\end{aligned}
$$
이다. 곧 $\pi$의 $C$로의 제한은, 류의 (2)의 (iii)의 $C$ 위의 기약인 전이함수 $q$의 정상측도이다. 그 합 $s = \sum_{i \in C} \pi(i)$는 $\pi(j) > 0$ 이상이고 $1$ 이하이다. (3)과 (2)를 $q$에 쓰면 $\frac{1}{s}\pi(j) = \frac{1}{m_j}$이고 $m_j < \infty$이다. $m_j$는 $q$로 정해도 $p$로 정해도 같다.

(ii) 정상분포 $\pi$가 있으면 $\pi(j) > 0$인 $j$가 있고 (i)을 쓴다. 거꾸로 $j$가 양으로 되돌아오는 상태이면 (1)의 (ii)에서 (i)로 가는 증명은 $p$가 기약이라는 것을 쓰지 않았으므로 $\frac{1}{m_j}\gamma_j$가 정상분포이다.

**(5)** 류의 (5)의 (i)에 의해 유한한 닫힌 집합 $S$에는 양으로 되돌아오는 상태가 있고, $p$가 기약이면 모든 상태가 그러하다. 앞의 것에는 (4)의 (ii)를, 뒤의 것에는 (1)과 (2)를 쓴다. $S = \{1, \dots, N\}$이면 정상분포와 정상측도의 (4)의 (i)에 의해 $\pi(j) = w_j$이고, 판정의 (7)의 (ii)에 의해 $m_j = \rho_j$이다.

**(6)** (i) 두 연쇄는 기약이고(정수 위의 걷기의 되돌아옴의 (2)와 (5)), 정상분포와 정상측도의 (5)의 (i)과 (4)의 (iii)에 의해 값이 모두 $1$인 함수와 모든 점에서 값이 같은 양수 $c_x$인 함수가 저마다 정상측도이다. $\mathbb{Z}$와 $\mathbb{Z}^d$가 무한집합이므로 그 합은 $\infty$이고 (3)에 의해 정상분포가 없다. $d \le 2$이면 되돌아오는 연쇄이므로((5)의 (i)에 의해 모든 점을 무한히 자주 찾는다) (1)에 의해 모든 $m_i$가 $\infty$이다.

(ii) $0 < a < 1$이므로 이웃한 상태끼리 오갈 수 있어 연쇄는 기약이다. $a < \tfrac{1}{2}$이면 정상분포 $\pi(n) = (1 - q)\,q^n$이 있으므로 (1)과 (2)에서 나온다. $a = \tfrac{1}{2}$이면 값이 모두 $1$인 정상측도의 합이 $\infty$이므로 정상분포가 없다. 또 $h(n) = n$은 $n \ge 1$에서 $(ph)(n) = \tfrac{1}{2}(n + 1) + \tfrac{1}{2}(n - 1) = h(n)$이고 $h(n) \le c$인 $n$은 유한 개이므로, [[recurrence-by-a-lyapunov-function|함수 하나로 하는 되돌아옴의 판정]]의 (1)을 $D = \{0\}$으로 쓰면 되돌아오는 연쇄이다. $a > \tfrac{1}{2}$이면 $h(n) = q^{-n}$이라 하자. $q^{-1} = \frac{b}{a} < 1$이다. $n \ge 1$이면 $a q^{-1} = b$, $bq = a$이므로 $(ph)(n) = q^{-n}(a q^{-1} + b q) = q^{-n}(b + a) = h(n)$이고, $(ph)(0) = a q^{-1} + b = 2b < 1 = h(0)$이다. $h$는 상수함수가 아니므로 같은 항목의 (4)에 의해 되돌아오지 않는 연쇄이다.
:::

## 예시와 반례

:::example[성공의 이어짐의 정상분포]
[[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (4)에서 모든 $a_n = \tfrac{1}{2}$이면 $m_0 = 2$이고 $\gamma_0(n) = \tfrac{1}{2^n}$이므로 $\pi(n) = \tfrac{1}{2^{n+1}}$입니다. (2)에 의해 $m_n = 2^{n+1}$입니다. 동전을 끝없이 던질 때, 막 $10$번 이어서 앞면이 나온 상태로 다시 돌아오기까지 평균 $2^{11} = 2048$번 던집니다. 돌아오는 시간을 직접 셈하지 않고 정상분포에서 읽었습니다.
:::

:::example[막힌 걷기의 문턱]
(6)의 (ii)에서 줄이 늘 확률 $a$가 $0.49$이면 줄이 비는 일이 평균 $m_0 = \frac{1}{1-q} = \frac{0.51}{0.02} = 25.5$걸음마다 돌아옵니다. $a = \tfrac{1}{2}$이면 줄은 언젠가 반드시 다시 비지만 그때까지의 시간의 평균은 무한합니다. $a$가 $\tfrac{1}{2}$을 넘으면 영영 비지 않을 확률이 생깁니다.
:::

:::counterexample[되돌아오는 연쇄라고 정상분포가 있지는 않다]
공정한 정수 걷기는 되돌아오는 연쇄이지만 정상분포가 없습니다. 되돌아온다는 것과 돌아오는 시간의 평균이 유한하다는 것은 다릅니다. 상태가 유한 개인 기약 연쇄에서는 이 틈이 생기지 않습니다.
:::

:::counterexample[기약이 아니면 $\pi(i) = \frac{1}{m_i}$이 깨질 수 있다]
$S = \{0, 1\}$에서 두 상태가 모두 움직이지 않으면 $m_0 = m_1 = 1$이지만 $\pi = (\tfrac{1}{2}, \tfrac{1}{2})$이 정상분포입니다. (4)의 (i)대로 읽으면 류 $\{0\}$에 실린 확률 $\tfrac{1}{2}$에 $\frac{1}{m_0} = 1$을 곱한 것입니다. 류마다 확률을 얼마씩 나누어 실을지는 정해지지 않으므로 정상분포가 여럿입니다.
:::

## 확인 질문

:::check[정상측도의 합이 무한하면 되돌아오지 않는 연쇄인가?]
그렇지 않습니다. (3)은 정상분포가 없다는 것까지만 말합니다. $0$에서 막힌 걷기에서 $a = \tfrac{1}{2}$이면 합이 무한하고 되돌아오는 연쇄이며, $a = \tfrac{2}{3}$이면 합이 무한하고 되돌아오지 않는 연쇄입니다.
:::

:::check[상태가 무한히 많은 연쇄의 정상분포에서 돌아오는 시간의 평균은 상태마다 고르게 유계일 수 있는가?]
기약 연쇄에서는 없습니다. $\pi(i) = \frac{1}{m_i}$의 합이 $1$이므로, $m_i \le M$인 상태는 많아야 $M$개입니다. 상태가 무한히 많으면 돌아오는 시간의 평균이 얼마든지 큰 상태가 있습니다.
:::
