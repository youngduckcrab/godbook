---
title: 무작위 그래프와 확장 공리
title_en: Extension axioms in random graphs
aliases: [무작위 그래프의 확장 성질, 확장 공리의 확률, extension property of random graphs, almost all finite graphs satisfy the extension axioms]
kind: theorem
field: logic-foundations
msc: ["03C13", "05C80"]
level: undergrad
summary: "꼭짓점이 N 개이고 변의 확률이 p 인 무작위 그래프에서 확장 공리 하나가 거짓일 확률은 N^(m+n)·(1 − p^m q^n)^(N−m−n) 이하이다. p 가 0 과 1 사이이면 이 한계는 N 이 커질 때 0 으로 가고, 유한 개의 확장 공리가 한꺼번에 참일 확률은 1 로 간다. p 가 0 이나 1 이면 그렇지 않다."
requires: [satisfaction-depends-on-free-variables, orders-and-graphs-as-structures, extension-axioms-for-graphs, random-graph, discrete-probability-space, properties-of-probability, mutually-independent-events, graph, finite-set, number-of-elements-is-unique, set-operations, disjoint-union-count, number-of-functions, number-of-subsets-of-given-size, power-of-a-real-number, order-properties-of-reals, finite-product-of-reals, sequence, limit-of-sequence, basic-limits, limit-of-sum-and-product, ratio-test-for-sequences, squeeze-lemma, tournament-with-common-winners]
proof: full
sources:
  - ref: cameron-random-graph
    loc: "1.6 First-order theory of random graphs 절, Theorem 6 의 증명 둘째 문단, p.10; 1.1 Introduction 절, Fact 1 의 증명과 그 다음 문단, p.2"
    checked: original
    note: "출처 p.10 은 변의 확률이 1/2 일 때 문장 σ_{m,n} 이 꼭짓점 N 개인 그래프에서 거짓일 확률이 N^{m+n}(1 − 1/2^{m+n})^{N−m−n} 이하임을, 꼭짓점 m + n 개를 고르는 방법의 수와 남은 꼭짓점이 하나도 맞지 않을 확률로 보이고 이것이 0 으로 간다고 적는다. (1), (2), (3)의 (i)의 길이 이것이다. 이 항목은 변의 확률을 아무 p 로 두고, 사건들이 서로 독립이라는 까닭과 0 으로 가는 까닭을 적었다. p.2 는 변의 확률이 0 < p < 1 인 아무 상수여도 가산 그래프에 관한 Fact 1 이 성립한다고 적는다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "6.1절, Lemma 6.7 과 그 증명, p.32"
    checked: original
    note: "출처는 변의 확률이 1/2 일 때, 정해진 X, Y(|X ∪ Y| = k)가 조건을 깨뜨릴 확률이 (1 − 2^{−k})^{n−k} 이고 그런 쌍이 C(n, k)·2^k 개라는 것에서 같은 꼴의 한계를 얻는다. 출처는 k 를 정해 두지 않고 n 과 함께 log n 가까이까지 커져도 확장 성질이 성립할 확률이 1 로 간다는 더 강한 진술을 증명한다. 이 항목은 m, n 을 정해 둔 경우만 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, 그래프를 $L_{\mathrm{gr}}$-구조로 본다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이며, 확장 공리 $\mathrm{Ext}_{m,n}$과 $(U, W)$에 맞는 꼭짓점은 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 것이다. 꼭짓점이 $N$개이고 변의 확률이 $p$인 무작위 그래프와 그 확률 $P_{N,p}$, 표본점 $E$가 정하는 그래프 $G_E$는 [[random-graph|무작위 그래프]]의 것이다. 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고 $0^0 = 1$이며, 극한은 [[limit-of-sequence|수열의 극한]]의 것이다.

$N$은 자연수이고 $p$는 $0 \le p \le 1$인 실수, $q = 1 - p$이며, $m$, $n$은 $0$ 이상인 정수이다. $G_E$를 구조로 본 것이 문장 $A$를 참으로 만들 때 $G_E \models A$로 쓰고, $P_{N,p}(G_E \not\models A)$는 $G_E \not\models A$인 $E$ 전체의 사건의 확률을 뜻한다. 다른 조건으로 적은 확률도 같다.

1. (집합 둘을 정했을 때) $U$, $W$가 $\{1, \dots, N\}$의 서로소인 부분집합이고 $|U| = m$, $|W| = n$이라 하자. $G_E$에서 $(U, W)$에 맞는 꼭짓점이 없을 확률은
   $$
   (1 - p^m q^n)^{N - m - n}
   $$
   이다.
2. (한계) $N \ge m + n$이면
   $$
   \begin{aligned}
   &P_{N,p}(G_E \not\models \mathrm{Ext}_{m,n}) \\
   &\quad \le N^{m+n}\,(1 - p^m q^n)^{N - m - n}
   \end{aligned}
   $$
   이다.
3. (꼭짓점이 많아질 때) $0 < p < 1$이라 하자.
   - (i) $\lim_{N \to \infty} P_{N,p}(G_E \not\models \mathrm{Ext}_{m,n}) = 0$이다.
   - (ii) $S$가 $0$ 이상인 정수의 순서쌍의 유한집합이면, 모든 $(m, n) \in S$에서 $G_E \models \mathrm{Ext}_{m,n}$일 확률은 $N \to \infty$일 때 $1$로 수렴한다.
4. (수치) $p = 1/2$이고 $m = n = 1$이면 (2)의 한계는 $N^2 (3/4)^{N-2}$이고, 이 값은 $N = 50$일 때 $0.003$보다 작고 $N = 100$일 때 $10^{-8}$보다 작다.
5. ($p$가 $0$이나 $1$인 경우) $N \ge m + n$이라 하자. $p = 0$이고 $m \ge 1$이면 $P_{N,0}(G_E \not\models \mathrm{Ext}_{m,n}) = 1$이다. $p = 1$이고 $n \ge 1$이면 $P_{N,1}(G_E \not\models \mathrm{Ext}_{m,n}) = 1$이다.
:::

:::english
Let $N$ be a natural number, $p$ a real number with $0 \le p \le 1$, $q = 1 - p$, and let $m, n \ge 0$ be integers. $P_{N,p}$ is the probability on the random graph with $N$ vertices and edge probability $p$, and $G_E$ is the graph determined by the sample point $E$, regarded as an $L_{\mathrm{gr}}$-structure. We put $0^0 = 1$.

1. (Two fixed sets) Let $U$ and $W$ be disjoint subsets of $\{1, \dots, N\}$ with $|U| = m$ and $|W| = n$. The probability that no vertex of $G_E$ is correctly joined to $(U, W)$ is $(1 - p^m q^n)^{N - m - n}$.
2. (A bound) If $N \ge m + n$, then
   $$
   \begin{aligned}
   &P_{N,p}(G_E \not\models \mathrm{Ext}_{m,n}) \\
   &\quad \le N^{m+n}\,(1 - p^m q^n)^{N - m - n}.
   \end{aligned}
   $$
3. (Many vertices) Let $0 < p < 1$.
   - (i) $\lim_{N \to \infty} P_{N,p}(G_E \not\models \mathrm{Ext}_{m,n}) = 0$.
   - (ii) If $S$ is a finite set of ordered pairs of integers $\ge 0$, then the probability that $G_E \models \mathrm{Ext}_{m,n}$ for all $(m, n) \in S$ converges to $1$ as $N \to \infty$.
4. (Numbers) For $p = 1/2$ and $m = n = 1$ the bound in (2) is $N^2 (3/4)^{N-2}$, which is less than $0.003$ for $N = 50$ and less than $10^{-8}$ for $N = 100$.
5. (The cases $p = 0$ and $p = 1$) Let $N \ge m + n$. If $p = 0$ and $m \ge 1$, then $P_{N,0}(G_E \not\models \mathrm{Ext}_{m,n}) = 1$. If $p = 1$ and $n \ge 1$, then $P_{N,1}(G_E \not\models \mathrm{Ext}_{m,n}) = 1$.
:::

## 직관

꼭짓점 하나가 정해진 $U$와 $W$에 맞을 확률은 $p^m q^n$으로, 작지만 $0$이 아닌 고정된 수입니다. 바깥의 꼭짓점들은 서로 다른 쌍을 보고 정해지므로 독립된 시도이고, 시도의 횟수 $N - m - n$이 늘면 모두 실패할 확률은 등비수열처럼 줄어듭니다.

걱정거리는 살펴야 할 $(U, W)$의 수도 함께 는다는 것입니다. 그러나 그 수는 $N^{m+n}$ 이하여서 $N$의 정해진 거듭제곱만큼만 늘고, 등비수열이 줄어드는 것이 이것을 이깁니다. $p = 0$이나 $p = 1$이면 $p^m q^n$이 $0$이 될 수 있고, 그때는 시도를 아무리 많이 해도 소용이 없습니다.

## 증명

:::idea
$(U, W)$를 정하고 바깥의 꼭짓점 $z$마다 "$z$가 맞는다"는 사건을 본다. 이 사건들은 서로소인 쌍의 집합으로 정해지므로 독립이다. 그다음 가능한 $(U, W)$를 모두 모아 합집합의 확률을 확률의 합으로 어림하고, $N^k r^N$이 $0$으로 간다는 것을 이웃한 항의 비로 보인다. [[tournament-with-common-winners|어느 k명도 함께 이기는 사람이 있는 토너먼트]]의 셈과 같은 짜임이다.
:::

:::hint[1]
$z$가 $(U, W)$에 맞는지는 $z$를 원소로 갖는 어떤 쌍들이 변인지만으로 정해집니다. $z$가 다르면 그 쌍들은 겹칠까요?
:::

:::hint[2]
$\mathrm{Ext}_{m,n}$이 거짓이면 $U$와 $W$를 늘어놓은 길이 $m + n$인 열 하나가 증거입니다. 그런 열은 몇 개 이하입니까?
:::

:::hint[3]
$k = m + n \ge 1$이고 $0 < r < 1$일 때 $N^k r^N$의 이웃한 항의 비의 극한은 무엇입니까? $k = 0$일 때는 $r$이 무엇이 되는지 따로 보십시오.
:::

:::proof
$V = \{1, \dots, N\}$, $k = m + n$, $r = 1 - p^m q^n$으로 두자. $0 \le r \le 1$이다.

**(1)** $z \in V - (U \cup W)$마다
$$
\begin{gathered}
F_z = \{\{z, u\} : u \in U\}, \\
F'_z = \{\{z, w\} : w \in W\}
\end{gathered}
$$
로 두자. $z \notin U \cup W$이므로 이들은 $\mathscr{P}_2(V)$의 부분집합이고, [[graph|그래프]]의 (1)의 (iii)에 의해 $|F_z| = m$, $|F'_z| = n$이며, $U \cap W = \emptyset$이므로 $F_z \cap F'_z = \emptyset$이다. $z$가 $G_E$에서 $(U, W)$에 맞는 것은 정확히 $F_z \subseteq E$이고 $F'_z \cap E = \emptyset$일 때이다. 이 사건을 $\mathcal{A}_z$라 하면 [[random-graph|무작위 그래프]]의 (3)에 의해 그 확률은 $p^m q^n$이고, 그 여사건 $\mathcal{A}'_z$의 확률은 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $r$이다.

$\mathcal{A}'_z$는 $B_z = F_z \cup F'_z$로 정해진다. $z$와 $z'$이 $V - (U \cup W)$의 서로 다른 원소이면 $B_z \cap B_{z'} = \emptyset$이다. $\{z, x\} = \{z', x'\}$이고 $x, x' \in U \cup W$이면 $z \ne z'$이므로 $z = x'$인데, $z \notin U \cup W$이기 때문이다. $V - (U \cup W)$의 원소는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]에 의해 $N - k$개이다. $N > k$이면 이 원소들을 늘어놓고 무작위 그래프의 (4)의 (ii), [[mutually-independent-events|여러 사건의 독립]]의 (4), [[finite-product-of-reals|실수의 유한 곱]]의 (4)를 차례로 쓴다. 모든 $z$에서 $\mathcal{A}'_z$가 일어날 확률은 $r^{N - k}$이다. $N = k$이면 바깥의 꼭짓점이 없으므로 맞는 꼭짓점이 없을 확률은 $1 = r^0$이다.

**(2)** $V$의 원소의 길이 $k$인 열 $a_1, \dots, a_k$ 가운데 항이 서로 다른 것 전체의 집합을 $I$라 하자. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $V$의 원소의 길이 $k$인 열은 $N^k$개이므로 $|I| \le N^k$이다. $a \in I$마다 $U_a = \{a_1, \dots, a_m\}$, $W_a = \{a_{m+1}, \dots, a_k\}$로 두고, $(U_a, W_a)$에 맞는 꼭짓점이 없다는 사건을 $\mathcal{B}_a$라 하자. [[extension-axioms-for-graphs|그래프의 확장 공리]]의 (1)에 의해 $G_E \not\models \mathrm{Ext}_{m,n}$이면 어떤 $a \in I$에서 $E \in \mathcal{B}_a$이다. $|U_a| = m$, $|W_a| = n$이고 둘은 서로소이므로 (1)에 의해 $\mathcal{B}_a$의 확률은 $r^{N-k}$이다. $I$의 원소를 늘어놓고 확률의 기본 성질의 (1)과 (7)의 (i)을 쓰면
$$
\begin{aligned}
&P_{N,p}(G_E \not\models \mathrm{Ext}_{m,n}) \\
&\quad \le |I|\, r^{N-k} \le N^k r^{N-k}
\end{aligned}
$$
이다.

**(3)** (i) $k = 0$이면 $\mathrm{Ext}_{0,0}$은 그래프의 확장 공리의 (1)의 (i)에 의해 언제나 참이므로 확률은 모든 $N$에서 $0$이다. $k \ge 1$이라 하자. $0 < p < 1$이고 $0 < q < 1$이며 $m$, $n$ 가운데 적어도 하나가 $1$ 이상이므로 $0 < p^m q^n < 1$이고 $0 < r < 1$이다. $x_N = N^k r^N$으로 두자. 모든 $N$에서 $x_N > 0$이고
$$
\begin{aligned}
\frac{x_{N+1}}{x_N} &= \Bigl(\frac{N+1}{N}\Bigr)^k r \\
&= (1 + N^{-1})^k\, r
\end{aligned}
$$
이다. [[basic-limits|기본적인 극한]]의 (2)와 [[limit-of-sum-and-product|극한의 사칙연산]]의 (5), (6)에 의해 이 비는 $r$로 수렴한다. $r < 1$이므로 [[ratio-test-for-sequences|수열의 비 판정법]]의 (1)에 의해 $x_N$은 $0$으로 수렴한다. $N \ge k$이면 (2)에 의해
$$
\begin{aligned}
0 &\le P_{N,p}(G_E \not\models \mathrm{Ext}_{m,n}) \\
&\le (r^k)^{-1} x_N
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴하므로, [[squeeze-lemma|조임 정리]]의 (2)에 의해 가운데도 $0$으로 수렴한다.

(ii) 어떤 $(m, n) \in S$에서 $G_E \not\models \mathrm{Ext}_{m,n}$일 확률은 확률의 기본 성질의 (7)의 (i)에 의해 $(m, n) \in S$에 대한 (i)의 확률의 합 이하이다. $S$가 유한집합이므로 극한의 사칙연산의 (1)을 되풀이하면 이 합은 $0$으로 수렴한다($S = \emptyset$이면 합은 $0$이다). 여사건의 확률은 $1$에서 이것을 뺀 것이므로 $1$로 수렴한다.

**(4)** $p^m q^n = 1/4$이므로 한계는 $N^2 (3/4)^{N-2}$이다. $(3/4)^8 = 6561/65536 < 0.1002$이다. $48 = 8 \cdot 6$이고 $0.1002^6 < 1.013 \cdot 10^{-6}$이므로
$$
\begin{aligned}
50^2 \cdot (3/4)^{48} &< 2500 \cdot 1.013 \cdot 10^{-6} \\
&< 0.003
\end{aligned}
$$
이다. 또 $98 = 8 \cdot 12 + 2$이고 $(3/4)^{96} < (1.013 \cdot 10^{-6})^2 < 1.03 \cdot 10^{-12}$이므로
$$
\begin{aligned}
&100^2 \cdot (3/4)^{98} \\
&\quad < 10^4 \cdot \tfrac{9}{16} \cdot 1.03 \cdot 10^{-12} \\
&\quad < 10^{-8}
\end{aligned}
$$
이다.

**(5)** $p = 0$이면 무작위 그래프의 (6)의 (ii)에 의해 확률이 $1$인 표본점은 $E = \emptyset$이다. 이때 $G_E$에는 변이 없다. $m \ge 1$이면 $|U| = m$, $|W| = n$이고 서로소인 $U, W \subseteq V$가 $N \ge m + n$이므로 있고, $U$의 원소와 인접한 꼭짓점이 없으므로 $\mathrm{Ext}_{m,n}$은 거짓이다. $p = 1$이면 확률이 $1$인 표본점은 $E = \mathscr{P}_2(V)$이고, 서로 다른 두 꼭짓점이 모두 인접한다. $n \ge 1$이면 $W$의 원소와 다르면서 인접하지 않은 꼭짓점이 없으므로 $\mathrm{Ext}_{m,n}$은 거짓이다.
:::

## 예시와 반례

:::example[꼭짓점이 여섯 개 이하인 그래프를 모두 세기]
꼭짓점 집합이 $\{1, \dots, N\}$인 그래프 가운데 $\mathrm{Ext}_{1,1}$이 참인 것을 모두 세면 $N = 2, 3, 4, 5, 6$에서 차례로 $0, 0, 0, 12, 120$개입니다. 그래프 전체는 $2, 8, 64, 1024, 32768$개이므로 $p = 1/2$일 때 $\mathrm{Ext}_{1,1}$이 참일 확률은 $N = 6$에서도 $120/32768$, 곧 약 $0.004$입니다. 꼭짓점이 적을 때는 거의 언제나 거짓입니다. $N = 5$의 $12$개는 꼭짓점이 다섯인 사이클들입니다.
:::

:::example[한계가 $1$보다 작아지는 곳]
$p = 1/2$, $m = n = 1$일 때 한계 $N^2 (3/4)^{N-2}$은 $N = 24$에서 약 $1.03$이고 $N = 25$에서 약 $0.84$입니다. 한계가 $1$보다 작으면 $\mathrm{Ext}_{1,1}$이 참일 확률이 $0$보다 크므로, 꼭짓점이 $25$개인 그래프 가운데 $\mathrm{Ext}_{1,1}$이 참인 것이 있습니다. 앞의 예에서 보았듯이 실제로는 훨씬 작은 그래프도 있습니다. (2)는 어림이지 정확한 값이 아닙니다.
:::

:::counterexample[변의 확률이 $0$인 무작위 그래프]
$p = 0$이면 $N$이 아무리 커도 $\mathrm{Ext}_{1,0}$이 거짓일 확률이 $1$입니다. (2)의 한계는 $N \cdot (1 - 0)^{N-1} = N$이어서 틀리지는 않지만 아무것도 말해 주지 않습니다. 한편 같은 $p = 0$에서 $\mathrm{Ext}_{0,1}$은 $N \ge 2$이면 확률 $1$로 참이고, (2)의 한계도 $N \cdot (1 - 1)^{N-1} = 0$입니다.
:::

## 확인 질문

:::check[(3)의 증명에서 $k = 0$인 경우를 따로 다룬 까닭은 무엇인가?]
$k = 0$이면 $p^0 q^0 = 1$이므로 $r = 0$이고 $x_N = r^N = 0$입니다. 항이 $0$이면 이웃한 항의 비를 만들 수 없어 비 판정법의 (1)을 쓸 수 없습니다. 이 경우에는 $\mathrm{Ext}_{0,0}$이 언제나 참이라는 것을 바로 씁니다.
:::

:::check[(3)의 (ii)에서 $S$가 무한집합이어도 되는가?]
되지 않습니다. 정해진 $N$에서 $m + n = N$인 $\mathrm{Ext}_{m,n}$은 꼭짓점이 $N$개인 모든 그래프에서 거짓입니다. $S$가 $0$ 이상인 정수의 순서쌍 전체이면 모든 문장이 한꺼번에 참일 확률은 모든 $N$에서 $0$입니다.
:::

:::check[$p = 1/3$이고 $m = 2$, $n = 1$이면 정해진 $(U, W)$에 바깥의 꼭짓점 하나가 맞을 확률은 얼마인가?]
$p^2 q = (1/9)(2/3) = 2/27$입니다. 따라서 꼭짓점이 $N$개일 때 $(U, W)$에 맞는 꼭짓점이 없을 확률은 (1)에 의해 $(25/27)^{N-3}$입니다.
:::
