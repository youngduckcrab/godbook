---
title: 유한집합 위의 합
title_en: Sum over a Finite Set
aliases: [유한집합 위의 실수의 합, 첨자 집합 위의 합, finite sum over a set, sum indexed by a finite set]
kind: definition
field: real-analysis
msc: ["26", "05A99"]
level: undergrad
summary: 유한집합 A 위의 실숫값 함수 f 의 합 Σ_{x∈A} f(x) 를 {1, …, n} 에서 A 로의 전단사로 늘어놓은 유한 합으로 정의하고, 그 값이 전단사에 무관하다는 것, 빈 집합 위의 합이 0 이라는 것, 전단사로 옮기기, 선형성과 단조성과 삼각부등식, 서로소인 조각으로 나누어 더하기, 곱집합 위의 합과 반복 합, 두 합의 곱을 증명하고, 리만 적분의 유한 합 Σ_{i=m}^{n} 과 선형대수의 실수의 열의 합과 이중 합과 같은 수임을 보인다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, mathematical-induction, prime-number, well-ordering-principle, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, sequence, real-valued-function, real-function-space, finite-sum-of-vectors, double-sum-interchange, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, rearranging-a-finite-sum]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, Definition 1.2 (p.19), Theorem 1.1 과 그 증명 (p.22–23), Theorem 1.2 와 그 증명 (p.23)
    checked: original
    note: "출처의 Definition 1.2(p.19)는 원소가 유한 개인 표본공간 Ω 위의 함수 m 에 대해 기호 Σ_{ω∈Ω} m(ω) 와, 부분집합 E 위의 Σ_{ω∈E} m(ω) 를 쓴다. Theorem 1.1 의 증명(p.22–23)은 E ⊆ F 이면 Σ_{ω∈E} m(ω) ≤ Σ_{ω∈F} m(ω) 인 까닭을 'each term in the left-hand sum is in the right-hand sum, and all the terms in both sums are non-negative' 로, 서로소인 A, B 에서 Σ_{ω∈A∪B} = Σ_{ω∈A} + Σ_{ω∈B} 를 A ∪ B 의 원소가 A 와 B 가운데 한쪽에만 있다는 것으로 설명하고, Theorem 1.2 의 증명(p.23)은 n 개의 서로소인 집합의 합집합 위의 합을 'm(ω) occurs exactly once on each side' 로 설명한다. 이 항목은 그 기호를 {1, …, n} 에서 Ω 로의 전단사로 늘어놓은 유한 합으로 정의하고, 출처가 이렇게 설명하는 성질을 (5)의 (i)–(iii)과 (6)으로 증명한다. 출처는 기호 Σ_{ω∈E} 를 쓰고, 이 항목의 기호 Σ_{x∈A} f(x) 는 그 꼴을 따랐다. 예시 '주사위 두 개의 눈의 합을 눈의 합마다 묶어 더하기'의 곱집합 {1, …, 6} × {1, …, 6} 과 눈의 합으로 나눈 조각은 출처 Example 1.11(p.26–27)의 두 주사위의 36 개의 결과와 합이 7 인 사건(원소 6 개), 합이 11 인 사건(원소 2 개)과 같은 대상이고, 출처 6.1절 연습문제 6(p.247)도 두 눈의 합을 확률변수로 다룬다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(기존 가산성 항목과의 겹침 확인). 자기 검토에서 공집합·발산 급수·m ≤ 0 에서 거짓이던 설명 문장 3건을 고쳤다."
added: 2026-12-02
---

:::statement
유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 함수와 전단사, 역함수, 합성은 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[function-composition]]의 것이다. 실수의 유한 합 $\sum_{i=m}^{n}$과 빈 합, 범위에서만 정해진 항의 합은 [[finite-sum-of-reals]]의 것이다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

**유한집합 위의 합.** $A$를 유한집합, $n = |A|$, $f : A \to \mathbb{R}$를 함수라 하자. $h : \{1, \dots, n\} \to A$가 전단사이면 $1 \le i \le n$인 정수 $i$마다 $f(h(i))$는 실수이므로, 그 항들의 합 $\sum_{i=1}^{n} f(h(i))$가 정해진다($n = 0$이면 빈 합 $0$이다). 이것을 $f$의 **나열 $h$에 대한 합**이라 한다. 아래 (1)에 의해 이 수는 $h$에 따라 달라지지 않는다. 이 수를 $f$의 $A$ **위의 합**(sum over $A$)이라 하고
$$
\sum_{x \in A} f(x)
$$
로 쓴다. 합의 첨자 $x$는 기호 안에서만 쓰는 이름이다. 함수 $f$가 $A$를 포함하는 집합 위에서 정의되어 있으면 $\sum_{x \in A} f(x)$는 $f$의 $A$로의 제한([[adding-or-removing-an-element]])의 합이다. "$\sum_{x \in A}(x\text{에 대한 식})$"은 $x \in A$마다 그 식으로 정한 함수 $A \to \mathbb{R}$([[real-function-space]]의 (G))의 합이다.

다음이 성립한다. 아래에서 $A$, $B$, $E$는 유한집합이고 $f$, $g$는 $A$ 위의 실숫값 함수이며 $c$는 실수이다.

1. (나열에 무관함, 빈 집합, 원소 하나)
   - (i) $h, h' : \{1, \dots, n\} \to A$가 둘 다 전단사이면 $\sum_{i=1}^{n} f(h(i)) = \sum_{i=1}^{n} f(h'(i))$이다.
   - (ii) $\sum_{x \in \emptyset} f(x) = 0$이다.
   - (iii) $a$가 대상이고 $f$가 $\{a\}$ 위의 실숫값 함수이면 $\sum_{x \in \{a\}} f(x) = f(a)$이다.
2. (다른 합과의 일치)
   - (i) (리만 적분의 유한 합) $m$, $n$이 $1 \le m$이고 $m - 1 \le n$인 정수이고 $I = \{i \in \mathbb{Z} : m \le i \le n\}$이면, $I$는 유한집합이고 $I$ 위의 모든 실숫값 함수 $t$에 대하여 $\sum_{x \in I} t(x) = \sum_{i=m}^{n} t(i)$이다. 오른쪽은 $m \le i \le n$에서 정해진 항 $t(i)$의 합이다. 특히 $\sum_{x \in \{1, \dots, n\}} t(x) = \sum_{i=1}^{n} t(i)$이다.
   - (ii) (선형대수의 실수의 열의 합) $n$이 $0$ 이상인 정수이고 $a_1, \dots, a_n$이 실수의 열([[finite-sum-of-vectors]]의 함수 $a : \{1, \dots, n\} \to \mathbb{R}$)이면 그 항목의 합 $a_1 + \cdots + a_n$은 $\sum_{i=1}^{n} a_i$와 같고, 따라서 $\sum_{x \in \{1, \dots, n\}} a(x)$와 같다.
3. (전단사로 옮기기) $\varphi : B \to A$가 전단사이면 $\sum_{y \in B} f(\varphi(y)) = \sum_{x \in A} f(x)$이다.
4. (선형성, 단조성, 삼각부등식)
   - (i) $\sum_{x \in A} \bigl(c f(x) + g(x)\bigr) = c \sum_{x \in A} f(x) + \sum_{x \in A} g(x)$이고 $\sum_{x \in A} \bigl(f(x) - g(x)\bigr) = \sum_{x \in A} f(x) - \sum_{x \in A} g(x)$이다. 특히 $\sum_{x \in A} c f(x) = c \sum_{x \in A} f(x)$이다.
   - (ii) 모든 $x \in A$에서 $f(x) \le g(x)$이면 $\sum_{x \in A} f(x) \le \sum_{x \in A} g(x)$이다. 특히 모든 $x \in A$에서 $0 \le f(x)$이면 $0 \le \sum_{x \in A} f(x)$이다.
   - (iii) $\left| \sum_{x \in A} f(x) \right| \le \sum_{x \in A} |f(x)|$이다.
   - (iv) 모든 $x \in A$에서 $f(x) = c$이면 $\sum_{x \in A} f(x) = |A|\,c$이다. 여기서 정수 $|A|$는 실수로 본다. 특히 $\sum_{x \in A} 1 = |A|$이다.
5. (서로소인 합집합)
   - (i) $A \cap B = \emptyset$이면 $A \cup B$는 유한집합이고 $|A \cup B| = |A| + |B|$이며, $A \cup B$ 위의 모든 실숫값 함수 $u$에 대하여
     $$
     \begin{aligned}
     &\sum_{x \in A \cup B} u(x) \\
     &\quad = \sum_{x \in A} u(x) + \sum_{x \in B} u(x)
     \end{aligned}
     $$
     이다.
   - (ii) $E \subseteq A$이면 $\sum_{x \in A} f(x) = \sum_{x \in E} f(x) + \sum_{x \in A - E} f(x)$이다.
   - (iii) $E \subseteq A$이고 모든 $x \in A - E$에서 $0 \le f(x)$이면 $\sum_{x \in E} f(x) \le \sum_{x \in A} f(x)$이다. 모든 $x \in A - E$에서 $f(x) = 0$이면 등호가 성립한다.
   - (iv) 유한집합 $A$, $B$에 대하여 $A \cup B$는 유한집합이다.
6. (서로소인 조각으로 나누어 더하기) $J$가 유한집합이고 $p : A \to J$가 함수라 하자. $j \in J$마다 $A_j = \{x \in A : p(x) = j\}$로 두면($A_j$는 공집합일 수 있다)
   $$
   \sum_{x \in A} f(x) = \sum_{j \in J} \sum_{x \in A_j} f(x)
   $$
   이다. 오른쪽은 $j$에서의 값이 $\sum_{x \in A_j} f(x)$인 함수 $J \to \mathbb{R}$의 합이다.
7. (곱집합 위의 합과 반복 합) $A \times B$는 유한집합이고 $|A \times B| = |A|\,|B|$이다. $t : A \times B \to \mathbb{R}$가 함수이면
   $$
   \begin{aligned}
   &\sum_{(a, b) \in A \times B} t(a, b) \\
   &\quad = \sum_{a \in A} \sum_{b \in B} t(a, b) \\
   &\quad = \sum_{b \in B} \sum_{a \in A} t(a, b)
   \end{aligned}
   $$
   이다. 가운데는 $a$에서의 값이 $\sum_{b \in B} t(a, b)$인 함수 $A \to \mathbb{R}$의 합이고, 오른쪽은 $b$에서의 값이 $\sum_{a \in A} t(a, b)$인 함수 $B \to \mathbb{R}$의 합이다. 특히 $A = \{1, \dots, m\}$, $B = \{1, \dots, n\}$($m$, $n$은 자연수)이면 이 세 수는 [[double-sum-interchange|이중 합의 순서 바꾸기]]의 (2)의 양변(성분 $t_{j,k} = t(j, k)$)과 같다.
8. (두 합의 곱) $g$가 $B$ 위의 실숫값 함수이면
   $$
   \begin{aligned}
   &\Bigl( \sum_{a \in A} f(a) \Bigr) \Bigl( \sum_{b \in B} g(b) \Bigr) \\
   &\quad = \sum_{(a, b) \in A \times B} f(a)\,g(b)
   \end{aligned}
   $$
   이다.
:::

:::english
Finite sets, "has $n$ elements", and $\{1, \dots, n\}$ are as in the entry on finite sets, and $|A|$ is the number of elements. Finite sums $\sum_{i=m}^{n}$, the empty sum, and sums of terms defined only on a range are as in the entry on finite sums of reals.

**Sum over a finite set.** Let $A$ be a finite set, $n = |A|$, and $f : A \to \mathbb{R}$ a function. If $h : \{1, \dots, n\} \to A$ is a bijection, then $f(h(i))$ is a real number for each integer $1 \le i \le n$, so the sum $\sum_{i=1}^{n} f(h(i))$ is defined (the empty sum $0$ if $n = 0$); it is called the sum of $f$ for the listing $h$. By (1) below it does not depend on $h$. This number is called the **sum of $f$ over $A$** and is written
$$
\sum_{x \in A} f(x).
$$
The summation index $x$ is a name used only inside the symbol. If $f$ is defined on a set containing $A$, then $\sum_{x \in A} f(x)$ is the sum of the restriction of $f$ to $A$. "$\sum_{x \in A}(\text{an expression in } x)$" is the sum of the function $A \to \mathbb{R}$ defined by that expression at each $x \in A$.

The following hold. Below, $A$, $B$, $E$ are finite sets, $f$, $g$ are real-valued functions on $A$, and $c$ is a real number.

1. (Independence of the listing; empty set; one element)
   - (i) If $h, h' : \{1, \dots, n\} \to A$ are both bijections, then $\sum_{i=1}^{n} f(h(i)) = \sum_{i=1}^{n} f(h'(i))$.
   - (ii) $\sum_{x \in \emptyset} f(x) = 0$.
   - (iii) If $a$ is an object and $f$ is a real-valued function on $\{a\}$, then $\sum_{x \in \{a\}} f(x) = f(a)$.
2. (Agreement with other sums)
   - (i) (Finite sums from the Riemann integral course) If $m$, $n$ are integers with $1 \le m$ and $m - 1 \le n$ and $I = \{i \in \mathbb{Z} : m \le i \le n\}$, then $I$ is finite and for every real-valued function $t$ on $I$ we have $\sum_{x \in I} t(x) = \sum_{i=m}^{n} t(i)$, the right side being the sum of the terms $t(i)$ defined for $m \le i \le n$. In particular $\sum_{x \in \{1, \dots, n\}} t(x) = \sum_{i=1}^{n} t(i)$.
   - (ii) (Sums of real sequences from linear algebra) If $n \ge 0$ is an integer and $a_1, \dots, a_n$ is a sequence of reals (a function $a : \{1, \dots, n\} \to \mathbb{R}$ as in the entry on finite sums of vectors), then the sum $a_1 + \cdots + a_n$ of that entry equals $\sum_{i=1}^{n} a_i$, and hence equals $\sum_{x \in \{1, \dots, n\}} a(x)$.
3. (Transport by a bijection) If $\varphi : B \to A$ is a bijection, then $\sum_{y \in B} f(\varphi(y)) = \sum_{x \in A} f(x)$.
4. (Linearity, monotonicity, triangle inequality)
   - (i) $\sum_{x \in A} \bigl(c f(x) + g(x)\bigr) = c \sum_{x \in A} f(x) + \sum_{x \in A} g(x)$ and $\sum_{x \in A} \bigl(f(x) - g(x)\bigr) = \sum_{x \in A} f(x) - \sum_{x \in A} g(x)$. In particular $\sum_{x \in A} c f(x) = c \sum_{x \in A} f(x)$.
   - (ii) If $f(x) \le g(x)$ for all $x \in A$, then $\sum_{x \in A} f(x) \le \sum_{x \in A} g(x)$. In particular, if $0 \le f(x)$ for all $x \in A$, then $0 \le \sum_{x \in A} f(x)$.
   - (iii) $\left| \sum_{x \in A} f(x) \right| \le \sum_{x \in A} |f(x)|$.
   - (iv) If $f(x) = c$ for all $x \in A$, then $\sum_{x \in A} f(x) = |A|\,c$, where the integer $|A|$ is regarded as a real number. In particular $\sum_{x \in A} 1 = |A|$.
5. (Disjoint unions)
   - (i) If $A \cap B = \emptyset$, then $A \cup B$ is finite, $|A \cup B| = |A| + |B|$, and for every real-valued function $u$ on $A \cup B$,
     $$
     \begin{aligned}
     &\sum_{x \in A \cup B} u(x) \\
     &\quad = \sum_{x \in A} u(x) + \sum_{x \in B} u(x).
     \end{aligned}
     $$
   - (ii) If $E \subseteq A$, then $\sum_{x \in A} f(x) = \sum_{x \in E} f(x) + \sum_{x \in A - E} f(x)$.
   - (iii) If $E \subseteq A$ and $0 \le f(x)$ for all $x \in A - E$, then $\sum_{x \in E} f(x) \le \sum_{x \in A} f(x)$; if $f(x) = 0$ for all $x \in A - E$, equality holds.
   - (iv) For finite sets $A$, $B$, the union $A \cup B$ is finite.
6. (Summing over disjoint pieces) Let $J$ be a finite set and $p : A \to J$ a function. For $j \in J$ put $A_j = \{x \in A : p(x) = j\}$ ($A_j$ may be empty). Then
   $$
   \sum_{x \in A} f(x) = \sum_{j \in J} \sum_{x \in A_j} f(x),
   $$
   where the right side is the sum of the function $J \to \mathbb{R}$ whose value at $j$ is $\sum_{x \in A_j} f(x)$.
7. (Sums over a product and iterated sums) $A \times B$ is finite and $|A \times B| = |A|\,|B|$. If $t : A \times B \to \mathbb{R}$ is a function, then
   $$
   \begin{aligned}
   &\sum_{(a, b) \in A \times B} t(a, b) \\
   &\quad = \sum_{a \in A} \sum_{b \in B} t(a, b) \\
   &\quad = \sum_{b \in B} \sum_{a \in A} t(a, b),
   \end{aligned}
   $$
   where the middle term is the sum of the function $A \to \mathbb{R}$ with value $\sum_{b \in B} t(a, b)$ at $a$, and the right side is the sum of the function $B \to \mathbb{R}$ with value $\sum_{a \in A} t(a, b)$ at $b$. In particular, if $A = \{1, \dots, m\}$ and $B = \{1, \dots, n\}$ ($m$, $n$ natural numbers), these three numbers equal the two sides of (2) in the entry on interchanging double sums, with entries $t_{j,k} = t(j, k)$.
8. (Product of two sums) If $g$ is a real-valued function on $B$, then
   $$
   \begin{aligned}
   &\Bigl( \sum_{a \in A} f(a) \Bigr) \Bigl( \sum_{b \in B} g(b) \Bigr) \\
   &\quad = \sum_{(a, b) \in A \times B} f(a)\,g(b).
   \end{aligned}
   $$
:::

## 직관

원소가 유한 개인 집합의 원소마다 수가 하나씩 붙어 있으면, 그 수들을 모두 더한 값은 원소를 어떤 차례로 늘어놓고 더하든 같아야 합니다. 리만 적분 강의의 $\sum_{i=1}^{n}$은 번호 $1, 2, \dots, n$이 붙은 항을 더하는 기호이므로, 번호가 없는 집합에서는 먼저 번호를 붙여야 합니다. 이 항목은 번호를 붙이는 방법, 곧 전단사 $h : \{1, \dots, n\} \to A$를 아무것이나 잡아 그 차례로 더하고, 어느 전단사를 잡아도 같은 수가 나온다는 것을 유한 합의 재배열 정리로 보입니다((1)).

장바구니의 물건 값을 더하는 일에 견줄 수 있습니다. 바구니 $A$의 물건 $x$마다 값 $f(x)$가 붙어 있고, 계산대에서 물건을 꺼내는 차례가 나열 $h$입니다. 꺼내는 차례가 달라도 영수증의 합계는 같다는 것이 (1)이고, 물건을 종류별로 나누어 종류마다 소계를 낸 뒤 소계를 더해도 합계가 같다는 것이 (6)입니다. (6)에서 함수 $p$는 물건마다 종류를 하나씩 정해 주는 것이고, 물건이 하나도 없는 종류의 소계는 빈 합 $0$입니다.

이 합은 다른 강의의 유한 합과 다른 것이 아닙니다. 집합이 $\{i \in \mathbb{Z} : m \le i \le n\}$($1 \le m$)이면 리만 적분의 $\sum_{i=m}^{n}$과 같고, $\{1, \dots, n\}$ 위의 실수의 열의 합은 선형대수의 $a_1 + \cdots + a_n$과도 같습니다((2)). 그래서 이 항목의 기호는 번호가 붙은 합을 번호가 없는 집합으로 넓힌 것이고, 겹치는 곳에서는 같은 수를 줍니다.

## 성질의 증명

:::proof
**정의가 쓰는 사실.** $A$가 유한집합이면 [[number-of-elements-is-unique]]에 의해 $n = |A|$가 하나로 정해지고, [[finite-set]]의 정의에 의해 전단사 $h : \{1, \dots, n\} \to A$가 적어도 하나 있다. 전단사 $h$를 하나 고정하는 것은 이 존재 명제에서 하나를 이름 붙여 쓰는 것이다. 아래에서 "$1 \le i \le n$에서 정해진 항 $s_i$의 합"은 [[finite-sum-of-reals]]의 범위에서만 정해진 항의 합이고, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (8)에 의해 [[finite-sum-of-reals]]의 (2)–(4), [[splitting-and-shifting-finite-sums]]의 (1)–(4), 그 항목의 (1)–(7)을 이런 항에 쓴다. 범위에서만 정해진 항의 합은 그 범위의 항만으로 정해진다([[finite-sum-of-reals]]의 범위에서만 정해진 항의 합의 약속).

**1의 증명.** (i) $h$와 $h'$의 역함수는 [[finite-set]]의 (F3)에 의해 전단사이므로, [[composition-preserves-injectivity-and-surjectivity|합성의 단사·전사]]의 3에 의해 $\sigma = h^{-1} \circ h' : \{1, \dots, n\} \to \{1, \dots, n\}$은 전단사이다. 모든 $1 \le i \le n$에서 $h(\sigma(i)) = h(h^{-1}(h'(i))) = h'(i)$이다. 자연수 $i$마다 "$i \le n$이면 $f(h(i))$, $n < i$이면 $0$"으로 정한 수열을 $(z_i)$라 하자([[real-valued-function]]의 (1)을 $\mathbb{N}$ 위에 쓴 것. 자연수 $i$는 (Z5)에 의해 둘 가운데 정확히 한 경우에 든다). [[rearranging-a-finite-sum|유한 합의 재배열]]의 (2)에 의해 $\sum_{i=1}^{n} z_{\sigma(i)} = \sum_{i=1}^{n} z_i$이다. $1 \le i \le n$에서 $z_i = f(h(i))$이고 $z_{\sigma(i)} = f(h(\sigma(i))) = f(h'(i))$이므로, 범위에서만 정해진 항의 합의 약속에 의해 왼쪽은 $\sum_{i=1}^{n} f(h'(i))$, 오른쪽은 $\sum_{i=1}^{n} f(h(i))$이다.

(ii) [[finite-set]]의 (F2)에 의해 $\emptyset$은 원소를 $0$개 갖고 $n = 0$이므로 합은 빈 합 $0$이다.

(iii) $1$에서의 값이 $a$인 함수 $\{1\} \to \{a\}$는 전단사이므로 $\{a\}$는 원소를 $1$개 갖고, 합은 [[finite-sum-of-reals]]의 (2)에 의해 $f(a)$이다.

**2의 증명.** (i) $n = m - 1$이면 $I = \emptyset$이고 양쪽은 $0$이다((1)의 (ii)와 빈 합). $m \le n$이면 $k = n - m + 1$은 자연수이다. $1 \le j \le k$인 정수 $j$에서 $m \le j + m - 1 \le n$이므로, $j$에서의 값이 $j + m - 1$인 함수 $h : \{1, \dots, k\} \to I$가 정해진다([[real-function-space]]의 (G)). $h(j) = h(j')$이면 $j = j'$이고, $i \in I$이면 $j = i - m + 1$이 $1 \le j \le k$이고 $h(j) = i$이므로 $h$는 전단사이다. 그래서 $I$는 원소를 $k$개 갖는 유한집합이고, 정의에 의해 $\sum_{x \in I} t(x) = \sum_{j=1}^{k} t(j + m - 1)$이다. [[splitting-and-shifting-finite-sums]]의 (2)의 마지막 문장에 의해 이것은 $\sum_{i=m}^{n} t(i)$이다. $m = 1$이면 $I = \{1, \dots, n\}$이다.

(ii) $n$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)이다. $n = 0$이면 [[finite-sum-of-vectors]]의 "실수의 합" 문단에 의해 빈 열의 합은 실수 $0$이고, $\sum_{i=1}^{0} a_i$도 빈 합 $0$이다. $n$에서 모든 길이 $n$인 실수의 열에 대해 성립한다고 하고 $a_1, \dots, a_{n+1}$을 길이 $n + 1$인 실수의 열이라 하자. 그 항목의 정의에 의해 $a_1 + \cdots + a_{n+1} = (a_1 + \cdots + a_n) + a_{n+1}$이고, 오른쪽 괄호는 처음 $n$개로 된 열의 합이다. 귀납 가정에 의해 이것은 $\sum_{i=1}^{n} a_i$(범위에서만 정해진 항 $a_i$)이고, [[finite-sum-of-reals]]의 (3)에 의해 $\sum_{i=1}^{n} a_i + a_{n+1} = \sum_{i=1}^{n+1} a_i$이다. 마지막 문장은 (i)이다.

**3의 증명.** $|A| = n$이고 $h : \{1, \dots, n\} \to A$가 전단사라 하자. (F3)에 의해 $\varphi^{-1} : A \to B$는 전단사이고, 합성 $g = \varphi^{-1} \circ h : \{1, \dots, n\} \to B$는 전단사이다(합성의 단사·전사의 3). 그래서 $|B| = n$이고 $g$는 $B$의 나열이다. 정의에 의해 $\sum_{y \in B} f(\varphi(y)) = \sum_{i=1}^{n} f(\varphi(g(i)))$이고 $\varphi(g(i)) = \varphi(\varphi^{-1}(h(i))) = h(i)$이므로 이것은 $\sum_{i=1}^{n} f(h(i)) = \sum_{x \in A} f(x)$이다.

**4의 증명.** $A$의 나열 $h$를 하나 고정하면 네 문장의 모든 합은 같은 $h$에 대한 합이다. (i)은 [[linearity-and-order-of-finite-sums]]의 (1)(마지막 문장은 그 (1)의 "특히"), (ii)는 그 (3)과 (6)의 첫 문장, (iii)은 그 (5)를 $1 \le i \le n$에서 정해진 항 $f(h(i))$에 쓴 것이다. (iii)의 오른쪽은 $x$에서의 값이 $|f(x)|$인 함수의 합이고 그 나열 $h$에 대한 합의 항은 $|f(h(i))|$이다. (iv)는 그 (2)에 의해 $\sum_{i=1}^{n} c = (n - 1 + 1)c = nc$이다.

**5의 증명.** (i) $|A| = k$, $|B| = l$이고 $h : \{1, \dots, k\} \to A$, $g : \{1, \dots, l\} \to B$가 전단사라 하자. $1 \le i \le k + l$인 정수 $i$는 (Z5)에 의해 $i \le k$와 $k < i$ 가운데 정확히 하나에 들고, 뒤의 경우 $1 \le i - k \le l$이다. 그래서 "$i \le k$이면 $h(i)$, $k < i$이면 $g(i - k)$"로 함수 $H : \{1, \dots, k + l\} \to A \cup B$가 정해진다((G)). $H$는 전사이다: $x \in A$이면 $x = h(i)$인 $i$가 있고 $H(i) = x$이며, $x \in B$이면 $x = g(j)$인 $j$가 있고 $H(k + j) = x$이다. $H$는 단사이다: $H(i) = H(i')$이라 하자. 둘 다 $k$ 이하이면 $h$가 단사이므로 $i = i'$이고, 둘 다 $k$보다 크면 $g$가 단사이므로 $i - k = i' - k$, 곧 $i = i'$이다. 하나가 $k$ 이하이고 다른 하나가 $k$보다 크면 한 값은 $A$에, 다른 값은 $B$에 속하므로 $A \cap B = \emptyset$에 의해 같을 수 없다. 따라서 $H$는 전단사이고 $A \cup B$는 원소를 $k + l$개 갖는다. 정의에 의해 $\sum_{x \in A \cup B} u(x) = \sum_{i=1}^{k+l} u(H(i))$이고, $1 \le i \le k$에서 $u(H(i)) = u(h(i))$, $1 \le j \le l$에서 $u(H(k + j)) = u(g(j))$이므로 [[splitting-and-shifting-finite-sums]]의 (3)(이어 붙이기)에 의해 이것은 $\sum_{i=1}^{k} u(h(i)) + \sum_{j=1}^{l} u(g(j)) = \sum_{x \in A} u(x) + \sum_{x \in B} u(x)$이다.

(ii) [[subset-of-finite-set]]의 1에 의해 $E$와 $A - E$는 유한집합이다($A - E \subseteq A$). [[set-operations|집합 연산]]의 정의에 의해 $E \cap (A - E) = \emptyset$이고 $E \cup (A - E) = A$이므로 (i)이다.

(iii) (ii)와 (4)의 (ii)를 $A - E$ 위에서 쓰면 $\sum_{x \in A - E} f(x) \ge 0$이므로 $\sum_{x \in A} f(x) \ge \sum_{x \in E} f(x)$이다. 모든 $x \in A - E$에서 $f(x) = 0$이면 (4)의 (iv)에 의해 $\sum_{x \in A - E} f(x) = 0$이다.

(iv) $A \cup B = A \cup (B - A)$이고 $A \cap (B - A) = \emptyset$이다. $B - A \subseteq B$는 [[subset-of-finite-set]]의 1에 의해 유한집합이므로 (i)에 의해 $A \cup B$는 유한집합이다.

**6의 증명.** $|J|$에 대한 수학적 귀납법(시작점 $0$)으로, "원소를 $N$개 갖는 모든 집합 $J$와 모든 유한집합 $A$, 모든 함수 $p : A \to J$와 $f : A \to \mathbb{R}$에 대하여 등식이 성립한다"를 보인다. 각 $A_j$는 $A$의 부분집합이므로 [[subset-of-finite-set]]의 1에 의해 유한집합이고, 오른쪽의 안쪽 합이 정해진다.

$N = 0$이면 $J = \emptyset$이고((F2)), 함수 $p : A \to \emptyset$가 있으려면 $A$의 원소마다 $\emptyset$의 원소가 있어야 하므로 $A = \emptyset$이다. 양쪽은 (1)의 (ii)에 의해 $0$이다.

$N$에서 성립한다고 하고 $J$가 원소를 $N + 1$개 갖는다고 하자. $N + 1 \ge 1$이므로 $J$는 공집합이 아니다((F2)). $j_0 \in J$를 하나 잡으면 [[adding-or-removing-an-element]]의 (b)에 의해 $J' = J - \{j_0\}$는 원소를 $N$개 갖는다. $A' = \{x \in A : p(x) \ne j_0\}$로 두면 $A' \cap A_{j_0} = \emptyset$이고 $A' \cup A_{j_0} = A$이며, $x \in A'$이면 $p(x) \in J'$이다. 그래서 $x$에서의 값이 $p(x)$인 함수 $p' : A' \to J'$가 정해지고((G)), $j \in J'$에서 $\{x \in A' : p'(x) = j\} = A_j$이다($p(x) = j \ne j_0$이면 $x \in A'$이다). 귀납 가정과 (5)의 (i)에 의해
$$
\begin{aligned}
&\sum_{x \in A} f(x) \\
&\quad = \sum_{x \in A'} f(x) + \sum_{x \in A_{j_0}} f(x) \\
&\quad = \sum_{j \in J'} \sum_{x \in A_j} f(x) \\
&\qquad + \sum_{x \in A_{j_0}} f(x)
\end{aligned}
$$
이다. 한편 $J' \cap \{j_0\} = \emptyset$, $J' \cup \{j_0\} = J$이므로 (5)의 (i)과 (1)의 (iii)에 의해 마지막 식은 $\sum_{j \in J} \sum_{x \in A_j} f(x)$이다.

**7의 증명.** 먼저 $|A|$에 대한 귀납법으로 $A \times B$가 원소를 $|A|\,|B|$개 갖는다는 것을 보인다. $|A| = 0$이면 $A = \emptyset$이고 [[cartesian-product|곱집합]]의 정의에 의해 $A \times B = \emptyset$이다. $|A| = N + 1$이고 $a_0 \in A$이면 $A' = A - \{a_0\}$는 원소를 $N$개 갖고((b)), $A \times B = (A' \times B) \cup (\{a_0\} \times B)$이며 두 집합은 첫째 성분이 달라 서로소이다. $b$에서의 값이 $(a_0, b)$인 함수 $B \to \{a_0\} \times B$는 전단사이므로((G), 순서쌍의 같음) [[finite-set]]의 (F4)에 의해 $\{a_0\} \times B$는 원소를 $|B|$개 갖는다. 귀납 가정과 (5)의 (i)에 의해 $A \times B$는 원소를 $N|B| + |B| = (N + 1)|B|$개 갖는다.

이제 (6)을 $A \times B$, $J = A$, 첫째 성분 $p(a, b) = a$에 쓴다. $a \in A$에서 조각은 $\{(a', b) \in A \times B : a' = a\} = \{a\} \times B$이고, 위의 전단사 $\varphi_a : B \to \{a\} \times B$, $\varphi_a(b) = (a, b)$와 (3)에 의해 $\sum_{(a', b) \in \{a\} \times B} t(a', b) = \sum_{b \in B} t(a, b)$이다. 그래서 첫 등식이 나온다. 둘째 등식: $(a, b)$에서의 값이 $(b, a)$인 함수 $\psi : A \times B \to B \times A$는 전단사이고(역은 $(b, a)$에서 $(a, b)$), $(b, a)$에서의 값이 $t(a, b)$인 함수 $t' : B \times A \to \mathbb{R}$에 대해 $t' \circ \psi = t$이다. (3)에 의해 $\sum_{(a, b) \in A \times B} t(a, b) = \sum_{(b, a) \in B \times A} t'(b, a)$이고, 첫 등식을 $B \times A$와 $t'$에 쓰면 이것은 $\sum_{b \in B} \sum_{a \in A} t(a, b)$이다.

마지막 문장: (2)의 (ii)에 의해 [[double-sum-interchange]]의 (2)의 왼쪽의 안쪽 합 $t_{j,1} + \cdots + t_{j,n}$은 $\sum_{k \in \{1, \dots, n\}} t(j, k)$이고, 그 값들의 열의 바깥 합도 (2)의 (ii)에 의해 $\sum_{j \in \{1, \dots, m\}}$의 합이다. 그래서 왼쪽은 $\sum_{j \in A} \sum_{k \in B} t(j, k)$이고, 같은 방식으로 오른쪽은 $\sum_{k \in B} \sum_{j \in A} t(j, k)$이다.

**8의 증명.** (7)의 첫 등식, $a$마다 $c = f(a)$로 쓴 (4)의 (i)의 마지막 문장, [[real-number-arithmetic]]의 곱셈의 교환법칙, $c = \sum_{b \in B} g(b)$로 쓴 같은 문장에 의해
$$
\begin{aligned}
&\sum_{(a, b) \in A \times B} f(a)\,g(b) \\
&\quad = \sum_{a \in A} \Bigl( f(a) \sum_{b \in B} g(b) \Bigr) \\
&\quad = \Bigl( \sum_{b \in B} g(b) \Bigr) \sum_{a \in A} f(a)
\end{aligned}
$$
이고 교환법칙으로 원하는 식이 된다.
:::

## 예시와 반례

:::example[세 원소 집합 위의 합을 두 가지로 늘어놓기]
$A = \{\text{가}, \text{나}, \text{다}\}$이고 $f(\text{가}) = 4$, $f(\text{나}) = -1$, $f(\text{다}) = 2.5$라 합시다. $h(1) = \text{가}$, $h(2) = \text{나}$, $h(3) = \text{다}$인 나열로 더하면 [[finite-sum-of-reals]]의 (2)(3)에 의해 $4 + (-1) + 2.5 = 5.5$이고, $h'(1) = \text{다}$, $h'(2) = \text{가}$, $h'(3) = \text{나}$인 나열로 더하면 $2.5 + 4 + (-1) = 5.5$입니다. (1)의 (i)이 말하는 대로 같은 수이고, 이것이 $\sum_{x \in A} f(x) = 5.5$입니다. (4)의 (iii)도 확인하면 $|5.5| \le 4 + 1 + 2.5 = 7.5$입니다.
:::

:::example[주사위 두 개의 눈의 합을 눈의 합마다 묶어 더하기]
$D = \{1, 2, 3, 4, 5, 6\}$, $A = D \times D$, $f(a, b) = a + b$라 합시다. (7)에 의해 $A$는 원소를 $36$개 갖고
$$
\begin{aligned}
&\sum_{(a, b) \in A} (a + b) \\
&\quad = \sum_{a \in D} \sum_{b \in D} (a + b) \\
&\quad = \sum_{a \in D} (6a + 21) \\
&\quad = 6 \cdot 21 + 6 \cdot 21 = 252
\end{aligned}
$$
입니다(안쪽 합은 (4)의 (i)(iv)와 (2)의 (i)에 의한 $\sum_{b \in D} b = 21$). 이번에는 (6)을 $J = \{2, 3, \dots, 12\}$, $p(a, b) = a + b$에 씁니다. 조각 $A_j$는 눈의 합이 $j$인 쌍들이고, 그 위에서 $f$는 늘 $j$이므로 (4)의 (iv)에 의해 $\sum_{x \in A_j} f(x) = j\,|A_j|$입니다. $|A_j|$는 $j = 2, \dots, 12$에서 $1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1$이고
$$
\begin{aligned}
&2 \cdot 1 + 3 \cdot 2 + 4 \cdot 3 + 5 \cdot 4 \\
&\quad + 6 \cdot 5 + 7 \cdot 6 + 8 \cdot 5 + 9 \cdot 4 \\
&\quad + 10 \cdot 3 + 11 \cdot 2 + 12 \cdot 1 = 252
\end{aligned}
$$
로 같습니다.
:::

:::counterexample[전단사가 아닌 나열로 더하면 값이 달라질 수 있다]
$A = \{5\}$, $f(5) = 2$라 합시다. $k(1) = k(2) = 5$인 함수 $k : \{1, 2\} \to A$는 전사이지만 단사가 아니고, 이 차례로 더하면 $f(k(1)) + f(k(2)) = 4$입니다. 그런데 (1)의 (iii)에 의해 $\sum_{x \in A} f(x) = f(5) = 2$입니다. 같은 원소를 두 번 늘어놓았기 때문이고, 정의가 나열을 전단사로 요구하는 까닭이 이것입니다. 거꾸로 단사이지만 전사가 아닌 함수로 늘어놓으면 빠진 원소의 값이 더해지지 않습니다.
:::

## 확인 질문

:::check[$A = \{-2, -1, 0, 1, 2\}$ 위에서 $f(x) = x^3$의 합은 얼마이고, (6)을 $p(x) = |x|$로 쓰면 조각은 무엇인가?]
값은 $-8, -1, 0, 1, 8$이므로 합은 $0$입니다. $p(x) = |x|$, $J = \{0, 1, 2\}$로 두면 조각은 $A_0 = \{0\}$, $A_1 = \{-1, 1\}$, $A_2 = \{-2, 2\}$이고 조각마다의 합은 $0$, $(-1) + 1 = 0$, $(-8) + 8 = 0$이므로 (6)의 오른쪽도 $0$입니다.
:::

:::check[$A$와 $B$가 서로소가 아니면 $\sum_{x \in A \cup B} u(x) = \sum_{x \in A} u(x) + \sum_{x \in B} u(x)$가 깨질 수 있는가?]
깨질 수 있습니다. $A = B = \{1\}$, $u(1) = 3$이면 $A \cup B = \{1\}$이므로 왼쪽은 $3$, 오른쪽은 $3 + 3 = 6$입니다. 겹치는 원소의 값이 두 번 더해지기 때문이고, (5)의 (i)은 서로소일 때만 말합니다. $u$가 겹치는 원소에서 $0$이면 같을 수도 있습니다.
:::
