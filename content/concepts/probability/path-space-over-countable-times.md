---
title: 가산 시각의 경로 공간과 그 확률
title_en: Path Space over Countably Many Times and Its Probabilities
aliases: [경로 공간, 가산 시각의 경로 공간, 일관된 족, 콜모고로프 확장의 가산 상태 판, path space, consistent family, projective family, Kolmogorov extension for countable state spaces]
kind: theorem
field: probability
msc: ["60A10", "28A35", "60G05"]
level: undergrad
summary: "시각과 상태가 가산일 때 유한한 시각마다 준 확률들이 서로 맞기만 하면, 모든 시각을 함께 담은 경로 전체의 공간에 그 확률들을 되살리는 확률이 정확히 하나 있다는 것을 무한 열의 공간으로 옮겨 증명한다. 일관된지 확인하는 방법과 시각을 줄이거나 옮길 때 확률이 어떻게 되는지도 보인다."
requires: [probability-on-infinite-sequences, set-algebra-probability, set-algebra-probability-from-a-measure-space, null-sets-for-a-set-algebra, discrete-probability-space, sum-of-nonnegative-terms-over-a-set, countably-infinite-set, operations-on-countable-sets, pairing-of-natural-numbers, mathematical-induction]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 2절 The Canonical Markov chain, Proposition 2.1 (p.130), Theorem 2.3 (p.131)"
    checked: original
    note: "출처는 가산집합 위의 전이행렬이 주어졌을 때, [0, 1) 의 르베그 측도에서 이진 숫자로 독립인 균등 확률변수의 열을 만들고(Proposition 2.1) 그것으로 만든 과정의 상으로 상태의 무한 열의 공간 위의 확률측도를 얻는다(Theorem 2.3). 유일성은 단조류 정리에서 나온다. 이 항목은 마르코프 연쇄만이 아니라 일관된 족 모두를 다루고, σ-대수가 아니라 유한 시각으로 정해지는 집합 전체의 집합대수 위에 확률을 둔다. 증명은 글자의 무한 열의 공간으로 옮기는 것이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "1.3.2절 Infinite sequence of coin tosses, Definition 1.3.3 앞 (p.4–6)"
    checked: original
    note: "출처는 동전을 끝없이 던진 결과 전체의 공간에서, 유한 번의 결과로 정해지는 집합 전체의 집합 F∞ 에 확률을 먼저 정하고, F∞ 를 품는 가장 작은 σ-대수로 넓히는 것은 카라테오도리의 확장 정리에 맡긴다. 이 항목의 집합대수는 상태가 둘이고 시각이 자연수일 때의 F∞ 에 해당하고, σ-대수로 넓히지 않는다. 예시 '끝없이 던지는 공정한 동전'은 이 예와 같은 공간에서 p = 1/2 로 둔 것이다. 반례 '유한 시각으로 정해지지 않는 집합'은 출처가 p.5 에서 앞면의 비율이 정해진 결과의 집합이 F∞ 에 들지 않는다고 말하는 것과 같은 발상이고, 집합은 다르다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "2.2절, Example 2.18 Infinite Tree (p.69–70)"
    checked: original
    note: "동전을 끝없이 던진 결과를 이진 전개로 [0, 1] 의 수에 대응시키고, 처음 n번의 결과가 정해진 사건의 확률을 1/2ⁿ 으로 둔다. 예시 '끝없이 던지는 공정한 동전'은 이 예와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간 $(\Omega, m)$은 [[discrete-probability-space|이산 확률공간]], 집합대수와 그 위의 확률은 [[set-algebra-probability|집합대수와 그 위의 확률]], 가산집합은 [[countably-infinite-set|가산 무한 집합]], $0$ 이상인 항의 합 $\sum_{x \in A}$는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다. 집합 $A$에서 $B$로의 함수 전체의 집합을 $B^A$로, 함수 $x$의 제한을 $x|_F$로 쓴다. $B^{\emptyset}$의 원소는 빈 함수 $\emptyset$ 하나이다.

**경로 공간.** $T$는 가산집합, $S$는 공집합이 아닌 가산집합이다. $T$의 원소를 **시각**, $S$의 원소를 **상태**, $S^T$의 원소를 **경로**라 하고, $S^T$를 시각이 $T$이고 상태가 $S$인 **경로 공간**(path space)이라 한다. $t \in T$에서 $X_t(x) = x(t)$로 정한 함수 $X_t : S^T \to S$를 시각 $t$의 **좌표**라 한다.

**유한 시각으로 정해지는 집합.** $F$가 $T$의 유한 부분집합이고 $W \subseteq S^F$일 때
$$
[W]_F = \{x \in S^T : x|_F \in W\}
$$
로 쓴다. $u \in S^F$이면 $[\{u\}]_F$를 $[u]$로 쓴다. 이런 집합 $[W]_F$를 **$F$로 정해지는 집합**이라 하고, $T$의 어떤 유한 부분집합으로 정해지는 집합 전체의 집합을 $\mathcal{C}_{T,S}$로 쓴다.

**일관된 족.** $T$의 유한 부분집합 $F$마다 함수 $\pi_F : S^F \to \mathbb{R}$가 정해져 있다고 하자. $(\pi_F)$가 **일관된 족**(consistent family)인 것은 정확히 다음 둘이 성립할 때이다.

- 모든 $F$에서 $(S^F, \pi_F)$는 이산 확률공간이다.
- $F \subseteq G$인 $T$의 모든 유한 부분집합 $F$, $G$와 모든 $u \in S^F$에서
  $$
  \pi_F(u) = \sum_{v \in S^G,\ v|_F = u} \pi_G(v)
  $$
  이다.

다음이 성립한다. 아래에서 $F$, $G$는 $T$의 유한 부분집합이다.

1. (유한 시각으로 정해지는 집합)
   - (i) $F \subseteq G$이고 $W \subseteq S^F$이면 $W' = \{v \in S^G : v|_F \in W\}$에 대하여 $[W]_F = [W']_G$이다. 또 $W = \{x|_F : x \in [W]_F\}$이다.
   - (ii) $S^T - [W]_F = [S^F - W]_F$, $[W]_F \cup [V]_F = [W \cup V]_F$, $[W]_F \cap [V]_F = [W \cap V]_F$이다. $\mathcal{C}_{T,S}$는 $S^T$ 위의 집합대수이다.
   - (iii) $S^F$는 공집합이 아닌 가산집합이고, $[W]_F$는 서로소인 집합 $[u]$($u \in W$)들의 합집합이다.
   - (iv) $T$의 모든 유한 부분집합 $F$에 단사함수 $c_F : S^F \to \mathbb{N}$을 한꺼번에 하나씩 대응시키는 함수가 있다.
2. (일관된 족이 정하는 확률) $(\pi_F)$가 일관된 족이면, $\mathcal{C}_{T,S}$ 위의 확률 $P$로서 모든 $F$와 $u \in S^F$에서 $P([u]) = \pi_F(u)$인 것이 정확히 하나 있다. 모든 $F$와 $W \subseteq S^F$에서
   $$
   P([W]_F) = \sum_{u \in W} \pi_F(u)
   $$
   이다. 이 $P$를 **$(\pi_F)$가 정하는 확률**이라 한다.
3. (일관됨의 확인)
   - (i) (시각 하나씩) 모든 $F$에서 $\pi_F : S^F \to \mathbb{R}$의 값이 $0$ 이상이고, $\pi_{\emptyset}(\emptyset) = 1$이며, $F$와 $t \in T - F$, $u \in S^F$가 무엇이든
     $$
     \pi_F(u) = \sum_{a \in S} \pi_{F \cup \{t\}}(u_{t,a})
     $$
     이면 $(\pi_F)$는 일관된 족이다. 여기서 $u_{t,a}$는 $F$에서 $u$와 같고 $t$에서 값이 $a$인 함수이다.
   - (ii) (늘어나는 유한집합) $T$의 유한 부분집합 $F_n$($n \ge 0$)이 $F_n \subseteq F_{n+1}$과 $\bigcup_{n \ge 0} F_n = T$를 만족하고, $(S^{F_n}, p_n)$이 이산 확률공간이며, 모든 $n \ge 0$과 $u \in S^{F_n}$에서 $p_n(u) = \sum_{v \in S^{F_{n+1}},\ v|_{F_n} = u} p_{n+1}(v)$라 하자. 그러면 모든 $n$에서 $\pi_{F_n} = p_n$인 일관된 족이 정확히 하나 있다.
   - (iii) (두 확률의 비교) $F_n$이 (ii)와 같고 $P$, $P'$이 $\mathcal{C}_{T,S}$ 위의 확률이며, 모든 $n$과 $u \in S^{F_n}$에서 $P([u]) = P'([u])$이면 $P = P'$이다.
4. (시각 바꾸기) $T'$이 가산집합이고 $\iota : T' \to T$가 단사라 하자. $\Phi(x) = x \circ \iota$로 $\Phi : S^T \to S^{T'}$을 정한다. $B \in \mathcal{C}_{T',S}$이면 $\Phi^{-1}(B) \in \mathcal{C}_{T,S}$이다. $P$가 일관된 족 $(\pi_F)$가 정하는 확률이면, $P'(B) = P(\Phi^{-1}(B))$로 정한 $P'$은 $\mathcal{C}_{T',S}$ 위의 확률이고, $T'$의 유한 부분집합 $F'$에서의 값이 $\pi'_{F'}(u) = \pi_{\iota(F')}(v)$($v$는 $v(\iota(t)) = u(t)$인 $S^{\iota(F')}$의 원소)인 일관된 족이 정하는 확률이다. $E'$이 $P'$-[[null-sets-for-a-set-algebra|영집합]]이면 $\Phi^{-1}(E')$은 $P$-영집합이다. 특히 $T' \subseteq T$이고 $\iota(t) = t$이면 $\Phi$는 경로를 $T'$으로 제한하는 함수이고 $\pi'_{F'} = \pi_{F'}$이다.
5. (거꾸로) $P$가 $\mathcal{C}_{T,S}$ 위의 확률이면 $\pi_F(u) = P([u])$로 정한 족은 일관된 족이고, $P$는 이 족이 정하는 확률이다.
6. (시각이 유한 개일 때) $T$가 유한집합이면 $\mathcal{C}_{T,S}$는 $S^T$의 부분집합 전체의 집합이고, 일관된 족 $(\pi_F)$가 정하는 확률은 이산 확률공간 $(S^T, \pi_T)$의 확률이다.
7. (무한 열과의 일치) $T = \mathbb{N}$이고 $S$가 $\{1, \dots, N\}$이거나 $\mathbb{N}$이라 하자. $\mathcal{C}_{\mathbb{N},S}$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 $\mathcal{C}_S$와 같다. $(\pi_F)$가 일관된 족이면 길이 $n$인 낱말 $u$에서의 값이 $\pi_{\{1, \dots, n\}}(u)$인 함수 $p$는 그 항목의 뜻으로 일관되고, $(\pi_F)$가 정하는 확률은 $p$가 정하는 확률이다.
:::

:::english
Discrete probability spaces $(\Omega, m)$ are as in the entry on discrete probability spaces, algebras of sets and probabilities on them as in the entry on algebras of sets and probabilities on them, countable sets as in the entry on countably infinite sets, and sums $\sum_{x \in A}$ of nonnegative terms as in the entry on sums of nonnegative terms over a set. The set of all functions from a set $A$ to $B$ is written $B^A$, and the restriction of a function $x$ is written $x|_F$. The only element of $B^{\emptyset}$ is the empty function $\emptyset$.

**Path space.** $T$ is a countable set and $S$ is a nonempty countable set. Elements of $T$ are called **times**, elements of $S$ **states**, and elements of $S^T$ **paths**; $S^T$ is called the **path space** with times $T$ and states $S$. For $t \in T$ the function $X_t : S^T \to S$, $X_t(x) = x(t)$, is called the **coordinate** at time $t$.

**Sets determined by finitely many times.** For a finite subset $F$ of $T$ and $W \subseteq S^F$ write
$$
[W]_F = \{x \in S^T : x|_F \in W\}.
$$
For $u \in S^F$ we write $[u]$ for $[\{u\}]_F$. Such a set $[W]_F$ is called a set **determined by $F$**, and the set of all sets determined by some finite subset of $T$ is written $\mathcal{C}_{T,S}$.

**Consistent families.** Let a function $\pi_F : S^F \to \mathbb{R}$ be given for every finite subset $F$ of $T$. $(\pi_F)$ is a **consistent family** if and only if the following two conditions hold.

- For every $F$, $(S^F, \pi_F)$ is a discrete probability space.
- For all finite subsets $F \subseteq G$ of $T$ and all $u \in S^F$,
  $$
  \pi_F(u) = \sum_{v \in S^G,\ v|_F = u} \pi_G(v).
  $$

The following hold. Below, $F$ and $G$ are finite subsets of $T$.

1. (Sets determined by finitely many times)
   - (i) If $F \subseteq G$ and $W \subseteq S^F$, then $[W]_F = [W']_G$ for $W' = \{v \in S^G : v|_F \in W\}$. Also $W = \{x|_F : x \in [W]_F\}$.
   - (ii) $S^T - [W]_F = [S^F - W]_F$, $[W]_F \cup [V]_F = [W \cup V]_F$ and $[W]_F \cap [V]_F = [W \cap V]_F$. $\mathcal{C}_{T,S}$ is an algebra of sets on $S^T$.
   - (iii) $S^F$ is a nonempty countable set, and $[W]_F$ is the union of the pairwise disjoint sets $[u]$ ($u \in W$).
   - (iv) There is a function assigning to all finite subsets $F$ of $T$ at once an injective function $c_F : S^F \to \mathbb{N}$.
2. (The probability determined by a consistent family) If $(\pi_F)$ is a consistent family, there is exactly one probability $P$ on $\mathcal{C}_{T,S}$ with $P([u]) = \pi_F(u)$ for all $F$ and $u \in S^F$. For all $F$ and $W \subseteq S^F$,
   $$
   P([W]_F) = \sum_{u \in W} \pi_F(u).
   $$
   This $P$ is called the **probability determined by $(\pi_F)$**.
3. (Checking consistency)
   - (i) (One time at a time) If for every $F$ the values of $\pi_F : S^F \to \mathbb{R}$ are at least $0$, $\pi_{\emptyset}(\emptyset) = 1$, and for all $F$, $t \in T - F$ and $u \in S^F$
     $$
     \pi_F(u) = \sum_{a \in S} \pi_{F \cup \{t\}}(u_{t,a}),
     $$
     then $(\pi_F)$ is a consistent family. Here $u_{t,a}$ is the function that agrees with $u$ on $F$ and has value $a$ at $t$.
   - (ii) (Increasing finite sets) Let finite subsets $F_n$ ($n \ge 0$) of $T$ satisfy $F_n \subseteq F_{n+1}$ and $\bigcup_{n \ge 0} F_n = T$, let $(S^{F_n}, p_n)$ be discrete probability spaces, and let $p_n(u) = \sum_{v \in S^{F_{n+1}},\ v|_{F_n} = u} p_{n+1}(v)$ for all $n \ge 0$ and $u \in S^{F_n}$. Then there is exactly one consistent family with $\pi_{F_n} = p_n$ for all $n$.
   - (iii) (Comparing two probabilities) Let $F_n$ be as in (ii) and let $P$, $P'$ be probabilities on $\mathcal{C}_{T,S}$. If $P([u]) = P'([u])$ for all $n$ and $u \in S^{F_n}$, then $P = P'$.
4. (Changing the times) Let $T'$ be a countable set and $\iota : T' \to T$ injective. Define $\Phi : S^T \to S^{T'}$ by $\Phi(x) = x \circ \iota$. If $B \in \mathcal{C}_{T',S}$, then $\Phi^{-1}(B) \in \mathcal{C}_{T,S}$. If $P$ is the probability determined by a consistent family $(\pi_F)$, then $P'(B) = P(\Phi^{-1}(B))$ defines a probability $P'$ on $\mathcal{C}_{T',S}$, namely the one determined by the consistent family whose value at a finite subset $F'$ of $T'$ is $\pi'_{F'}(u) = \pi_{\iota(F')}(v)$ ($v$ is the element of $S^{\iota(F')}$ with $v(\iota(t)) = u(t)$). If $E'$ is a $P'$-null set, then $\Phi^{-1}(E')$ is a $P$-null set. In particular, if $T' \subseteq T$ and $\iota(t) = t$, then $\Phi$ is the function restricting paths to $T'$ and $\pi'_{F'} = \pi_{F'}$.
5. (Converse) If $P$ is a probability on $\mathcal{C}_{T,S}$, then the family $\pi_F(u) = P([u])$ is consistent and $P$ is the probability it determines.
6. (Finitely many times) If $T$ is finite, then $\mathcal{C}_{T,S}$ is the set of all subsets of $S^T$, and the probability determined by a consistent family $(\pi_F)$ is the probability of the discrete probability space $(S^T, \pi_T)$.
7. (Agreement with infinite sequences) Let $T = \mathbb{N}$ and let $S$ be $\{1, \dots, N\}$ or $\mathbb{N}$. Then $\mathcal{C}_{\mathbb{N},S}$ equals the $\mathcal{C}_S$ of the entry on probabilities on the space of infinite sequences. If $(\pi_F)$ is a consistent family, the function $p$ whose value at a word $u$ of length $n$ is $\pi_{\{1, \dots, n\}}(u)$ is consistent in the sense of that entry, and the probability determined by $(\pi_F)$ is the one determined by $p$.
:::

## 직관

동전을 끝없이 던지면 "언젠가 앞면이 나온다"고 말하고 싶습니다. 이 말은 몇 번째에 앞면이 나오는지 정해 두지 않았으므로, 열 번 던지는 확률공간에도 백 번 던지는 확률공간에도 들어 있지 않습니다. 던진 결과를 처음부터 끝까지 담은 경로가 하나의 원소가 되는 공간이 필요합니다.

그런데 실제로 아는 확률은 유한한 시각에 관한 것뿐입니다. 셋째와 일곱째가 모두 앞면일 확률은 $\tfrac{1}{4}$이라고 말할 수 있지만, 경로 하나하나에 확률을 나누어 주려 하면 모두 $0$이 되어 버립니다. 그래서 유한한 시각만 보면 드는지 정해지는 집합에만 확률을 주고 시작합니다. 여러 역에서 본 기차의 기록을 모으는 일과 비슷합니다. 두 역의 기록이 겹치는 부분에서 서로 맞기만 하면, 기록을 모두 이은 하나의 시간표가 있다고 믿을 수 있습니다. (2)는 서로 맞는 유한한 기록들이 정말로 하나의 확률로 이어진다고 말합니다.

어려운 곳은 가산 가법성입니다. 유한한 시각만 보는 집합들을 끝없이 합쳐 다시 그런 집합이 되었을 때 확률도 맞게 더해져야 합니다. 이것은 글자의 무한 열에서 이미 증명한 일이므로, 시각과 상태에 번호를 붙여 그곳으로 옮기면 됩니다.

## 증명

:::idea
시각을 $t_1, t_2, \dots$로 늘어놓고 상태를 자연수로 바꾸면 경로는 글자의 무한 열이 된다. 일관된 족은 낱말 위의 일관된 함수가 되고, 무한 열의 공간에서 얻은 확률을 되돌려 놓는다. 유한 시각으로 정해지는 집합은 모두 처음 몇 시각으로도 정해지므로 번호를 붙인 방법은 결과에 남지 않는다.
:::

:::hint
(2)의 존재에서 $T$가 무한이면 전단사 $e : \mathbb{N} \to T$를 잡고 $F_n = \{e(1), \dots, e(n)\}$에 대한 $\pi_{F_n}$만 본다.
:::

:::hint
(3)의 (ii)에서 $F$에 대한 값은 $F \subseteq F_n$인 가장 작은 $n$의 $p_n$을 더해 정하고, 더 큰 $n$으로 더해도 같은지 본다.
:::

:::proof
집합 위의 $0$ 이상인 항의 합의 성질은 "합의 (n)"으로([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]), [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 성질은 "무한 열의 (n)"으로 인용한다. $S$에서 원소 $s_0$을 하나 정해 둔다. $u \in S^F$에 대하여 $F$ 밖에서 값이 $s_0$인 경로는 $F$로 제한하면 $u$이므로, 제한 함수 $S^T \to S^F$는 전사이다(∗).

**(1)** (i) $(x|_G)|_F = x|_F$이므로 $x|_F \in W$인 것은 정확히 $x|_G \in W'$일 때이다. 둘째 문장은 (∗)이다. (ii) 세 등식은 정의에서 바로 나온다. $S^T = [S^{\emptyset}]_{\emptyset}$은 $\mathcal{C}_{T,S}$의 원소이고, 여집합은 첫 등식으로 $\mathcal{C}_{T,S}$에 든다. $[W]_F$와 $[V]_G$는 (i)에 의해 둘 다 $F \cup G$로 정해지므로 합집합도 $\mathcal{C}_{T,S}$의 원소이다. (iii) 경로 $x$는 $u = x|_F$인 $[u]$ 하나에만 든다. $S^F$는 $S \ne \emptyset$이므로 공집합이 아니고, 가산이라는 것은 (iv)와 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (ii)에서 나온다.

(iv) 가산집합은 유한집합이거나 $\mathbb{N}$과의 전단사가 있으므로 단사함수 $a : S \to \mathbb{N}$과 $b : T \to \mathbb{N}$이 있다. 이 둘을 정해 둔다. 자연수 $k$, $l$에 대하여 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)에 의해 $\kappa_1(z) = k$, $\kappa_2(z) = l$인 자연수 $z$가 정확히 하나 있고, 이것을 $\langle k, l \rangle$로 쓰자. $F$의 원소를 $b$의 값이 커지는 차례로 $t_1, \dots, t_n$이라 하고, $u \in S^F$에 대하여 $z_0 = 1$, $z_k = \langle z_{k-1}, a(u(t_k)) \rangle$($1 \le k \le n$), $c_F(u) = z_n$으로 정한다. $z_k$는 $z_{k-1}$과 $a(u(t_k))$를 정하므로, $c_F(u) = c_F(u')$이면 $k = n, n - 1, \dots, 1$의 차례로 $u(t_k) = u'(t_k)$이고 $u = u'$이다. $F = \emptyset$이면 $c_F$의 값은 $1$이다.

**(2)** *하나뿐이다.* $P$가 $\mathcal{C}_{T,S}$ 위의 확률이고 모든 $u$에서 $P([u]) = \pi_F(u)$라 하자. (1)의 (iii)에 의해 $[W]_F$는 가산 개의 서로소인 $[u]$의 합집합이다. $W$가 유한집합이면 유한 가법성([[set-algebra-probability|집합대수와 그 위의 확률]]의 (2)의 (ii)), 가산 무한이면 전단사 $\mathbb{N} \to W$로 늘어놓은 뒤 (SP2)와 합의 (10)의 (iv)에 의해 $P([W]_F) = \sum_{u \in W} \pi_F(u)$이다. $\mathcal{C}_{T,S}$의 원소는 모두 $[W]_F$의 꼴이므로 $P$는 하나로 정해진다.

*$T$가 유한집합일 때의 존재.* $E \subseteq S^T$이면 $E = [E]_T$이므로 $\mathcal{C}_{T,S} = \mathscr{P}(S^T)$이다. $P$를 이산 확률공간 $(S^T, \pi_T)$의 확률이라 하면 [[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (5)에 의해 $\mathcal{C}_{T,S}$ 위의 확률이다. $u \in S^F$이면 $P([u]) = \sum_{v \in S^T,\ v|_F = u} \pi_T(v) = \pi_F(u)$이다. (6)도 이것으로 증명되었다.

*$T$가 무한집합일 때의 존재.* 전단사 $e : \mathbb{N} \to T$와, $\{1, \dots, N\}$이거나 $\mathbb{N}$인 집합 $S_0$으로의 전단사 $\sigma : S \to S_0$을 잡고 $F_n = \{e(1), \dots, e(n)\}$으로 둔다($F_0 = \emptyset$). $i$번째 글자가 $\sigma(x(e(i)))$인 열을 $\Theta(x)$라 하면 $\Theta : S^T \to S_0^{\mathbb{N}}$은 전단사이다. $S_0$의 글자로 된 길이 $n$인 낱말 $w$에 $u_w(e(i)) = \sigma^{-1}(w_i)$인 $u_w \in S^{F_n}$을 대응시키면 길이 $n$인 낱말 전체에서 $S^{F_n}$으로의 전단사이고
$$
\Theta^{-1}([w]) = [u_w]
$$
이다. $p(w) = \pi_{F_n}(u_w)$로 정하자. 값은 $0$ 이상 $1$ 이하이다. $(S^{\emptyset}, \pi_{\emptyset})$은 원소가 하나인 이산 확률공간이므로 빈 낱말에서의 값은 $1$이다. $S^{F_{n+1}}$의 원소 $v$로서 $v|_{F_n} = u_w$인 것은 정확히 $u_{wa}$($a \in S_0$)들이므로 합의 (7)과 일관성에 의해 $p(w) = \sum_{a \in S_0} p(wa)$이다. 따라서 $p$는 무한 열의 뜻으로 일관되고, 무한 열의 (2)의 (ii)에 의해 $\mathcal{C}_{S_0}$ 위의 확률 $\mu$로서 모든 $w$에서 $\mu([w]) = p(w)$인 것이 있다.

$V$가 길이 $n$인 낱말의 집합이면 $\Theta^{-1}([V]_n) = [\{u_w : w \in V\}]_{F_n}$이다. 거꾸로 $F$가 유한집합이면 $F \subseteq F_n$인 $n$이 있으므로 (1)의 (i)에 의해 $\mathcal{C}_{T,S}$의 모든 원소가 이 꼴이다. 그러므로 $A$에 $\Theta^{-1}(A)$를 대응시키는 함수는 $\mathcal{C}_{S_0}$에서 $\mathcal{C}_{T,S}$로의 전단사이고, 합집합과 서로소임을 지키며 전체를 전체로 보낸다. 따라서 $P(\Theta^{-1}(A)) = \mu(A)$로 정한 $P$는 $\mathcal{C}_{T,S}$ 위의 확률이다. $u \in S^F$이고 $F \subseteq F_n$이면 무한 열의 (2)의 (ii)와 합의 (7), 일관성에 의해
$$
P([u]) = \sum_{v \in S^{F_n},\ v|_F = u} \pi_{F_n}(v) = \pi_F(u)
$$
이다.

**(3)** (i) $F \subseteq G$에 대한 둘째 조건의 등식을 $|G - F|$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $G = F$이면 양쪽이 같다. $t \in G - F$이고 $G' = G - \{t\}$에서 등식이 성립한다고 하자. $v|_F = u$인 $v \in S^G$를 $w = v|_{G'}$에 따라 나누면 합의 (8)과 가정에 의해
$$
\begin{aligned}
&\sum_{v \in S^G,\ v|_F = u} \pi_G(v) \\
&\quad = \sum_{w \in S^{G'},\ w|_F = u}\ \sum_{a \in S} \pi_G(w_{t,a}) \\
&\quad = \sum_{w \in S^{G'},\ w|_F = u} \pi_{G'}(w) = \pi_F(u)
\end{aligned}
$$
이다. $F = \emptyset$으로 두면 $\sum_{v \in S^G} \pi_G(v) = \pi_{\emptyset}(\emptyset) = 1$이고 $S^G$는 가산이므로 $(S^G, \pi_G)$는 이산 확률공간이다.

(ii) $n \le m$이면 모든 $u \in S^{F_n}$에서 $p_n(u) = \sum_{v \in S^{F_m},\ v|_{F_n} = u} p_m(v)$이다. $m$에 대한 귀납법으로 (i)에서처럼 $v|_{F_m}$에 따라 나누면 된다. $F$가 유한집합이면 $F \subseteq F_n$인 $n$이 있다. $F$의 원소마다 그것을 담는 $F_n$이 있고, $F_n$들이 늘어나기 때문이다. 그런 $n$과 $u \in S^F$에 대하여
$$
q_n(u) = \sum_{v \in S^{F_n},\ v|_F = u} p_n(v)
$$
로 두면, $m \ge n$일 때 $q_m(u)$를 $v|_{F_n}$에 따라 나눈 합(합의 (8))은 $q_n(u)$이다. 따라서 $F \subseteq F_n$인 가장 작은 $n$으로 $\pi_F = q_n$이라 정하면, $F \subseteq F_m$인 모든 $m$에서 $\pi_F = q_m$이다. 특히 $\pi_{F_n} = p_n$이다. $\sum_{u \in S^F} \pi_F(u) = \sum_{v \in S^{F_n}} p_n(v) = 1$이고, $F \subseteq G \subseteq F_n$이면 $v|_F = u$인 $v \in S^{F_n}$을 $v|_G$에 따라 나누어 둘째 조건을 얻는다. 일관된 족이면 $\pi_F$는 $\pi_{F_n}$으로 정해지므로 하나뿐이다.

(iii) 유한집합은 어떤 $F_n$의 부분집합이므로 $\mathcal{C}_{T,S}$의 원소는 (1)의 (i)에 의해 모두 어떤 $n$에 대한 $[W]_{F_n}$의 꼴이다. (2)의 유일성의 증명에서처럼 $P([W]_{F_n}) = \sum_{u \in W} P([u]) = P'([W]_{F_n})$이다.

**(5)** $u \in S^F$이고 $F \subseteq G$이면 $[u] = [\{v \in S^G : v|_F = u\}]_G$이고, (2)의 유일성의 증명에서처럼 $P([u]) = \sum_{v \in S^G,\ v|_F = u} P([v])$이다. $F = \emptyset$이면 $\sum_{v \in S^G} P([v]) = P(S^T) = 1$이다. 따라서 $(\pi_F)$는 일관된 족이고, (2)의 유일성에 의해 $P$는 이 족이 정하는 확률이다.

**(4)** $F'$이 $T'$의 유한 부분집합이고 $u \in S^{F'}$에 대응하는 진술의 $v$를 $\hat{u}$으로 쓰면, $\Phi(x)|_{F'} = u$인 것은 정확히 $x|_{\iota(F')} = \hat{u}$일 때이다. 따라서 $\Phi^{-1}([W]_{F'}) = [\{\hat{u} : u \in W\}]_{\iota(F')}$은 $\mathcal{C}_{T,S}$의 원소이다. $\Phi^{-1}$은 합집합과 서로소임을 지키고 $\Phi^{-1}(S^{T'}) = S^T$이므로 $P'$은 확률이고, $P'([u]) = \pi_{\iota(F')}(\hat{u})$이다. 이 값들이 일관된 족이고 $P'$을 정한다는 것은 (5)에서 나온다. $(B_n)$이 $E'$의 $P'$-영 덮개열이면 $\sum_{n=1}^{\infty} P(\Phi^{-1}(B_n)) = \sum_{n=1}^{\infty} P'(B_n) < \infty$이고, $x \in \Phi^{-1}(E')$이면 $\Phi(x)$가 끝없이 많은 $B_n$에 들므로 $(\Phi^{-1}(B_n))$은 $\Phi^{-1}(E')$의 $P$-영 덮개열이다. 끝 문장은 $\iota(F') = F'$이고 $\hat{u} = u$이기 때문이다.

**(7)** 유한집합 $F \subseteq \mathbb{N}$은 어떤 $\{1, \dots, n\}$의 부분집합이고, 길이 $n$인 낱말은 $S^{\{1, \dots, n\}}$의 원소이므로 $\mathcal{C}_{\mathbb{N},S}$는 앞 $n$자리로 정해지는 집합 전체의 집합이다. $p$가 일관된다는 것은 $F = \{1, \dots, n\}$, $G = \{1, \dots, n + 1\}$에 대한 일관성이다. $(\pi_F)$가 정하는 확률 $P$는 모든 낱말 $u$에서 $P([u]) = p(u)$이므로 무한 열의 (2)의 (ii)의 유일성에 의해 $p$가 정하는 확률이다.
:::

## 예시와 반례

:::example[끝없이 던지는 공정한 동전]
$T = \mathbb{N}$, $S = \{0, 1\}$이고 $1$을 앞면이라 합시다. 모든 유한한 $F$와 $u \in S^F$에서 $\pi_F(u) = (\tfrac{1}{2})^{|F|}$으로 둡니다. $t \notin F$이면 $(\tfrac{1}{2})^{|F|+1} + (\tfrac{1}{2})^{|F|+1} = (\tfrac{1}{2})^{|F|}$이므로 (3)의 (i)에 의해 일관된 족입니다. (2)가 주는 확률에서 셋째와 일곱째가 모두 앞면일 확률은 $\tfrac{1}{4}$이고, 처음 열 번 안에 앞면이 나올 확률은 $1 - (\tfrac{1}{2})^{10} = \tfrac{1023}{1024}$입니다.
:::

:::example[시각이 유리수인 경우]
시각이 하나 다음에 하나씩 이어지지 않아도 됩니다. $T$가 $0$ 이상인 유리수 전체이고 $S = \{0, 1\}$일 때에도 $\pi_F(u) = (\tfrac{1}{2})^{|F|}$은 일관된 족이고, (2)에 의해 유리수 시각마다 동전을 하나씩 놓은 확률이 있습니다. 시각 $0$ 다음의 시각은 없지만, 증명은 유리수에 번호를 붙이기만 하면 됩니다. 번호를 붙이는 차례를 바꾸어도 (2)의 유일성에 의해 같은 확률이 나옵니다.
:::

:::counterexample[서로 맞지 않는 두 기록]
$T = \{1, 2\}$, $S = \{0, 1\}$이고 $\pi_{\{1\}}$은 두 상태에 $\tfrac{1}{2}$씩 주며 $\pi_{\{1,2\}}$는 $(1, 0)$과 $(1, 1)$에 $\tfrac{1}{2}$씩, 나머지에 $0$을 준다고 합시다. 저마다는 확률이지만, 시각 $1$의 상태가 $1$일 확률이 앞에서는 $\tfrac{1}{2}$, 뒤에서는 $1$입니다. 두 값을 모두 되살리는 $\mathcal{C}_{T,S}$ 위의 확률은 없습니다. 시각 $1$의 상태가 $1$인 경로는 $(1, 0)$과 $(1, 1)$이므로, 두 시각의 확률이 맞으면 유한 가법성에 의해 그 확률은 $1$이어야 하기 때문입니다.
:::

:::counterexample[유한 시각으로 정해지지 않는 집합]
$T = \mathbb{N}$, $S = \{0, 1\}$에서 $1$이 한 번이라도 나오는 경로 전체의 집합 $E$는 $\mathcal{C}_{T,S}$에 들지 않습니다. $E = [W]_F$라 하면, 값이 모두 $0$인 경로 $x$와 $F$에서 $0$이고 $F$ 밖의 한 시각에서 $1$인 경로 $y$는 $F$로 제한하면 같습니다. 그런데 $y \in E$이고 $x \notin E$이므로 어긋납니다. $E$는 $\mathcal{C}_{T,S}$의 원소인 "처음 $n$번 안에 $1$이 나온다"들의 합집합입니다.
:::

## 확인 질문

:::check[(2)의 확률에서 경로 하나로 된 집합 $\{x\}$의 확률은 무엇인가? $T = \mathbb{N}$이고 $S$의 원소가 둘 이상이라 하자.]
$\{x\}$는 유한한 시각으로 정해지지 않으므로 $\mathcal{C}_{T,S}$의 원소가 아니고, (2)는 이 집합에 수를 주지 않습니다. 유한한 $F$를 어떻게 잡아도 $F$에서 $x$와 같고 다른 시각에서 다른 경로가 있기 때문입니다. 확률을 말할 수 있는 것은 $\{x\}$를 담는 집합 $[x|_F]$들입니다.
:::

:::check[시각이 $T = \emptyset$이면 무엇이 남는가?]
경로는 빈 함수 하나이고, 일관된 족은 $\pi_{\emptyset}(\emptyset) = 1$ 하나입니다. $\mathcal{C}_{T,S}$는 공집합과 전체로 이루어지며 확률은 $0$과 $1$입니다. (6)의 가장 작은 경우입니다.
:::
