---
title: 집합 위의 0 이상인 항의 합
title_en: Sum of Nonnegative Terms over a Set
aliases: [순서 없는 합, 0 이상인 함수의 합, unordered sum, sum over a countable set, sum of nonnegative terms]
kind: definition
field: measure-theory
msc: ["40A05", "28A25"]
level: undergrad
summary: 집합 A 위에서 [0, ∞] 에 값을 갖는 함수 f 의 합 Σ_{x∈A} f(x) 를 A 의 유한 부분집합 위의 합 전체의 상한으로 정의한다. 이 합은 늘 정해지고 늘어놓는 차례를 쓰지 않는다. 비교, 항별 합과 상수배, 서로소인 합집합, 전단사로 옮기기, 서로소인 조각으로 나누어 더하기, 곱집합 위의 합의 순서 바꾸기(토넬리)를 증명하고, ℕ 의 부분집합 위에서 르베그 적분과 측도론의 Σ_{n∈A} 와, ℕ 과 0 이상인 정수 전체 위에서 급수의 합과 같다는 것, 1 을 더한 합이 원소의 개수라는 것을 보인다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, inverse-function, function-composition, image-and-preimage, mathematical-induction, prime-number, well-ordering-principle, natural-numbers-are-infinite, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, maximum-of-finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, power-of-a-real-number, real-function-space, sequence, series-and-partial-sums, finite-sum-of-reals, sum-of-a-series, series-indexed-from-zero, extended-nonnegative-reals, series-in-extended-nonnegative-reals, sum-over-a-finite-set]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, 소절 Infinite Sample Spaces 와 Example 1.13 (p.28–29); 2.1절 Simulation of Continuous Probabilities 첫머리 (p.41); 6.1절 Expected Value of Discrete Random Variables, Theorem 6.1 과 그 뒤 문단 (p.230)
    checked: original
    note: "출처는 가산 무한 표본공간 Ω = {ω₁, ω₂, ω₃, …} 에서 확률 질량 함수(출처의 이름은 distribution function)를 'defined exactly as in Definition 1.2, except that the sum must now be a convergent infinite sum' 이라고 적는다(p.29). 이 항목은 그 합을 Ω 를 늘어놓는 차례 없이, 유한 부분집합 위의 합의 상한으로 정한다. 출처 2.1절 첫머리(p.41)는 괄호 안에서 'summing an uncountable number of real numbers is a tricky business; in particular, in order for such a sum to have any meaning, at most countably many of the summands can be different than 0' 이라고 적는다. 이 항목의 정의는 아무 집합 A 에서 값을 주고, 그 값이 실수일 때 0 이 아닌 항이 가산 개라는 것은 진술하지 않는다. 출처의 Theorem 6.1(p.230)은 증명을 'involving nothing more than grouping values of X with a common Y-value' 라고 적는데, 이 항목의 (8)이 그런 묶기를 0 이상인 항에서 증명한다. 예시 '정수 전체 위에서 2 의 음의 거듭제곱의 합'은 ℕ 위의 합 Σ (1/2)ⁿ = 1 을 쓰고, 이것은 출처 Example 1.13(p.29)의 m(n) = 1/2ⁿ 의 합과 같은 급수이다."
  - ref: lebl-basic-analysis
    loc: 2.5.1절 Definition 2.5.1 (p.87), Example 2.5.4, Proposition 2.5.5 (p.88)
    checked: original
    note: "(10)의 (ii)(iii)이 같다고 보이는 급수의 합은 출처 Definition 2.5.1(p.87)을 따른 sum-of-a-series 의 것이다. 예시 '정수 전체 위에서 2 의 음의 거듭제곱의 합'이 쓰는 ℕ 위의 합 Σ (1/2)ⁿ = 1 은 출처 Example 2.5.4(p.88)의 급수와 같다. 확인 질문 '$A = \\{n \\in \\mathbb{N} : 4 \\le n\\}$ 위에서 $(1/3)^x$의 합은 얼마인가?'가 쓰는 등비급수의 합은 출처 Proposition 2.5.5(p.88)의 공식 Σ_{n=0}^∞ rⁿ = 1/(1 − r) 와 같은 내용이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(기존 가산성 항목과의 겹침 확인). 자기 검토에서 공집합·발산 급수·m ≤ 0 에서 거짓이던 설명 문장 3건을 고쳤다."
added: 2026-12-02
---

:::statement
$[0, \infty]$와 그 순서, 덧셈, 곱셈, 상한 $\sup$은 [[extended-nonnegative-reals]]의 것이고, $[0, \infty]$의 원소열과 그 유한 합 $\sum_{n=1}^{N}$, 무한 합 $\sum_{n=1}^{\infty}$, $\mathbb{N}$의 부분집합 위의 합 $\sum_{n \in A}$은 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 것이다. 유한집합 위의 실숫값 함수의 합은 [[sum-over-a-finite-set]]의 것이다. 유한집합과 원소의 개수 $|A|$는 [[finite-set]], [[number-of-elements-is-unique]]의 것이다. 아래에서 $[0, \infty)$는 $[0, \infty]$의 실수인 원소 전체이고, 그 원소는 실수이다.

**유한집합 위의 합.** $F$가 유한집합이고 $f : F \to [0, \infty]$가 함수라 하자. $f(x) = \infty$인 $x \in F$가 있으면 $\sum_{x \in F} f(x) = \infty$로 정한다. 그런 $x$가 없으면 모든 값이 $0$ 이상인 실수이므로 $f$는 $F$ 위의 실숫값 함수이고, $\sum_{x \in F} f(x)$는 [[sum-over-a-finite-set]]의 합이다. 이 수는 그 항목의 (4)의 (ii)에 의해 $0$ 이상인 실수이다. 값이 모두 $[0, \infty)$에 있는 함수는 $[0, \infty]$에 값을 갖는 함수로 읽어도 실숫값 함수로 읽어도 이 정의에 의해 합이 같으므로, 기호의 뜻이 둘이 되지 않는다.

**집합 위의 합.** $A$가 집합이고 $f : A \to [0, \infty]$가 함수라 하자. $A$의 유한 부분집합 $F$마다 위의 $\sum_{x \in F} f(x)$($f$의 $F$로의 제한의 합)가 정해진다. 그 값 전체의 집합의 상한
$$
\begin{aligned}
&\sum_{x \in A} f(x) \\
&\quad = \sup\Bigl\{ \sum_{x \in F} f(x) : F \subseteq A, \\
&\qquad\qquad F \text{는 유한집합} \Bigr\}
\end{aligned}
$$
을 $f$의 $A$ **위의 합**이라 한다. 상한은 [[extended-nonnegative-reals]]의 (5)의 (i)에 의해 $[0, \infty]$의 원소 하나로 늘 정해진다. $A$가 유한집합이면 아래 (2)의 (i)에 의해 이 수는 위의 유한집합 위의 합과 같으므로 기호의 뜻이 둘이 되지 않는다. 합의 첨자 $x$는 기호 안에서만 쓰는 이름이다. $f$가 $A$를 포함하는 집합 위에서 정의되어 있으면 $\sum_{x \in A} f(x)$는 $f$의 $A$로의 제한의 합이고, "$\sum_{x \in A}(x\text{에 대한 식})$"은 $x \in A$마다 그 식으로 정한 함수 $A \to [0, \infty]$([[real-function-space]]의 (G))의 합이다.

다음이 성립한다. 아래에서 $A$, $B$, $C$, $E$는 집합이고 $f$, $g$는 $A$에서 $[0, \infty]$로의 함수이며 $c$는 $[0, \infty]$의 원소이다.

1. (유한집합 위에서) $F$, $G$, $D$는 유한집합이고 $u$, $v$는 $F$에서 $[0, \infty]$로의 함수이다.
   - (i) $\sum_{x \in \emptyset} u(x) = 0$이다. 대상 $a$와 $\{a\}$ 위의 함수 $w$에서 $\sum_{x \in \{a\}} w(x) = w(a)$이다. 모든 $y \in F$에서 $u(y) \le \sum_{x \in F} u(x)$이다. $\sum_{x \in F} u(x) = 0$인 것은 정확히 모든 $x \in F$에서 $u(x) = 0$일 때이고, $\sum_{x \in F} u(x) < \infty$인 것은 정확히 모든 $u(x)$가 실수일 때이다.
   - (ii) $D \subseteq F$이면 $\sum_{x \in D} u(x) \le \sum_{x \in F} u(x)$이다. $F \cap G = \emptyset$이면 $F \cup G$ 위의 모든 함수 $w : F \cup G \to [0, \infty]$에 대하여 $\sum_{x \in F \cup G} w(x) = \sum_{x \in F} w(x) + \sum_{x \in G} w(x)$이다.
   - (iii) $\sum_{x \in F} \bigl(u(x) + v(x)\bigr) = \sum_{x \in F} u(x) + \sum_{x \in F} v(x)$이고 $\sum_{x \in F} c\,u(x) = c \sum_{x \in F} u(x)$이다. 모든 $x \in F$에서 $u(x) \le v(x)$이면 $\sum_{x \in F} u(x) \le \sum_{x \in F} v(x)$이다.
   - (iv) $\varphi : G \to F$가 전단사이면 $\sum_{y \in G} u(\varphi(y)) = \sum_{x \in F} u(x)$이다.
   - (v) $J$가 유한집합이고 $p : F \to J$가 함수이면, $F_j = \{x \in F : p(x) = j\}$로 두어 $\sum_{x \in F} u(x) = \sum_{j \in J} \sum_{x \in F_j} u(x)$이다.
   - (vi) $N$이 $0$ 이상인 정수이고 $t : \{1, \dots, N\} \to [0, \infty]$이면 $\sum_{x \in \{1, \dots, N\}} t(x) = \sum_{n=1}^{N} t(n)$이다. 오른쪽은 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 유한 합이다.
2. (상한으로서의 성질)
   - (i) $A$가 유한집합이면 위의 상한은 유한집합 위의 합과 같다.
   - (ii) $F$가 $A$의 유한 부분집합이면 $\sum_{x \in F} f(x) \le \sum_{x \in A} f(x)$이다. 특히 모든 $a \in A$에서 $f(a) \le \sum_{x \in A} f(x)$이다.
   - (iii) $u \in [0, \infty]$이고 $A$의 모든 유한 부분집합 $F$에서 $\sum_{x \in F} f(x) \le u$이면 $\sum_{x \in A} f(x) \le u$이다.
   - (iv) $b \in [0, \infty]$이고 $b < \sum_{x \in A} f(x)$이면 $b < \sum_{x \in F} f(x)$인 $A$의 유한 부분집합 $F$가 있다.
3. (비교와 부분집합) 모든 $x \in A$에서 $f(x) \le g(x)$이면 $\sum_{x \in A} f(x) \le \sum_{x \in A} g(x)$이다. $E \subseteq A$이면 $\sum_{x \in E} f(x) \le \sum_{x \in A} f(x)$이고, 이에 더해 모든 $x \in A - E$에서 $f(x) = 0$이면 등호가 성립한다.
4. (항별 합과 상수배)
   $$
   \begin{aligned}
   &\sum_{x \in A} \bigl(f(x) + g(x)\bigr) \\
   &\quad = \sum_{x \in A} f(x) + \sum_{x \in A} g(x), \\
   &\sum_{x \in A} c\,f(x) = c \sum_{x \in A} f(x)
   \end{aligned}
   $$
   이다.
5. ($0$과 $\infty$) $\sum_{x \in A} f(x) = 0$인 것은 정확히 모든 $x \in A$에서 $f(x) = 0$일 때이다. $\sum_{x \in A} f(x) < \infty$이면 모든 $f(x)$는 실수이다. $A = \emptyset$이면 합은 $0$이다.
6. (서로소인 합집합) $B \cap C = \emptyset$이고 $w : B \cup C \to [0, \infty]$이면
   $$
   \begin{aligned}
   &\sum_{x \in B \cup C} w(x) \\
   &\quad = \sum_{x \in B} w(x) + \sum_{x \in C} w(x)
   \end{aligned}
   $$
   이다.
7. (전단사로 옮기기) $\varphi : B \to A$가 전단사이면 $\sum_{y \in B} f(\varphi(y)) = \sum_{x \in A} f(x)$이다.
8. (서로소인 조각으로 나누어 더하기) $I$가 집합이고 $p : A \to I$가 함수라 하자. $i \in I$마다 $A_i = \{x \in A : p(x) = i\}$로 두면($A_i$는 공집합일 수 있다)
   $$
   \sum_{x \in A} f(x) = \sum_{i \in I} \sum_{x \in A_i} f(x)
   $$
   이다. 오른쪽은 $i$에서의 값이 $\sum_{x \in A_i} f(x)$인 함수 $I \to [0, \infty]$의 합이다. $I$와 $A$는 유한일 필요도, 가산일 필요도 없다.
9. (곱집합 위의 합, 토넬리) $w : B \times C \to [0, \infty]$이면
   $$
   \begin{aligned}
   &\sum_{(b, d) \in B \times C} w(b, d) \\
   &\quad = \sum_{b \in B} \sum_{d \in C} w(b, d) \\
   &\quad = \sum_{d \in C} \sum_{b \in B} w(b, d)
   \end{aligned}
   $$
   이다. 가운데와 오른쪽은 (1)의 (v)처럼 안쪽 합을 값으로 하는 함수의 합이다. 특히 $u : B \to [0, \infty]$, $v : C \to [0, \infty]$이면 $\sum_{(b, d) \in B \times C} u(b)\,v(d) = \Bigl(\sum_{b \in B} u(b)\Bigr)\Bigl(\sum_{d \in C} v(d)\Bigr)$이다.
10. (르베그 적분과 측도론의 합, 급수와의 일치)
    - (i) $A \subseteq \mathbb{N}$이고 $(a_n)$이 $[0, \infty]$의 원소열이면 $\sum_{x \in A} a_x = \sum_{n \in A} a_n$이다. 왼쪽은 이 항목의 합($n$에서의 값이 $a_n$인 함수의 $A$로의 제한의 합)이고 오른쪽은 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 부분집합 위의 합이다. 특히 $\sum_{x \in \mathbb{N}} a_x = \sum_{n=1}^{\infty} a_n$이다.
    - (ii) 모든 $a_n$이 실수이면, $\sum_{x \in \mathbb{N}} a_x < \infty$인 것은 정확히 $(a_n)$의 급수가 수렴할 때이고, 이때 $\sum_{x \in \mathbb{N}} a_x$는 [[sum-of-a-series]]의 급수의 합 $\sum_{n=1}^{\infty} a_n$과 같은 실수이다.
    - (iii) $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$으로 쓰자. $f : \mathbb{Z}_{\ge 0} \to [0, \infty)$이면, $\sum_{x \in \mathbb{Z}_{\ge 0}} f(x) < \infty$인 것은 정확히 $n$에서의 값이 $f(n)$인 0부터 번호가 붙은 수열([[series-indexed-from-zero]])의 급수가 수렴할 때이고, 이때 $\sum_{x \in \mathbb{Z}_{\ge 0}} f(x) = \sum_{n=0}^{\infty} f(n)$이다.
    - (iv) $e : \mathbb{N} \to A$가 전단사이면 $\sum_{x \in A} f(x) = \sum_{n=1}^{\infty} f(e(n))$이다. 오른쪽은 $n$번째 항이 $f(e(n))$인 $[0, \infty]$의 원소열의 합이다.
11. (원소의 개수) $A$가 유한집합이면 $\sum_{x \in A} 1 = |A|$이고, $A$가 무한집합이면 $\sum_{x \in A} 1 = \infty$이다. 따라서 $A$가 무한집합이고 모든 $x \in A$에서 $f(x) = c$이면, $c = 0$일 때 $\sum_{x \in A} f(x) = 0$이고 $0 < c$일 때 $\sum_{x \in A} f(x) = \infty$이다.
:::

:::english
$[0, \infty]$ with its order, addition, multiplication, and supremum is as in the entry on extended nonnegative reals; sequences in $[0, \infty]$, their finite sums $\sum_{n=1}^{N}$, infinite sums $\sum_{n=1}^{\infty}$, and sums $\sum_{n \in A}$ over subsets of $\mathbb{N}$ are as in the entry on sums in $[0, \infty]$. Sums of real-valued functions over finite sets are as in the entry on sums over a finite set. Below, $[0, \infty)$ is the set of real elements of $[0, \infty]$.

**Sums over finite sets.** Let $F$ be a finite set and $f : F \to [0, \infty]$ a function. If $f(x) = \infty$ for some $x \in F$, put $\sum_{x \in F} f(x) = \infty$. Otherwise all values are nonnegative reals, $f$ is a real-valued function on $F$, and $\sum_{x \in F} f(x)$ is the sum from the entry on sums over a finite set; by (4)(ii) of that entry it is a nonnegative real. A function with all values in $[0, \infty)$ has the same sum whether it is read as $[0, \infty]$-valued or as real-valued, so the symbol has only one meaning.

**Sums over sets.** Let $A$ be a set and $f : A \to [0, \infty]$ a function. For each finite subset $F$ of $A$ the sum $\sum_{x \in F} f(x)$ above (of the restriction of $f$ to $F$) is defined. The supremum of all these values,
$$
\begin{aligned}
&\sum_{x \in A} f(x) \\
&\quad = \sup\Bigl\{ \sum_{x \in F} f(x) : F \subseteq A, \\
&\qquad\qquad F \text{ finite} \Bigr\},
\end{aligned}
$$
is called the **sum of $f$ over $A$**. By (5)(i) of the entry on extended nonnegative reals this supremum always exists as one element of $[0, \infty]$. If $A$ is finite, then by (2)(i) below this number equals the sum over a finite set above, so the symbol has only one meaning. The summation index $x$ is a name used only inside the symbol. If $f$ is defined on a set containing $A$, then $\sum_{x \in A} f(x)$ is the sum of the restriction of $f$ to $A$, and "$\sum_{x \in A}(\text{an expression in } x)$" is the sum of the function $A \to [0, \infty]$ defined by that expression.

The following hold. Below, $A$, $B$, $C$, $E$ are sets, $f$, $g$ are functions from $A$ to $[0, \infty]$, and $c$ is an element of $[0, \infty]$.

1. (On finite sets) $F$, $G$, $D$ are finite sets and $u$, $v$ are functions from $F$ to $[0, \infty]$.
   - (i) $\sum_{x \in \emptyset} u(x) = 0$. For an object $a$ and a function $w$ on $\{a\}$, $\sum_{x \in \{a\}} w(x) = w(a)$. For all $y \in F$, $u(y) \le \sum_{x \in F} u(x)$. $\sum_{x \in F} u(x) = 0$ exactly when $u(x) = 0$ for all $x \in F$, and $\sum_{x \in F} u(x) < \infty$ exactly when every $u(x)$ is real.
   - (ii) If $D \subseteq F$, then $\sum_{x \in D} u(x) \le \sum_{x \in F} u(x)$. If $F \cap G = \emptyset$, then for every function $w : F \cup G \to [0, \infty]$, $\sum_{x \in F \cup G} w(x) = \sum_{x \in F} w(x) + \sum_{x \in G} w(x)$.
   - (iii) $\sum_{x \in F} \bigl(u(x) + v(x)\bigr) = \sum_{x \in F} u(x) + \sum_{x \in F} v(x)$ and $\sum_{x \in F} c\,u(x) = c \sum_{x \in F} u(x)$. If $u(x) \le v(x)$ for all $x \in F$, then $\sum_{x \in F} u(x) \le \sum_{x \in F} v(x)$.
   - (iv) If $\varphi : G \to F$ is a bijection, then $\sum_{y \in G} u(\varphi(y)) = \sum_{x \in F} u(x)$.
   - (v) If $J$ is a finite set and $p : F \to J$ a function, then with $F_j = \{x \in F : p(x) = j\}$, $\sum_{x \in F} u(x) = \sum_{j \in J} \sum_{x \in F_j} u(x)$.
   - (vi) If $N \ge 0$ is an integer and $t : \{1, \dots, N\} \to [0, \infty]$, then $\sum_{x \in \{1, \dots, N\}} t(x) = \sum_{n=1}^{N} t(n)$, the right side being the finite sum of the entry on sums in $[0, \infty]$.
2. (Properties as a supremum)
   - (i) If $A$ is finite, the supremum above equals the sum over a finite set.
   - (ii) If $F$ is a finite subset of $A$, then $\sum_{x \in F} f(x) \le \sum_{x \in A} f(x)$. In particular $f(a) \le \sum_{x \in A} f(x)$ for all $a \in A$.
   - (iii) If $u \in [0, \infty]$ and $\sum_{x \in F} f(x) \le u$ for every finite subset $F$ of $A$, then $\sum_{x \in A} f(x) \le u$.
   - (iv) If $b \in [0, \infty]$ and $b < \sum_{x \in A} f(x)$, then there is a finite subset $F$ of $A$ with $b < \sum_{x \in F} f(x)$.
3. (Comparison and subsets) If $f(x) \le g(x)$ for all $x \in A$, then $\sum_{x \in A} f(x) \le \sum_{x \in A} g(x)$. If $E \subseteq A$, then $\sum_{x \in E} f(x) \le \sum_{x \in A} f(x)$, with equality if moreover $f(x) = 0$ for all $x \in A - E$.
4. (Termwise sums and constant multiples)
   $$
   \begin{aligned}
   &\sum_{x \in A} \bigl(f(x) + g(x)\bigr) \\
   &\quad = \sum_{x \in A} f(x) + \sum_{x \in A} g(x), \\
   &\sum_{x \in A} c\,f(x) = c \sum_{x \in A} f(x).
   \end{aligned}
   $$
5. ($0$ and $\infty$) $\sum_{x \in A} f(x) = 0$ exactly when $f(x) = 0$ for all $x \in A$. If $\sum_{x \in A} f(x) < \infty$, then every $f(x)$ is real. If $A = \emptyset$, the sum is $0$.
6. (Disjoint unions) If $B \cap C = \emptyset$ and $w : B \cup C \to [0, \infty]$, then
   $$
   \begin{aligned}
   &\sum_{x \in B \cup C} w(x) \\
   &\quad = \sum_{x \in B} w(x) + \sum_{x \in C} w(x).
   \end{aligned}
   $$
7. (Transport by a bijection) If $\varphi : B \to A$ is a bijection, then $\sum_{y \in B} f(\varphi(y)) = \sum_{x \in A} f(x)$.
8. (Summing over disjoint pieces) Let $I$ be a set and $p : A \to I$ a function. For $i \in I$ put $A_i = \{x \in A : p(x) = i\}$ ($A_i$ may be empty). Then
   $$
   \sum_{x \in A} f(x) = \sum_{i \in I} \sum_{x \in A_i} f(x),
   $$
   where the right side is the sum of the function $I \to [0, \infty]$ whose value at $i$ is $\sum_{x \in A_i} f(x)$. Neither $I$ nor $A$ needs to be finite or countable.
9. (Sums over products, Tonelli) If $w : B \times C \to [0, \infty]$, then
   $$
   \begin{aligned}
   &\sum_{(b, d) \in B \times C} w(b, d) \\
   &\quad = \sum_{b \in B} \sum_{d \in C} w(b, d) \\
   &\quad = \sum_{d \in C} \sum_{b \in B} w(b, d),
   \end{aligned}
   $$
   where the middle and right sides are sums of the functions whose values are the inner sums, as in (1)(v). In particular, if $u : B \to [0, \infty]$ and $v : C \to [0, \infty]$, then $\sum_{(b, d) \in B \times C} u(b)\,v(d) = \Bigl(\sum_{b \in B} u(b)\Bigr)\Bigl(\sum_{d \in C} v(d)\Bigr)$.
10. (Agreement with the sums of the Lebesgue course and with series)
    - (i) If $A \subseteq \mathbb{N}$ and $(a_n)$ is a sequence in $[0, \infty]$, then $\sum_{x \in A} a_x = \sum_{n \in A} a_n$, where the left side is the sum in this entry (of the restriction to $A$ of the function with value $a_n$ at $n$) and the right side is the sum over a subset from the entry on sums in $[0, \infty]$. In particular $\sum_{x \in \mathbb{N}} a_x = \sum_{n=1}^{\infty} a_n$.
    - (ii) If every $a_n$ is real, then $\sum_{x \in \mathbb{N}} a_x < \infty$ exactly when the series of $(a_n)$ converges, and in that case $\sum_{x \in \mathbb{N}} a_x$ is the same real number as the sum $\sum_{n=1}^{\infty} a_n$ of the series.
    - (iii) Write $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$. If $f : \mathbb{Z}_{\ge 0} \to [0, \infty)$, then $\sum_{x \in \mathbb{Z}_{\ge 0}} f(x) < \infty$ exactly when the series of the sequence indexed from zero with value $f(n)$ at $n$ converges, and then $\sum_{x \in \mathbb{Z}_{\ge 0}} f(x) = \sum_{n=0}^{\infty} f(n)$.
    - (iv) If $e : \mathbb{N} \to A$ is a bijection, then $\sum_{x \in A} f(x) = \sum_{n=1}^{\infty} f(e(n))$, the right side being the sum of the sequence in $[0, \infty]$ with $n$-th term $f(e(n))$.
11. (Number of elements) If $A$ is finite, then $\sum_{x \in A} 1 = |A|$; if $A$ is infinite, then $\sum_{x \in A} 1 = \infty$. Hence, if $A$ is infinite and $f(x) = c$ for all $x \in A$, then $\sum_{x \in A} f(x) = 0$ when $c = 0$ and $\sum_{x \in A} f(x) = \infty$ when $0 < c$.
:::

## 직관

번호가 붙은 항의 합 $\sum_{n=1}^{\infty} a_n$은 앞에서부터 차례로 더해 가는 부분합으로 정합니다. 그런데 확률을 매길 결과들의 집합에는 정해진 차례가 없는 일이 많습니다. 정수 전체나 주사위를 여러 번 던진 결과의 집합처럼, 원소를 늘어놓는 방법이 여럿이고 그중 어느 것도 특별하지 않습니다. 이 항목은 차례를 쓰지 않고 합을 정합니다. 원소 가운데 유한 개를 아무렇게나 골라 그 값들을 더하고, 그렇게 얻을 수 있는 수 전체의 상한을 합으로 삼습니다.

항이 $0$ 이상이므로 더 많이 고를수록 합은 줄지 않습니다((1)의 (ii)). 그래서 "유한 부분집합 위의 합의 상한"은 "모두 더하면 결국 닿는 값"이라는 뜻이 됩니다. 저금통에 동전을 넣는 일에 견주면, 어떤 동전들을 먼저 넣든 저금통에 든 돈은 넣은 동전의 합이고, 모든 동전을 넣은 뒤의 금액은 "일부만 넣었을 때의 금액"들 가운데 어느 것보다도 작지 않은 가장 작은 값입니다. 이 비유가 맞는 까닭은 동전을 꺼내는 일이 없다는 것, 곧 항이 $0$ 이상이라는 것입니다. 음의 값이 섞이면 이 정의는 맞지 않습니다(아래 반례).

차례를 쓰지 않으므로 늘어놓는 방법을 바꾸어도 합이 같다는 것을 따로 증명할 필요가 없습니다((7)). 원소를 조각으로 나누어 조각마다 더한 뒤 그 합들을 더해도 같다는 (8)은 조각의 개수가 유한이 아니어도 성립합니다. 곱집합 위의 합을 행마다 더하든 열마다 더하든 같다는 (9)는 (8)에서 바로 나옵니다.

## 성질의 증명

:::proof
[[extended-nonnegative-reals]]의 번호를 "확장 실수의 (3)"처럼, [[sum-over-a-finite-set]]의 번호를 "유한 합의 (5)"처럼 쓴다. 확장 실수의 (2)의 (iv)에 의해 $[0, \infty]$의 원소는 실수이거나 $\infty$이다.

**1의 증명.** (i) $\emptyset$에는 원소가 없으므로 둘째 경우이고 유한 합의 (1)의 (ii)에 의해 $0$이다. $w(a) = \infty$이면 정의에 의해 $\sum_{x \in \{a\}} w(x) = \infty = w(a)$이고, 아니면 유한 합의 (1)의 (iii)에 의해 $w(a)$이다. 셋째 문장: $u(x) = \infty$인 $x$가 있으면 합이 $\infty$이므로 확장 실수의 (2)의 (iv)에 의해 성립한다. 아니면 모든 값이 실수이고, [[subset-of-finite-set]]의 1에 의해 $F - \{y\}$는 유한집합이며, 유한 합의 (5)의 (i)과 (1)의 (iii)에 의해 $\sum_{x \in F} u(x) = \sum_{x \in F - \{y\}} u(x) + u(y)$이다. 첫째 항은 유한 합의 (4)의 (ii)에 의해 $0$ 이상이므로 [[order-properties-of-reals|순서의 성질]]에 의해 합은 $u(y)$ 이상이다. 넷째 문장: 모든 $u(x) = 0$이면 둘째 경우이고 유한 합의 (4)의 (iv)에 의해 합은 $|F| \cdot 0 = 0$이다. 거꾸로 합이 $0$이면 셋째 문장과 확장 실수의 (2)의 (ii)에 의해 $0 \le u(x) \le 0$이므로 $u(x) = 0$이다. 다섯째 문장은 정의의 두 경우 그대로이다.

(ii) 둘째 문장부터 보인다. [[sum-over-a-finite-set|유한 합]]의 (5)의 (i)에 의해 $F \cup G$는 유한집합이다. $w(x) = \infty$인 $x \in F \cup G$가 있으면 $x$는 $F$나 $G$에 속하므로 왼쪽과 오른쪽의 한 항이 $\infty$이고, 확장 실수의 (3)의 (i)에 의해 양쪽 모두 $\infty$이다. 아니면 모든 값이 실수이고 유한 합의 (5)의 (i)이다. 첫째 문장: $F - D$는 유한집합이고 $D \cap (F - D) = \emptyset$, $D \cup (F - D) = F$이므로 둘째 문장에 의해 $\sum_{F} u = \sum_{D} u + \sum_{F - D} u$이고 확장 실수의 (3)의 (ii)의 셋째 문장에 의해 이것은 $\sum_{D} u$ 이상이다.

(iii) 합: 어떤 $x$에서 $u(x) + v(x) = \infty$이면 확장 실수의 (3)의 (iii)에 의해 $u(x) = \infty$이거나 $v(x) = \infty$이므로 양쪽 모두 $\infty$이다(확장 실수의 (3)의 (i)). 아니면 모든 값이 실수이고 유한 합의 (4)의 (i)이다. 상수배: $c = 0$이면 확장 실수의 (4)의 (i)에 의해 모든 $c\,u(x)$가 $0$이므로 왼쪽은 (i)에 의해 $0$이고 오른쪽도 $0$이다. $c = \infty$이고 모든 $u(x) = 0$이면 양쪽 모두 $0$이다. $c = \infty$이고 $0 < u(y)$인 $y$가 있으면 $c\,u(y) = \infty$이므로 왼쪽은 $\infty$이고, (i)에 의해 $0 < u(y) \le \sum_F u$이므로 오른쪽도 $\infty$이다(확장 실수의 (4)의 (i)). $c$가 양의 실수이고 $u(y) = \infty$인 $y$가 있으면 양쪽 모두 $\infty$이다. $c$가 양의 실수이고 모든 값이 실수이면 유한 합의 (4)의 (i)의 마지막 문장이다. 비교: $v(y) = \infty$인 $y$가 있으면 오른쪽이 $\infty$이다. 아니면 모든 $v(x)$가 실수이고, $u(x) \le v(x)$이므로 확장 실수의 (2)의 (iv)에 의해 모든 $u(x)$도 실수이며 유한 합의 (4)의 (ii)이다.

(iv) $\varphi$가 전사이므로 $u(x) = \infty$인 $x \in F$가 있는 것은 정확히 $u(\varphi(y)) = \infty$인 $y \in G$가 있을 때이다. 그때는 양쪽 모두 $\infty$이고, 아니면 유한 합의 (3)이다.

(v) $u(y) = \infty$인 $y$가 있으면 왼쪽은 $\infty$이고, $y \in F_{p(y)}$이므로 (i)에 의해 $j = p(y)$에서 안쪽 합이 $\infty$이며, 다시 (i)에 의해 바깥 합도 $\infty$이다. 아니면 모든 값이 실수이고, 안쪽 합은 모두 실수이므로 유한 합의 (6)이다.

(vi) $t(n) = \infty$인 $n$이 있으면 양쪽 모두 정의에 의해 $\infty$이다. 아니면 왼쪽은 유한 합의 (2)의 (i)에 의해 $\sum_{i=1}^{N} t(i)$(리만 적분의 유한 합)이고, 오른쪽은 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 유한 합의 첫째 경우에 의해 같은 수이다.

**2의 증명.** (i) $A$가 유한집합이면 $A$ 자신이 $A$의 유한 부분집합이므로 $\sum_{x \in A} f(x)$(유한집합 위의 합)는 상한을 잡는 집합의 원소이고, (1)의 (ii)에 의해 그 집합의 모든 원소 이하이다. 그래서 이 수는 그 집합의 상계이고, 그 집합의 모든 상계 이하이다(자기 자신이 그 집합의 원소이므로). 상한의 정의에 의해 이것이 상한이다.

(ii)와 (iii)은 상한의 정의(상계이고 가장 작다)이다. (ii)의 마지막 문장은 $F = \{a\}$와 (1)의 (i)이다. (iv)는 확장 실수의 (5)의 (v)이다.

**3의 증명.** $F$가 $A$의 유한 부분집합이면 (1)의 (iii)과 (2)의 (ii)에 의해 $\sum_F f \le \sum_F g \le \sum_A g$이므로 (2)의 (iii)에 의해 첫 문장이 나온다. $E$의 유한 부분집합은 $A$의 유한 부분집합이므로 (2)의 (ii)에 의해 $\sum_F f \le \sum_A f$이고, (2)의 (iii)을 $E$에 쓰면 둘째 문장이 나온다. 셋째 문장: $F$가 $A$의 유한 부분집합이면 $F \cap E$와 $F - E$는 유한집합이고([[subset-of-finite-set]]의 1) 서로소이며 합집합이 $F$이다. $F - E \subseteq A - E$이므로 그 위에서 $f = 0$이고, (1)의 (ii)와 (i)에 의해 $\sum_F f = \sum_{F \cap E} f + 0 \le \sum_E f$이다((2)의 (ii)를 $E$에 쓴 것). (2)의 (iii)에 의해 $\sum_A f \le \sum_E f$이다.

**4의 증명.** 합: $F$가 $A$의 유한 부분집합이면 (1)의 (iii), (2)의 (ii), 확장 실수의 (3)의 (ii)에 의해 $\sum_F (f + g) = \sum_F f + \sum_F g \le \sum_A f + \sum_A g$이므로 왼쪽 $\le$ 오른쪽이다. 거꾸로 $S = \{\sum_F f : F\}$, $T = \{\sum_G g : G\}$($F$, $G$는 $A$의 유한 부분집합)는 $\emptyset$에서의 값을 원소로 가지므로 공집합이 아니고, 확장 실수의 (6)의 (i)에 의해 오른쪽은 $\sup\{s + t : s \in S,\ t \in T\}$이다. $F$, $G$가 $A$의 유한 부분집합이면 $H = F \cup G$는 유한 합의 (5)의 (iv)에 의해 유한집합이고, (1)의 (ii)의 첫 문장, 확장 실수의 (3)의 (ii), (1)의 (iii), (2)의 (ii)에 의해
$$
\begin{aligned}
&\sum_{x \in F} f(x) + \sum_{x \in G} g(x) \\
&\quad \le \sum_{x \in H} f(x) + \sum_{x \in H} g(x) \\
&\quad = \sum_{x \in H} \bigl(f(x) + g(x)\bigr) \\
&\quad \le \sum_{x \in A} \bigl(f(x) + g(x)\bigr)
\end{aligned}
$$
이다. 그래서 왼쪽이 그 집합의 상계이고 오른쪽 $\le$ 왼쪽이다. 상수배: (1)의 (iii)에 의해 $\{\sum_F c\,f : F\} = \{c \sum_F f : F\}$이고 확장 실수의 (6)의 (ii)에 의해 그 상한은 $c \sum_A f$이다.

**5의 증명.** 모든 $f(x) = 0$이면 (1)의 (i)에 의해 모든 유한 합이 $0$이므로 $0$이 상계이고 (2)의 (iii)과 확장 실수의 (2)의 (iv)에 의해 합은 $0$이다. 거꾸로 합이 $0$이면 (2)의 (ii)에 의해 $0 \le f(a) \le 0$이다. 둘째 문장: (2)의 (ii)와 확장 실수의 (2)의 (iv)이다. 셋째 문장은 (2)의 (i)과 (1)의 (i)이다.

**6의 증명.** $F$가 $B \cup C$의 유한 부분집합이면 $F \cap B$, $F \cap C$는 서로소인 유한집합이고 합집합이 $F$이므로 (1)의 (ii), (2)의 (ii), 확장 실수의 (3)의 (ii)에 의해 $\sum_F w \le \sum_B w + \sum_C w$이다. (2)의 (iii)에 의해 왼쪽 $\le$ 오른쪽이다. 거꾸로 $F \subseteq B$, $G \subseteq C$가 유한이면 $F \cap G = \emptyset$이므로 $\sum_F w + \sum_G w = \sum_{F \cup G} w \le \sum_{B \cup C} w$이고, 확장 실수의 (6)의 (i)(두 집합은 $\emptyset$에서의 값을 가져 공집합이 아니다)에 의해 오른쪽 $\le$ 왼쪽이다.

**7의 증명.** $G$가 $B$의 유한 부분집합이면 [[image-of-finite-set]]의 1과 2에 의해 $\varphi(G)$는 유한집합이고, $\varphi$는 단사이므로 공역을 $\varphi(G)$로 둔 제한 $\varphi|_G : G \to \varphi(G)$는 전단사이다. (1)의 (iv)와 (2)의 (ii)에 의해 $\sum_{y \in G} f(\varphi(y)) = \sum_{x \in \varphi(G)} f(x) \le \sum_{x \in A} f(x)$이고, (2)의 (iii)에 의해 왼쪽 $\le$ 오른쪽이다. [[finite-set]]의 (F3)에 의해 $\varphi^{-1} : A \to B$도 전단사이므로, 방금 보인 것을 $\varphi^{-1}$과 함수 $f \circ \varphi : B \to [0, \infty]$에 쓰면 $\sum_{x \in A} f(\varphi(\varphi^{-1}(x))) \le \sum_{y \in B} f(\varphi(y))$이고 왼쪽은 $\sum_{x \in A} f(x)$이다.

**8의 증명.** $s : I \to [0, \infty]$를 $s(i) = \sum_{x \in A_i} f(x)$로 정한 함수라 하자((G)).

왼쪽 $\le$ 오른쪽: $F$가 $A$의 유한 부분집합이면 $J = p(F)$는 [[image-of-finite-set]]의 1에 의해 유한집합이다. $F$ 위에서 값이 $p(x)$인 함수 $F \to J$에 (1)의 (v)를 쓰면 $F_j = F \cap A_j$이고 $\sum_F f = \sum_{j \in J} \sum_{F \cap A_j} f$이다. $F \cap A_j$는 $A_j$의 유한 부분집합이므로 (2)의 (ii)에 의해 안쪽 합은 $s(j)$ 이하이고, (1)의 (iii)과 (2)의 (ii)($J \subseteq I$)에 의해 $\sum_F f \le \sum_{j \in J} s(j) \le \sum_{i \in I} s(i)$이다. (2)의 (iii)에 의해 왼쪽 $\le$ 오른쪽이다.

오른쪽 $\le$ 왼쪽: $I$의 유한 부분집합 $J$마다 $A^J = \{x \in A : p(x) \in J\}$로 두고, $|J|$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 "$\sum_{x \in A^J} f(x) = \sum_{j \in J} s(j)$"를 보인다. $|J| = 0$이면 $J = \emptyset$, $A^J = \emptyset$이고 양쪽은 (5)와 (1)의 (i)에 의해 $0$이다. $|J| = N + 1$이면 $j_0 \in J$를 하나 잡아 $J' = J - \{j_0\}$로 두면 [[adding-or-removing-an-element]]의 (b)에 의해 $|J'| = N$이다. $A^J$는 서로소인 $A^{J'}$와 $A_{j_0}$의 합집합이므로 (6), 귀납 가정, (1)의 (ii)와 (i)에 의해
$$
\begin{aligned}
&\sum_{x \in A^J} f(x) \\
&\quad = \sum_{x \in A^{J'}} f(x) + s(j_0) \\
&\quad = \sum_{j \in J'} s(j) + s(j_0) \\
&\quad = \sum_{j \in J} s(j)
\end{aligned}
$$
이다. 이제 (3)에 의해 $\sum_{j \in J} s(j) = \sum_{A^J} f \le \sum_A f$이고, 이것이 $I$의 모든 유한 부분집합 $J$에서 성립하므로 (2)의 (iii)에 의해 오른쪽 $\le$ 왼쪽이다.

**9의 증명.** $b \in B$마다 $d$에서의 값이 $(b, d)$인 함수 $\varphi_b : C \to \{b\} \times C$는 전단사이다([[cartesian-product|곱집합]]의 순서쌍의 같음). (8)을 $A = B \times C$, $I = B$, 첫째 성분 $p(b, d) = b$에 쓰면 조각은 $\{b\} \times C$이고, (7)에 의해 그 위의 합은 $\sum_{d \in C} w(b, d)$이므로 첫 등식이 나온다. $(b, d)$에서의 값이 $(d, b)$인 함수 $\psi : B \times C \to C \times B$는 전단사이고 $(d, b)$에서의 값이 $w(b, d)$인 함수 $w'$에 대해 $w' \circ \psi = w$이므로, (7)과 첫 등식을 $C \times B$와 $w'$에 쓰면 둘째 등식이 나온다. 마지막 문장: 첫 등식, $b$마다 $c = u(b)$로 쓴 (4), 확장 실수의 (4)의 (i)(교환법칙), $c = \sum_{d \in C} v(d)$로 쓴 (4)에 의해 $\sum_{(b, d)} u(b) v(d) = \sum_{b} u(b) \sum_{d} v(d) = \bigl(\sum_d v(d)\bigr) \sum_b u(b)$이고, 다시 교환법칙을 쓴다.

**10의 증명.** (i) $(b_n)$을 $(a_n)$을 $A$ 밖에서 $0$으로 채운 원소열이라 하면 오른쪽은 $\sum_{n=1}^{\infty} b_n = \sup\{\sum_{n=1}^{N} b_n : N \in \mathbb{N}\}$이다. 자연수 $N$마다, (1)의 (vi), (1)의 (ii)의 둘째 문장($\{1, \dots, N\}$을 서로소인 $\{1, \dots, N\} \cap A$와 $\{1, \dots, N\} - A$로 나눈다)과 $\{1, \dots, N\} - A$ 위에서 $b = 0$이므로 그 위의 합이 $0$이라는 (1)의 (i)의 넷째 문장, $A$ 위에서 $b_n = a_n$이라는 것, (2)의 (ii)에 의해
$$
\begin{aligned}
\sum_{n=1}^{N} b_n &= \sum_{x \in \{1, \dots, N\} \cap A} b_x \\
&= \sum_{x \in \{1, \dots, N\} \cap A} a_x \le \sum_{x \in A} a_x
\end{aligned}
$$
이므로 오른쪽 $\le$ 왼쪽이다(상한의 정의). 거꾸로 $F$가 $A$의 유한 부분집합이라 하자. $F = \emptyset$이면 $\sum_F a = 0$은 오른쪽 이하이다. 아니면 [[maximum-of-finite-set]]의 1에 의해 $F$는 최댓값 $M$을 갖고, $M \in F \subseteq \mathbb{N}$이므로 $F \subseteq \{1, \dots, M\}$이다. (1)의 (ii)의 첫 문장, (1)의 (vi), [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 (2)에 의해 $\sum_F a = \sum_F b \le \sum_{\{1, \dots, M\}} b = \sum_{n=1}^{M} b_n \le \sum_{n=1}^{\infty} b_n$이다. (2)의 (iii)에 의해 왼쪽 $\le$ 오른쪽이다. 마지막 문장은 $A = \mathbb{N}$과 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 (7)의 (i)이다.

(ii) (i)과 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 (3)의 (i)이다.

(iii) $j$에서의 값이 $j - 1$인 함수 $\psi : \mathbb{N} \to \mathbb{Z}_{\ge 0}$는 전단사이다(역은 $n$에서 $n + 1$). (7)과 (i)에 의해 $\sum_{x \in \mathbb{Z}_{\ge 0}} f(x) = \sum_{j \in \mathbb{N}} f(j - 1) = \sum_{j=1}^{\infty} f(j - 1)$이다. [[series-indexed-from-zero]]의 정의에 의해 0부터 번호가 붙은 수열 $(f(n))_{n \ge 0}$의 급수가 수렴하는 것은 정확히 한 칸 옮긴 수열 $(f(j - 1))$의 급수가 수렴할 때이고 그때 두 합이 같으므로, (ii)를 한 칸 옮긴 수열에 쓰면 된다.

(iv) (7)을 $\varphi = e$에 쓰고 (i)의 마지막 문장을 $a_n = f(e(n))$에 쓴다.

**11의 증명.** $A$가 유한집합이면 모든 값이 실수 $1$이므로 (2)의 (i)과 유한 합의 (4)의 (iv)에 의해 합은 $|A|$이다. $A$가 무한집합이라 하자. $0$ 이상인 모든 정수 $N$에서 "$A$의 부분집합으로서 원소를 $N$개 갖는 것이 있다"를 귀납법으로 보인다. $N = 0$이면 $\emptyset$이다. $F \subseteq A$가 원소를 $N$개 가지면 $A$는 유한집합이 아니므로 $F \ne A$이고 $x \in A - F$가 있으며, [[adding-or-removing-an-element]]의 (a)에 의해 $F \cup \{x\} \subseteq A$는 원소를 $N + 1$개 갖는다. 이제 $\sum_{x \in A} 1$이 실수 $t$라 하면 [[archimedean-property|아르키메데스 성질]]의 1에 의해 $t < N$인 자연수 $N$이 있고, 원소가 $N$개인 $F \subseteq A$에서 (2)의 (ii)와 유한 합의 (4)의 (iv)에 의해 $N = \sum_{x \in F} 1 \le t$이므로 모순이다. 그래서 합은 $\infty$이다. 마지막 문장은 (4)의 상수배와 확장 실수의 (4)의 (i)($0 \cdot \infty = 0$, $0 < c$이면 $c\,\infty = \infty$)이다.
:::

## 예시와 반례

:::example[정수 전체 위에서 2 의 음의 거듭제곱의 합]
$f : \mathbb{Z} \to [0, \infty)$를 $f(x) = (1/2)^{|x|}$로 정합니다. $\mathbb{Z}$에는 정해진 첫 원소가 없지만 이 항목의 합은 정해집니다. $p(x)$를 $x < 0$이면 $-1$, $x = 0$이면 $0$, $0 < x$이면 $1$로 두고 (8)을 쓰면 조각은 $\{x \in \mathbb{Z} : x < 0\}$, $\{0\}$, $\mathbb{N}$입니다. $\mathbb{N}$ 위의 합은 (10)의 (ii)와 [[sum-of-a-series]]의 (6)의 (iii)($r = 1/2$, $m = 1$)에 의해 $\sum_{n=1}^{\infty} (1/2)^n = (1/2)/(1 - 1/2) = 1$입니다. 음의 정수 쪽은 $n$에서 $-n$으로 가는 전단사 $\mathbb{N} \to \{x < 0\}$와 (7)에 의해 같은 합 $1$이고, $\{0\}$ 위의 합은 $(1/2)^0 = 1$입니다. 바깥 합은 $\{-1, 0, 1\}$ 위의 유한 합이므로
$$
\sum_{x \in \mathbb{Z}} \Bigl(\frac{1}{2}\Bigr)^{|x|} = 1 + 1 + 1 = 3
$$
입니다.
:::

:::counterexample[값이 음수인 원소가 있으면 상한이 합과 다를 수 있다]
$A = \{1, 2\}$이고 $f(1) = 1$, $f(2) = -1$이라 합시다. 이 $f$는 $[0, \infty]$에 값을 갖지 않으므로 이 항목의 정의가 쓰이지 않습니다. 정의의 식을 그대로 옮겨 유한 부분집합 위의 합의 상한을 잡으면 $\emptyset$, $\{1\}$, $\{2\}$, $\{1, 2\}$ 위의 합이 $0$, $1$, $-1$, $0$이므로 상한은 $1$입니다. 그런데 [[sum-over-a-finite-set]]의 합은 $1 + (-1) = 0$입니다. 음의 값이 있으면 더 많이 고를수록 합이 작아질 수 있어 상한이 "모두 더한 값"이 되지 않습니다.
:::

## 확인 질문

:::check[$A = \{n \in \mathbb{N} : 4 \le n\}$ 위에서 $(1/3)^x$의 합은 얼마인가?]
$1/54$입니다. (10)의 (ii)와 [[sum-of-a-series]]의 (6)의 (iii)에 의해 $\sum_{x \in \mathbb{N}} (1/3)^x = (1/3)/(1 - 1/3) = 1/2$입니다. $\mathbb{N}$은 서로소인 $\{1, 2, 3\}$과 $A$의 합집합이므로 (6)에 의해 $1/2 = (1/3 + 1/9 + 1/27) + \sum_{x \in A} (1/3)^x = 13/27 + \sum_{x \in A} (1/3)^x$이고, 실수의 뺄셈으로 $\sum_{x \in A} (1/3)^x = 1/2 - 13/27 = 1/54$입니다.
:::

:::check[합이 실수이면 값이 $0$이 아닌 원소는 유한 개뿐인가?]
아닙니다. $\mathbb{N}$ 위에서 $f(x) = (1/2)^x$이면 모든 값이 $0$보다 크지만 합은 $1$입니다. 거꾸로 값이 $0$이 아닌 원소가 유한 개이면, 그 원소들의 집합을 $E$라 할 때 (3)과 (2)의 (i)에 의해 합은 $E$ 위의 유한 합이고 모든 값이 실수이면 실수입니다.
:::
