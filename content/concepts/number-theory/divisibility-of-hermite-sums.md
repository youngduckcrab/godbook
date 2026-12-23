---
title: 에르미트 합의 나누어떨어짐
title_en: Divisibility of Hermite Sums
aliases: [근의 중복도와 에르미트 합, 에르미트 합의 계승 인수, divisibility of Hermite sums]
kind: lemma
field: number-theory
msc: ["11J81", "11R04"]
level: undergrad
summary: 복소수체의 부분환 A 가 1 을 갖고 g(X + β) 의 계수가 A 에 속하면, (X − β)^m·g 의 β 에서의 에르미트 합은 m!·(g(β) + (m + 1)·w) 이고 w 는 A 의 원소이다. 일차식 lX − lβ 의 거듭제곱을 곱한 꼴과, A 가 대수적 정수 전체의 환이거나 정수의 환일 때를 함께 적는다.
requires: [hermite-sum, ring, subring, subgroup, ring-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, evaluation-homomorphism, binomial-coefficient, polynomials-and-polynomial-functions, factorial-from-zero, complex-field, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "2절 π is a transcendental number, Theorem 2.1 의 증명, 식 (2.3), (2.4) (p.10); 3절 Lindemann-Weierstrass Theorem, Theorem 3.1 의 증명, 식 (3.5)–(3.9) (p.13)"
    checked: original
    note: "출처는 (p − 1)! 로 나눈 다항식의 h번째 도함수를 점마다 적는다. 식 (2.3)은 p중근에서 h < p 이면 0, h ≥ p 이면 p 의 배수, 식 (2.4)는 0 에서 h = p − 1 일 때 c^{p−1}[H(0)]^p 이고 h ≥ p 이면 p 의 배수라는 것이다. (3.7)–(3.9)는 β_i 와 β_j 에서 같은 것을 적고, 근거로 'By a careful use of Leibniz's differentiation rule for products of functions' 라고만 한다. 이 항목은 도함수를 하나씩 보지 않고 f(X + β) 의 계수로 한꺼번에 계산하며, p 가 소수일 필요가 없는 꼴로 m 에 대하여 진술한다."
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.2.2소절 Main construction, Lemma 3 (p.3), 2.2.3소절 Main lemma, 식 (5) 뒤의 계산 (p.3–4)"
    checked: original
    note: "출처의 Lemma 3 은 T 의 계수가 정수이면 F_p = X^{p−1}T^p 의 p번째부터의 도함수의 합의 계수가 p! 로 나누어떨어진다는 것이고, p.4 는 α_i 에서는 p번째 앞의 도함수가 0 이고 0 에서는 (p − 1)번째 도함수의 값이 (p − 1)!T(0)^p 이라고 적는다. 이 항목의 (1)에서 m = p 와 m = p − 1 인 경우에 해당한다."
  - ref: afp-transcendental-numbers
    loc: "poly_higher_pderiv_aux1, poly_higher_pderiv_aux2, poly_higher_pderiv_aux3 (E_Transcendental.thy:201–271); fact_alg_dvd_poly_higher_pderiv (Algebraic_Integer_Divisibility.thy:198–219); 단계의 설명 (Hermite_Lindemann.thy:298–304)"
    checked: original
    note: "형식 증명은 (X − c)^n p 의 k번째 도함수의 c 에서의 값이 k < n 이면 0, k = n 이면 n!·p(c), k ≥ n 이면 n! 의 배수임을 귀납법으로 보이고, 계수가 대수적 정수일 때의 나누어떨어짐을 따로 둔다."
  - ref: milla-transcendence-of-pi
    loc: "2장 The Transcendence of π, Theorem 2.2 의 증명 Step 5 (p.7), Step 6 (p.8)"
    checked: original
    note: "출처는 f_k(t + s_j) 를 t 의 거듭제곱으로 펼치고, s_j 가 k + 1 번 겹친 근이므로 t 의 k + 1 제곱부터만 나타난다는 것에서 (k + 1)! 로 나누어떨어짐을 얻는다. 0 에서는 x^k 부터 시작하는 계수로 k! 로 나눈 몫을 k + 1 로 나눈 나머지를 구한다. f(X + β) 의 계수로 계산하는 (1)의 증명과 같은 길이다."
  - ref: klazar-transcendence-of-e
    loc: "1절 Hilbert's proof and how to make it countable (p.1–2)"
    checked: original
    note: "출처는 p_r(x) 와 p_r(x + j) 를 펼쳐 가장 낮은 차수가 각각 r 과 r + 1 임을 적고, B_r = ±a_0(n!)^{r+1}·r! + m_r·(r + 1)! 을 얻는다. (1)에서 m = r 과 m = r + 1 인 경우를 정수 점에 쓴 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
에르미트 합 $\mathsf{H}(f; \beta)$는 [[hermite-sum|에르미트 합]], $\mathbb{C}[X]$와 읽는 약속은 [[polynomial-ring|다항식환]], $g(\beta)$와 $g(X + \beta)$는 [[evaluation-homomorphism|대입 준동형]], $m!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. $q \cdot a$는 [[ring|환]] $\mathbb{C}$의 정수배, 곧 $\iota(q)a$이고, $\iota$는 [[complex-field|복소수체]]의 것이다. 다항식 안의 정수 $l$은 상수 다항식 $\iota(l)$이고, 복소수 $\beta$에 대하여 $l\beta$는 $\iota(l)\beta$이다.

$A$가 $1 \in A$인 $\mathbb{C}$의 [[subring|부분환]]이라 하자. 그러면 모든 정수 $q$에서 $\iota(q) \in A$이다. $\beta \in \mathbb{C}$이고 $g \in \mathbb{C}[X]$이며 $m$은 $0$ 이상인 정수이다. 다음이 성립한다.

1. ($(X - \beta)^m$을 곱한 다항식) $g(X + \beta) \in A[X]$이면 $g(\beta) \in A$이고
   $$
   \begin{aligned}
   &\mathsf{H}((X - \beta)^m g;\, \beta) \\
   &\quad = m! \cdot \bigl(g(\beta) + (m + 1) \cdot w\bigr)
   \end{aligned}
   $$
   인 $w \in A$가 있다. 특히 이 에르미트 합은 $A$의 원소의 $m!$배이다.
2. ($(lX - l\beta)^m$을 곱한 다항식) $l$이 정수이고 $g(X + \beta) \in A[X]$이면
   $$
   \begin{aligned}
   &\mathsf{H}((lX - l\beta)^m g;\, \beta) \\
   &\quad = m! \cdot \bigl(\iota(l)^m g(\beta) \\
   &\qquad\quad + (m + 1) \cdot w\bigr)
   \end{aligned}
   $$
   인 $w \in A$가 있다. 따라서 자연수 $p$에 대하여
   $$
   \begin{aligned}
   &\mathsf{H}((lX - l\beta)^{p-1} g;\, \beta) \\
   &\quad = (p - 1)! \cdot \bigl(\iota(l)^{p-1} g(\beta) \\
   &\qquad\quad + p \cdot w_1\bigr), \\
   &\mathsf{H}((lX - l\beta)^{p} g;\, \beta) \\
   &\quad = (p - 1)! \cdot (p \cdot w_2)
   \end{aligned}
   $$
   인 $w_1, w_2 \in A$가 있다.
3. (가정이 성립하는 $g$)
   - (i) $g \in A[X]$이고 $\beta \in A$이면 $g(X + \beta) \in A[X]$이다.
   - (ii) $l$이 정수이고 $l\beta \in A$라 하자. $n$이 $0$ 이상인 정수, $\gamma_1, \dots, \gamma_n$이 모든 $k$에서 $l\gamma_k \in A$인 복소수의 열, $e_1, \dots, e_n$이 $0$ 이상인 정수의 열이고 $c \in A$이면
     $$
     \begin{aligned}
     g &= c\,(lX - l\gamma_1)^{e_1} \\
     &\qquad \cdots (lX - l\gamma_n)^{e_n}
     \end{aligned}
     $$
     에 대하여 $g(X + \beta) \in A[X]$이고
     $$
     \begin{aligned}
     g(\beta) &= c\,(l\beta - l\gamma_1)^{e_1} \\
     &\qquad \cdots (l\beta - l\gamma_n)^{e_n}
     \end{aligned}
     $$
     이다. $\beta$와 $\gamma_k$ 자신은 $A$에 속하지 않아도 된다.
4. (두 가지 $A$) [[algebraic-integer|대수적 정수]] 전체의 집합과 $\iota(\mathbb{Z}) = \{\iota(q) : q \in \mathbb{Z}\}$는 둘 다 $1$을 갖는 $\mathbb{C}$의 부분환이므로 (1)–(3)의 $A$로 쓸 수 있다.
:::

:::english
The Hermite sum $\mathsf{H}(f; \beta)$ is that of Hermite sums, $\mathbb{C}[X]$ and the reading convention are those of the polynomial ring, $g(\beta)$ and $g(X + \beta)$ are those of the evaluation homomorphism, and $m!$ is the factorial from zero. $q \cdot a$ is the integer multiple in the ring $\mathbb{C}$, that is, $\iota(q)a$, where $\iota$ is that of the field of complex numbers. An integer $l$ inside a polynomial is the constant polynomial $\iota(l)$, and $l\beta$ is $\iota(l)\beta$ for a complex number $\beta$.

Let $A$ be a subring of $\mathbb{C}$ with $1 \in A$. Then $\iota(q) \in A$ for every integer $q$. Let $\beta \in \mathbb{C}$, $g \in \mathbb{C}[X]$ and let $m$ be a nonnegative integer. The following hold.

1. (Polynomials with a factor $(X - \beta)^m$) If $g(X + \beta) \in A[X]$, then $g(\beta) \in A$ and there is $w \in A$ with
   $$
   \begin{aligned}
   &\mathsf{H}((X - \beta)^m g;\, \beta) \\
   &\quad = m! \cdot \bigl(g(\beta) + (m + 1) \cdot w\bigr) .
   \end{aligned}
   $$
   In particular this Hermite sum is $m!$ times an element of $A$.
2. (Polynomials with a factor $(lX - l\beta)^m$) If $l$ is an integer and $g(X + \beta) \in A[X]$, then there is $w \in A$ with
   $$
   \begin{aligned}
   &\mathsf{H}((lX - l\beta)^m g;\, \beta) \\
   &\quad = m! \cdot \bigl(\iota(l)^m g(\beta) \\
   &\qquad\quad + (m + 1) \cdot w\bigr) .
   \end{aligned}
   $$
   Hence for every natural number $p$ there are $w_1, w_2 \in A$ with
   $$
   \begin{aligned}
   &\mathsf{H}((lX - l\beta)^{p-1} g;\, \beta) \\
   &\quad = (p - 1)! \cdot \bigl(\iota(l)^{p-1} g(\beta) \\
   &\qquad\quad + p \cdot w_1\bigr), \\
   &\mathsf{H}((lX - l\beta)^{p} g;\, \beta) \\
   &\quad = (p - 1)! \cdot (p \cdot w_2) .
   \end{aligned}
   $$
3. (Polynomials $g$ satisfying the hypothesis)
   - (i) If $g \in A[X]$ and $\beta \in A$, then $g(X + \beta) \in A[X]$.
   - (ii) Let $l$ be an integer with $l\beta \in A$. Let $n$ be a nonnegative integer, $\gamma_1, \dots, \gamma_n$ a sequence of complex numbers with $l\gamma_k \in A$ for all $k$, $e_1, \dots, e_n$ a sequence of nonnegative integers, and $c \in A$. Then for
     $$
     \begin{aligned}
     g &= c\,(lX - l\gamma_1)^{e_1} \\
     &\qquad \cdots (lX - l\gamma_n)^{e_n}
     \end{aligned}
     $$
     we have $g(X + \beta) \in A[X]$ and
     $$
     \begin{aligned}
     g(\beta) &= c\,(l\beta - l\gamma_1)^{e_1} \\
     &\qquad \cdots (l\beta - l\gamma_n)^{e_n} .
     \end{aligned}
     $$
     The numbers $\beta$ and $\gamma_k$ themselves need not belong to $A$.
4. (Two choices of $A$) The set of all algebraic integers and $\iota(\mathbb{Z}) = \{\iota(q) : q \in \mathbb{Z}\}$ are both subrings of $\mathbb{C}$ containing $1$, so they can be used as $A$ in (1)–(3).
:::

## 직관

$f = (X - \beta)^m g$를 $\beta$만큼 옮기면 $f(X + \beta) = X^m g(X + \beta)$입니다. $m$차보다 낮은 계수는 모두 $0$이므로 에르미트 합에는 $m!$, $(m + 1)!$, $\dots$이 붙은 항만 남습니다. 맨 앞의 항은 $m!\,g(\beta)$이고, 그 뒤의 항은 모두 $(m + 1)!$의 배수입니다. 근이 많이 겹칠수록 에르미트 합은 더 큰 계승으로 나누어떨어집니다.

소수 $p$를 잡고 한 점에서는 $m = p - 1$, 다른 점들에서는 $m = p$가 되도록 $f$를 만들면, $(p - 1)!$로 나눈 뒤 $p$의 배수가 아닐 수 있는 항은 하나뿐입니다. 그 항이 $p$의 배수가 아니면 전체도 $0$이 아닙니다. (2)의 둘째 식 묶음이 그때 쓰는 꼴입니다.

$\beta$가 $A$에 속하지 않아도 어떤 자연수 $l$에서 $l\beta$가 $A$에 속할 수 있습니다. $A = \iota(\mathbb{Z})$이고 $\beta = \iota(1/2)$이면 $l = 2$가 그렇습니다. (3)의 (ii)는 그때 $X - \gamma$ 대신 $lX - l\gamma$를 인수로 쓰면 (2)의 가정이 저절로 성립한다는 것입니다. $lX - l\gamma$를 $\beta$만큼 옮기면 $lX + (l\beta - l\gamma)$가 되어 계수가 모두 $A$에 속합니다.

## 증명

:::idea
$f(X + \beta) = X^m g(X + \beta)$의 계수에 계승을 곱해 더하고, $k \ge m + 1$이면 $k!$이 $(m + 1)!$의 배수라는 것을 쓴다.
:::

:::hint
$m + 1 \le k$이면 $k! = (m + 1)! \cdot q_k$인 자연수 $q_k$가 있다. $q_k = C(k, m + 1)\,(k - m - 1)!$이다.
:::

:::proof
"다항식환의 (n)"은 [[polynomial-ring|다항식환]]의 (n), "대입의 (n)"은 [[evaluation-homomorphism|대입 준동형]]의 (n)이다. 정수배 $q \cdot a$가 $\iota(q)a$라는 것은 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)의 (iv)이다. $1 \in A$이고 $A$는 덧셈군 $(\mathbb{C}, +)$의 [[subgroup|부분군]]이므로([[subring|부분환]]의 (1)) $\iota(q) = q \cdot 1 \in A$이다. $u$를 $u(X + \beta)$로 보내는 함수는 상수 다항식을 그대로 두고 $X$를 $X + \beta$로 보내는 환 준동형이다(대입의 (9)).

**1의 증명.** $a_i = \operatorname{coef}_i(g(X + \beta)) \in A$라 하고, $i > N$이면 $a_i = 0$인 $N \ge 0$을 잡는다. $a_0$은 $g(X + \beta)$의 $0$에서의 값이므로 $a_0 = g(\beta)$이고(대입의 (9)의 (iii)), $g(\beta) \in A$이다. $f = (X - \beta)^m g$로 두면 $(X - \beta)^m$은 $X^m$으로 가므로 $f(X + \beta) = X^m g(X + \beta)$이다. 다항식환의 (4)의 (ii)에 의해 그 $k$차 계수는 $k < m$이면 $0$이고 $k \ge m$이면 $a_{k-m}$이다. 그러므로 에르미트 합의 정의와 [[finite-sums-in-a-ring|환의 유한 합]]의 (2), (4), (6)의 (iv)에 의해
$$
\mathsf{H}(f; \beta) = m! \cdot a_0 + \sum_{k=m+1}^{m+N} k! \cdot a_{k-m}
$$
이다($N = 0$이면 오른쪽 합은 빈 합이다). $k \ge m + 1$이면 다항식과 다항함수의 (7)의 (ii)에 의해 $k! = (m + 1)!\,q_k$이고 $q_k = C(k, m + 1)\,(k - m - 1)!$은 자연수이다([[binomial-coefficient|이항계수]]의 (2), [[factorial-from-zero|0부터의 계승]]의 (3)). $w = \sum_{k=m+1}^{m+N} q_k \cdot a_{k-m}$으로 두면 $A$가 덧셈과 정수배에 닫혀 있으므로 $w \in A$이고(환의 유한 합의 (8)), $(m + 1)! = m!\,(m + 1)$이므로
$$
\begin{aligned}
\mathsf{H}(f; \beta) &= m! \cdot a_0 + (m + 1)! \cdot w \\
&= m! \cdot \bigl(g(\beta) + (m + 1) \cdot w\bigr)
\end{aligned}
$$
이다.

**2의 증명.** $lX - l\beta = \iota(l)(X - \beta)$이므로 $(lX - l\beta)^m g = \iota(l)^m (X - \beta)^m g$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (6)의 (iv)). [[hermite-sum|에르미트 합]]의 (2)와 (1)에 의해 그 에르미트 합은 $m! \cdot \bigl(\iota(l)^m g(\beta) + (m + 1) \cdot \iota(l)^m w'\bigr)$인데 $w' \in A$이므로 $w = \iota(l)^m w' \in A$이다. $m = p - 1$로 두면 첫 등식이다. $m = p$로 두면 에르미트 합은 $p! \cdot w_2 = (p - 1)! \cdot (p \cdot w_2)$이고 $w_2 = \iota(l)^p g(\beta) + (p + 1) \cdot w \in A$이다.

**3의 증명.** (i) $c_k = \operatorname{coef}_k(g) \in A$이면 $g(X + \beta) = \sum_k c_k (X + \beta)^k$이고, $c_k$와 $X + \beta$는 $A[X]$의 원소이며 $A[X]$는 $\mathbb{C}[X]$의 부분환이다(다항식환의 (7)). (ii) $lX - l\gamma_k$를 옮기면 $\iota(l)(X + \beta) - l\gamma_k = \iota(l)X + (l\beta - l\gamma_k)$이고, $\iota(l) \in A$, $l\beta - l\gamma_k \in A$이므로 이것은 $A[X]$의 원소이다. 환 준동형은 곱과 거듭제곱을 지키므로 $g(X + \beta)$는 이런 원소들의 거듭제곱의 곱에 $c$를 곱한 것이고 $A[X]$에 속한다. $g(\beta)$의 식은 대입의 (2)이다.

**4의 증명.** 앞의 것은 [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (2)이다. 뒤의 것은 $1$을 $1$로 보내는 환 준동형 $\iota : \mathbb{Z} \to \mathbb{C}$([[algebraic-integer|대수적 정수]]의 정수를 복소수로 옮기기)의 상이므로 부분환이고([[ring-homomorphism|환 준동형]]의 (3)의 (i)) $1 = \iota(1)$을 갖는다.
:::

## 예시와 반례

:::example[$X^2(X - 1)^3$의 두 에르미트 합]
$f = X^2 (X - 1)^3$, $A = \iota(\mathbb{Z})$로 둡니다. $\beta = 0$에서는 $m = 2$, $g = (X - 1)^3$이고 $g(0) = -1$입니다. $\mathsf{H}(f; 0) = 120 - 72 + 18 - 2 = 64 = 2! \cdot (-1 + 3 \cdot 11)$이므로 (1)의 $w$는 $11$입니다. $\beta = 1$에서는 $m = 3$, $g = X^2$이고 $g(1) = 1$입니다. $\mathsf{H}(f; 1) = 120 + 48 + 6 = 174 = 3! \cdot (1 + 4 \cdot 7)$이므로 $w$는 $7$입니다. $p = 3$으로 보면 앞의 것은 $2! \cdot 32$이고 $32$는 $3$의 배수가 아니며, 뒤의 것은 $2! \cdot (3 \cdot 29)$입니다.
:::

:::example[대수적 정수가 나오는 예]
$\sqrt{2}$는 $\iota(\sqrt{2})$를 뜻합니다. $\beta = \sqrt{2}$, $m = 1$, $g = (X + \sqrt{2})^2$으로 둡니다. $g(X + \sqrt{2}) = X^2 + 4\sqrt{2}\,X + 8$의 계수는 대수적 정수이고 $g(\sqrt{2}) = 8$입니다. $(X - \sqrt{2})g$를 옮기면 $X^3 + 4\sqrt{2}\,X^2 + 8X$이므로 에르미트 합은 $6 + 8\sqrt{2} + 8 = 14 + 8\sqrt{2}$입니다. 이것은 $1! \cdot \bigl(8 + 2 \cdot (3 + 4\sqrt{2})\bigr)$이고 $w = 3 + 4\sqrt{2}$는 대수적 정수입니다.
:::

:::counterexample[$g(X + \beta)$의 계수가 대수적 정수가 아니어서 $w$도 아닌 예]
$\beta = 0$, $m = 1$, $g = \iota(1/2)X$로 둡니다. $Xg = \iota(1/2)X^2$의 $0$에서의 에르미트 합은 $2! \cdot \iota(1/2) = 1$이고 $g(0) = 0$입니다. $1 = 1! \cdot (0 + 2 \cdot w)$이면 $w = \iota(1/2)$인데, 이것은 대수적 정수가 아닙니다([[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)). 이 $g$는 $g(X + 0) \in A[X]$라는 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[$f = (2X - 1)(2X)^2$의 $\iota(1/2)$에서의 에르미트 합에 (2)와 (3)을 쓰려면 무엇을 $l$, $g$, $A$로 두면 되는가?]
$l = 2$, $m = 1$, $g = (2X)^2$, $A = \iota(\mathbb{Z})$입니다. $\beta = \iota(1/2)$은 $A$에 속하지 않지만 $l\beta = 1$은 $A$에 속합니다. $g(\beta) = 1$이므로 에르미트 합은 $1! \cdot (2 \cdot 1 + 2w)$ 꼴입니다. 실제로 $f(X + \beta) = 2X(2X + 1)^2 = 8X^3 + 8X^2 + 2X$이고 에르미트 합은 $48 + 16 + 2 = 66$이어서 $w = 32$입니다.
:::

:::check[(1)에서 $m = 0$이면 어떤 진술이 되는가?]
$g(X + \beta) \in A[X]$이면 $\mathsf{H}(g; \beta) = g(\beta) + w$인 $w \in A$가 있다는 것입니다. $g(\beta) \in A$이므로 $\mathsf{H}(g; \beta) \in A$라는 것과 같은 말이고, 나누어떨어짐에 관한 정보는 없습니다. $m$이 $1$ 이상이어야 $m + 1$로 나눈 나머지를 볼 수 있습니다.
:::
