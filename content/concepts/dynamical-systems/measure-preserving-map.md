---
title: 보측변환
title_en: Measure-Preserving Maps
aliases: [확률을 보존하는 변환, 보측계, 시간 평균, 방문 비율, measure-preserving map, measure-preserving transformation, measure-preserving system, time average, Birkhoff average]
kind: definition
field: dynamical-systems
msc: ["37A05", "28D05"]
level: undergrad
summary: "집합대수 확률공간에서 자기 자신으로 가는 함수 가운데 집합대수의 원소의 역상이 다시 원소이고 확률이 같은 것을 보측변환이라 하고, 합성과 반복, 간단한 집합들로 하는 판정, 적분과 영집합이 보존된다는 것, 함숫값의 시간 평균을 정하고 그 기본 성질을 증명한다."
requires: [set-algebra-probability, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, integral-on-a-set-algebra, measurable-function, indicator-function, image-and-preimage, function-composition, inverse-function, iterates-of-a-map, sum-over-a-finite-set, mathematical-induction, algebra-of-intervals-in-unit-interval, set-algebra-probability-from-a-measure-space]
sources:
  - ref: kocsard-ergodic-theory
    loc: 1.1절 (p.5); 2.2절 Exercise 2.2 와 그 뒤의 정의 (p.9)
    checked: original
    note: "출처는 σ-대수 위의 확률측도에서 모든 가측집합의 역상의 측도가 그 집합의 측도와 같은 가측사상을 다루고, 반복을 항등함수에서 시작하여 합성으로 정한다(p.5). p.9 에서는 두 측도공간 사이의 보측사상도 정한다. 이 항목은 σ-대수 대신 집합대수를 쓰고, 한 공간에서 자기 자신으로 가는 변환만 다룬다. Exercise 2.2 는 값이 0 이상인 가측함수를 사상과 합성한 것의 적분이 밀어낸 측도에 대한 적분과 같다는 것으로, 보측변환이면 (5)의 적분 등식의 꼴이 된다."
  - ref: mathlib4-ergodic-theory
    loc: "Dynamics/Ergodic/MeasurePreserving.lean 의 MeasurePreserving (:44), id (:55), symm (:72), comp (:98), measure_preimage (:143), preimage_null (:165), iterate (:193)"
    checked: original
    note: "항등함수, 합성, 반복이 보측이라는 것((1)의 (i)과 (ii)), 양쪽으로 가측인 전단사가 보측이면 역함수도 보측이라는 것((1)의 (iii))과 확률이 0 인 집합의 역상의 확률이 0 이라는 것((4)의 (i)에 해당)은 출처에 정리로 있다. 출처의 측도는 σ-대수 위의 것이고, 이 항목의 (4)는 집합대수의 원소가 아닐 수도 있는 영집합을 덮개열로 다룬다."
  - ref: neri-finitely-additive-ergodic
    loc: 2.1절, Proposition 2.4 (p.6–7)
    checked: original
    note: "출처의 Proposition 2.4 는 집합대수 위의 유한 가법적인 확률에서 적분가능한 함수와 역이 있는 보측변환의 합성이 적분가능하고 적분이 같다는 것이다. (5)는 이 사이트의 적분가능의 정의에서 같은 결론을 급수 표현으로 보이고, 역이 있다고 가정하지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 단순함수와 $\int f\,d\mu$, $\langle f, g \rangle$, $\lVert f \rVert_1$, $\lVert f \rVert_2$, $\lVert f \rVert_\infty$는 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이다. $\mu$-영 덮개열과 그 총합, $\mu$-영집합, $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이고, 적분가능한 함수와 급수 표현은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이다. 역상은 [[image-and-preimage|상과 역상]], 합성 $f \circ T$는 [[function-composition|함수의 합성]], $X$ 위의 항등함수 $i_X$는 [[inverse-function|역함수]], 반복 $T^k$($T^0 = i_X$)은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이다. $X$ 위의 실숫값 함수의 연산은 [[measurable-function|가측함수]], 지시함수는 [[indicator-function|지시함수]]의 것이다. $\sum_{k=0}^{n-1}$은 유한집합 $\{0, 1, \dots, n - 1\}$ 위의 합이다([[sum-over-a-finite-set|유한집합 위의 합]]). 아래에서 $(X, \mathcal{A}, \mu)$는 집합대수 확률공간이다.

**보측변환.** 함수 $T : X \to X$가 $(X, \mathcal{A}, \mu)$의 **보측변환**(measure-preserving map)인 것은 정확히 모든 $A \in \mathcal{A}$에서
$$
T^{-1}(A) \in \mathcal{A}, \qquad \mu(T^{-1}(A)) = \mu(A)
$$
일 때이다. 이때 네 쌍 $(X, \mathcal{A}, \mu, T)$를 **보측계**(measure-preserving system)라 한다. $T$가 단사이거나 전사라고 가정하지 않는다.

**반복의 역상.** $0$ 이상인 정수 $k$와 $A \subseteq X$에 대하여 $T^k$에 의한 역상을 $T^{-k}(A) = \{x \in X : T^k(x) \in A\}$로 쓴다. $T^{-0}(A) = A$이고, $0$ 이상인 모든 정수 $k$, $l$에서 $T^{-(k+l)}(A) = T^{-k}(T^{-l}(A))$이다. [[iterates-of-a-map|함수의 반복과 궤도]]에서 $A$가 $T$-불변이라는 것은 $T(A) \subseteq A$, 곧 $A \subseteq T^{-1}(A)$라는 뜻이다. 이보다 강한 조건 $T^{-1}(A) = A$는 늘 이 식으로 적는다.

**시간 평균.** 함수 $T : X \to X$와 $X$ 위의 실숫값 함수 $f$, 자연수 $n$에 대하여
$$
\begin{aligned}
\operatorname{Av}_n f(x) &= \frac{1}{n} \sum_{k=0}^{n-1} f(T^k(x)) \\
&= \frac{1}{n}\bigl(f(x) + f(T(x)) \\
&\qquad + \cdots + f(T^{n-1}(x))\bigr)
\end{aligned}
$$
로 정한 실숫값 함수 $\operatorname{Av}_n f$를 $f$의 **$n$번째 시간 평균**(time average)이라 한다. $T$를 밝혀야 하면 $\operatorname{Av}_n^T f$로 쓴다.

다음이 성립한다. (1)의 (iii), (iv)와 (3)–(5)에서, 그리고 (6)의 (ii)와 (iii)에서 $T$는 $(X, \mathcal{A}, \mu)$의 보측변환이다. $\alpha$, $\beta$는 실수이다.

1. (항등함수, 합성, 반복, 역)
   - (i) $i_X$는 보측변환이다. $S$, $T$가 보측변환이면 $S \circ T$도 보측변환이다.
   - (ii) $T$가 보측변환이면 $0$ 이상인 모든 정수 $k$에서 $T^k$은 보측변환이다. 곧 $A \in \mathcal{A}$이면 $T^{-k}(A) \in \mathcal{A}$이고 $\mu(T^{-k}(A)) = \mu(A)$이다.
   - (iii) $T$가 전단사이고 모든 $A \in \mathcal{A}$에서 $T(A) \in \mathcal{A}$이면, 역함수도 보측변환이다. 곧 $\mu(T(A)) = \mu(A)$이다.
   - (iv) (상의 확률) $A$와 $T(A)$가 모두 $\mathcal{A}$의 원소이면 $\mu(A) \le \mu(T(A))$이다. 등호는 성립하지 않을 수 있다.
2. (간단한 집합들로 하는 판정) $\mathcal{G} \subseteq \mathcal{A}$이고 $\mathcal{A}$의 모든 원소가 $\mathcal{G}$의 서로소인 유한 개의 원소의 합집합이라 하자. 함수 $T : X \to X$가 모든 $G \in \mathcal{G}$에서 $T^{-1}(G) \in \mathcal{A}$이고 $\mu(T^{-1}(G)) = \mu(G)$이면 $T$는 보측변환이다.
3. (단순함수) $f$, $g$가 단순함수이면 $f \circ T$는 단순함수이고
   $$
   \begin{gathered}
   \int f \circ T\,d\mu = \int f\,d\mu, \\
   \langle f \circ T, g \circ T \rangle = \langle f, g \rangle, \\
   \lVert f \circ T \rVert_1 = \lVert f \rVert_1, \\
   \lVert f \circ T \rVert_2 = \lVert f \rVert_2, \\
   \lVert f \circ T \rVert_\infty \le \lVert f \rVert_\infty
   \end{gathered}
   $$
   이다. $A \subseteq X$이면 $0$ 이상인 모든 정수 $k$에서 $\chi_A \circ T^k = \chi_{T^{-k}(A)}$이다.
4. (영집합) $E \subseteq X$가 $\mu$-영집합이고 $(A_n)$이 그 $\mu$-영 덮개열이라 하자.
   - (i) $0$ 이상인 모든 정수 $k$에서 $n$번째 항이 $T^{-k}(A_n)$인 집합열은 $T^{-k}(E)$의 $\mu$-영 덮개열이고 총합은 $(A_n)$의 총합과 같다.
   - (ii) 궤도가 $E$를 한 번이라도 지나는 점의 집합 $\{x \in X : T^k(x) \in E\text{인 정수 } k \ge 0\text{이 있다}\}$는 $\mu$-영집합이다.
   - (iii) 조건 $P(x)$가 $\mu$-거의 모든 $x$에서 성립하면, $\mu$-거의 모든 $x$에서 "$0$ 이상인 모든 정수 $k$에 대하여 $P(T^k(x))$"가 성립한다.
5. (적분가능한 함수) $f$가 적분가능하고 $(\varphi_j)$가 $f$의 급수 표현이면, $j$번째 항이 $\varphi_j \circ T$인 단순함수열은 $f \circ T$의 급수 표현이다. 따라서 $f \circ T$는 적분가능하고 $\int f \circ T\,d\mu = \int f\,d\mu$, $\lVert f \circ T \rVert_1 = \lVert f \rVert_1$이다.
6. (시간 평균) $f$, $g$는 $X$ 위의 실숫값 함수이고 $n$은 자연수이다.
   - (i) $T$가 $X$에서 $X$로의 함수이면 $\operatorname{Av}_n(\alpha f + \beta g) = \alpha \operatorname{Av}_n f + \beta \operatorname{Av}_n g$이고, 모든 점에서 $|\operatorname{Av}_n f| \le \operatorname{Av}_n |f|$이다. 모든 점에서 $f \le g$이면 모든 점에서 $\operatorname{Av}_n f \le \operatorname{Av}_n g$이다. 모든 $x \in X$에서
     $$
     \begin{aligned}
     &\operatorname{Av}_n f(T(x)) \\
     &\ = \operatorname{Av}_n (f \circ T)(x) \\
     &\ = \operatorname{Av}_n f(x) \\
     &\quad + \tfrac{1}{n}\bigl(f(T^n(x)) - f(x)\bigr)
     \end{aligned}
     $$
     이다. 특히 모든 점에서 $f \circ T = f$이면 $\operatorname{Av}_n f = f$이다. $A \subseteq X$이면 $\operatorname{Av}_n \chi_A(x) = \dfrac{1}{n}\,\bigl|\{k \in \mathbb{Z} : 0 \le k < n,\ T^k(x) \in A\}\bigr|$이다. 이것을 $A$의 **방문 비율**이라 한다.
   - (ii) $f$가 단순함수이면 $\operatorname{Av}_n f$는 단순함수이고, $p$가 $1$, $2$, $\infty$ 가운데 하나이면 $\lVert \operatorname{Av}_n f \rVert_p \le \lVert f \rVert_p$이다.
   - (iii) $f$가 적분가능하면 $\operatorname{Av}_n f$는 적분가능하고 $\int \operatorname{Av}_n f\,d\mu = \int f\,d\mu$, $\lVert \operatorname{Av}_n f \rVert_1 \le \lVert f \rVert_1$이다.
:::

:::english
Set-algebra probability spaces are as in the entry on algebras of sets and probabilities on them, and simple functions, $\int f\,d\mu$, $\langle f, g \rangle$, $\lVert f \rVert_1$, $\lVert f \rVert_2$ and $\lVert f \rVert_\infty$ are as in the entry on simple functions on an algebra of sets. $\mu$-null cover sequences and their totals, $\mu$-null sets and "$\mu$-almost everywhere" are as in the entry on null sets for a set-algebra probability space, and integrable functions and series representations are as in the entry on integrable functions on an algebra of sets. Preimages are as in the entry on images and preimages, the composition $f \circ T$ as in the entry on composition of functions, the identity function $i_X$ on $X$ as in the entry on inverse functions, and the iterates $T^k$ ($T^0 = i_X$) as in the entry on iterates and orbits. Operations on real-valued functions on $X$ are as in the entry on measurable functions, and indicator functions as in the entry on them. $\sum_{k=0}^{n-1}$ is the sum over the finite set $\{0, 1, \dots, n - 1\}$ in the sense of the entry on sums over finite sets. Below, $(X, \mathcal{A}, \mu)$ is a set-algebra probability space.

**Measure-preserving maps.** A function $T : X \to X$ is a **measure-preserving map** of $(X, \mathcal{A}, \mu)$ if and only if for every $A \in \mathcal{A}$
$$
T^{-1}(A) \in \mathcal{A}, \qquad \mu(T^{-1}(A)) = \mu(A).
$$
In that case the quadruple $(X, \mathcal{A}, \mu, T)$ is called a **measure-preserving system**. $T$ is not assumed to be injective or surjective.

**Preimages under iterates.** For an integer $k \ge 0$ and $A \subseteq X$ we write $T^{-k}(A) = \{x \in X : T^k(x) \in A\}$ for the preimage under $T^k$. Then $T^{-0}(A) = A$, and $T^{-(k+l)}(A) = T^{-k}(T^{-l}(A))$ for all integers $k, l \ge 0$. In the entry on iterates and orbits, that $A$ is $T$-invariant means $T(A) \subseteq A$, that is, $A \subseteq T^{-1}(A)$. The stronger condition $T^{-1}(A) = A$ is always written as this formula.

**Time averages.** For a function $T : X \to X$, a real-valued function $f$ on $X$ and a natural number $n$, the real-valued function $\operatorname{Av}_n f$ defined by
$$
\begin{aligned}
\operatorname{Av}_n f(x) &= \frac{1}{n} \sum_{k=0}^{n-1} f(T^k(x)) \\
&= \frac{1}{n}\bigl(f(x) + f(T(x)) \\
&\qquad + \cdots + f(T^{n-1}(x))\bigr)
\end{aligned}
$$
is called the **$n$-th time average** of $f$. If $T$ has to be specified, we write $\operatorname{Av}_n^T f$.

The following hold. In (1)(iii), (iv), in (3)–(5), and in (6)(ii) and (iii), $T$ is a measure-preserving map of $(X, \mathcal{A}, \mu)$. $\alpha$, $\beta$ are real numbers.

1. (Identity, composition, iterates, inverse)
   - (i) $i_X$ is a measure-preserving map. If $S$, $T$ are measure-preserving maps, so is $S \circ T$.
   - (ii) If $T$ is a measure-preserving map, then $T^k$ is a measure-preserving map for every integer $k \ge 0$. That is, if $A \in \mathcal{A}$, then $T^{-k}(A) \in \mathcal{A}$ and $\mu(T^{-k}(A)) = \mu(A)$.
   - (iii) If $T$ is a bijection and $T(A) \in \mathcal{A}$ for every $A \in \mathcal{A}$, then the inverse function is also a measure-preserving map. That is, $\mu(T(A)) = \mu(A)$.
   - (iv) (Probability of images) If $A$ and $T(A)$ are both elements of $\mathcal{A}$, then $\mu(A) \le \mu(T(A))$. Equality may fail.
2. (A test on simple sets) Let $\mathcal{G} \subseteq \mathcal{A}$, and suppose that every element of $\mathcal{A}$ is a union of finitely many pairwise disjoint elements of $\mathcal{G}$. If a function $T : X \to X$ satisfies $T^{-1}(G) \in \mathcal{A}$ and $\mu(T^{-1}(G)) = \mu(G)$ for every $G \in \mathcal{G}$, then $T$ is a measure-preserving map.
3. (Simple functions) If $f$, $g$ are simple functions, then $f \circ T$ is a simple function and
   $$
   \begin{gathered}
   \int f \circ T\,d\mu = \int f\,d\mu, \\
   \langle f \circ T, g \circ T \rangle = \langle f, g \rangle, \\
   \lVert f \circ T \rVert_1 = \lVert f \rVert_1, \\
   \lVert f \circ T \rVert_2 = \lVert f \rVert_2, \\
   \lVert f \circ T \rVert_\infty \le \lVert f \rVert_\infty.
   \end{gathered}
   $$
   If $A \subseteq X$, then $\chi_A \circ T^k = \chi_{T^{-k}(A)}$ for every integer $k \ge 0$.
4. (Null sets) Let $E \subseteq X$ be a $\mu$-null set and let $(A_n)$ be a $\mu$-null cover sequence of $E$.
   - (i) For every integer $k \ge 0$, the sequence whose $n$-th term is $T^{-k}(A_n)$ is a $\mu$-null cover sequence of $T^{-k}(E)$, and its total equals the total of $(A_n)$.
   - (ii) The set $\{x \in X : \text{there is an integer } k \ge 0 \text{ with } T^k(x) \in E\}$ of points whose orbit passes through $E$ at least once is a $\mu$-null set.
   - (iii) If a condition $P(x)$ holds for $\mu$-almost every $x$, then for $\mu$-almost every $x$ it is true that "$P(T^k(x))$ for every integer $k \ge 0$".
5. (Integrable functions) If $f$ is integrable and $(\varphi_j)$ is a series representation of $f$, then the sequence of simple functions whose $j$-th term is $\varphi_j \circ T$ is a series representation of $f \circ T$. Hence $f \circ T$ is integrable, $\int f \circ T\,d\mu = \int f\,d\mu$ and $\lVert f \circ T \rVert_1 = \lVert f \rVert_1$.
6. (Time averages) Let $f$, $g$ be real-valued functions on $X$ and let $n$ be a natural number.
   - (i) If $T$ is a function from $X$ to $X$, then $\operatorname{Av}_n(\alpha f + \beta g) = \alpha \operatorname{Av}_n f + \beta \operatorname{Av}_n g$, and $|\operatorname{Av}_n f| \le \operatorname{Av}_n |f|$ at every point. If $f \le g$ at every point, then $\operatorname{Av}_n f \le \operatorname{Av}_n g$ at every point. For every $x \in X$
     $$
     \begin{aligned}
     &\operatorname{Av}_n f(T(x)) \\
     &\ = \operatorname{Av}_n (f \circ T)(x) \\
     &\ = \operatorname{Av}_n f(x) \\
     &\quad + \tfrac{1}{n}\bigl(f(T^n(x)) - f(x)\bigr).
     \end{aligned}
     $$
     In particular, if $f \circ T = f$ at every point, then $\operatorname{Av}_n f = f$. If $A \subseteq X$, then $\operatorname{Av}_n \chi_A(x) = \dfrac{1}{n}\,\bigl|\{k \in \mathbb{Z} : 0 \le k < n,\ T^k(x) \in A\}\bigr|$. This is called the **visiting proportion** of $A$.
   - (ii) If $f$ is a simple function, then $\operatorname{Av}_n f$ is a simple function, and $\lVert \operatorname{Av}_n f \rVert_p \le \lVert f \rVert_p$ when $p$ is one of $1$, $2$, $\infty$.
   - (iii) If $f$ is integrable, then $\operatorname{Av}_n f$ is integrable, $\int \operatorname{Av}_n f\,d\mu = \int f\,d\mu$ and $\lVert \operatorname{Av}_n f \rVert_1 \le \lVert f \rVert_1$.
:::

## 직관

점 $x$를 확률 $\mu$에 따라 고른 뒤 $T$로 한 번 옮깁니다. 옮긴 점이 $A$에 들 확률은 $\mu(T^{-1}(A))$입니다. 보측변환이라는 것은 이 확률이 옮기기 전에 $A$에 들 확률과 같다는 말입니다. 물이 담긴 그릇을 저어도 어느 자리에서나 물의 양이 그대로인 것과 비슷합니다. 점 하나하나는 움직이지만 전체의 분포는 움직이지 않습니다.

정의에 상 $T(A)$가 아니라 역상 $T^{-1}(A)$가 나오는 데 주의합니다. 두 점이 한 점으로 겹치는 변환에서는 상이 원래 집합보다 큰 확률을 가질 수 있지만, 역상은 겹치는 점들을 모두 모읍니다. 그래서 전단사가 아닌 변환도 확률을 보존할 수 있습니다.

시간 평균 $\operatorname{Av}_n f(x)$는 $x$에서 출발하여 $T$로 옮겨 가며 처음 $n$개의 점에서 $f$를 재어 평균한 값입니다. $f = \chi_A$이면 $A$에 머문 시간의 비율이 됩니다. $T$가 확률을 보존하면 이 평균의 적분은 언제나 $f$의 적분이지만, 점 $x$마다의 평균값은 다를 수 있습니다.

## 성질의 증명

:::proof
집합대수와 확률의 성질은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 번호를 써서 "확률의 (n)"으로, 단순함수의 성질은 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 번호를 써서 "단순함수의 (n)"으로, 영집합의 성질은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 번호를 써서 "영집합의 (n)"으로, 적분가능한 함수의 성질은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 번호를 써서 "적분가능의 (n)"으로 인용한다.

**반복의 역상.** $T^{k+l} = T^l \circ T^k$이므로([[iterates-of-a-map|함수의 반복과 궤도]]의 (1)) $T^{k+l}(x) \in A$인 것은 정확히 $T^k(x) \in T^{-l}(A)$일 때이다. 또 $T(A) \subseteq A$는 모든 $x \in A$에서 $T(x) \in A$라는 것이고, 이것은 $A \subseteq T^{-1}(A)$이다.

**(1)** (i) $i_X^{-1}(A) = A$이다. $S$, $T$가 보측변환이고 $A \in \mathcal{A}$이면 $(S \circ T)^{-1}(A) = T^{-1}(S^{-1}(A))$이다. $S^{-1}(A) \in \mathcal{A}$이므로 이것은 $\mathcal{A}$의 원소이고 확률은 $\mu(S^{-1}(A)) = \mu(A)$이다.

(ii) $T^0 = i_X$이고 $T^{k+1} = T \circ T^k$이므로 (i)과 [[mathematical-induction|수학적 귀납법]]에서 나온다.

(iii) 역함수를 $R$이라 하면 $R^{-1}(A) = T(A) \in \mathcal{A}$이다. $T$가 단사이므로 $T^{-1}(T(A)) = A$이고, $T$가 보측변환이므로 $\mu(T(A)) = \mu(T^{-1}(T(A))) = \mu(A)$이다.

(iv) $A \subseteq T^{-1}(T(A))$이므로 확률의 (2)의 (iii)에 의해 $\mu(A) \le \mu(T^{-1}(T(A))) = \mu(T(A))$이다. 등호가 성립하지 않는 예는 아래 반례에 있다.

**(2)** $A \in \mathcal{A}$라 하자. 유한집합 $J$와 $\mathcal{G}$의 서로소인 원소 $G_j$($j \in J$)가 있어 $A = \bigcup \{G_j : j \in J\}$이다. $T^{-1}(A)$는 $T^{-1}(G_j)$들의 합집합이고, $T(x)$가 서로 다른 두 $G_j$에 들 수 없으므로 이들은 서로소이다. 확률의 (1)의 (ii)에 의해 $T^{-1}(A) \in \mathcal{A}$이고, (2)의 (ii)에 의해
$$
\begin{aligned}
\mu(T^{-1}(A)) &= \sum_{j \in J} \mu(T^{-1}(G_j)) \\
&= \sum_{j \in J} \mu(G_j) = \mu(A)
\end{aligned}
$$
이다.

**(3)** 모든 $c \in f(X)$에서 $(f \circ T)^{-1}(\{c\}) = T^{-1}(\{f = c\}) \in \mathcal{A}$이다. 단순함수의 (1)의 (i)을 유한집합 $J = f(X)$, 함수 $\xi = f \circ T : X \to J$, $v_c = c$로 쓰면 $f \circ T$는 단순함수이고
$$
\begin{aligned}
&\int f \circ T\,d\mu \\
&\quad = \sum_{c \in f(X)} c\,\mu(T^{-1}(\{f = c\})) \\
&\quad = \sum_{c \in f(X)} c\,\mu(\{f = c\}) = \int f\,d\mu
\end{aligned}
$$
이다. $(f \circ T)(g \circ T) = (fg) \circ T$이고 $|f \circ T| = |f| \circ T$이므로 이것을 $fg$, $|f|$, $ff$에 쓰면 다음 세 등식이 나온다. $f \circ T$의 값은 모두 $f$의 값이므로 끝 부등식이 성립한다. $\chi_A \circ T^k = \chi_{T^{-k}(A)}$는 지시함수의 (7)이다.

**(4)** (i) (1)의 (ii)에 의해 $T^{-k}(A_n) \in \mathcal{A}$이고 확률은 $\mu(A_n)$이므로 총합이 같다. $x \in T^{-k}(E)$이면 $T^k(x) \in E$이므로 모든 자연수 $M$에 대하여 $M \le n$이고 $T^k(x) \in A_n$, 곧 $x \in T^{-k}(A_n)$인 $n$이 있다.

(ii) 자연수 $k$마다 $E_k = T^{-(k-1)}(E)$라 하면 이 집합은 $\bigcup_{k=1}^{\infty} E_k$이다. (i)에 의해 $n$번째 항이 $T^{-(k-1)}(A_n)$인 집합열은 $E_k$의 $\mu$-영 덮개열이고, 이 덮개열들은 $(A_n)$과 $T$에서 식으로 정해진 하나의 족이다. 영집합의 (3)을 쓰면 된다.

(iii) $E$를 $P(x)$가 거짓인 $x$ 전체의 집합이라 하면 $\mu$-영집합이고, 뒤의 조건이 거짓인 $x$는 (ii)의 집합의 원소이다.

**(5)** (3)에 의해 $\varphi_j \circ T$는 단순함수이고 $\sum_{j=1}^{\infty} \lVert \varphi_j \circ T \rVert_1 = \sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 < \infty$이다. $f(y) = \sum_{j=1}^{\infty} \varphi_j(y)$가 성립하지 않는 $y$의 집합을 $E$라 하면, $x \notin T^{-1}(E)$인 모든 $x$에서 $f(T(x)) = \sum_{j=1}^{\infty} \varphi_j(T(x))$이다. (4)의 (i)에 의해 $T^{-1}(E)$는 $\mu$-영집합이다. 따라서 $(\varphi_j \circ T)$는 $f \circ T$의 급수 표현이고, 적분은 $\sum_{j=1}^{\infty} \int \varphi_j \circ T\,d\mu = \sum_{j=1}^{\infty} \int \varphi_j\,d\mu = \int f\,d\mu$이다. $|f|$에 이것을 쓰면 $\lVert f \circ T \rVert_1 = \lVert f \rVert_1$이다.

**(6)** (i) 첫 두 문장은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 선형성, 단조성, 삼각부등식을 점마다 쓴 것이다. $f(T^k(T(x))) = f(T^{k+1}(x)) = (f \circ T)(T^k(x))$이므로 첫 등식이 성립하고,
$$
\begin{aligned}
&\sum_{k=0}^{n-1} f(T^{k+1}(x)) - \sum_{k=0}^{n-1} f(T^k(x)) \\
&\qquad = f(T^n(x)) - f(x)
\end{aligned}
$$
에서 둘째 등식이 나온다. 모든 점에서 $f \circ T = f$이면 귀납법으로 $f(T^k(x)) = f(x)$이므로 $\operatorname{Av}_n f(x) = f(x)$이다. $f = \chi_A$이면 합은 $T^k(x) \in A$인 $k$마다 $1$을 더한 것이다.

(ii) (1)의 (ii)와 (3)에 의해 $f \circ T^k$은 단순함수이고 $\lVert f \circ T^k \rVert_p \le \lVert f \rVert_p$이다. 단순함수의 (1)의 (v)에 의해 $\operatorname{Av}_n f$는 단순함수이고, 삼각부등식과 상수배(단순함수의 (3)의 (iii))에 의해 $\lVert \operatorname{Av}_n f \rVert_p \le \frac{1}{n} \sum_{k=0}^{n-1} \lVert f \circ T^k \rVert_p \le \lVert f \rVert_p$이다.

(iii) (1)의 (ii)에 의해 $T^k$은 보측변환이므로 (5)를 $T^k$에 쓰면 $f \circ T^k$은 적분가능하고 적분과 $\lVert \cdot \rVert_1$이 $f$의 것과 같다. 적분가능의 (3)의 (i), (iii)을 쓰면 된다.
:::

## 예시와 반례

:::example[세 점을 차례로 옮기기]
$X = \{0, 1, 2\}$에 [[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)의 고른 확률 $P(A) = \tfrac{1}{3}|A|$를 주고, $T(0) = 1$, $T(1) = 2$, $T(2) = 0$이라 합시다. $T^{-1}(A)$의 원소의 개수는 $A$와 같으므로 $T$는 보측변환입니다.

$A = \{0\}$이고 $x = 0$이면 $0, 1, 2, 0, 1, 2, \dots$을 차례로 지나므로 $\operatorname{Av}_n \chi_A(0)$은 $n = 1, 2, 3, 4$에서 $1, \tfrac{1}{2}, \tfrac{1}{3}, \tfrac{1}{2}$입니다. $n$이 $3$의 배수이면 정확히 $\tfrac{1}{3} = P(A)$입니다. $n = 4$에서 (6)의 (i)의 둘째 등식을 $x = 0$에 써 보면, $\operatorname{Av}_4 \chi_A(1) = \tfrac{1}{4}$이고 $\tfrac{1}{2} + \tfrac{0 - 1}{4} = \tfrac{1}{4}$이어서 맞습니다.
:::

:::counterexample[상의 확률은 커질 수 있다]
단위구간의 확률공간 $([0, 1), \mathcal{I}, \lambda)$([[algebra-of-intervals-in-unit-interval|구간들의 집합대수]])에서 $0 \le x < \tfrac{1}{2}$이면 $T(x) = 2x$, $\tfrac{1}{2} \le x < 1$이면 $T(x) = 2x - 1$이라 합시다. $0 \le c < d \le 1$이면
$$
\begin{aligned}
T^{-1}([c, d)) &= \bigl[\tfrac{c}{2}, \tfrac{d}{2}\bigr) \\
&\quad \cup \bigl[\tfrac{1 + c}{2}, \tfrac{1 + d}{2}\bigr)
\end{aligned}
$$
이고 두 구간은 서로소이며 길이의 합은 $d - c$입니다. $\mathcal{I}$의 모든 원소는 이런 $[c, d)$ 유한 개의 서로소인 합집합이므로 (2)에 의해 $T$는 보측변환입니다. 그런데 $A = [0, \tfrac{1}{2})$의 상은 $T(A) = [0, 1)$이어서 확률이 $\tfrac{1}{2}$에서 $1$로 커집니다.
:::

:::counterexample[가장 큰 값은 작아질 수 있다]
$X = \{1, 2\}$, $\mathcal{A} = \mathscr{P}(X)$에서 $1 \in A$이면 $\mu(A) = 1$, 아니면 $\mu(A) = 0$이라 하고, $T(1) = T(2) = 1$이라 합시다. $1 \in A$이면 $T^{-1}(A) = X$, 아니면 $T^{-1}(A) = \emptyset$이므로 $T$는 보측변환입니다. $f = \chi_{\{2\}}$이면 $f \circ T$는 값이 $0$인 상수함수이므로 $\lVert f \circ T \rVert_\infty = 0 < 1 = \lVert f \rVert_\infty$입니다. (3)의 끝 부등식은 등식으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$T$가 보측변환이고 $\mathcal{A} = \{\emptyset, X\}$이면 $T$에 대해 무엇을 알 수 있는가?]
아무것도 알 수 없습니다. 모든 함수 $T : X \to X$에서 $T^{-1}(\emptyset) = \emptyset$이고 $T^{-1}(X) = X$이므로, 이 집합대수 위에서는 모든 함수가 보측변환입니다. 보측이라는 것은 $T$만의 성질이 아니라 집합대수와 확률을 함께 정했을 때의 성질입니다.
:::

:::check[모든 점에서 $\operatorname{Av}_n f(T(x)) = \operatorname{Av}_n f(x)$인가?]
그렇지 않을 수 있습니다. 두 값의 차는 $\tfrac{1}{n}(f(T^n(x)) - f(x))$입니다. 모든 점에서 $|f| \le C$인 실수 $C$가 있으면 차의 크기는 $\tfrac{2C}{n}$ 이하이므로, $n$이 커지면 $0$으로 갑니다. 이런 함수에서는 출발점을 한 걸음 옮기는 것은 긴 시간 평균에 거의 영향을 주지 않습니다.
:::
