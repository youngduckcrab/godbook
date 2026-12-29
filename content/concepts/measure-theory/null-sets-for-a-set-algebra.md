---
title: 집합대수 확률공간의 영집합과 거의 어디서나
title_en: Null Sets and Almost Everywhere for a Probability on an Algebra of Sets
aliases: [μ-영집합, μ-영 덮개열, 집합대수 확률공간의 영집합, 집합대수 확률공간의 거의 어디서나, null set for a set algebra, null cover sequence, almost everywhere]
kind: definition
field: measure-theory
msc: ["28A05", "28A10", "60A10"]
level: undergrad
summary: "집합대수 확률공간에서 확률의 합이 유한한 집합열의 끝없이 많은 항에 모든 원소가 드는 집합을 μ-영집합이라 하고, 꼬리와 부분집합, 덮개열의 족이 주어진 가산 합집합, 확률이 0 인 원소와의 관계, 단위구간에서 실수의 영집합과 같은 개념이라는 것, 예외를 μ-영집합만큼 허락한 적분의 비교를 증명한다."
requires: [set-algebra-probability, sequence-of-sets, series-in-extended-nonnegative-reals, pairing-of-natural-numbers, simple-functions-on-a-set-algebra, power-of-a-real-number, algebra-of-intervals-in-unit-interval, null-set-of-reals, step-function, nonnegative-double-series, well-ordering-principle, geometric-series, mathematical-induction, order-properties-of-reals, subset-of-finite-set]
sources:
  - ref: lebl-basic-analysis-2
    loc: 10.3.1 소절, Definition 10.3.1 과 식 (10.2) (p.108); 10.3.2 소절, Proposition 10.3.4 (p.110–111)
    checked: original
    note: "출처는 외측도가 0 인 ℝⁿ 의 부분집합을 null set 이라 하고, 모든 ε > 0 에서 부피의 합이 ε 보다 작은 열린 직사각형의 열로 덮인다는 것(식 (10.2))으로 다시 적는다. 이 항목은 직사각형 대신 집합대수의 원소를, 부피 대신 확률을 쓰고, ε 마다 덮는 대신 확률의 합이 유한한 집합열 하나의 상극한에 든다는 것으로 정의한다. (1)의 (i)은 이 정의에서 식 (10.2)의 꼴이 나온다는 것이고, (1)의 (ii)는 덮개들이 하나의 족으로 주어졌을 때의 거꾸로이다. 출처의 Proposition 10.3.4 는 가산 개의 영집합의 합집합이 영집합이라는 것으로, 증명에서 'For each 𝑗, there exists a sequence of open rectangles' 로 번호마다 덮개를 하나씩 잡는다. 이 항목의 (3)은 덮개열들이 하나의 족으로 주어진 꼴이다."
  - ref: kocsard-ergodic-theory
    loc: Lemma 7.8 (p.36)
    checked: original
    note: "출처의 Lemma 7.8(Borel–Cantelli)은 확률공간에서 확률의 합이 유한한 가측집합의 열의 상극한이 확률 0 이라는 것이다. 이 항목은 상극한이 집합대수의 원소가 아닐 수 있으므로 그 결론을 μ-영집합의 정의로 삼았다((4)의 (iii))."
  - ref: kanovei-katz-positive-function-vanishing-integral
    loc: 1절 Introduction (p.2)
    checked: original
    note: "출처는 자연수와의 일대일 대응이 있기만 한 집합(countable)과 대응 하나가 정해진 집합(counted)을 나누고, 앞의 것들의 가산 족에서는 대응을 한꺼번에 고르는 데 가산 선택 공리가 필요하다고 적는다. (3)이 덮개열의 족을 가정에 넣은 것은 그 구별과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수, $\mathcal{A}$의 원소로 된 집합열, 집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 집합열의 합집합 $\bigcup_{n=m}^{\infty} A_n$과 상극한 $\limsup_{n \to \infty} A_n$은 [[sequence-of-sets|집합열]]의 것이다. $[0, \infty]$의 합 $\sum_{n=1}^{\infty}$, $\sum_{n=m}^{\infty}$은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이고, 두 함수 $\kappa_1, \kappa_2 : \mathbb{N} \to \mathbb{N}$은 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다($m$에 $(\kappa_1(m), \kappa_2(m))$을 짝지으면 $\mathbb{N}$에서 $\mathbb{N} \times \mathbb{N}$으로의 전단사이다). 단순함수와 그 적분은 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이고, 거듭제곱 $(1/2)^k$은 [[power-of-a-real-number]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu)$는 집합대수 확률공간이고 $E$는 $X$의 부분집합이다.

**μ-영집합.** $\mathcal{A}$의 원소로 된 집합열 $(A_n)$이 $E$의 **$\mu$-영 덮개열**(null cover sequence)인 것은 정확히
$$
\sum_{n=1}^{\infty} \mu(A_n) < \infty, \qquad E \subseteq \limsup_{n \to \infty} A_n
$$
일 때이다. 둘째 조건은 "$E$의 모든 원소 $x$와 모든 자연수 $M$에 대하여 $M \le n$이고 $x \in A_n$인 자연수 $n$이 있다"는 것이다. $\sum_{n=1}^{\infty} \mu(A_n)$을 이 덮개열의 **총합**이라 한다. $E$가 **$\mu$-영집합**(null set)인 것은 정확히 $E$의 $\mu$-영 덮개열이 있을 때이다. $E$가 $\mathcal{A}$의 원소라고는 가정하지 않는다.

**μ-거의 어디서나.** $X$의 원소 $x$에 관한 조건 $P(x)$가 **$\mu$-거의 어디서나**(almost everywhere) 성립한다, 또는 $\mu$-거의 모든 $x$에서 성립한다는 것은 정확히 $\{x \in X : P(x)\text{가 거짓}\}$이 $\mu$-영집합일 때이다.

다음이 성립한다.

1. (꼬리와 작은 덮개)
   - (i) $(A_n)$이 $E$의 $\mu$-영 덮개열이고 $m$이 자연수이면, $n$번째 항이 $A_{n+m-1}$인 집합열도 $E$의 $\mu$-영 덮개열이고 그 총합은 $\sum_{n=m}^{\infty} \mu(A_n)$이며, $E \subseteq \bigcup_{n=m}^{\infty} A_n$이다. 모든 양의 실수 $\varepsilon$에 대하여 $\sum_{n=m}^{\infty} \mu(A_n) < \varepsilon$인 자연수 $m$이 있고, 그 가운데 가장 작은 것은 $(A_n)$과 $\varepsilon$만으로 정해진다.
   - (ii) (작은 덮개의 족) 자연수 $k$, $n$마다 $\mathcal{A}$의 원소 $A_{k,n}$이 정해져 있고, 모든 $k$에서 $E \subseteq \bigcup_{n=1}^{\infty} A_{k,n}$이고 $\sum_{n=1}^{\infty} \mu(A_{k,n}) \le (1/2)^k$이라 하자. 그러면 $m$번째 항이 $A_{\kappa_1(m), \kappa_2(m)}$인 집합열은 총합이 $1$ 이하인 $E$의 $\mu$-영 덮개열이다.
2. (공집합, 부분집합, 유한 합집합)
   - (i) $\emptyset$은 $\mu$-영집합이다. $E$가 $\mu$-영집합이고 $E' \subseteq E$이면 $E$의 $\mu$-영 덮개열은 $E'$의 $\mu$-영 덮개열이고, $E'$은 $\mu$-영집합이다.
   - (ii) $J$가 유한집합이고 $J$의 원소 $j$마다 $\mu$-영집합 $E_j$가 정해져 있으면 $\bigcup \{E_j : j \in J\}$는 $\mu$-영집합이다. 이 문장은 덮개열이 주어져 있다고 가정하지 않는다.
   - (iii) $P(x)$가 $\mu$-거의 어디서나 성립하고 $P(x)$가 참인 모든 $x$에서 $Q(x)$가 참이면, $Q(x)$는 $\mu$-거의 어디서나 성립한다. 유한 개의 조건이 저마다 $\mu$-거의 어디서나 성립하면, $\mu$-거의 모든 $x$에서 그 조건들이 모두 성립한다.
3. (덮개열의 족이 주어진 가산 합집합) $(E_k)$가 $X$의 집합열이고, 자연수 $k$, $n$마다 $\mathcal{A}$의 원소 $A_{k,n}$이 정해져 있으며, 모든 $k$에서 $n$번째 항이 $A_{k,n}$인 집합열이 $E_k$의 $\mu$-영 덮개열이라 하자. 자연수 $k$마다 $\sum_{n=t}^{\infty} \mu(A_{k,n}) \le (1/2)^k$인 자연수 $t$ 가운데 가장 작은 것을 $t_k$라 하고, 자연수 $m$마다 $k = \kappa_1(m)$, $l = \kappa_2(m)$으로 두어
   $$
   B_m = A_{k,\ l + t_k - 1}
   $$
   로 정한다. 그러면 $(B_m)$은 총합이 $1$ 이하인 $\bigcup_{k=1}^{\infty} E_k$의 $\mu$-영 덮개열이다. 따라서 $\bigcup_{k=1}^{\infty} E_k$는 $\mu$-영집합이다. $(B_m)$은 $A_{k,n}$들만으로 정해진다.
4. (집합대수의 원소와 확률)
   - (i) $A \in \mathcal{A}$에 대하여, $A$가 $\mu$-영집합인 것은 정확히 $\mu(A) = 0$일 때이다.
   - (ii) $A \in \mathcal{A}$이고 $\mu(A) > 0$이며 $E$가 $\mu$-영집합이면 $A - E \ne \emptyset$이다. 특히 $X$는 $\mu$-영집합이 아니고, $\mu$-거의 어디서나 성립하는 조건에는 그것이 참인 $x \in X$가 있다.
   - (iii) (보렐–칸텔리) $(A_n)$이 $\mathcal{A}$의 원소로 된 집합열이고 $\sum_{n=1}^{\infty} \mu(A_n) < \infty$이면, $\mu$-거의 모든 $x$에서 $\{n \in \mathbb{N} : x \in A_n\}$은 유한집합이다.
5. (단위구간) $([0, 1), \mathcal{I}, \lambda)$를 [[algebra-of-intervals-in-unit-interval|구간들의 집합대수]] 위의 확률공간이라 하자. $E \subseteq [0, 1)$에 대하여, $E$가 $\lambda$-영집합인 것은 정확히 $E$가 [[null-set-of-reals|ℝ 의 영집합]]일 때이다. 더 자세히 다음이 성립한다.
   - (i) $\bigl((c_n), (d_n)\bigr)$이 그 항목의 뜻의 $E$의 영 덮개열이면, $n$번째 항이 $[c_n, d_n) \cap [0, 1)$인 집합열은 $E$의 $\lambda$-영 덮개열이다.
   - (ii) $(A_n)$이 $E$의 $\lambda$-영 덮개열이고 $A_n$의 [[step-function|표준 조각열]]을 $(p^n_i)_i$, $(q^n_i)_i$라 하면, $c_m = p^{\kappa_1(m)}_{\kappa_2(m)}$, $d_m = q^{\kappa_1(m)}_{\kappa_2(m)}$으로 정한 쌍은 총길이가 $\sum_{n=1}^{\infty} \lambda(A_n)$인 $E$의 영 덮개열이다.
6. (거의 어디서나의 비교와 적분) $f$, $g$, $F$, $F_n$($n \in \mathbb{N}$)은 $\mathcal{A}$-단순함수이다.
   - (i) $\mu$-거의 모든 $x$에서 $f(x) \le g(x)$이면 $\int f\,d\mu \le \int g\,d\mu$이다. $\mu$-거의 모든 $x$에서 $f(x) = g(x)$이면 $\int f\,d\mu = \int g\,d\mu$이고 $\lVert f - g \rVert_1 = 0$이다.
   - (ii) $F$와 모든 $F_n$의 값이 $0$ 이상이고 $\mu$-거의 모든 $x$에서 $F(x) \le \sum_{n=1}^{\infty} F_n(x)$이면 $\int F\,d\mu \le \sum_{n=1}^{\infty} \int F_n\,d\mu$이다.
:::

:::english
Algebras of sets, sequences of elements of $\mathcal{A}$ and set-algebra probability spaces are as in the entry on algebras of sets and probabilities on them, and the union $\bigcup_{n=m}^{\infty} A_n$ and the limit superior $\limsup_{n \to \infty} A_n$ of a sequence of sets are as in the entry on sequences of sets. The sums $\sum_{n=1}^{\infty}$, $\sum_{n=m}^{\infty}$ in $[0, \infty]$ are as in the entry on series in the extended nonnegative reals, and the two functions $\kappa_1, \kappa_2 : \mathbb{N} \to \mathbb{N}$ are as in the entry on the bijection between $\mathbb{N} \times \mathbb{N}$ and $\mathbb{N}$ (assigning $(\kappa_1(m), \kappa_2(m))$ to $m$ is a bijection from $\mathbb{N}$ to $\mathbb{N} \times \mathbb{N}$). Simple functions and their integrals are as in the entry on simple functions on an algebra of sets, and powers $(1/2)^k$ are as in the entry on powers of a real number. Below, $(X, \mathcal{A}, \mu)$ is a set-algebra probability space and $E$ is a subset of $X$.

**$\mu$-null sets.** A sequence $(A_n)$ of elements of $\mathcal{A}$ is a **$\mu$-null cover sequence** of $E$ if and only if
$$
\sum_{n=1}^{\infty} \mu(A_n) < \infty, \qquad E \subseteq \limsup_{n \to \infty} A_n.
$$
The second condition says that for every element $x$ of $E$ and every natural number $M$ there is a natural number $n$ with $M \le n$ and $x \in A_n$. The number $\sum_{n=1}^{\infty} \mu(A_n)$ is called the **total** of this cover sequence. $E$ is a **$\mu$-null set** if and only if there is a $\mu$-null cover sequence of $E$. It is not assumed that $E$ is an element of $\mathcal{A}$.

**$\mu$-almost everywhere.** A condition $P(x)$ on elements $x$ of $X$ holds **$\mu$-almost everywhere**, or for $\mu$-almost every $x$, if and only if $\{x \in X : P(x)\text{ is false}\}$ is a $\mu$-null set.

The following hold.

1. (Tails and small covers)
   - (i) If $(A_n)$ is a $\mu$-null cover sequence of $E$ and $m$ is a natural number, then the sequence whose $n$-th term is $A_{n+m-1}$ is also a $\mu$-null cover sequence of $E$, its total is $\sum_{n=m}^{\infty} \mu(A_n)$, and $E \subseteq \bigcup_{n=m}^{\infty} A_n$. For every positive real number $\varepsilon$ there is a natural number $m$ with $\sum_{n=m}^{\infty} \mu(A_n) < \varepsilon$, and the least such $m$ is determined by $(A_n)$ and $\varepsilon$ alone.
   - (ii) (A family of small covers) Let an element $A_{k,n}$ of $\mathcal{A}$ be given for all natural numbers $k$, $n$, and suppose that $E \subseteq \bigcup_{n=1}^{\infty} A_{k,n}$ and $\sum_{n=1}^{\infty} \mu(A_{k,n}) \le (1/2)^k$ for every $k$. Then the sequence whose $m$-th term is $A_{\kappa_1(m), \kappa_2(m)}$ is a $\mu$-null cover sequence of $E$ with total at most $1$.
2. (Empty set, subsets, finite unions)
   - (i) $\emptyset$ is a $\mu$-null set. If $E$ is a $\mu$-null set and $E' \subseteq E$, then a $\mu$-null cover sequence of $E$ is a $\mu$-null cover sequence of $E'$, and $E'$ is a $\mu$-null set.
   - (ii) If $J$ is a finite set and a $\mu$-null set $E_j$ is given for each element $j$ of $J$, then $\bigcup \{E_j : j \in J\}$ is a $\mu$-null set. This statement does not assume that cover sequences are given.
   - (iii) If $P(x)$ holds $\mu$-almost everywhere and $Q(x)$ is true for every $x$ for which $P(x)$ is true, then $Q(x)$ holds $\mu$-almost everywhere. If each of finitely many conditions holds $\mu$-almost everywhere, then for $\mu$-almost every $x$ all of them hold.
3. (Countable unions for which a family of cover sequences is given) Let $(E_k)$ be a sequence of subsets of $X$, let an element $A_{k,n}$ of $\mathcal{A}$ be given for all natural numbers $k$, $n$, and suppose that for every $k$ the sequence whose $n$-th term is $A_{k,n}$ is a $\mu$-null cover sequence of $E_k$. For each natural number $k$ let $t_k$ be the least natural number $t$ with $\sum_{n=t}^{\infty} \mu(A_{k,n}) \le (1/2)^k$, and for each natural number $m$ put $k = \kappa_1(m)$, $l = \kappa_2(m)$ and
   $$
   B_m = A_{k,\ l + t_k - 1}.
   $$
   Then $(B_m)$ is a $\mu$-null cover sequence of $\bigcup_{k=1}^{\infty} E_k$ with total at most $1$. Hence $\bigcup_{k=1}^{\infty} E_k$ is a $\mu$-null set. $(B_m)$ is determined by the $A_{k,n}$ alone.
4. (Elements of the algebra and probability)
   - (i) For $A \in \mathcal{A}$, $A$ is a $\mu$-null set if and only if $\mu(A) = 0$.
   - (ii) If $A \in \mathcal{A}$, $\mu(A) > 0$ and $E$ is a $\mu$-null set, then $A - E \ne \emptyset$. In particular, $X$ is not a $\mu$-null set, and for a condition that holds $\mu$-almost everywhere there is an $x \in X$ for which it is true.
   - (iii) (Borel–Cantelli) If $(A_n)$ is a sequence of elements of $\mathcal{A}$ and $\sum_{n=1}^{\infty} \mu(A_n) < \infty$, then for $\mu$-almost every $x$ the set $\{n \in \mathbb{N} : x \in A_n\}$ is finite.
5. (The unit interval) Let $([0, 1), \mathcal{I}, \lambda)$ be the probability space on the algebra of intervals. For $E \subseteq [0, 1)$, $E$ is a $\lambda$-null set if and only if $E$ is a null set of $\mathbb{R}$ in the sense of the entry on null sets of reals. In more detail, the following hold.
   - (i) If $\bigl((c_n), (d_n)\bigr)$ is a null cover sequence of $E$ in the sense of that entry, then the sequence whose $n$-th term is $[c_n, d_n) \cap [0, 1)$ is a $\lambda$-null cover sequence of $E$.
   - (ii) If $(A_n)$ is a $\lambda$-null cover sequence of $E$ and $(p^n_i)_i$, $(q^n_i)_i$ is the standard sequence of pieces of $A_n$, then the pair defined by $c_m = p^{\kappa_1(m)}_{\kappa_2(m)}$, $d_m = q^{\kappa_1(m)}_{\kappa_2(m)}$ is a null cover sequence of $E$ with total length $\sum_{n=1}^{\infty} \lambda(A_n)$.
6. (Comparison almost everywhere and integrals) Let $f$, $g$, $F$, $F_n$ ($n \in \mathbb{N}$) be $\mathcal{A}$-simple functions.
   - (i) If $f(x) \le g(x)$ for $\mu$-almost every $x$, then $\int f\,d\mu \le \int g\,d\mu$. If $f(x) = g(x)$ for $\mu$-almost every $x$, then $\int f\,d\mu = \int g\,d\mu$ and $\lVert f - g \rVert_1 = 0$.
   - (ii) If $F$ and all $F_n$ have values $\ge 0$ and $F(x) \le \sum_{n=1}^{\infty} F_n(x)$ for $\mu$-almost every $x$, then $\int F\,d\mu \le \sum_{n=1}^{\infty} \int F_n\,d\mu$.
:::

## 직관

집합대수는 작아서, 우리가 무시하고 싶은 집합이 그 안에 들지 않을 때가 많습니다. $[0, 1)$의 유리수 전체는 유한 개의 구간으로 쓸 수 없으므로 길이가 정해져 있지 않습니다. 그래도 얼마든지 작은 총길이로 덮을 수 있다는 것은 말할 수 있습니다. $\mu$-영집합은 이렇게 집합대수의 원소들로 바깥에서 덮어 크기가 없다고 판정하는 집합입니다.

정의가 덮개 하나로 되어 있는 것이 요점입니다. "어떤 $\varepsilon$에도 그보다 작은 덮개가 있다"고 하면 덮개가 $\varepsilon$마다 따로 있지만, 여기서는 총합이 유한한 집합열 하나가 $E$의 점마다 끝없이 여러 번 지나갑니다. 앞의 항을 떼어 내면 총합이 얼마든지 작아지고, 남은 항들은 여전히 $E$를 덮습니다. 비가 그치지 않고 오되 전체 강수량이 유한한 셈입니다. 늦게 온 비만 모아도 $E$의 모든 점은 젖습니다.

이렇게 정하면 가산 합집합을 다룰 때 무엇이 주어져 있는지가 분명해집니다. 집합마다 덮개열이 식으로 주어져 하나의 족을 이루면, (3)처럼 그것들을 한 줄로 늘어놓은 덮개열을 식으로 적을 수 있습니다.

## 성질의 증명

:::proof
집합대수와 확률의 성질은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 번호를 써서 "확률의 (n)"으로, $[0, \infty]$의 합의 성질은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 번호를 써서 "합의 (n)"으로 인용한다. 정의의 둘째 조건을 풀어 쓴 문장은 [[sequence-of-sets|집합열]]의 (8)이다. 두 자연수 $k$, $l$에 대하여 $\kappa_1(m) = k$, $\kappa_2(m) = l$인 자연수 $m$은 정확히 하나 있고, $k \le m$이며 $l \le m$이다([[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1), (4)). 이 $m$을 $(k, l)$의 번호라 하자. 또 $[0, \infty]$의 원소 $a_{k,l}$들에 대하여
$$
\sum_{m=1}^{\infty} a_{\kappa_1(m), \kappa_2(m)} = \sum_{k=1}^{\infty} \sum_{l=1}^{\infty} a_{k,l}
$$
이다([[nonnegative-double-series|0 이상인 이중급수]]의 (2)). 이 등식을 식 (∗)이라 하자.

**(1)** (i) $x \in E$이고 $M$이 자연수이면 $M + m - 1 \le n'$이고 $x \in A_{n'}$인 $n'$이 있다. $n = n' - m + 1$은 $M$ 이상인 자연수이고 $x \in A_{n+m-1}$이다. 총합은 합의 정의에 의해 $\sum_{n=m}^{\infty} \mu(A_n)$이고, 합의 (4)에 의해 $\sum_{n=1}^{\infty} \mu(A_n)$ 이하이므로 유한하다. $M = 1$로 두면 $E \subseteq \bigcup_{n=m}^{\infty} A_n$이다. $T = \sum_{n=1}^{\infty} \mu(A_n)$은 실수이고, 합의 (4)에 의해 $0$ 이상인 정수 $K$에서 $\sum_{n=K+1}^{\infty} \mu(A_n) = T - \sum_{n=1}^{K} \mu(A_n)$이다. 합의 (3)에 의해 부분합은 $T$로 수렴하므로 어떤 $K$에서 이 값은 $\varepsilon$보다 작다. $m = K + 1$이 구하는 수이고, 그런 자연수 가운데 가장 작은 것은 [[well-ordering-principle|정렬 원리]]에 의해 하나로 정해진다.

(ii) 식 (∗)에 의해 총합은 $\sum_{k=1}^{\infty} \sum_{n=1}^{\infty} \mu(A_{k,n}) \le \sum_{k=1}^{\infty} (1/2)^k = 1$이다(합의 (5)와 [[geometric-series|등비급수]]의 (2)). $x \in E$이고 $M$이 자연수라 하자. $k = M$에서의 가정에 의해 $x \in A_{M,n}$인 자연수 $n$이 있다. $(M, n)$의 번호를 $m$이라 하면 $M \le m$이고 $x \in A_{\kappa_1(m), \kappa_2(m)}$이다.

**(3)** (1)의 (i)에 의해 $\sum_{n=t}^{\infty} \mu(A_{k,n}) < (1/2)^k$인 $t$가 있으므로 $t_k$가 정해진다. 식 (∗)에 의해 총합은
$$
\begin{aligned}
\sum_{m=1}^{\infty} \mu(B_m) &= \sum_{k=1}^{\infty} \sum_{l=1}^{\infty} \mu(A_{k,\ l + t_k - 1}) \\
&= \sum_{k=1}^{\infty} \sum_{n=t_k}^{\infty} \mu(A_{k,n}) \\
&\le \sum_{k=1}^{\infty} \left(\tfrac{1}{2}\right)^k = 1
\end{aligned}
$$
이다. $x \in \bigcup_{k=1}^{\infty} E_k$이고 $M$이 자연수라 하자. $x \in E_k$인 $k$가 있고, (1)의 (i)에 의해 $M \le l$이고 $x \in A_{k,\ l + t_k - 1}$인 자연수 $l$이 있다. $(k, l)$의 번호를 $m$이라 하면 $M \le l \le m$이고 $x \in B_m$이다.

**(2)** (i) 모든 항이 $\emptyset$인 집합열은 총합이 $0$이고(확률의 (2)의 (i)) $\emptyset$의 $\mu$-영 덮개열이다. $E' \subseteq E \subseteq \limsup_{n \to \infty} A_n$이면 $(A_n)$은 $E'$의 $\mu$-영 덮개열이다.

(ii) 먼저 $E$, $E'$이 $\mu$-영집합이라 하고 $\mu$-영 덮개열 $(A_n)$, $(A'_n)$을 하나씩 잡자. $A_{1,n} = A_n$, $A_{2,n} = A'_n$, $k \ge 3$이면 $A_{k,n} = \emptyset$으로 두고 $E_1 = E$, $E_2 = E'$, $k \ge 3$이면 $E_k = \emptyset$으로 두면 (3)의 가정이 성립하므로 $E \cup E' = \bigcup_{k=1}^{\infty} E_k$는 $\mu$-영집합이다. $J$가 유한집합인 경우는 $J$의 원소의 개수에 대한 [[mathematical-induction|수학적 귀납법]]으로 나온다. $J = \emptyset$이면 합집합은 $\emptyset$이다.

(iii) $Q(x)$가 거짓인 $x$에서는 $P(x)$도 거짓이므로 첫 문장은 (i)이다. 유한 개의 조건 가운데 거짓인 것이 있는 $x$의 집합은 각 조건이 거짓인 점의 집합들의 유한 합집합이므로 둘째 문장은 (ii)이다.

**(4)** (i) $\mu(A) = 0$이면 모든 항이 $A$인 집합열은 총합이 $0$이고 상극한이 $A$이므로 $A$의 $\mu$-영 덮개열이다. 거꾸로 $A$가 $\mu$-영 덮개열 $(A_n)$을 갖는다고 하자. 양의 실수 $\varepsilon$마다 (1)의 (i)에 의해 $\sum_{n=m}^{\infty} \mu(A_n) < \varepsilon$인 $m$이 있고 $A \subseteq \bigcup_{n=m}^{\infty} A_n$이므로, 확률의 (3)의 (i)에 의해 $\mu(A) < \varepsilon$이다. $\varepsilon$은 아무 양의 실수이고 $\mu(A) \ge 0$이므로 $\mu(A) = 0$이다([[order-properties-of-reals]]의 (9)).

(ii) $A - E = \emptyset$이면 $A \subseteq E$이므로 (2)의 (i)에 의해 $A$는 $\mu$-영집합이고, (i)에 의해 $\mu(A) = 0$이 되어 어긋난다. $\mu(X) = 1$이므로 $A = X$로 두면 끝 문장이다.

(iii) $\{n \in \mathbb{N} : x \in A_n\}$이 유한집합이 아닌 $x$에서는, 모든 자연수 $M$에 대하여 이 집합이 $\{1, \dots, M\}$의 부분집합이 아니므로([[subset-of-finite-set]]) $M < n$이고 $x \in A_n$인 $n$이 있다. 곧 그런 $x$는 모두 $\limsup_{n \to \infty} A_n$의 원소이고, $(A_n)$은 그런 $x$ 전체의 집합의 $\mu$-영 덮개열이다.

**(5)** (i) $A_n = [c_n, d_n) \cap [0, 1)$이라 하자. [[step-function|계단함수와 그 적분]]의 (1)의 (iii)에 의해 $A_n$은 $\alpha \le \beta$인 어떤 $[\alpha, \beta)$이므로 그 지시함수는 계단함수이고, [[algebra-of-intervals-in-unit-interval|구간들의 집합대수]]의 (1)의 (ii)에 의해 $A_n \in \mathcal{I}$이다. $A_n \subseteq [c_n, d_n)$이므로 계단함수의 적분의 단조성(계단함수의 (6)의 (ii))에 의해 $\lambda(A_n) \le d_n - c_n$이고, 총합은 유한하다. $x \in E$이면 $x \in [0, 1)$이므로, $x \in [c_n, d_n)$인 $n$에서 $x \in A_n$이다. 따라서 $E \subseteq \limsup_{n \to \infty} A_n$이다.

(ii) 표준 조각열은 $A_n$만으로 정해지므로 $(c_m)$, $(d_m)$은 정해진 실수열이고 $c_m \le d_m$이다. 식 (∗)과 구간들의 집합대수의 (2)의 (ii)에 의해 총길이는 $\sum_{n=1}^{\infty} \sum_{i=1}^{\infty} (q^n_i - p^n_i) = \sum_{n=1}^{\infty} \lambda(A_n) < \infty$이다. $x \in E$이고 $M$이 자연수이면 $M \le n$이고 $x \in A_n$인 $n$이 있고, $A_n$은 $[p^n_i, q^n_i)$들의 합집합이므로 $x \in [p^n_i, q^n_i)$인 $i$가 있다. $(n, i)$의 번호를 $m$이라 하면 $M \le n \le m$이고 $x \in [c_m, d_m)$이다.

두 방향을 합치면 $E$가 $\lambda$-영집합인 것은 정확히 $E$가 ℝ 의 영집합일 때이다.

**(6)** [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 번호를 "적분의 (n)"으로 인용한다.

(ii) $E$를 $F(x) \le \sum_{n=1}^{\infty} F_n(x)$가 거짓인 $x$ 전체의 집합, $(A_n)$을 $E$의 $\mu$-영 덮개열, $\varepsilon$을 양의 실수라 하고, (1)의 (i)로 $\sum_{n=m}^{\infty} \mu(A_n) < \varepsilon$인 $m$을 잡자. $K = \lVert F \rVert_\infty$로 두고 $H_n = F_n + K\chi_{A_{n+m-1}}$이라 하면 $H_n$은 값이 $0$ 이상인 단순함수이다. 모든 $x \in X$에서 $F(x) \le \sum_{n=1}^{\infty} H_n(x)$이다. $x \notin E$이면 $F_n(x) \le H_n(x)$이기 때문이고, $x \in E$이면 $x \in A_{n+m-1}$인 $n$이 있어 $F(x) \le K \le H_n(x)$이기 때문이다. 적분의 (5)의 (i), (2)의 (i)과 합의 (5)에 의해
$$
\begin{aligned}
\int F\,d\mu &\le \sum_{n=1}^{\infty} \int H_n\,d\mu \\
&= \sum_{n=1}^{\infty} \int F_n\,d\mu \\
&\quad + K \sum_{n=m}^{\infty} \mu(A_n) \\
&\le \sum_{n=1}^{\infty} \int F_n\,d\mu + K\varepsilon
\end{aligned}
$$
이다. 오른쪽의 합이 $\infty$이면 보일 것이 없고, 실수이면 $\varepsilon$이 아무 양의 실수이므로 결론이 나온다.

(i) $D = \{f > g\}$는 적분의 (1)의 (iv)에 의해 $\mathcal{A}$의 원소이고 가정에 의해 $\mu$-영집합이므로 (4)의 (i)에 의해 $\mu(D) = 0$이다. $K = \lVert f - g \rVert_\infty$로 두면 모든 $x$에서 $f(x) \le g(x) + K\chi_D(x)$이고, 적분의 (2)에 의해 $\int f\,d\mu \le \int g\,d\mu + K\mu(D) = \int g\,d\mu$이다. 거의 어디서나 $f(x) = g(x)$이면 양쪽 부등식에서 적분이 같고, $\{f - g \ne 0\}$은 $\mathcal{A}$의 원소인 $\mu$-영집합이므로 (4)의 (i)과 적분의 (3)의 (v)에 의해 $\lVert f - g \rVert_1 = 0$이다.
:::

## 예시와 반례

:::example[단위구간 안의 유리수]
$E = \mathbb{Q} \cap [0, 1)$은 ℝ 의 영집합이므로([[null-set-of-reals|ℝ 의 영집합]]의 (2), (3)) (5)에 의해 $\lambda$-영집합입니다. 곧 $\lambda$-거의 모든 $x$는 무리수입니다. $E$는 $\mathcal{I}$의 원소가 아니므로 $\lambda(E)$라는 수는 정해져 있지 않습니다. "$\lambda$-영집합"은 "길이가 $0$인 $\mathcal{I}$의 원소"보다 넓은 말입니다. $\mathcal{I}$의 원소 가운데 길이가 $0$인 것은 공집합뿐입니다([[algebra-of-intervals-in-unit-interval|구간들의 집합대수]]의 (2)의 (iii)).
:::

:::example[한 점을 끝없이 덮는 집합열]
$([0, 1), \mathcal{I}, \lambda)$에서 $E = \{0\}$이고 $A_n = [0, (\tfrac{1}{2})^n)$이라 합시다. 총합은 $\sum_{n=1}^{\infty} (\tfrac{1}{2})^n = 1$이고 $0$은 모든 $A_n$에 들므로 $(A_n)$은 $E$의 $\lambda$-영 덮개열입니다. (1)의 (i)에서 $\varepsilon = \tfrac{1}{10}$이면 $\sum_{n=m}^{\infty} (\tfrac{1}{2})^n = (\tfrac{1}{2})^{m-1} < \tfrac{1}{10}$인 가장 작은 $m$은 $5$입니다. $x > 0$이면 $x$는 유한 개의 $A_n$에만 들므로, 이 집합열의 상극한은 정확히 $\{0\}$입니다.
:::

:::counterexample[합이 유한하고 한 번씩만 덮는 집합열]
$([0, 1), \mathcal{I}, \lambda)$에서 $A_1 = [0, 1)$이고 $n \ge 2$이면 $A_n = \emptyset$인 집합열은 총합이 $1$이고 합집합이 $[0, 1)$입니다. 그러나 어느 점도 끝없이 많은 $A_n$에 들지 않으므로 상극한은 공집합이고, 이것은 $[0, 1)$의 $\lambda$-영 덮개열이 아닙니다. 정의에서 상극한을 합집합으로 바꾸면 모든 부분집합이 조건을 만족하게 됩니다.
:::

:::counterexample[작은 집합대수에서는 한 점도 영집합이 아닌 예]
$X = \{1, 2\}$, $\mathcal{A} = \{\emptyset, X\}$, $\mu(\emptyset) = 0$, $\mu(X) = 1$이라 합시다. $E \ne \emptyset$의 원소가 드는 $A_n$은 $X$뿐이므로, $E \subseteq \limsup_{n \to \infty} A_n$이면 끝없이 많은 $n$에서 $\mu(A_n) = 1$이고 총합은 $\infty$입니다. 따라서 $\mu$-영집합은 $\emptyset$ 하나뿐입니다. 같은 $X$에서 $\mathcal{A}$를 $\mathscr{P}(X)$로 바꾸고 $\{2\}$의 확률을 $0$으로 두면 $\{2\}$는 $\mu$-영집합이 됩니다. 영집합인지는 집합대수와 확률을 함께 정해야 뜻이 정해집니다.
:::

## 확인 질문

:::check[(3)에서 "모든 $E_k$가 $\mu$-영집합이다"라고만 하지 않고 $A_{k,n}$들이 정해져 있다고 한 까닭은?]
"$E_k$가 $\mu$-영집합이다"는 덮개열이 있다는 말일 뿐, 어느 것인지는 말해 주지 않습니다. (3)의 $(B_m)$은 모든 $k$의 덮개열을 한꺼번에 써서 적은 식이므로, $k$와 $n$에서 집합 $A_{k,n}$이 정해지는 함수가 먼저 있어야 합니다. 집합이 유한 개이면 덮개열을 차례로 하나씩 잡을 수 있으므로 (2)의 (ii)에는 이 가정이 없습니다.
:::

:::check[$E$가 $\lambda$-영집합이면 단위구간 안의 길이가 양수인 구간은 모두 $E$ 밖의 점을 갖는가?]
그렇습니다. 그런 구간은 $0 \le a < b \le 1$인 어떤 $[a, b)$를 포함하고, $\lambda([a, b)) = b - a > 0$이므로 (4)의 (ii)에 의해 $[a, b) - E \ne \emptyset$입니다. 그래서 $\lambda$-거의 어디서나 성립하는 조건은 어떤 짧은 구간에서도 그것이 참인 점을 갖습니다.
:::
