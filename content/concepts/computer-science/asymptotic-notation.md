---
title: 큰 O, Ω, Θ
title_en: Big O, Omega and Theta
aliases: [O 표기, 큰 오 표기, 빅오, 점근 표기, 결국 음이 아닌 함수, big-O notation, asymptotic notation]
kind: definition
field: computer-science
msc: ["68W40", "26A12"]
level: undergrad
summary: 큰 정수에서 함수 f 가 함수 g 의 상수배를 넘지 않는 것을 f 가 O(g) 에 속한다고 한다. 거꾸로 본 것이 Ω(g), 둘을 함께 만족하는 것이 Θ(g) 이다. 추이성, 합과 곱, 다항식의 크기를 상수를 적어 가며 증명한다.
requires: [set, set-operations, function, even-and-odd, equivalence-relation, prime-number, real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, power-of-a-real-number, bernoulli-inequality, sum-over-a-finite-set]
sources:
  - ref: morin-open-data-structures
    loc: "Asymptotic Notation, latex/intro.tex:517–640"
    checked: original
    note: "출처는 O(f(n)) 을 c > 0 과 n₀ 이 있어 n ≥ n₀ 이면 g(n) ≤ c·f(n) 인 함수 g 의 집합으로 정한다. 이 항목의 O 와 같은 꼴이고 글자 f, g 의 구실이 반대이다. 함수의 정의역과 부호를 밝힌 것과 (1)–(7)의 증명은 이 사이트가 적은 것이다. 출처가 든 예 5n log n + 8n − 200 처럼 작은 번호에서 음수인 함수도 다룰 수 있게 '결국 음이 아닌 함수'를 정했다. 출처는 같은 절에서 속한다는 것을 등호로 적는 습관을 설명하고, Bachmann 이 1894년에 이미 이 표기를 썼다고 적는다(587–589줄). 역사 절은 이 글을 따른다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Big \"Oh\" and Little \"Oh\" Notations, source/s_basics_big-oh.ptx:1–4"
    checked: original
    note: "출처는 양의 정수에서 정의된 실숫값 함수 f, g 에 대해 n > n₀ 이면 f(n) ≤ cg(n) 인 상수 c 와 정수 n₀ 이 있을 때 f = O(g) 라고 쓴다. 이 항목은 등호 대신 속한다는 말로 적는다."
  - ref: barak-introduction-tcs
    loc: "Asymptotics and Big-O notation, lec_00_1_math_background.md:575–629 (#bigohdef 는 594–600), 연습문제 lec_00_1_math_background.md:1174–1176"
    checked: original
    note: "출처는 값이 양수인 함수 F, G 에 대해 n > N₀ 이면 F(n) ≤ a·G(n) 인 자연수 a, N₀ 이 있을 때 F = O(G) 라 하고, Ω 와 Θ 를 이 항목과 같은 방식으로 O 에서 정한다. 등호가 뜻하는 것은 집합에 속한다는 것이라고 설명하며, F ∈ O(G) 로 적는 책도 있다고 알린다. 상수배를 무시해도 된다는 것, 두 함수의 합에서는 큰 쪽만 보면 된다는 것((2)), 다항식에서는 가장 큰 지수만 보면 된다는 것((5))을 증명 없이 적는다. 연습문제는 서로 상대의 O 에 속하지 않는 두 함수의 예를 묻는다((4))."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
**다루는 함수.** $D$가 정수의 집합이고 $f : D \to \mathbb{R}$가 [[function|함수]]라 하자. 정수 $m$이 있어 $n \ge m$인 모든 정수 $n$이 $D$에 속하고 $f(n) \ge 0$이면, 그리고 그럴 때만 $f$를 **결국 음이 아닌 함수**(eventually nonnegative function)라 한다. 아래에서 $f$, $g$, $h$, $f_1$, $f_2$, $g_1$, $g_2$는 모두 결국 음이 아닌 함수이다. $f + g$, $fg$, $\max(f, g)$는 두 정의역의 교집합에서 값마다 정한 함수이고, 양의 실수 $c$에 대한 $cf$는 $f$의 정의역에서 값마다 정한 함수이다. 이들도 결국 음이 아닌 함수이다.

**정의.**
- $O(g)$는 다음을 만족하는 $f$ 전체의 집합이다: 실수 $c > 0$과 정수 $n_0$이 있어, $n \ge n_0$인 모든 정수 $n$이 $f$와 $g$의 정의역에 속하고 $f(n) \le c\,g(n)$이다.
- $\Omega(g)$는 $g \in O(f)$인 $f$ 전체의 집합이다.
- $\Theta(g) = O(g) \cap \Omega(g)$이다.

$f \in O(g)$를 "$f$는 **큰 $O$** $g$이다"라고 읽는다. $O(n^2)$처럼 괄호 안에 $n$에 대한 식을 쓰면, 그 식이 뜻을 갖는 모든 자연수 $n$에서 그 식을 값으로 갖는 함수를 뜻한다. $O(1)$의 $1$은 값이 늘 $1$인 함수이다.

다음이 성립한다.

1. (반사와 추이) $f \in O(f)$이다. $f \in O(g)$이고 $g \in O(h)$이면 $f \in O(h)$이다. "$f \in \Theta(g)$"는 결국 음이 아닌 함수 전체의 집합 위의 [[equivalence-relation|동치관계]]이다.
2. (합과 곱) $f_1 \in O(g_1)$이고 $f_2 \in O(g_2)$라 하자.
   - (i) $f_1 + f_2 \in O(\max(g_1, g_2))$이고 $f_1 f_2 \in O(g_1 g_2)$이다. 특히 $f_1, f_2 \in O(g)$이면 $f_1 + f_2 \in O(g)$이다.
   - (ii) $f + g \in \Theta(\max(f, g))$이고, 실수 $c > 0$에 대하여 $cf \in \Theta(f)$이다.
   - (iii) 더 나아가 $f_1 \in \Theta(g_1)$이고 $f_2 \in \Theta(g_2)$이면 $f_1 + f_2 \in \Theta(g_1 + g_2)$이고 $f_1 f_2 \in \Theta(g_1 g_2)$이다.
3. (모든 $n \ge 1$에서의 부등식) $f$와 $g$가 모든 정수 $n \ge 1$에서 정의되고 $n \ge 1$에서 $g(n) > 0$이면, $f \in O(g)$인 것은 정확히 실수 $C > 0$이 있어 $n \ge 1$인 모든 정수 $n$에서 $f(n) \le C\,g(n)$일 때이다.
4. (견줄 수 없는 두 함수) 자연수 $n$이 짝수이면 $u(n) = n$, $v(n) = 1$이고 홀수이면 $u(n) = 1$, $v(n) = n$이라 하자. 그러면 $u \notin O(v)$이고 $v \notin O(u)$이다.
5. (다항식) $d \ge 0$이 정수이고 $p_0, \dots, p_d$가 실수이며 $p_d > 0$이라 하자. 자연수 $n$에서 $p(n) = p_0 + p_1 n + \cdots + p_d n^d$으로 정한 함수 $p$는 결국 음이 아닌 함수이고 $p \in \Theta(n^d)$이다.
6. (상수와 시작 번호 키우기) $c$와 $n_0$이 $f \in O(g)$의 정의의 조건을 만족하고, 정수 $m \ge n_0$이 $n \ge m$인 모든 정수 $n$에서 $g(n) \ge 0$이게 하는 것이면, $c' \ge c$인 모든 실수 $c'$과 $n' \ge m$인 모든 정수 $n'$도 그 조건을 만족한다. 또 $f \in O(g)$인지는 충분히 큰 정수에서의 값만으로 정해진다. 곧 정수 $m$이 있어 $n \ge m$인 모든 정수 $n$에서 $f(n) = f_1(n)$이고 $g(n) = g_1(n)$이면, $f \in O(g)$인 것은 정확히 $f_1 \in O(g_1)$일 때이다.
7. ($\Theta$를 두 부등식으로) $f \in \Theta(g)$인 것은 정확히 실수 $c_1, c_2 > 0$과 정수 $n_0$이 있어, $n \ge n_0$인 모든 정수 $n$이 $f$와 $g$의 정의역에 속하고 $c_1\,g(n) \le f(n) \le c_2\,g(n)$일 때이다.
:::

:::english
**The functions considered.** Let $D$ be a set of integers and $f : D \to \mathbb{R}$ a function. We call $f$ an **eventually nonnegative function** if and only if there is an integer $m$ such that every integer $n \ge m$ belongs to $D$ and satisfies $f(n) \ge 0$. Below, $f$, $g$, $h$, $f_1$, $f_2$, $g_1$, $g_2$ are all eventually nonnegative functions. The functions $f + g$, $fg$, $\max(f, g)$ are defined valuewise on the intersection of the two domains, and for a positive real number $c$ the function $cf$ is defined valuewise on the domain of $f$. These are eventually nonnegative functions as well.

**Definition.**
- $O(g)$ is the set of all $f$ with the following property: there are a real number $c > 0$ and an integer $n_0$ such that every integer $n \ge n_0$ belongs to the domains of $f$ and $g$ and satisfies $f(n) \le c\,g(n)$.
- $\Omega(g)$ is the set of all $f$ with $g \in O(f)$.
- $\Theta(g) = O(g) \cap \Omega(g)$.

We read $f \in O(g)$ as "$f$ is **big $O$** of $g$". When an expression in $n$ is written in the parentheses, as in $O(n^2)$, it means the function whose value is that expression at every natural number $n$ for which the expression makes sense. The $1$ in $O(1)$ is the function whose value is always $1$.

The following hold.

1. (Reflexivity and transitivity) We have $f \in O(f)$. If $f \in O(g)$ and $g \in O(h)$, then $f \in O(h)$. The relation "$f \in \Theta(g)$" is an equivalence relation on the set of all eventually nonnegative functions.
2. (Sums and products) Let $f_1 \in O(g_1)$ and $f_2 \in O(g_2)$.
   - (i) We have $f_1 + f_2 \in O(\max(g_1, g_2))$ and $f_1 f_2 \in O(g_1 g_2)$. In particular, if $f_1, f_2 \in O(g)$, then $f_1 + f_2 \in O(g)$.
   - (ii) We have $f + g \in \Theta(\max(f, g))$, and $cf \in \Theta(f)$ for every real number $c > 0$.
   - (iii) If moreover $f_1 \in \Theta(g_1)$ and $f_2 \in \Theta(g_2)$, then $f_1 + f_2 \in \Theta(g_1 + g_2)$ and $f_1 f_2 \in \Theta(g_1 g_2)$.
3. (An inequality for all $n \ge 1$) If $f$ and $g$ are defined at all integers $n \ge 1$ and $g(n) > 0$ for $n \ge 1$, then $f \in O(g)$ exactly when there is a real number $C > 0$ with $f(n) \le C\,g(n)$ for all integers $n \ge 1$.
4. (Two incomparable functions) For a natural number $n$ let $u(n) = n$, $v(n) = 1$ if $n$ is even and $u(n) = 1$, $v(n) = n$ if $n$ is odd. Then $u \notin O(v)$ and $v \notin O(u)$.
5. (Polynomials) Let $d \ge 0$ be an integer and $p_0, \dots, p_d$ real numbers with $p_d > 0$. The function $p$ defined at natural numbers $n$ by $p(n) = p_0 + p_1 n + \cdots + p_d n^d$ is eventually nonnegative, and $p \in \Theta(n^d)$.
6. (Enlarging the constant and the starting index) If $c$ and $n_0$ satisfy the condition in the definition of $f \in O(g)$, and $m \ge n_0$ is an integer such that $g(n) \ge 0$ for all integers $n \ge m$, then every real number $c' \ge c$ and every integer $n' \ge m$ satisfy the condition too. Moreover, whether $f \in O(g)$ is determined by the values at sufficiently large integers: if there is an integer $m$ with $f(n) = f_1(n)$ and $g(n) = g_1(n)$ for all integers $n \ge m$, then $f \in O(g)$ exactly when $f_1 \in O(g_1)$.
7. ($\Theta$ by two inequalities) We have $f \in \Theta(g)$ exactly when there are real numbers $c_1, c_2 > 0$ and an integer $n_0$ such that every integer $n \ge n_0$ belongs to the domains of $f$ and $g$ and satisfies $c_1\,g(n) \le f(n) \le c_2\,g(n)$.
:::

## 직관

어떤 방법이 크기 $n$인 문제를 $3n^2 + 10n + 7$번 만에 풀고 다른 방법이 $500n$번 만에 푼다고 합시다. $n = 10$이면 앞의 것은 $407$번, 뒤의 것은 $5000$번이어서 앞의 방법이 낫습니다. $n = 1000$이면 앞의 것은 $3010007$번, 뒤의 것은 $500000$번입니다. 문제가 커질수록 승부를 정하는 것은 계수 $3$이나 $500$이 아니라 $n^2$과 $n$의 차이입니다. 큰 $O$는 이 차이만 남기고 계수와 작은 $n$에서의 사정을 지우는 말입니다.

정의의 두 수가 지우는 일을 나누어 맡습니다. $c$는 계수를 지웁니다. 가격을 원으로 적든 천 원 단위로 적든 어느 가게가 비싼지 견주는 방식은 달라지지 않는 것과 같습니다. $n_0$은 작은 $n$을 지웁니다. 둘 다 $n$보다 먼저 정해져야 합니다. $n$마다 다른 $c$를 써도 된다면 $g(n) > 0$인 곳에서는 어떤 $f$든 부등식을 만족하게 할 수 있습니다.

$O(g)$는 함수의 집합입니다. 많은 책이 $f \in O(g)$를 $f = O(g)$로 적지만, 이 등호는 양쪽을 바꿀 수 없습니다. $n \in O(n^2)$이지만 $n^2 \notin O(n)$입니다. 이 강의는 혼동을 피하려고 늘 $\in$으로 적습니다. 또 $f \in O(g)$는 위에서만 누르는 말입니다. 아래에서도 누른다고 말하려면 $\Theta$를 씁니다.

글자 $O$, $\Omega$, $\Theta$는 이 사이트의 다른 강의에서 직교군, 열린집합, 표본공간 같은 다른 뜻으로 쓰입니다. 위의 뜻은 이 강의의 것입니다.

## 왜 성립하는가

각 번호는 상수를 직접 적어 보이는 짧은 계산입니다. 실수의 순서에 관한 계산은 [[order-properties-of-reals|실수의 순서의 성질]]을 씁니다.

:::proof
**결국 음이 아닌 함수라는 것.** $n \ge m_1$에서 $f$가, $n \ge m_2$에서 $g$가 정의되고 값이 $0$ 이상이면, $m_1$과 $m_2$ 가운데 큰 것 이상인 $n$에서 $f + g$, $fg$, $\max(f, g)$, $cf$가 모두 정의되고 값이 $0$ 이상이다. 아래에서 "큰 $n$에서"는 "정수 $m$이 있어 $n \ge m$인 모든 정수 $n$에서"를 줄인 말이다. 큰 $n$에서 성립하는 유한 개의 조건은, 그 $m$들 가운데 가장 큰 것을 쓰면 큰 $n$에서 함께 성립한다.

**(6)** $n \ge n' \ge m$이면 $n \ge n_0$이므로 $f(n) \le c\,g(n)$이고, $g(n) \ge 0$이므로 $c\,g(n) \le c'\,g(n)$이다. 둘째 문장에서 $f \in O(g)$이고 그 시작 번호가 $n_0$이면, $n_0$과 $m$ 가운데 큰 것을 시작 번호로, 같은 $c$를 상수로 하여 $f_1(n) = f(n) \le c\,g(n) = c\,g_1(n)$이다. $(f, g)$와 $(f_1, g_1)$의 자리를 바꾸면 거꾸로도 성립한다.

**(7)** $f \in O(g)$는 큰 $n$에서 $f(n) \le c_2\,g(n)$인 $c_2 > 0$이 있다는 것이다. $f \in \Omega(g)$는 큰 $n$에서 $g(n) \le c\,f(n)$인 $c > 0$이 있다는 것이고, $c_1 = c^{-1}$로 두면 이것은 큰 $n$에서 $c_1\,g(n) \le f(n)$이라는 것과 같다.

**(1)** 큰 $n$에서 $f(n) \le 1 \cdot f(n)$이므로 $f \in O(f)$이다. 큰 $n$에서 $f(n) \le c\,g(n)$이고 $g(n) \le c'\,h(n)$이면 $f(n) \le cc'\,h(n)$이고 $cc' > 0$이다. 이제 $\Theta$를 보자. $f \in O(f)$이므로 $f \in \Theta(f)$이다. $f \in \Theta(g)$는 "$f \in O(g)$이고 $g \in O(f)$"라는 것이고 이 조건은 $f$와 $g$를 바꾸어도 같으므로 대칭적이다. $f \in \Theta(g)$이고 $g \in \Theta(h)$이면 $f \in O(g)$, $g \in O(h)$에서 $f \in O(h)$이고, $h \in O(g)$, $g \in O(f)$에서 $h \in O(f)$이다. 따라서 추이적이다.

**(2)** 큰 $n$에서 $f_1(n) \le a\,g_1(n)$이고 $f_2(n) \le b\,g_2(n)$인 $a, b > 0$을 잡고, $n$은 네 함수의 값이 모두 $0$ 이상일 만큼 크다고 하자.

(i) $M(n) = \max(g_1, g_2)(n)$으로 쓰면 $g_1(n) \le M(n)$이고 $g_2(n) \le M(n)$이므로 $f_1(n) + f_2(n) \le (a + b) M(n)$이다. 또 음이 아닌 수끼리의 부등식을 곱하면 $f_1(n) f_2(n) \le ab\,g_1(n) g_2(n)$이다. $g_1 = g_2 = g$이면 $\max(g, g) = g$이므로 마지막 문장이 나온다.

(ii) 큰 $n$에서 두 값이 $0$ 이상이므로
$$
\begin{aligned}
\max(f, g)(n) &\le f(n) + g(n) \\
&\le 2 \max(f, g)(n)
\end{aligned}
$$
이다. 왼쪽 부등식은 두 값 가운데 작은 쪽이 $0$ 이상이라는 것이다. (7)에 의해 첫째 주장이 나온다. $cf(n) = c \cdot f(n)$이므로 둘째 주장은 $c_1 = c_2 = c$로 둔 (7)이다.

(iii) (7)에 의해 큰 $n$에서 $a_i\,g_i(n) \le f_i(n) \le b_i\,g_i(n)$인 $a_i, b_i > 0$이 있다($i = 1, 2$). $a$를 $a_1$, $a_2$ 가운데 작은 것, $b$를 $b_1$, $b_2$ 가운데 큰 것이라 하면, 두 줄을 더해 $a(g_1 + g_2)(n) \le (f_1 + f_2)(n) \le b(g_1 + g_2)(n)$을 얻는다. 음이 아닌 수끼리의 부등식을 곱하면 $a_1 a_2 (g_1 g_2)(n) \le (f_1 f_2)(n) \le b_1 b_2 (g_1 g_2)(n)$이다. 다시 (7)을 쓴다.

**(3)** 그런 $C$가 있으면 $c = C$, $n_0 = 1$로 정의가 성립한다. 거꾸로 $f \in O(g)$라 하고 조건을 만족하는 $c$와 $n_0$을 잡는다. 필요하면 $n_0$을 키워($n$의 범위가 줄 뿐이다) $n_0 \ge 1$이라 해도 된다. $I = \{k \in \mathbb{Z} : 1 \le k < n_0\}$은 유한집합이다.
$$
C = c + \sum_{k \in I} \frac{|f(k)|}{g(k)}
$$
로 둔다([[sum-over-a-finite-set|유한집합 위의 합]]). 합의 항은 모두 $0$ 이상이므로 $C \ge c > 0$이다. $n \ge n_0$이면 $f(n) \le c\,g(n) \le C\,g(n)$이다. $1 \le n < n_0$이면 그 항목의 (5)(iii)에 의해 $|f(n)|/g(n) \le C$이므로 $f(n) \le |f(n)| \le C\,g(n)$이다.

**(4)** $c > 0$과 정수 $n_0$이 무엇이든, [[archimedean-property|아르키메데스 성질]]에 의해 $n_0$과 $c$보다 큰 자연수 $k$가 있다. $n = 2k$는 짝수이고 $n > k$이므로 $u(n) = n > c = c\,v(n)$이다. 따라서 $u \notin O(v)$이다. $n = 2k + 1$은 홀수이므로 $v(n) = n > c = c\,u(n)$이고, $v \notin O(u)$이다.

**(5)** $d = 0$이면 $p(n) = p_0 > 0$이고 $n^0 = 1$이므로 $p(n) = p_0\,n^0$이고 (7)에 의해 끝난다. $d \ge 1$이라 하고 $J = \{i \in \mathbb{Z} : 0 \le i \le d - 1\}$, $M = \sum_{i \in J} |p_i|$라 하자. $n \ge 1$이면 $i \in J$에서 $n^{d-1} = n^i\,n^{d-1-i} \ge n^i$이다(자연수의 거듭제곱 $n^{d-1-i}$은 [[power-of-a-real-number|실수의 거듭제곱]]의 (7)에 의해 자연수이므로 $1$ 이상이다). 유한집합 위의 합의 (4)에 의해
$$
\begin{aligned}
|p(n) - p_d n^d| &\le \sum_{i \in J} |p_i|\,n^i \\
&\le M n^{d-1}
\end{aligned}
$$
이다. $n \ge 2M/p_d$이면 $M \le \tfrac{1}{2} p_d\,n$이므로 오른쪽은 $\tfrac{1}{2} p_d\,n^d$ 이하이다. 따라서 $n \ge 1$이고 $n \ge 2M/p_d$인 모든 정수 $n$에서
$$
\tfrac{1}{2} p_d\,n^d \le p(n) \le \tfrac{3}{2} p_d\,n^d
$$
이다. 왼쪽이 양수이므로 $p$는 결국 음이 아닌 함수이고, (7)에 의해 $p \in \Theta(n^d)$이다.
:::

## 예시와 반례

:::example[상수 $c$와 시작 번호 $n_0$을 주고받기]
$f(n) = 4n^2 + 9n + 30$이 $O(n^2)$에 속한다는 것을 두 가지로 보이겠습니다.

- $n \ge 1$이면 $n \le n^2$이고 $1 \le n^2$이므로 $f(n) \le (4 + 9 + 30)n^2 = 43n^2$입니다. $c = 43$, $n_0 = 1$입니다.
- $c = 5$로 줄이려면 $9n + 30 \le n^2$이어야 합니다. $n = 11$이면 $129 > 121$이어서 안 되고, $n = 12$이면 $138 \le 144$입니다. $n \ge 12$이면 $n^2 - 9n = n(n - 9) \ge 12 \cdot 3 = 36 \ge 30$이므로 계속 됩니다. $c = 5$, $n_0 = 12$입니다.

작은 $c$를 쓰려면 더 늦게 시작해야 합니다. 정의는 한 쌍만 있으면 된다고 하므로 어느 쪽을 적어도 됩니다.
:::

:::example[작은 번호에서 음수인 다항식]
$p(n) = n^2 - 10n$은 $1 \le n \le 9$에서 음수이지만 $n \ge 10$에서 $0$ 이상이므로 결국 음이 아닌 함수입니다. (5)의 증명에서 $M = |0| + |-10| = 10$이고 $2M/p_2 = 20$입니다. 실제로 $n \ge 20$이면 $10n \le \tfrac{1}{2} n^2$이므로 $\tfrac{1}{2} n^2 \le p(n) \le n^2$이고, $p \in \Theta(n^2)$입니다.
:::

:::counterexample[지수에 곱해진 상수]
$2n \in \Theta(n)$이지만 $2^{2n} \notin O(2^n)$입니다. $2^{2n} \le c \cdot 2^n$이면 양변을 $2^n$으로 나누어 $2^n \le c$입니다. 그런데 [[bernoulli-inequality|베르누이 부등식]]에 의해 $2^n = (1 + 1)^n \ge 1 + n$이므로, $c$보다 큰 자연수 $n$에서는 이 부등식이 깨집니다. 앞에 곱한 상수는 지워지지만 지수에 곱한 상수는 지워지지 않습니다. 그래서 $f \in \Theta(g)$에서 $2^{f(n)} \in \Theta(2^{g(n)})$을 끌어낼 수 없습니다.
:::

:::counterexample[(3)에서 $g$의 값이 $0$인 곳]
모든 자연수 $n$에서 $f(n) = 1$이고, $g(1) = 0$, $n \ge 2$에서 $g(n) = 1$이라 합시다. $c = 1$, $n_0 = 2$로 $f \in O(g)$이지만, $n = 1$에서 $1 \le C \cdot 0$인 $C$는 없습니다. (3)에는 $g(n) > 0$이라는 가정이 필요합니다.
:::

## 역사와 맥락

Morin 의 책은 정수론 학자 Paul Bachmann 이 일찍이 1894년에 큰 $O$ 표기를 썼다고 적고 있습니다.

## 확인 질문

:::check[값이 늘 $0$인 함수를 $0$으로 쓸 때, $O(0)$에는 어떤 함수가 속합니까?]
큰 $n$에서 값이 $0$인 함수들입니다. $f \in O(0)$이면 큰 $n$에서 $f(n) \le c \cdot 0 = 0$이고, $f$는 결국 음이 아니므로 더 큰 $n$에서는 $f(n) \ge 0$이기도 합니다. 그래서 큰 $n$에서 $f(n) = 0$입니다. 거꾸로 그런 함수는 $c = 1$로 조건을 만족합니다.
:::

:::check[$5000n \in O\bigl(\tfrac{1}{100} n^2\bigr)$입니까? 조건을 만족하는 상수를 하나 찾아보세요.]
그렇습니다. $5000n \le c \cdot \tfrac{1}{100} n^2$은 $n \ge 1$에서 $500000 \le cn$과 같습니다. $c = 500000$, $n_0 = 1$이면 되고, $c = 1$, $n_0 = 500000$이어도 됩니다.
:::
