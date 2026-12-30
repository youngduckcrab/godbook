---
title: 멸종 확률
title_en: Extinction Probability
aliases: [분기과정의 멸종, 멸종 시각의 분포, extinction probability, probability of ultimate extinction]
kind: theorem
field: probability
msc: ["60J80"]
level: undergrad
summary: "분기과정에서 언젠가 세대가 비게 될 확률은, 한 명에서 시작하면 자손 분포의 생성함수의 고정점 가운데 닫힌구간 [0, 1] 에서 가장 작은 것이다. i 명에서 시작하면 그 i 제곱이다."
requires: [galton-watson-process, generating-function-of-a-generation, markov-chain-on-countable-states, events-with-determined-probability, monotone-convergence-theorem, continuous-function, limits-preserve-inequalities, power-of-a-real-number, mathematical-induction]
proof: full
sources:
  - ref: abraham-delmas-galton-watson-trees
    loc: "2.2.2절, 멸종 사건과 특별한 경우, Remark 2.4 (p.6), Corollary 2.5 앞의 계산, Lemma 2.6 (p.7)"
    checked: original
    note: "출처는 나무의 분기 성질로 멸종 확률이 g(r) = r 의 [0, 1] 안의 해임을 보이고, Remark 2.4 에서 q = 0 인 것이 p(0) = 0 일 때뿐임을 적는다. Lemma 2.6 은 평균이 1 보다 큰 경우에 멸종 확률이 가장 작은 해 q 라는 것을, 멸종을 조건으로 한 나무의 분포로 증명한다. 이 항목은 n세대까지 빌 확률 f_n(0) 의 극한으로 가장 작은 해임을 증명한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.2절, 식 (10.1)–(10.3) (p.379), Theorem 10.2 (p.380), 이차식의 계산 (p.381), Example 10.8 (p.378), Example 10.11 (p.384–385), Exercise 1 (p.392)"
    checked: original
    note: "출처는 n세대까지 죽어 없어질 확률 d_n 이 늘어나 극한 d 를 갖고 d = h(d) 라고 한 뒤, 그 극한이 가장 작은 해임을 그래프로 설명한다. 예시 '자손이 두 명을 넘지 않는 집안'의 두 해 1 과 p_0/p_2 는 출처 p.381 의 계산이다. 출처는 p.379 에서 왓슨이 1 을 유일한 해로 여긴 것이 잘못이었다고 설명하고, 반례 '$f(s) = s$를 풀기만 하면 되는 것은 아니다'의 둘째 분포가 그런 경우이다. 이 반례의 첫 분포 1/2, 1/4, 1/4 은 Example 10.8 과 Exercise 1 (a)의 분포이다. Exercise 1 의 (d)와 (e)는 예시 '등비수열로 줄어드는 자손 분포'에서 r = 1/2, r = 2/3 인 경우이고, Example 10.11 은 이보다 넓은 기하급수 꼴의 분포를 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자손 분포 $\rho$, 갈톤–왓슨 분기과정 $(Z_n)$과 그 확률 $P_i$는 [[galton-watson-process|갈톤–왓슨 분기과정]]의 것이고, 분포의 생성함수 $G_\nu$와 $f = G_\rho$, $f_n$은 [[generating-function-of-a-generation|세대의 크기의 생성함수]]의 것이다. $P_\nu$는 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, 확률이 정해진다는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고 $0^0 = 1$이다.

**멸종.** 사건
$$
\begin{aligned}
&\{\text{멸종}\} = \bigcup_{n \ge 0} \{Z_n = 0\}
\end{aligned}
$$
이 일어날 때 분기과정이 **멸종한다**(becomes extinct)고 한다. 곧 비어 있는 세대가 있다는 사건이다.

다음이 성립한다. $i$, $n$은 $0$ 이상인 정수이다.

1. (정해진다) 모든 처음 분포 $\nu$에서 멸종의 확률이 정해지고 $P_\nu(\text{멸종}) = \lim_{n \to \infty} P_\nu(Z_n = 0)$이다. 수열 $(f_n(0))$은 줄지 않고 수렴한다. 그 극한을
   $$
   q = \lim_{n \to \infty} f_n(0) = P_1(\text{멸종})
   $$
   으로 쓰고 자손 분포 $\rho$의 **멸종 확률**(extinction probability)이라 한다.
2. (가장 작은 고정점) $q$는 $[0, 1]$에서 $f(s) = s$인 $s$ 가운데 가장 작은 것이다. $s = 1$도 언제나 그런 수이다.
3. (다른 처음 분포) $P_i(\text{멸종}) = q^i$이고, 일반적으로 $P_\nu(\text{멸종}) = G_\nu(q)$이다.
4. ($q$의 범위) $\rho(0) \le q \le 1$이다. $q = 0$인 것은 정확히 $\rho(0) = 0$일 때이다.
5. (멸종하는 세대) $n \ge 1$이면 $P_1(Z_{n-1} \ne 0,\ Z_n = 0) = f_n(0) - f_{n-1}(0)$이다.
:::

:::english
The offspring distribution $\rho$, the Galton–Watson branching process $(Z_n)$ and its probabilities $P_i$ are as in the entry on the Galton–Watson branching process; the generating function $G_\nu$ of a distribution and $f = G_\rho$, $f_n$ are as in the entry on the generating function of a generation size. $P_\nu$ is as in the entry on Markov chains on countably many states, and that a probability is determined is as in the entry on events with determined probability. Powers are as in the entry on powers of a real number, with $0^0 = 1$.

**Extinction.** When the event
$$
\begin{aligned}
&\{\text{extinction}\} = \bigcup_{n \ge 0} \{Z_n = 0\}
\end{aligned}
$$
occurs, the branching process is said to **become extinct**. That is, it is the event that some generation is empty.

The following hold. Here $i$, $n$ are nonnegative integers.

1. (Determined) For every initial distribution $\nu$ the probability of extinction is determined, and $P_\nu(\text{extinction}) = \lim_{n \to \infty} P_\nu(Z_n = 0)$. The sequence $(f_n(0))$ is nondecreasing and converges. Its limit is written
   $$
   q = \lim_{n \to \infty} f_n(0) = P_1(\text{extinction})
   $$
   and is called the **extinction probability** of the offspring distribution $\rho$.
2. (Smallest fixed point) $q$ is the smallest $s$ in $[0, 1]$ with $f(s) = s$. The number $s = 1$ is always one of these.
3. (Other initial distributions) $P_i(\text{extinction}) = q^i$, and in general $P_\nu(\text{extinction}) = G_\nu(q)$.
4. (Range of $q$) $\rho(0) \le q \le 1$. We have $q = 0$ exactly when $\rho(0) = 0$.
5. (Generation of extinction) If $n \ge 1$, then $P_1(Z_{n-1} \ne 0,\ Z_n = 0) = f_n(0) - f_{n-1}(0)$.
:::

## 직관

한 명에서 시작한 집안이 언젠가 끊길 확률을 $q$라 합시다. 첫 사람이 자손을 $k$명 남기면 그 $k$명의 집안이 모두 끊겨야 하고, 그 확률은 $q^k$입니다. $k$에 대하여 평균하면 $q = f(q)$입니다. 그런데 이 식만으로는 $q$가 정해지지 않습니다. $s = 1$이 언제나 해이기 때문입니다.

어느 해인지는 세대를 하나씩 따라가면 알 수 있습니다. $n$세대까지 끊길 확률은 $0$에서 시작해 $f$를 거듭 적용한 수열입니다. 이 수열은 왼쪽에서 올라가 가장 작은 고정점으로 다가가고, 그것을 넘어가지 못합니다. $f$가 순서를 지키므로 고정점보다 작은 수는 $f$를 적용해도 그 고정점을 넘지 않기 때문입니다.

## 증명

:::idea
비어 있는 세대가 있다는 사건은 $n$세대가 비어 있다는 사건들이 늘어나며 이루는 합집합과 거의 확실히 같다. 그 확률 $f_n(0)$의 극한은 $f$의 연속성에 의해 고정점이고, $f$의 단조성에 의해 다른 고정점보다 크지 않다.
:::

:::hint
$r \in [0, 1]$이 $f(r) = r$이면 $f_n(0) \le f_n(r) = r$이다.
:::

:::proof
[[galton-watson-process|갈톤–왓슨 분기과정]], [[generating-function-of-a-generation|세대의 크기의 생성함수]], [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 각각 "분기과정의 (n)", "생성함수의 (n)", "사건의 (n)"으로 인용한다.

**(1)** $A_n = \bigcup_{l=0}^{n} \{Z_l = 0\}$은 유한한 시각으로 정해지는 집합이고 $n$에 대하여 증가하며 그 합집합이 멸종이다. 사건의 (3)의 (ii)에 의해 멸종의 확률이 정해지고 $\lim_{n \to \infty} P_\nu(A_n)$이다. $\{Z_n = 0\} \subseteq A_n$이고, 분기과정의 (5)에 의해 $l \le n$마다 $P_\nu(Z_l = 0,\ Z_n \ne 0) = 0$이므로 $P_\nu(A_n) = P_\nu(Z_n = 0)$이다. $\nu = \delta_1$이면 생성함수의 (4)에 의해 이것은 $f_n(0)$이다. $A_n$이 증가하므로 $(f_n(0))$은 줄지 않고, $1$ 이하이므로 [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 수렴한다.

**(2)** 생성함수의 (2)에 의해 $f_{n+1}(0) = f(f_n(0))$이고, 생성함수의 (3)에 의해 $f$는 $[0, 1]$에서 [[continuous-function|연속함수]]이다. $n$을 키우면 $q = f(q)$이다. $f(1) = 1$이다. $r \in [0, 1]$이 $f(r) = r$이면 [[mathematical-induction|수학적 귀납법]]으로 $f_n(r) = r$이고, $f_n$이 단조이므로 $f_n(0) \le f_n(r) = r$이다. [[limits-preserve-inequalities|극한과 부등식]]에 의해 $q \le r$이다.

**(3)** $P_\nu(Z_n = 0) = \sum_{i \ge 0} \nu(i)\,P_i(Z_n = 0)$이고(연쇄의 처음 상태로 나누기, [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (5)의 (i)) 생성함수의 (4)에 의해 이것은 $\sum_{i \ge 0} \nu(i)\,f_n(0)^i = G_\nu(f_n(0))$이다. $G_\nu$가 연속이므로 극한은 $G_\nu(q)$이다. $\nu = \delta_i$이면 $G_\nu(q) = q^i$이다.

**(4)** $\rho(0) = f_1(0) \le q \le 1$이므로 $q = 0$이면 $\rho(0) = 0$이다. $\rho(0) = 0$이면 $f(0) = \rho(0) = 0$이므로 $0$이 고정점이고 (2)에 의해 $q = 0$이다.

**(5)** $P_1(Z_{n-1} = 0,\ Z_n \ne 0) = 0$이므로 $P_1(Z_{n-1} = 0,\ Z_n = 0) = P_1(Z_{n-1} = 0) = f_{n-1}(0)$이다. 이것을 $P_1(Z_n = 0) = f_n(0)$에서 뺀다.
:::

## 예시와 반례

:::example[자손이 두 명을 넘지 않는 집안]
$\rho(0) + \rho(1) + \rho(2) = 1$이고 $\rho(2) > 0$이라 합시다. $\rho(1) = 1 - \rho(0) - \rho(2)$이므로
$$
f(s) - s = (1 - s)\bigl(\rho(0) - \rho(2)\,s\bigr)
$$
입니다. 해는 $1$과 $\rho(0)/\rho(2)$이고, $q$는 $1$과 $\rho(0)/\rho(2)$ 가운데 크지 않은 쪽입니다. $\rho(0) = \tfrac{1}{3}$, $\rho(1) = \tfrac{1}{6}$, $\rho(2) = \tfrac{1}{2}$이면 $q = \tfrac{2}{3}$이고, 두 명에서 시작하면 $\tfrac{4}{9}$입니다.
:::

:::example[등비수열로 줄어드는 자손 분포]
$0 < r < 1$이고 $\rho(k) = (1 - r)r^k$이면 $f(s) = \frac{1 - r}{1 - rs}$입니다. $f(s) = s$는 $rs^2 - s + 1 - r = 0$, 곧 $(s - 1)(rs - (1 - r)) = 0$과 같습니다. $r \le \tfrac{1}{2}$이면 $\tfrac{1-r}{r} \ge 1$이므로 $q = 1$이고, $r > \tfrac{1}{2}$이면 $q = \tfrac{1-r}{r}$입니다. $r = \tfrac{3}{5}$이면 $q = \tfrac{2}{3}$입니다.
:::

:::counterexample[$f(s) = s$를 풀기만 하면 되는 것은 아니다]
위 첫 예시에서 $\rho(0) = \tfrac{1}{2}$, $\rho(1) = \tfrac{1}{4}$, $\rho(2) = \tfrac{1}{4}$이면 두 해는 $1$과 $2$이고 $q = 1$입니다. $\rho(0) = \tfrac{1}{3}$, $\rho(1) = \tfrac{1}{6}$, $\rho(2) = \tfrac{1}{2}$일 때에도 $1$은 해이지만 멸종 확률이 아닙니다. 첫 사람의 자손의 수로 나누어 얻은 등식은 $q$가 만족하는 식일 뿐이고, 어느 해인지는 (2)가 정합니다.
:::

## 확인 질문

:::check[$\rho(1) = 1$이면 $f(s) = s$의 해와 $q$는?]
$f(s) = s$이므로 $[0, 1]$의 모든 수가 해이고, 가장 작은 것은 $0$입니다. 실제로 세대마다 늘 한 명이므로 멸종하지 않습니다.
:::

:::check[처음 인원이 확률 $\tfrac{1}{2}$씩으로 $0$명이거나 $2$명이고 $q = \tfrac{2}{3}$이면 멸종할 확률은?]
$G_\nu(s) = \tfrac{1}{2} + \tfrac{1}{2}s^2$이므로 (3)에 의해 $\tfrac{1}{2} + \tfrac{1}{2} \cdot \tfrac{4}{9} = \tfrac{13}{18}$입니다. 처음부터 아무도 없는 것도 멸종에 들어갑니다.
:::
