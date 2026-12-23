---
title: 유한 개 글자의 무한 열의 공간
title_en: The Space of Infinite Sequences over Finitely Many Letters
aliases: [글자의 무한 열, 무한 열의 공간, 낱말, sequence space, symbol space, space on N symbols, cylinder set]
kind: theorem
field: dynamical-systems
msc: ["37B10", "54E45"]
level: undergrad
summary: 글자 1, …, N 의 무한 열 전체에, 두 열이 처음 갈라지는 자리의 역수를 거리로 준다. 처음 몇 글자가 같은 열끼리 모인 집합이 열려 있고 닫혀 있으며 위상의 기저를 이룬다는 것, 이 공간이 콤팩트이고 완비이며 가분이라는 것, 글자가 둘 이상이면 고립점이 없고 비가산이라는 것을 증명한다.
requires: [set, function, number-of-functions, sequence-in-a-space, recursion-theorem, mathematical-induction, well-ordering-principle, division-theorem, finite-set, number-of-elements-is-unique, family-of-sets, absolute-value, real-order-axioms, order-properties-of-reals, archimedean-property, metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, topology-examples, topological-space, closed-set, neighborhood, basis-of-a-given-topology, continuous-map, continuity-criteria, image-and-preimage, cluster-point-in-a-space, compact-space, compact-metric-space-sequences, complete-metric-space, compact-metric-space-is-complete, separable-normed-space, dense-subset, countably-infinite-set, baire-category-theorem, iterates-of-a-map]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.4절 Cantor sets and the tent map, (11.24) (p.300); 11.5절 Symbolic dynamics, (11.27), (11.28), Lemma 11.6, Lemma 11.7 (pp.302–303)"
    checked: original
    note: "출처는 N ≥ 2 인 글자 0, …, N − 1 을 쓰고 번호를 0 부터 매기며, 거리를 |xₙ − yₙ|/Nⁿ 의 합으로 준다(N = 2 인 경우가 (11.24)). 이 항목은 글자를 1, …, N, 번호를 1 부터로 하고 처음 갈라지는 자리의 역수를 거리로 준다. 출처의 Lemma 11.6 이 (2)에 대응한다. 콤팩트라는 것을 출처는 부분수열을 거듭 골라 보이고, 이 항목은 유한 개로 덮이지 않는 낱말에 가장 작은 글자를 붙여 나가 보인다. 고립점이 없다는 것은 출처의 Lemma 11.7 의 'perfect' 이고, 비가산이라는 것은 출처가 (11.27) 바로 뒤에서 까닭을 묻는 물음으로 적는다."
  - ref: ruette-chaos-on-the-interval
    loc: "5장, Definition 5.13 (p.113); 8장 부록, Definition 8.29 (p.194), Proposition 8.57 (p.197), Example 8.58 (p.198)"
    checked: original
    note: "출처는 글자 0, 1 의 무한 열 전체에 곱위상을 주고 콤팩트 거리공간이라고 적는다. Definition 8.29 의 기저(처음 k 개의 자리에만 조건을 둔 집합)는 글자가 유한 개이고 이산위상을 가질 때 이 항목의 집합 [w] 들의 합집합으로 되어 있다. Example 8.58 은 이 공간이 'Cantor set', 곧 콤팩트이고 고립점이 없으며 완전히 비연결인 공간이라고 적고, Proposition 8.57 은 완비 거리공간의 공집합이 아닌 닫힌 부분집합에 고립점이 없으면 비가산이라고 진술한다. (5)와 (7)의 N = 2 인 경우이다."
  - ref: open-logic-project-text
    loc: "Non-enumerable Sets, content/sets-functions-relations/size-of-sets/non-enumerability.tex:43–137"
    checked: original
    note: "출처는 0 과 1 의 무한 열 전체의 집합이 비가산이라는 것을 대각선 논법으로 증명한다. (7)의 N = 2 인 경우이고, 이 항목은 고립점이 없는 가분 완비 거리공간에 베어 범주 정리를 써서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 자연수이고, $\{1, \dots, N\}$의 원소를 **글자**(letter)라 부른다. $B^A$는 $A$에서 $B$로의 함수 전체의 집합이고, 길이 $n$인 열은 [[number-of-functions|함수의 개수]]의 진술의 것이다. 거리공간에는 거리위상([[topology-examples|위상의 예]])을 준다.

**글자의 무한 열.** $E = \{1, \dots, N\}^{\mathbb{N}}$으로 둔다. $E$의 원소는 글자의 [[sequence-in-a-space|수열]] $s : \mathbb{N} \to \{1, \dots, N\}$이고, $k$번째 글자 $s(k)$를 $s_k$로 쓴다. $E$의 원소를 **글자 $1, \dots, N$의 무한 열**이라 한다.

**낱말.** $0$ 이상인 정수 $n$에 대하여 글자의 길이 $n$인 열 $w = (w_1, \dots, w_n)$을 길이 $n$인 **낱말**(word)이라 한다. 길이 $0$인 낱말은 하나뿐이고 **빈 낱말**이라 한다. $1 \le k \le n$인 모든 $k$에서 $s_k = w_k$인 $s \in E$ 전체의 집합을
$$
\begin{aligned}
[w] = \{s \in E : {}&1 \le k \le n \text{이면} \\
&s_k = w_k\}
\end{aligned}
$$
로 쓰고, $[w]$의 원소를 $w$로 **시작하는** 열이라 한다. $w$가 빈 낱말이면 $[w] = E$이다. 낱말 $w = (w_1, \dots, w_n)$의 끝에 글자 $j$를 붙인 길이 $n + 1$인 낱말을 $wj$로 쓴다. $s \in E$의 처음 $n$글자로 된 낱말은 $(s_1, \dots, s_n)$이다.

**거리.** $s, t \in E$라 하자. $s \ne t$이면 $s_k \ne t_k$인 자연수 $k$가 있고, [[well-ordering-principle|정렬 원리]]에 의해 그 가운데 가장 작은 것이 있다. 그 수를 $m(s, t)$로 쓰고
$$
\begin{gathered}
d(s, t) = \frac{1}{m(s, t)} \quad (s \ne t), \\
d(s, s) = 0
\end{gathered}
$$
으로 정한다.

다음이 성립한다. 아래에서 $s, t, u \in E$이고 $n$은 자연수이다.

1. (거리) $(E, d)$는 [[metric-space|거리공간]]이고, $d(s, u) \le \max\{d(s, t), d(t, u)\}$이다. 모든 거리는 $1$ 이하이다.
2. (가깝다는 것의 뜻) 다음 셋은 서로 같은 말이다.
   - (a) $1 \le k \le n$인 모든 $k$에서 $s_k = t_k$이다.
   - (b) $d(s, t) < \dfrac1n$이다.
   - (c) $d(s, t) \le \dfrac{1}{n + 1}$이다.

   따라서 [[open-ball|열린 공]] $B(s, 1/n)$은 $s$의 처음 $n$글자로 시작하는 열 전체의 집합 $[(s_1, \dots, s_n)]$이다.
3. (낱말이 정하는 집합) 모든 낱말 $w$에 대하여 $[w]$는 공집합이 아니고, 열린집합이면서 닫힌집합이다. $U$가 $E$의 열린집합이고 $s \in U$이면 $[(s_1, \dots, s_n)] \subseteq U$인 자연수 $n$이 있다. 따라서 $[w]$ 전체의 집합족은 $E$의 위상의 [[basis-of-a-given-topology|기저]]이고, 공집합이 아닌 열린집합은 모두 어떤 $[w]$를 포함한다.
4. (글자마다 보는 연속) $X$가 위상공간이고 $h : X \to E$가 함수라 하자. $h$가 연속인 것은 정확히 모든 자연수 $k$와 모든 글자 $j$에서 $\{x \in X : h(x)_k = j\}$가 $X$의 열린집합일 때이다.
5. (콤팩트) $E$는 콤팩트 거리공간이다. 따라서 $E$는 완비 거리공간이다.
6. (명시한 조밀한 수열) $E$는 [[separable-normed-space|가분]]이다. 더 자세히, 다음과 같이 정한 $E$의 수열 $(c^{(i)})$는 $E$에서 조밀한 수열이다. $0$ 이상인 정수 $a$를 $N$으로 나눈 몫과 나머지를 $Q(a)$, $R(a)$라 하고
   $$
   c^{(i)}_k = R\bigl(Q^{k-1}(i - 1)\bigr) + 1
   $$
   로 둔다. $Q^{k-1}$은 $Q$의 $k - 1$번 [[iterates-of-a-map|반복]]이다. 어느 자리부터 모든 글자가 $1$인 열은 모두 이 수열의 항이다.
7. (고립점과 크기) $N \ge 2$이면 $E$에는 [[cluster-point-in-a-space|고립점]]이 없고 $E$는 [[countably-infinite-set|비가산]]이다. $N = 1$이면 $E$의 원소는 모든 글자가 $1$인 열 하나뿐이다.
:::

:::english
Let $N$ be a natural number; the elements of $\{1, \dots, N\}$ are called **letters**. $B^A$ is the set of all functions from $A$ to $B$, and sequences of length $n$ are as in the entry on the number of functions. Metric spaces carry the metric topology.

**Infinite sequences of letters.** Put $E = \{1, \dots, N\}^{\mathbb{N}}$. An element of $E$ is a sequence $s : \mathbb{N} \to \{1, \dots, N\}$ of letters, and we write $s_k$ for the $k$-th letter $s(k)$. The elements of $E$ are the **infinite sequences over the letters $1, \dots, N$**.

**Words.** For an integer $n \ge 0$, a sequence $w = (w_1, \dots, w_n)$ of letters of length $n$ is called a **word** of length $n$. There is exactly one word of length $0$, the **empty word**. We write
$$
\begin{aligned}
[w] = \{s \in E : {}&s_k = w_k \text{ whenever} \\
&1 \le k \le n\}
\end{aligned}
$$
and say that the elements of $[w]$ **begin with** $w$. If $w$ is the empty word, then $[w] = E$. The word of length $n + 1$ obtained by appending a letter $j$ to $w = (w_1, \dots, w_n)$ is written $wj$. The word formed by the first $n$ letters of $s \in E$ is $(s_1, \dots, s_n)$.

**The metric.** Let $s, t \in E$. If $s \ne t$, there is a natural number $k$ with $s_k \ne t_k$, and by the well-ordering principle there is a least one. We write $m(s, t)$ for it and put
$$
\begin{gathered}
d(s, t) = \frac{1}{m(s, t)} \quad (s \ne t), \\
d(s, s) = 0.
\end{gathered}
$$

The following hold. Here $s, t, u \in E$ and $n$ is a natural number.

1. (Metric) $(E, d)$ is a metric space, and $d(s, u) \le \max\{d(s, t), d(t, u)\}$. All distances are at most $1$.
2. (What closeness means) The following three are equivalent.
   - (a) $s_k = t_k$ for all $k$ with $1 \le k \le n$.
   - (b) $d(s, t) < \dfrac1n$.
   - (c) $d(s, t) \le \dfrac{1}{n + 1}$.

   Hence the open ball $B(s, 1/n)$ is $[(s_1, \dots, s_n)]$, the set of all sequences beginning with the first $n$ letters of $s$.
3. (The sets determined by words) For every word $w$ the set $[w]$ is nonempty, open and closed. If $U$ is an open subset of $E$ and $s \in U$, there is a natural number $n$ with $[(s_1, \dots, s_n)] \subseteq U$. Hence the family of all $[w]$ is a basis of the topology of $E$, and every nonempty open set contains some $[w]$.
4. (Continuity letter by letter) Let $X$ be a topological space and $h : X \to E$ a function. Then $h$ is continuous exactly when $\{x \in X : h(x)_k = j\}$ is open in $X$ for every natural number $k$ and every letter $j$.
5. (Compactness) $E$ is a compact metric space. Hence $E$ is a complete metric space.
6. (An explicit dense sequence) $E$ is separable. More precisely, the following sequence $(c^{(i)})$ in $E$ is a dense sequence. For an integer $a \ge 0$ let $Q(a)$ and $R(a)$ be the quotient and the remainder of $a$ on division by $N$, and put
   $$
   c^{(i)}_k = R\bigl(Q^{k-1}(i - 1)\bigr) + 1,
   $$
   where $Q^{k-1}$ is the $(k-1)$-st iterate of $Q$. Every sequence whose letters are all $1$ from some place on is a term of this sequence.
7. (Isolated points and size) If $N \ge 2$, then $E$ has no isolated point and $E$ is uncountable. If $N = 1$, the only element of $E$ is the sequence all of whose letters are $1$.
:::

## 직관

글자로 된 끝없는 띠 두 개를 앞에서부터 나란히 읽어 갑니다. 처음 다른 글자를 만난 자리가 멀수록 두 띠는 가깝습니다. 백 번째 글자에서 처음 갈라지면 거리는 $\frac{1}{100}$이고, 첫 글자부터 다르면 거리는 가장 큰 값 $1$입니다. 뒤쪽 글자가 얼마나 많이 다른지는 거리에 아무 영향을 주지 않습니다.

이 거리로 보면 $s$ 가까이에 있다는 것은 "처음 몇 글자가 $s$와 같다"는 말과 똑같습니다. 그래서 열린 공이 낱말 하나로 적힙니다. 낱말 $w$로 시작하는 열의 모임 $[w]$를 떠올리면, 첫 글자를 정하면 공간이 $N$ 조각으로 나뉘고, 둘째 글자를 정하면 각 조각이 다시 $N$ 조각으로 나뉩니다. 조각들은 서로 떨어져 있어서 한 조각의 여집합은 나머지 조각들을 모은 것입니다. 열린집합이 동시에 닫힌집합이기도 한 까닭입니다.

콤팩트성의 증명은 이 나뭇가지를 따라 내려가는 이야기입니다. 공간을 유한 개의 열린집합으로 덮지 못한다면, 첫 글자로 나눈 $N$ 조각 가운데 적어도 하나는 유한 개로 덮지 못합니다. 그런 조각 가운데 글자가 가장 작은 것으로 들어가고, 같은 일을 되풀이합니다. 끝없이 내려가면 무한 열 하나가 만들어집니다. 그런데 그 열도 덮개의 어떤 열린집합 안에 있고, 그 열린집합은 충분히 긴 낱말의 조각을 통째로 덮으므로 모순입니다. 글자가 유한 개라는 것은 "$N$ 조각이 모두 유한 개로 덮이면 전체도 그렇다"는 대목에 쓰입니다.

(6)의 식은 $N$진법으로 수를 적는 방법입니다. $i - 1$을 $N$으로 거듭 나누며 나머지를 적으면 일의 자리부터 숫자가 나오고, 거기에 $1$을 더해 글자로 바꿉니다. 자연수의 자릿수는 유한 개이므로 어느 자리부터는 나머지가 모두 $0$, 곧 글자가 모두 $1$이 됩니다.

## 증명

:::idea
거리에 관한 (1)–(4)는 "처음 갈라지는 자리"를 비교하는 일이다. 콤팩트성은 유한 개로 덮이지 않는 낱말에 글자를 하나씩 붙여 모순이 되는 무한 열을 만든다. 붙일 글자는 언제나 조건을 만족하는 가장 작은 글자로 정하므로 고르는 일이 없다. 비가산은 고립점이 없는 가분 완비 거리공간에 관한 베어 범주 정리에서 얻는다.
:::

:::hint
$[w]$는 $N$개의 집합 $[w1], \dots, [wN]$의 합집합이다. 이 가운데 유한 개의 열린집합으로 덮이지 않는 것이 하나도 없다면 $[w]$는 어떨까?
:::

:::proof
**1의 증명.** $m(s, t)$는 자연수이므로 $s \ne t$이면 $0 < d(s, t) \le 1$이다. 따라서 거리공간의 조건 (i), (ii)가 성립하고, $m(s, t) = m(t, s)$이므로 (iii)이 성립한다. $d(s, u) \le \max\{d(s, t), d(t, u)\}$를 보인다. $s = u$이면 왼쪽이 $0$이다. $s = t$이거나 $t = u$이면 오른쪽의 두 수 가운데 하나가 $d(s, u)$이다. 세 열이 서로 다르면 $k = m(s, u)$에서 $s_k \ne u_k$이므로 $s_k \ne t_k$이거나 $t_k \ne u_k$이다. 앞의 경우 $m(s, t) \le k$이므로 $d(s, t) \ge \frac1k = d(s, u)$이고, 뒤의 경우 $d(t, u) \ge d(s, u)$이다. 최대는 두 수의 합 이하이므로(둘 다 $0$ 이상이다) 조건 (iv)도 성립한다.

**2의 증명.** $s = t$이면 셋이 모두 성립한다. $s \ne t$라 하고 $m = m(s, t)$라 하자. (a)는 $m > n$과 같은 말이다. $m$과 $n$이 자연수이므로 이것은 $m \ge n + 1$과 같은 말이고, 역수를 비교하면 $\frac1m < \frac1n$, $\frac1m \le \frac{1}{n + 1}$과도 각각 같은 말이다. 마지막 문장은 (a)와 (b)가 같은 말이라는 것이다.

**3의 증명.** 길이 $n$인 낱말 $w$에 대하여, $k \le n$이면 $w_k$이고 $k > n$이면 $1$인 열은 $[w]$의 원소이다. $w$가 빈 낱말이면 $[w] = E$이므로 열린집합이면서 닫힌집합이다. $n \ge 1$이라 하자. $s \in [w]$이면 (2)에 의해 $B(s, 1/n) = [(s_1, \dots, s_n)] = [w]$이므로 $[w]$는 [[open-set-in-metric-space|열린집합]]이다. $s \notin [w]$이면 $s$의 처음 $n$글자는 $w$가 아니므로 $B(s, 1/n) = [(s_1, \dots, s_n)]$은 $[w]$와 만나지 않는다. 따라서 $E - [w]$도 열린집합이고 $[w]$는 닫힌집합이다.

$U$가 열린집합이고 $s \in U$이면 $B(s, r) \subseteq U$인 $r > 0$이 있다. [[archimedean-property|아르키메데스 성질]]의 (3)으로 $\frac1n < r$인 자연수 $n$을 잡으면 $[(s_1, \dots, s_n)] = B(s, 1/n) \subseteq B(s, r) \subseteq U$이다. 이 집합은 $s$를 원소로 가지므로 [[basis-of-a-given-topology|주어진 위상의 기저 판정]]의 (1)에 의해 $[w]$ 전체는 기저이다. $U \ne \emptyset$이면 $s \in U$를 하나 잡아 같은 일을 하면 마지막 문장을 얻는다.

**4의 증명.** $V_{k,j} = \{s \in E : s_k = j\}$라 하자. $s \in V_{k,j}$이면 $[(s_1, \dots, s_k)] \subseteq V_{k,j}$이므로 $V_{k,j}$는 열린집합이다. 문제의 집합은 역상 $h^{-1}(V_{k,j})$이므로 $h$가 연속이면 열린집합이다. 거꾸로 이 집합들이 모두 열린집합이라 하자. 길이 $n \ge 1$인 낱말 $w$에 대하여 $h^{-1}([w])$는 유한 개의 열린집합 $h^{-1}(V_{k,w_k})$($1 \le k \le n$)의 교집합이므로 [[topological-space|위상공간]]의 (2)에 의해 열린집합이고, 빈 낱말에서는 $h^{-1}(E) = X$이다. (3)에 의해 $[w]$들이 기저이므로 [[continuity-criteria|연속의 판정]]의 (4)의 (i)에 의해 $h$는 연속이다.

**5의 증명.** $\mathcal{U}$를 $E$의 열린 덮개라 하고, $\mathcal{K}_{\mathcal{U}}$를 $\mathcal{U}$의 유한 부분족으로 덮이는 $E$의 부분집합 전체라 하자([[compact-space|콤팩트 공간]]의 진술). 같은 항목의 (2)의 (v)에 의해 $E \in \mathcal{K}_{\mathcal{U}}$를 보이면 된다. $E \notin \mathcal{K}_{\mathcal{U}}$라 가정하자.

낱말 $w$가 $[w] \notin \mathcal{K}_{\mathcal{U}}$이면 $w$를 나쁜 낱말이라 하자. 가정에 의해 빈 낱말은 나쁘다. $w$가 나쁘면 $wj$가 나쁜 글자 $j$가 있다. 그렇지 않다면 $[w1], \dots, [wN]$이 모두 $\mathcal{K}_{\mathcal{U}}$의 원소이고, $[w]$에 속하는 열의 다음 글자는 $1, \dots, N$ 가운데 하나이므로 $[w] = [w1] \cup \dots \cup [wN]$인데, 콤팩트 공간의 (2)의 (ii)와 (1)의 (i)에 의해 $[w] \in \mathcal{K}_{\mathcal{U}}$가 되기 때문이다.

모든 길이의 낱말 전체의 집합 위에서 함수 $G$를, $w$가 나쁘면 $wj$가 나쁜 가장 작은 글자 $j$에 대하여 $G(w) = wj$, $w$가 나쁘지 않으면 $G(w) = w1$로 정한다. [[recursion-theorem|재귀 정리]]에 의해 $w^{(1)}$은 빈 낱말이고 $w^{(n+1)} = G(w^{(n)})$인 낱말의 수열이 있다. 귀납법으로 $w^{(n)}$은 길이가 $n - 1$인 나쁜 낱말이다. $w^{(n+1)}$의 마지막 글자를 $s_n$이라 하면 $s \in E$이고, $w^{(n+1)}$은 $w^{(n)}$의 끝에 $s_n$을 붙인 것이므로 다시 귀납법으로 $w^{(n+1)} = (s_1, \dots, s_n)$이다.

$\mathcal{U}$가 덮개이므로 $s \in O$인 $O \in \mathcal{U}$가 있고, (3)에 의해 $[(s_1, \dots, s_n)] \subseteq O$인 자연수 $n$이 있다. 콤팩트 공간의 (2)의 (iv)에 의해 $[w^{(n+1)}] \in \mathcal{K}_{\mathcal{U}}$이므로 $w^{(n+1)}$이 나쁘다는 것에 어긋난다. 따라서 $E$는 콤팩트이고, [[compact-metric-space-is-complete|콤팩트 거리공간은 완비이다]]의 (1)에 의해 완비이다.

**6의 증명.** [[division-theorem|나눗셈 정리]]에 의해 $0$ 이상인 정수 $a$에 대하여 $a = Q(a)N + R(a)$, $0 \le R(a) \le N - 1$이다. $Q(a) \ge 0$이다. $Q(a) \le -1$이면 $a \le -N + (N - 1) < 0$이기 때문이다. 따라서 $Q$는 $0$ 이상인 정수의 집합에서 자신으로 가는 함수이고, $c^{(i)}$는 $E$의 원소이다. $0$ 이상인 정수 $a$에 대하여 $k$번째 글자가 $R(Q^{k-1}(a)) + 1$인 열을 $e(a)$라 하면 $c^{(i)} = e(i - 1)$이고, $e(a)$의 첫 글자는 $R(a) + 1$, $e(a)$의 $k + 1$번째 글자는 $e(Q(a))$의 $k$번째 글자이다.

$0$ 이상인 정수 $n$에 대한 귀납법으로, $k > n$인 모든 $k$에서 $s_k = 1$인 $s \in E$는 어떤 $e(a)$와 같음을 보인다. $n = 0$이면 $s$의 글자는 모두 $1$이다. $Q(0) = R(0) = 0$이므로 $s = e(0)$이다. $n$일 때 성립한다고 하고, $k > n + 1$이면 $s_k = 1$이라 하자. $t_k = s_{k+1}$로 정한 $t \in E$는 $k > n$이면 $t_k = 1$이므로 $t = e(b)$인 $b \ge 0$이 있다. $a = bN + (s_1 - 1)$로 두면 $0 \le s_1 - 1 \le N - 1$이므로 나눗셈 정리의 유일성에 의해 $Q(a) = b$, $R(a) = s_1 - 1$이다. 따라서 $e(a)$의 첫 글자는 $s_1$이고 $k + 1$번째 글자는 $e(b)_k = t_k = s_{k+1}$이므로 $e(a) = s$이다. 이것으로 마지막 문장이 증명되었다.

$s \in E$와 $\varepsilon > 0$에 대하여 $\frac1n < \varepsilon$인 자연수 $n$을 잡고, $k \le n$이면 $s_k$, $k > n$이면 $1$인 열을 $t$라 하자. (2)에 의해 $d(s, t) < \frac1n < \varepsilon$이고, $t$는 어떤 $c^{(i)}$이다. 따라서 $(c^{(i)})$는 조밀한 수열이고 $E$는 가분이다.

**7의 증명.** $N \ge 2$이고 $U$가 $s$의 근방이라 하자. (3)에 의해 $[(s_1, \dots, s_n)] \subseteq U$인 자연수 $n$이 있다. 처음 $n$글자가 $s$와 같고 그 뒤의 글자가 모두 $1$인 열과 모두 $2$인 열은 서로 다르고 둘 다 $U$에 속하므로, 적어도 하나는 $s$와 다르다. 따라서 $s$는 $E$의 [[cluster-point-in-a-space|집적점]]이고 고립점이 아니다. 특히 $\{s\}$가 열린집합인 점 $s$는 없다. (5)와 (6)에 의해 $E$는 가분인 완비 거리공간이므로 [[baire-category-theorem|베어 범주 정리]]의 (4)의 (i)에 의해 $E$는 비가산이다. $N = 1$이면 모든 $k$에서 $s_k = 1$일 수밖에 없다.
:::

## 예시와 반례

:::example[처음 갈라지는 자리로 거리 재기]
$N = 2$라 하고, 세 열을 다음과 같이 둡니다. $s$는 글자가 모두 $1$인 열, $t$는 $1, 1, 2, 1, 1, 1, \dots$처럼 셋째 글자만 $2$인 열, $u$는 $1, 1, 2, 2, 2, 2, \dots$처럼 셋째 글자부터 모두 $2$인 열입니다. $s$와 $t$도, $s$와 $u$도 셋째 글자에서 처음 갈라지므로 $d(s, t) = d(s, u) = \frac13$입니다. $s$와 $u$는 무한히 많은 자리에서 다르고 $s$와 $t$는 한 자리에서만 다르지만 거리는 같습니다. $t$와 $u$는 넷째 글자에서 갈라지므로 $d(t, u) = \frac14$이고, $\frac14 \le \max\left\{\frac13, \frac13\right\}$입니다.
:::

:::example[글자가 둘일 때 조밀한 수열의 처음 여덟 항]
$N = 2$이면 $c^{(1)}, \dots, c^{(8)}$의 처음 네 글자는 차례로 다음과 같습니다.
$$
\begin{gathered}
1111,\ 2111,\ 1211,\ 2211, \\
1121,\ 2121,\ 1221,\ 2221
\end{gathered}
$$
다섯째 글자부터는 모두 $1$입니다. 예를 들어 $i = 7$이면 $6 = 2 \cdot 3 + 0$, $3 = 2 \cdot 1 + 1$, $1 = 2 \cdot 0 + 1$이므로 나머지가 $0, 1, 1, 0, 0, \dots$이고 글자는 $1, 2, 2, 1, 1, \dots$입니다. 이 여덟 항만으로 길이 $3$인 낱말 여덟 개가 모두 한 번씩 나옵니다.
:::

:::counterexample[글자가 무한히 많을 때]
글자의 집합을 $\mathbb{N}$으로 바꾸어 $\mathbb{N}^{\mathbb{N}}$에 같은 거리를 주면 콤팩트가 아닙니다. 첫 글자가 $j$인 열 전체의 집합을 $V_j$라 하면, $V_j$들은 열린집합이고 $\mathbb{N}^{\mathbb{N}}$을 덮습니다. 그런데 $V_j$들은 서로소이고 공집합이 아니므로 유한 개만으로는 덮을 수 없습니다. 증명에서 $[w]$가 유한 개의 집합 $[w1], \dots, [wN]$의 합집합이라는 것을 쓴 대목이 여기서 깨집니다.
:::

## 확인 질문

:::check[같은 조각에 든 두 열]
$N = 3$이고 $s$와 $t$가 모두 $[(2, 1, 3)]$의 원소이면 $d(s, t)$는 얼마보다 클 수 없을까요? 그 값이 실제로 나올까요?

---

처음 세 글자가 같으므로 (2)에 의해 $d(s, t) \le \frac14$입니다. 넷째 글자에서 갈라지는 두 열, 예를 들어 $2, 1, 3$ 뒤에 $1$만 이어지는 열과 $2$만 이어지는 열의 거리는 정확히 $\frac14$입니다.
:::

:::check[글자 하나가 무한히 자주 나오는 열의 집합]
$N = 2$일 때, 글자 $2$가 무한히 많은 자리에 나오는 열 전체의 집합 $A$는 $E$에서 열린집합일까요? 조밀할까요?

---

열린집합이 아니고 조밀합니다. $s \in A$이고 $n$이 자연수이면 $[(s_1, \dots, s_n)]$에는 $n$번째 뒤의 글자가 모두 $1$인 열이 들어 있고, 이 열은 $A$에 속하지 않습니다. (3)에 의해 $A$는 열린집합이 아닙니다. 한편 어떤 낱말 $w$에 대해서도 $w$ 뒤에 $2$만 이어지는 열은 $[w] \cap A$의 원소이므로, 공집합이 아닌 모든 열린집합이 $A$와 만납니다.
:::
