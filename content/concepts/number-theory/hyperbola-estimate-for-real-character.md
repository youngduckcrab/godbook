---
title: 실 지표의 약수 합과 쌍곡선 나누기
title_en: The Hyperbola Estimate for the Divisor Sum of a Real Character
aliases: [r(n)/√n 의 합의 위 어림, 실 지표의 쌍곡선 어림, hyperbola method for a real character, estimate of the sum of r(n)/sqrt n]
kind: theorem
field: number-theory
msc: ["11N37", "11M20"]
level: undergrad
summary: 법 q 의 주 지표가 아닌 실수값 디리클레 지표 χ 와 L(1, χ) = ι(c) 인 실수 c 에서, 1 이상인 실수 x 까지 r(n)/√n 을 더한 합은 곱이 x 이하인 쌍 (a, b) 위의 s(a)/√(ab) 의 합이다. 이것을 a ≤ ⌊√x⌋ 인 쌍과 그렇지 않은 쌍으로 나누고, 앞쪽은 1/√b 의 합의 어림과 L(1, χ) 의 꼬리 어림으로, 뒤쪽은 χ(a)/√a 의 구간합의 어림으로 다루면 그 합과 2√x c 의 차가 6φ(q) + √2 보다 작다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, floor-function, square-root-exists, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, complex-number, complex-field, modulus-of-complex-number, complex-finite-sum, sum-over-a-finite-set-in-an-abelian-group, euler-phi-function, dirichlet-character, real-dirichlet-characters, divisor-pairs, divisor-sum-of-real-character, rearranging-sums-over-hyperbola-region, dirichlet-l-value-at-one, companion-series-of-dirichlet-characters, sum-of-reciprocal-square-roots, harmonic-series-diverges, l-value-of-character-mod-4, lower-bound-for-real-character-divisor-sums]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:414863, dchrisum0lem1b; set.mm:414929, dchrisum0lem1; set.mm:415021, dchrisum0lem2a (가정 dchrisum0lem2.h 415015–415017); set.mm:415106, dchrisum0lem2; set.mm:415178, dchrisum0lem3; 가정 dchrisum0.b 414729"
    checked: original
    note: "출처의 다섯 보조정리의 주석은 dchrisum0lem1b 가 'Lemma for ~ dchrisum0lem1', 나머지 넷이 'Lemma for ~ dchrisum0' 이라고만 적고, 다섯 모두 가정 dchrisum0.b(414729, X ∈ W, 곧 Σ_{n∈ℕ} X(n)/n = 0 인 주 지표가 아닌 지표)가 걸린 블록 안에 있다. 출처의 변수 x 는 이 항목의 √x 에 해당한다(합이 ⌊x²⌋ 까지 간다). dchrisum0lem1b(414863)는 d ≤ ⌊x⌋ 에서 Σ_{m=⌊x⌋+1}^{⌊x²/d⌋} X(m)/√m 의 크기가 2C/√x 이하라는 것이고, 이 항목의 (2)의 증명에서 b 마다의 안쪽 합을 어림하는 단계에 해당한다(상수가 다르다). dchrisum0lem1(414929)은 m > ⌊x⌋ 인 쌍의 합 Σ_{m=⌊x⌋+1}^{⌊x²⌋} Σ_{d≤⌊x²/m⌋} X(m)/(√m √d) 가 O(1) 이라는 것이고, 이 항목의 (2)의 B 와 같은 쌍의 합을 a 를 바깥에 두어 묶은 것이다. dchrisum0lem2a(415021)는 H(y) = Σ_{d≤y} 1/√d − 2√y(가정 dchrisum0lem2.h)로 Σ_{m≤⌊x⌋} (X(m)/√m) H(x²/m) 이 O(1) 이라는 것이고, 이 항목의 (3)의 증명에서 C₀ 와 오차의 항을 어림하는 단계에 해당한다. dchrisum0lem2(415106)는 m ≤ ⌊x⌋ 인 쌍의 합이, dchrisum0lem3(415178)은 곱이 x² 이하인 모든 쌍의 합이 O(1) 이라는 것이다. 이 두 결론은 Σ X(n)/n = 0 이라는 가정 아래의 것이고, 이 항목의 (3), (4)에서 c = 0 인 경우의 꼴이다. 이 항목은 그 가정 없이 2√x c 와의 차로 진술하고, 상수 4φ(q) + √2, 6φ(q) + √2 는 이 사이트가 정한 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 아래 한계의 유도와 set.mm·Avigad·Veklych 근거 줄을 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이고 $\chi$는 법 $q$의 주 지표가 아닌 실수값 디리클레 지표이다. $s$와 약수 합 $r(n)$은 [[divisor-sum-of-real-character|실수값 디리클레 지표의 약수 합]]의 것이고, $\varphi$는 [[euler-phi-function|오일러 피 함수]], $L(1, \chi)$와 $T_\chi$는 [[dirichlet-l-value-at-one|L(1, χ)]], $C_0$은 [[sum-of-reciprocal-square-roots|1/√m 의 부분합]]의 것이다. 바닥은 [[floor-function|바닥 함수]], 제곱근은 [[square-root-exists|제곱근의 존재]], 실수의 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. L(1, χ)의 (4)에 의해 $L(1, \chi) = \iota(c)$인 실수 $c$가 정확히 하나 있고 $c = \sum_{n=1}^{\infty} s(n)/n$이다. 아래에서 $c$는 이 실수이다.

$x$가 $1 \le x$인 실수이고 $K = \lfloor \sqrt{x} \rfloor$이면 다음이 성립한다. [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의 (2)의 (i), (ii)에 의해 $K$는 자연수이고, $1 \le a \le K$인 정수 $a$에서 $K \le \lfloor x/a \rfloor$이다.

1. (쌍곡선 나누기)
   $$
   \sum_{n=1}^{\lfloor x \rfloor} \frac{r(n)}{\sqrt{n}} = A + B
   $$
   이다. 여기서
   $$
   \begin{aligned}
   A &= \sum_{a=1}^{K} \frac{s(a)}{\sqrt{a}} \sum_{b=1}^{\lfloor x/a \rfloor} \frac{1}{\sqrt{b}}, \\
   B &= \sum_{b=1}^{K} \frac{1}{\sqrt{b}} \sum_{a=K+1}^{\lfloor x/b \rfloor} \frac{s(a)}{\sqrt{a}}
   \end{aligned}
   $$
   이고, $\lfloor x/b \rfloor = K$이면 $B$의 안쪽 합은 빈 합 $0$이다.
2. (큰 $a$의 쌍) $|B| < 2\varphi(q)$이다.
3. (작은 $a$의 쌍) $|A - 2\sqrt{x}\,c| < 4\varphi(q) + \sqrt{2}$이다.
4. (어림)
   $$
   \Bigl| \sum_{n=1}^{\lfloor x \rfloor} \frac{r(n)}{\sqrt{n}} - 2\sqrt{x}\,c \Bigr| < 6\varphi(q) + \sqrt{2}
   $$
   이고, $6\varphi(q) + \sqrt{2} < 6\varphi(q) + 2$이다.
:::

:::english
Let $q$ be a natural number and $\chi$ a non-principal real Dirichlet character modulo $q$, with $s$ and $r(n)$ as in the entry on the divisor sum of a real character, and let $c$ be the unique real number with $L(1, \chi) = \iota(c)$; then $c = \sum_{n=1}^{\infty} s(n)/n$. For a real $x \ge 1$ and $K = \lfloor \sqrt{x} \rfloor$:

1. (Hyperbola splitting) $\sum_{n=1}^{\lfloor x \rfloor} r(n)/\sqrt{n} = A + B$, where $A = \sum_{a=1}^{K} (s(a)/\sqrt{a}) \sum_{b=1}^{\lfloor x/a \rfloor} 1/\sqrt{b}$ and $B = \sum_{b=1}^{K} (1/\sqrt{b}) \sum_{a=K+1}^{\lfloor x/b \rfloor} s(a)/\sqrt{a}$.
2. (Pairs with large $a$) $|B| < 2\varphi(q)$.
3. (Pairs with small $a$) $|A - 2\sqrt{x}\,c| < 4\varphi(q) + \sqrt{2}$.
4. (Estimate) $\bigl|\sum_{n=1}^{\lfloor x \rfloor} r(n)/\sqrt{n} - 2\sqrt{x}\,c\bigr| < 6\varphi(q) + \sqrt{2} < 6\varphi(q) + 2$.
:::

## 직관

$r(n)$은 $n$의 약수 $a$에서 $s(a)$를 더한 것이므로, $r(n)/\sqrt{n}$을 $n \le x$에서 더하면 곱 $ab$가 $x$ 이하인 쌍마다 $s(a)/\sqrt{ab}$를 한 번씩 더한 것이 됩니다. 이런 쌍은 쌍곡선 $ab = x$ 아래의 격자점이고, $a$와 $b$가 둘 다 $\sqrt{x}$를 넘을 수는 없습니다. 그래서 $a \le \sqrt{x}$인 쌍과 $b \le \sqrt{x}$인 나머지 쌍으로 나눕니다.

$a$가 작은 쌍에서는 $b$에 대한 합 $\sum 1/\sqrt{b}$가 $2\sqrt{x/a}$에 가깝습니다. 그것을 넣으면 주된 항 $2\sqrt{x} \sum_{a \le \sqrt{x}} s(a)/a$가 나오고, 이것은 $2\sqrt{x}\,c$에 가깝습니다. $a$가 큰 쌍에서는 $s(a)/\sqrt{a}$의 구간합이 $\varphi(q)/\sqrt{a}$ 크기로 작으므로, 바깥 합 $\sum_{b \le \sqrt{x}} 1/\sqrt{b} \approx 2x^{1/4}$와 곱해도 유계입니다. 나누는 자리를 $\sqrt{x}$로 잡아야 두 조각의 오차가 모두 상수로 눌립니다.

## 증명

:::idea
6단원 첫 항목의 (5)로 합을 쌍 위의 합으로 쓰고, 4단원 첫 항목의 (2)로 나눕니다. $B$는 $\chi(a)/\sqrt{a}$의 구간합 어림과 $\sum 1/\sqrt{b} \le 2\sqrt{K} - 1$로, $A$는 $\sum_{b \le z} 1/\sqrt{b} = 2\sqrt{z} + C_0 + (\text{오차})$와 $L(1, \chi)$의 꼬리 어림으로 다룹니다.
:::

:::proof
복소수와 실수 사이는 이렇게 오간다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사인 환 준동형이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 실수 $y$에서 $|\iota(y)| = |y|$이다. 실수 $y_k$의 유한 합에서 [[complex-finite-sum|복소수의 유한 합]]의 (6)에 의해 $\sum_k \iota(y_k) = \iota\bigl(\sum_k y_k\bigr)$이다. $\chi(a) = \iota(s(a))$이므로 $\chi(a)/\sqrt{a} = \iota(s(a)/\sqrt{a})$이다. 또 [[real-dirichlet-characters|실수값 디리클레 지표]]의 (2)의 (i)에 의해 $|s(a)| \le 1$이다. 양의 실수 $u$, $v$에서 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{uv} = \sqrt{u}\sqrt{v}$이다.

**1의 증명.** [[divisor-sum-of-real-character|실수값 디리클레 지표의 약수 합]]의 (5)를 $g(n) = 1/\sqrt{n}$에 쓰면, 왼쪽의 합은 $H(x)$ 위의 실수의 합 $\sum_{(a, b) \in H(x)} s(a)/\sqrt{ab}$이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (ii)와 (5)의 (i)에 의해 그 $\iota$는 $\sum_{(a, b) \in H(x)} t(a, b)$이고, 여기서 $t(a, b) = \iota\bigl(s(a)/\sqrt{ab}\bigr)$이다. 곱이 x 이하인 쌍 위의 복소수 합의 (2)의 (iv)로 이것을 $a \le K$인 쌍과 $K < a$인 쌍의 반복 합으로 나눈다. $s(a)/\sqrt{ab} = (s(a)/\sqrt{a})(1/\sqrt{b})$이고, 안쪽과 바깥쪽의 합에 복소수의 유한 합의 (6)과 (4)를 쓰면 두 반복 합은 각각 $\iota(A)$, $\iota(B)$이다. $\iota$가 단사인 준동형이므로 왼쪽의 합은 $A + B$이다.

**2의 증명.** $1 \le b \le K$인 $b$에서 $B_b = \sum_{a=K+1}^{\lfloor x/b \rfloor} s(a)/\sqrt{a}$로 둔다. $K \le \lfloor x/b \rfloor$이므로 [[companion-series-of-dirichlet-characters|디리클레 지표의 짝 급수]]의 (4)를 $M = K + 1$에 쓸 수 있고, $\iota(B_b) = \sum_{a=K+1}^{\lfloor x/b \rfloor} \chi(a)/\sqrt{a}$이므로
$$
|B_b| \le \frac{\varphi(q)}{\sqrt{K + 1}}
$$
이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (5)와 (3), 그리고 1/√m 의 부분합의 (4)에 의해
$$
\begin{aligned}
|B| &\le \sum_{b=1}^{K} \frac{|B_b|}{\sqrt{b}} \le \frac{\varphi(q)}{\sqrt{K + 1}} \sum_{b=1}^{K} \frac{1}{\sqrt{b}} \\
&\le \frac{\varphi(q)\,(2\sqrt{K} - 1)}{\sqrt{K + 1}} < 2\varphi(q)
\end{aligned}
$$
이다. 마지막 부등식은 $2\sqrt{K} - 1 < 2\sqrt{K} < 2\sqrt{K + 1}$에서 나온다.

**3의 증명.** $1 \le a \le K$인 $a$에서 $N_a = \lfloor x/a \rfloor$로 둔다. $N_a \ge K \ge 1$이므로 $N_a$는 자연수이고, 바닥 함수의 (1)에 의해 $N_a \le x/a < N_a + 1$이다. 1/√m 의 부분합의 (3)을 $N = N_a$, $z = x/a$에 쓰고
$$
F_a = \sum_{b=1}^{N_a} \frac{1}{\sqrt{b}} - 2\sqrt{x/a} - C_0
$$
로 두면 $|F_a| < \sqrt{2}/\sqrt{x/a} = \sqrt{2}\sqrt{a}/\sqrt{x}$이다. $\sqrt{x/a}\,\sqrt{a} = \sqrt{x}$이므로 $\sqrt{x/a}/\sqrt{a} = \sqrt{x}/a$이다. 유한 합의 선형성에 의해
$$
\begin{aligned}
A = {}& 2\sqrt{x} \sum_{a=1}^{K} \frac{s(a)}{a} + C_0 \sum_{a=1}^{K} \frac{s(a)}{\sqrt{a}} \\
&+ \sum_{a=1}^{K} \frac{s(a)\,F_a}{\sqrt{a}}
\end{aligned}
$$
이다. 세 항을 차례로 어림한다.

- $y = \sqrt{x}$는 $1$ 이상이고 $\lfloor y \rfloor = K$이므로 $T_\chi(\sqrt{x}) = \iota\bigl(\sum_{a=1}^{K} s(a)/a\bigr)$이다. L(1, χ)의 (3)에 의해 $|L(1, \chi) - T_\chi(\sqrt{x})| < \varphi(q)/\sqrt{x}$이고, 왼쪽은 실수 $c - \sum_{a=1}^{K} s(a)/a$의 절댓값이다. 따라서 $\bigl|2\sqrt{x} \sum_{a=1}^{K} s(a)/a - 2\sqrt{x}\,c\bigr| < 2\varphi(q)$이다.
- 1/√m 의 부분합의 (2)에 의해 $|C_0| \le 2$이고, 짝 급수의 (4)를 $M = 1$에 쓰면 $\bigl|\sum_{a=1}^{K} s(a)/\sqrt{a}\bigr| \le \varphi(q)$이다. 곱은 $2\varphi(q)$ 이하이다.
- $|s(a) F_a/\sqrt{a}| \le |F_a|/\sqrt{a} < \sqrt{2}/\sqrt{x}$이므로 유한 합의 선형성과 순서의 (5), (7), (2)에 의해 셋째 항의 크기는 $K\sqrt{2}/\sqrt{x}$보다 작고, $K \le \sqrt{x}$이므로 $\sqrt{2}$ 이하이다.

[[triangle-inequality|삼각부등식]]의 (5)로 세 어림을 더하면 $|A - 2\sqrt{x}\,c| < 2\varphi(q) + 2\varphi(q) + \sqrt{2}$이다.

**4의 증명.** (1)에 의해 왼쪽은 $|(A - 2\sqrt{x}\,c) + B|$이고, 삼각부등식의 (1)과 (2), (3)에 의해 $4\varphi(q) + \sqrt{2} + 2\varphi(q)$보다 작다. $\sqrt{2} < 2$는 $2 < 4$와 제곱근의 존재의 (2)에서 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[법 4 의 지표에서 x = 9]
법 $4$의 주 지표가 아닌 지표에서 $\varphi(4) = 2$이고 $c = \pi/4$입니다([[l-value-of-character-mod-4|법 4 의 L(1, χ)]]). $x = 9$이면 $K = 3$이고, [[lower-bound-for-real-character-divisor-sums|r(n)/√n 의 합의 아래 어림]]의 예처럼 왼쪽의 합은 약 $3.7884$, $2\sqrt{9}\,c = 3\pi/2 \approx 4.7124$이므로 차는 약 $0.924$입니다. (4)의 한계는 $12 + \sqrt{2} \approx 13.41$입니다. 프로그램으로 $x \le 4000$을 모두 보면 차의 최댓값은 약 $1.46$이어서, (4)의 상수는 실제보다 훨씬 큽니다. 이 강의는 차가 유계라는 것만 쓰므로 상수의 크기는 문제가 되지 않습니다.
:::

:::counterexample[주 지표에서는 c 가 정해지지 않는다]
$\chi$가 주 지표이면 $L(1, \chi)$가 정의되지 않으므로 $c$도 없습니다. 이때는 (3)의 증명의 첫째 항 $\sum_{a \le K} s(a)/a$가 수렴하지 않습니다. 예컨대 법 $1$의 주 지표에서는 $s(a) = 1$이라 이것이 조화수이고, [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 위로 유계가 아닙니다. 그래서 이 항목은 주 지표가 아닌 지표에서만 진술합니다. 반면 [[lower-bound-for-real-character-divisor-sums|r(n)/√n 의 합의 아래 어림]]은 주 지표에서도 성립합니다.
:::

## 확인 질문

:::check[$1 \le x < 4$이면 $B$는 무엇입니까?]
$K = 1$이고 $B = \sum_{a=2}^{\lfloor x \rfloor} s(a)/\sqrt{a}$입니다. $x < 2$이면 빈 합 $0$입니다. (2)의 증명의 한계는 $\varphi(q)(2 \cdot 1 - 1)/\sqrt{2} = \varphi(q)/\sqrt{2}$입니다.
:::
