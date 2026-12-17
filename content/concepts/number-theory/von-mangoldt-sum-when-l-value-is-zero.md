---
title: L(1, χ) = 0 일 때의 폰 망골트 합
title_en: The Twisted von Mangoldt Sum When L(1, χ) Vanishes
aliases: ["L(1, χ) 가 0 일 때의 S_χ", S_χ(x) + ln x 의 어림, "twisted von Mangoldt sum when L(1, chi) = 0"]
kind: theorem
field: number-theory
msc: ["11N13"]
level: undergrad
summary: 법 q 의 디리클레 지표 χ 와 x ≥ 1 에서 S_χ(x) + ln x 는 d 에 대한 μ(d)χ(d)/d · ln(x/d) 와 x/d 까지의 χ(m)/m 의 부분합의 곱의 합이다. 주 지표가 아니면 이 부분합을 L(1, χ) 로 바꾼 차가 φ(q)(x − 1)/x 이하이고, 따라서 L(1, χ) = 0 이면 |S_χ(x) + ln x| 는 φ(q) 보다 작다. 곧 그런 지표가 있다면 S_χ(x) 는 −ln x 에서 φ(q) 이내에 있다.
requires: [real-number-arithmetic, order-properties-of-reals, floor-function, linearity-and-order-of-finite-sums, natural-logarithm, euler-phi-function, complex-number, complex-field, modulus-of-complex-number, complex-finite-sum, mobius-function, dirichlet-character, dirichlet-l-value-at-one, rearranging-sums-over-hyperbola-region, twisted-von-mangoldt-identity, von-mangoldt-sum-for-principal-character, von-mangoldt-sum-when-l-value-is-nonzero, dirichlet-characters-examples, l-value-of-character-mod-4]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:413847, dchrvmasum2lem; set.mm:413897, dchrvmasum2if; set.mm:414264, dchrvmasumif"
    checked: original
    note: "dchrvmasum2lem(set.mm:413847)은 가정 1 ≤ A(dchrvmasum2.2, 413842) 아래에서 log A = Σ_{d=1}^{⌊A⌋} (X(d)μ(d)/d) Σ_{m=1}^{⌊A/d⌋} X(m) log((A/d)/m)/m 이고, 주석(413843–413846)은 이것을 'an expression for log x remarkably similar to' dchrvmasumlem1 의 식이라 하며 Shapiro 의 책의 Lemma 9.4.3 의 일부라 적는다. dchrvmasum2if(set.mm:413897)는 주석(413895–413896)이 말하는 대로 두 식을 한 조건문 안에 묶은 것이고, 조건이 참인 경우가 이 항목의 (1)과 같은 식이다. dchrvmasumif(set.mm:414264)는 양의 실수 x 의 함수 Σ_{n=1}^{⌊x⌋} X(n)Λ(n)/n + if(S = 0, log x, 0) 이 O(1) 이라는 것이고(S 는 X(n)/n 의 급수의 합), 주석(414260–414263)은 'We will later show that the case S = 0 is impossible' 이라 덧붙인다. S = 0 인 경우가 이 항목의 (3)과 같은 내용이다. Shapiro 의 번호는 set.mm 주석이 적는 것이고 이 사이트는 책에서 확인하지 못했다. set.mm 은 상수를 O(1) 로만 두므로 (2)와 (3)의 상수 φ(q)(x − 1)/x 는 이 항목이 정했다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 4 의 뫼비우스 항등식 계산과 set.mm 근거 줄을 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, 부분합 $T_\chi$와 $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]], $S_\chi$는 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 것이다. 뫼비우스 함수 $\mu$는 [[mobius-function|뫼비우스 함수]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]], 복소수의 유한 합은 [[complex-finite-sum|복소수의 유한 합]]의 것이다. 복소수 자리에 쓴 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 $\iota$로 옮긴 것으로 읽고, 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

다음이 성립한다. 아래에서 $x$는 $x \ge 1$인 실수이다.

1. ($\ln x$를 더한 꼴) 모든 $\chi \in \mathfrak{X}_q$에서
   $$
   \begin{aligned}
   S_\chi(x) + \ln x &= \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \\
   &\qquad \cdot \ln\frac{x}{d}\; T_\chi\Bigl(\frac{x}{d}\Bigr)
   \end{aligned}
   $$
   이다. 오른쪽은 $1 \le d \le \lfloor x \rfloor$인 정수 $d$에서 정해진 항의 합이다.
2. (부분합을 $L(1, \chi)$로 바꾸기) $\chi \in \mathfrak{X}_q$이고 $\chi \ne \chi_0$이면
   $$
   \begin{aligned}
   &\Bigl|S_\chi(x) + \ln x \\
   &\quad - L(1, \chi) \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \ln\frac{x}{d}\Bigr| \\
   &\quad \le \frac{\varphi(q)(x - 1)}{x}
   \end{aligned}
   $$
   이다.
3. ($L(1, \chi) = 0$이면) $\chi \in \mathfrak{X}_q$, $\chi \ne \chi_0$이고 $L(1, \chi) = 0$이면
   $$
   \begin{aligned}
   \bigl|S_\chi(x) + \ln x\bigr| &\le \frac{\varphi(q)(x - 1)}{x} \\
   &< \varphi(q)
   \end{aligned}
   $$
   이다. 특히 $\operatorname{Re} S_\chi(x) < -\ln x + \varphi(q)$이다.
:::

:::english
Let $q$ be a natural number. $\mathfrak{X}_q$, $\chi_0$, $T_\chi$, $L(1, \chi)$, $S_\chi$, $\mu$, $\ln$, $\varphi$ and the floor are those of the corresponding entries. Let $x \ge 1$ be real.

1. For every $\chi \in \mathfrak{X}_q$, $S_\chi(x) + \ln x = \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \ln\frac{x}{d}\, T_\chi(x/d)$.
2. If $\chi \ne \chi_0$, then $\bigl|S_\chi(x) + \ln x - L(1, \chi) \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \ln\frac{x}{d}\bigr| \le \varphi(q)(x - 1)/x$.
3. If $\chi \ne \chi_0$ and $L(1, \chi) = 0$, then $|S_\chi(x) + \ln x| \le \varphi(q)(x - 1)/x < \varphi(q)$; in particular $\operatorname{Re} S_\chi(x) < -\ln x + \varphi(q)$.
:::

## 직관

[[twisted-von-mangoldt-identity|지표를 곱한 폰 망골트 항등식]]의 (4)는 $S_\chi(x)$에 $\ln x$를 더한 것이 $\mu(d)\chi(d)/d \cdot \ln(x/d)$와 부분합 $T_\chi(x/d)$의 곱의 합이라는 것입니다. 그것이 (1)입니다. 주 지표가 아니면 $T_\chi(x/d)$는 $L(1, \chi)$와 $\varphi(q)\,d/x$보다 덜 차이 나므로, $T_\chi(x/d)$를 $L(1, \chi)$로 바꾸면 $d$번째 항에서 생기는 차는 $\varphi(q)\ln(x/d)/x$ 이하입니다. $\ln(x/d)$의 합은 $x - 1$ 이하이므로 차의 합은 $\varphi(q)$보다 작습니다. 그것이 (2)입니다.

$L(1, \chi) = 0$이면 바꾼 뒤의 주된 부분이 통째로 $0$이 되어 $S_\chi(x) + \ln x$ 자체가 $\varphi(q)$보다 작습니다. 곧 $S_\chi(x)$는 $-\ln x$를 따라 내려갑니다. [[von-mangoldt-sum-when-l-value-is-nonzero|L(1, χ) ≠ 0 일 때의 폰 망골트 합]]의 (4)와 견주면, 주 지표가 아닌 지표의 $S_\chi(x)$는 $L(1, \chi) \ne 0$이면 유계이고 $L(1, \chi) = 0$이면 $-\ln x$ 가까이로 내려간다는 두 갈래로 나뉩니다.

이 항목의 가정 $L(1, \chi) = 0$을 만족하는 지표는 실제로는 없다는 것이 6단원에서 밝혀집니다. 이 항목은 그런 지표가 있다고 할 때 $S_\chi(x)$가 어디에 있어야 하는지를 정해 둡니다.

## 증명

:::idea
(1)은 지표를 곱한 폰 망골트 항등식의 (4)를 $S_\chi$와 $T_\chi$의 이름으로 쓴 것이고, (2)는 꼬리의 어림과 로그의 합의 어림입니다. (3)은 (2)에 $L(1, \chi) = 0$을 넣은 것입니다.
:::

:::hint
$1 \le d \le \lfloor x \rfloor$이면 $x/d$는 양의 실수이고 $|T_\chi(x/d) - L(1, \chi)| < \varphi(q)\,d/x$이며 $0 \le \ln(x/d)$입니다.
:::

:::proof
복소수의 유한 합은 [[complex-finite-sum|복소수의 유한 합]]의 번호를 "유한 합의"로, 디리클레 지표는 [[dirichlet-character|법 q 의 디리클레 지표]]의 번호를 "지표의"로 인용한다. $N = \lfloor x \rfloor$로 두면 $1 \le x$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $1 \le N$이고, $1 \le d \le N$인 정수 $d$에서 $d \le N \le x$이므로 $x/d$는 $1 \le x/d$인 실수이다. 그래서 [[natural-logarithm|자연로그]]의 (1)과 (3)에 의해 $0 \le \ln(x/d)$이다.

**(1).** [[twisted-von-mangoldt-identity|지표를 곱한 폰 망골트 항등식]]의 (4)에 의해 둘째 수와 셋째 수가 같다. 곧
$$
\begin{aligned}
&\ln x + \sum_{n=1}^{N} \frac{\chi(n)\Lambda(n)}{n} \\
&\quad = \sum_{d=1}^{N} \frac{\mu(d)\chi(d)}{d} \ln\frac{x}{d} \sum_{m=1}^{\lfloor x/d \rfloor} \frac{\chi(m)}{m}
\end{aligned}
$$
이다. $x \ge 1$이므로 $S_\chi$의 정의에 의해 왼쪽의 합은 $S_\chi(x)$이고, $1 \le d \le N$이면 $1 \le x/d$이므로 $T_\chi$의 정의에 의해 오른쪽의 안쪽 합은 $T_\chi(x/d)$이다. 유한 합의 (1)의 마지막 문장과 $\mathbb{C}$의 덧셈이 가환이라는 것으로 (1)을 얻는다.

**(2).** $\chi \ne \chi_0$이므로 [[dirichlet-l-value-at-one|L(1, χ)]]의 (1)에 의해 $L = L(1, \chi)$가 정해진다. 유한 합의 (4)(선형성)에 의해 $L \sum_{d=1}^{N} \frac{\mu(d)\chi(d)}{d}\ln\frac{x}{d} = \sum_{d=1}^{N} \frac{\mu(d)\chi(d)}{d}\ln\frac{x}{d}\, L$이고, 이것을 (1)에서 빼면 유한 합의 (4)의 둘째 줄에 의해
$$
\begin{aligned}
&S_\chi(x) + \ln x - L \sum_{d=1}^{N} \frac{\mu(d)\chi(d)}{d} \ln\frac{x}{d} \\
&\quad = \sum_{d=1}^{N} \frac{\mu(d)\chi(d)}{d} \ln\frac{x}{d} \\
&\qquad\quad \cdot \Bigl(T_\chi\Bigl(\frac{x}{d}\Bigr) - L\Bigr)
\end{aligned}
$$
이다. $1 \le d \le N$인 정수 $d$를 잡자. $x/d$는 양의 실수이므로 L(1, χ) 의 (3)에 의해 $|L - T_\chi(x/d)| < \varphi(q)/(x/d) = \varphi(q)\,d/x$이다. [[mobius-function|뫼비우스 함수]]의 (4)의 (iii)에 의해 $|\mu(d)| \le 1$이고 지표의 (3)에 의해 $|\chi(d)| \le 1$이며 $0 \le \ln(x/d)$이므로, [[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 (5)에 의해 $d$번째 항의 크기는
$$
\frac{1}{d} \ln\frac{x}{d} \cdot \frac{\varphi(q)\, d}{x} = \frac{\varphi(q)}{x} \ln\frac{x}{d}
$$
이하이다. 유한 합의 (7)과 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (3)과 (1)에 의해 왼쪽의 크기는 $\frac{\varphi(q)}{x} \sum_{d=1}^{N} \ln\frac{x}{d}$ 이하이고, [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의 (4)에 의해 $\sum_{d=1}^{N} \ln(x/d) \le x - 1$이며 $\varphi(q)/x$는 양수이므로 (2)를 얻는다.

**(3).** $L(1, \chi) = 0$이면 (2)의 왼쪽은 $|S_\chi(x) + \ln x|$이므로 첫째 부등식을 얻는다. $x - 1 < x$이고 $\varphi(q)$와 $1/x$가 양수이므로 $\varphi(q)(x - 1)/x < \varphi(q)$이다. 끝으로 [[complex-number|복소수]]의 (2)와 [[complex-field|복소수체]]의 (2)의 (ii)에 의해 $\operatorname{Re}\bigl(S_\chi(x) + \iota(\ln x)\bigr) = \operatorname{Re} S_\chi(x) + \ln x$이고, 복소수의 절댓값의 (6)에 의해 이것은 $|S_\chi(x) + \ln x|$ 이하, 따라서 $\varphi(q)$보다 작다. 양변에서 $\ln x$를 빼면 마지막 부등식을 얻는다.
:::

## 예시와 반례

:::example[법 4 에서 (1)과 (2)의 두 쪽]
[[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)의 법 $4$의 지표 $\chi$에서는 $L(1, \chi) = \pi/4 \ne 0$이므로 (3)의 가정은 성립하지 않지만, (1)과 (2)는 성립합니다. 프로그램으로 계산하면 $x = 10$에서 $S_\chi(10) + \ln 10 \approx 2.1023$이고 (1)의 오른쪽도 같은 값입니다. (2)의 왼쪽은 약 $0.048$로 한계 $\varphi(4) \cdot 9/10 = 1.8$ 안에 있습니다. $x = 1000$에서는 $S_\chi(1000) + \ln 1000 \approx 6.653$으로 $\ln x$를 따라 커집니다. $L(1, \chi) \ne 0$이면 [[von-mangoldt-sum-when-l-value-is-nonzero|L(1, χ) ≠ 0 일 때의 폰 망골트 합]]의 (4)에 의해 $S_\chi(x)$가 유계이므로, $S_\chi(x) + \ln x$는 유계가 아닙니다.
:::

:::example[x = 1 에서]
$x = 1$이면 (1)의 두 쪽은 모두 $0$입니다. 왼쪽은 $S_\chi(1) = \chi(1)\Lambda(1) = 0$과 $\ln 1 = 0$의 합이고, 오른쪽은 $d = 1$의 항 $\ln 1 \cdot T_\chi(1) = 0$입니다. (2)와 (3)의 한계 $\varphi(q)(1 - 1)/1$도 $0$이라 등호가 성립합니다.
:::

:::example[주 지표에서]
주 지표 $\chi_0$에서도 (1)은 성립하지만 $L(1, \chi_0)$는 정해지지 않으므로 (2)와 (3)은 진술하지 않습니다. 주 지표에서는 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (3)에 의해 $S_{\chi_0}(x)$가 $\ln x$ 가까이에 있으므로 (1)의 왼쪽은 $2\ln x$ 가까이로 커집니다.
:::

## 역사와 맥락

Metamath 의 set.mm 은 디리클레 정리의 형식 증명에서 $\ln x$를 $\sum \chi(n)\Lambda(n)/n$의 식과 "놀랄 만큼 닮은" 합으로 쓴 정리를 두고, 두 식을 한 조건문으로 묶어 $\sum \chi(n)/n$의 합이 $0$인 경우와 아닌 경우를 한꺼번에 다룹니다. 그 주석은 합이 $0$인 경우가 나중에 불가능하다는 것을 보이겠다고 적습니다.

## 확인 질문

:::check[(3)에서 $x$가 커질 때 $S_\chi(x)$의 실수부는 어떻게 됩니까?]
(3)의 마지막 부등식 $\operatorname{Re} S_\chi(x) < -\ln x + \varphi(q)$에서 $\ln x$는 위로 유계가 아니므로, 그런 지표가 있다면 $\operatorname{Re} S_\chi(x)$는 아래로 유계가 아닙니다.
:::

:::check[(2)의 한계 $\varphi(q)(x - 1)/x$는 $x = 2$에서 얼마입니까?]
$\varphi(q)/2$입니다. 이때 $\lfloor x \rfloor = 2$이고 $\ln(2/1) + \ln(2/2) = \ln 2 \approx 0.693 \le 1 = x - 1$이므로, 증명의 어림은 실제로 $\varphi(q)\ln 2/2$까지 내려갑니다.
:::
