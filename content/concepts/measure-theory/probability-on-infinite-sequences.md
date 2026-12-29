---
title: 무한 열의 공간 위의 확률
title_en: Probabilities on the Space of Infinite Sequences
aliases: [기둥집합, 기둥집합 위의 확률, 앞 n 자리로 정해지는 집합, 앞 n 자리의 함수, 일관된 함수, 낱말 위의 일관성, cylinder set, consistent function on words, probability on infinite sequences, extension theorem for cylinder sets]
kind: theorem
field: measure-theory
msc: ["28A35", "60A10", "37B10"]
level: undergrad
summary: "글자가 유한 개이거나 자연수 전체일 때, 처음 몇 글자만으로 정해지는 무한 열의 집합 전체가 집합대수이고, 낱말마다 준 0 이상 1 이하의 수가 한 글자를 이어 붙인 낱말들의 합과 맞으면 그 수를 기둥집합의 확률로 하는 확률이 정확히 하나 있다는 것을 선택 공리 없이 증명한다. 처음 몇 글자의 함수와 단순함수의 차이도 다룬다."
requires: [set-algebra-probability, simple-functions-on-a-set-algebra, sum-of-nonnegative-terms-over-a-set, sum-over-a-finite-set, series-in-extended-nonnegative-reals, extended-nonnegative-reals, space-of-infinite-sequences-of-letters, number-of-functions, finite-set, subset-of-finite-set, sequence, sequence-of-sets, function, sigma-algebra, well-ordering-principle, recursion-theorem, mathematical-induction, maximum-of-finite-set, power-of-a-real-number, limit-of-sequence, order-properties-of-reals, real-number-arithmetic, injective-surjective-bijective]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: 4.3절 Bernoulli shifts, 식 (7) (p.16), Exercise 4.2 (p.17)
    checked: original
    note: "출처는 글자가 유한 개(2개 이상)인 무한 열의 공간에서, 유한 개의 자리의 글자를 정한 집합을 cylinder 라 하고 그 값이 글자의 확률의 곱인 보렐 확률측도를 베르누이 측도라 한다. 이 측도가 잘 정의된다는 것은 연습문제 4.2 로 남긴다. 이 항목은 보렐 집합 전체가 아니라 처음 몇 글자로 정해지는 집합 위에서만 확률을 정하고, 글자가 ℕ 전체인 경우와 곱이 아닌 일관된 함수까지 다룬다. 증명은 이 사이트가 썼다."
  - ref: mathlib4-ergodic-theory
    loc: "IsCompactSystem (Topology/Compactness/CompactSystem.lean:50), nonempty_iInter (:64), IsCompactSystem.pi (:317); addContent_iUnion_eq_sum_of_tendsto_zero (MeasureTheory/Measure/AddContent.lean:594); isSetAlgebra_measurableCylinders (MeasureTheory/Constructions/ProjectiveFamilyContent.lean:50), projectiveFamilyContent (:115); piContent_tendsto_zero (Probability/ProductMeasure.lean:265)"
    checked: original
    note: "출처의 IsCompactSystem 은 그 집합족의 집합열의 교집합이 비면 앞의 유한 개의 교집합이 이미 비는 집합족이고, IsCompactSystem.pi 는 이런 집합족의 곱에서 온 상자들도 그렇다는 것이다. (2)의 증명에서 자리마다 글자를 유한 개로 묶어 교집합의 점을 찾는 것은 같은 생각이다. 출처의 증명은 자리 하나에서 이미 빈 교집합을 찾고, 이 항목은 점을 한 글자씩 가장 작은 글자로 만든다. (2)의 증명이 집합대수와 그 위의 확률의 (4)로 넘어가는 것은 addContent_iUnion_eq_sum_of_tendsto_zero 에 해당한다. isSetAlgebra_measurableCylinders 는 유한 개의 좌표로 정해지는 가측인 기둥집합들이 집합대수를 이룬다는 것으로 (1)의 (iii)에, projectiveFamilyContent 는 서로 맞는 유한 차원 측도들이 그 위의 유한 가법적 함수를 정한다는 것으로 (2)에 해당한다. piContent_tendsto_zero 는 확률측도들의 곱에서, 감소하고 교집합이 공집합인 기둥집합의 열의 값이 0 으로 간다는 정리이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 B, 식 (B.6)–(B.8) (p.221), Lemma B.4 와 Exercise B.5, 식 (B.16)–(B.19) (p.222)"
    checked: original
    note: "글자가 유한 개일 때 출처의 식 (B.19)는 빈 낱말에서 1 이고 p(σ) = Σ p(σa) 인 함수 p 로, 이 항목의 일관된 함수와 같다. 그런 p 가 무한 열의 공간 위의 확률측도 하나를 정한다는 것을 Kolmogorov 의 확장 보조정리(Lemma B.4)를 써서 보이는 것이 Exercise B.5 이고, (2)의 (ii)가 이것에 해당한다. 출처는 Lemma B.4 의 증명에서 기둥집합들의 집합대수 위의 가산 가법성을 어려운 부분이라 하고 생략한다. 이 항목은 σ-대수로 넓히지 않고 집합대수 위의 가산 가법성을 증명하며, 글자가 ℕ 전체인 경우도 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수, 확률, 집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 단순함수와 그 적분은 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이다. $[0, \infty]$는 [[extended-nonnegative-reals|0 이상인 확장된 실수]]의 것이고, 집합 $A$ 위의 $0$ 이상인 항의 합 $\sum_{x \in A}$는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다. $A$는 무한집합이어도 된다. 길이 $n$인 열은 [[number-of-functions|함수의 개수]]의 진술의 것이다.

$S$는 자연수 $N$에 대한 $\{1, \dots, N\}$이거나 $\mathbb{N}$이다. $S$의 원소를 **글자**라 한다.

**무한 열과 낱말.** $S^{\mathbb{N}}$은 $\mathbb{N}$에서 $S$로의 함수, 곧 글자의 무한 열 $x = (x_1, x_2, x_3, \dots)$ 전체의 집합이다. $0$ 이상인 정수 $n$에 대하여 글자의 길이 $n$인 열 $u = u_1 u_2 \cdots u_n$을 길이 $n$인 **낱말**이라 하고, 길이 $n$인 낱말 전체의 집합을 $S^n$으로 쓴다. $S^0$의 원소는 **빈 낱말** 하나뿐이다. 모든 길이의 낱말 전체의 집합을 $S^*$로 쓴다. 낱말 $u$ 뒤에 낱말 $v$를 이은 낱말을 $uv$로, 글자 $a$를 붙인 낱말을 $ua$로 쓴다. 낱말 $v$가 $u$로 **시작한다**는 것은 정확히 $v = uu'$인 낱말 $u'$이 있을 때이다.

**기둥집합.** $n \ge 0$이고 $W \subseteq S^n$일 때
$$
[W]_n = \{x \in S^{\mathbb{N}} : (x_1, \dots, x_n) \in W\}
$$
으로 둔다. $u \in S^n$이면 $[\{u\}]_n$, 곧 $u$로 시작하는 열 전체의 집합을 $[u]$로 쓰고 $u$의 **기둥집합**(cylinder)이라 한다. $S = \{1, \dots, N\}$이면 이 낱말과 $[u]$는 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]의 것과 같다.

**앞 $n$자리로 정해지는 집합과 함수.** $A \subseteq S^{\mathbb{N}}$이 **앞 $n$자리로 정해진다**는 것은 정확히, $x \in A$이고 $y \in S^{\mathbb{N}}$이며 $1 \le i \le n$인 모든 $i$에서 $y_i = x_i$이면 언제나 $y \in A$일 때이다. 함수 $f : S^{\mathbb{N}} \to \mathbb{R}$가 **앞 $n$자리의 함수**라는 것은 정확히, $1 \le i \le n$인 모든 $i$에서 $x_i = y_i$이면 언제나 $f(x) = f(y)$일 때이다. $0$ 이상인 어떤 정수 $n$에 대하여 앞 $n$자리로 정해지는 $S^{\mathbb{N}}$의 부분집합 전체의 집합을 $\mathcal{C}_S$로 쓴다.

**일관된 함수.** 함수 $p : S^* \to \mathbb{R}$의 값이 모두 $0$ 이상 $1$ 이하이고, 빈 낱말에서의 값이 $1$이며, 모든 낱말 $u$에서
$$
p(u) = \sum_{a \in S} p(ua)
$$
일 때 $p$가 **일관된다**(consistent)고 한다.

다음이 성립한다.

1. (앞 $n$자리로 정해지는 집합) $n$, $m$은 $0$ 이상인 정수이다.
   - (i) $A \subseteq S^{\mathbb{N}}$이 앞 $n$자리로 정해지는 것은 정확히 $A = [W]_n$인 $W \subseteq S^n$이 있을 때이다. 이때 $W$는 $\{(x_1, \dots, x_n) : x \in A\}$ 하나뿐이다. $[W]_n = \emptyset$인 것은 정확히 $W = \emptyset$일 때이다. 특히 모든 $[u]$는 공집합이 아니다.
   - (ii) $n \le m$이고 $W \subseteq S^n$이면, $W$의 어떤 원소로 시작하는 길이 $m$인 낱말 전체의 집합 $W'$에 대하여 $[W]_n = [W']_m$이다. 따라서 앞 $n$자리로 정해지는 집합은 앞 $m$자리로도 정해진다. 앞 $0$자리로 정해지는 집합은 $\emptyset$과 $S^{\mathbb{N}}$뿐이다.
   - (iii) $W, V \subseteq S^n$이면 $S^{\mathbb{N}} - [W]_n = [S^n - W]_n$, $[W]_n \cup [V]_n = [W \cup V]_n$, $[W]_n \cap [V]_n = [W \cap V]_n$이다. $\mathcal{C}_S$는 $S^{\mathbb{N}}$ 위의 집합대수이고 모든 $[u]$를 원소로 갖는다.
   - (iv) $u \in S^n$, $v \in S^m$이고 $n \le m$이면, $v$가 $u$로 시작할 때 $[v] \subseteq [u]$이고 그렇지 않을 때 $[u] \cap [v] = \emptyset$이다. $W \subseteq S^n$이면 $[W]_n$은 서로소인 집합 $[u]$($u \in W$)들의 합집합이다. 특히 $S^{\mathbb{N}}$은 $[u]$($u \in S^n$)들의 서로소인 합집합이고, $[u]$는 $[ua]$($a \in S$)들의 서로소인 합집합이다.
   - (v) $S = \{1\}$이면 $S^{\mathbb{N}}$의 원소는 하나뿐이고 $\mathcal{C}_S = \{\emptyset, S^{\mathbb{N}}\}$이다. $S \ne \{1\}$이면 $\mathcal{C}_S$는 [[sigma-algebra|σ-대수]]가 아니다.
2. (일관된 함수가 정하는 확률) $p$가 일관된 함수라 하자.
   - (i) $u \in S^n$이고 $n \le m$이면 $p(u)$는 $u$로 시작하는 $v \in S^m$ 전체에 걸친 $p(v)$의 합이다. 특히 $\sum_{v \in S^m} p(v) = 1$이다.
   - (ii) $\mathcal{C}_S$ 위의 확률 $\mu$로서 모든 낱말 $u$에서 $\mu([u]) = p(u)$인 것이 정확히 하나 있다. $0$ 이상인 모든 정수 $n$과 모든 $W \subseteq S^n$에서
     $$
     \mu([W]_n) = \sum_{u \in W} p(u)
     $$
     이다.
   - (iii) 함수 $\nu : \mathcal{C}_S \to \mathbb{R}$의 값이 $0$ 이상이고, $\nu(S^{\mathbb{N}}) = 1$이며, $A \cap B = \emptyset$인 $\mathcal{C}_S$의 모든 원소 $A$, $B$에서 $\nu(A \cup B) = \nu(A) + \nu(B)$이고, 모든 낱말 $u$에서 $\nu([u]) = p(u)$이면 $\nu = \mu$이다.
3. (거꾸로, 모든 확률은 이렇게 나온다)
   - (i) $\mu$가 $\mathcal{C}_S$ 위의 확률이면 $u$에서의 값이 $\mu([u])$인 함수는 일관된다. 따라서 $\mathcal{C}_S$ 위의 두 확률이 모든 $[u]$에서 같은 값을 가지면 두 확률은 같다.
   - (ii) $S = \{1, \dots, N\}$이면, 값이 $0$ 이상이고 $\nu(S^{\mathbb{N}}) = 1$이며 서로소인 두 원소에서 $\nu(A \cup B) = \nu(A) + \nu(B)$인 모든 함수 $\nu : \mathcal{C}_S \to \mathbb{R}$는 $\mathcal{C}_S$ 위의 확률이다.
4. (앞 $n$자리의 함수와 단순함수) $f : S^{\mathbb{N}} \to \mathbb{R}$가 함수이고 $n \ge 0$이라 하자.
   - (i) $f$가 앞 $n$자리의 함수인 것은 정확히, 모든 $x$에서 $f(x) = g((x_1, \dots, x_n))$인 함수 $g : S^n \to \mathbb{R}$가 있을 때이다. 이때 $g$는 하나뿐이고, $\mathbb{R}$의 모든 부분집합 $R$에서 $\{x : f(x) \in R\}$은 앞 $n$자리로 정해지며, $n \le m$이면 $f$는 앞 $m$자리의 함수이다.
   - (ii) $f$가 $\mathcal{C}_S$-단순함수인 것은 정확히, $f$의 값이 유한 개이고 $f$가 어떤 $m \ge 0$에 대하여 앞 $m$자리의 함수일 때이다. $S = \{1, \dots, N\}$이면 앞 $n$자리의 함수는 모두 $\mathcal{C}_S$-단순함수이다. $S = \mathbb{N}$이면 $x$에서의 값이 $x_1$인 함수는 앞 $1$자리의 함수이지만 $\mathcal{C}_S$-단순함수가 아니다.
   - (iii) $\mu$가 (2)의 확률이고, $f$가 앞 $n$자리의 함수인 $\mathcal{C}_S$-단순함수이며 $g$가 (i)의 함수라 하자. $f$의 값이 모두 $0$ 이상이거나 $S = \{1, \dots, N\}$이면
     $$
     \int f\,d\mu = \sum_{u \in S^n} g(u)\,p(u)
     $$
     이다. $S = \{1, \dots, N\}$이면 $S^n$은 유한집합이고 오른쪽은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.
:::

:::english
Algebras of sets, probabilities and set-algebra probability spaces are those of algebras of sets and probabilities on them; simple functions and their integrals are those of simple functions on an algebra of sets. $[0, \infty]$ is that of the extended nonnegative reals, and the sum $\sum_{x \in A}$ of nonnegative terms over a set $A$ is that of sums of nonnegative terms over a set. The set $A$ may be infinite. A sequence of length $n$ is that of the statement of the number of functions.

$S$ is either $\{1, \dots, N\}$ for a natural number $N$, or $\mathbb{N}$. The elements of $S$ are called **letters**.

**Infinite sequences and words.** $S^{\mathbb{N}}$ is the set of all functions from $\mathbb{N}$ to $S$, that is, of all infinite sequences $x = (x_1, x_2, x_3, \dots)$ of letters. For an integer $n \ge 0$, a sequence $u = u_1 u_2 \cdots u_n$ of letters of length $n$ is called a **word** of length $n$, and the set of all words of length $n$ is written $S^n$. The only element of $S^0$ is the **empty word**. The set of all words of all lengths is written $S^*$. The word obtained by putting a word $v$ after a word $u$ is written $uv$, and the word obtained by appending a letter $a$ is written $ua$. A word $v$ **begins with** $u$ exactly when there is a word $u'$ with $v = uu'$.

**Cylinders.** For $n \ge 0$ and $W \subseteq S^n$ put
$$
[W]_n = \{x \in S^{\mathbb{N}} : (x_1, \dots, x_n) \in W\} .
$$
For $u \in S^n$, the set $[\{u\}]_n$, that is, the set of all sequences beginning with $u$, is written $[u]$ and called the **cylinder** of $u$. If $S = \{1, \dots, N\}$, these words and $[u]$ are the same as those of the space of infinite sequences of finitely many letters.

**Sets and functions determined by the first $n$ places.** $A \subseteq S^{\mathbb{N}}$ is **determined by the first $n$ places** exactly when $y \in A$ whenever $x \in A$, $y \in S^{\mathbb{N}}$ and $y_i = x_i$ for every $i$ with $1 \le i \le n$. A function $f : S^{\mathbb{N}} \to \mathbb{R}$ is a **function of the first $n$ places** exactly when $f(x) = f(y)$ whenever $x_i = y_i$ for every $i$ with $1 \le i \le n$. The set of all subsets of $S^{\mathbb{N}}$ that are determined by the first $n$ places for some integer $n \ge 0$ is written $\mathcal{C}_S$.

**Consistent functions.** A function $p : S^* \to \mathbb{R}$ is called **consistent** when all its values are at least $0$ and at most $1$, its value at the empty word is $1$, and
$$
p(u) = \sum_{a \in S} p(ua)
$$
for every word $u$.

The following hold.

1. (Sets determined by the first $n$ places) Let $n, m \ge 0$ be integers.
   - (i) $A \subseteq S^{\mathbb{N}}$ is determined by the first $n$ places exactly when $A = [W]_n$ for some $W \subseteq S^n$. Then $W$ is $\{(x_1, \dots, x_n) : x \in A\}$ and no other set. We have $[W]_n = \emptyset$ exactly when $W = \emptyset$. In particular no $[u]$ is empty.
   - (ii) If $n \le m$ and $W \subseteq S^n$, then $[W]_n = [W']_m$ for the set $W'$ of all words of length $m$ that begin with some element of $W$. Hence a set determined by the first $n$ places is also determined by the first $m$ places. The only sets determined by the first $0$ places are $\emptyset$ and $S^{\mathbb{N}}$.
   - (iii) If $W, V \subseteq S^n$, then $S^{\mathbb{N}} - [W]_n = [S^n - W]_n$, $[W]_n \cup [V]_n = [W \cup V]_n$ and $[W]_n \cap [V]_n = [W \cap V]_n$. $\mathcal{C}_S$ is an algebra of sets on $S^{\mathbb{N}}$ and contains every $[u]$.
   - (iv) Let $u \in S^n$, $v \in S^m$ and $n \le m$. If $v$ begins with $u$ then $[v] \subseteq [u]$, and otherwise $[u] \cap [v] = \emptyset$. If $W \subseteq S^n$, then $[W]_n$ is the union of the disjoint sets $[u]$ ($u \in W$). In particular $S^{\mathbb{N}}$ is the disjoint union of the $[u]$ ($u \in S^n$), and $[u]$ is the disjoint union of the $[ua]$ ($a \in S$).
   - (v) If $S = \{1\}$, then $S^{\mathbb{N}}$ has only one element and $\mathcal{C}_S = \{\emptyset, S^{\mathbb{N}}\}$. If $S \ne \{1\}$, then $\mathcal{C}_S$ is not a σ-algebra.
2. (The probability determined by a consistent function) Let $p$ be consistent.
   - (i) If $u \in S^n$ and $n \le m$, then $p(u)$ is the sum of $p(v)$ over all $v \in S^m$ that begin with $u$. In particular $\sum_{v \in S^m} p(v) = 1$.
   - (ii) There is exactly one probability $\mu$ on $\mathcal{C}_S$ with $\mu([u]) = p(u)$ for every word $u$. For every integer $n \ge 0$ and every $W \subseteq S^n$,
     $$
     \mu([W]_n) = \sum_{u \in W} p(u) .
     $$
   - (iii) If a function $\nu : \mathcal{C}_S \to \mathbb{R}$ has values at least $0$, $\nu(S^{\mathbb{N}}) = 1$, $\nu(A \cup B) = \nu(A) + \nu(B)$ for all elements $A$, $B$ of $\mathcal{C}_S$ with $A \cap B = \emptyset$, and $\nu([u]) = p(u)$ for every word $u$, then $\nu = \mu$.
3. (Conversely, every probability arises in this way)
   - (i) If $\mu$ is a probability on $\mathcal{C}_S$, then the function whose value at $u$ is $\mu([u])$ is consistent. Hence two probabilities on $\mathcal{C}_S$ that have the same value at every $[u]$ are equal.
   - (ii) If $S = \{1, \dots, N\}$, then every function $\nu : \mathcal{C}_S \to \mathbb{R}$ with values at least $0$, $\nu(S^{\mathbb{N}}) = 1$ and $\nu(A \cup B) = \nu(A) + \nu(B)$ for any two disjoint elements is a probability on $\mathcal{C}_S$.
4. (Functions of the first $n$ places and simple functions) Let $f : S^{\mathbb{N}} \to \mathbb{R}$ be a function and $n \ge 0$.
   - (i) $f$ is a function of the first $n$ places exactly when there is a function $g : S^n \to \mathbb{R}$ with $f(x) = g((x_1, \dots, x_n))$ for every $x$. Then there is only one such $g$, the set $\{x : f(x) \in R\}$ is determined by the first $n$ places for every subset $R$ of $\mathbb{R}$, and $f$ is a function of the first $m$ places if $n \le m$.
   - (ii) $f$ is a $\mathcal{C}_S$-simple function exactly when $f$ has finitely many values and is a function of the first $m$ places for some $m \ge 0$. If $S = \{1, \dots, N\}$, every function of the first $n$ places is a $\mathcal{C}_S$-simple function. If $S = \mathbb{N}$, the function whose value at $x$ is $x_1$ is a function of the first $1$ place but not a $\mathcal{C}_S$-simple function.
   - (iii) Let $\mu$ be the probability of (2), let $f$ be a $\mathcal{C}_S$-simple function that is a function of the first $n$ places, and let $g$ be the function of (i). If all values of $f$ are at least $0$, or if $S = \{1, \dots, N\}$, then
     $$
     \int f\,d\mu = \sum_{u \in S^n} g(u)\,p(u) .
     $$
     If $S = \{1, \dots, N\}$, then $S^n$ is a finite set and the right side is a sum over a finite set.
:::

## 직관

동전을 끝없이 던진 기록 전체에 확률을 주려고 합니다. 기록 하나하나에 확률을 나누어 주는 방법은 통하지 않습니다. 공정한 동전에서 정해진 기록 하나가 나올 확률은 모든 $n$에서 $(1/2)^n$ 이하여야 하므로 $0$이고, 점마다 $0$을 준 수들로는 전체의 $1$을 만들 수 없습니다. [[no-chain-for-all-times|모든 시각의 연쇄를 실을 이산 공간이 없는 예]]의 (2)가 이 사정을 증명한 것입니다.

그래서 확률을 점이 아니라 "처음 몇 번의 결과로 답이 정해지는 물음"에 줍니다. "처음 세 번에 앞면이 두 번 나왔는가?"는 세 번만 보면 답이 정해지는 물음이고, 이런 물음 하나가 $\mathcal{C}_S$의 원소 하나입니다. "앞면이 끝없이 많이 나오는가?"는 몇 번을 보아도 답이 정해지지 않으므로 $\mathcal{C}_S$의 원소가 아닙니다.

일관성은 확률을 물 나누기로 볼 때의 보존 법칙입니다. 낱말 $u$에 담긴 물 $p(u)$를 다음 글자에 따라 $ua$들로 나누어 담으면 총량이 같아야 합니다. 이 조건 하나면 충분하다는 것이 (2)입니다. 어려운 부분은 가산 가법성이고, 그것은 물음의 답이 "예"일 확률이 $\varepsilon$ 아래로 내려가지 않는 채 물음이 점점 까다로워질 때, 모든 물음에 "예"인 기록이 실제로 하나 있다는 말로 바뀝니다. 증명은 그 기록을 한 글자씩 만듭니다.

## 증명

:::idea
가산 가법성은 "감소하는 $A_k$의 확률이 모두 $\varepsilon$ 이상이면 교집합에 점이 있다"로 바뀐다. 글자가 무한히 많으면 먼저 $n$번째 자리의 글자를 $M_n$ 이하로 묶되, 버리는 확률의 합이 $\varepsilon/2$ 이하가 되게 한다. 그러면 자리마다 볼 글자가 유한 개이므로, 모든 $A_k$와 만나는 낱말을 한 글자씩 늘릴 수 있다. 늘릴 때마다 가장 작은 글자를 쓰므로 고르는 일이 없다.
:::

:::hint
$[W]_n = [V]_m$이고 $n \le m$이면 $V$는 $W$의 원소로 시작하는 길이 $m$인 낱말 전체이다. (2)의 (i)로 두 합이 같다는 것을 보인다.
:::

:::hint
유일성은 무한히 많은 $[u]$를 더하지 않고 보일 수 있다. $W$의 유한 부분집합만 써서 $\nu([W]_n) \ge \sum_{u \in W} p(u)$를 얻고, 같은 부등식을 $S^n - W$에도 쓴다.
:::

:::hint
모든 $k$에서 $[u] \cap K \cap A_k \ne \emptyset$인데 $M_{n+1}$ 이하인 글자 $a$마다 $[ua] \cap K \cap A_k = \emptyset$인 $k$가 있다고 해 보자. 글자가 유한 개이므로 이 $k$들의 최댓값을 잡을 수 있다.
:::

:::proof
낱말 $u \in S^n$에 대하여, $1 \le i \le n$이면 $i$번째 글자가 $u_i$이고 $i > n$이면 $1$인 열을 $\bar{u} \in S^{\mathbb{N}}$으로 쓴다. $1 \in S$이므로 $\bar{u}$가 정해지고 $\bar{u} \in [u]$이다.

**(1)** (i) $A = [W]_n$이면 정의에서 $A$는 앞 $n$자리로 정해진다. 거꾸로 $A$가 앞 $n$자리로 정해진다고 하고 $W = \{(x_1, \dots, x_n) : x \in A\}$로 두자. $A \subseteq [W]_n$이다. $y \in [W]_n$이면 $(y_1, \dots, y_n) = (x_1, \dots, x_n)$인 $x \in A$가 있으므로 $y \in A$이다. 따라서 $A = [W]_n$이다. $A = [V]_n$이면, $u \in V$일 때 $\bar{u} \in A$이므로 $u \in W$이고, $u \in W$일 때 $u = (x_1, \dots, x_n)$인 $x \in A = [V]_n$이 있으므로 $u \in V$이다. 곧 $V = W$이다. $W \ne \emptyset$이면 $u \in W$에서 $\bar{u} \in [W]_n$이고, $W = \emptyset$이면 $[W]_n = \emptyset$이다.

(ii) $x \in S^{\mathbb{N}}$에 대하여 $(x_1, \dots, x_m)$이 $W$의 어떤 원소로 시작하는 것은 정확히 $(x_1, \dots, x_n) \in W$일 때이다. 그래서 $[W]_n = [W']_m$이고 (i)에 의해 둘째 문장이 나온다. $S^0$의 부분집합은 $\emptyset$과 $S^0$뿐이고 $[S^0]_0 = S^{\mathbb{N}}$이다.

(iii) 세 등식은 "$(x_1, \dots, x_n) \in W$"라는 조건의 부정, 또는, 그리고이다. $S^{\mathbb{N}} = [S^0]_0 \in \mathcal{C}_S$이다. $A = [W]_n$이면 여집합은 $[S^n - W]_n \in \mathcal{C}_S$이다. $\mathcal{C}_S$의 두 원소가 앞 $n$자리와 앞 $m$자리로 정해지면 (ii)에 의해 둘 다 앞 $\max\{n, m\}$자리로 정해지므로 그 합집합도 그렇다. 따라서 $\mathcal{C}_S$는 집합대수이고, $[u]$는 앞 $n$자리로 정해진다.

(iv) $v$가 $u$로 시작하면 $v$로 시작하는 열은 $u$로 시작한다. $x \in [u] \cap [v]$이면 $v = (x_1, \dots, x_m)$이고 $u = (x_1, \dots, x_n)$이므로 $v$는 $u$로 시작한다. 길이가 같은 두 낱말 $u \ne v$에서는 어느 쪽도 다른 쪽으로 시작하지 않으므로 $[u] \cap [v] = \emptyset$이다. $x \in [W]_n$인 것은 정확히 $u = (x_1, \dots, x_n)$이 $W$의 원소이고 $x \in [u]$일 때이다. 마지막 두 문장은 $W = S^n$인 경우와, (ii)에서 $W = \{u\}$, $m = n + 1$인 경우이다.

(v) $S = \{1\}$이면 무한 열은 모든 글자가 $1$인 것 하나뿐이다. $S \ne \{1\}$이면 $2 \in S$이다. 자연수 $n$마다 $A_n = \{x : x_n = 2\}$로 두면 $A_n$은 앞 $n$자리로 정해지므로 $\mathcal{C}_S$의 원소이다. $A = \bigcup_{n=1}^{\infty} A_n$이 앞 $m$자리로 정해진다고 가정하자. $m + 1$번째 글자만 $2$이고 나머지가 $1$인 열은 $A$의 원소이고, 앞 $m$자리가 이것과 같은 상수열 $1, 1, 1, \dots$은 $A$의 원소가 아니다. 모순이므로 $A \notin \mathcal{C}_S$이고 $\mathcal{C}_S$는 σ-대수가 아니다.

**(2)** (i) $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $m = n$이면 $u$로 시작하는 길이 $n$인 낱말은 $u$뿐이다. $m$에서 성립한다고 하자. $u$로 시작하는 길이 $m + 1$인 낱말 전체의 집합 $V'$에서 $u$로 시작하는 길이 $m$인 낱말 전체의 집합 $V$로, 마지막 글자를 떼는 함수를 생각한다. 집합 위의 $0$ 이상인 항의 합의 (8), (7)과 일관성에 의해
$$
\begin{aligned}
\sum_{v' \in V'} p(v') &= \sum_{v \in V} \sum_{a \in S} p(va) \\
&= \sum_{v \in V} p(v) = p(u)
\end{aligned}
$$
이다. $u$가 빈 낱말이면 둘째 문장이 된다.

(ii) **함수 $\nu$.** $A \in \mathcal{C}_S$에 대하여 $A = [W]_n$일 때 $\nu(A) = \sum_{u \in W} p(u)$로 정하려 한다. 이 값이 $n$에 따라 달라지지 않음을 보인다. $n \le m$이고 $[W]_n = [V]_m$이면 (1)의 (i)과 (ii)에 의해 $V$는 $W$의 어떤 원소로 시작하는 길이 $m$인 낱말 전체의 집합이다. $v \in V$에 앞 $n$글자로 된 낱말을 대응시키는 함수 $V \to W$에 합의 (8)을 쓰면 (i)에 의해
$$
\begin{aligned}
\sum_{v \in V} p(v) &= \sum_{u \in W}\ \sum_{\substack{v \in S^m \\ v\text{는 }u\text{로 시작}}} p(v) \\
&= \sum_{u \in W} p(u)
\end{aligned}
$$
이다. 따라서 $\nu$는 잘 정해진다. 합의 (3)과 (i)에 의해 $0 \le \nu(A) \le \sum_{u \in S^n} p(u) = 1$이므로 값은 실수이다. $\nu(S^{\mathbb{N}})$은 빈 낱말에서의 $p$의 값 $1$이고 $\nu([u]) = p(u)$이다. $A$, $B$가 $\mathcal{C}_S$의 서로소인 원소이면 (1)의 (ii)에 의해 같은 $n$으로 $A = [W]_n$, $B = [V]_n$으로 쓸 수 있고, (1)의 (iii)과 (i)에 의해 $W \cap V = \emptyset$이므로 합의 (6)에서 $\nu(A \cup B) = \nu(A) + \nu(B)$이다.

$A \subseteq B$이면 $\nu(B) = \nu(A) + \nu(B - A) \ge \nu(A)$이고, 모든 $A$, $B$에서 $\nu(A \cup B) = \nu(A) + \nu(B - A) \le \nu(A) + \nu(B)$이다. 이것을 (가)라 하자.

**$\nu$는 확률이다.** 집합대수와 그 위의 확률의 (4)에 의해, $\mathcal{C}_S$의 원소로 된 감소하는 집합열 $(A_k)$의 교집합이 공집합이면 $\nu(A_k)$가 $0$으로 수렴한다는 것을 보이면 된다. $(A_k)$가 감소하고 $\nu(A_k)$가 $0$으로 수렴하지 않는다고 하고, 교집합에 점이 있음을 보인다. (가)에 의해 $\nu(A_k)$는 단조감소하고 $0$ 이상이다. 수렴하지 않으므로 양의 실수 $\varepsilon$이 있어 모든 자연수 $j$에 대하여 $\nu(A_k) \ge \varepsilon$이고 $k \ge j$인 $k$가 있고, 이때 $\nu(A_j) \ge \nu(A_k) \ge \varepsilon$이다. 곧 모든 $k$에서 $\nu(A_k) \ge \varepsilon$이다. $\varepsilon$ 하나를 정한다. $\varepsilon \le 1$이다.

*글자를 유한 개로 묶기.* 자연수 $n$, $M$에 대하여 $t_n(M) = \sum p(u)$로 둔다. 합은 $u_n > M$인 $u \in S^n$ 전체에 걸친다. 곧 $t_n(M) = \nu(\{x : x_n > M\})$이다. $t_n(M) \le \varepsilon (1/2)^{n+1}$인 자연수 $M$이 있다. 실제로 $\sum_{u \in S^n} p(u) = 1 > 1 - \varepsilon (1/2)^{n+1} \ge 0$이므로 합의 (2)의 (iv)에 의해 $\sum_{u \in F} p(u) > 1 - \varepsilon (1/2)^{n+1}$인 유한집합 $F \subseteq S^n$이 있다. $F \ne \emptyset$이므로 $u \in F$에서의 $u_n$의 최댓값을 $M$이라 하면, $F$와 $\{u \in S^n : u_n > M\}$은 서로소이고 두 집합 위의 합을 더한 것이 $1$ 이하이므로 $t_n(M) < \varepsilon (1/2)^{n+1}$이다. 이런 자연수 $M$ 가운데 가장 작은 것을 $M_n$이라 한다([[well-ordering-principle|정렬 원리]]). $M_n$은 $p$, $\varepsilon$, $n$만으로 정해지므로 $n$번째 항이 $M_n$인 수열이 있다.
$$
\begin{aligned}
K = \{&x \in S^{\mathbb{N}} : \\
&\text{모든 } n \text{에서 } x_n \le M_n\}
\end{aligned}
$$
으로 둔다. $K$는 $\mathcal{C}_S$의 원소가 아니어도 된다.

*모든 $k$에서 $A_k \cap K \ne \emptyset$이다.* $A_k$가 앞 $l$자리로 정해지는 $0$ 이상인 정수 $l$ 가운데 가장 작은 것을 잡는다. $A_k$의 원소 가운데 $1 \le n \le l$인 모든 $n$에서 $x_n \le M_n$인 $x$ 전체의 집합을 $B$라 하자. $B$는 앞 $l$자리로 정해진다. $A_k$는 $B$와 $l$개의 집합 $\{x : x_n > M_n\}$($1 \le n \le l$)의 합집합에 들어가므로 (가)를 되풀이하면
$$
\begin{aligned}
\nu(B) &\ge \nu(A_k) - \sum_{n=1}^{l} t_n(M_n) \\
&\ge \varepsilon - \varepsilon \sum_{n=1}^{l} \Bigl(\frac{1}{2}\Bigr)^{n+1} \\
&= \frac{\varepsilon}{2} + \varepsilon \Bigl(\frac{1}{2}\Bigr)^{l+1} > 0
\end{aligned}
$$
이다($l = 0$이면 $B = A_k$이고 합은 $0$이다). 그래서 $B$에는 원소 $y$가 있다. $y$의 앞 $l$자리는 그대로 두고 그 뒤를 모두 $1$로 바꾼 열은 앞 $l$자리가 $y$와 같으므로 $A_k$의 원소이고, $1 \le M_n$이므로 $K$의 원소이다.

*점을 한 글자씩 만들기.* 낱말 $u$가 **좋다**는 것을 "모든 자연수 $k$에서 $[u] \cap K \cap A_k \ne \emptyset$이다"라는 뜻으로 쓴다. 방금 보인 것은 빈 낱말이 좋다는 것이다. 길이 $n$인 낱말 $u$가 좋으면 $a \le M_{n+1}$이고 $ua$가 좋은 글자 $a$가 있음을 보인다. 없다고 가정하자. $M_{n+1}$ 이하인 글자 전체의 집합 $F$는 유한집합이고 $1$을 원소로 갖는다. $a \in F$마다 $[ua] \cap K \cap A_k = \emptyset$인 자연수 $k$ 가운데 가장 작은 것을 $k_a$라 하고, $a \in F$에서의 $k_a$의 최댓값을 $k'$이라 하자. $A_{k'} \subseteq A_{k_a}$이므로 모든 $a \in F$에서 $[ua] \cap K \cap A_{k'} = \emptyset$이다. 그런데 $K$의 원소의 $n + 1$번째 글자는 $M_{n+1}$ 이하이므로, (1)의 (iv)에 의해 $[u] \cap K \cap A_{k'}$은 $a \in F$에 대한 $[ua] \cap K \cap A_{k'}$들의 합집합이고 공집합이다. $u$가 좋다는 것에 어긋난다.

[[recursion-theorem|재귀 정리]]로 낱말의 열을 정한다. 낱말 $u$ 다음의 낱말은, $ua$가 좋은 글자 $a$가 있으면 그 가운데 가장 작은 $a$로 $ua$이고, 없으면 $u1$이다. 빈 낱말에서 시작하면 $n$번 만에 길이 $n$인 낱말 $u^{(n)}$을 얻고, 귀납법에 의해 모든 $u^{(n)}$이 좋다. $u^{(n+1)}$은 $u^{(n)}$으로 시작하므로, $x_n$을 $u^{(n)}$의 마지막 글자로 정한 열 $x$는 모든 $n$에서 $(x_1, \dots, x_n) = u^{(n)}$이다. 자연수 $k$를 잡고 $A_k$가 앞 $l$자리로 정해진다고 하자. $u^{(l)}$이 좋으므로 $[u^{(l)}] \cap A_k$의 원소 $y$가 있고, $x$와 $y$는 앞 $l$자리가 같으므로 $x \in A_k$이다. $k$는 아무것이나 잡았으므로 $x \in \bigcap_{k=1}^{\infty} A_k$이다.

따라서 $\nu$는 $\mathcal{C}_S$ 위의 확률이고, $\mu = \nu$가 (ii)의 두 조건을 만족한다. 유일성은 다음 (iii)에서 나온다. 확률은 집합대수와 그 위의 확률의 (2)의 (ii)에 의해 (iii)의 가정을 만족하기 때문이다.

(iii) $\nu$가 가정의 함수이고 $\mu$는 방금 만든 확률이라 하자. $A = [W]_n$이라 하고 $F$를 $W$의 유한 부분집합이라 하자. $[u]$($u \in F$)들은 서로소이고 그 합집합 $[F]_n$은 $A$에 들어가므로, 가정에서 $\nu(A) \ge \nu([F]_n) = \sum_{u \in F} p(u)$이다($F$의 원소의 개수에 대한 귀납법. $F = \emptyset$이면 $\nu(\emptyset) = \nu(\emptyset) + \nu(\emptyset)$에서 $\nu(\emptyset) = 0$이다). 합의 (2)의 (iii)에 의해 $\nu(A) \ge \sum_{u \in W} p(u) = \mu(A)$이다. 여집합에도 같은 부등식을 쓰면 $1 - \nu(A) \ge 1 - \mu(A)$이다. 따라서 $\nu(A) = \mu(A)$이다.

**(3)** (i) $p(u) = \mu([u])$로 두자. 값은 $0$ 이상 $1$ 이하이고, $u$가 빈 낱말이면 $[u] = S^{\mathbb{N}}$이므로 값이 $1$이다. (1)의 (iv)에 의해 $[u]$는 서로소인 $[ua]$($a \in S$)들의 합집합이다. $S = \{1, \dots, N\}$이면 집합대수와 그 위의 확률의 (2)의 (ii)에 의해, $S = \mathbb{N}$이면 (SP2)와 합의 (10)의 (i)에 의해 $\mu([u]) = \sum_{a \in S} \mu([ua])$이다. 둘째 문장은 (2)의 유일성이다.

(ii) $\nu$의 값은 $\nu(A) \le \nu(A) + \nu(S^{\mathbb{N}} - A) = 1$에서 $1$ 이하이다. $p(u) = \nu([u])$로 두면 $S$가 유한집합이므로 유한 번의 덧셈으로 $p(u) = \sum_{a \in S} p(ua)$이고 $p$는 일관된다. (2)의 (iii)에 의해 $\nu$는 (2)의 확률 $\mu$와 같다.

**(4)** (i) 그런 $g$가 있으면 $f$는 앞 $n$자리의 함수이다. 거꾸로 $f$가 앞 $n$자리의 함수이면 $g(u) = f(\bar{u})$로 둔다. $u = (x_1, \dots, x_n)$이면 $x$와 $\bar{u}$는 앞 $n$자리가 같으므로 $f(x) = g(u)$이다. $u \in S^n$이면 $g(u) = f(\bar{u})$여야 하므로 $g$는 하나뿐이다. $\{x : f(x) \in R\} = [\{u \in S^n : g(u) \in R\}]_n$이다. 마지막 문장은 정의에서 나온다.

(ii) $f$의 값이 유한 개이고 앞 $m$자리의 함수이면 (i)에 의해 모든 실수 $c$에서 $\{f = c\} \in \mathcal{C}_S$이므로 $f$는 단순함수이다. 거꾸로 $f$가 단순함수이면 값이 유한 개이다. 값 $c$마다 $\{f = c\}$가 앞 $m$자리로 정해지는 가장 작은 $m$을 $m_c$라 하고 그 최댓값을 $m$이라 하면, (1)의 (ii)에 의해 모든 $\{f = c\}$가 앞 $m$자리로 정해진다. $x$, $y$의 앞 $m$자리가 같고 $f(x) = c$이면 $y \in \{f = c\}$이므로 $f(y) = f(x)$이다. $S = \{1, \dots, N\}$이면 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $S^n$은 유한집합이므로 (i)의 $g$의 값, 곧 $f$의 값은 유한 개이다. $S = \mathbb{N}$이면 $x_1$은 모든 자연수를 값으로 가지므로 값이 유한 개가 아니다.

(iii) $S = \{1, \dots, N\}$이면 $J = S^n$은 유한집합이다. $\xi(x) = (x_1, \dots, x_n)$으로 둔 $\xi : S^{\mathbb{N}} \to J$와 $v_u = g(u)$에 집합대수 위의 단순함수와 적분의 (1)의 (i)을 쓰면 된다. $f$의 값이 $0$ 이상이라 하고 값의 집합을 $C$라 하자. $c \in C$에 대하여 $W_c = \{u \in S^n : g(u) = c\}$로 두면 $\{f = c\} = [W_c]_n$이므로, 적분의 정의와 (2)의 (ii), 합의 (4), (8)에 의해
$$
\begin{aligned}
\int f\,d\mu &= \sum_{c \in C} c \sum_{u \in W_c} p(u) \\
&= \sum_{c \in C} \sum_{u \in W_c} g(u)\,p(u) \\
&= \sum_{u \in S^n} g(u)\,p(u)
\end{aligned}
$$
이다. 마지막 등식은 $u$를 $g(u)$로 보내는 함수 $S^n \to C$에 대한 것이다.
:::

## 예시와 반례

:::example[공정한 동전]
$S = \{1, 2\}$이고 길이 $n$인 낱말 $u$에서 $p(u) = (1/2)^n$으로 둡니다. $p(u1) + p(u2) = 2 \cdot (1/2)^{n+1} = p(u)$이므로 일관됩니다. "처음 세 글자 가운데 $1$이 정확히 두 개"는 $W = \{112, 121, 211\}$로 둔 $[W]_3$이고 확률은 $\frac{3}{8}$입니다. 이것을 앞 $4$자리로 정해지는 집합으로 보면 $W'$은 낱말 $6$개이고 확률은 $\frac{6}{16}$으로 같습니다.
:::

:::example[글자가 ℕ 전체인 경우]
$S = \mathbb{N}$이고 $u = u_1 \cdots u_n$에서 지수가 $u_1 + \dots + u_n$인 $\frac{1}{2}$의 거듭제곱을 $p(u)$로 둡니다. 빈 낱말에서는 지수가 $0$이라 값이 $1$이고, $\sum_{a \in \mathbb{N}} (1/2)^a = 1$이므로 일관됩니다. $\{x : x_1\text{은 짝수}\}$의 확률은 $\frac{1}{4} + \frac{1}{16} + \dots = \frac{1}{3}$입니다. 무한히 많은 낱말에 걸친 합이지만 이 집합은 앞 $1$자리로 정해지므로 $\mathcal{C}_{\mathbb{N}}$의 원소입니다.

증명의 $M_n$도 계산됩니다. $x_n > M$일 확률은 $(1/2)^M$이므로 $\varepsilon = \frac{1}{4}$이면 $M_n$은 $(1/2)^M \le (1/2)^{n+3}$인 가장 작은 $M$, 곧 $n + 3$입니다. 뒤 자리로 갈수록 더 많은 글자를 허락해, 버리는 확률의 합을 $\frac{1}{8}$ 이하로 둡니다.
:::

:::counterexample[글자가 ℕ 전체일 때, 비어 있지 않은 집합의 감소하는 열]
$S = \{1, \dots, N\}$이면, $\mathcal{C}_S$의 원소로 된 감소하는 집합열의 모든 항이 공집합이 아니기만 해도 교집합에 점이 있습니다. 증명의 뒷부분을 모든 $M_n = N$, $K = S^{\mathbb{N}}$으로 되풀이하면 됩니다. $S = \mathbb{N}$이면 그렇지 않습니다. $A_k = \{x : x_1 \ge k\}$는 감소하고 어느 것도 공집합이 아니지만 교집합은 공집합입니다. 그래서 $S = \mathbb{N}$에서는 확률이 $\varepsilon$ 이상이라는 것을 써서 글자를 먼저 유한 개로 묶어야 합니다.
:::

:::counterexample[일관되지 않은 함수]
$S = \mathbb{N}$이고 $p$의 값이 빈 낱말에서 $1$, 다른 모든 낱말에서 $0$이라 합시다. 글자를 유한 개만 보면 그 값의 합이 $0$이라 $1$을 넘지 않습니다. 그러나 $\sum_{a \in \mathbb{N}} p(a) = 0 \ne 1$이므로 일관되지 않고, (3)의 (i)에 의해 $\mu([u]) = p(u)$인 확률은 없습니다. 첫 글자가 무엇이든 하나는 나와야 하는데 그 확률을 어디에도 주지 않은 것입니다.
:::

## 확인 질문

:::check[$p(u) = 0$이면 $[u]$는 공집합인가?]
아닙니다. (1)의 (i)에 의해 $[u]$는 언제나 공집합이 아닙니다. 예컨대 $S = \{1, 2\}$에서 $1$만으로 된 낱말(빈 낱말도 넣습니다)의 값을 $1$, $2$가 들어 있는 낱말의 값을 $0$으로 두면 일관된 함수이고, $\mu([2]) = 0$이지만 $[2]$에는 $2$로 시작하는 열이 모두 들어 있습니다.
:::

:::check[$S = \{1, 2\}$일 때 "$1$이 끝없이 많이 나온다"는 열 전체의 집합은 $\mathcal{C}_S$의 원소인가?]
아닙니다. 앞 $n$자리로 정해진다고 합시다. 모든 글자가 $1$인 열은 이 집합의 원소이고, 앞 $n$자리는 $1$이고 그 뒤가 모두 $2$인 열은 원소가 아닙니다. 두 열은 앞 $n$자리가 같으므로 모순입니다.
:::
