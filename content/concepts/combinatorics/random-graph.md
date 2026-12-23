---
title: 변의 확률이 p 인 무작위 그래프
title_en: The Random Graph with Edge Probability p
aliases: [무작위 그래프, 변의 확률, 쌍의 집합으로 정해지는 사건, random graph, edge probability, binomial random graph, Erdős–Rényi graph]
kind: definition
field: combinatorics
msc: ["05C80", "60C05"]
level: undergrad
summary: "꼭짓점 집합 {1, …, n} 의 쌍마다 확률 p 로 변을 넣는 일을, 그래프의 변 집합 전체를 표본공간으로 하는 이산 확률공간으로 정의한다. 정해진 변이 모두 있고 다른 정해진 변이 모두 없을 확률, 서로소인 쌍의 집합으로 정해지는 사건과 함수의 독립, 변의 개수와 차수의 분포, p = 1/2 일 때의 균등 분포를 증명한다."
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, mathematical-induction, number-of-elements-is-unique, disjoint-union-count, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, sum-over-a-finite-set, binomial-coefficient, number-of-functions, number-of-subsets-of-given-size, graph, degree-and-handshake-lemma, graph-homogeneous-set, discrete-probability-space, uniform-distribution, properties-of-probability, mutually-independent-events, random-variable-and-its-distribution, joint-distribution, independent-random-variables, binomial-distribution]
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Applying Probability to Ramsey Theory, source/s_ramsey_probability.ptx:37–48; The Probabilistic Method, source/s_ramsey_girth.ptx:22–33; Exercises, source/s_ramsey_exercises.ptx:2–12, 23–27"
    checked: original
    note: "s_ramsey_probability.ptx:37 은 결과가 꼭짓점 집합 {1, …, t} 위의 그래프인 확률공간에서 쌍마다 변이 확률 1/2 로 있고 서로 다른 쌍의 사건이 독립이라고 말로 적는다. s_ramsey_girth.ptx:22 는 확률이 n 에 따라 정해지는 p 인 경우이다. 이 항목은 표본공간을 변 집합 전체의 집합으로 두고 그 식을 정의로 삼아, 출처가 말로 적은 독립을 (2)와 (4)로 증명한다. s_ramsey_girth.ptx:30 의 (1−p)^{C(s,2)} 은 (3)의 마지막 문장이 주는 확률이다. 연습문제 2–12 는 변의 확률이 1/2 인 무작위 그래프에서 같은 크기의 서로 인접한 집합과 안정집합의 개수를 묻고, 23–27 은 변의 확률이 10 log n/n 일 때와 log n/(10n) 일 때 이웃이 없는 꼭짓점이 있는지를 묻는다. 확인 질문 '이웃이 없는 꼭짓점'이 꼭짓점 하나에 대한 그 확률이다."
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Girth_Chromatic/Girth_Chromatic.thy:33–48 (edge_space, P), 81–85 (prob_space_P), 103–130 (cylinder_prob)"
    checked: original
    note: "같은 정의이다. 48행은 변 집합 전체의 집합 위에서 s 의 무게를 p^card s · (1−p)^card(S_edges − s) 로 둔다. 104행의 보조정리 cylinder_prob 은 (3)과 같은 진술이다. 출처의 증명은 두 집합을 뺀 나머지 쌍 위의 합이 1 이라는 것을 쓰고, 이 항목은 그 계산을 (나)와 (다)로 나누어 (4)에도 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 이웃 집합은 [[graph|그래프]]의 것이고 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 서로 인접한 꼭짓점의 집합과 안정집합은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. $\mathscr{P}_2(V)$와 $\mathscr{P}_j(B)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이고 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 이산 확률공간, 사건, 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 사건의 열의 서로 독립은 [[mutually-independent-events|여러 사건의 독립]], 함수의 열의 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 실수의 거듭제곱은 [[power-of-a-real-number]]의 것이고 $0^0 = 1$이다.

**무작위 그래프.** $n$을 자연수, $p$를 $0 \le p \le 1$인 실수라 하고 $q = 1 - p$, $V = \{1, \dots, n\}$, $N = |\mathscr{P}_2(V)| = C(n, 2)$로 두자. 표본공간을
$$
\Omega = \mathscr{P}(\mathscr{P}_2(V))
$$
로 두고, $E \in \Omega$에서의 값이
$$
m(E) = p^{|E|}\,q^{N - |E|}
$$
인 함수 $m : \Omega \to \mathbb{R}$를 생각한다. 아래 (1)에 의해 $(\Omega, m)$은 이산 확률공간이고, 이것을 꼭짓점이 $n$개이고 **변의 확률이 $p$인 무작위 그래프**(random graph with edge probability $p$)라 한다. 그 확률을 $P$로 쓰고, $n$과 $p$를 밝힐 때는 $P_{n,p}$로 쓴다. $E \in \Omega$마다 $G_E = (V, E)$로 쓴다. $G_E$는 그래프이고, $E$를 $G_E$로 보내는 것은 $\Omega$에서 꼭짓점 집합이 $V$인 그래프 전체의 집합으로의 전단사이다. "무작위 그래프"는 그래프 하나의 이름이 아니라 이 확률공간의 이름이다.

**쌍의 집합으로 정해지는 함수와 사건.** $B \subseteq \mathscr{P}_2(V)$라 하자. $W$가 집합일 때 함수 $f : \Omega \to W$가 **$B$로 정해진다**는 것은 정확히 모든 $E \in \Omega$에서 $f(E) = f(E \cap B)$일 때이다. 사건 $\mathcal{A} \subseteq \Omega$가 **$B$로 정해진다**는 것은 정확히 모든 $E \in \Omega$에서 "$E \in \mathcal{A}$"와 "$E \cap B \in \mathcal{A}$"가 같은 조건일 때이다. 곧 $B$의 쌍 가운데 어느 것이 변인지만으로 $f$의 값이나 $\mathcal{A}$에 드는지가 정해진다는 것이다.

다음이 성립한다. 아래에서 $E$는 $\Omega$의 원소를 나타낸다.

1. (확률공간) $(\Omega, m)$은 이산 확률공간이고 $\Omega$는 유한집합이다. $n = 1$이면 $N = 0$, $\Omega = \{\emptyset\}$이고 $m(\emptyset) = 1$이다.
2. (변 하나하나) $e \in \mathscr{P}_2(V)$이면 $P(\{E : e \in E\}) = p$이다. $k$가 자연수이고 $e_1, \dots, e_k$가 $\mathscr{P}_2(V)$의 서로 다른 원소이면, $i$번째 항이 $\{E : e_i \in E\}$인 길이 $k$인 사건의 열은 서로 독립이다.
3. (정해진 변이 있고 정해진 변이 없을 확률) $F$, $F'$이 $\mathscr{P}_2(V)$의 부분집합이고 $F \cap F' = \emptyset$이면
   $$
   \begin{aligned}
   &P(\{E : F \subseteq E,\ F' \cap E = \emptyset\}) \\
   &\quad = p^{|F|}\,q^{|F'|}
   \end{aligned}
   $$
   이다. 특히 $S \subseteq V$이고 $|S| = s$이면, $S$가 $G_E$의 서로 인접한 꼭짓점의 집합일 확률은 $p^{C(s, 2)}$이고 $S$가 $G_E$의 안정집합일 확률은 $q^{C(s, 2)}$이다.
4. (서로소인 쌍의 집합) $r$가 자연수이고 $B_1, \dots, B_r$가 $\mathscr{P}_2(V)$의 부분집합이며 $s \ne t$이면 $B_s \cap B_t = \emptyset$이라 하자. $B_s$는 공집합이어도 된다.
   - (i) $W$가 집합이고 $1 \le s \le r$마다 함수 $f_s : \Omega \to W$가 $B_s$로 정해지면, $f_1, \dots, f_r$는 서로 독립이다.
   - (ii) $1 \le s \le r$마다 사건 $\mathcal{A}_s$가 $B_s$로 정해지면, $\mathcal{A}_1, \dots, \mathcal{A}_r$는 서로 독립이다.
5. (변의 개수와 차수) $B \subseteq \mathscr{P}_2(V)$이고 $k = |B| \ge 1$이면 $E$에서의 값이 $|E \cap B|$인 확률변수는 [[binomial-distribution|이항분포]] $b_{k,p}$를 따른다. 특히 $n \ge 2$이면 변의 개수 $|E|$는 $b_{N,p}$를 따르고, $v \in V$마다 차수 $\deg_{G_E}(v)$는 $b_{n-1,p}$를 따른다.
6. ($p$가 $1/2$, $0$, $1$인 경우)
   - (i) $p = 1/2$이면 $m$은 $\Omega$ 위의 [[uniform-distribution|균등 분포]]이고, $|\Omega| = 2^N$이며 모든 사건 $\mathcal{A}$에서 $P(\mathcal{A}) = |\mathcal{A}|/2^N$이다.
   - (ii) $p = 0$이면 $m(\emptyset) = 1$이고, $p = 1$이면 $m(\mathscr{P}_2(V)) = 1$이다. 두 경우 모두 다른 $E$에서는 $m(E) = 0$이다.
:::

:::english
Graphs and neighbourhoods are as in the entry on graphs, the degree $\deg_G(v)$ as in the entry on degrees and the handshake lemma, and sets of pairwise adjacent vertices and stable sets as in the entry on homogeneous sets. The sets $\mathscr{P}_2(V)$ and $\mathscr{P}_j(B)$ are as in the entry on the number of subsets of a given size, and the binomial coefficient $C(n, k)$ is as in its entry. Discrete probability spaces, events and probabilities are as in the entry on discrete probability spaces; mutual independence of a sequence of events is as in the entry on independence of several events, and mutual independence of a sequence of functions as in the entry on independent random variables. Powers of real numbers are as in their entry, and $0^0 = 1$.

**The random graph.** Let $n$ be a natural number and $p$ a real number with $0 \le p \le 1$, and put $q = 1 - p$, $V = \{1, \dots, n\}$, $N = |\mathscr{P}_2(V)| = C(n, 2)$. Take the sample space
$$
\Omega = \mathscr{P}(\mathscr{P}_2(V))
$$
and the function $m : \Omega \to \mathbb{R}$ whose value at $E \in \Omega$ is
$$
m(E) = p^{|E|}\,q^{N - |E|}.
$$
By (1) below, $(\Omega, m)$ is a discrete probability space; it is called the **random graph with edge probability $p$** on $n$ vertices. Its probability is denoted $P$, or $P_{n,p}$ when $n$ and $p$ are to be shown. For $E \in \Omega$ we write $G_E = (V, E)$. It is a graph, and sending $E$ to $G_E$ is a bijection from $\Omega$ to the set of all graphs with vertex set $V$. "The random graph" is not the name of one graph but the name of this probability space.

**Functions and events determined by a set of pairs.** Let $B \subseteq \mathscr{P}_2(V)$. For a set $W$, a function $f : \Omega \to W$ is **determined by $B$** exactly when $f(E) = f(E \cap B)$ for every $E \in \Omega$. An event $\mathcal{A} \subseteq \Omega$ is **determined by $B$** exactly when, for every $E \in \Omega$, the conditions "$E \in \mathcal{A}$" and "$E \cap B \in \mathcal{A}$" are the same. That is, the value of $f$, or membership in $\mathcal{A}$, is determined just by which pairs of $B$ are edges.

The following hold. Below, $E$ stands for an element of $\Omega$.

1. (Probability space) $(\Omega, m)$ is a discrete probability space and $\Omega$ is a finite set. If $n = 1$, then $N = 0$, $\Omega = \{\emptyset\}$ and $m(\emptyset) = 1$.
2. (Single edges) If $e \in \mathscr{P}_2(V)$, then $P(\{E : e \in E\}) = p$. If $k$ is a natural number and $e_1, \dots, e_k$ are different elements of $\mathscr{P}_2(V)$, then the sequence of events of length $k$ whose $i$th term is $\{E : e_i \in E\}$ is mutually independent.
3. (Probability that given edges are present and given edges are absent) If $F$, $F'$ are subsets of $\mathscr{P}_2(V)$ with $F \cap F' = \emptyset$, then
   $$
   \begin{aligned}
   &P(\{E : F \subseteq E,\ F' \cap E = \emptyset\}) \\
   &\quad = p^{|F|}\,q^{|F'|}.
   \end{aligned}
   $$
   In particular, if $S \subseteq V$ and $|S| = s$, the probability that $S$ is a set of pairwise adjacent vertices of $G_E$ is $p^{C(s, 2)}$, and the probability that $S$ is a stable set of $G_E$ is $q^{C(s, 2)}$.
4. (Disjoint sets of pairs) Let $r$ be a natural number and let $B_1, \dots, B_r$ be subsets of $\mathscr{P}_2(V)$ with $B_s \cap B_t = \emptyset$ for $s \ne t$. The sets $B_s$ may be empty.
   - (i) If $W$ is a set and for each $1 \le s \le r$ the function $f_s : \Omega \to W$ is determined by $B_s$, then $f_1, \dots, f_r$ are mutually independent.
   - (ii) If for each $1 \le s \le r$ the event $\mathcal{A}_s$ is determined by $B_s$, then $\mathcal{A}_1, \dots, \mathcal{A}_r$ are mutually independent.
5. (Number of edges and degrees) If $B \subseteq \mathscr{P}_2(V)$ and $k = |B| \ge 1$, the random variable whose value at $E$ is $|E \cap B|$ follows the binomial distribution $b_{k,p}$. In particular, if $n \ge 2$, the number of edges $|E|$ follows $b_{N,p}$, and for every $v \in V$ the degree $\deg_{G_E}(v)$ follows $b_{n-1,p}$.
6. (The cases $p = 1/2$, $0$, $1$)
   - (i) If $p = 1/2$, then $m$ is the uniform distribution on $\Omega$, $|\Omega| = 2^N$, and $P(\mathcal{A}) = |\mathcal{A}|/2^N$ for every event $\mathcal{A}$.
   - (ii) If $p = 0$, then $m(\emptyset) = 1$, and if $p = 1$, then $m(\mathscr{P}_2(V)) = 1$. In both cases $m(E) = 0$ for all other $E$.
:::

## 직관

꼭짓점 $n$개를 놓고, 두 꼭짓점의 쌍마다 앞면이 확률 $p$로 나오는 동전을 하나씩 던집니다. 앞면이면 그 쌍을 변으로 잇고 뒷면이면 잇지 않습니다. 동전이 $C(n, 2)$개이므로 결과는 변 집합 $E$ 하나이고, 앞면이 $|E|$번, 뒷면이 $N - |E|$번 나왔으니 그 확률은 $p^{|E|}q^{N - |E|}$입니다. 정의는 이 이야기를 표본공간과 확률 질량 함수로 적은 것입니다. "변마다 독립으로"라는 말은 정의에 들어 있지 않고, 식에서 증명되는 (2)와 (4)입니다.

실제로 가장 자주 쓰는 것은 (3)입니다. "이 변들은 있고 저 변들은 없다"는 조건의 확률은, 나머지 변이 어떻게 되든 상관없이 $p$와 $q$를 조건에 나온 변의 수만큼 곱한 것입니다. 꼭짓점 $s$개가 서로 인접하려면 변 $C(s, 2)$개가 모두 있어야 하므로 확률이 $p^{C(s, 2)}$이 됩니다. $s$가 $0$이나 $1$이면 필요한 변이 없고 $C(s, 2) = 0$이어서 확률은 $1$입니다.

(4)는 두 사건이 서로 다른 동전만 들여다보면 독립이라는 말입니다. 꼭짓점이 겹치는 것은 괜찮고 쌍이 겹치지 않으면 됩니다.

$p = 1/2$이면 모든 그래프의 확률이 같으므로 확률을 말하는 것과 그래프의 개수를 세는 것이 같은 일입니다. $p$가 다른 값이면 변이 많은 그래프와 적은 그래프의 확률이 달라집니다.

## 증명

:::idea
표본공간을 "$B$ 안에서 고른 변"과 "$B$ 밖에서 고른 변"의 순서쌍으로 나누면 $m(E)$도 두 무게의 곱으로 나뉜다. $B$ 안의 무게를 모두 더하면 이항분포의 합 $1$이므로, $B$로 정해지는 사건의 확률은 $B$ 안에서만 계산해도 된다. (3)과 (4)와 (5)는 모두 이것에서 나온다.
:::

:::hint
$B \subseteq \mathscr{P}_2(V)$이고 $D \subseteq B$일 때 $p^{|D|}q^{|B| - |D|}$을 "$B$ 안에서의 $D$의 무게"라고 부르고, $E \cap B$와 $E - B$의 무게를 곱해 보세요.
:::

:::hint
(3)의 사건은 $B = F \cup F'$으로 정해집니다. $B$의 부분집합 가운데 이 사건에 드는 것은 몇 개인가요?
:::

:::proof
$G_E$가 그래프라는 것과 $E$를 $G_E$로 보내는 것이 전단사라는 것은, 꼭짓점 집합이 $V$인 그래프가 정확히 $E \subseteq \mathscr{P}_2(V)$인 순서쌍 $(V, E)$라는 [[graph|그래프]]의 정의에서 나온다. $|\mathscr{P}_2(V)| = C(n, 2)$는 [[number-of-subsets-of-given-size|부분집합의 개수]]의 (1)이다. $\mathscr{P}_2(V)$가 유한집합이므로 [[number-of-functions|멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\Omega$는 유한집합이고 $|\Omega| = 2^N$이다. $0 \le p$이고 $0 \le q$이므로 $m$의 값은 $0$ 이상이다([[power-of-a-real-number]]의 (6)의 (i)).

$B \subseteq \mathscr{P}_2(V)$이고 $D \subseteq B$일 때 $w_B(D) = p^{|D|}\,q^{|B| - |D|}$으로 쓰자. $m = w_{\mathscr{P}_2(V)}$이다.

**(가)** $B \subseteq \mathscr{P}_2(V)$이고 $k = |B|$이며 $0 \le j \le k$이면
$$
\begin{aligned}
&\sum_{D \in \mathscr{P}_j(B)} w_B(D) = C(k, j)\,p^j q^{k - j}, \\
&\sum_{D \in \mathscr{P}(B)} w_B(D) = 1
\end{aligned}
$$
이다. $D \in \mathscr{P}_j(B)$에서 $w_B(D)$는 모두 $p^j q^{k-j}$이고 $|\mathscr{P}_j(B)| = C(k, j)$이므로 첫째 등식은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)이다. $k = 0$이면 $\mathscr{P}(B) = \{\emptyset\}$이고 $w_B(\emptyset) = p^0 q^0 = 1$이므로 둘째 등식이 성립한다. $k \ge 1$이면 $D$를 $|D| \in \{0, \dots, k\}$로 나누어 더하면(유한집합 위의 합의 (6)) 둘째 식의 왼쪽은 $C(k, j)\,p^j q^{k-j} = b_{k,p}(j)$를 $j \in \{0, \dots, k\}$에서 더한 것이고, [[binomial-distribution|이항분포]]의 (2)의 (iii)에 의해 $1$이다.

**(나)** $B \subseteq \mathscr{P}_2(V)$이고 $B^* = \mathscr{P}_2(V) - B$라 하자. $D \subseteq B$이고 $D^* \subseteq B^*$이면 $D \cap D^* = \emptyset$이므로 $|D \cup D^*| = |D| + |D^*|$이고 $N = |B| + |B^*|$이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1). 거듭제곱의 지수법칙([[power-of-a-real-number]]의 (2)의 (i))에 의해
$$
m(D \cup D^*) = w_B(D)\,w_{B^*}(D^*)
$$
이다. 또 $(D, D^*)$를 $D \cup D^*$로 보내는 함수는 $\mathscr{P}(B) \times \mathscr{P}(B^*)$에서 $\Omega$로의 전단사이고, 그 역은 $E$를 $(E \cap B, E \cap B^*)$로 보내는 함수이다.

**(1)의 증명.** (가)를 $B = \mathscr{P}_2(V)$에 쓰면 유한 합 $\sum_{E \in \Omega} m(E)$는 $1$이다. [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $(\Omega, m)$은 이산 확률공간이다. $n = 1$이면 $C(1, 2) = 0$이므로 $\mathscr{P}_2(V) = \emptyset$, $\Omega = \{\emptyset\}$이고 $m(\emptyset) = p^0 q^0 = 1$이다.

**(다)** 사건 $\mathcal{A}$가 $B$로, 사건 $\mathcal{B}$가 $B'$으로 정해지고 $B \cap B' = \emptyset$이라 하자. 그러면
$$
\begin{aligned}
&P(\mathcal{A}) = \sum_{D \in \mathcal{A} \cap \mathscr{P}(B)} w_B(D), \\
&P(\mathcal{A} \cap \mathcal{B}) = P(\mathcal{A})\,P(\mathcal{B})
\end{aligned}
$$
이다. $B^* = \mathscr{P}_2(V) - B$로 두자. $B' \subseteq B^*$이므로 $E \cap B^* \cap B' = E \cap B'$이다. $\mathcal{B}$가 $B'$으로 정해지므로 "$E \cap B^* \in \mathcal{B}$"는 "$E \cap B' \in \mathcal{B}$"와, 따라서 "$E \in \mathcal{B}$"와 같은 조건이다. 그러므로 (나)의 전단사에서 $E = D \cup D^*$이 $\mathcal{A} \cap \mathcal{B}$에 드는 것은 정확히 $D \in \mathcal{A}$이고 $D^* \in \mathcal{B}$일 때이다. (나)와 유한집합 위의 합의 (3), (8)에 의해
$$
\begin{aligned}
&P(\mathcal{A} \cap \mathcal{B}) \\
&\quad = \Bigl(\sum_{D \in \mathcal{A} \cap \mathscr{P}(B)} w_B(D)\Bigr) \\
&\qquad \cdot \Bigl(\sum_{D^* \in \mathcal{B} \cap \mathscr{P}(B^*)} w_{B^*}(D^*)\Bigr)
\end{aligned}
$$
이다. 이 식은 $\mathcal{B} = \Omega$에도 쓸 수 있고($\Omega$는 $\emptyset$으로 정해진다), 그때 둘째 인수는 (가)에 의해 $1$이므로 첫째 인수는 $P(\mathcal{A})$이다. 마찬가지로 $\mathcal{A} = \Omega$로 두면 둘째 인수는 $P(\mathcal{B})$이다.

**(3)의 증명.** $B = F \cup F'$, $\mathcal{A} = \{E : F \subseteq E,\ F' \cap E = \emptyset\}$으로 두자. $F$와 $F'$은 $B$의 부분집합이므로 $\mathcal{A}$는 $B$로 정해진다. $D \subseteq B$이고 $D \in \mathcal{A}$이면 $F \subseteq D$이고 $D \cap F' = \emptyset$이므로 $D = F$이고, 거꾸로 $F \cap F' = \emptyset$이므로 $F \in \mathcal{A}$이다. 곧 $\mathcal{A} \cap \mathscr{P}(B) = \{F\}$이고, $|B| - |F| = |F'|$이므로 (다)에 의해 $P(\mathcal{A}) = w_B(F) = p^{|F|}q^{|F'|}$이다.

$S$가 $G_E$의 서로 인접한 꼭짓점의 집합인 것은 $\mathscr{P}_2(S) \subseteq E$와, 안정집합인 것은 $\mathscr{P}_2(S) \cap E = \emptyset$과 같은 조건이고 $|\mathscr{P}_2(S)| = C(s, 2)$이다. 앞의 것에는 $F = \mathscr{P}_2(S)$, $F' = \emptyset$을, 뒤의 것에는 $F = \emptyset$, $F' = \mathscr{P}_2(S)$를 넣는다.

**(4)의 증명.** (i) $x_1, \dots, x_r \in W$라 하고 $\mathcal{A}_s = \{E : f_s(E) = x_s\}$로 두자. $f_s(E) = f_s(E \cap B_s)$이므로 $\mathcal{A}_s$는 $B_s$로 정해진다. $1 \le j \le r$인 정수 $j$에 대하여 $\mathcal{C}_j$를 $\mathcal{A}_1, \dots, \mathcal{A}_j$의 교집합, $U_j$를 $B_1, \dots, B_j$의 합집합이라 하자. $s \le j$이면 $(E \cap U_j) \cap B_s = E \cap B_s$이므로 "$E \in \mathcal{A}_s$"와 "$E \cap U_j \in \mathcal{A}_s$"는 같은 조건이고, 따라서 $\mathcal{C}_j$는 $U_j$로 정해진다. $P(\mathcal{C}_j) = P(\mathcal{A}_1) \cdots P(\mathcal{A}_j)$를 $j$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $j = 1$이면 분명하다. $j < r$이고 $j$에서 성립하면, $U_j \cap B_{j+1} = \emptyset$이므로 (다)와 [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해
$$
\begin{aligned}
P(\mathcal{C}_{j+1}) &= P(\mathcal{C}_j \cap \mathcal{A}_{j+1}) \\
&= P(\mathcal{C}_j)\,P(\mathcal{A}_{j+1}) \\
&= P(\mathcal{A}_1) \cdots P(\mathcal{A}_{j+1})
\end{aligned}
$$
이다. $j = r$인 경우가 [[independent-random-variables|독립인 확률변수]]의 정의의 등식이다($P(f_1 = x_1, \dots, f_r = x_r)$라는 표기는 [[joint-distribution|결합분포]]의 것이다).

(ii) $\mathcal{A}_s$의 [[random-variable-and-its-distribution|지시확률변수]] $\chi_{\mathcal{A}_s}$는 $B_s$로 정해진다. (i)에 의해 이들은 서로 독립이고, 독립인 확률변수의 (7)에 의해 사건의 열 $\mathcal{A}_1, \dots, \mathcal{A}_r$도 서로 독립이다.

**(2)의 증명.** 첫째 문장은 (3)에 $F = \{e\}$, $F' = \emptyset$을 넣은 것이다. 사건 $\{E : e_i \in E\}$는 $\{e_i\}$로 정해지고 $\{e_1\}, \dots, \{e_k\}$는 둘씩 서로소이므로 둘째 문장은 (4)의 (ii)이다.

**(5)의 증명.** $0 \le j \le k$이면 사건 $\{E : |E \cap B| = j\}$는 $B$로 정해지고, 이 사건에 드는 $B$의 부분집합은 정확히 $\mathscr{P}_j(B)$의 원소이다. (다)와 (가)에 의해 확률은 $C(k, j)\,p^j q^{k-j} = b_{k,p}(j)$이다. $n \ge 2$이면 $N = C(n, 2)$는 자연수이므로([[binomial-coefficient|이항계수]]의 (2)) $B = \mathscr{P}_2(V)$로 두면 $|E|$의 분포가 나온다. $v \in V$이면 $B_v = \{e \in \mathscr{P}_2(V) : v \in e\}$로 둔다. $|B_v|$는 $V$ 위의 완전그래프에서의 $v$의 차수이고, 그 그래프에서 $v$의 이웃 집합은 $V - \{v\}$이므로 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $|B_v| = n - 1 \ge 1$이다. $\deg_{G_E}(v) = |E \cap B_v|$이다.

**(6)의 증명.** (i) $p = q = 1/2$이면 지수법칙에 의해 모든 $E$에서 $m(E) = (1/2)^{|E|}(1/2)^{N - |E|} = (1/2)^N$이다. [[uniform-distribution|균등 분포]]의 (3)에 의해 $m$은 균등 분포이고, 확률의 식은 그 항목의 (2)와 $|\Omega| = 2^N$에서 나온다.

(ii) $p = 0$이면 $q = 1$이고, $E = \emptyset$에서 $m(E) = 0^0 \cdot 1 = 1$, $|E| \ge 1$이면 $0^{|E|} = 0$이므로 $m(E) = 0$이다. $p = 1$이면 $q = 0$이고, $|E| = N$, 곧 $E = \mathscr{P}_2(V)$에서 $m(E) = 1 \cdot 0^0 = 1$이고, 그 밖에는 $N - |E| \ge 1$이므로 $m(E) = 0$이다.
:::

## 예시와 반례

:::example[꼭짓점이 셋인 무작위 그래프]
$n = 3$이면 쌍은 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$의 셋이고 표본공간의 원소는 $2^3 = 8$개입니다. 변이 $j$개인 그래프는 $C(3, j)$개이므로 변의 개수가 $0, 1, 2, 3$일 확률은 차례로 $q^3$, $3pq^2$, $3p^2q$, $p^3$입니다. $p = 1/2$이면 $1/8$, $3/8$, $3/8$, $1/8$입니다. 변이 하나인 세 그래프는 서로 동형이지만 표본공간에서는 서로 다른 세 결과입니다. 그래서 $p = 1/2$일 때 확률이 같은 것은 그래프 여덟 개이고, 동형인 것을 하나로 본 네 종류가 아닙니다.
:::

:::example[꼭짓점 하나만 함께 가진 두 삼각형]
$n = 5$라 하고 $\{1, 2, 3\}$이 서로 인접한 집합인 사건과 $\{3, 4, 5\}$가 그런 사건을 생각합니다. 앞의 사건은 $\mathscr{P}_2(\{1, 2, 3\})$으로, 뒤의 사건은 $\mathscr{P}_2(\{3, 4, 5\})$로 정해집니다. 꼭짓점 $3$을 함께 갖지만 두 집합에 공통인 쌍은 없으므로 (4)에 의해 두 사건은 독립입니다. 실제로 둘 다 일어날 확률은 변 여섯 개가 모두 있을 확률 $p^6 = p^3 \cdot p^3$입니다.
:::

:::counterexample[변 하나를 함께 가진 두 삼각형]
$n = 4$라 하고 $\{1, 2, 3\}$이 서로 인접한 집합인 사건과 $\{1, 2, 4\}$가 그런 사건을 생각합니다. 각각의 확률은 $p^3$입니다. 둘 다 일어나려면 $\{1, 2\}$를 함께 쓰는 변 다섯 개가 있으면 되므로 그 확률은 $p^5$입니다. $0 < p < 1$이면 $p^5 > p^6$이어서 두 사건은 독립이 아닙니다. (4)에서 쌍의 집합이 서로소라는 가정을 뺄 수 없다는 예입니다. $p = 0$이나 $p = 1$이면 $p^5 = p^6$이라 이 두 사건도 독립입니다.
:::

## 확인 질문

:::check[이웃이 없는 꼭짓점]
$n \ge 1$이고 $v \in V$일 때 $v$의 이웃이 하나도 없을 확률은 얼마인가요? $n = 1$에서도 식이 맞나요?

---

$F' = \{e \in \mathscr{P}_2(V) : v \in e\}$로 두면 이웃이 없다는 것은 $F' \cap E = \emptyset$이라는 것입니다. $|F'| = n - 1$이므로 (3)에 의해 확률은 $q^{n - 1}$입니다. $n = 1$이면 $q^0 = 1$이고, 꼭짓점이 하나인 그래프에는 이웃이 있을 수 없으므로 맞습니다.
:::

:::check[두 꼭짓점의 차수]
$n = 2$일 때 $\deg_{G_E}(1)$과 $\deg_{G_E}(2)$는 독립인가요?

---

$n = 2$이면 쌍은 $\{1, 2\}$ 하나이고 두 차수는 늘 같습니다. 둘 다 $1$일 확률은 $p$이고 각각이 $1$일 확률의 곱은 $p^2$이므로, $0 < p < 1$이면 독립이 아닙니다. $\deg_{G_E}(1)$을 정하는 쌍의 집합과 $\deg_{G_E}(2)$를 정하는 쌍의 집합이 $\{1, 2\}$를 함께 갖기 때문에 (4)를 쓸 수 없는 경우입니다.
:::
