---
title: 푸앵카레의 재귀 정리
title_en: Poincaré Recurrence Theorem
aliases: [푸앵카레 재귀 정리, 무한히 많이 돌아온다, Poincare recurrence theorem, Poincaré's recurrence theorem, infinite recurrence]
kind: theorem
field: dynamical-systems
msc: ["37B20", "37A05"]
level: undergrad
summary: "확률을 보존하는 변환을 되풀이하면 확률이 양수인 집합의 거의 모든 점이 그 집합으로 끝없이 많이 돌아온다는 것을 증명한다. 처음 몇 걸음 안에 돌아오지 않는 점들의 확률과 처음 돌아오는 때에 대한 유한한 어림에서 출발하여 덮개를 식으로 적는다."
requires: [measure-preserving-map, set-algebra-probability, null-sets-for-a-set-algebra, algebra-of-intervals-in-unit-interval, measure-preserving-map-examples, floor-function, iterates-of-a-map, geometric-series]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: 3절 Theorem 3.1, Corollary 3.2 (p.12), Corollary 3.3, 3.4 (p.13); 3.1절 Theorem 3.5 (p.13)
    checked: original
    note: "Theorem 3.1 은 확률이 양수인 집합 A 와 그 역상의 교집합의 확률이 양수인 때가 있다는 것, Corollary 3.2 는 그런 때가 1/μ(A) 이하에 있다는 것(증명은 Exercise 3.1), Corollary 3.3 과 3.4 는 거의 모든 점이 돌아온다는 것과 끝없이 많이 돌아온다는 것(뒤의 것은 Exercise 3.2)으로, (2), (3), (4)에 해당한다. 출처는 σ-대수의 가산 합집합의 측도를 쓴다. 이 항목은 유한 번의 어림 (1)에서 출발하여 덮개열을 적는다. Theorem 3.5 는 가산 기저를 갖는 위상공간에서 거의 모든 점이 자기 가까이로 돌아온다는 것이고, 예시 '거의 모든 점이 자기 가까이로 돌아온다'는 그것과 같은 발상이다."
  - ref: planetmath-ergodic-theory
    loc: "Poincaré recurrence theorem, 37B20-PoincareRecurrenceTheorem.tex:52–58, 62–66"
    checked: original
    note: "거의 모든 점이 돌아오고 끝없이 많이 돌아온다는 진술(:52–58)이 (3), (4)에 해당한다. 가산 기저를 갖는 하우스도르프 공간에서 거의 모든 점이 재귀점이라는 둘째 정리(:62–66)는 예시 '거의 모든 점이 자기 가까이로 돌아온다'와 같은 종류의 결론이다."
  - ref: afp-ergodic-theory
    loc: "Recurrence.thy 의 첫머리 설명 (:11–17), Poincare_recurrence_thm (:465)"
    checked: original
    note: "보존적인 변환에서 A 의 거의 모든 점이 A 로 돌아오고 끝없이 많이 돌아온다는 형식 증명이다. 유한한 측도를 보존하는 변환은 보존적이라는 것을 같은 파일의 앞에서 따로 증명한다고 적는다. 첫머리의 설명은 측도가 무한하면 보존적이 아닐 수 있다는 예로 ℤ 의 평행이동을 든다. 반례 '전체의 크기가 무한한 경우'도 ℤ 의 평행이동이다."
  - ref: shi-ergodic-theory-notes
    loc: Theorem 1.1 (p.3)
    checked: original
    note: "돌아오지 않는 점들의 집합의 역상들이 서로소라는 것으로 (3)을 보인다. (1)의 (i)은 이 생각을 처음 N 걸음에 쓴 것이다."
  - ref: mathlib4-ergodic-theory
    loc: "Dynamics/Ergodic/MeasurePreserving.lean 의 exists_mem_iterate_mem_of_measure_univ_lt_mul_measure (:213); Dynamics/Ergodic/Conservative.lean 의 MeasurePreserving.conservative (:61), measure_mem_forall_ge_image_notMem_eq_zero (:142), ae_mem_imp_frequently_image_mem (:156), ae_frequently_mem_of_mem_nhds (:194)"
    checked: original
    note: "MeasurePreserving.lean:213 은 전체의 측도가 A 의 측도의 n 배보다 작으면 0 < m < n 인 m 번 만에 A 로 돌아오는 A 의 점이 있다는 것으로 (2)에 해당한다. 유한한 측도를 보존하는 변환이 보존적이라는 것(:61)과 함께 읽으면 Conservative.lean:142 와 :156 은 (3), (4)에 해당한다. :194 는 가산 기저를 갖는 위상공간에서의 정리로, 예시 '거의 모든 점이 자기 가까이로 돌아온다'와 같은 종류의 결론이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
보측변환, 보측계와 $T^{-k}(A)$는 [[measure-preserving-map|보측변환]]의 것이고 반복 $T^k$은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이며, $\mu$-영 덮개열, $\mu$-영집합, $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu, T)$는 보측계이고 $A \in \mathcal{A}$이다. 자연수 $n$에 대하여 $T^n(x) \in A$일 때 $x$가 시각 $n$에 $A$로 **돌아온다**(return)고 한다. 시각 $0$은 세지 않는다.

**$N$번 안에 돌아오지 않는 점.** $0$ 이상인 정수 $N$에 대하여
$$
\begin{aligned}
A_{>N} &= \{x \in A : 1 \le n \le N\text{인 모든} \\
&\qquad \text{정수 } n\text{에서 } T^n(x) \notin A\} \\
&= A - \bigcup_{n=1}^{N} T^{-n}(A)
\end{aligned}
$$
로 둔다. $A_{>0} = A$이다. 또 $A_\infty = \{x \in A : \text{모든 자연수 } n\text{에서 } T^n(x) \notin A\}$, 곧 $A$로 한 번도 돌아오지 않는 $A$의 점 전체의 집합으로 둔다.

다음이 성립한다.

1. (유한 번의 어림) $N$이 $0$ 이상인 정수라 하자.
   - (i) $A_{>N} \in \mathcal{A}$이고 $A_\infty \subseteq A_{>N+1} \subseteq A_{>N}$이다. $0 \le i \le N$인 정수 $i$들의 집합 $T^{-i}(A_{>N})$은 서로소이다.
   - (ii) $(N + 1)\,\mu(A_{>N}) \le 1$이다.
2. (처음 돌아오는 때) $\mu(A) > 0$이면 $1 \le n \le \dfrac{1}{\mu(A)}$이고 $\mu(A \cap T^{-n}(A)) > 0$인 정수 $n$이 있다. 특히 $x \in A$이고 $T^n(x) \in A$인 $x$가 있다.
3. (거의 모든 점이 돌아온다) $j$번째 항이 $A_{>2^j}$인 집합열은 총합이 $1$ 이하인 $A_\infty$의 $\mu$-영 덮개열이다. 따라서 $\mu$-거의 모든 $x$에서, $x \in A$이면 $x$는 $A$로 돌아온다.
4. (끝없이 많이 돌아온다) $\mu$-거의 모든 $x \in X$에서, $\{k \in \mathbb{Z} : k \ge 0,\ T^k(x) \in A\}$는 공집합이거나 무한집합이다. 특히 $\mu$-거의 모든 $x$에서, $x \in A$이면 $x$는 끝없이 많은 시각에 $A$로 돌아온다.
5. (집합열에 대하여 한꺼번에) $(A_m)$이 $\mathcal{A}$의 원소로 된 집합열이면, $\mu$-거의 모든 $x$에서 다음이 성립한다. $x \in A_m$인 모든 자연수 $m$에 대하여 $x$는 끝없이 많은 시각에 $A_m$으로 돌아온다.
:::

:::english
Measure-preserving maps, measure-preserving systems and $T^{-k}(A)$ are as in the entry on measure-preserving maps, the iterates $T^k$ are as in the entry on iterates and orbits, and $\mu$-null cover sequences, $\mu$-null sets and "$\mu$-almost everywhere" are as in the entry on null sets for a set-algebra probability space. Below, $(X, \mathcal{A}, \mu, T)$ is a measure-preserving system and $A \in \mathcal{A}$. For a natural number $n$, we say that $x$ **returns** to $A$ at time $n$ if $T^n(x) \in A$. Time $0$ is not counted.

**Points not returning within $N$ steps.** For an integer $N \ge 0$ put
$$
\begin{aligned}
A_{>N} &= \{x \in A : T^n(x) \notin A \text{ for every} \\
&\qquad \text{integer } n \text{ with } 1 \le n \le N\} \\
&= A - \bigcup_{n=1}^{N} T^{-n}(A).
\end{aligned}
$$
Then $A_{>0} = A$. Also put $A_\infty = \{x \in A : T^n(x) \notin A \text{ for every natural number } n\}$, the set of all points of $A$ that never return to $A$.

The following hold.

1. (Finite estimate) Let $N$ be an integer $\ge 0$.
   - (i) $A_{>N} \in \mathcal{A}$ and $A_\infty \subseteq A_{>N+1} \subseteq A_{>N}$. The sets $T^{-i}(A_{>N})$, for the integers $i$ with $0 \le i \le N$, are pairwise disjoint.
   - (ii) $(N + 1)\,\mu(A_{>N}) \le 1$.
2. (Time of a first return) If $\mu(A) > 0$, there is an integer $n$ with $1 \le n \le \dfrac{1}{\mu(A)}$ and $\mu(A \cap T^{-n}(A)) > 0$. In particular there is an $x$ with $x \in A$ and $T^n(x) \in A$.
3. (Almost every point returns) The sequence of sets whose $j$-th term is $A_{>2^j}$ is a $\mu$-null cover sequence of $A_\infty$ with total at most $1$. Hence for $\mu$-almost every $x$, if $x \in A$, then $x$ returns to $A$.
4. (Infinitely many returns) For $\mu$-almost every $x \in X$, the set $\{k \in \mathbb{Z} : k \ge 0,\ T^k(x) \in A\}$ is either empty or infinite. In particular, for $\mu$-almost every $x$, if $x \in A$, then $x$ returns to $A$ at infinitely many times.
5. (A sequence of sets at once) If $(A_m)$ is a sequence of elements of $\mathcal{A}$, then for $\mu$-almost every $x$ the following holds. For every natural number $m$ with $x \in A_m$, $x$ returns to $A_m$ at infinitely many times.
:::

## 직관

$A$에서 출발하여 $A$로 다시는 돌아오지 않는 점들이 있다고 합시다. 이 점들의 집합 $A_\infty$를 $T$로 거슬러 옮긴 $T^{-1}(A_\infty)$, $T^{-2}(A_\infty)$, …는 서로 겹치지 않습니다. 겹친다면 $A_\infty$의 어떤 점이 나중에 다시 $A$에 드는 셈이기 때문입니다. 겹치지 않으면서 크기가 모두 같은 양수인 집합들을 전체의 크기가 $1$인 공간에 끝없이 넣을 수는 없습니다. 그래서 $A_\infty$의 크기는 $0$일 수밖에 없습니다.

$A_\infty$는 $\mathcal{A}$의 원소가 아닐 수 있으므로 그 확률을 바로 말하지 않습니다. 대신 $N$걸음까지만 봅니다. $N$걸음 안에 돌아오지 않는 점들의 집합 $A_{>N}$은 $\mathcal{A}$의 원소이고, 서로소인 $N + 1$개의 역상을 가지므로 확률이 $\tfrac{1}{N + 1}$ 이하입니다. $N$을 $2, 4, 8, \dots$로 잡으면 이 집합들이 $A_\infty$를 덮는 작은 덮개가 됩니다.

이 논법에 쓴 것은 전체의 확률이 유한하다는 것과 $T$가 확률을 보존한다는 것뿐입니다. $T$가 어떤 변환인지는 묻지 않습니다. 그 대신 점마다 언제 돌아오는지, 전체 시간 가운데 어느 비율만큼 $A$에 머무는지는 이 정리가 말해 주지 않습니다.

## 증명

:::idea
서로소인 역상 $N + 1$개를 전체의 확률 $1$ 안에 넣어 (1)을 얻는다. (2)와 (3)은 (1)에서 바로 나온다. (4)에서는 $A$에 유한 번만 들르는 점을 마지막으로 들르는 때까지 옮기면 $A_\infty$의 점이 된다는 것을 쓴다.
:::

:::hint
(1)의 (i)에서 $x$가 $i < j$인 두 역상에 함께 든다고 하고 점 $T^i(x)$를 본다.
:::

:::hint
(2)에서 $\tfrac{1}{\mu(A)}$ 이하인 모든 $n$에서 교집합의 확률이 $0$이라고 하면 $\mu(A_{>N}) = \mu(A)$가 되는 큰 $N$이 있다.
:::

:::proof
집합대수와 확률의 성질은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 번호를 써서 "확률의 (n)"으로 인용한다.

**(1)** (i) $T^{-n}(A) \in \mathcal{A}$이므로([[measure-preserving-map|보측변환]]의 (1)의 (ii)) 확률의 (1)에 의해 $A_{>N} \in \mathcal{A}$이다. 포함관계는 정의에서 나온다. $0 \le i < j \le N$이고 $x$가 $T^{-i}(A_{>N})$과 $T^{-j}(A_{>N})$에 모두 든다고 하자. $y = T^i(x)$는 $A_{>N}$의 원소이고 $T^{j-i}(y) = T^j(x) \in A_{>N} \subseteq A$이다. 그런데 $1 \le j - i \le N$이므로 $y \in A_{>N}$에 어긋난다.

(ii) (i)의 $N + 1$개의 서로소인 집합의 확률은 모두 $\mu(A_{>N})$이므로 확률의 (2)의 (ii)에 의해 $(N + 1)\,\mu(A_{>N})$은 그 합집합의 확률이고 $1$ 이하이다.

**(2)** $N = \lfloor 1/\mu(A) \rfloor$라 하자. $\mu(A) \le 1$이므로 $N \ge 1$이고, $N + 1 > 1/\mu(A)$이므로([[floor-function|바닥 함수]]의 (1)) $(N + 1)\,\mu(A) > 1$이다. $1 \le n \le N$인 모든 정수 $n$에서 $\mu(A \cap T^{-n}(A)) = 0$이라 하자. $A - A_{>N}$은 $A \cap T^{-n}(A)$($1 \le n \le N$)들의 합집합이므로 확률의 (2)의 (v)에 의해 확률이 $0$이고 $\mu(A_{>N}) = \mu(A)$이다. 그러면 $(N + 1)\,\mu(A_{>N}) > 1$이 되어 (1)의 (ii)에 어긋난다. 따라서 $1 \le n \le N$이고 $\mu(A \cap T^{-n}(A)) > 0$인 $n$이 있다. 확률이 양수인 집합은 공집합이 아니므로 끝 문장이 성립한다.

**(3)** (1)의 (i)에 의해 $A_\infty$의 모든 점은 모든 $A_{>2^j}$에 든다. (1)의 (ii)에 의해 $\mu(A_{>2^j}) \le \frac{1}{2^j + 1} \le (1/2)^j$이므로 총합은 $\sum_{j=1}^{\infty} (1/2)^j = 1$ 이하이다([[geometric-series|등비급수]]의 (2)). 곧 $A_\infty$는 $\mu$-영집합이다. $x \in A$이고 $x$가 $A$로 돌아오지 않는 것은 정확히 $x \in A_\infty$일 때이다.

**(4)** $x$에서 $K(x) = \{k \in \mathbb{Z} : k \ge 0,\ T^k(x) \in A\}$라 하자. $K(x)$가 공집합이 아닌 유한집합이면 가장 큰 원소 $k$가 있고, $T^k(x) \in A$이며 모든 자연수 $n$에서 $T^n(T^k(x)) = T^{k+n}(x) \notin A$이므로 $T^k(x) \in A_\infty$이다. 따라서 이런 $x$ 전체의 집합 $F$는 궤도가 $A_\infty$를 지나는 점의 집합에 포함되고, 보측변환의 (4)의 (ii)와 영집합의 부분집합이 영집합이라는 것에 의해 $\mu$-영집합이다. $x \in A$이면 $0 \in K(x)$이므로 $K(x)$는 공집합이 아니다. 따라서 $x \notin F$이면 $K(x)$는 무한집합이고, $0$을 빼도 무한집합이다.

**(5)** $m$마다 $A$ 대신 $A_m$을 써서 (4)의 $F$를 $F_m$으로 쓴다. (3)의 덮개열은 $A_m$과 $T$에서 식으로 정해지고, $k$번째 집합이 $T^{-(k-1)}((A_m)_\infty)$인 집합열의 덮개열의 족은 $T^{-(k-1)}\bigl((A_m)_{>2^j}\bigr)$들이다. [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (3)은 이 족에서 $F_m$의 $\mu$-영 덮개열 하나를 식으로 정한다. 이렇게 모든 $m$에서 $F_m$의 덮개열이 주어졌으므로 같은 번호를 다시 쓰면 $\bigcup_{m=1}^{\infty} F_m$은 $\mu$-영집합이다. 이 합집합에 들지 않는 $x$에서는 (4)의 증명에 의해, $x \in A_m$인 모든 $m$에서 $x$가 $A_m$으로 끝없이 많이 돌아온다.
:::

## 예시와 반례

:::example[거의 모든 점이 자기 가까이로 돌아온다]
$T$를 단위구간의 확률공간 $([0, 1), \mathcal{I}, \lambda)$([[algebra-of-intervals-in-unit-interval|구간들의 집합대수]])의 보측변환이라 합시다. 자연수 $m$은 $m = 2^j + i$이고 $0 \le i < 2^j$인 정수 $j \ge 0$, $i$로 꼭 한 가지로 적힙니다. 이 $m$에 대하여 $A_m = [i2^{-j}, (i + 1)2^{-j})$이라 하면, $j$마다 $[0, 1)$의 모든 점이 길이 $2^{-j}$인 이런 구간 하나에 듭니다. (5)에 의해 $\lambda$-거의 모든 $x$는 자기가 든 모든 $A_m$으로 끝없이 많이 돌아옵니다. 따라서 $\lambda$-거의 모든 $x$에서, 모든 양의 실수 $\varepsilon$에 대하여 $|T^n(x) - x| < \varepsilon$인 자연수 $n$이 끝없이 많습니다. 회전과 $b$배 사상([[measure-preserving-map-examples|보측변환의 예]])에서도 그렇습니다.
:::

:::example[처음 돌아오는 때의 어림은 줄일 수 없다]
$m$이 자연수이고 $X = \{0, 1, \dots, m - 1\}$에 점마다 확률 $\tfrac{1}{m}$을 준 다음, $T$가 $x$를 $x + 1$로, $m - 1$을 $0$으로 보낸다고 합시다. $T$는 전단사이므로 보측변환입니다([[measure-preserving-map-examples|보측변환의 예]]의 (3)). $A = \{0\}$이면 $\tfrac{1}{\mu(A)} = m$이고, 처음 돌아오는 때는 정확히 $m$입니다. (2)의 어림 $n \le \tfrac{1}{\mu(A)}$에서 등호가 성립하는 예입니다.
:::

:::example[돌아오지 않는 점이 있는 경우]
2배 사상 $T_2$([[measure-preserving-map-examples|보측변환의 예]])와 $A = [\tfrac{1}{2}, 1)$을 봅시다. $x \in A$가 $N$걸음 안에 돌아오지 않는 것은 정확히 $\tfrac{1}{2} \le x < \tfrac{1}{2} + (\tfrac{1}{2})^{N+1}$일 때이므로 $\lambda(A_{>N}) = (\tfrac{1}{2})^{N+1}$이고, 이것은 $\tfrac{1}{N+1}$ 이하입니다. $A_\infty$는 점 $\tfrac{1}{2}$ 하나로 된 집합입니다. $\tfrac{1}{2}$은 $0$으로 가서 거기에 머뭅니다. "거의 모든"을 "모든"으로 바꿀 수 없습니다.
:::

:::counterexample[전체의 크기가 무한한 경우]
$\mathbb{Z}$에서 $S(n) = n + 1$이라 하고 부분집합의 크기를 원소의 개수로 잽시다(무한집합이면 $\infty$). $S$는 전단사이므로 모든 부분집합 $A$에서 $S^{-1}(A)$의 크기가 $A$와 같습니다. 그러나 $\{0\}$은 크기가 $1$인데 $0$은 $\{0\}$으로 돌아오지 않습니다. 전체의 크기가 $\infty$이어서 (1)의 (ii)의 어림이 성립하지 않습니다.
:::

:::counterexample[확률을 보존하지 않는 경우]
$[0, 1)$에서 $H(x) = \tfrac{x}{2}$이고 $A = [\tfrac{1}{2}, 1)$이면, $H$의 값은 모두 $\tfrac{1}{2}$보다 작으므로 $A$의 어떤 점도 $A$로 돌아오지 않습니다. $A$의 길이는 $\tfrac{1}{2}$입니다.
:::

## 확인 질문

:::check[$A$의 거의 모든 점은 짝수인 시각에도 $A$로 돌아오는가?]
그렇습니다. $T^2$도 보측변환이므로([[measure-preserving-map|보측변환]]의 (1)의 (ii)) $T$ 대신 $T^2$에 (4)를 쓰면, $\mu$-거의 모든 $x$에서 $x \in A$이면 $T^{2n}(x) \in A$인 자연수 $n$이 끝없이 많습니다.
:::

:::check[$\mu(A) > 0$이면 모든 자연수 $n$에서 $\mu(A \cap T^{-n}(A)) > 0$인가?]
그렇지 않을 수 있습니다. $X = \{0, 1\}$에 점마다 확률 $\tfrac{1}{2}$을 주고 $T$가 두 점을 바꾼다고 하면, $A = \{0\}$에서 $n$이 홀수일 때 $A \cap T^{-n}(A) = \emptyset$입니다. (2)는 그런 $n$이 $\tfrac{1}{\mu(A)} = 2$ 이하에 하나는 있다는 것이고, 여기서는 $n = 2$입니다.
:::
