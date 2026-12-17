---
title: 지표를 곱한 합의 예
title_en: Examples of Twisted Sums
aliases: [법 4 의 M_χ 와 S_χ, 법 5 의 S_χ, examples of twisted Möbius and von Mangoldt sums]
kind: proposition
field: number-theory
msc: ["11N13"]
level: undergrad
summary: 법 4 의 주 지표가 아닌 지표 χ 에서 x = 5 의 뫼비우스 항등식의 항을 분수로 더해 1 을 얻고, M_χ(5) = 17/15, M_χ(10) = 134/105 를 계산한다. x = 10 에서 S_χ 와 주 지표의 S 를 로그로 적고, 두 값의 합과 차의 절반이 각각 법 4 로 1 과 3 인 n 의 Λ(n)/n 의 합이라는 것을 본다. 법 5 에서 2 의 값이 i 인 지표의 S_χ(10) 은 실수가 아닌 복소수이다.
requires: [real-number-arithmetic, floor-function, natural-logarithm, laws-of-logarithm, complex-field, complex-finite-sum, mobius-function, von-mangoldt-function, dirichlet-character, dirichlet-characters-examples, dirichlet-l-value-at-one, twisted-mobius-sum, von-mangoldt-sum-for-principal-character, euler-phi-function, l-value-of-character-mod-4, products-and-conjugates-of-dirichlet-characters]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:413689, dchrmusum2; set.mm:414264, dchrvmasumif"
    checked: original
    note: "set.mm 의 dchrmusum2(413689)와 dchrvmasumif(414264)는 이 항목이 작은 x 에서 계산하는 두 합 Σ X(d)μ(d)/d 와 Σ X(n)Λ(n)/n 을 양의 실수 x 의 함수로 두고 O(1) 꼴로 진술한다. 이 항목은 그 합들을 법 4 와 법 5 의 지표, x = 5, 10 에서 계산한 것이다."
  - ref: dirichlet-1837-arithmetic-progressions
    loc: "§. 6, main.tex:746–788 (p.13–14)"
    checked: original
    note: "출처(§. 6, main.tex:746–788, p.13–14)는 법이 소수 p 인 경우에 1, Ω, …, Ω^{p−2} 에 대응하는 식들에 차례로 1, Ω^{−γ_m}, …, Ω^{−(p−2)γ_m} 을 곱해 더하고, 그 계수의 합이 q^h ≡ m (mod p) 일 때 p − 1, 아니면 0 이라는 것으로 첫째 항이 m 인 등차수열의 항만 남긴다. 이 항목의 (4)는 법 4 의 두 지표로 같은 골라내기를 합과 차로 한 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 4 의 뫼비우스 항등식 계산과 set.mm 근거 줄을 확인"
updated: 2026-12-17
---

:::statement
법 $4$와 법 $5$의 지표와 그 값은 [[dirichlet-characters-examples|디리클레 지표의 예]]의 (2), (3)의 것이고, 주 지표 $\chi_0$는 [[dirichlet-character|법 q 의 디리클레 지표]], 부분합 $T_\chi$는 [[dirichlet-l-value-at-one|L(1, χ)]], $M_\chi$는 [[twisted-mobius-sum|지표를 곱한 뫼비우스 합]], $S_\chi$는 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 것이다. 뫼비우스 함수 $\mu$, 폰 망골트 함수 $\Lambda$, 자연로그 $\ln$은 [[mobius-function|뫼비우스 함수]], [[von-mangoldt-function|폰 망골트 함수]], [[natural-logarithm|자연로그]]의 것이다. 복소수 자리에 쓴 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 읽는다.

$\chi$를 법 $4$의 주 지표가 아닌 지표, $\chi_0$를 법 $4$의 주 지표라 하자. 다음이 성립한다.

1. ($x = 5$의 뫼비우스 항등식)
   $$
   \begin{aligned}
   &\sum_{d=1}^{5} \frac{\mu(d)\chi(d)}{d}\, T_\chi\Bigl(\frac{5}{d}\Bigr) \\
   &\quad = \frac{13}{15} + \frac{1}{3} - \frac{1}{5} = 1
   \end{aligned}
   $$
   이고, $M_\chi(5) = 17/15$이다.
2. ($M_\chi(10)$) $M_\chi(10) = 1 + \frac13 - \frac15 + \frac17 = \frac{134}{105}$이다.
3. ($x = 10$의 폰 망골트 합)
   $$
   \begin{aligned}
   S_\chi(10) &= -\frac{2\ln 3}{9} + \frac{\ln 5}{5} \\
   &\quad - \frac{\ln 7}{7}, \\
   S_{\chi_0}(10) &= \frac{4\ln 3}{9} + \frac{\ln 5}{5} \\
   &\quad + \frac{\ln 7}{7}
   \end{aligned}
   $$
   이다.
4. (합과 차) $\frac12\bigl(S_{\chi_0}(10) + S_\chi(10)\bigr) = \frac{\ln 5}{5} + \frac{\ln 3}{9}$이고, 이것은 $n = 1, 5, 9$에서 $\Lambda(n)/n$을 더한 것이다. $\frac12\bigl(S_{\chi_0}(10) - S_\chi(10)\bigr) = \frac{\ln 3}{3} + \frac{\ln 7}{7}$이고, 이것은 $n = 3, 7$에서 $\Lambda(n)/n$을 더한 것이다. $1 \le n \le 10$인 정수 가운데 법 $4$로 $1$인 것은 $1, 5, 9$이고 $3$인 것은 $3, 7$이다.
5. (법 $5$) $2$에서의 값이 $i$인 법 $5$의 지표 $\eta$에서
   $$
   \begin{aligned}
   S_\eta(10) &= -\frac{\ln 2}{4} - \frac{\ln 3}{9} \\
   &\quad + \Bigl(\frac{3\ln 2}{8} - \frac{\ln 3}{3} \\
   &\qquad + \frac{\ln 7}{7}\Bigr) i
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\chi$ be the non-principal and $\chi_0$ the principal character modulo $4$.

1. $\sum_{d=1}^{5} \frac{\mu(d)\chi(d)}{d} T_\chi(5/d) = \frac{13}{15} + \frac13 - \frac15 = 1$, and $M_\chi(5) = 17/15$.
2. $M_\chi(10) = 1 + \frac13 - \frac15 + \frac17 = \frac{134}{105}$.
3. $S_\chi(10) = -\frac{2\ln 3}{9} + \frac{\ln 5}{5} - \frac{\ln 7}{7}$ and $S_{\chi_0}(10) = \frac{4\ln 3}{9} + \frac{\ln 5}{5} + \frac{\ln 7}{7}$.
4. $\frac12(S_{\chi_0}(10) + S_\chi(10)) = \frac{\ln 5}{5} + \frac{\ln 3}{9}$, the sum of $\Lambda(n)/n$ over $n = 1, 5, 9$, and $\frac12(S_{\chi_0}(10) - S_\chi(10)) = \frac{\ln 3}{3} + \frac{\ln 7}{7}$, the sum over $n = 3, 7$.
5. For the character $\eta$ modulo $5$ with $\eta(2) = i$, $S_\eta(10) = -\frac{\ln 2}{4} - \frac{\ln 3}{9} + \bigl(\frac{3\ln 2}{8} - \frac{\ln 3}{3} + \frac{\ln 7}{7}\bigr) i$.
:::

## 직관

(1)은 [[twisted-mobius-sum|지표를 곱한 뫼비우스 합]]의 (1)이 작은 $x$에서 실제로 $1$이 되는 것을 분수로 봅니다. $\mu(d)\chi(d)$가 $0$이 아닌 $d$만 남고, 각 $T_\chi(5/d)$는 짧은 부분합입니다.

(3)과 (4)는 지표가 무엇을 하는지 보여 줍니다. 주 지표는 홀수인 $n$의 항을 모두 더하고, 주 지표가 아닌 지표는 법 $4$로 $1$인 항은 더하고 $3$인 항은 뺍니다. 그래서 두 합을 더해 반으로 나누면 법 $4$로 $1$인 $n$의 항만 남고, 빼서 반으로 나누면 $3$인 항만 남습니다. 지표를 곱한 합들로 한 잉여류의 합을 골라낼 수 있는 것입니다.

(5)는 실수값이 아닌 지표에서 $S_\eta(x)$가 실수가 아닌 복소수일 수 있다는 것을 봅니다.

## 증명

:::idea
모두 정의를 펼쳐 계산합니다. 지표의 값은 디리클레 지표의 예에서, 뫼비우스 함수와 폰 망골트 함수의 값은 소수의 거듭제곱에서의 값으로 읽습니다.
:::

:::proof
**값.** [[mobius-function|뫼비우스 함수]]의 (3)에 의해 $\mu(1) = 1$, $\mu(3) = \mu(5) = \mu(7) = -1$, $\mu(9) = 0$이다. [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (i)에 의해 $\Lambda(1) = 0$, $\Lambda(2) = \Lambda(4) = \Lambda(8) = \ln 2$, $\Lambda(3) = \Lambda(9) = \ln 3$, $\Lambda(5) = \ln 5$, $\Lambda(7) = \ln 7$이고, (1)의 (iii)에 의해 서로 다른 두 소수로 나누어떨어지는 $6$과 $10$에서 $\Lambda$는 $0$이다. [[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)에 의해 $\chi$는 짝수에서 $0$이고, $\chi(1) = \chi(5) = \chi(9) = 1$, $\chi(3) = \chi(7) = -1$이다. [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\chi_0$는 짝수에서 $0$, 홀수에서 $1$이다.

**(1).** $d = 2, 4$에서 $\chi(d) = 0$이므로 항이 $0$이다. $\mu(1)\chi(1) = 1$, $\mu(3)\chi(3) = (-1)(-1) = 1$, $\mu(5)\chi(5) = (-1) \cdot 1 = -1$이다. [[floor-function|바닥 함수]]에 의해 $\lfloor 5 \rfloor = 5$, $\lfloor 5/3 \rfloor = \lfloor 1 \rfloor = 1$이므로 $T_\chi$의 정의에서 $T_\chi(5) = 1 + 0 - \frac13 + 0 + \frac15 = \frac{13}{15}$이고 $T_\chi(5/3) = T_\chi(1) = \chi(1)/1 = 1$이다. 그래서 (1)의 합은 $\frac{13}{15} + \frac13 \cdot 1 - \frac15 \cdot 1 = \frac{13 + 5 - 3}{15} = 1$이다. 또 $M_\chi(5) = 1 + \frac13 - \frac15 = \frac{17}{15}$이다.

**(2).** $1 \le d \le 10$에서 $\mu(d)\chi(d) \ne 0$인 $d$는 $\chi(d) \ne 0$인 홀수 가운데 $\mu(d) \ne 0$인 $1, 3, 5, 7$이고, $\mu(7)\chi(7) = (-1)(-1) = 1$이다. 그래서 $M_\chi(10) = 1 + \frac13 - \frac15 + \frac17 = \frac{105 + 35 - 21 + 15}{105} = \frac{134}{105}$이다.

**(3).** $1 \le n \le 10$에서 $\Lambda(n) \ne 0$이고 $n$이 홀수인 것은 $3, 5, 7, 9$뿐이다. 짝수 $n$에서는 $\chi(n) = \chi_0(n) = 0$이므로 두 합은 이 넷의 항만의 합이다. 그래서
$$
\begin{aligned}
S_\chi(10) &= -\frac{\ln 3}{3} + \frac{\ln 5}{5} \\
&\quad - \frac{\ln 7}{7} + \frac{\ln 3}{9}, \\
S_{\chi_0}(10) &= \frac{\ln 3}{3} + \frac{\ln 5}{5} \\
&\quad + \frac{\ln 7}{7} + \frac{\ln 3}{9}
\end{aligned}
$$
이고, $-\frac{\ln 3}{3} + \frac{\ln 3}{9} = -\frac{2\ln 3}{9}$, $\frac{\ln 3}{3} + \frac{\ln 3}{9} = \frac{4\ln 3}{9}$이다.

**(4).** (3)의 두 줄을 더하면 $\frac{2\ln 3}{9} + \frac{2\ln 5}{5}$이고 빼면 $\frac{6\ln 3}{9} + \frac{2\ln 7}{7}$이므로, 반으로 나누면 두 등식을 얻는다. $\Lambda(1) = 0$, $\Lambda(5)/5 = \ln 5/5$, $\Lambda(9)/9 = \ln 3/9$이고 $\Lambda(3)/3 = \ln 3/3$, $\Lambda(7)/7 = \ln 7/7$이므로 뒤의 두 문장이 성립하고, 마지막 문장은 $1, \dots, 10$을 $4$로 나눈 나머지를 보면 된다.

**(5).** 디리클레 지표의 예의 (3)을 $\omega = i$로 쓰면 $\eta$의 값은 $n$이 법 $5$로 $1, 2, 3, 4, 0$이면 차례로 $1, i, i^3 = -i, i^2 = -1, 0$이다. $1 \le n \le 10$에서 $\Lambda(n) \ne 0$인 $n$은 $2, 3, 4, 5, 7, 8, 9$이고 $\eta(5) = 0$이므로
$$
\begin{aligned}
S_\eta(10) &= \frac{i \ln 2}{2} - \frac{i \ln 3}{3} - \frac{\ln 2}{4} \\
&\quad + \frac{i \ln 7}{7} - \frac{i \ln 2}{8} - \frac{\ln 3}{9}
\end{aligned}
$$
이다. 여기서 $7 \equiv 2$, $8 \equiv 3$, $9 \equiv 4 \pmod 5$를 썼다. $\frac{\ln 2}{2} - \frac{\ln 2}{8} = \frac{3\ln 2}{8}$이므로 (5)를 얻는다.
:::

## 예시와 반례

:::example[법 4 의 M_χ(x) 와 그 한계]
[[l-value-of-character-mod-4|법 4 의 지표의 L(1, χ)]]의 (2)에 의해 $L(1, \chi) = \pi/4$이고 $\varphi(4) = 2$이므로, 지표를 곱한 뫼비우스 합의 (3)의 한계는 $3/(\pi/4) = 12/\pi \approx 3.82$입니다. (2)의 $M_\chi(10) = 134/105 \approx 1.276$은 그 안에 있습니다. 프로그램으로 계산하면 $M_\chi(x)$는 $x = 100, 1000, 10000$에서 $1.288$, $1.278$, $1.270$이고, $L(1, \chi) M_\chi(x)$는 $x = 10, 100, 1000, 10000$에서 $1$과 $0.012$ 이내로 차이 납니다. 지표를 곱한 뫼비우스 합의 (2)의 한계 $\varphi(4)\lfloor x \rfloor/x$는 이 $x$들에서 $2$입니다.
:::

:::example[법 4 와 법 5 의 S_χ(x) 의 크기]
(3)에서 $S_\chi(10) \approx -0.2002$이고 $S_{\chi_0}(10) \approx 1.0881$입니다. 프로그램으로 계산하면 $x = 100, 1000, 10000$에서 $S_\chi(x)$는 $-0.246$, $-0.255$, $-0.242$로 작은 범위에 머물고, $S_{\chi_0}(x)$는 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (3)이 말하는 대로 $\ln x$를 따라 커집니다. (5)의 $S_\eta(10) \approx -0.2954 + 0.1717i$이고, $x = 100, 1000, 10000$에서 $S_\eta(x)$는 약 $-0.188 + 0.082i$, $-0.148 + 0.118i$, $-0.155 + 0.087i$입니다.
:::

:::example[(4)의 합과 차를 쓰지 않으면]
(3)의 $S_\chi(10)$은 법 $4$로 $1$인 $n$의 항의 합에서 $3$인 $n$의 항의 합을 뺀 것이고, $S_{\chi_0}(10)$은 두 합을 더한 것입니다. 어느 하나만으로는 두 합을 따로 알 수 없고, 두 값을 함께 쓸 때에야 $\frac{\ln 5}{5} + \frac{\ln 3}{9} \approx 0.4440$과 $\frac{\ln 3}{3} + \frac{\ln 7}{7} \approx 0.6442$로 나뉩니다.
:::

## 역사와 맥락

디리클레는 1837 년의 논문에서 법이 소수 $p$일 때 지표에 대응하는 식들에 $1$의 거듭제곱근을 곱해 더하는 방법으로, 첫째 항이 $m$인 등차수열의 항만 남겼습니다. 법 $4$에서는 지표가 둘뿐이라 합과 차 하나씩으로 두 잉여류가 나뉩니다.

## 확인 질문

:::check[(1)에서 $d = 3$의 항은 왜 $\frac13$입니까?]
$\mu(3)\chi(3)/3 = (-1)(-1)/3 = 1/3$이고, $5/3$의 바닥이 $1$이라 $T_\chi(5/3) = \chi(1)/1 = 1$이기 때문입니다.
:::

:::check[$S_\eta(10)$의 켤레는 어떤 지표의 값입니까?]
$2$에서의 값이 $-i$인 지표 $\overline{\eta}$입니다. [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1)에 의해 $\overline{\eta}$도 법 $5$의 지표이고 $\overline{\eta}(n) = \overline{\eta(n)}$입니다. $\Lambda(n)/n$은 실수이므로 $S_{\overline{\eta}}(10)$은 (5)의 증명에서 $i$를 모두 $-i$로 바꾼 식이고, 그 값은 (5)의 식의 허수부의 부호를 바꾼 $\overline{S_\eta(10)}$입니다.
:::
