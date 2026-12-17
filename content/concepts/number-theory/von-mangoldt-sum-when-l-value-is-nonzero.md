---
title: L(1, χ) ≠ 0 일 때의 폰 망골트 합
title_en: The Twisted von Mangoldt Sum When L(1, χ) Is Nonzero
aliases: ["L(1, χ) 가 0 이 아닐 때의 S_χ", χ(n)Λ(n)/n 의 합의 유계, twisted von Mangoldt sum is bounded, von Mangoldt sum for a character with nonvanishing L-value]
kind: theorem
field: number-theory
msc: ["11N13"]
level: undergrad
summary: 법 q 의 디리클레 지표 χ 에서 x 까지의 χ(n)Λ(n)/n 의 합 S_χ(x) 는 d 에 대한 μ(d)χ(d)/d 와 x/d 까지의 χ(m) ln m/m 의 부분합의 곱의 합이다. 주 지표가 아니면 이 부분합을 그 극한 J_χ 로 바꾼 차가 4φ(q) 보다 작고, 따라서 L(1, χ) ≠ 0 이면 1 이상인 모든 x 에서 |S_χ(x)| 는 2φ(q)(1 + φ(q))/|L(1, χ)| + 4φ(q) 이하이다.
requires: [real-number-arithmetic, order-properties-of-reals, floor-function, linearity-and-order-of-finite-sums, natural-logarithm, euler-phi-function, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, mobius-function, von-mangoldt-function, dirichlet-character, dirichlet-l-value-at-one, companion-series-of-dirichlet-characters, rearranging-sums-over-hyperbola-region, twisted-mobius-sum, twisted-von-mangoldt-identity, von-mangoldt-sum-for-principal-character, dirichlet-characters-examples, l-value-of-character-mod-4, dirichlet-l-values-examples]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:414052, dchrvmasumlema; set.mm:414264, dchrvmasumif; set.mm:415365, dchrvmasum"
    checked: original
    note: "dchrvmasumlema(set.mm:414052)의 주석(414046–414050)은 이것을 dchrvmasum 과 dchrvmasumif 의 보조정리라 하고 'Apply ~ dchrisum for the function log ( y ) / y , which is decreasing above _e (or above 3, the nearest integer bound)' 라 적는다. 진술은 X(n) log n/n 의 부분합이 극한 t 로 가고 3 이상인 y 에서 그 차가 c·(log y)/y 이하인 t 와 c 가 있다는 것이다. 이 항목은 그 어림을 이 강의의 디리클레 지표의 짝 급수 항목의 (3)으로 쓴다. dchrvmasumif(set.mm:414264)의 주석(414260–414263)은 이것을 'An asymptotic approximation for the sum of X ( n ) Lam ( n ) / n conditional on the value of the infinite sum S' 라 하고 'We will later show that the case S = 0 is impossible, and hence establish ~ dchrvmasum' 이라 덧붙인다. 진술은 양의 실수 x 의 함수 Σ_{n=1}^{⌊x⌋} X(n)Λ(n)/n + if(S = 0, log x, 0) 이 O(1) 이라는 것이고, S ≠ 0 인 경우가 이 항목의 (4)와 같은 내용이다. dchrvmasum(set.mm:415365)은 주 지표가 아닌 모든 지표에서 Σ_{n=1}^{⌊x⌋} X(n)Λ(n)/n 이 O(1) 이라는 것이고, 주석(415362–415364)은 이것을 Shapiro 의 책의 Equation 9.4.8 이라 적는다. Shapiro 의 번호는 set.mm 주석이 적는 것이고 이 사이트는 책에서 확인하지 못했다. set.mm 은 상수를 O(1) 로만 두므로 (3)과 (4)의 상수는 이 항목이 정했다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 4 의 뫼비우스 항등식 계산과 set.mm 근거 줄을 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]], 부분합 $U_\chi$와 $J_\chi$는 [[companion-series-of-dirichlet-characters|지표의 짝 급수]], $M_\chi$는 [[twisted-mobius-sum|지표를 곱한 뫼비우스 합]], $S_\chi$는 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 것이다. 뫼비우스 함수 $\mu$는 [[mobius-function|뫼비우스 함수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]], 복소수의 유한 합은 [[complex-finite-sum|복소수의 유한 합]]의 것이다. 복소수 자리에 쓴 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 $\iota$로 옮긴 것으로 읽고, 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

다음이 성립한다. 아래에서 $x$는 $x \ge 1$인 실수이다.

1. (부분합으로 쓰기) 모든 $\chi \in \mathfrak{X}_q$에서
   $$
   S_\chi(x) = \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d}\, U_\chi\Bigl(\frac{x}{d}\Bigr)
   $$
   이다. 오른쪽은 $1 \le d \le \lfloor x \rfloor$인 정수 $d$에서 정해진 항의 합이다.
2. (극한으로 바꾸기) $\chi \in \mathfrak{X}_q$이고 $\chi \ne \chi_0$이면
   $$
   \begin{aligned}
   S_\chi(x) &= J_\chi\, M_\chi(x) - R_\chi(x), \\
   R_\chi(x) &= \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \\
   &\qquad \cdot \Bigl(J_\chi - U_\chi\Bigl(\frac{x}{d}\Bigr)\Bigr)
   \end{aligned}
   $$
   이다. $R_\chi(x)$는 이 항목 안에서만 쓰는 이름이다.
3. (나머지의 어림) $\chi \in \mathfrak{X}_q$이고 $\chi \ne \chi_0$이면
   $$
   \begin{aligned}
   \bigl|R_\chi(x)\bigr| &\le \frac{2\varphi(q)\bigl(\lfloor x \rfloor + x - 1\bigr)}{x} \\
   &< 4\varphi(q)
   \end{aligned}
   $$
   이다.
4. ($L(1, \chi) \ne 0$이면 유계) $\chi \in \mathfrak{X}_q$, $\chi \ne \chi_0$이고 $L(1, \chi) \ne 0$이면
   $$
   \begin{aligned}
   \bigl|S_\chi(x)\bigr| &\le \frac{2\varphi(q)\bigl(1 + \varphi(q)\bigr)}{|L(1, \chi)|} \\
   &\quad + 4\varphi(q)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $q$ be a natural number. $\mathfrak{X}_q$, $\chi_0$, $L(1, \chi)$, $U_\chi$, $J_\chi$, $M_\chi$, $S_\chi$, $\mu$, $\varphi$ and the floor are those of the corresponding entries. Let $x \ge 1$ be real.

1. For every $\chi \in \mathfrak{X}_q$, $S_\chi(x) = \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} U_\chi(x/d)$.
2. If $\chi \ne \chi_0$, then $S_\chi(x) = J_\chi M_\chi(x) - R_\chi(x)$ with $R_\chi(x) = \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \bigl(J_\chi - U_\chi(x/d)\bigr)$.
3. If $\chi \ne \chi_0$, then $|R_\chi(x)| \le 2\varphi(q)(\lfloor x \rfloor + x - 1)/x < 4\varphi(q)$.
4. If $\chi \ne \chi_0$ and $L(1, \chi) \ne 0$, then $|S_\chi(x)| \le 2\varphi(q)(1 + \varphi(q))/|L(1, \chi)| + 4\varphi(q)$.
:::

## 직관

$S_\chi(x)$에는 소수의 거듭제곱에서만 $0$이 아닌 $\Lambda$가 들어 있어서 직접 어림하기 어렵습니다. [[twisted-von-mangoldt-identity|지표를 곱한 폰 망골트 항등식]]의 (2)는 이것을 $\mu(d)\chi(d)/d$와, 소수와 상관없는 부분합 $U_\chi(x/d)$의 곱의 합으로 바꿉니다. 그것이 (1)입니다.

주 지표가 아니면 $U_\chi(y)$는 $y$가 커질 때 $J_\chi$로 가고, 그 차는 $2\varphi(q)(1 + \ln y)/y$ 이하입니다. 그래서 (1)의 $U_\chi(x/d)$를 모두 $J_\chi$로 바꾸면 주된 부분은 $J_\chi M_\chi(x)$이고, 바꾼 값의 차 $R_\chi(x)$가 남습니다. $R_\chi(x)$의 $d$번째 항은 $1/d$와 $(1 + \ln(x/d))\,d/x$의 곱이라 $d$가 지워지고, $d$에 대한 합은 $\lfloor x \rfloor$와 $\ln(x/d)$의 합 하나씩이 되어 모두 $x$ 정도입니다. 그래서 $R_\chi(x)$는 $x$와 상관없는 상수로 눌립니다. 그것이 (3)입니다.

남은 $J_\chi M_\chi(x)$는 $|J_\chi| \le 2\varphi(q)$이고, $M_\chi(x)$는 $L(1, \chi) \ne 0$일 때 [[twisted-mobius-sum|지표를 곱한 뫼비우스 합]]의 (3)으로 유계입니다. 그래서 (4)를 얻습니다. $L(1, \chi) = 0$이면 $M_\chi(x)$를 누를 수 없고, 그때는 $S_\chi(x)$가 $-\ln x$ 가까이에 있다는 것을 다음 항목이 보입니다.

## 증명

:::idea
(1)은 지표를 곱한 폰 망골트 항등식의 (2)를 $U_\chi$의 이름으로 쓴 것입니다. (2)는 선형성이고, (3)은 $R_\chi(x)$의 각 항을 $J_\chi$와 $U_\chi$의 고른 어림으로 누른 뒤 $\ln(x/d)$의 합을 $x - 1$로 누르는 것입니다.
:::

:::hint
$1 \le d \le \lfloor x \rfloor$이면 $x/d \ge 1$이고 $\ln(x/d) \ge 0$입니다. $\sum_{d=1}^{\lfloor x \rfloor} \ln(x/d) \le x - 1$입니다.
:::

:::proof
복소수의 유한 합은 [[complex-finite-sum|복소수의 유한 합]]의 번호를 "유한 합의"로, 디리클레 지표는 [[dirichlet-character|법 q 의 디리클레 지표]]의 번호를 "지표의"로 인용한다. $N = \lfloor x \rfloor$로 두면 $1 \le x$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $1 \le N$이고, $1 \le d \le N$인 정수 $d$에서 $d \le N \le x$이므로 $x/d$는 $1 \le x/d$인 실수이다. 그래서 [[natural-logarithm|자연로그]]의 (1)과 (3)에 의해 $0 \le \ln(x/d)$이다.

**(1).** $x \ge 1$이므로 $S_\chi$의 정의에 의해 $S_\chi(x) = \sum_{n=1}^{N} \chi(n)\Lambda(n)/n$이다. [[twisted-von-mangoldt-identity|지표를 곱한 폰 망골트 항등식]]의 (2)에 의해 이것은 $\sum_{d=1}^{N} \frac{\mu(d)\chi(d)}{d} \sum_{m=1}^{\lfloor x/d \rfloor} \frac{\chi(m)\ln m}{m}$이다. $1 \le d \le N$이면 $1 \le x/d$이므로 $U_\chi$의 정의에 의해 안쪽의 합은 $U_\chi(x/d)$이고, 유한 합의 (1)의 마지막 문장으로 (1)을 얻는다.

**(2).** $x \ge 1$이므로 $M_\chi(x) = \sum_{d=1}^{N} \mu(d)\chi(d)/d$이고, 유한 합의 (4)(선형성)에 의해 $J_\chi M_\chi(x) = \sum_{d=1}^{N} \frac{\mu(d)\chi(d)}{d} J_\chi$이다. 여기서 (1)의 등식을 빼면 유한 합의 (4)의 둘째 줄에 의해 $J_\chi M_\chi(x) - S_\chi(x) = R_\chi(x)$이고, 이것이 (2)이다.

**(3).** $1 \le d \le N$인 정수 $d$를 잡자. $y = x/d$는 $1 \le y$인 실수이므로 [[companion-series-of-dirichlet-characters|지표의 짝 급수]]의 (3)에 의해
$$
\begin{aligned}
&\Bigl|J_\chi - U_\chi\Bigl(\frac{x}{d}\Bigr)\Bigr| \\
&\quad \le \frac{2\varphi(q)\bigl(1 + \ln(x/d)\bigr)\, d}{x}
\end{aligned}
$$
이다. [[mobius-function|뫼비우스 함수]]의 (4)의 (iii)에 의해 $|\mu(d)| \le 1$이고 지표의 (3)에 의해 $|\chi(d)| \le 1$이므로, [[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 (5)에 의해 $R_\chi(x)$의 $d$번째 항의 크기는
$$
\begin{aligned}
&\frac{1}{d} \cdot \frac{2\varphi(q)\bigl(1 + \ln(x/d)\bigr)\, d}{x} \\
&\quad = \frac{2\varphi(q)}{x}\Bigl(1 + \ln\frac{x}{d}\Bigr)
\end{aligned}
$$
이하이다. 유한 합의 (7)과 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (3), (1), (2)에 의해
$$
\begin{aligned}
\bigl|R_\chi(x)\bigr| &\le \frac{2\varphi(q)}{x} \sum_{d=1}^{N} \Bigl(1 + \ln\frac{x}{d}\Bigr) \\
&= \frac{2\varphi(q)}{x} \Bigl(N + \sum_{d=1}^{N} \ln\frac{x}{d}\Bigr)
\end{aligned}
$$
이다. [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의 (4)에 의해 $\sum_{d=1}^{N} \ln(x/d) \le x - 1$이고 $\varphi(q)/x$는 양수이므로 첫째 부등식을 얻는다. 또 $N \le x$이므로 $N + x - 1 \le 2x - 1 < 2x$이고, 양변에 양수 $2\varphi(q)/x$를 곱하면 둘째 부등식을 얻는다.

**(4).** [[companion-series-of-dirichlet-characters|지표의 짝 급수]]의 (3)의 마지막 문장에 의해 $|J_\chi| \le 2\varphi(q)$이고, [[twisted-mobius-sum|지표를 곱한 뫼비우스 합]]의 (3)에 의해 $|M_\chi(x)| \le (1 + \varphi(q))/|L(1, \chi)|$이다. (2)와 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)의 둘째 부등식, 복소수의 절댓값의 (3)에 의해
$$
\begin{aligned}
\bigl|S_\chi(x)\bigr| &\le |J_\chi|\,\bigl|M_\chi(x)\bigr| + \bigl|R_\chi(x)\bigr| \\
&\le 2\varphi(q) \cdot \frac{1 + \varphi(q)}{|L(1, \chi)|} + 4\varphi(q)
\end{aligned}
$$
이다. 둘째 부등식에서 곱의 어림은 [[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)($0$ 이상인 수끼리의 곱)이고, $|R_\chi(x)| < 4\varphi(q)$는 (3)이다.
:::

## 예시와 반례

:::example[법 4 에서 S_χ(x) 와 (4)의 한계]
[[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)의 법 $4$의 지표 $\chi$에서 $\varphi(4) = 2$이고, [[l-value-of-character-mod-4|법 4 의 지표의 L(1, χ)]]의 (2)에 의해 $L(1, \chi) = \pi/4$입니다. 그래서 (4)의 한계는
$$
\frac{2 \cdot 2 \cdot 3}{\pi/4} + 8 = \frac{48}{\pi} + 8 \approx 23.28
$$
입니다. 프로그램으로 계산하면 $S_\chi(x)$는 $x = 10, 100, 1000, 10000$에서 $-0.200$, $-0.246$, $-0.255$, $-0.242$로, 한계보다 훨씬 작은 범위에 머뭅니다.
:::

:::example[주 지표에서는 (2)를 쓸 수 없다]
[[companion-series-of-dirichlet-characters|지표의 짝 급수]]의 (2)는 주 지표가 아닌 지표에서만 $J_\chi$를 정하므로, 주 지표 $\chi_0$에서는 (2)–(4)를 진술하지 않습니다. (1)은 주 지표에서도 성립하지만, [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (3)이 보이듯 $S_{\chi_0}(x)$는 유계가 아니라 $\ln x$와 상수만큼만 다릅니다.
:::

:::example[x = 1 에서]
$x = 1$이면 $N = 1$이고 $S_\chi(1) = \chi(1)\Lambda(1)/1 = 0$입니다. (1)의 오른쪽은 $d = 1$의 항 $U_\chi(1) = \chi(1)\ln 1/1 = 0$입니다. $M_\chi(1) = 1$이므로 (2)에서 $R_\chi(1) = J_\chi - U_\chi(1) = J_\chi$이고, (3)의 한계는 $2\varphi(q)(1 + 1 - 1)/1 = 2\varphi(q)$로 $|J_\chi| \le 2\varphi(q)$와 같습니다.
:::

## 역사와 맥락

Metamath 의 set.mm 은 디리클레 정리의 형식 증명에서 이 항목의 (4)를 "무한합 $S$의 값에 따른" 조건문 꼴로 둡니다. $L(1, \chi) \ne 0$이면 합 $\sum \chi(n)\Lambda(n)/n$이 유계이고, $L(1, \chi) = 0$이면 그 합에 $\ln x$를 더한 것이 유계라는 두 경우를 한 정리로 묶고, 뒤의 경우가 일어나지 않는다는 것을 보인 다음에 합이 늘 유계라는 정리를 얻습니다.

## 확인 질문

:::check[(3)의 한계가 $x$에 따라 어떻게 변합니까?]
$2\varphi(q)(\lfloor x \rfloor + x - 1)/x$에서 $\lfloor x \rfloor \le x$이므로 이 값은 $2\varphi(q)(2 - 1/x)$ 이하이고, $x$가 정수이면 정확히 그 값입니다. $x = 1$에서 $2\varphi(q)$이고 $x$가 커지면 $4\varphi(q)$에 가까워지지만 넘지 않습니다.
:::

:::check[법 3 의 지표에서 (4)의 한계는 얼마 이하입니까?]
법 $3$의 주 지표가 아닌 지표는 하나이고 $\varphi(3) = 2$입니다. [[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (1)에 의해 $L(1, \chi) \ge 7/20$이므로 한계는 $12/(7/20) + 8 = 240/7 + 8 \approx 42.3$ 이하입니다. 프로그램으로 계산한 $L(1, \chi) \approx 0.6046$을 넣으면 한계는 약 $27.85$입니다.
:::
