---
title: 여러 부분집합을 고르게 나누는 두 색칠
title_en: Two-Colorings with Small Discrepancy
aliases: [불일치가 작은 두 색칠, two-coloring with small discrepancy, discrepancy of a set system]
kind: theorem
field: combinatorics
msc: ["05D40"]
level: undergrad
summary: 유한집합 V 의 부분집합 M 개가 저마다 원소를 k 개 이하로 가지면, V 의 원소를 1 과 −1 로 칠해 모든 부분집합에서 칠한 수의 합의 절댓값이 √(2k ln(2M)) 이하가 되게 할 수 있다. 무작위로 칠했을 때 실패할 확률이 1 보다 작다는 것으로 증명한다.
requires: [finite-set, number-of-elements-is-unique, power-set, sum-over-a-finite-set, square-root-exists, natural-logarithm, sums-of-random-signs, archimedean-property, tail-bound-for-random-signs, exponential-function, laws-of-exponential-function, properties-of-probability, discrete-probability-space, subset-of-finite-set]
proof: full
sources:
  - ref: edmonds-paulson-lovasz-local-lemma
    loc: 4.3절 Basic Bounds, Theorem 4.1 (Union Bound); 4.4절 Obtain Structure (p. 7)
    checked: original
    note: "출처 Theorem 4.1(p. 7)은 피하려는 사건들의 확률의 합이 1 보다 작으면 그 사건들을 모두 피할 확률이 0 보다 크다는 것을 진술하고, 4.4절(p. 7)은 확률이 0 보다 크다는 것에서 원하는 대상이 하나 있다는 것을 꺼내는 단계를 따로 적는다. 이 항목의 증명은 이 두 단계를, 부분집합마다 색의 합이 큰 사건에 쓴다."
  - ref: mulzer-five-proofs-of-chernoff
    loc: 3.1절 The Moment Method (p. 2–3)
    checked: original
    note: "사건 하나의 확률을 어림하는 데 쓰는 tail-bound-for-random-signs 의 증명이 따르는 방법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 멱집합 $\mathscr{P}(V)$는 [[power-set|멱집합]], 유한집합 위의 합 $\sum_{v \in F}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 제곱근은 [[square-root-exists|제곱근의 존재]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$V$를 유한집합, $\mathcal{E} \subseteq \mathscr{P}(V)$를 공집합이 아닌 집합족이라 하고 $M = |\mathcal{E}|$로 두자. $k$를 자연수라 하고, 모든 $F \in \mathcal{E}$에서 $|F| \le k$라 하자. 그러면 함수 $h : V \to \{1, -1\}$이 있어 모든 $F \in \mathcal{E}$에서
$$
\Bigl| \sum_{v \in F} h(v) \Bigr| \le \sqrt{2k\ln(2M)}
$$
이다. 특히 $|V| = n \ge 1$이면 $k = n$으로 둘 수 있으므로, 오른쪽을 $\sqrt{2n\ln(2M)}$으로 하는 $h$가 있다.

$h$를 두 색 $1$, $-1$로 $V$를 칠한 것으로 보면, $\bigl| \sum_{v \in F} h(v) \bigr|$는 $F$에서 두 색의 원소의 개수의 차이다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on them, the power set $\mathscr{P}(V)$ is as in the entry on power sets, and the sum $\sum_{v \in F}$ over a finite set is as in the entry on sums over a finite set. The square root and the natural logarithm $\ln$ are as in the entries on them.

Let $V$ be a finite set, let $\mathcal{E} \subseteq \mathscr{P}(V)$ be a nonempty family of sets, and put $M = |\mathcal{E}|$. Let $k$ be a natural number with $|F| \le k$ for every $F \in \mathcal{E}$. Then there is a function $h : V \to \{1, -1\}$ such that for every $F \in \mathcal{E}$
$$
\Bigl| \sum_{v \in F} h(v) \Bigr| \le \sqrt{2k\ln(2M)}.
$$
In particular, if $|V| = n \ge 1$, we may take $k = n$, so there is an $h$ with right-hand side $\sqrt{2n\ln(2M)}$.

If $h$ is regarded as a coloring of $V$ with the two colors $1$ and $-1$, then $\bigl| \sum_{v \in F} h(v) \bigr|$ is the difference between the numbers of elements of $F$ of the two colors.
:::

## 직관

학생들을 두 편으로 나누는데 동아리마다 두 편의 사람 수가 비슷했으면 합니다. 동아리 하나만 생각하면 절반씩 나누면 됩니다. 그런데 한 사람이 여러 동아리에 들어 있으면 한 동아리를 맞추려고 사람을 옮길 때 다른 동아리가 어긋납니다.

정리는 동전을 던져 편을 정하는 방법으로 충분하다고 말합니다. 동아리 하나에서 두 편의 차가 크게 벌어질 확률은 [[tail-bound-for-random-signs|공정한 부호의 합의 꼬리 어림]]에 의해 아주 작습니다. 동아리가 $M$개이면 어느 한 곳에서라도 벌어질 확률은 그 확률들의 합 이하입니다. 이 합이 $1$보다 작아지도록 "크게"의 기준을 잡으면, 어느 동아리에서도 벌어지지 않는 나누기가 적어도 하나 있습니다. 기준에 $M$이 로그로만 들어가므로 동아리의 수가 많아도 기준은 천천히 커집니다.

## 증명

:::idea
$V$의 원소마다 서로 독립인 공정한 부호로 색을 정한다. $\sqrt{2k\ln(2M)}$보다 큰 가장 작은 정수를 $a$라 하면, 부분집합 하나에서 합의 절댓값이 $a$ 이상일 확률은 $1/M$보다 작다. $M$개의 확률을 더해도 $1$보다 작으므로 실패하지 않는 색칠이 있다.
:::

:::hint
부분집합 하나를 고정하면 그 위의 색의 합은 서로 독립인 공정한 부호의 합이다. 부분집합끼리 원소를 함께 가져도 이 말은 그대로 맞는가?
:::

:::hint
합의 절댓값이 $b = \sqrt{2k\ln(2M)}$ 이상일 확률의 어림은 정확히 $1/M$이다. $M$개를 더한 것이 $1$보다 작으려면 기준을 조금 올려야 한다. 합이 정수라는 것을 써 보라.
:::

:::proof
$V = \emptyset$이면 $\mathcal{E} = \{\emptyset\}$이고 합은 $0$이므로 공집합에서 $\{1, -1\}$로의 함수가 조건을 만족한다. 이제 $n = |V| \ge 1$이라 하고 전단사 $\tau : \{1, \dots, n\} \to V$를 하나 잡자.

**색칠의 확률공간.** $\{1, -1\}$ 위의 균등 확률공간 $n$개의 곱 확률공간을 $(\Omega, m)$, 그 확률을 $P$라 하자. [[sums-of-random-signs|공정한 부호의 합]]의 (5)에 의해 좌표 함수 $\zeta_1, \dots, \zeta_n$은 서로 독립인 공정한 부호이고, $\zeta_i$의 값은 모두 $1$이거나 $-1$이다. $\omega \in \Omega$마다 $h_\omega(\tau(i)) = \zeta_i(\omega)$인 함수 $h_\omega : V \to \{1, -1\}$이 정해진다.

**부분집합 하나.** $F \in \mathcal{E}$에 대하여 $J_F = \{i \in \{1, \dots, n\} : \tau(i) \in F\}$라 하자. $\tau$를 $J_F$로 제한한 것은 $J_F$에서 $F$로의 전단사이므로 $|J_F| = |F| \le k$이고, 유한집합 위의 합의 (3)에 의해
$$
\sum_{v \in F} h_\omega(v) = \sum_{i \in J_F} \zeta_i(\omega)
$$
이다. 이 수를 $T_F(\omega)$로 쓰자. 이것은 정수이다.

$b = \sqrt{2k\ln(2M)}$으로 두자. $2M \ge 2$이므로 $\ln(2M) > 0$이고 $b > 0$이다. [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $a - 1 \le b < a$인 정수 $a$가 있다. [[tail-bound-for-random-signs|공정한 부호의 합의 꼬리 어림]]의 (5)와 $a^2 > b^2$에 의해
$$
\begin{aligned}
&P(|T_F| \ge a) \\
&\quad \le 2\exp\Bigl(-\frac{a^2}{2k}\Bigr) \\
&\quad < 2\exp\Bigl(-\frac{b^2}{2k}\Bigr) \\
&\quad = 2\exp(-\ln(2M)) = \frac{1}{M}
\end{aligned}
$$
이다([[exponential-function|지수함수]]의 (1), (2)와 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)).

**모든 부분집합.** $\mathcal{E}$의 원소를 $F_1, \dots, F_M$으로 늘어놓고 $E_j = \{|T_{F_j}| \ge a\}$라 하자. [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해
$$
\begin{aligned}
P\Bigl(\bigcup_{j=1}^{M} E_j\Bigr) &\le \sum_{j=1}^{M} P(E_j) \\
&< M \cdot \frac{1}{M} = 1
\end{aligned}
$$
이다. 확률의 기본 성질의 (2)에 의해 여사건의 확률은 $0$보다 크다. [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 공집합의 확률은 $0$이므로 여사건은 공집합이 아니고, 어느 $E_j$에도 들지 않는 $\omega \in \Omega$가 있다. $h = h_\omega$로 두자. 모든 $F \in \mathcal{E}$에서 $|T_F(\omega)| < a$이고 $|T_F(\omega)|$와 $a$가 정수이므로 $|T_F(\omega)| \le a - 1 \le b$이다.

$|V| = n \ge 1$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 모든 $F \in \mathcal{E}$에서 $|F| \le n$이므로 $k = n$으로 둘 수 있다.
:::

## 예시와 반례

:::example[원소 100개의 집합과 부분집합 100개]
$|V| = 100$, $|\mathcal{E}| = 100$이면 $\sqrt{200\ln 200}$은 약 $32.55$입니다. 부분집합 $100$개를 어떻게 고르든, 모든 부분집합에서 두 색의 개수의 차가 $32$ 이하인 두 색칠이 있습니다. 부분집합이 모두 원소를 $25$개 이하로 가지면 $k = 25$로 두어 $\sqrt{50\ln 200}$, 약 $16.28$로 줄일 수 있습니다.
:::

:::counterexample[차를 모두 0으로 만들 수 없는 예]
$V = \{1, 2, 3\}$이고 $\mathcal{E} = \{\{1, 2\}, \{1, 3\}, \{2, 3\}\}$이라 합시다. 세 원소를 두 색으로 칠하면 색이 같은 두 원소가 있고, 그 둘로 된 부분집합에서 합의 절댓값은 $2$입니다. 부분집합마다 따로 보면 원소가 둘이므로 차를 $0$으로 만들 수 있지만, 세 부분집합을 함께 $0$으로 만들 수는 없습니다. $k = 2$, $M = 3$일 때 정리의 어림은 약 $2.68$입니다.
:::

:::counterexample[모든 부분집합을 모은 경우]
$|V| = n \ge 1$이고 $\mathcal{E} = \mathscr{P}(V)$이면 $M = 2^n$입니다. 어떻게 칠하든 두 색 가운데 하나는 원소를 $n/2$개 이상 갖고, 그 색의 원소 전체로 된 부분집합에서 합의 절댓값은 $n/2$ 이상입니다. 정리의 어림은 $\sqrt{2n(n+1)\ln 2}$로 $n$보다 큽니다. 합의 절댓값이 $n$ 이하라는 것은 아무 색칠에서나 참이므로, 부분집합이 이렇게 많으면 정리는 새로운 것을 알려 주지 않습니다.
:::

## 확인 질문

:::check[모든 부분집합의 원소가 $k$개 이하일 때, 정리의 어림이 $k$보다 작은 것은 $M$이 얼마일 때인가?]
$\sqrt{2k\ln(2M)} < k$인 것은 $\ln(2M) < k/2$인 것, 곧 $M < \frac{1}{2}\exp(k/2)$인 것과 같습니다. $k = 20$이면 $\frac{1}{2}\exp(10)$이 약 $11013.2$이므로 $M \le 11013$일 때입니다. $M$이 그보다 크면 아무 색칠에서나 성립하는 어림 $k$가 더 낫습니다.
:::

:::check[부분집합 $F_1$과 $F_2$가 원소를 함께 가지면 두 사건 $E_1$, $E_2$가 독립이 아닐 수 있다. 증명은 어디서 이것을 피하는가?]
합집합의 확률이 확률의 합 이하라는 부등식은 사건들이 독립이 아니어도 성립합니다. 서로 독립이라는 성질은 부분집합 하나를 고정하고 그 안의 부호들을 더할 때만 씁니다.
:::
