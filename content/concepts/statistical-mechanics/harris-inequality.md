---
title: 해리스 부등식
title_en: Harris' Inequality
aliases: [해리스의 부등식, 증가사건의 양의 상관, Harris inequality, positive association, Harris-FKG inequality, square-root trick]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "60E15"]
level: undergrad
summary: 변을 독립으로 여닫는 스며들기에서 증가하는 두 사건이 함께 일어날 확률은 두 확률의 곱 이상이다. 유한 개의 변으로 정해지는 사건에서 시작해 무한한 덩어리에 관한 사건까지 넓히고, 합집합의 확률이 크면 그 가운데 하나의 확률도 크다는 꼴로도 적는다.
requires: [bernoulli-percolation, fkg-inequality, holley-inequality, product-over-a-finite-set-in-a-commutative-ring, events-with-determined-probability, limits-preserve-inequalities, limit-of-sum-and-product, power-of-a-real-number, mathematical-induction]
proof: full
sources:
  - ref: bollobas-riordan-harris-kesten
    loc: "2절 Preliminaries, Lemma 1 과 그 아래 두 문단, p.3"
    checked: original
    note: "출처의 보조정리는 유한집합의 부분집합족으로 적은 두 증가사건의 경우이고, 두 감소사건의 경우와 증가사건과 감소사건이 음의 상관을 갖는다는 것은 그 아래의 글에 있다. 증명은 귀납으로 아주 간단하다고만 적는다. 무한 개의 변으로 넓히는 것은 바로 된다고만 말하고 쓰지 않는다. 여기서는 (1)을 FKG 부등식에서 끌어내고, 넓히는 것을 (3)으로 증명한다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.1절, Theorem 1.6 의 (FKG), p.12, 2.1절의 Proposition 2.1 의 증명, p.21, Exercise 22, p.22"
    checked: original
    note: "(1)의 증가사건의 경우는 (FKG)에서 q = 1 인 경우이다. (4)는 Exercise 22 의 제곱근 요령과 같은 부등식이고, 출처는 증명을 연습문제로 둔다. 예시 '네 방향 가운데 하나'는 상자의 네 변에 이 요령을 쓰는 Proposition 2.1 의 증명과 같은 발상이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
바탕 그래프 $(V, E)$, $P_p$, 유한집합 $F$로 정해지는 사건, 증가사건과 감소사건은 [[bernoulli-percolation|베르누이 스며들기]]의 것이고, 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $0 \le p \le 1$이고 $P = P_p$이다. $\mathcal{A}$, $\mathcal{B}$, $\mathcal{A}_i$는 $E$의 유한 부분집합으로 정해지는 사건이다. $\mathcal{A}^c = \{0, 1\}^E - \mathcal{A}$로 쓴다.

1. (해리스 부등식) $\mathcal{A}$와 $\mathcal{B}$가 둘 다 증가사건이거나 둘 다 감소사건이면
   $$
   P(\mathcal{A} \cap \mathcal{B}) \ge P(\mathcal{A})\,P(\mathcal{B})
   $$
   이다. 하나가 증가사건이고 다른 하나가 감소사건이면 $P(\mathcal{A} \cap \mathcal{B}) \le P(\mathcal{A})\,P(\mathcal{B})$이다.
2. (여러 사건) $m$이 자연수이고 $\mathcal{A}_1, \dots, \mathcal{A}_m$이 모두 증가사건이거나 모두 감소사건이면 $P(\mathcal{A}_1 \cap \dots \cap \mathcal{A}_m) \ge P(\mathcal{A}_1) \cdots P(\mathcal{A}_m)$이다.
3. (극한 사건) $(\mathcal{A}_n)$과 $(\mathcal{B}_n)$이 유한 개의 변으로 정해지는 사건의 열이고, 저마다 $n$이 커질 때 늘어나거나 줄어들어 그 합집합 또는 교집합이 $\mathcal{A}_\infty$, $\mathcal{B}_\infty$라 하자. 모든 $\mathcal{A}_n$, $\mathcal{B}_n$이 증가사건이면, $\mathcal{A}_\infty$, $\mathcal{B}_\infty$, $\mathcal{A}_\infty \cap \mathcal{B}_\infty$의 확률이 정해지고 $P(\mathcal{A}_\infty \cap \mathcal{B}_\infty) \ge P(\mathcal{A}_\infty)\,P(\mathcal{B}_\infty)$이다. 특히 $\mathbb{Z}^d$의 모든 $x$, $y$에서
   $$
   \begin{aligned}
   &P(x \leftrightarrow \infty,\ y \leftrightarrow \infty) \\
   &\quad \ge P(0 \leftrightarrow \infty)^2
   \end{aligned}
   $$
   이다.
4. (합집합에서 하나로) $m$이 자연수이고 $\mathcal{A}_1, \dots, \mathcal{A}_m$이 증가사건이며 모든 $i$에서 $P(\mathcal{A}_i) \le t$인 $t \le 1$이 있으면
   $$
   \begin{aligned}
   &(1 - t)^m \\
   &\quad \le 1 - P(\mathcal{A}_1 \cup \dots \cup \mathcal{A}_m)
   \end{aligned}
   $$
   이다.
:::

:::english
Underlying graphs $(V, E)$, $P_p$, events determined by a finite set $F$, and increasing and decreasing events are those of the entry on Bernoulli percolation; events with determined probability are those of the entry of that name. Let $0 \le p \le 1$ and $P = P_p$. The events $\mathcal{A}$, $\mathcal{B}$, $\mathcal{A}_i$ are determined by finite subsets of $E$. Write $\mathcal{A}^c = \{0, 1\}^E - \mathcal{A}$.

1. (Harris' inequality) If $\mathcal{A}$ and $\mathcal{B}$ are both increasing events or both decreasing events, then
   $$
   P(\mathcal{A} \cap \mathcal{B}) \ge P(\mathcal{A})\,P(\mathcal{B}).
   $$
   If one is an increasing event and the other is a decreasing event, then $P(\mathcal{A} \cap \mathcal{B}) \le P(\mathcal{A})\,P(\mathcal{B})$.
2. (Several events) If $m$ is a natural number and $\mathcal{A}_1, \dots, \mathcal{A}_m$ are all increasing events or all decreasing events, then $P(\mathcal{A}_1 \cap \dots \cap \mathcal{A}_m) \ge P(\mathcal{A}_1) \cdots P(\mathcal{A}_m)$.
3. (Limit events) Let $(\mathcal{A}_n)$ and $(\mathcal{B}_n)$ be sequences of events determined by finitely many edges, each of them increasing or decreasing as $n$ grows, with union or intersection $\mathcal{A}_\infty$, $\mathcal{B}_\infty$ respectively. If all $\mathcal{A}_n$ and $\mathcal{B}_n$ are increasing events, then the probabilities of $\mathcal{A}_\infty$, $\mathcal{B}_\infty$, $\mathcal{A}_\infty \cap \mathcal{B}_\infty$ are determined and $P(\mathcal{A}_\infty \cap \mathcal{B}_\infty) \ge P(\mathcal{A}_\infty)\,P(\mathcal{B}_\infty)$. In particular, for all $x$, $y$ in $\mathbb{Z}^d$,
   $$
   \begin{aligned}
   &P(x \leftrightarrow \infty,\ y \leftrightarrow \infty) \\
   &\quad \ge P(0 \leftrightarrow \infty)^2.
   \end{aligned}
   $$
4. (From a union to one event) If $m$ is a natural number, $\mathcal{A}_1, \dots, \mathcal{A}_m$ are increasing events, and there is $t \le 1$ with $P(\mathcal{A}_i) \le t$ for all $i$, then
   $$
   \begin{aligned}
   &(1 - t)^m \\
   &\quad \le 1 - P(\mathcal{A}_1 \cup \dots \cup \mathcal{A}_m).
   \end{aligned}
   $$
:::

## 직관

지도에서 서울과 대전 사이의 길이 열려 있다는 소식을 들었다고 합시다. 도로마다 따로 여닫히더라도, 이 소식은 "길이 많이 열려 있는 날"이라는 쪽으로 마음을 기울게 합니다. 그러면 대전과 부산 사이가 열려 있을 확률도 줄지는 않을 것입니다. 해리스 부등식은 이 짐작이 정확히 맞다고 말합니다. 조건부확률로 쓰면, $P(\mathcal{A}) > 0$일 때 증가하는 $\mathcal{A}$를 알고 난 뒤의 $\mathcal{B}$의 확률은 $P(\mathcal{B})$ 이상입니다.

두 사건이 서로 다른 변을 보면 독립이라 등호입니다. 같은 변을 함께 쓰는 만큼 곱보다 커질 수 있습니다. (2)는 길 여러 개를 이어 붙일 때 씁니다. 짧은 구간마다 길이 있을 확률의 하한을 알면, 모든 구간에 한꺼번에 길이 있을 확률도 그 곱 이상입니다.

## 증명

:::idea
변마다 독립인 확률은 [[fkg-inequality|FKG 부등식]]의 조건을 등호로 만족한다. 두 사건을 유한집합 위의 증가사건으로 옮기는 일만 남는다.
:::

:::hint
두 사건을 함께 정하는 유한집합 $F$를 잡고, 배열의 확률을 변마다의 확률의 곱으로 써 봅니다.
:::

:::hint
(4)는 감소사건 $\mathcal{A}_i^c$들에 (2)를 씁니다.
:::

:::proof
**(1)** $\mathcal{A}$와 $\mathcal{B}$를 정하는 유한집합의 합집합을 $F$라 하면 둘 다 $F$로 정해진다. $\mathcal{A} = [W]_F$, $\mathcal{B} = [W']_F$라 하자. $u \in \{0, 1\}^F$의 질량을 $\mu(u) = p^{o(u)}(1 - p)^{|F| - o(u)}$라 하면 베르누이 스며들기의 (1)에 의해 $\mu$는 $\{0, 1\}^F$ 위의 확률 질량 함수이고 $P(\mathcal{A}) = \mu(W)$, $P(\mathcal{B}) = \mu(W')$, $P(\mathcal{A} \cap \mathcal{B}) = \mu(W \cap W')$이다. $m(1) = p$, $m(0) = 1 - p$로 두면 $\mu(u) = \prod_{e \in F} m(u(e))$이므로 FKG 부등식의 (4)에 의해 $\mu$는 FKG 조건을 만족한다. 베르누이 스며들기의 (6)에 의해 $\mathcal{A}$가 증가사건이면 $W$는 $\{0, 1\}^F$의 증가사건이고, 여집합에 이것을 쓰면 $\mathcal{A}$가 감소사건일 때 $W$는 감소사건이다. $\mathcal{B}$와 $W'$도 같다. FKG 부등식의 (2)의 (i)을 $W$와 $W'$에 쓰면 (1)의 두 부등식이 나온다.

**(2)** $m = 1$이면 등호이다. $m$에서 참이라 하자. 증가사건들의 교집합 $\mathcal{A}_1 \cap \dots \cap \mathcal{A}_m$은 증가사건이고 유한 개의 변으로 정해지므로, 이것과 $\mathcal{A}_{m+1}$에 (1)을 쓰고 귀납 가정을 쓴다. 확률이 $0$ 이상이므로 부등식에 $P(\mathcal{A}_{m+1})$을 곱할 수 있다. 감소사건들의 교집합은 여집합이 증가사건들의 합집합이므로 감소사건이고, 같은 귀납이 된다.

**(3)** 확률이 정해지는 사건의 (3)의 (ii)에 의해 $\mathcal{A}_\infty$, $\mathcal{B}_\infty$의 확률이 정해지고 $P(\mathcal{A}_\infty) = \lim P(\mathcal{A}_n)$, $P(\mathcal{B}_\infty) = \lim P(\mathcal{B}_n)$이다. 두 열이 같은 방향이면 $(\mathcal{A}_n \cap \mathcal{B}_n)$도 그 방향이고 그 극한은 $\mathcal{A}_\infty \cap \mathcal{B}_\infty$이므로, (1)의 부등식에서 $n$을 키우면 된다. $(\mathcal{A}_n)$이 늘어나고 $(\mathcal{B}_n)$이 줄어든다고 하자. $\mathcal{A}_\infty \cap \mathcal{B}_\infty$의 확률은 그 항목의 (2)의 (i)에 의해 정해진다. $m$을 고정하면 $n$이 $m$ 이상일 때 $P(\mathcal{A}_m \cap \mathcal{B}_n) \ge P(\mathcal{A}_m)\,P(\mathcal{B}_n)$이고, $n$을 키우면 $P(\mathcal{A}_\infty \cap \mathcal{B}_\infty) \ge P(\mathcal{A}_m \cap \mathcal{B}_\infty) \ge P(\mathcal{A}_m)\,P(\mathcal{B}_\infty)$이다. $m$을 키우면 된다. 두 열을 바꾼 경우는 이름을 바꾸어 같은 논증을 쓴다. $\{x \leftrightarrow \infty\}$는 유한 개의 변으로 정해지는 증가사건 $\{x \leftrightarrow x + S_n\}$들이 줄어드는 교집합이고, 확률은 $P(0 \leftrightarrow \infty)$이다(베르누이 스며들기의 (4), (5)의 (ii)).

**(4)** $\mathcal{A}_i^c$는 감소사건이고 $P(\mathcal{A}_i^c) = 1 - P(\mathcal{A}_i) \ge 1 - t \ge 0$이다. (2)에 의해 $1 - P(\mathcal{A}_1 \cup \dots \cup \mathcal{A}_m) = P(\mathcal{A}_1^c \cap \dots \cap \mathcal{A}_m^c) \ge P(\mathcal{A}_1^c) \cdots P(\mathcal{A}_m^c) \ge (1 - t)^m$이다.
:::

## 예시와 반례

:::example[변을 하나 함께 쓰는 두 사건]
세 점 $0, 1, 2$를 두 변으로 이은 줄에서 $\mathcal{A} = \{0 \leftrightarrow 1\}$, $\mathcal{B} = \{0 \leftrightarrow 2\}$라 합시다. $P(\mathcal{A}) = p$, $P(\mathcal{B}) = p^2$이고 $\mathcal{B} \subseteq \mathcal{A}$이므로 $P(\mathcal{A} \cap \mathcal{B}) = p^2 \ge p^3$입니다. $0 < p < 1$이면 부등호가 엄격합니다.
:::

:::example[네 방향 가운데 하나]
어떤 정사각형의 네 변에 이르는 사건 $\mathcal{A}_1, \dots, \mathcal{A}_4$가 증가사건이고 확률이 모두 $t$이며, 합집합의 확률이 $\frac{9999}{10000}$ 이상이라 합시다. (4)에 의해 $(1 - t)^4 \le \frac{1}{10000}$이므로 $1 - t \le \frac{1}{10}$, 곧 $t \ge \frac{9}{10}$입니다. 합집합의 확률을 넷으로 나누면 $t \ge \frac{9999}{40000}$, 곧 약 $\frac{1}{4}$ 이상이라는 것밖에 얻지 못합니다.
:::

:::counterexample[증가하지도 감소하지도 않는 사건]
변이 $e$, $f$ 두 개이고 $p = \frac{1}{2}$이라 합시다. $\mathcal{A}$를 "$e$가 열려 있다", $\mathcal{B}$를 "열린 변이 정확히 하나이다"라 하고 $\mathcal{C}$를 "$e$는 닫히고 $f$는 열려 있다"라 하면, $P(\mathcal{A} \cap \mathcal{C}) = 0$이고 $P(\mathcal{A})\,P(\mathcal{C}) = \frac{1}{8}$이라 부등식이 깨집니다. $\mathcal{B}$에서는 $P(\mathcal{A} \cap \mathcal{B}) = \frac{1}{4} = P(\mathcal{A})\,P(\mathcal{B})$로 등호입니다. 증가하지 않는 사건에서는 (1)이 아무것도 약속하지 않습니다.
:::

## 확인 질문

:::check[증가하는 두 사건 가운데 하나의 확률이 1 이면 (1)의 두 쪽은 어떻게 되나요?]
$P(\mathcal{A}) = 1$이면 $P(\mathcal{A} \cap \mathcal{B}) = P(\mathcal{B})$이고 오른쪽도 $P(\mathcal{B})$라 등호입니다.
:::

:::check[x ↔ y 와 y ↔ z 의 확률이 각각 1/2 이상이면 x ↔ z 의 확률에 대해 무엇을 말할 수 있을까요? 모두 유한한 상자 안의 이야기라 합시다.]
두 사건이 함께 일어나면 $x \leftrightarrow z$이고, 두 사건은 증가사건입니다. 따라서 $P(x \leftrightarrow z) \ge \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$입니다.
:::
