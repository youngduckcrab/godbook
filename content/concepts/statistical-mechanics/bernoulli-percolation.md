---
title: 베르누이 스며들기
title_en: Bernoulli Percolation
aliases: [변 스며들기, 스며들기, 침투 모형, 열린 변, 열린 경로, 덩어리, 증가사건, bond percolation, percolation, open edge, open path, open cluster, increasing event]
kind: definition
field: statistical-mechanics
msc: ["60K35", "82B43"]
level: undergrad
summary: 격자의 변마다 서로 독립으로 확률 p 로 열고 1 − p 로 닫는 확률 모형을 정의하고, 열린 변을 따라 이어진다는 것과 점의 덩어리를 정한다. 유한 개의 변으로 정해지는 사건의 확률은 p 의 다항식이고, 원점의 덩어리가 무한하다는 사건은 그런 사건들이 줄어드는 극한이다.
requires: [graph, examples-of-networks, countably-infinite-set, operations-on-countable-sets, path-space-over-countable-times, independent-coordinates-and-transfer, events-with-determined-probability, discrete-probability-space, product-over-a-finite-set-in-a-commutative-ring, sum-over-a-finite-set, polynomials-and-polynomial-functions, power-of-a-real-number, components-of-a-graph, walk-and-path-in-a-graph, random-graph, set-algebra-probability, well-ordering-principle, absolute-value, holley-inequality]
sources:
  - ref: duminil-copin-sixty-years-percolation
    loc: "1.1절 What is percolation?, p.1–2"
    checked: original
    note: "출처는 꼭짓점이 가산인 그래프의 변마다 0 이나 1 을 주는 함수를 배열로 하고, 변마다 독립으로 확률 p 로 여는 모형을 베르누이 스며들기라 한다. 꼭짓점을 열고 닫는 모형(site percolation)도 함께 말하지만 이 강의는 변을 여는 모형만 다룬다. 확률이 가산 개의 변 위에서 어떻게 정해지는지는 출처가 말하지 않는다. 여기서는 앞 강의의 경로 공간의 확률로 정했다."
  - ref: duminil-copin-tassion-percolation-zd
    loc: "1절 Statement of the result 의 Notation, p.1"
    checked: original
    note: "상자 Λ_n 과 S 안에서 이어진다는 뜻의 기호가 여기에 있다. 출처는 Λ_n 에서 Λ_{n−1} 을 뺀 집합을 경계의 기호 ∂Λ_n 으로 쓴다. 이 사이트에서 ∂A 는 바깥 이웃의 집합이므로 S_n 으로 바꾸어 썼다. 출처는 d 가 2 이상일 때만 말하고 여기서는 d = 1 도 넣는다."
  - ref: bollobas-riordan-harris-kesten
    loc: "1절 Introduction, p.1"
    checked: original
    note: "평면 격자에서 변마다 독립으로 확률 p 로 여는 곱측도 P_p, 열린 경로, 점 v 의 열린 덩어리 C_v 를 같은 뜻으로 정한다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.2절, p.6–7, 1.3.1절의 식 (1.8), p.10"
    checked: original
    note: "배열, 열린 변, 덩어리, 베르누이 스며들기를 같은 뜻으로 정한다. 증가사건의 정의가 (1.8)이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-31
---

:::statement
가산집합은 [[countably-infinite-set|가산 무한 집합]], 그래프는 [[graph|그래프]], $\mathbb{Z}^d$와 $\|x\|_1$, $e_i$는 [[examples-of-networks|회로망의 예]]의 (3)의 것이다. 경로 공간의 $[W]_F$, $\mathcal{C}_{T,S}$와 일관된 족이 정하는 확률은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 것이고, 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $d$는 자연수이고 $p$는 $0 \le p \le 1$인 실수이다. 거듭제곱에서 $0^0 = 1$이다.

**바탕 그래프.** $V$가 공집합이 아닌 가산집합이고 $E$의 모든 원소가 원소를 $2$개 갖는 $V$의 부분집합일 때, 순서쌍 $(V, E)$를 **바탕 그래프**(underlying graph)라 한다. $V$가 유한집합이면 이것은 그래프이다. $E$는 가산집합이다. $E$의 원소를 **변**이라 하고, $A \subseteq V$일 때 $e \subseteq A$인 변 $e$를 **$A$ 안의 변**이라 한다.

**격자와 상자.** $\|x - y\|_1 = 1$인 $x, y \in \mathbb{Z}^d$의 집합 $\{x, y\}$ 전체의 집합을 $\mathbb{E}^d$로 쓴다. $(\mathbb{Z}^d, \mathbb{E}^d)$는 바탕 그래프이고, $\{x, y\} \in \mathbb{E}^d$일 때 $x$와 $y$를 **이웃**이라 한다. $\|x\|_\infty = \max_{1 \le i \le d} |x(i)|$로 쓰고, $0$ 이상인 정수 $n$에 대하여
$$
\begin{gathered}
\Lambda_n = \{x \in \mathbb{Z}^d : \|x\|_\infty \le n\}, \\
S_n = \{x \in \mathbb{Z}^d : \|x\|_\infty = n\}
\end{gathered}
$$
으로 둔다. $\Lambda_n$은 유한집합이고 $S_0 = \{0\}$이다. $x \in \mathbb{Z}^d$이고 $A \subseteq \mathbb{Z}^d$이면 $x + A = \{x + a : a \in A\}$이다.

**배열.** $(V, E)$가 바탕 그래프라 하자. $\omega \in \{0, 1\}^E$를 **배열**(configuration)이라 하고, 변 $e$가 $\omega(e) = 1$이면 **열려 있다**(open), $\omega(e) = 0$이면 **닫혀 있다**(closed)고 한다.

**열린 경로와 덩어리.** $A \subseteq V$이고 $x, y \in A$라 하자. 정수 $k \ge 0$과 함수 $w : \{0, \dots, k\} \to A$가 있어 $w(0) = x$, $w(k) = y$이고 $1 \le i \le k$인 모든 $i$에서 $\{w(i - 1), w(i)\}$가 열린 변일 때, $x$와 $y$가 **$A$ 안에서 이어진다**고 하고 $x \overset{A}{\leftrightarrow} y$로 쓴다. 이런 $w$를 $A$ 안의 길이 $k$인 **열린 걸음**이라 하고, 단사이면 **열린 경로**(open path)라 한다. $B \subseteq V$일 때 $x \overset{A}{\leftrightarrow} y$인 $y \in A \cap B$가 있으면 $x \overset{A}{\leftrightarrow} B$로 쓴다. $A = V$이면 $A$를 적지 않고 $x \leftrightarrow y$로 쓴다. $x$의 **덩어리**(open cluster)는
$$
C(x) = \{y \in V : x \leftrightarrow y\}
$$
이다. $C(x)$가 무한집합이면 $x \leftrightarrow \infty$로 쓴다.

**베르누이 스며들기.** $\rho(1) = p$, $\rho(0) = 1 - p$인 이산 확률공간 $(\{0, 1\}, \rho)$를 모든 변에 두고 [[independent-coordinates-and-transfer|독립인 좌표]]의 (1)로 정한 $\mathcal{C}_{E, \{0,1\}}$ 위의 확률을 $P_p$로 쓴다. $\{0, 1\}^E$에 $P_p$를 준 것을 변이 열릴 확률이 $p$인 **베르누이 스며들기**(Bernoulli percolation)라 한다. $F$가 $E$의 유한 부분집합일 때 $W \subseteq \{0, 1\}^F$로 $[W]_F$ 꼴로 쓰이는 사건을 **$F$로 정해지는 사건**이라 한다.

**증가사건.** 배열 $\omega$, $\omega'$이 모든 변 $e$에서 $\omega(e) \le \omega'(e)$이면 $\omega \le \omega'$으로 쓴다. 사건 $\mathcal{A} \subseteq \{0, 1\}^E$가 **증가사건**(increasing event)인 것은 정확히 $\omega \in \mathcal{A}$이고 $\omega \le \omega'$이면 언제나 $\omega' \in \mathcal{A}$일 때이다. $\{0, 1\}^E - \mathcal{A}$가 증가사건일 때 $\mathcal{A}$를 **감소사건**이라 한다. $E$가 유한집합이면 이것은 [[holley-inequality|홀리 부등식]]의 증가사건, 감소사건과 같은 말이다.

다음이 성립한다. $(V, E)$는 바탕 그래프이고 $F$, $F_i$는 $E$의 유한 부분집합이다.

1. (확률의 값) $W \subseteq \{0, 1\}^F$이고 $u \in W$에서 값이 $1$인 변의 개수를 $o(u)$라 하면
   $$
   \begin{aligned}
   &P_p([W]_F) \\
   &\quad = \sum_{u \in W} p^{o(u)} (1 - p)^{|F| - o(u)}
   \end{aligned}
   $$
   이다. 따라서 $p$에 $P_p([W]_F)$를 대응시키는 $[0, 1]$ 위의 함수는 다항함수의 제한이고, 연속이며 미분가능하다. $E$가 유한집합이면 $P_p$는 질량이 $p^{o(\omega)}(1 - p)^{|E| - o(\omega)}$인 이산 확률공간의 확률이다. $K_n$에서 배열을 열린 변의 집합으로 읽으면 [[random-graph|변의 확률이 p 인 무작위 그래프]]가 된다.
2. (독립) $F_1, \dots, F_m$이 쌍마다 서로소이고 $\mathcal{A}_i$가 $F_i$로 정해지는 사건이면 $P_p(\mathcal{A}_1 \cap \dots \cap \mathcal{A}_m) = P_p(\mathcal{A}_1) \cdots P_p(\mathcal{A}_m)$이다.
3. (변 옮기기) $(V', E')$도 바탕 그래프이고 $F'$이 $E'$의 유한 부분집합이며 $\pi : F \to F'$이 전단사라 하자. $W \subseteq \{0, 1\}^F$이고 $W' = \{u \circ \pi^{-1} : u \in W\}$이면 $(V, E)$에서의 $P_p([W]_F)$와 $(V', E')$에서의 $P_p([W']_{F'})$은 같은 수이다. 특히 $\varphi : \mathbb{Z}^d \to \mathbb{Z}^d$가 이웃을 이웃으로, 이웃이 아닌 두 점을 이웃이 아닌 두 점으로 보내는 전단사이고 $A \subseteq \mathbb{Z}^d$가 유한집합이며 $x \in A$, $B \subseteq \mathbb{Z}^d$이면
   $$
   \begin{aligned}
   &P_p\bigl(\varphi(x) \overset{\varphi(A)}{\longleftrightarrow} \varphi(B)\bigr) \\
   &\quad = P_p\bigl(x \overset{A}{\leftrightarrow} B\bigr)
   \end{aligned}
   $$
   이다. $a \in \mathbb{Z}^d$를 더하는 것, 좌표의 자리를 바꾸는 것, 한 좌표의 부호를 바꾸는 것과 이들의 합성이 이런 $\varphi$이다.
4. (이어짐) $A \subseteq V$라 하자.
   - (i) $A$ 안에서 이어진다는 것은 $A$ 위의 동치관계이고, $x \overset{A}{\leftrightarrow} y$이면 $x$에서 $y$로 가는 $A$ 안의 열린 경로가 있다. $A$가 공집합이 아닌 유한집합이면 $x \overset{A}{\leftrightarrow} y$인 것은 정확히 $A$를 꼭짓점 집합, $A$ 안의 열린 변 전체를 변 집합으로 하는 그래프에서 $x$와 $y$가 이어져 있을 때이다.
   - (ii) $A$가 유한집합이면 사건 $\{x \overset{A}{\leftrightarrow} y\}$와 $\{x \overset{A}{\leftrightarrow} B\}$는 $A$ 안의 변 전체로 정해지고 증가사건이다. $A \subseteq A'$이면 $\{x \overset{A}{\leftrightarrow} y\} \subseteq \{x \overset{A'}{\leftrightarrow} y\}$이다.
5. (격자의 덩어리) $x, y \in \mathbb{Z}^d$이고 $n$은 $0$ 이상인 정수라 하자. $\Lambda_{-1} = \emptyset$으로 둔다.
   - (i) $A \subseteq \mathbb{Z}^d$이고 $x$가 $A$ 안에서 $x + \Lambda_{n-1}$에 들지 않는 어떤 점과 이어지면, $x$는 $A \cap (x + \Lambda_n)$ 안에서 $x + S_n$과 이어진다.
   - (ii) $x$가 $x + \Lambda_n$ 안에서 $x + S_n$과 이어진다는 사건을 $\{x \leftrightarrow x + S_n\}$으로 줄여 쓴다. 이 사건들은 $n$이 커지면 줄어들고, 교집합은 $\{x \leftrightarrow \infty\}$이다. $x \leftrightarrow \infty$의 확률이 정해지고 그 값은 $x$에 관계없이 $\lim_{n \to \infty} P_p(0 \leftrightarrow S_n)$이다.
   - (iii) $\{x \leftrightarrow y\}$는 $n$이 커지면 늘어나는 사건 $\{x \overset{\Lambda_n}{\longleftrightarrow} y\}$($x, y \in \Lambda_n$)들의 합집합이고, 그 확률이 정해지며 $\lim_{n \to \infty} P_p(x \overset{\Lambda_n}{\longleftrightarrow} y)$와 같다.
6. (증가사건) $W \subseteq \{0, 1\}^F$라 하자. $[W]_F$가 증가사건인 것은 정확히 "$u \in W$이고 $u' \in \{0, 1\}^F$이며 모든 $e \in F$에서 $u(e) \le u'(e)$이면 $u' \in W$"가 성립할 때이다. $\{x \leftrightarrow y\}$와 $\{x \leftrightarrow \infty\}$는 증가사건이다. 증가사건들의 합집합과 교집합은 증가사건이다.
:::

:::english
Countable sets are those of the entry on countably infinite sets, graphs those of the entry on graphs, and $\mathbb{Z}^d$, $\|x\|_1$, $e_i$ those of (3) of the entry on examples of networks. The sets $[W]_F$ and $\mathcal{C}_{T,S}$ of a path space and the probability determined by a consistent family are those of the entry on path spaces over countable times, and events with determined probability are those of the entry of that name. Here $d$ is a natural number and $p$ is a real number with $0 \le p \le 1$. For powers, $0^0 = 1$.

**Underlying graphs.** When $V$ is a nonempty countable set and every element of $E$ is a subset of $V$ with $2$ elements, the ordered pair $(V, E)$ is called an **underlying graph**. If $V$ is finite, it is a graph. The set $E$ is countable. The elements of $E$ are called **edges**, and for $A \subseteq V$ an edge $e$ with $e \subseteq A$ is called an **edge inside $A$**.

**The lattice and boxes.** The set of all sets $\{x, y\}$ with $x, y \in \mathbb{Z}^d$ and $\|x - y\|_1 = 1$ is written $\mathbb{E}^d$. The pair $(\mathbb{Z}^d, \mathbb{E}^d)$ is an underlying graph, and $x$ and $y$ are called **neighbours** when $\{x, y\} \in \mathbb{E}^d$. Write $\|x\|_\infty = \max_{1 \le i \le d} |x(i)|$, and for an integer $n \ge 0$ put
$$
\begin{gathered}
\Lambda_n = \{x \in \mathbb{Z}^d : \|x\|_\infty \le n\}, \\
S_n = \{x \in \mathbb{Z}^d : \|x\|_\infty = n\}.
\end{gathered}
$$
The set $\Lambda_n$ is finite and $S_0 = \{0\}$. For $x \in \mathbb{Z}^d$ and $A \subseteq \mathbb{Z}^d$, $x + A = \{x + a : a \in A\}$.

**Configurations.** Let $(V, E)$ be an underlying graph. An element $\omega \in \{0, 1\}^E$ is called a **configuration**, and an edge $e$ is **open** if $\omega(e) = 1$ and **closed** if $\omega(e) = 0$.

**Open paths and clusters.** Let $A \subseteq V$ and $x, y \in A$. When there are an integer $k \ge 0$ and a function $w : \{0, \dots, k\} \to A$ with $w(0) = x$, $w(k) = y$ such that $\{w(i - 1), w(i)\}$ is an open edge for every $i$ with $1 \le i \le k$, we say that $x$ and $y$ are **connected in $A$** and write $x \overset{A}{\leftrightarrow} y$. Such a $w$ is called an **open walk** of length $k$ in $A$, and an **open path** if it is injective. For $B \subseteq V$ we write $x \overset{A}{\leftrightarrow} B$ if there is $y \in A \cap B$ with $x \overset{A}{\leftrightarrow} y$. If $A = V$, we omit $A$ and write $x \leftrightarrow y$. The **open cluster** of $x$ is
$$
C(x) = \{y \in V : x \leftrightarrow y\}.
$$
If $C(x)$ is infinite, we write $x \leftrightarrow \infty$.

**Bernoulli percolation.** Put the discrete probability space $(\{0, 1\}, \rho)$ with $\rho(1) = p$, $\rho(0) = 1 - p$ on every edge, and write $P_p$ for the probability on $\mathcal{C}_{E, \{0,1\}}$ defined by (1) of the entry on independent coordinates. The set $\{0, 1\}^E$ with $P_p$ is called **Bernoulli percolation** in which an edge is open with probability $p$. For a finite subset $F$ of $E$, an event of the form $[W]_F$ with $W \subseteq \{0, 1\}^F$ is called an **event determined by $F$**.

**Increasing events.** For configurations $\omega$, $\omega'$ write $\omega \le \omega'$ if $\omega(e) \le \omega'(e)$ for every edge $e$. An event $\mathcal{A} \subseteq \{0, 1\}^E$ is an **increasing event** if and only if $\omega \in \mathcal{A}$ and $\omega \le \omega'$ always imply $\omega' \in \mathcal{A}$. When $\{0, 1\}^E - \mathcal{A}$ is an increasing event, $\mathcal{A}$ is called a **decreasing event**. If $E$ is finite, these agree with the increasing and decreasing events of the entry on Holley's inequality.

The following hold. Here $(V, E)$ is an underlying graph and $F$, $F_i$ are finite subsets of $E$.

1. (Values of the probability) Let $W \subseteq \{0, 1\}^F$, and for $u \in W$ let $o(u)$ be the number of edges at which $u$ has the value $1$. Then
   $$
   \begin{aligned}
   &P_p([W]_F) \\
   &\quad = \sum_{u \in W} p^{o(u)} (1 - p)^{|F| - o(u)}.
   \end{aligned}
   $$
   Hence the function on $[0, 1]$ sending $p$ to $P_p([W]_F)$ is the restriction of a polynomial function; it is continuous and differentiable. If $E$ is finite, $P_p$ is the probability of the discrete probability space with masses $p^{o(\omega)}(1 - p)^{|E| - o(\omega)}$. On $K_n$, reading a configuration as its set of open edges gives the random graph with edge probability $p$.
2. (Independence) If $F_1, \dots, F_m$ are pairwise disjoint and $\mathcal{A}_i$ is an event determined by $F_i$, then $P_p(\mathcal{A}_1 \cap \dots \cap \mathcal{A}_m) = P_p(\mathcal{A}_1) \cdots P_p(\mathcal{A}_m)$.
3. (Moving edges) Let $(V', E')$ also be an underlying graph, $F'$ a finite subset of $E'$, and $\pi : F \to F'$ a bijection. If $W \subseteq \{0, 1\}^F$ and $W' = \{u \circ \pi^{-1} : u \in W\}$, then $P_p([W]_F)$ in $(V, E)$ and $P_p([W']_{F'})$ in $(V', E')$ are the same number. In particular, if $\varphi : \mathbb{Z}^d \to \mathbb{Z}^d$ is a bijection sending neighbours to neighbours and pairs that are not neighbours to pairs that are not neighbours, $A \subseteq \mathbb{Z}^d$ is finite, $x \in A$ and $B \subseteq \mathbb{Z}^d$, then
   $$
   \begin{aligned}
   &P_p\bigl(\varphi(x) \overset{\varphi(A)}{\longleftrightarrow} \varphi(B)\bigr) \\
   &\quad = P_p\bigl(x \overset{A}{\leftrightarrow} B\bigr).
   \end{aligned}
   $$
   Adding an element $a \in \mathbb{Z}^d$, permuting the coordinates, changing the sign of one coordinate, and compositions of these are such maps $\varphi$.
4. (Connection) Let $A \subseteq V$.
   - (i) Being connected in $A$ is an equivalence relation on $A$, and if $x \overset{A}{\leftrightarrow} y$ then there is an open path in $A$ from $x$ to $y$. If $A$ is a nonempty finite set, then $x \overset{A}{\leftrightarrow} y$ if and only if $x$ and $y$ are connected in the graph whose vertex set is $A$ and whose edge set consists of all open edges inside $A$.
   - (ii) If $A$ is finite, the events $\{x \overset{A}{\leftrightarrow} y\}$ and $\{x \overset{A}{\leftrightarrow} B\}$ are determined by the set of all edges inside $A$ and are increasing events. If $A \subseteq A'$, then $\{x \overset{A}{\leftrightarrow} y\} \subseteq \{x \overset{A'}{\leftrightarrow} y\}$.
5. (Clusters in the lattice) Let $x, y \in \mathbb{Z}^d$ and let $n$ be an integer with $n \ge 0$. Put $\Lambda_{-1} = \emptyset$.
   - (i) If $A \subseteq \mathbb{Z}^d$ and $x$ is connected in $A$ to some point not in $x + \Lambda_{n-1}$, then $x$ is connected to $x + S_n$ in $A \cap (x + \Lambda_n)$.
   - (ii) Write $\{x \leftrightarrow x + S_n\}$ for the event that $x$ is connected to $x + S_n$ in $x + \Lambda_n$. These events decrease as $n$ grows, and their intersection is $\{x \leftrightarrow \infty\}$. The probability of $x \leftrightarrow \infty$ is determined, and its value is $\lim_{n \to \infty} P_p(0 \leftrightarrow S_n)$ whatever $x$ is.
   - (iii) The event $\{x \leftrightarrow y\}$ is the union of the events $\{x \overset{\Lambda_n}{\longleftrightarrow} y\}$ ($x, y \in \Lambda_n$), which increase as $n$ grows; its probability is determined and equals $\lim_{n \to \infty} P_p(x \overset{\Lambda_n}{\longleftrightarrow} y)$.
6. (Increasing events) Let $W \subseteq \{0, 1\}^F$. Then $[W]_F$ is an increasing event if and only if "$u \in W$, $u' \in \{0, 1\}^F$ and $u(e) \le u'(e)$ for all $e \in F$ imply $u' \in W$" holds. The events $\{x \leftrightarrow y\}$ and $\{x \leftrightarrow \infty\}$ are increasing. Unions and intersections of increasing events are increasing.
:::

## 직관

구멍이 많은 돌을 물에 담그면 물은 어디까지 스며들까요. 돌 속의 통로를 격자의 변으로 보고, 변마다 동전을 던져 앞면이면 물이 지나가고 뒷면이면 막혀 있다고 합니다. 덩어리 $C(x)$는 점 $x$에 부은 물이 닿는 점 전체입니다. 묻고 싶은 것은 하나입니다. 동전의 앞면 확률 $p$가 얼마이면 물이 끝없이 멀리 갈 수 있을까요.

변이 무한히 많으므로 배열도 무한히 많고, 배열 하나하나에 확률을 주어 더할 수는 없습니다. 그래서 유한 개의 변만 보면 알 수 있는 사건부터 확률을 정합니다. 그런 사건의 확률은 (1)의 유한한 합, 곧 $p$의 다항식입니다. "덩어리가 무한하다"는 유한 개의 변으로는 알 수 없지만, "상자 $\Lambda_n$의 가장자리까지 이어진다"는 알 수 있습니다. (5)는 앞의 것이 뒤의 것들이 줄어드는 극한이라는 말입니다.

변을 더 열어서 나빠지지 않는 사건이 증가사건입니다. "이어진다"는 사건은 모두 그렇습니다. 다음 항목들의 비교는 대부분 이 성질에서 나옵니다.

:::figure{name="bernoulli-percolation" alt="p가 0.5일 때 가로세로 31개씩의 점이 놓인 상자의 열린 변. 원점과 이어진 변은 굵은 파란 선으로, 그보다 많은 점이 이어진 무리는 주황 선으로 그려져 있다."}
$\mathbb{Z}^2$의 상자 $\Lambda_{15}$ 안의 열린 변만 그렸습니다. 가운데 점이 원점입니다. 변마다 난수를 하나 정해 두고 그것이 $p$보다 작으면 열었으므로, $p$를 키우면 열린 변이 늘기만 하고 원점과 이어진 점도 줄지 않습니다. $p = 0.35$, $0.5$, $0.65$에서 난수를 바꾸어 가며 견주어 보십시오.
:::

## 성질의 증명

:::proof
**$E$는 가산이다.** $V$에서 $\mathbb{N}$으로의 단사 $c$를 하나 두고, $e = \{x, y\} \in E$에 $c(x) < c(y)$인 순서로 적은 $(x, y) \in V \times V$를 대응시키면 단사이다. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)과 (2)의 (ii)에 의해 $E$는 가산이다. $\mathbb{Z}^d$가 가산이라는 것은 그 항목의 (4)의 (iii)이다.

**(1)** 독립인 좌표의 (1)의 (i)에서 $[u]$의 확률은 $\prod_{e \in F} \rho(u(e))$이다. $u(e) = 1$인 변과 $u(e) = 0$인 변으로 나누어 곱하면([[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]의 (6)의 (ii), (4)의 (ii)) $p^{o(u)}(1 - p)^{|F| - o(u)}$이다. $[W]_F$의 확률은 이들의 합이다(경로 공간의 (2)). 유한 개의 다항식의 합은 다항식이고, 다항식이 정하는 함수를 $[0, 1]$로 제한한 것은 연속이고 미분가능하다([[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (2)). $E$가 유한집합일 때는 경로 공간의 (6)이다. $E$가 $K_n$의 변 집합이면 열린 변의 집합이 $E_0$인 배열의 질량이 $p^{|E_0|}(1 - p)^{|E| - |E_0|}$이므로 무작위 그래프의 질량과 같다.

**(2)** 독립인 좌표의 (1)의 (ii)이다.

**(3)** $o(u \circ \pi^{-1}) = o(u)$이고 $|F'| = |F|$이며 $u$에 $u \circ \pi^{-1}$을 대응시키는 것은 $W$에서 $W'$으로의 전단사이므로 (1)의 두 합이 같다([[sum-over-a-finite-set|유한집합 위의 합]]의 (3)). $\varphi$가 문장의 조건을 만족하면 $\pi(\{y, z\}) = \{\varphi(y), \varphi(z)\}$는 $A$ 안의 변 전체에서 $\varphi(A)$ 안의 변 전체로의 전단사이다. $w$가 배열 $u$에서 $A$ 안의 열린 걸음인 것은 정확히 $\varphi \circ w$가 배열 $u \circ \pi^{-1}$에서 $\varphi(A)$ 안의 열린 걸음일 때이므로, $\{x \overset{A}{\leftrightarrow} B\}$를 정하는 $W$에서 만든 $W'$이 $\{\varphi(x) \overset{\varphi(A)}{\longleftrightarrow} \varphi(B)\}$를 정한다. 문장에 든 예의 함수들은 $\|x - y\|_1$을 바꾸지 않는 전단사이다.

**(4)** 길이 $0$인 걸음, 거꾸로 간 걸음, 이은 걸음이 다시 $A$ 안의 열린 걸음이므로 동치관계이다. $w$가 $x$에서 $y$로 가는 $A$ 안의 열린 걸음이라 하자. 그런 걸음의 길이 가운데 가장 작은 것이 있고([[well-ordering-principle|정렬 원리]]), 그 길이의 걸음은 단사이다. $i < j$이고 $w(i) = w(j)$이면 $i$ 뒤의 $j - i$걸음을 빼고 이어 더 짧은 열린 걸음을 얻기 때문이다. $A$가 유한집합이면 문장의 그래프에서 걸음은 정확히 $A$ 안의 열린 걸음이고, 이것이 [[components-of-a-graph|이어져 있다]]의 정의이다. 이로써 (i)이다. (ii)에서 $A$ 안의 열린 걸음인지는 $A$ 안의 변의 값만으로 정해지고, 변을 더 열어도 열린 걸음은 열린 걸음으로 남으며, $A$ 안의 걸음은 $A'$ 안의 걸음이다.

**(5)** (i) $w$가 $A$ 안의 열린 걸음이고 $w(0) = x$, $w(k) \notin x + \Lambda_{n-1}$이라 하자. $\|w(i) - x\|_\infty \ge n$인 가장 작은 $i$를 잡는다. $i = 0$이면 $n = 0$이고 $x \in x + S_0$이다. $i \ge 1$이면 $\|w(i - 1) - x\|_\infty \le n - 1$이고, 이웃한 두 점은 좌표 하나에서 $1$만큼 다르므로 $\|w(i) - x\|_\infty \le n$이다. 따라서 $w(i) \in x + S_n$이고, $0$부터 $i$까지의 $w$의 값은 모두 $A \cap (x + \Lambda_n)$에 든다.

(ii) $x + S_{n+1}$의 점은 $x + \Lambda_n$에 들지 않고 따라서 $x + \Lambda_{n-1}$에도 들지 않으므로, (i)에 의해 사건들은 줄어든다. $C(x)$가 무한집합이면 유한집합 $x + \Lambda_{n-1}$에 들지 않는 $C(x)$의 점이 있으므로 (i)에 의해 모든 $n$에서 $x \leftrightarrow x + S_n$이다. 거꾸로 모든 $n$에서 그러면 $C(x)$는 $\|y - x\|_\infty = n$인 점 $y$를 $n$마다 가지므로 무한집합이다. (4)의 (ii)에 의해 각 사건은 유한 개의 변으로 정해지므로, 확률이 정해지는 사건의 (3)의 (ii)에 의해 교집합의 확률이 정해지고 극한과 같다. $a = x$를 더하는 함수에 (3)을 쓰면 $P_p(x \leftrightarrow x + S_n) = P_p(0 \leftrightarrow S_n)$이다.

(iii) 열린 걸음은 점을 유한 개만 지나므로 어떤 $\Lambda_n$ 안에 있다. (4)의 (ii)와 확률이 정해지는 사건의 (3)의 (ii)를 쓴다.

**(6)** $[W]_F$가 증가사건이고 $u \in W$, $u \le u'$이라 하자. $u$, $u'$을 $F$ 밖에서 $0$으로 늘린 배열을 $\omega$, $\omega'$이라 하면 $\omega \in [W]_F$이고 $\omega \le \omega'$이므로 $\omega' \in [W]_F$, 곧 $u' \in W$이다. 거꾸로는 $\omega \le \omega'$이면 $\omega|_F \le \omega'|_F$라는 데서 나온다. $\omega \le \omega'$이면 $\omega$의 열린 걸음은 $\omega'$의 열린 걸음이므로 $C_\omega(x) \subseteq C_{\omega'}(x)$이고, 나머지 두 문장이 나온다.
:::

## 예시와 반례

:::example[점이 셋인 줄]
$V = \{0, 1, 2\}$, $E = \{\{0, 1\}, \{1, 2\}\}$라 합시다. 배열은 네 개이고, $0 \leftrightarrow 2$인 것은 두 변이 모두 열린 배열 하나입니다. (1)에 의해 $P_p(0 \leftrightarrow 2) = p^2$입니다. $C(0)$의 원소가 $1$개, $2$개, $3$개일 확률은 차례로 $1 - p$, $p(1 - p)$, $p^2$이고 합은 $1$입니다.
:::

:::example[원점을 떠나는 확률]
격자 $\mathbb{Z}^d$에서 $0$에 붙은 변은 $2d$개이고, $\|x\|_\infty = 1$인 점과 이어지려면 첫 변이 열려 있어야 합니다. 거꾸로 그 변 가운데 하나만 열려 있어도 $0 \leftrightarrow S_1$입니다. 그래서 $P_p(0 \leftrightarrow S_1) = 1 - (1 - p)^{2d}$입니다. $d = 2$, $p = \frac{1}{2}$이면 $\frac{15}{16}$입니다.
:::

:::counterexample[증가하지 않는 사건]
점이 셋인 줄에서 "열린 변이 정확히 하나"인 사건은 증가사건이 아닙니다. 변 하나가 열린 배열에서 나머지 변도 열면 사건에서 벗어납니다. 감소사건도 아닙니다. 열린 변을 닫아도 벗어나기 때문입니다. 확률은 $2p(1 - p)$로, $p$가 커질 때 늘다가 줄어듭니다.
:::

## 확인 질문

:::check[ℤ² 에서 원점의 덩어리가 원점 하나일 확률은 얼마일까요?]
원점에 붙은 변 네 개가 모두 닫혀 있을 확률이므로 $(1 - p)^4$입니다. $1 - P_p(0 \leftrightarrow S_1)$과 같습니다.
:::

:::check[두 사건 0 ↔ S₁ 과 x ↔ x + S₁ 은 x = (3, 0) 일 때 독립일까요?]
그렇습니다. 앞의 사건은 $\Lambda_1$ 안의 변으로, 뒤의 사건은 $x + \Lambda_1$ 안의 변으로 정해집니다. 첫째 좌표가 앞의 것은 $1$ 이하, 뒤의 것은 $2$ 이상이라 두 상자에 함께 드는 변이 없으므로 (2)를 쓸 수 있습니다.
:::
