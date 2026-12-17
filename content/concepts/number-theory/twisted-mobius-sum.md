---
title: 지표를 곱한 뫼비우스 합
title_en: Twisted Möbius Sums
aliases: [M_χ, μ(d)χ(d)/d 의 합, 지표를 곱한 뫼비우스 함수의 합, twisted Möbius sum, Dirichlet-weighted Möbius sum]
kind: theorem
field: number-theory
msc: ["11N13", "11A25"]
level: undergrad
summary: 법 q 의 디리클레 지표 χ 에서 x 까지의 μ(d)χ(d)/d 의 합을 M_χ(x) 로 쓴다. x ≥ 1 이면 d 에 대한 μ(d)χ(d)/d 와 x/d 까지의 χ(m)/m 의 부분합의 곱을 d ≤ x 에서 더한 것은 정확히 1 이다. 주 지표가 아니면 L(1, χ) M_χ(x) 와 1 의 차는 φ(q) 이하이고, 따라서 L(1, χ) ≠ 0 이면 M_χ(x) 의 크기는 (1 + φ(q))/|L(1, χ)| 이하이다.
requires: [real-number-arithmetic, order-properties-of-reals, floor-function, linearity-and-order-of-finite-sums, euler-phi-function, divisor-pairs, sum-over-a-finite-set, complex-field, group-homomorphism, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, sum-over-a-finite-set-in-an-abelian-group, arithmetic-function, mobius-function, dirichlet-character, dirichlet-l-value-at-one, rearranging-sums-over-hyperbola-region]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:413689, dchrmusum2; set.mm:415351, dchrmusum"
    checked: original
    note: "dchrmusum2(set.mm:413689)는 주 지표가 아닌 지표 X 의 χ(n)/n 의 부분합이 극한 T 로 가고 1 이상인 y 에서 그 차가 C/y 이하라는 가정(dchrisumn0.c, .t, .1, 413680–413684) 아래에서, 양의 실수 x 의 함수 Σ_{d=1}^{⌊x⌋} (X(d)μ(d)/d)·T 가 O(1) 이라는 것이다. 주석(413685–413688)은 'The sum of the M&ouml;bius function multiplied by a non-principal Dirichlet character, divided by n, is bounded, provided that T =/= 0' 이라 하고 이것을 Shapiro 의 책의 Lemma 9.4.2 라 적는다. 그 증명의 라벨에는 합의 순서를 바꾸는 dvdsflsumcom 과 뫼비우스 함수의 합을 접는 musumsum 이 있다. 이 항목의 (1)의 항등식과 (2)가 그 길이고, (3)은 T ≠ 0 일 때 그 결론이다. dchrmusum(set.mm:415351)은 T ≠ 0 이라는 가정 없이 같은 합 Σ_{n=1}^{⌊x⌋} X(n)μ(n)/n 이 O(1) 이라는 것이고, 주석(415347–415350)은 이것을 Equation 9.4.16 이라 적는다. Shapiro 의 번호는 set.mm 주석이 적는 것이고 이 사이트는 책에서 확인하지 못했다. set.mm 은 상수를 O(1) 로만 두므로 (2)와 (3)의 상수 φ(q), (1 + φ(q))/|L(1, χ)| 는 이 항목이 정했다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 4 의 뫼비우스 항등식 계산과 set.mm 근거 줄을 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, 부분합 $T_\chi$와 $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]], 뫼비우스 함수 $\mu$는 [[mobius-function|뫼비우스 함수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 복소수의 유한 합 $\sum_{d=1}^{N}$은 [[complex-finite-sum|복소수의 유한 합]]의 것이다. 복소수 자리에 쓴 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 $\iota$로 옮긴 것으로 읽고, 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**부분합 $M_\chi$.** $\chi \in \mathfrak{X}_q$와 실수 $y$에 대하여
$$
M_\chi(y) = \begin{cases} \displaystyle\sum_{d=1}^{\lfloor y \rfloor} \frac{\mu(d)\chi(d)}{d} & (y \ge 1), \\ 0 & (y < 1) \end{cases}
$$
로 둔다. 이 강의에서 $M_\chi$는 이 함수를 가리킨다.

다음이 성립한다. 아래에서 $x$는 $x \ge 1$인 실수이다.

1. (항등식) 모든 $\chi \in \mathfrak{X}_q$에서
   $$
   \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d}\, T_\chi\Bigl(\frac{x}{d}\Bigr) = 1
   $$
   이다. 왼쪽은 $1 \le d \le \lfloor x \rfloor$인 정수 $d$에서 정해진 항의 합이다.
2. (곱과 $1$의 차) $\chi \in \mathfrak{X}_q$이고 $\chi \ne \chi_0$이면
   $$
   \begin{aligned}
   &L(1, \chi)\, M_\chi(x) - 1 \\
   &\quad = \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \\
   &\qquad\quad \cdot \Bigl(L(1, \chi) - T_\chi\Bigl(\frac{x}{d}\Bigr)\Bigr)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\bigl|L(1, \chi)\, M_\chi(x) - 1\bigr| \\
   &\quad \le \frac{\varphi(q) \lfloor x \rfloor}{x} \le \varphi(q)
   \end{aligned}
   $$
   이다.
3. ($M_\chi$의 어림) $\chi \in \mathfrak{X}_q$, $\chi \ne \chi_0$이고 $L(1, \chi) \ne 0$이면
   $$
   \bigl|M_\chi(x)\bigr| \le \frac{1 + \varphi(q)}{|L(1, \chi)|}
   $$
   이다.
:::

:::english
Let $q$ be a natural number. $\mathfrak{X}_q$, $\chi_0$, $T_\chi$, $L(1, \chi)$, $\mu$, $\varphi$ and the floor are those of the corresponding entries. For $\chi \in \mathfrak{X}_q$ and real $y$ put $M_\chi(y) = \sum_{d=1}^{\lfloor y \rfloor} \mu(d)\chi(d)/d$ if $y \ge 1$ and $M_\chi(y) = 0$ if $y < 1$. Let $x \ge 1$ be real.

1. (Identity) For every $\chi \in \mathfrak{X}_q$, $\sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} T_\chi(x/d) = 1$.
2. (Difference from $1$) If $\chi \ne \chi_0$, then $L(1, \chi) M_\chi(x) - 1 = \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \bigl(L(1, \chi) - T_\chi(x/d)\bigr)$, and $|L(1, \chi) M_\chi(x) - 1| \le \varphi(q)\lfloor x \rfloor / x \le \varphi(q)$.
3. (Bound for $M_\chi$) If $\chi \ne \chi_0$ and $L(1, \chi) \ne 0$, then $|M_\chi(x)| \le (1 + \varphi(q))/|L(1, \chi)|$.
:::

## 직관

뫼비우스 함수는 약수 위에서 더하면 $n = 1$에서만 $1$이고 나머지에서는 $0$인 함수입니다. 디리클레 지표는 곱을 곱으로 보내므로 $\mu(d)\chi(d)/d$와 $\chi(m)/m$을 곱하면 $\mu(d) \cdot \chi(dm)/(dm)$이 되고, 곱 $dm$이 같은 쌍끼리 모으면 $(\chi(n)/n) \sum_{d \mid n} \mu(d)$가 남습니다. 그래서 곱이 $x$ 이하인 쌍 전체 위의 합은 $n = 1$의 항 $1$ 하나만 남습니다. 그것이 (1)이고, 이 등식은 $x$가 얼마이든 정확히 $1$입니다.

(1)에서 안쪽의 부분합 $T_\chi(x/d)$는 $x/d$가 클수록 $L(1, \chi)$에 가깝습니다. 그래서 $T_\chi(x/d)$를 모두 $L(1, \chi)$로 바꾸면 왼쪽은 $L(1, \chi) M_\chi(x)$가 되고, 바꾼 값의 차는 꼬리의 어림으로 누를 수 있습니다. $d$가 $x$에 가까워 $x/d$가 작은 항에서는 그 차가 크지만, 그 항에는 $1/d$가 곱해져 있어서 차 $\varphi(q) d/x$와 곱해도 $\varphi(q)/x$를 넘지 않습니다. 이런 항이 많아야 $\lfloor x \rfloor$개이므로 (2)의 차는 $\varphi(q)$ 이하입니다.

(3)은 $L(1, \chi) \ne 0$일 때 (2)를 $|L(1, \chi)|$로 나눈 것입니다. $L(1, \chi) = 0$이면 (2)는 $|0 - 1| \le \varphi(q)$일 뿐이라 $M_\chi(x)$에 대해 아무것도 말하지 않습니다.

## 증명

:::idea
(1)은 곱이 $x$ 이하인 쌍 위의 합을 곱이 같은 쌍끼리 모으고 뫼비우스 함수의 약수 위의 합을 쓰는 것이고, (2)는 (1)의 각 항에서 $T_\chi(x/d)$와 $L(1, \chi)$의 차를 꼬리의 어림으로 누르는 것입니다.
:::

:::hint
$(d, m)$이 곱이 $n$인 쌍이면 $\frac{\mu(d)\chi(d)}{d} \cdot \frac{\chi(m)}{m} = \mu(d) \cdot \frac{\chi(n)}{n}$입니다.
:::

:::hint
$1 \le d \le \lfloor x \rfloor$이면 $x/d$는 양의 실수이므로 $|L(1, \chi) - T_\chi(x/d)| < \varphi(q) d/x$입니다.
:::

:::proof
유한집합 위의 복소수의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 번호를 "집합 합의"로, 복소수의 유한 합은 [[complex-finite-sum|복소수의 유한 합]]의 번호를 "유한 합의"로, 디리클레 지표는 [[dirichlet-character|법 q 의 디리클레 지표]]의 번호를 "지표의"로, [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의 번호를 "쌍 위의 합의"로 인용한다. $N = \lfloor x \rfloor$로 두면 $1 \le x$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $1 \le N$이고, $1 \le d \le N$인 정수 $d$에서 $d \le N \le x$이므로 $x/d$는 $1 \le x/d$인 실수이다.

**(1).** 함수 $t : \mathbb{N} \times \mathbb{N} \to \mathbb{C}$를
$$
t(a, b) = \frac{\mu(a)\chi(a)}{a} \cdot \frac{\chi(b)}{b}
$$
로 둔다. $1 \le d \le N$이면 $1 \le x/d$이므로 $T_\chi$의 정의에 의해 $T_\chi(x/d) = \sum_{m=1}^{\lfloor x/d \rfloor} \chi(m)/m$이고, 유한 합의 (4)(선형성, $w_k = 0$)에 의해 $\frac{\mu(d)\chi(d)}{d}\, T_\chi(x/d) = \sum_{m=1}^{\lfloor x/d \rfloor} t(d, m)$이다. 유한 합의 (1)의 마지막 문장과 쌍 위의 합의 (1)의 (ii)의 첫째 등식과 둘째 등식에 의해
$$
\begin{aligned}
&\sum_{d=1}^{N} \frac{\mu(d)\chi(d)}{d}\, T_\chi\Bigl(\frac{x}{d}\Bigr) \\
&\quad = \sum_{d=1}^{N} \sum_{m=1}^{\lfloor x/d \rfloor} t(d, m) \\
&\quad = \sum_{n=1}^{N} \sum_{(d, m) \in \operatorname{Div}_2(n)} t(d, m)
\end{aligned}
$$
이다.

$1 \le n \le N$인 정수 $n$을 잡자. $(d, m) \in \operatorname{Div}_2(n)$이면 $dm = n$이므로 지표의 (2)의 (iv)에 의해 $\chi(d)\chi(m) = \chi(n)$이고, 실수의 계산으로 $(1/d)(1/m) = 1/n$이다. 그래서 $\mathbb{C}$의 곱셈이 가환이라는 것으로 $t(d, m) = \frac{\chi(n)}{n} \cdot \mu(d)$이고, 집합 합의 (6)의 (i)에 의해
$$
\begin{aligned}
&\sum_{(d, m) \in \operatorname{Div}_2(n)} t(d, m) \\
&\quad = \frac{\chi(n)}{n} \sum_{(d, m) \in \operatorname{Div}_2(n)} \mu(d)
\end{aligned}
$$
이다. 쌍 위의 합의 (3)을 $\mathbb{N} \times \mathbb{N}$ 위의 함수 $u(a, b) = \mu(a)$에 쓰면 오른쪽의 합은 $\sum_{d \in \operatorname{Div}(n)} \mu(d)$이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 덧셈군 $(\mathbb{R}, +)$에서 $\mathbb{C}$의 덧셈군으로의 [[group-homomorphism|군 준동형]]이므로, 집합 합의 (5)의 (i)과 (2)의 (ii)에 의해 이 합은 실수의 합 $\sum_{d \mid n} \mu(d)$를 $\iota$로 옮긴 것이다. [[mobius-function|뫼비우스 함수]]의 (1)에 의해 그 실수는 $n = 1$이면 $1$, $n \ge 2$이면 $0$이다. 따라서 $n = 1$의 항은 지표의 (2)의 (i)에 의해 $\chi(1)/1 \cdot 1 = 1$이고, $2 \le n \le N$의 항은 $0$이다.

유한 합의 (2)에 의해 $\sum_{n=1}^{N}$은 $n = 1$의 항과 $\sum_{n=2}^{N}$의 합이고, 뒤의 것은 모든 항이 $0$이므로 유한 합의 (4)의 마지막 문장에 의해 $0$이다. 그래서 왼쪽은 $1$이다.

**(2).** $\chi \ne \chi_0$이므로 [[dirichlet-l-value-at-one|L(1, χ)]]의 (1)에 의해 $L(1, \chi)$가 정해진다. $L = L(1, \chi)$로 쓴다. $x \ge 1$이므로 $M_\chi(x) = \sum_{d=1}^{N} \mu(d)\chi(d)/d$이고, 유한 합의 (4)(선형성)에 의해 $L\, M_\chi(x) = \sum_{d=1}^{N} \frac{\mu(d)\chi(d)}{d} L$이다. 이것에서 (1)의 등식을 빼면 유한 합의 (4)의 둘째 줄에 의해 첫째 등식을 얻는다.

$1 \le d \le N$인 정수 $d$를 잡자. $y = x/d$는 양의 실수이므로 L(1, χ) 의 (3)에 의해 $|L - T_\chi(x/d)| < \varphi(q)/(x/d) = \varphi(q)\,d/x$이다. [[mobius-function|뫼비우스 함수]]의 (4)의 (iii)에 의해 $|\mu(d)| \le 1$이고 지표의 (3)에 의해 $|\chi(d)| \le 1$이므로, [[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 (5)에 의해
$$
\begin{aligned}
&\Bigl|\frac{\mu(d)\chi(d)}{d} \bigl(L - T_\chi(x/d)\bigr)\Bigr| \\
&\quad \le \frac{1}{d} \cdot \frac{\varphi(q)\, d}{x} = \frac{\varphi(q)}{x}
\end{aligned}
$$
이다. 유한 합의 (7)과 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (3)과 (2)에 의해
$$
\begin{aligned}
\bigl|L\, M_\chi(x) - 1\bigr| &\le \sum_{d=1}^{N} \frac{\varphi(q)}{x} \\
&= \frac{\varphi(q)\, N}{x}
\end{aligned}
$$
이다. $N \le x$이고 $\varphi(q)$와 $x$가 양수이므로 $\varphi(q) N/x \le \varphi(q)$이다.

**(3).** $L\, M_\chi(x) = \bigl(L\, M_\chi(x) - 1\bigr) + 1$이고 복소수의 절댓값의 (5)에 의해 $|1| = 1$이므로, 복소수의 절댓값의 (3)과 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2), 그리고 이 항목의 (2)의 부등식에 의해
$$
\begin{aligned}
&|L|\,\bigl|M_\chi(x)\bigr| = \bigl|L\, M_\chi(x)\bigr| \\
&\quad \le \bigl|L\, M_\chi(x) - 1\bigr| + 1 \\
&\quad \le \varphi(q) + 1
\end{aligned}
$$
이다. $L \ne 0$이므로 복소수의 절댓값의 (1)에 의해 $0 < |L|$이고, 양변을 $|L|$로 나누면 (3)을 얻는다.
:::

## 예시와 반례

:::example[법 4, x = 5 에서 (1)의 항]
[[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)의 법 $4$의 지표 $\chi$에서 $\mu(d)\chi(d) \ne 0$인 $d \le 5$는 $1, 3, 5$입니다. $T_\chi(5) = 1 - \frac13 + \frac15 = \frac{13}{15}$이고, $5/3$과 $5/5$의 바닥은 $1$이라 $T_\chi(5/3) = T_\chi(1) = 1$입니다. $\mu(3)\chi(3) = (-1)(-1) = 1$, $\mu(5)\chi(5) = (-1) \cdot 1 = -1$이므로 (1)의 왼쪽은
$$
\frac{13}{15} + \frac{1}{3} - \frac{1}{5} = \frac{13 + 5 - 3}{15} = 1
$$
입니다.
:::

:::example[L(1, χ) = 0 이면 (2)가 말하는 것]
(2)의 첫째 등식은 $L(1, \chi)$의 값과 상관없이 성립합니다. 만약 $L(1, \chi) = 0$이라면 왼쪽은 $-1$이고, 부등식은 $1 \le \varphi(q)\lfloor x \rfloor / x$가 됩니다. 이것은 $\varphi(q) \ge 2$(L(1, χ) 의 (1))와 $\lfloor x \rfloor / x > 1/2$에서 늘 참이므로 모순이 생기지 않고, $M_\chi(x)$의 크기에 대해서도 아무것도 알려 주지 않습니다. 그래서 (3)에는 $L(1, \chi) \ne 0$이라는 가정이 붙어 있습니다.
:::

:::example[x = 1/2 에서 (1)의 왼쪽]
$x = 1/2$이면 (1)의 왼쪽은 $d$가 $1$부터 $\lfloor 1/2 \rfloor = 0$까지인 빈 합이라 $0$이고, $1$이 아닙니다. 그래서 (1)–(3)은 $x \ge 1$에서만 진술합니다. $x \ge 1$이면 $d = 1$의 항에 $T_\chi(x)$가 들어 있어서 그 첫 항 $\chi(1)/1 = 1$이 늘 남습니다.
:::

## 역사와 맥락

Metamath 의 set.mm 은 디리클레 정리의 형식 증명에서, 주 지표가 아닌 지표를 곱한 뫼비우스 함수의 합 $\sum \mu(d)\chi(d)/d$가 $L(1, \chi) \ne 0$일 때 유계라는 정리와, 그 가정 없이 유계라는 정리를 따로 둡니다. 뒤의 것은 $L(1, \chi) \ne 0$이 모든 주 지표가 아닌 지표에서 성립한다는 것을 보인 다음에 얻습니다. 이 항목은 앞의 것을 상수를 밝혀 진술합니다.

## 확인 질문

:::check[$q = 1$이면 (1)은 어떤 식이 됩니까?]
$\chi_0$은 모든 정수에서 $1$이므로(지표의 (4)) (1)은 $\sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)}{d} \sum_{m=1}^{\lfloor x/d \rfloor} \frac{1}{m} = 1$입니다. 예컨대 $x = 2$이면 $d = 1$의 항 $1 + \frac12$와 $d = 2$의 항 $-\frac12 \cdot 1$의 합이 $1$입니다.
:::

:::check[(2)의 부등식에서 $\lfloor x \rfloor / x$를 쓰지 않고 $1$로 바꿔도 됩니까?]
됩니다. $\lfloor x \rfloor \le x$이므로 $\varphi(q)\lfloor x \rfloor/x \le \varphi(q)$이고, (2)의 마지막 부등식이 바로 그것입니다. $x$가 정수이면 두 상수는 같습니다.
:::
