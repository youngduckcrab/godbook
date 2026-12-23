---
title: 유한 합들의 곱의 전개
title_en: Expanding a Product of Finite Sums
aliases: [합들의 곱의 전개, 곱과 합의 순서 바꾸기, 유한 합의 곱의 분배법칙, expansion of a product of sums, product of finite sums]
kind: lemma
field: ring-theory
msc: ["13A99", "05A19"]
level: undergrad
summary: 단위원을 갖는 가환환에서 번호마다 주어진 유한 합들을 모두 곱하면, 번호마다 항을 하나씩 고르는 방법 전체에 걸쳐 고른 항들의 곱을 더한 것과 같다. 1 + g(x) 들의 곱을 부분집합에 걸친 합으로 쓰는 꼴과, 복소 지수함수의 값들의 일차결합을 여러 개 곱하는 꼴을 함께 적는다.
requires: [subset, function, injective-surjective-bijective, adding-or-removing-an-element, finite-set, subset-of-finite-set, image-of-finite-set, mathematical-induction, number-of-functions, ring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, complex-field, complex-exponential-function, addition-law-of-complex-exponential]
proof: full
sources:
  - ref: afp-transcendental-numbers
    loc: "transcendental_i_pi 의 증명 (Pi_Transcendental.thy:184–191); 켤레의 곱을 전개하는 단계 (Hermite_Lindemann.thy:1516–1519)"
    checked: original
    note: "Pi_Transcendental.thy:188–191 은 exp (root i) + 1 의 곱을 부분집합 X 에 걸친 합으로 바꾸고(prod_add) 지수를 합친다(exp_sum). 이것은 (4)와 (5)의 (i)에 해당한다. Hermite_Lindemann.thy:1516–1519 는 유한집합 perms 위의 곱을 perms 에서 Roots 로의 함수에 걸친 합으로 바꾸고(prod_sum_PiE) 계수의 곱과 지수의 합으로 나누며, (2)와 (5)의 (ii)에 해당한다. 전개 공식 자체는 라이브러리의 정리를 불러 쓴다."
  - ref: popescu-lindemann-weierstrass
    loc: "2절 π is a transcendental number, 식 (2.1) (p.9); 3절 Lindemann-Weierstrass Theorem, 식 (3.3), (3.4) (p.12)"
    checked: original
    note: "식 (2.1)은 e^{α_i} + 1 의 곱을, 식 (3.3)은 지수의 합들의 곱을 번호의 열 k = (k_1, …, k_m) 에 걸친 합으로 증명 없이 적는다. 식 (3.4)는 지수가 같은 항을 모으는 단계이고 (5)의 (iii)에 해당한다."
  - ref: milla-transcendence-of-pi
    loc: "2장 The Transcendence of π, Theorem 2.3 의 증명, 식 (2.5) (p.10)"
    checked: original
    note: "출처는 'When expanding this product, we use the functional equation of the exponential function and obtain' 이라고 하고 1 + e^{x_i} 의 곱을 전개한 식을 적는다. (4)와 (5)의 (i)을 함께 쓴 꼴이다."
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.4절 Case of π (p.4)"
    checked: original
    note: "출처는 1 + e^{β_i} 의 곱을 전개하면 1 과, β 의 공집합이 아닌 부분열의 합 α′_j 의 지수함수의 값들의 합이 된다고 적는다. (4)와 (5)의 (i)을 함께 쓴 꼴이고, 지수가 0 인 항을 k 로 모은다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이고 $A$, $Y$가 [[finite-set|유한집합]]이라 하자. 합 $\sum_{y \in B}$와 곱 $\prod_{x \in A}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고, $A$에서 $B$로의 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 다음이 성립한다.

1. (번호마다 집합이 다른 꼴) $x \in A$마다 $Y$의 부분집합 $B_x$가 정해져 있고 $f : A \times Y \to R$가 함수라 하자. 모든 $x \in A$에서 $s(x) \in B_x$인 함수 $s : A \to Y$ 전체의 집합을 $S$로 쓴다. $S$는 유한집합이고
   $$
   \begin{aligned}
   &\prod_{x \in A} \sum_{y \in B_x} f(x, y) \\
   &\quad = \sum_{s \in S} \prod_{x \in A} f(x, s(x))
   \end{aligned}
   $$
   이다. 양쪽에는 $y \in B_x$인 $f(x, y)$만 나타난다. $A = \emptyset$이면 $S$의 원소는 $\emptyset$ 하나이고 양쪽이 $1$이다. $B_x = \emptyset$인 $x \in A$가 있으면 $S = \emptyset$이고 양쪽이 $0$이다.
2. (모든 번호에서 집합이 같은 꼴) $B$가 유한집합이고 $f : A \times B \to R$가 함수이면
   $$
   \begin{aligned}
   &\prod_{x \in A} \sum_{y \in B} f(x, y) \\
   &\quad = \sum_{s \in B^A} \prod_{x \in A} f(x, s(x))
   \end{aligned}
   $$
   이다.
3. (유한 열로 쓴 꼴) $n$이 $0$ 이상인 정수이고 $A = \{1, \dots, n\}$이면 (1)의 등식은
   $$
   \begin{aligned}
   &\Bigl(\sum_{y \in B_1} f(1, y)\Bigr) \cdots \Bigl(\sum_{y \in B_n} f(n, y)\Bigr) \\
   &\quad = \sum_{s \in S} f(1, s(1)) \cdots f(n, s(n))
   \end{aligned}
   $$
   이다. 양쪽의 곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 열의 곱이고, $S$는 $i$번째 항이 $B_i$에 속하는 길이 $n$인 열 전체의 집합이다. $n = 0$이면 양쪽이 $1$이다.
4. ($1$을 더한 꼴) $g : A \to R$가 함수이면
   $$
   \prod_{x \in A} \bigl(1 + g(x)\bigr) = \sum_{J \subseteq A} \prod_{x \in J} g(x)
   $$
   이다. 오른쪽은 $A$의 멱집합 $\mathscr{P}(A)$ 위의 합이고, $J = \emptyset$인 항은 $1$이다.
5. (지수함수의 값의 합) $\exp$는 [[complex-exponential-function|복소 지수함수]]이다.
   - (i) $d : A \to \mathbb{C}$가 함수이면 $\prod_{x \in A} \exp(d(x)) = \exp\bigl(\sum_{x \in A} d(x)\bigr)$이다.
   - (ii) $B$가 유한집합이고 $c, d : A \times B \to \mathbb{C}$가 함수라 하자. $s \in B^A$마다 $c_s = \prod_{x \in A} c(x, s(x))$, $d_s = \sum_{x \in A} d(x, s(x))$로 두면
     $$
     \begin{aligned}
     &\prod_{x \in A} \sum_{y \in B} c(x, y) \exp(d(x, y)) \\
     &\quad = \sum_{s \in B^A} c_s \exp(d_s)
     \end{aligned}
     $$
     이다.
   - (iii) (지수가 같은 항 모으기) (ii)에서 $W$가 모든 $s \in B^A$에서 $d_s \in W$인 $\mathbb{C}$의 유한 부분집합이라 하자. $\{d_s : s \in B^A\}$는 이런 집합이다. $w \in W$마다 $b(w)$를 $d_s = w$인 $s \in B^A$ 전체의 집합 위의 $c_s$의 합으로 두고 $T = \{w \in W : b(w) \ne 0\}$으로 두면, (ii)의 양쪽은
     $$
     \begin{aligned}
     &\sum_{w \in W} b(w) \exp(w) \\
     &\quad = \sum_{w \in T} b(w) \exp(w)
     \end{aligned}
     $$
     와 같다.
:::

:::english
Let $R$ be a commutative ring with identity $1$ (in the sense of rings) and let $A$ and $Y$ be finite sets. The sum $\sum_{y \in B}$ and the product $\prod_{x \in A}$ are those of sums over a finite set with values in an abelian group and of products over a finite set with values in a commutative ring, and the set $B^A$ of all functions from $A$ to $B$ is that of the number of functions. The following hold.

1. (A different set for each index) Suppose that a subset $B_x$ of $Y$ is given for each $x \in A$ and that $f : A \times Y \to R$ is a function. Write $S$ for the set of all functions $s : A \to Y$ with $s(x) \in B_x$ for every $x \in A$. Then $S$ is a finite set and
   $$
   \begin{aligned}
   &\prod_{x \in A} \sum_{y \in B_x} f(x, y) \\
   &\quad = \sum_{s \in S} \prod_{x \in A} f(x, s(x)) .
   \end{aligned}
   $$
   Only the $f(x, y)$ with $y \in B_x$ occur on the two sides. If $A = \emptyset$, then $\emptyset$ is the only element of $S$ and both sides are $1$. If $B_x = \emptyset$ for some $x \in A$, then $S = \emptyset$ and both sides are $0$.
2. (The same set for every index) If $B$ is a finite set and $f : A \times B \to R$ is a function, then
   $$
   \begin{aligned}
   &\prod_{x \in A} \sum_{y \in B} f(x, y) \\
   &\quad = \sum_{s \in B^A} \prod_{x \in A} f(x, s(x)) .
   \end{aligned}
   $$
3. (The form with finite sequences) If $n$ is a nonnegative integer and $A = \{1, \dots, n\}$, then the equality in (1) reads
   $$
   \begin{aligned}
   &\Bigl(\sum_{y \in B_1} f(1, y)\Bigr) \cdots \Bigl(\sum_{y \in B_n} f(n, y)\Bigr) \\
   &\quad = \sum_{s \in S} f(1, s(1)) \cdots f(n, s(n)) .
   \end{aligned}
   $$
   The products on both sides are products of sequences in the sense of finite products in a commutative ring, and $S$ is the set of all sequences of length $n$ whose $i$th term belongs to $B_i$. If $n = 0$, both sides are $1$.
4. (The form with $1$ added) If $g : A \to R$ is a function, then
   $$
   \prod_{x \in A} \bigl(1 + g(x)\bigr) = \sum_{J \subseteq A} \prod_{x \in J} g(x) .
   $$
   The right-hand side is a sum over the power set $\mathscr{P}(A)$ of $A$, and the term with $J = \emptyset$ is $1$.
5. (Sums of values of the exponential function) Here $\exp$ is the complex exponential function.
   - (i) If $d : A \to \mathbb{C}$ is a function, then $\prod_{x \in A} \exp(d(x)) = \exp\bigl(\sum_{x \in A} d(x)\bigr)$.
   - (ii) Let $B$ be a finite set and let $c, d : A \times B \to \mathbb{C}$ be functions. For each $s \in B^A$ put $c_s = \prod_{x \in A} c(x, s(x))$ and $d_s = \sum_{x \in A} d(x, s(x))$. Then
     $$
     \begin{aligned}
     &\prod_{x \in A} \sum_{y \in B} c(x, y) \exp(d(x, y)) \\
     &\quad = \sum_{s \in B^A} c_s \exp(d_s) .
     \end{aligned}
     $$
   - (iii) (Collecting equal exponents) In (ii), let $W$ be a finite subset of $\mathbb{C}$ such that $d_s \in W$ for every $s \in B^A$. The set $\{d_s : s \in B^A\}$ is such a set. For each $w \in W$ let $b(w)$ be the sum of $c_s$ over the set of all $s \in B^A$ with $d_s = w$, and put $T = \{w \in W : b(w) \ne 0\}$. Then the two sides of (ii) are equal to
     $$
     \begin{aligned}
     &\sum_{w \in W} b(w) \exp(w) \\
     &\quad = \sum_{w \in T} b(w) \exp(w) .
     \end{aligned}
     $$
:::

## 직관

괄호를 모두 풀 때 하는 일을 적은 것입니다. $(a_1 + a_2)(b_1 + b_2 + b_3)$을 풀면 첫 괄호에서 하나, 둘째 괄호에서 하나를 골라 곱한 것이 여섯 개 나옵니다. "괄호마다 하나씩 고르는 방법"은 괄호의 번호 $x$에 고른 항의 번호 $s(x)$를 대응시키는 함수 $s$와 같은 말입니다. 그래서 전개한 뒤의 합은 함수의 집합 $S$ 위의 합이 됩니다.

$1 + g(x)$ 꼴의 괄호에서는 $1$을 고르거나 $g(x)$를 고릅니다. $g(x)$를 고른 번호를 모으면 $A$의 부분집합 $J$ 하나가 정해지고, 나머지 번호에서는 $1$이 곱해질 뿐입니다. 이것이 (4)입니다.

지수함수의 값이 들어 있으면 고른 항을 곱할 때 지수가 더해집니다. 서로 다른 $s$에서 지수의 합 $d_s$가 같을 수 있으므로, 지수마다 계수를 모으면 어떤 계수는 $0$이 되기도 합니다. (5)의 (iii)의 $T$는 모은 뒤에도 계수가 남아 있는 지수의 집합입니다. $T$가 공집합일 수도 있습니다.

## 증명

:::idea
$A$의 원소의 개수에 대한 귀납법으로 (1)을 보입니다. 번호 $t$를 하나 더하면 두 합의 곱이 순서쌍 $(s, y)$에 걸친 합이 되고, 이 순서쌍은 $t$에서의 값이 $y$가 되도록 $s$를 넓힌 함수와 하나씩 짝지어집니다. 나머지는 (1)에 특별한 $f$를 넣은 것입니다.
:::

:::hint
$t \notin A$일 때 $A \cup \{t\}$에서 $Y$로의 함수는 $A$로의 제한과 $t$에서의 값으로 정해진다.
:::

:::hint
(4)에서는 $B = \{0, 1\}$로 두고 $f(x, 0) = 1$, $f(x, 1) = g(x)$로 둔다.
:::

:::proof
"합의 (n)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (n), "곱의 (n)"은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (n)이다.

**1의 증명.** $S$는 유한집합 $Y^A$([[number-of-functions|함수의 개수]]의 (3))의 부분집합이므로 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]). $0$ 이상인 정수 $n$에 대한 명제 "원소를 $n$개 갖는 모든 집합 $A$와 (1)과 같은 모든 $Y$, $B_x$, $f$에서 (1)의 등식이 성립한다"를 [[mathematical-induction|귀납법]]으로 증명한다.

$n = 0$이면 $A = \emptyset$이고, $Y^{\emptyset} = \{\emptyset\}$이며([[number-of-functions|함수의 개수]]의 (1)) 조건 "모든 $x \in \emptyset$에서 $s(x) \in B_x$"는 성립하므로 $S = \{\emptyset\}$이다. 왼쪽은 빈 집합 위의 곱 $1$이고, 오른쪽은 원소가 하나인 집합 위의 합이고 그 항이 빈 집합 위의 곱 $1$이므로 $1$이다(곱의 (1)의 (ii), 합의 (1)의 (iii)).

$n$에서 성립한다고 하고 $A^+$가 원소를 $n + 1$개 갖는 집합이라 하자. $t \in A^+$를 하나 잡고 $A = A^+ - \{t\}$로 두면 $A$는 원소를 $n$개 갖는다([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)). $A^+$에 대한 (1)의 집합을 $S^+$, $B_x$($x \in A$)와 $A$에 대한 것을 $S$라 하자. 곱의 (6)의 (iii), 귀납 가정, 합의 (10)에 의해
$$
\begin{aligned}
&\prod_{x \in A^+} \sum_{y \in B_x} f(x, y) \\
&= \Bigl(\sum_{s \in S} \prod_{x \in A} f(x, s(x))\Bigr) \\
&\qquad \cdot \Bigl(\sum_{y \in B_t} f(t, y)\Bigr) \\
&= \sum_{(s, y) \in S \times B_t} \\
&\qquad \Bigl(\prod_{x \in A} f(x, s(x))\Bigr) f(t, y)
\end{aligned}
$$
이다. $(s, y) \in S \times B_t$에 $s^+ = s \cup \{(t, y)\}$를 대응시키자. [[number-of-functions|함수의 개수]]의 (2)에 의해 $(s, y)$를 $s^+$로 보내는 함수 $Y^A \times Y \to Y^{A^+}$는 전단사이고, $s^+$의 $A$로의 제한은 $s$, $s^+(t) = y$이다. $s^+ \in S^+$인 것은 정확히 $s \in S$이고 $y \in B_t$일 때이므로, 이 함수는 $S \times B_t$에서 $S^+$로의 전단사를 준다. 곱의 (6)의 (iii)에 의해
$$
\begin{aligned}
&\prod_{x \in A^+} f(x, s^+(x)) \\
&\quad = \Bigl(\prod_{x \in A} f(x, s(x))\Bigr) f(t, y)
\end{aligned}
$$
이므로, 합의 (3)(전단사로 옮기기)에 의해 위의 마지막 합은 $\sum_{u \in S^+} \prod_{x \in A^+} f(x, u(x))$이다. 따라서 $n + 1$에서도 성립한다.

$x \in A$이고 $s \in S$이면 $s(x) \in B_x$이므로 양쪽에는 $y \in B_x$인 $f(x, y)$만 나타난다. $B_x = \emptyset$인 $x \in A$가 있으면 $s(x) \in B_x$인 $s$가 없으므로 $S = \emptyset$이고 오른쪽은 $0$이다(합의 (1)의 (ii)). 등식에 의해 왼쪽도 $0$이다.

**2의 증명.** (1)에서 $Y = B$로 두고 모든 $x \in A$에서 $B_x = B$로 두면 $S = B^A$이다.

**3의 증명.** 곱의 (2)의 (i)에 의해 $\{1, \dots, n\}$ 위의 곱은 열의 곱이다. 길이 $n$인 열은 $\{1, \dots, n\}$에서의 함수이므로 $S$는 적은 대로의 집합이다.

**4의 증명.** (2)에서 $B$를 정수 $0$, $1$의 집합 $\{0, 1\}$로 두고 $f(x, 0) = 1$, $f(x, 1) = g(x)$로 둔다. 합의 (7)의 (i)과 (1)의 (iii)에 의해 $\sum_{y \in B} f(x, y) = 1 + g(x)$이므로 (2)의 왼쪽은 $\prod_{x \in A} (1 + g(x))$이다. [[number-of-functions|함수의 개수]]의 (5)에 의해 $\mathscr{P}(A)$는 유한집합이고, $J$에 $x \in J$에서 $1$, $x \in A - J$에서 $0$인 함수 $c_J$를 대응시키는 함수 $\mathscr{P}(A) \to B^A$는 전단사이다. 곱의 (6)의 (ii)와 (4)의 (ii)에 의해
$$
\begin{aligned}
&\prod_{x \in A} f(x, c_J(x)) \\
&\quad = \Bigl(\prod_{x \in J} g(x)\Bigr) \Bigl(\prod_{x \in A - J} 1\Bigr) \\
&\quad = \prod_{x \in J} g(x)
\end{aligned}
$$
이므로, 합의 (3)에 의해 (2)의 오른쪽은 $\sum_{J \subseteq A} \prod_{x \in J} g(x)$이다. $J = \emptyset$인 항은 빈 집합 위의 곱 $1$이다.

**5의 증명.** $\mathbb{C}$는 [[complex-field|복소수체]]이므로 단위원을 갖는 가환환이다. (i) $A$의 원소의 개수에 대한 귀납법으로 증명한다. $A = \emptyset$이면 왼쪽은 $1$이고 오른쪽은 $\exp(0) = 1$이다([[complex-exponential-function|복소 지수함수]]의 (3)). $t \in A$이고 $A - \{t\}$에서 성립하면, 곱의 (6)의 (iii)과 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
&\prod_{x \in A} \exp(d(x)) \\
&= \exp\Bigl(\sum_{x \in A - \{t\}} d(x)\Bigr) \exp(d(t)) \\
&= \exp\Bigl(\sum_{x \in A - \{t\}} d(x) + d(t)\Bigr)
\end{aligned}
$$
이고, 합의 (7)의 (ii)와 (1)의 (iii)에 의해 마지막 지수는 $\sum_{x \in A} d(x)$이다.

(ii) (2)에서 $R = \mathbb{C}$, $f(x, y) = c(x, y) \exp(d(x, y))$로 둔다. $s \in B^A$이면 곱의 (4)의 (i)과 위의 (i)에 의해
$$
\begin{aligned}
&\prod_{x \in A} c(x, s(x)) \exp(d(x, s(x))) \\
&\quad = c_s \prod_{x \in A} \exp(d(x, s(x))) \\
&\quad = c_s \exp(d_s)
\end{aligned}
$$
이다.

(iii) $\{d_s : s \in B^A\}$는 유한집합 $B^A$의 상이므로 유한집합이다([[image-of-finite-set|유한집합의 상]]). $s$를 $d_s$로 보내는 함수 $B^A \to W$에 합의 (8)을 쓰면
$$
\begin{aligned}
&\sum_{s \in B^A} c_s \exp(d_s) \\
&\quad = \sum_{w \in W} \ \sum_{s : d_s = w} c_s \exp(w)
\end{aligned}
$$
이고, 합의 (6)의 (i)에 의해 안쪽의 합은 $b(w) \exp(w)$이다. $w \in W - T$에서 $b(w)\exp(w) = 0$이므로 합의 (7)의 (iii)에 의해 $T$ 위의 합과 같다.
:::

## 예시와 반례

:::example[괄호마다 항의 개수가 다른 곱]
$R = \mathbb{Z}$, $A = \{1, 2\}$, $Y = \{1, 2, 3\}$, $B_1 = \{1, 2\}$, $B_2 = \{1, 2, 3\}$이고 $f(x, y) = 10x + y$라 합시다. 왼쪽은 $(11 + 12)(21 + 22 + 23) = 23 \cdot 66 = 1518$입니다. $S$는 $s(1) \in \{1, 2\}$, $s(2) \in \{1, 2, 3\}$인 열 여섯 개의 집합이고, 오른쪽은 $231 + 242 + 253 + 252 + 264 + 276 = 1518$입니다.
:::

:::example[$1 + X$의 거듭제곱]
$R = \mathbb{Z}[X]$이고 $A$가 원소를 $n$개 갖는 집합이라 합시다. 모든 $x \in A$에서 $g(x) = X$로 두면 (4)의 왼쪽은 $(1 + X)^n$이고, 원소가 $k$개인 부분집합 $J$의 항은 $X^k$입니다. $n = 3$이면 원소가 $0, 1, 2, 3$개인 부분집합이 $1, 3, 3, 1$개이므로 $(1 + X)^3 = 1 + 3X + 3X^2 + X^3$입니다.
:::

:::example[지수가 같은 항을 모으면 계수가 0 이 되는 예]
$A = B = \{1, 2\}$, $z \in \mathbb{C}$, $z \ne 0$이고 (5)의 $c$, $d$를
$$
\begin{gathered}
c(1, 1) = c(1, 2) = c(2, 1) = 1, \\
c(2, 2) = -1, \\
d(1, 1) = d(2, 1) = z, \\
d(1, 2) = d(2, 2) = 0
\end{gathered}
$$
으로 둡니다. 왼쪽은 $(\exp(z) + 1)(\exp(z) - 1)$이고, 네 개의 $s$에서 $c_s \exp(d_s)$는 $\exp(2z)$, $-\exp(z)$, $\exp(z)$, $-1$입니다. $W = \{2z, z, 0\}$이고 $b(2z) = 1$, $b(z) = 0$, $b(0) = -1$이므로 $T = \{2z, 0\}$입니다. 양쪽은 $\exp(2z) - 1$입니다.
:::

:::counterexample[합들의 곱이 곱들의 합과 다른 예]
$R = \mathbb{Z}$, $A = B = \{1, 2\}$이고 $f$의 값이 모두 $1$이라 합시다. $\prod_{x \in A} \sum_{y \in B} f(x, y) = 2 \cdot 2 = 4$이지만 $\sum_{y \in B} \prod_{x \in A} f(x, y) = 1 + 1 = 2$입니다. 뒤의 것은 모든 번호에서 같은 $y$를 고른 항, 곧 상수함수인 $s$의 항만 더한 것입니다.
:::

## 확인 질문

:::check[(1)에서 $R = \mathbb{Z}$이고 $f$의 값이 모두 $1$이면 어떤 등식이 되는가?]
왼쪽은 $\prod_{x \in A} |B_x|$이고 오른쪽은 $S$의 원소의 개수 $|S|$입니다. $n \ge 1$이고 $A = \{1, \dots, n\}$이면 $|S| = |B_1| \cdots |B_n|$이라는 [[number-of-functions|함수의 개수]]의 (4)와 같은 등식입니다.
:::

:::check[(4)에서 모든 $x \in A$에 대하여 $g(x) = -1$이면 무엇을 얻는가?]
원소가 $k$개인 $J$의 항은 $(-1)^k$입니다. $A \ne \emptyset$이면 왼쪽이 $0$이므로 $\sum_{J \subseteq A} (-1)^{|J|} = 0$입니다. $A = \emptyset$이면 왼쪽은 빈 집합 위의 곱 $1$이고, 오른쪽은 $J = \emptyset$인 항 $1$ 하나입니다.
:::
