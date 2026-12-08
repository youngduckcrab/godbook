---
title: 유한 연분수
title_en: Finite Continued Fraction
aliases: [연분수, 단순 연분수, 유한 단순 연분수, 연분수의 값, continued fraction, finite continued fraction, simple continued fraction]
kind: definition
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 실수 a₀, a₁, …, aₙ(1 ≤ k ≤ n 에서 aₖ > 0)의 유한 연분수의 값 [a₀; a₁, …, aₙ] 을 뒤에서부터 uₙ = aₙ, uₖ = aₖ + 1/uₖ₊₁ 로 재귀 정리로 정의한다. 뒤쪽 항을 그 값으로 바꾸는 식, 마지막 두 항을 합치는 식, 두 연분수를 이어 붙이는 식, 첫 항에 더하기와 역수, 값의 크기(a₀ < 값 ≤ a₀ + 1), 단순 연분수의 바닥과 정수 판정을 함께 진술한다.
requires: [function, recursion-theorem, mathematical-induction, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, floor-function]
sources:
  - ref: stein-elementary-number-theory
    loc: 5.1절 The Definition (pp.94–95); 5.2절 Finite Continued Fractions, Definition 5.2.1, Definition 5.2.2 (p.95)와 그 뒤의 항등식 (p.96); 5.8절 Exercises, 연습문제 5.2 (p.121)
    checked: original
    note: "출처 5.1절은 연분수를 a0 + 1/(a1 + 1/(a2 + ⋯)) 꼴의 '식'(expression)이라 하고, a_i 는 실수이며 i ≥ 1 에서 a_i > 0 이라고 가정하며, [a0, a1, a2, …] 로 쓴다(쌍반점이 없다). Definition 5.2.1 은 유한 연분수를 같은 꼴의 식으로, Definition 5.2.2 는 단순 연분수를 a_i 가 모두 정수인 연분수로 정의한다. 값을 재귀로 정의하지는 않는다. 이 항목은 값을 재귀 정리로 정의하고 안쪽 값이 0 이 아님을 함께 보인다. p.96 의 항등식 [a0, …, an] = [a0, …, a_{n−2}, a_{n−1} + 1/an] = a0 + 1/[a1, …, an] = [a0, [a1, …, an]] 는 (3)의 (ii), (2), (3)의 (i)(k = 1)에 해당한다. 같은 쪽의 [a0] = a0, [a0, a1] = a0 + 1/a1 은 (1)의 끝 문장과 같다. 5.8절 연습문제 5.2(p.121)가 드는 2 = [1, 1] = [2] 와 1/3 = [0, 3] = [0, 2, 1] 은 (3)의 (iii)의 두 경우(n = 1 과 n = 2)이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 连分数 절과 简单连分数 소절, continued-fraction.md:10–70; 각주 one-representation, continued-fraction.md:1894"
    checked: original
    note: "출처는 유한 연분수 [a_0,a_1,…,a_n] 을 전개식의 값으로 두고, 그 전개식이 뜻을 가질 때에만 연분수가 뜻을 가진다고 적는다(21행). 첫 쉼표를 쌍반점으로 쓰는 문헌이 있다고 적는다(24행). 단순 연분수를 a_0 이 정수이고 a_1, a_2, … 가 양의 정수인 연분수로 정의하고 a_0 을 정수 부분(整数部分)이라 부른다(42행). 성질로 정수 k 에서 x + k = [a_0 + k, a_1, …] 와, x > 1 이면 a_0 > 0 이고 x⁻¹ = [0, a_0, a_1, …] 를 적는다(51–52행). 이것들은 (4)(이 항목은 실수 c 에서)와 (2)의 역수 식에 해당한다. 54–58행은 유리수의 두 표현이 마지막 항이 1 인지만 다르다고 적으며, 그 식 [a_0, …, a_n] = [a_0, …, a_n − 1, 1] 은 (3)의 (iii)을 거꾸로 읽은 것이다. 예 5/3 = [1,1,1,1] = [1,1,2] 를 들며(62–70행), 확인 질문 '$[0; 1, 1, 1]$의 값은?' 은 이 예의 두 연분수에서 첫 항을 1 줄인 [0; 1, 1, 1] = [0; 1, 2] 를 계산하는 것으로 같은 발상이다. 각주(1894행)는 1 = [1] = [0,1] 을 적으며, 이것은 (3)의 (iii)과 (6)의 (i)의 n = 1, a_1 = 1 인 경우이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산, $-a$, $a^{-1}$, $a/b$는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이며, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다. $0$ 이상인 정수 $n$에 대하여 **실수의 유한 열** $a_0, a_1, \dots, a_n$은 집합 $\{k \in \mathbb{Z} : 0 \le k \le n\}$에서 $\mathbb{R}$로의 함수이고, $k$에서의 값을 $a_k$로 쓴다.

**정의.** $n$을 $0$ 이상인 정수, $a_0, a_1, \dots, a_n$을 실수의 유한 열이라 하고, $1 \le k \le n$인 모든 정수 $k$에서 $a_k > 0$이라 하자($n = 0$이면 이 조건은 없다). [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $g : \mathbb{N} \times \mathbb{R} \to \mathbb{R}$를 $j \le n$이고 $s \ne 0$이면 $g(j, s) = a_{n-j} + s^{-1}$, 그 밖에는 $g(j, s) = s$로 정하고, 재귀 정리에 의해 $x(1) = a_n$이고 모든 자연수 $j$에서 $x(j+1) = g(j, x(j))$인 함수 $x : \mathbb{N} \to \mathbb{R}$를 얻는다. $0 \le k \le n$인 정수 $k$에 대하여 $u_k = x(n - k + 1)$로 둔다($u_k$는 이 항목 안에서만 쓰는 이름이다). 실수 $u_0$을 $a_0, a_1, \dots, a_n$의 **유한 연분수**(finite continued fraction)의 **값**(value)이라 하고
$$
[a_0; a_1, \dots, a_n]
$$
로 쓴다. $n = 0$이면 $[a_0;]$로 쓴다. 열 $a_0, a_1, \dots, a_n$ 자체를 **유한 연분수**라 하고 "유한 연분수 $[a_0; a_1, \dots, a_n]$"이라고도 부르며, $a_k$를 그 $k$번째 **항**(term)이라 한다(항은 $a_0$부터 $a_n$까지 $n + 1$개이다). 두 유한 연분수가 같은 것은 정확히 $n$이 같고 모든 $k$에서 $k$번째 항이 같을 때이다. $a_0$이 정수이고 $1 \le k \le n$인 모든 $k$에서 $a_k$가 자연수인 유한 연분수를 **유한 단순 연분수**(finite simple continued fraction)라 한다.

다음이 성립한다. 아래에서 $a_0, \dots, a_n$은 위의 조건을 만족하는 유한 연분수이고 $x = [a_0; a_1, \dots, a_n]$이다.

1. (값의 특징) $u_n = a_n$이다. $0 \le k \le n - 1$인 모든 $k$에서 $u_{k+1} \ne 0$이고 $u_k = a_k + \dfrac{1}{u_{k+1}}$이다. $1 \le k \le n$인 모든 $k$에서 $u_k > 0$이고, $a_0 > 0$이면 $x = u_0 > 0$이다. 거꾸로 실수 $s_0, s_1, \dots, s_n$이 $s_n = a_n$을 만족하고 $0 \le k \le n - 1$인 모든 $k$에서 $s_{k+1} \ne 0$, $s_k = a_k + \dfrac{1}{s_{k+1}}$을 만족하면 모든 $k$에서 $s_k = u_k$이고, 특히 $s_0 = x$이다. 따라서 $[a_0;] = a_0$이고 $[a_0; a_1] = a_0 + \dfrac{1}{a_1}$이다.
2. (뒤쪽 항의 연분수와 역수) $0 \le k \le n$이면 $a_k, a_{k+1}, \dots, a_n$(번호를 $0$부터 다시 매긴 열)도 유한 연분수이고 $[a_k; a_{k+1}, \dots, a_n] = u_k$이다. 특히 $1 \le k \le n$이면 $[a_k; a_{k+1}, \dots, a_n] > 0$이고, $n \ge 1$이면
   $$
   \begin{aligned}
   &[a_0; a_1, \dots, a_n] \\
   &\quad = a_0 + \frac{1}{[a_1; a_2, \dots, a_n]}
   \end{aligned}
   $$
   이다. $a_0 > 0$이면 $0, a_0, a_1, \dots, a_n$도 유한 연분수이고 $[0; a_0, a_1, \dots, a_n] = \dfrac{1}{x}$이다.
3. (뒤쪽을 값으로 바꾸기)
   - (i) $1 \le k \le n$이면 $a_0, \dots, a_{k-1}, [a_k; \dots, a_n]$은 항이 $k + 1$개인 유한 연분수이고
     $$
     \begin{aligned}
     x = \bigl[&a_0; a_1, \dots, a_{k-1}, \\
     &[a_k; a_{k+1}, \dots, a_n]\bigr]
     \end{aligned}
     $$
     이다.
   - (ii) (마지막에 실수를 붙이기) $t$가 양의 실수이면 $a_0, \dots, a_n, t$는 유한 연분수이다. $n \ge 1$이면 $a_0, \dots, a_{n-1}, a_n + \dfrac{1}{t}$도 유한 연분수이고
     $$
     \begin{aligned}
     &[a_0; a_1, \dots, a_n, t] \\
     &\quad = \Bigl[a_0; a_1, \dots, a_{n-1}, \\
     &\qquad\quad a_n + \frac{1}{t}\Bigr]
     \end{aligned}
     $$
     이다. $n = 0$이면 $[a_0; t] = \bigl[a_0 + \tfrac{1}{t};\bigr] = a_0 + \dfrac{1}{t}$이다.
   - (iii) (마지막 항이 $1$) $n \ge 2$이고 $a_n = 1$이면 $x = [a_0; a_1, \dots, a_{n-2}, a_{n-1} + 1]$이다. $n = 1$이고 $a_1 = 1$이면 $x = [a_0 + 1;] = a_0 + 1$이다.
   - (iv) (이어 붙이기) $b_0, b_1, \dots, b_m$이 유한 연분수이고 $b_0 > 0$이면, 열 $a_0, \dots, a_n, b_0, \dots, b_m$은 항이 $n + m + 2$개인 유한 연분수이고
     $$
     \begin{aligned}
     &[a_0; a_1, \dots, a_n, b_0, \dots, b_m] \\
     &\quad = \bigl[a_0; a_1, \dots, a_n, \\
     &\qquad\quad [b_0; b_1, \dots, b_m]\bigr]
     \end{aligned}
     $$
     이다.
4. (첫 항에 더하기) 실수 $c$에 대하여 $a_0 + c, a_1, \dots, a_n$도 유한 연분수이고 $[a_0 + c; a_1, \dots, a_n] = x + c$이다.
5. (값의 크기)
   - (i) $n \ge 1$이면 $a_0 < x$이다.
   - (ii) $n \ge 1$이고 $1 \le k \le n$인 모든 $k$에서 $a_k \ge 1$이면 $x \le a_0 + 1$이고, 등호가 성립하는 것은 정확히 $n = 1$이고 $a_1 = 1$일 때이다. 따라서 이때 $n \ge 2$이거나 $a_1 \ne 1$이면 $a_0 < x < a_0 + 1$이다.
6. (단순 연분수의 바닥) $a_0, \dots, a_n$이 유한 단순 연분수라 하자.
   - (i) $n = 1$이고 $a_1 = 1$이면 $x = a_0 + 1$이다. 그 밖의 경우에는 $\lfloor x \rfloor = a_0$이다. 또 $n \ge 1$이고 "$n = 1$이고 $a_1 = 1$"이 아니면 $a_0 < x < a_0 + 1$이고 $x$는 정수가 아니다.
   - (ii) $n = 0$이거나 $a_n \ge 2$이면 $\lfloor x \rfloor = a_0$이고, $x$가 정수인 것은 정확히 $n = 0$일 때이다.
:::

:::english
Arithmetic of real numbers, $-a$, $a^{-1}$ and $a/b$ are as in the entry on the arithmetic of real numbers, the order is as in the entries on the order axioms and the order properties of real numbers, and $\lfloor x \rfloor$ is the floor function. $\mathbb{N}$ is the set of positive integers. For an integer $n \ge 0$, a **finite list of real numbers** $a_0, a_1, \dots, a_n$ is a function from $\{k \in \mathbb{Z} : 0 \le k \le n\}$ to $\mathbb{R}$, whose value at $k$ is written $a_k$.

**Definition.** Let $n$ be an integer $\ge 0$ and $a_0, a_1, \dots, a_n$ a finite list of real numbers with $a_k > 0$ for every integer $k$ with $1 \le k \le n$ (no condition if $n = 0$). By (1) of the recursion theorem, define $g : \mathbb{N} \times \mathbb{R} \to \mathbb{R}$ by $g(j, s) = a_{n-j} + s^{-1}$ if $j \le n$ and $s \ne 0$, and $g(j, s) = s$ otherwise. By the recursion theorem there is a function $x : \mathbb{N} \to \mathbb{R}$ with $x(1) = a_n$ and $x(j+1) = g(j, x(j))$ for every natural number $j$. For integers $0 \le k \le n$ put $u_k = x(n - k + 1)$ (a name used only in this entry). The real number $u_0$ is called the **value** of the **finite continued fraction** of $a_0, a_1, \dots, a_n$ and is written $[a_0; a_1, \dots, a_n]$; if $n = 0$ it is written $[a_0;]$. The list $a_0, a_1, \dots, a_n$ itself is called a **finite continued fraction**, also "the finite continued fraction $[a_0; a_1, \dots, a_n]$", and $a_k$ is its $k$th **term** (there are $n + 1$ terms, $a_0$ through $a_n$). Two finite continued fractions are the same exactly when they have the same $n$ and the same $k$th term for every $k$. A finite continued fraction with $a_0$ an integer and $a_k$ a natural number for all $1 \le k \le n$ is called a **finite simple continued fraction**.

The following hold. Below, $a_0, \dots, a_n$ is a finite continued fraction as above and $x = [a_0; a_1, \dots, a_n]$.

1. (Characterization of the value) $u_n = a_n$. For every $0 \le k \le n - 1$, $u_{k+1} \ne 0$ and $u_k = a_k + 1/u_{k+1}$. For every $1 \le k \le n$, $u_k > 0$, and if $a_0 > 0$ then $x = u_0 > 0$. Conversely, if real numbers $s_0, s_1, \dots, s_n$ satisfy $s_n = a_n$ and, for every $0 \le k \le n - 1$, $s_{k+1} \ne 0$ and $s_k = a_k + 1/s_{k+1}$, then $s_k = u_k$ for every $k$; in particular $s_0 = x$. Hence $[a_0;] = a_0$ and $[a_0; a_1] = a_0 + 1/a_1$.
2. (Tails and reciprocals) If $0 \le k \le n$, then $a_k, a_{k+1}, \dots, a_n$ (renumbered from $0$) is a finite continued fraction and $[a_k; a_{k+1}, \dots, a_n] = u_k$. In particular $[a_k; a_{k+1}, \dots, a_n] > 0$ for $1 \le k \le n$, and if $n \ge 1$ then $[a_0; a_1, \dots, a_n] = a_0 + 1/[a_1; a_2, \dots, a_n]$. If $a_0 > 0$, then $0, a_0, a_1, \dots, a_n$ is a finite continued fraction and $[0; a_0, a_1, \dots, a_n] = 1/x$.
3. (Replacing the later terms by their value)
   - (i) If $1 \le k \le n$, then $a_0, \dots, a_{k-1}, [a_k; \dots, a_n]$ is a finite continued fraction with $k + 1$ terms and
     $$
     \begin{aligned}
     x = \bigl[&a_0; a_1, \dots, a_{k-1}, \\
     &[a_k; a_{k+1}, \dots, a_n]\bigr].
     \end{aligned}
     $$
   - (ii) (Appending a real number) If $t$ is a positive real number, then $a_0, \dots, a_n, t$ is a finite continued fraction. If $n \ge 1$, then $a_0, \dots, a_{n-1}, a_n + 1/t$ is also a finite continued fraction and $[a_0; a_1, \dots, a_n, t] = [a_0; a_1, \dots, a_{n-1}, a_n + 1/t]$. If $n = 0$, then $[a_0; t] = [a_0 + 1/t;] = a_0 + 1/t$.
   - (iii) (Last term $1$) If $n \ge 2$ and $a_n = 1$, then $x = [a_0; a_1, \dots, a_{n-2}, a_{n-1} + 1]$. If $n = 1$ and $a_1 = 1$, then $x = [a_0 + 1;] = a_0 + 1$.
   - (iv) (Concatenation) If $b_0, b_1, \dots, b_m$ is a finite continued fraction with $b_0 > 0$, then the list $a_0, \dots, a_n, b_0, \dots, b_m$ is a finite continued fraction with $n + m + 2$ terms and $[a_0; a_1, \dots, a_n, b_0, b_1, \dots, b_m] = \bigl[a_0; a_1, \dots, a_n, [b_0; b_1, \dots, b_m]\bigr]$.
4. (Adding to the first term) For a real number $c$, $a_0 + c, a_1, \dots, a_n$ is a finite continued fraction and $[a_0 + c; a_1, \dots, a_n] = x + c$.
5. (Size of the value)
   - (i) If $n \ge 1$, then $a_0 < x$.
   - (ii) If $n \ge 1$ and $a_k \ge 1$ for every $1 \le k \le n$, then $x \le a_0 + 1$, with equality exactly when $n = 1$ and $a_1 = 1$. Hence in this case, if $n \ge 2$ or $a_1 \ne 1$, then $a_0 < x < a_0 + 1$.
6. (Floor of a simple continued fraction) Let $a_0, \dots, a_n$ be a finite simple continued fraction.
   - (i) If $n = 1$ and $a_1 = 1$, then $x = a_0 + 1$. In all other cases $\lfloor x \rfloor = a_0$. Moreover, if $n \ge 1$ and it is not the case that "$n = 1$ and $a_1 = 1$", then $a_0 < x < a_0 + 1$ and $x$ is not an integer.
   - (ii) If $n = 0$ or $a_n \ge 2$, then $\lfloor x \rfloor = a_0$, and $x$ is an integer exactly when $n = 0$.
:::

## 직관

연분수는 수에서 정수 하나를 떼고 남은 것을 뒤집는 일을 되풀이할 때 나오는 꼴입니다. 식으로 쓰면
$$
a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \cfrac{1}{a_3}}}
$$
처럼 분모 안에 분수가 겹겹이 들어갑니다. 이 식의 값을 계산할 때는 맨 안쪽, 곧 마지막 항 $a_n$에서 시작해 "$a_k$에 바로 안쪽 값의 역수를 더한다"를 앞쪽으로 되풀이합니다. 정의의 $u_n = a_n$, $u_k = a_k + 1/u_{k+1}$이 바로 이 계산이고, 재귀 정리는 이 계산을 번호를 거꾸로 세어 $x(1) = u_n$, $x(2) = u_{n-1}$, …로 적은 것입니다.

역수를 취하려면 안쪽 값이 $0$이 아니어야 합니다. 그래서 $a_1, \dots, a_n$을 양수로 둡니다. 그러면 안쪽 값은 모두 양수가 되어(1) 계산이 끝까지 됩니다. 첫 항 $a_0$은 역수를 취하지 않으므로 $0$이나 음수여도 됩니다.

(5)는 항이 둘 이상이고 뒤쪽 항이 모두 $1$ 이상이면 "첫 항 $a_0$에 $1$ 이하의 양수를 더한 것이 값"이라는 말입니다. 그때 안쪽 값 $[a_1; \dots, a_n]$이 $1$ 이상이어서 그 역수는 $1$ 이하입니다. 그 역수가 정확히 $1$이 되는 것은 안쪽 값이 $1$일 때뿐이고, 항이 둘 이상 남아 있으면 안쪽 값은 $a_1 \ge 1$보다 커지므로, $n = 1$, $a_1 = 1$이 유일한 등호의 경우입니다. 단순 연분수에서는 이것이 곧 "첫 항이 바닥이다"(6)가 됩니다. 다만 $[a_0; 1] = a_0 + 1$은 첫 항이 바닥보다 $1$ 작은 예외이고, (3)의 (iii)처럼 항이 둘 이상이고 마지막 항이 $1$이면 그 항을 바로 앞 항에 합쳐 같은 값을 항이 하나 적은 연분수로 쓸 수 있습니다.

## 증명

:::idea
값은 마지막 항에서 앞으로 계산하는 재귀로 정해지고, "같은 뒤쪽 관계를 만족하는 수들은 $u_k$와 같다"는 (1)의 유일성이 나머지 성질을 모두 낳는다. 각 성질에서 새 열에 대해 후보 수들을 적고, 그것이 뒤쪽 관계를 만족함을 보이면 된다.
:::

:::hint
(1)의 $u_k > 0$은 $j = n - k + 1$에 대한 귀납으로, 유일성은 $n - k$에 대한 귀납으로 보인다.
:::

:::hint
(5)의 (ii)에서 등호는 $1/[a_1; \dots, a_n] = 1$, 곧 $[a_1; \dots, a_n] = 1$일 때뿐이다. $n \ge 2$이면 (5)의 (i)을 $a_1, \dots, a_n$에 써서 $[a_1; \dots, a_n] > a_1 \ge 1$이다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이다. 실수의 순서의 성질의 번호는 "순서 (2)의 (ii)"처럼 앞에 "순서"를 붙여 짚고, 바닥 함수의 번호는 "바닥 (1)"처럼 짚으며, 앞에 아무것도 없는 번호는 이 항목의 번호이다. 귀납은 [[mathematical-induction|수학적 귀납법]]의 것이다.

**정의가 올바른 까닭.** $g(j, s)$는 $j \le n$이고 $s \ne 0$이면 식 $a_{n-j} + s^{-1}$로($n - j \ge 0$이므로 $a_{n-j}$가 있다), 그 밖에는 $s$로 정해진 실수이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $g$는 함수 $\mathbb{N} \times \mathbb{R} \to \mathbb{R}$이고, 재귀 정리에 의해 $x$가 하나로 정해진다. $0 \le k \le n$이면 $n - k + 1$은 자연수이므로 $u_k$가 정해진다.

**(1)** $u_n = x(1) = a_n$이다. 먼저 $1 \le j \le n$인 모든 정수 $j$에서 $x(j) > 0$임을 $j$에 대한 귀납으로 보인다. $j = 1$이면($n \ge 1$이므로) $x(1) = a_n > 0$이다. $1 \le j$, $j + 1 \le n$이고 $x(j) > 0$이라 하자. 그러면 $x(j) \ne 0$이고 $j \le n$이므로 $x(j+1) = g(j, x(j)) = a_{n-j} + x(j)^{-1}$이다. $n - j \ge 1$이므로 $a_{n-j} > 0$이고, 순서 (6)의 (i)에 의해 $x(j)^{-1} > 0$이므로, 순서 (2)의 (iv)에 의해 $0 = 0 + 0 < a_{n-j} + x(j)^{-1} = x(j+1)$이다.

$1 \le k \le n$이면 $j = n - k + 1$은 $1 \le j \le n$을 만족하므로 $u_k = x(j) > 0$이다. $0 \le k \le n - 1$이면 $j = n - k$는 $1 \le j \le n$을 만족하고 $x(j) = u_{k+1} > 0$이므로 $u_{k+1} \ne 0$이며
$$
\begin{aligned}
u_k &= x(j + 1) = g(j, x(j)) \\
&= a_k + \frac{1}{u_{k+1}}
\end{aligned}
$$
이다($n - j = k$). $a_0 > 0$이면, $n = 0$일 때 $u_0 = a_0 > 0$이고, $n \ge 1$일 때 $u_1 > 0$이므로 위와 같이 $u_0 = a_0 + u_1^{-1} > 0$이다.

거꾸로 $s_0, \dots, s_n$이 그 관계를 만족한다고 하자. $0 \le i \le n$인 정수 $i$에 대하여 "$s_{n-i} = u_{n-i}$"를 $i$에 대한 귀납으로 보인다. $i = 0$이면 $s_n = a_n = u_n$이다. $i + 1 \le n$이고 $s_{n-i} = u_{n-i}$이면, $k = n - i - 1$은 $0 \le k \le n - 1$을 만족하므로 $s_k = a_k + s_{k+1}^{-1} = a_k + u_{k+1}^{-1} = u_k$이다. 따라서 모든 $k$에서 $s_k = u_k$이다.

$n = 0$이면 $x = u_0 = a_0$이고, $n = 1$이면 $u_1 = a_1$이므로 $x = u_0 = a_0 + a_1^{-1}$이다.

**(2)** $0 \le k \le n$이라 하고 $0 \le i \le n - k$에서 $b_i = a_{k+i}$로 둔다. $1 \le i$이면 $k + i \ge 1$이므로 $b_i > 0$이고, $b_0, \dots, b_{n-k}$는 유한 연분수이다. $s_i = u_{k+i}$로 두면 $s_{n-k} = u_n = a_n = b_{n-k}$이고, $0 \le i \le n - k - 1$이면 (1)에 의해 $s_{i+1} = u_{k+i+1} \ne 0$이며 $s_i = a_{k+i} + u_{k+i+1}^{-1} = b_i + s_{i+1}^{-1}$이다. (1)의 유일성을 $b$에 쓰면 $[b_0; \dots, b_{n-k}] = s_0 = u_k$이다. $1 \le k \le n$이면 (1)에 의해 이 값은 양수이다. $n \ge 1$이면 (1)의 $u_0 = a_0 + u_1^{-1}$에 $u_1 = [a_1; \dots, a_n]$을 넣는다.

$a_0 > 0$이라 하자. $0, a_0, \dots, a_n$은 항이 $n + 2$개이고 번호 $1$ 이상의 항이 $a_0, \dots, a_n$으로 모두 양수이므로 유한 연분수이다. 방금 보인 식을 이 열에 쓰면($n + 1 \ge 1$) $[0; a_0, \dots, a_n] = 0 + [a_0; \dots, a_n]^{-1} = x^{-1}$이다.

**(3)** (i) $1 \le k \le n$이라 하자. 열 $b_0, \dots, b_k$를 $i \le k - 1$에서 $b_i = a_i$, $b_k = u_k$로 둔다. $1 \le i \le k - 1$이면 $b_i = a_i > 0$이고 (1)에 의해 $b_k = u_k > 0$이므로 유한 연분수이다. $s_i = u_i$($0 \le i \le k$)로 두면 $s_k = u_k = b_k$이고 $0 \le i \le k - 1$에서 $s_{i+1} \ne 0$, $s_i = a_i + s_{i+1}^{-1} = b_i + s_{i+1}^{-1}$이다. (1)의 유일성에 의해 $[b_0; \dots, b_k] = u_0 = x$이고, (2)에 의해 $b_k = u_k = [a_k; \dots, a_n]$이다.

(ii) $t > 0$이면 열 $a_0, \dots, a_n, t$는 번호 $1$ 이상의 항이 모두 양수이므로 유한 연분수이다. $n = 0$이면 (1)의 끝 문장에 의해 $[a_0; t] = a_0 + t^{-1} = [a_0 + t^{-1};]$이다. $n \ge 1$이면 (i)을 이 열(항이 $n + 2$개)과 $k = n$에 쓰면
$$
[a_0; \dots, a_n, t] = \bigl[a_0; \dots, a_{n-1}, [a_n; t]\bigr]
$$
이고, 오른쪽은 (i)에 의해 유한 연분수의 값이며, (1)에 의해 $[a_n; t] = a_n + t^{-1}$이다.

(iii) $n \ge 1$이고 $a_n = 1$이라 하자. 열 $a_0, \dots, a_{n-1}$(항이 $n$개)은 유한 연분수이고, 이것에 (ii)를 $t = 1$로 쓴다. $1^{-1} = 1$((K4)와 (K8)의 (iii))이므로 $n - 1 \ge 1$이면 $[a_0; \dots, a_{n-1}, 1] = [a_0; \dots, a_{n-2}, a_{n-1} + 1]$이고, $n - 1 = 0$이면 $[a_0; 1] = [a_0 + 1;] = a_0 + 1$이다.

(iv) 이어 붙인 열을 $c_0, \dots, c_{n+m+1}$이라 하자($i \le n$에서 $c_i = a_i$, $0 \le i \le m$에서 $c_{n+1+i} = b_i$). 번호 $1$ 이상의 항은 $a_1, \dots, a_n$, $b_0 > 0$, $b_1, \dots, b_m$이므로 모두 양수이고, 이 열은 유한 연분수이다. (i)을 이 열과 $k = n + 1$($1 \le n + 1 \le n + m + 1$)에 쓰면 뒤쪽 열 $c_{n+1}, \dots, c_{n+m+1}$은 $b_0, \dots, b_m$이므로 원하는 식을 얻는다.

**(4)** $b_0 = a_0 + c$, $1 \le i \le n$에서 $b_i = a_i$로 두면 번호 $1$ 이상의 항은 그대로이므로 유한 연분수이다. $s_0 = u_0 + c$, $1 \le i \le n$에서 $s_i = u_i$로 둔다. $n = 0$이면 $s_0 = a_0 + c = b_0$이다. $n \ge 1$이면 $s_n = u_n = b_n$이고, $1 \le i \le n - 1$에서 $s_i = b_i + s_{i+1}^{-1}$이며, (K1), (K2)에 의해 $s_0 = (a_0 + u_1^{-1}) + c = (a_0 + c) + s_1^{-1}$이다. (1)의 유일성에 의해 $[b_0; \dots, b_n] = s_0 = x + c$이다.

**(5)** (i) $n \ge 1$이면 $u_1 > 0$이므로 순서 (6)의 (i)에 의해 $0 < u_1^{-1}$이고, 순서 (2)의 (ii)에 의해 $a_0 = a_0 + 0 < a_0 + u_1^{-1} = x$이다.

(ii) $u_1 = [a_1; \dots, a_n]$이다((2)). $n = 1$이면 $u_1 = a_1 \ge 1$이다. $n \ge 2$이면 열 $a_1, \dots, a_n$은 항이 $n \ge 2$개인 유한 연분수이므로 (i)을 그 열에 써서 $u_1 > a_1 \ge 1$이다. 어느 경우든 $1 \le u_1$이다. $1 = u_1$이면 $u_1^{-1} = 1$이고, $1 < u_1$이면 순서 (6)의 (ii)에 의해 $u_1^{-1} < 1^{-1} = 1$이다. 따라서 $u_1^{-1} \le 1$이고 순서 (2)의 (ii)에 의해 $x = a_0 + u_1^{-1} \le a_0 + 1$이며, 등호는 정확히 $u_1^{-1} = 1$일 때, 곧 ((K8)의 (iii)에 의해) $u_1 = 1$일 때이다. $n \ge 2$이면 $u_1 > 1$이므로 등호가 아니다. $n = 1$이면 $u_1 = a_1$이므로 등호는 정확히 $a_1 = 1$일 때이다. 마지막 문장은 이것과 (i)을 합친 것이다.

**(6)** 자연수는 $1$ 이상인 정수이므로((Z1)과 순서 (10)) $1 \le k \le n$에서 $a_k \ge 1$이다.

(i) $n = 1$, $a_1 = 1$이면 (1)에 의해 $x = a_0 + 1$이다. $n = 0$이면 $x = a_0$은 정수이고 바닥 (3)에 의해 $\lfloor x \rfloor = a_0$이다. 남은 경우는 $n \ge 1$이고 "$n = 1$이고 $a_1 = 1$"이 아닌 경우, 곧 $n \ge 2$이거나 $a_1 \ne 1$인 경우이고, 이때 (5)의 (ii)에 의해 $a_0 < x < a_0 + 1$이다. 정수 $a_0$이 $a_0 \le x < a_0 + 1$을 만족하므로 바닥 (1)의 유일성에 의해 $\lfloor x \rfloor = a_0$이고, $\lfloor x \rfloor = a_0 < x$이므로 $\lfloor x \rfloor \ne x$이며 바닥 (3)에 의해 $x$는 정수가 아니다.

(ii) $n \ge 1$이고 $a_n \ge 2$이면, $n = 1$일 때 $a_1 = a_n \ge 2$이므로 $a_1 \ne 1$이다. 따라서 $n = 0$이거나 $a_n \ge 2$이면 (i)의 "$n = 1$이고 $a_1 = 1$"인 경우가 아니므로 $\lfloor x \rfloor = a_0$이다. $n = 0$이면 $x = a_0$은 정수이고, $n \ge 1$이면 (i)에 의해 $x$는 정수가 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[$[2; 3, 1, 4]$의 값]
$[2; 3, 1, 4]$의 값을 마지막 항부터 계산합니다.
$$
\begin{aligned}
u_3 &= 4, \\
u_2 &= 1 + \tfrac{1}{4} = \tfrac{5}{4}, \\
u_1 &= 3 + \tfrac{4}{5} = \tfrac{19}{5}, \\
u_0 &= 2 + \tfrac{5}{19} = \tfrac{43}{19}.
\end{aligned}
$$
따라서 $[2; 3, 1, 4] = \dfrac{43}{19}$이고, (2)에 의해 $[3; 1, 4] = \dfrac{19}{5}$, $[1; 4] = \dfrac{5}{4}$입니다. 마지막 항이 $4 \ge 2$인 유한 단순 연분수이므로 (6)의 (ii)에 의해 $\left\lfloor \dfrac{43}{19} \right\rfloor = 2$이고 $\dfrac{43}{19}$은 정수가 아닙니다. 실제로 $2 \cdot 19 = 38 \le 43 < 57 = 3 \cdot 19$이므로 $2 \le \dfrac{43}{19} < 3$입니다.

(3)의 (ii)로 마지막 두 항을 합치면 $[2; 3, 1, 4] = \bigl[2; 3, \tfrac{5}{4}\bigr]$이고, 이 연분수는 항이 셋이지만 단순 연분수가 아닙니다.
:::

:::example[첫 항이 음수인 $[-3; 2, 5]$]
첫 항은 음수여도 됩니다. $[-3; 2, 5]$를 계산하면 $u_2 = 5$, $u_1 = 2 + \tfrac{1}{5} = \tfrac{11}{5}$, $u_0 = -3 + \tfrac{5}{11} = -\tfrac{28}{11}$입니다. (6)의 (ii)에 의해 $\left\lfloor -\dfrac{28}{11} \right\rfloor = -3$이고, 실제로 $-33 \le -28 < -22$의 각 변을 $11$로 나누면 $-3 \le -\dfrac{28}{11} < -2$입니다. (4)로 첫 항에 $3$을 더하면 $[0; 2, 5] = -\dfrac{28}{11} + 3 = \dfrac{5}{11}$이고, (2)의 역수 식에 의해 $[2; 5] = \dfrac{11}{5}$의 역수와 같습니다.
:::

:::counterexample[둘째 항이 음수인 열 $1, -\tfrac{1}{2}, 2$]
둘째 항 이후가 양수라는 조건이 없으면 값이 정해지지 않을 수 있습니다. 열 $1, -\tfrac{1}{2}, 2$로 같은 계산을 하면 $u_2 = 2$, $u_1 = -\tfrac{1}{2} + \tfrac{1}{2} = 0$이 되어 $u_0 = 1 + \tfrac{1}{u_1}$의 역수가 없습니다. 이 열은 $a_1 = -\tfrac{1}{2} < 0$이므로 정의의 조건을 만족하지 않고, 이 사이트에서 $[1; -\tfrac{1}{2}, 2]$라는 값은 정의되지 않습니다.
:::

:::counterexample[정수가 아닌 항이 있는 $[0; \tfrac{2}{3}, 3]$]
(6)은 단순 연분수에서만 성립합니다. $[0; \tfrac{2}{3}, 3]$은 항이 모두 정의의 조건을 만족하는 유한 연분수이고 $u_2 = 3$, $u_1 = \tfrac{2}{3} + \tfrac{1}{3} = 1$, $u_0 = 0 + 1 = 1$이므로 값이 정수 $1$입니다. 항이 셋이고 마지막 항이 $3 \ge 2$인데도 값이 정수이며, $\lfloor 1 \rfloor = 1 \ne 0 = a_0$입니다. $a_1 = \tfrac{2}{3}$이 자연수가 아니어서 (6)의 가정이 깨진 것이고, $a_1 \ge 1$이 아니어서 (5)의 (ii)의 가정도 깨져 있습니다.
:::

:::counterexample[둘째 항이 $1$보다 작은 $[0; \tfrac{1}{3}]$]
(5)의 (ii)에는 뒤쪽 항이 $1$ 이상이라는 가정이 필요합니다. $[0; \tfrac{1}{3}] = 0 + 3 = 3$이므로 값이 $a_0 + 1 = 1$보다 큽니다. (5)의 (i)의 $a_0 < x$는 이 경우에도 성립합니다.
:::

## 확인 질문

:::check[$[0; 1, 1, 1]$의 값은?]
$u_3 = 1$, $u_2 = 1 + 1 = 2$, $u_1 = 1 + \tfrac{1}{2} = \tfrac{3}{2}$, $u_0 = 0 + \tfrac{2}{3} = \tfrac{2}{3}$이므로 $[0; 1, 1, 1] = \dfrac{2}{3}$입니다. 마지막 항이 $1$이므로 (3)의 (iii)에 의해 $[0; 1, 2]$와 값이 같고, 실제로 $[0; 1, 2] = 0 + \dfrac{1}{1 + 1/2} = \dfrac{2}{3}$입니다.
:::

:::check[$[-2; a_1] = -\tfrac{5}{3}$인 양의 실수 $a_1$은?]
(1)에 의해 $[-2; a_1] = -2 + \dfrac{1}{a_1}$이므로 $\dfrac{1}{a_1} = -\dfrac{5}{3} + 2 = \dfrac{1}{3}$이고 $a_1 = 3$입니다. 이때 $[-2; 3]$은 마지막 항이 $3 \ge 2$인 단순 연분수이므로 (6)의 (ii)에 의해 $\left\lfloor -\dfrac{5}{3} \right\rfloor = -2$입니다.
:::
