---
title: 확률이 정해지는 사건
title_en: Events with Determined Probability
aliases: [거의 확실히, 확률이 정해진다, 극한 사건, 끼우기, almost surely, event with determined probability, squeezing]
kind: definition
field: probability
msc: ["60A10", "28A25", "60F15"]
level: undergrad
summary: "경로 공간에서 유한한 시각만으로는 정해지지 않는 집합의 확률을 지시함수의 기댓값으로 정의한다. 언젠가 일어난다거나 끝없이 여러 번 일어난다는 사건의 확률이 유한한 시각의 확률의 극한으로 정해진다는 것, 가산 개의 사건을 다루는 규칙, 위아래에서 끼워 확률을 정하는 방법을 증명한다."
requires: [path-space-over-countable-times, expectation-on-a-path-space, integral-on-a-set-algebra, null-sets-for-a-set-algebra, simple-functions-on-a-set-algebra, indicator-function, sequence-of-sets, operations-on-countable-sets, geometric-series, well-ordering-principle, limits-preserve-inequalities]
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "1.3.2절 Infinite sequence of coin tosses 와 Definition 1.3.3 (p.4–6), 6.4절 Theorem 6.4.2 (p.89–90), 6.5절 Definition 6.5.1 (p.90), 6.6절 Lemma 6.6.1 (p.91–92)"
    checked: original
    note: "출처는 끝없이 던진 동전의 공간에서 유한 번의 결과로 정해지지 않는 집합의 확률을 σ-대수로 넓힌 확률측도로 정하고, 확률이 1 인 사건이 거의 확실히 일어난다고 한다(Definition 1.3.3). 이 항목은 σ-대수로 넓히지 않고, 지시함수가 적분가능한 집합에만 그 적분을 확률로 준다. (1)의 (ii)가 두 말의 관계이다. 반례 '가산이 아닌 합집합'은 출처가 p.6 에서 던진 결과 하나하나의 확률 0 을 더해 가산이 아닌 가법성이 깨지는 것을 보이는 것과 같은 발상이다. Theorem 6.4.2 는 확률의 연속성이고 (3)의 (ii)에 해당한다. Lemma 6.6.1 은 보렐–칸텔리 보조정리이다. 앞부분 (6.9)가 (4)의 (iii)에 해당하고, 뒷부분 (6.10)은 서로 독립인 사건들의 확률의 합이 무한하면 끝없이 많이 일어날 확률이 1 이라는 것이다. 예시 '끝없이 여러 번 나오는 앞면'과 반례 '확률의 합이 무한한 사건열'은 (6.10)이 말하는 경우이고, 이 항목은 확률을 바로 셈한다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 5.3절, Lemma 5.24 (p.45–46)"
    checked: original
    note: "보렐–칸텔리 보조정리이다. 확률의 합이 유한한 경우가 (4)의 (iii)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간 $S^T$, $\mathcal{C}_{T,S}$, 일관된 족이 정하는 확률 $P$는 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 것이고, 기댓값 $\mathbb{E}$와 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 것이다. 적분가능은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]], $P$-영집합과 $P$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]], 지시함수 $\chi_E$는 [[indicator-function|지시함수]], 집합열과 그 합집합·교집합은 [[sequence-of-sets|집합열]]의 것이다. 아래에서 $P$는 $\mathcal{C}_{T,S}$ 위의 확률이고, $E$, $E'$은 $S^T$의 부분집합이다.

**확률이 정해지는 사건.** $\chi_E$가 $P$에 대하여 적분가능할 때 **$E$의 확률이 정해진다**(the probability of $E$ is determined)고 하고,
$$
P(E) = \mathbb{E}(\chi_E)
$$
를 $E$의 확률이라 한다. 아래 (1)의 (i)에 의해 $E \in \mathcal{C}_{T,S}$일 때 이 수는 처음의 $P(E)$와 같다.

**거의 확실히.** 경로 $x$에 관한 조건이 $P$-거의 모든 $x$에서 성립할 때 **거의 확실히**(almost surely) 성립한다고 한다.

**사건의 족.** $J$가 집합이고 $j \in J$마다 $S^T$의 부분집합 $E_j$가 정해져 있을 때, $(\chi_{E_j})_{j \in J}$의 급수 표현의 족을 $(E_j)_{j \in J}$의 급수 표현의 족이라 한다. 모든 $E_j$가 $\mathcal{C}_{T,S}$의 원소이면 첫째 항이 $\chi_{E_j}$이고 나머지 항이 $0$인 열들이 그런 족이다.

다음이 성립한다.

1. (먼저 정한 확률, 영집합)
   - (i) $E \in \mathcal{C}_{T,S}$이면 $E$의 확률이 정해지고 그 값은 처음의 $P(E)$이다. 확률이 정해지는 모든 $E$에서 $0 \le P(E) \le 1$이다.
   - (ii) $E$가 $P$-영집합인 것은 정확히 $E$의 확률이 정해지고 $P(E) = 0$일 때이다. 조건이 거의 확실히 성립하는 것은 정확히 그 조건이 참인 $x$ 전체의 집합의 확률이 정해지고 그 값이 $1$일 때이다.
   - (iii) $E$의 확률이 정해지고 거의 확실히 "$x \in E$인 것은 정확히 $x \in E'$일 때이다"가 성립하면, $E'$의 확률도 정해지고 $P(E') = P(E)$이다.
2. (유한 번의 연산) $E$, $E'$의 확률이 정해진다고 하자.
   - (i) $S^T - E$, $E \cup E'$, $E \cap E'$, $E - E'$의 확률이 정해지고, $P(S^T - E) = 1 - P(E)$, $P(E \cup E') + P(E \cap E') = P(E) + P(E')$이다.
   - (ii) $E$의 $P$-거의 모든 원소가 $E'$에 들면, 곧 $E - E'$이 $P$-영집합이면 $P(E) \le P(E')$이다.
   - (iii) $E_1, \dots, E_n$의 확률이 정해지고 $i \ne j$이면 $P(E_i \cap E_j) = 0$일 때 $P(E_1 \cup \dots \cup E_n) = P(E_1) + \dots + P(E_n)$이다.
3. (유한 시각으로 정해지는 집합의 열) $(A_n)$이 $\mathcal{C}_{T,S}$의 원소로 된 집합열이라 하자.
   - (i) $\bigcup_{n=1}^{\infty} A_n$과 $\bigcap_{n=1}^{\infty} A_n$의 확률이 정해진다. $P\bigl(\bigcup_{n=1}^{\infty} A_n\bigr) \le \sum_{n=1}^{\infty} P(A_n)$이고, $(A_n)$이 서로소이면 등호가 성립한다.
   - (ii) $(A_n)$이 증가하면 $P\bigl(\bigcup_{n=1}^{\infty} A_n\bigr) = \lim_{n \to \infty} P(A_n)$이고, 감소하면 $P\bigl(\bigcap_{n=1}^{\infty} A_n\bigr) = \lim_{n \to \infty} P(A_n)$이다.
   - (iii) 자연수 $a$, $b$마다 $A_{a,b} \in \mathcal{C}_{T,S}$가 정해져 있으면 $\bigcap_{a=1}^{\infty} \bigcup_{b=1}^{\infty} A_{a,b}$와 $\bigcup_{a=1}^{\infty} \bigcap_{b=1}^{\infty} A_{a,b}$의 확률이 정해진다. 특히 $\limsup_{n \to \infty} A_n$과 $\liminf_{n \to \infty} A_n$의 확률이 정해진다.
4. (급수 표현의 족이 주어진 사건열) $(E_n)$이 $S^T$의 집합열이고 $(E_n)$의 급수 표현의 족이 주어져 있다고 하자.
   - (i) $\bigcup_{n=1}^{\infty} E_n$과 $\bigcap_{n=1}^{\infty} E_n$의 확률이 정해진다. $P\bigl(\bigcup_{n=1}^{\infty} E_n\bigr) = \lim_{N \to \infty} P\bigl(\bigcup_{n=1}^{N} E_n\bigr)$이고 $P\bigl(\bigcap_{n=1}^{\infty} E_n\bigr) = \lim_{N \to \infty} P\bigl(\bigcap_{n=1}^{N} E_n\bigr)$이다. 특히 $(E_n)$이 증가하거나 감소하면 이 값은 $\lim_{n \to \infty} P(E_n)$이다.
   - (ii) $P\bigl(\bigcup_{n=1}^{\infty} E_n\bigr) \le \sum_{n=1}^{\infty} P(E_n)$이다. $n \ne m$이면 언제나 $P(E_n \cap E_m) = 0$일 때에는 등호가 성립한다.
   - (iii) (보렐–칸텔리) $\sum_{n=1}^{\infty} P(E_n) < \infty$이면, 거의 확실히 $x \in E_n$인 $n$은 유한 개뿐이다.
   - (iv) $K$가 가산집합이고 $k \in K$와 자연수 $n$마다 정해진 집합 $E_{k,n}$들의 급수 표현의 족이 주어져 있으면, $\bigl(\bigcup_{n=1}^{\infty} E_{k,n}\bigr)_{k \in K}$와 $\bigl(\bigcap_{n=1}^{\infty} E_{k,n}\bigr)_{k \in K}$의 급수 표현의 족이 주어진 족만으로 정해진다.
5. (끼우기) $K$가 가산집합이고 $k \in K$마다 함수 $h_k : S^T \to \mathbb{R}$가 정해져 있다고 하자.
   - (i) $k \in K$와 자연수 $m$마다 정해진 적분가능한 함수 $f_{k,m}$, $g_{k,m}$들의 급수 표현의 족이 주어져 있고, 거의 확실히 모든 $k$, $m$에서 $f_{k,m}(x) \le h_k(x) \le g_{k,m}(x)$이며, 모든 $k$에서 $\inf_m \mathbb{E}(g_{k,m} - f_{k,m}) = 0$이라 하자. 그러면 모든 $h_k$는 적분가능하고, $(h_k)_{k \in K}$의 급수 표현의 족이 주어진 족만으로 정해진다. $\mathbb{E}(h_k)$는 모든 $m$에서 $\mathbb{E}(f_{k,m}) \le c \le \mathbb{E}(g_{k,m})$인 하나뿐인 실수 $c$이다.
   - (ii) 사건에서는 다음과 같다. 자연수 $m$마다 $A_m$, $B_m$이 $\mathcal{C}_{T,S}$의 원소이고 $A_m \subseteq E \subseteq B_m$이며 $\inf_m P(B_m - A_m) = 0$이면, $E$의 확률이 정해지고 $P(E) = \sup_m P(A_m) = \inf_m P(B_m)$이다.
:::

:::english
The path space $S^T$, $\mathcal{C}_{T,S}$ and the probability $P$ determined by a consistent family are as in the entry on path space over countably many times, and the expectation $\mathbb{E}$ and families of series representations as in the entry on expectation on a path space. Integrability is as in the entry on integrable functions on an algebra of sets, $P$-null sets and $P$-almost everywhere as in the entry on null sets of a set-algebra probability space, the indicator function $\chi_E$ as in the entry on indicator functions, and sequences of sets with their unions and intersections as in the entry on sequences of sets. Below, $P$ is a probability on $\mathcal{C}_{T,S}$ and $E$, $E'$ are subsets of $S^T$.

**Events with determined probability.** If $\chi_E$ is integrable with respect to $P$, we say that **the probability of $E$ is determined**, and call
$$
P(E) = \mathbb{E}(\chi_E)
$$
the probability of $E$. By (1)(i) below, for $E \in \mathcal{C}_{T,S}$ this number equals the original $P(E)$.

**Almost surely.** A condition on paths $x$ that holds for $P$-almost every $x$ is said to hold **almost surely**.

**Families of events.** Let $J$ be a set and let a subset $E_j$ of $S^T$ be given for each $j \in J$. A family of series representations of $(\chi_{E_j})_{j \in J}$ is called a family of series representations of $(E_j)_{j \in J}$. If every $E_j$ is an element of $\mathcal{C}_{T,S}$, the sequences with first term $\chi_{E_j}$ and all other terms $0$ form such a family.

The following hold.

1. (The original probability, null sets)
   - (i) If $E \in \mathcal{C}_{T,S}$, the probability of $E$ is determined and its value is the original $P(E)$. For every $E$ whose probability is determined, $0 \le P(E) \le 1$.
   - (ii) $E$ is a $P$-null set if and only if the probability of $E$ is determined and $P(E) = 0$. A condition holds almost surely if and only if the probability of the set of all $x$ satisfying it is determined and equals $1$.
   - (iii) If the probability of $E$ is determined and almost surely "$x \in E$ if and only if $x \in E'$" holds, then the probability of $E'$ is determined and $P(E') = P(E)$.
2. (Finitely many operations) Let the probabilities of $E$ and $E'$ be determined.
   - (i) The probabilities of $S^T - E$, $E \cup E'$, $E \cap E'$ and $E - E'$ are determined, $P(S^T - E) = 1 - P(E)$, and $P(E \cup E') + P(E \cap E') = P(E) + P(E')$.
   - (ii) If $P$-almost every element of $E$ lies in $E'$, that is, if $E - E'$ is a $P$-null set, then $P(E) \le P(E')$.
   - (iii) If the probabilities of $E_1, \dots, E_n$ are determined and $P(E_i \cap E_j) = 0$ for $i \ne j$, then $P(E_1 \cup \dots \cup E_n) = P(E_1) + \dots + P(E_n)$.
3. (Sequences of sets determined by finitely many times) Let $(A_n)$ be a sequence of elements of $\mathcal{C}_{T,S}$.
   - (i) The probabilities of $\bigcup_{n=1}^{\infty} A_n$ and $\bigcap_{n=1}^{\infty} A_n$ are determined. $P\bigl(\bigcup_{n=1}^{\infty} A_n\bigr) \le \sum_{n=1}^{\infty} P(A_n)$, with equality if $(A_n)$ is pairwise disjoint.
   - (ii) If $(A_n)$ is increasing, $P\bigl(\bigcup_{n=1}^{\infty} A_n\bigr) = \lim_{n \to \infty} P(A_n)$; if it is decreasing, $P\bigl(\bigcap_{n=1}^{\infty} A_n\bigr) = \lim_{n \to \infty} P(A_n)$.
   - (iii) If $A_{a,b} \in \mathcal{C}_{T,S}$ is given for all natural numbers $a$, $b$, the probabilities of $\bigcap_{a=1}^{\infty} \bigcup_{b=1}^{\infty} A_{a,b}$ and $\bigcup_{a=1}^{\infty} \bigcap_{b=1}^{\infty} A_{a,b}$ are determined. In particular, the probabilities of $\limsup_{n \to \infty} A_n$ and $\liminf_{n \to \infty} A_n$ are determined.
4. (Sequences of events with a given family of series representations) Let $(E_n)$ be a sequence of subsets of $S^T$ and let a family of series representations of $(E_n)$ be given.
   - (i) The probabilities of $\bigcup_{n=1}^{\infty} E_n$ and $\bigcap_{n=1}^{\infty} E_n$ are determined. $P\bigl(\bigcup_{n=1}^{\infty} E_n\bigr) = \lim_{N \to \infty} P\bigl(\bigcup_{n=1}^{N} E_n\bigr)$ and $P\bigl(\bigcap_{n=1}^{\infty} E_n\bigr) = \lim_{N \to \infty} P\bigl(\bigcap_{n=1}^{N} E_n\bigr)$. In particular, if $(E_n)$ is increasing or decreasing, this value is $\lim_{n \to \infty} P(E_n)$.
   - (ii) $P\bigl(\bigcup_{n=1}^{\infty} E_n\bigr) \le \sum_{n=1}^{\infty} P(E_n)$. Equality holds if $P(E_n \cap E_m) = 0$ whenever $n \ne m$.
   - (iii) (Borel–Cantelli) If $\sum_{n=1}^{\infty} P(E_n) < \infty$, then almost surely $x \in E_n$ for only finitely many $n$.
   - (iv) If $K$ is countable and a family of series representations of sets $E_{k,n}$, given for $k \in K$ and natural numbers $n$, is given, then families of series representations of $\bigl(\bigcup_{n=1}^{\infty} E_{k,n}\bigr)_{k \in K}$ and $\bigl(\bigcap_{n=1}^{\infty} E_{k,n}\bigr)_{k \in K}$ are determined by the given family alone.
5. (Squeezing) Let $K$ be a countable set and let a function $h_k : S^T \to \mathbb{R}$ be given for each $k \in K$.
   - (i) Let a family of series representations of integrable functions $f_{k,m}$, $g_{k,m}$, given for $k \in K$ and natural numbers $m$, be given; let $f_{k,m}(x) \le h_k(x) \le g_{k,m}(x)$ hold almost surely for all $k$, $m$; and let $\inf_m \mathbb{E}(g_{k,m} - f_{k,m}) = 0$ for every $k$. Then every $h_k$ is integrable, and a family of series representations of $(h_k)_{k \in K}$ is determined by the given family alone. $\mathbb{E}(h_k)$ is the only real number $c$ with $\mathbb{E}(f_{k,m}) \le c \le \mathbb{E}(g_{k,m})$ for all $m$.
   - (ii) For events this reads as follows. If for each natural number $m$ the sets $A_m$, $B_m$ are elements of $\mathcal{C}_{T,S}$ with $A_m \subseteq E \subseteq B_m$, and $\inf_m P(B_m - A_m) = 0$, then the probability of $E$ is determined and $P(E) = \sup_m P(A_m) = \inf_m P(B_m)$.
:::

## 직관

동전을 끝없이 던질 때 "언젠가 앞면이 나온다"의 확률은 $1$이어야 할 것 같습니다. 처음 $n$번 안에 앞면이 나올 확률은 $1 - (\tfrac{1}{2})^n$이고 이 수들이 $1$로 다가가기 때문입니다. 그런데 이 사건은 유한한 시각으로 정해지지 않으므로 아직 확률이 없습니다. 이 항목은 이런 사건에 확률을 줄 때, 극한으로 짐작한 바로 그 수가 나오게 합니다.

방법은 넓이를 재는 일과 비슷합니다. 모눈종이의 칸으로 딱 맞게 채워지지 않는 도형이라도, 안쪽을 채운 칸들과 바깥을 덮은 칸들의 넓이 차이를 얼마든지 줄일 수 있으면 넓이를 말할 수 있습니다. 여기서 칸은 유한 시각으로 정해지는 집합이고, (5)가 안팎에서 끼우는 방법입니다. (3)은 사건이 칸들의 가산 합집합이나 가산 교집합으로 적히면 끼울 필요도 없이 확률이 정해진다고 말합니다.

"거의 확실히"는 "반드시"와 다릅니다. 모두 뒷면인 경로도 공간의 원소이지만, 그런 경로의 집합은 확률이 $0$입니다. 이 말은 예외가 없다는 것이 아니라 예외가 확률로는 보이지 않을 만큼 작다는 뜻입니다.

모든 집합의 확률이 정해진다고는 말하지 않습니다. 그리고 끝없이 많은 사건을 다루는 (4)에서는 사건마다 확률이 정해진다는 것에 더해, 그 표현들이 하나의 족으로 주어져 있기를 요구합니다. 유한 시각으로 정해지는 집합들에서 출발하면 이 요구는 저절로 채워집니다.

## 성질의 증명

:::proof
[[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 번호를 "기댓값의 (n)"으로, [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 번호를 "적분의 (n)"으로 인용한다.

**(1)** (i) $E \in \mathcal{C}_{T,S}$이면 $\chi_E$는 단순함수이고 그 적분은 처음의 $P(E)$이다([[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (1)의 (iii), 적분의 (2)의 (iii)). $0 \le \chi_E \le 1$이므로 적분의 (2)의 (i)에서 둘째 문장이 나온다. (ii) $E$가 $P$-영집합이면 거의 모든 $x$에서 $\chi_E(x) = 0$이므로 적분의 (2)의 (ii)에 의해 $\chi_E$는 적분가능하고 적분이 $0$이다. 거꾸로 $\chi_E$가 적분가능하고 $\lVert \chi_E \rVert_1 = P(E) = 0$이면 적분의 (5)에 의해 거의 모든 $x$에서 $\chi_E(x) = 0$이고, 이것은 $E$가 $P$-영집합이라는 말이다. 둘째 문장은 조건이 거짓인 $x$의 집합 $N$에 이것을 쓴 것이다. $\chi_{S^T - N} = 1 - \chi_N$이므로 $P(N) = 0$인 것과 $P(S^T - N) = 1$인 것은 같다. (iii) 거의 모든 $x$에서 $\chi_E(x) = \chi_{E'}(x)$이므로 적분의 (2)의 (ii)에서 나온다.

**(2)** (i) $\chi_{S^T - E} = 1 - \chi_E$, $\chi_{E \cup E'} = \max\{\chi_E, \chi_{E'}\}$, $\chi_{E \cap E'} = \min\{\chi_E, \chi_{E'}\}$이고 $E - E' = E \cap (S^T - E')$이므로 적분의 (3)의 (i), (ii)에 의해 적분가능하다. 등식은 $\chi_{E \cup E'} + \chi_{E \cap E'} = \chi_E + \chi_{E'}$을 적분한 것이다. (ii) 거의 모든 $x$에서 $\chi_E(x) \le \chi_{E'}(x)$이므로 적분의 (2)의 (i)에서 나온다. (iii) $n$에 대한 귀납법으로 보인다. $n = 1$이면 분명하다. $U = E_1 \cup \dots \cup E_{n-1}$이면 $\chi_{U \cap E_n} \le \sum_{i=1}^{n-1} \chi_{E_i \cap E_n}$이므로 $P(U \cap E_n) = 0$이고, (i)의 등식에서 $P(U \cup E_n) = P(U) + P(E_n)$이다.

**(4)** (iv)부터 보인다. $k \in K$와 자연수 $n$에 대하여
$$
\begin{aligned}
G_{k,1} &= \chi_{E_{k,1}}, \\
G_{k,n} &= \max_{1 \le i \le n} \chi_{E_{k,i}} - \max_{1 \le i \le n-1} \chi_{E_{k,i}}
\end{aligned}
$$
($n \ge 2$)로 두자. 유한 개의 최댓값과 그 차이므로 기댓값의 (5)의 (ii)에 의해 $(G_{k,n})$의 급수 표현의 족이 주어진 족만으로 정해진다. $G_{k,n} \ge 0$이고 $\sum_{n=1}^{N} G_{k,n} = \max_{1 \le i \le N} \chi_{E_{k,i}} \le 1$이므로 $\sum_{n=1}^{\infty} \lVert G_{k,n} \rVert_1 \le 1$이다. 모든 $x$에서 $\sum_{n=1}^{\infty} G_{k,n}(x)$는 $\bigcup_{n=1}^{\infty} E_{k,n}$의 지시함수의 값이다. $K$가 가산이므로 기댓값의 (5)의 (iii)에 의해 합집합들의 족이 정해지고
$$
\begin{aligned}
P\Bigl(\bigcup_{n=1}^{\infty} E_{k,n}\Bigr) &= \sum_{n=1}^{\infty} \mathbb{E}(G_{k,n}) \\
&= \lim_{N \to \infty} P\Bigl(\bigcup_{n=1}^{N} E_{k,n}\Bigr)
\end{aligned}
$$
이다. 교집합의 지시함수는 $1$에서 여집합들의 합집합의 지시함수를 뺀 것이고, $\chi_{S^T - E_{k,n}} = 1 - \chi_{E_{k,n}}$들의 족도 기댓값의 (5)의 (ii)로 정해지므로 교집합의 족과 확률의 식도 얻는다.

(i) (iv)에서 $K$의 원소를 하나로 둔 것이다. (ii) (2)의 (i)의 등식에서 $P\bigl(\bigcup_{n=1}^{N} E_n\bigr) \le \sum_{n=1}^{N} P(E_n)$이고, 짝마다 교집합의 확률이 $0$이면 (2)의 (iii)에 의해 등호가 성립한다. $N$을 키우고 (i)을 쓴다. (iii) 기댓값의 (5)의 (iii)의 첫 주장을 $K$의 원소가 하나이고 $l$번째 함수가 $\chi_{E_l}$인 경우에 쓰면, 거의 확실히 $\sum_{l=1}^{\infty} \chi_{E_l}(x) < \infty$이다. 항이 $0$이나 $1$이므로 $1$인 항은 유한 개이다.

**(3)** $\mathcal{C}_{T,S}$의 원소들에는 진술에 적은 급수 표현의 족이 있으므로 (i)과 (ii)는 (4)의 (i)과 (ii)이다. (iii) $a$를 $k$로 보고 (4)의 (iv)를 쓰면 $\bigl(\bigcup_{b=1}^{\infty} A_{a,b}\bigr)_a$의 급수 표현의 족이 정해지므로, 여기에 (4)의 (i)을 쓴다. 다른 하나도 같다. 상극한과 하극한은 $b \ge a$이면 $A_{a,b} = A_b$로 두고, $b < a$이면 상극한에서는 $A_{a,b} = \emptyset$, 하극한에서는 $A_{a,b} = S^T$로 둔 것이다.

**(5)** (i) $k \in K$와 자연수 $i$마다 $\mathbb{E}(g_{k,m} - f_{k,m}) \le (\tfrac{1}{2})^i$인 가장 작은 자연수 $m$을 $m(k,i)$라 하고
$$
\begin{aligned}
d_{k,i} &= g_{k,m(k,i)} - f_{k,m(k,i)}, \\
F_{k,1} &= f_{k,m(k,1)}, \\
F_{k,i} &= f_{k,m(k,i)} - f_{k,m(k,i-1)} \quad (i \ge 2)
\end{aligned}
$$
로 두자. 기댓값의 (5)의 (ii)에 의해 $(d_{k,i})$와 $(F_{k,i})$의 급수 표현의 족이 정해진다. 거의 확실히 모든 $k$, $i$에서 $d_{k,i}(x) \ge 0$이므로 $\lVert d_{k,i} \rVert_1 = \mathbb{E}(d_{k,i}) \le (\tfrac{1}{2})^i$이다. 또 $f_{k,m(k,i)}(x)$와 $f_{k,m(k,i-1)}(x)$는 $h_k(x)$에서 각각 $d_{k,i}(x)$, $d_{k,i-1}(x)$ 이하만큼 아래에 있으므로 $|F_{k,i}(x)| \le d_{k,i}(x) + d_{k,i-1}(x)$이다. 따라서 모든 $k$에서 $\sum_{i=1}^{\infty} \lVert d_{k,i} \rVert_1$과 $\sum_{i=1}^{\infty} \lVert F_{k,i} \rVert_1$은 유한하다.

기댓값의 (5)의 (iii)의 첫 주장에 의해 거의 확실히 모든 $k$에서 $\sum_{i=1}^{\infty} d_{k,i}(x) < \infty$이고, 따라서 $d_{k,i}(x)$는 $i$가 커질 때 $0$으로 수렴한다. $0 \le h_k(x) - f_{k,m(k,i)}(x) \le d_{k,i}(x)$이므로 거의 확실히 모든 $k$에서
$$
\begin{aligned}
\sum_{i=1}^{\infty} F_{k,i}(x) &= \lim_{i \to \infty} f_{k,m(k,i)}(x) \\
&= h_k(x)
\end{aligned}
$$
이다. 기댓값의 (5)의 (iii)에 의해 $(h_k)$의 급수 표현의 족이 정해진다. $\mathbb{E}(f_{k,m}) \le \mathbb{E}(h_k) \le \mathbb{E}(g_{k,m})$은 단조성이고, 이런 실수가 둘이면 그 차가 모든 $\mathbb{E}(g_{k,m} - f_{k,m})$ 이하이므로 $0$이다.

(ii) $K$의 원소가 하나이고 $f_m = \chi_{A_m}$, $g_m = \chi_{B_m}$인 경우이다. $\mathbb{E}(g_m - f_m) = P(B_m - A_m)$이고, $P(A_m) \le P(E) \le P(B_m)$과 $P(B_m) - P(A_m) = P(B_m - A_m)$에서 $\sup$과 $\inf$에 대한 등식이 나온다.
:::

## 예시와 반례

:::example[언젠가 앞면]
공정한 동전을 끝없이 던지는 공간에서 $A_n$을 "처음 $n$번 안에 앞면이 나온다"라 합시다. $(A_n)$은 증가하고 $P(A_n) = 1 - (\tfrac{1}{2})^n$이므로, (3)의 (ii)에 의해 언젠가 앞면이 나올 확률은 $1$입니다. 거의 확실히 앞면이 나오지만, 뒷면만 나오는 경로도 공간에 들어 있습니다.
:::

:::example[끝없이 여러 번 나오는 앞면]
같은 공간에서 앞면이 끝없이 여러 번 나온다는 사건은 $\bigcap_{a=1}^{\infty} \bigcup_{b \ge a} \{x(b) = 1\}$이므로 (3)의 (iii)에 의해 확률이 정해집니다. $a$를 정하면 $a$번째부터 앞면이 한 번도 나오지 않을 확률은 $\lim_{n \to \infty} (\tfrac{1}{2})^n = 0$입니다. 따라서 $\bigcup_{b \ge a} \{x(b) = 1\}$의 확률은 모두 $1$이고, (4)의 (i)에 의해 교집합의 확률도 $1$입니다.
:::

:::counterexample[가산이 아닌 합집합]
같은 공간에서 경로 $x$ 하나로 된 집합 $\{x\}$는 처음 $n$번의 결과가 $x$와 같은 경로 전체의 집합에 들고, 이 집합의 확률은 $(\tfrac{1}{2})^n$입니다. $A_m = \emptyset$으로 두고 (5)의 (ii)로 끼우면 $P(\{x\}) = 0$입니다. 그러나 모든 $\{x\}$의 합집합은 전체이고 확률이 $1$입니다. (4)의 (ii)에서 사건들이 집합열로 늘어놓인다는 것을 빼면 결론이 깨질 수 있습니다.
:::

:::counterexample[확률의 합이 무한한 사건열]
(4)의 (iii)의 가정이 빠지면 결론이 깨질 수 있습니다. 같은 공간에서 $E_n$을 "$n$번째가 앞면이다"라 하면 $\sum_{n=1}^{\infty} P(E_n) = \sum_{n=1}^{\infty} \tfrac{1}{2} = \infty$이고, 앞의 예에서 보았듯이 거의 확실히 끝없이 많은 $E_n$이 일어납니다.
:::

## 확인 질문

:::check[어떤 사건의 확률이 $1$이면 그 사건은 모든 경로에서 일어나는가?]
아닙니다. 언젠가 앞면이 나온다는 사건의 확률은 $1$이지만 뒷면만 나오는 경로에서는 일어나지 않습니다. 확률이 $1$이라는 것은 예외인 경로의 집합이 $P$-영집합이라는 말입니다((1)의 (ii)).
:::

:::check[$E \cap E'$의 확률이 $0$이면 $E \cap E' = \emptyset$인가? 그때 $P(E \cup E')$은?]
교집합이 비어 있지 않아도 확률이 $0$일 수 있습니다. 그래도 (2)의 (i)의 등식에서 $P(E \cup E') = P(E) + P(E')$입니다. 그래서 (4)의 (ii)는 서로소가 아니라 교집합의 확률이 $0$이라는 것만 요구합니다.
:::
