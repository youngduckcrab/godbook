---
title: √d 의 연분수
title_en: The Continued Fraction of √d
aliases: [제곱근의 연분수, √d 의 연분수 전개, √d 의 주기, continued fraction of a square root, continued fraction expansion of square root of d]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 제곱수가 아닌 자연수 d 에서 a₀ = ⌊√d⌋ 로 두면 a₀ + √d 는 환원 이차 무리수이고 순순환이다. 그래서 √d 의 연분수 전개는 첫째 항부터 되풀이하고, 가장 작은 주기를 L 이라 하면 √d = [a₀; a₁, …, a_{L−1}, 2a₀ 가 되풀이] 이다. 1 ≤ k ≤ L − 1 에서 a_k < 2a₀ 이고 a_k = a_{L−k} 이며, k ≥ 1 에서 r_k = a₀ + √d 인 것은 정확히 L 이 k 를 나눌 때이다.
requires: [prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, floor-function, divisibility, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, expansion-converges-to-number, rational-iff-terminating-expansion, uniqueness-of-continued-fraction-expansion, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, quadratic-irrational, periodic-continued-fraction, lagrange-continued-fraction-theorem, reduced-quadratic-irrational, galois-reversal-theorem, galois-purely-periodic-criterion]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절, 纯循环连分数 소절의 推论과 증명, continued-fraction.md:1641–1677과 例子：√74 的连分数展开, 1679–1705; Pell 方程, 求解方法 절, Pell 方程 소절, pell-equation.md:232–242와 둘째 定理와 증명, pell-equation.md:260–264"
    checked: original
    note: "출처의 推论(1643–1650행)은 √r 가 무리수인 유리수 r > 1 에 대하여 √r = [⌊√r⌋, a_1, …, a_ℓ, 2⌊√r⌋ 가 되풀이] 이고 1 ≤ k ≤ ℓ 에서 a_k = a_{ℓ+1−k} 라고 진술한다. 이 항목은 r 를 제곱수가 아닌 자연수 d 로 두고, 마디의 길이를 가장 작은 주기 L 로 잡아 출처의 ℓ + 1 을 L 로 적는다. 출처의 증명(1652–1677행)은 ⌊√r⌋ + √r 가 갈루아의 순순환 판정의 조건을 만족해 순순환이라는 것, 그 값의 '倒数负共轭' 1/(√r − ⌊√r⌋) 이 뒤집은 마디의 순순환 연분수라는 것, 그리고 연분수 표현의 유일성으로 두 표현의 항을 맞대는 것으로 이루어지고, 이 항목의 (1)과 (4)의 증명이 같은 길을 간다. 출처는 ⌊√r⌋ + √r 의 표현(1656행)의 첫 항 다음의 항이 √r 의 항과 같다는 것을 1671–1674행의 등식으로 적고 그 까닭은 적지 않으며, 이 항목은 그것을 (1)로 진술하고 실수의 연분수 전개의 (7)로 보인다. Pell 方程 문서(239행)는 같은 꼴을 마디 a_1, …, a_{ℓ−1}, 2⌊√D⌋(길이 ℓ)로 적고, '그 ℓ번째 완전몫이 ⌊√D⌋ + √D 이다'(242행)라고 적는다. 둘째 定理(260–264행)는 Q_k = 1 이면 ℓ 이 k 를 나눈다는 것을, Q_k = 1 인 완전몫 P_k + √D 가 환원이어서 P_k = ⌊√D⌋ 이고 따라서 그 완전몫이 ℓ번째 완전몫과 같다는 것으로 보인다. 이 항목의 (2)와 (3)의 ⇒ 방향이 같은 논법이다. 예시 '$\\sqrt{19} = [4; \\overline{2, 1, 3, 1, 2, 8}]$'은 출처의 예 '例子：√74 的连分数展开'(1679–1705행)와 같은 발상이다: 그 예는 √74 의 완전몫을 (P + √74)/Q 꼴로 차례로 구해 다섯째 완전몫 8 + √74 에서 √74 = [8; 1, 1, 1, 1, 16 이 되풀이] 를 얻고, 마지막 항 16 = 2 · 8 앞의 1, 1, 1, 1 은 앞뒤로 같다. 반례 '$k = 0$에서: $\\sqrt{19}$는 환원이 아니다'가 짚는 k = 0 의 제외는 Pell 方程 문서 264행의 '除了第 0 个余项，所有其他余项都是纯循环连分数'와 같은 구분이다."
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, Definition 5.5.1 다음 문단 (p.111)
    checked: original
    note: "출처 p.111 의 문단은 √2 의 연분수 [1, 2, 2, 2, …] 와 √389 의 연분수 [19, 1, 2, 1, 1, 1, 1, 2, 1, 38, 1, 2, 1, 1, 1, 1, 2, 1, 38, …] 을 적고, [1, 2, 1, 1, 1, 1, 2, 1, 38] 의 무늬가 계속 되풀이되는지 묻는다. 그 마디는 이 항목의 (3)(4)의 꼴이다: 38 = 2 · 19 이고 앞의 여덟 항 1, 2, 1, 1, 1, 1, 2, 1 은 앞뒤로 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것, $L \mid k$는 [[divisibility|나누어떨어짐 (약수와 배수)]]의 것이다. 실수의 연분수 전개는 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것, 무한 단순 연분수와 그 값은 [[infinite-continued-fraction|무한 단순 연분수]]의 것, 꼬리와 완전몫 $r_n$은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 것이다. 주기, 가장 작은 주기, 순순환과 윗줄 기호는 [[periodic-continued-fraction|주기 연분수]]의 것이고, 켤레 $\alpha'$은 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]와 [[quadratic-irrational|이차 무리수]]의 것, 환원 이차 무리수는 [[reduced-quadratic-irrational|환원 이차 무리수]]의 것이다.

**설정.** $d$를 제곱수가 아닌 자연수라 하자. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $d \ge 2$이고 $a_0 < \sqrt{d} < a_0 + 1$인 자연수 $a_0$이 하나 있으며 $a_0 = \lfloor \sqrt{d} \rfloor$이다. $\sqrt{d}$는 무리수이므로 그 연분수 전개는 무한 단순 연분수이다. 그 항을 $a_0, a_1, a_2, \dots$(첫 항은 위의 $a_0$이다), 완전몫을 $r_0, r_1, r_2, \dots$로 쓴다. $\sqrt{d} = \dfrac{0 + \sqrt{d}}{1}$이고 $1 \mid d - 0^2$이므로, $P_k$, $Q_k$를 $(0, 1, d)$에서 시작한 $\sqrt{d}$의 $P_k$, $Q_k$([[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 (1))라 하자. 곧 $P_0 = 0$, $Q_0 = 1$이고, $0$ 이상인 모든 $k$에서 $P_k$, $Q_k$는 정수이고 $Q_k \ne 0$이며 $r_k = \dfrac{P_k + \sqrt{d}}{Q_k}$이다.

다음이 성립한다.

1. ($a_0 + \sqrt{d}$) $a_0 + \sqrt{d}$는 환원 이차 무리수이고 그 연분수 전개는 순순환이다. 그 전개의 항은 차례로 $2a_0, a_1, a_2, \dots$이고, $1$ 이상인 모든 $n$에서 그 $n$번째 완전몫은 $r_n$이다.
2. (완전몫) $1$ 이상인 모든 $k$에서 $r_k$는 환원 이차 무리수이고, $1 \le P_k \le a_0$, $1 \le Q_k \le 2a_0$, $a_k \le 2a_0$이다. 또 $k \ge 1$이면 다음 셋은 서로 같다.
   - (i) $a_k = 2a_0$이다.
   - (ii) $Q_k = 1$이다.
   - (iii) $r_k = a_0 + \sqrt{d}$이다.
3. (주기) $\sqrt{d}$의 연분수 전개는 주기적이다. 그 가장 작은 주기를 $L$이라 하면 전개는 $1$부터 주기 $L$을 갖고 $0$부터는 어떤 주기도 갖지 않는다. $k \ge 1$이면 $r_k = a_0 + \sqrt{d}$인 것, 곧 $a_k = 2a_0$인 것은 정확히 $L \mid k$일 때이다. 따라서 $a_L = 2a_0$이고 $1 \le k \le L - 1$이면 $a_k < 2a_0$이며,
   $$
   \sqrt{d} = [a_0; \overline{a_1, \dots, a_{L-1}, 2a_0}]
   $$
   이다($L = 1$이면 $\sqrt{d} = [a_0; \overline{2a_0}]$). $L$은 $a_k = 2a_0$인 가장 작은 자연수 $k$이다.
4. (회문) $1 \le k \le L - 1$인 모든 $k$에서 $a_k = a_{L - k}$이다.
:::

:::english
Arithmetic and order of real numbers are those of [[real-number-arithmetic]], [[real-order-axioms]] and [[order-properties-of-reals]], the floor $\lfloor x \rfloor$ is that of [[floor-function]], and $L \mid k$ is that of [[divisibility]]. The continued fraction expansion of a real number is that of [[continued-fraction-algorithm]], infinite simple continued fractions and their values are those of [[infinite-continued-fraction]], and tails and complete quotients $r_n$ are those of [[continued-fraction-tail]]. Periods, the least period, purely periodic continued fractions and the overline notation are those of [[periodic-continued-fraction]], conjugates $\alpha'$ are those of [[quadratic-field-in-reals]] and [[quadratic-irrational]], and reduced quadratic irrationals are those of [[reduced-quadratic-irrational]].

**Setting.** Let $d$ be a natural number that is not a perfect square. By (3) of [[irrationality-of-square-root-of-nonsquare]], $d \ge 2$ and there is exactly one natural number $a_0$ with $a_0 < \sqrt{d} < a_0 + 1$, and $a_0 = \lfloor \sqrt{d} \rfloor$. Since $\sqrt{d}$ is irrational, its continued fraction expansion is an infinite simple continued fraction; write $a_0, a_1, a_2, \dots$ for its terms (the first is the $a_0$ above) and $r_0, r_1, r_2, \dots$ for its complete quotients. Since $\sqrt{d} = \dfrac{0 + \sqrt{d}}{1}$ and $1 \mid d - 0^2$, let $P_k$, $Q_k$ be the $P_k$, $Q_k$ of $\sqrt{d}$ starting from $(0, 1, d)$ ((1) of [[lagrange-continued-fraction-theorem]]). Thus $P_0 = 0$, $Q_0 = 1$, and for every $k \ge 0$ the numbers $P_k$, $Q_k$ are integers, $Q_k \ne 0$, and $r_k = \dfrac{P_k + \sqrt{d}}{Q_k}$.

Then:

1. ($a_0 + \sqrt{d}$) $a_0 + \sqrt{d}$ is a reduced quadratic irrational and its continued fraction expansion is purely periodic. The terms of that expansion are $2a_0, a_1, a_2, \dots$, and for every $n \ge 1$ its $n$th complete quotient is $r_n$.
2. (Complete quotients) For every $k \ge 1$, $r_k$ is a reduced quadratic irrational, $1 \le P_k \le a_0$, $1 \le Q_k \le 2a_0$, and $a_k \le 2a_0$. Moreover, for $k \ge 1$ the following are equivalent.
   - (i) $a_k = 2a_0$.
   - (ii) $Q_k = 1$.
   - (iii) $r_k = a_0 + \sqrt{d}$.
3. (Period) The continued fraction expansion of $\sqrt{d}$ is periodic. If $L$ is its least period, the expansion has period $L$ from $1$ on and has no period from $0$ on. For $k \ge 1$, $r_k = a_0 + \sqrt{d}$, that is $a_k = 2a_0$, holds if and only if $L \mid k$. Hence $a_L = 2a_0$, $a_k < 2a_0$ for $1 \le k \le L - 1$, and
   $$
   \sqrt{d} = [a_0; \overline{a_1, \dots, a_{L-1}, 2a_0}]
   $$
   (if $L = 1$, then $\sqrt{d} = [a_0; \overline{2a_0}]$). $L$ is the least natural number $k$ with $a_k = 2a_0$.
4. (Palindrome) $a_k = a_{L - k}$ for every $1 \le k \le L - 1$.
:::

## 직관

$\sqrt{d}$는 환원 이차 무리수가 아닙니다. 켤레 $-\sqrt{d}$가 $-1$보다 작기 때문입니다. 그런데 정수 $a_0$을 더한 $a_0 + \sqrt{d}$는 $1$보다 크고 켤레 $a_0 - \sqrt{d}$가 $-1$과 $0$ 사이에 있어서 환원입니다. 정수를 더해도 첫 항만 바뀌고 그 뒤의 항과 완전몫은 그대로이므로, [[galois-purely-periodic-criterion|갈루아의 순순환 판정]]에 의해 $\sqrt{d}$의 전개는 첫 항을 뺀 나머지가 처음부터 되풀이합니다. 되풀이되는 마디의 끝은 $a_0 + \sqrt{d}$로 돌아오는 자리이고, 그 바닥 $2a_0$이 마디의 마지막 항입니다.

마디의 나머지 부분이 앞뒤로 같은 것은 [[galois-reversal-theorem|갈루아의 뒤집기 정리]]에서 나옵니다. $a_0 + \sqrt{d}$의 주기를 뒤집은 수는 $-\dfrac{1}{a_0 - \sqrt{d}} = \dfrac{1}{\sqrt{d} - a_0}$이고, 이것은 바로 $\sqrt{d}$에서 첫 항을 떼고 뒤집은 $r_1$입니다. 그래서 마디 $2a_0, a_1, \dots, a_{L-1}$을 거꾸로 읽은 $a_{L-1}, \dots, a_1, 2a_0$이 $r_1$의 전개, 곧 $a_1, a_2, \dots, a_L$과 같습니다.

$2a_0$이 마디 안에서 가장 크다는 것은 표준꼴로 보입니다. 완전몫 $\dfrac{P_k + \sqrt{d}}{Q_k}$가 환원이면 $P_k \le a_0$이고 $Q_k \ge 1$이어서 값이 $a_0 + \sqrt{d}$를 넘지 못하고, $Q_k \ge 2$이면 그 절반도 넘지 못합니다.

## 증명

:::idea
(1)은 [[reduced-quadratic-irrational|환원 이차 무리수]]의 (2)와 갈루아의 순순환 판정, 그리고 정수를 더해도 첫 항 뒤의 전개가 그대로라는 [[continued-fraction-algorithm|실수의 연분수 전개]]의 (7)이다. (2)는 환원 이차 무리수의 (1)(iii)의 정수 부등식에서 $Q_k = 1$인지 $Q_k \ge 2$인지 나눈다. (3)은 $a_0 + \sqrt{d}$의 전개와 $\sqrt{d}$의 전개가 $1$번부터 같다는 것으로 주기를 옮긴다. (4)는 뒤집기 정리의 값을 [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]으로 항의 등식으로 바꾼다.
:::

:::hint
$Q_k \ge 2$이면 $r_k \le \dfrac{a_0 + \sqrt{d}}{2} < a_0 + \dfrac{1}{2}$이다.
:::

:::hint
$a_0 + \sqrt{d}$의 전개가 $0$부터 주기 $\ell$을 가지면 $\sqrt{d}$의 전개는 $1$부터 주기 $\ell$을 갖고, 거꾸로 $\sqrt{d}$의 전개가 $1$부터 주기 $\ell$을 가지면 $a_0 + \sqrt{d}$의 전개도 $1$부터 주기 $\ell$을 가지며, 그것은 환원이므로 $0$부터 주기 $\ell$을 갖는다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)은 [[prime-number|소수]]의 진술에서 받아들인 것이고, 정수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 실수의 부등식으로 쓴다. [[expansion-converges-to-number|연분수 전개의 수렴]]의 (2)에 의해 실수의 전개 과정의 $n$번째 값은 그 전개의 $n$번째 완전몫과 같으므로, 아래에서 둘을 구별하지 않는다. 특히 $r_0 = \sqrt{d}$이다. $\sqrt{d}$의 연분수 전개를 $a$로, $a_0 + \sqrt{d}$의 연분수 전개를 $b$로 쓰고, $b$의 완전몫을 $r^b_n$으로 쓴다.

**(1)** [[reduced-quadratic-irrational|환원 이차 무리수]]의 (2)를 $D = d$, $P = a_0$에 쓰면 $a_0 + \sqrt{d}$는 환원 이차 무리수이다. [[galois-purely-periodic-criterion|갈루아의 순순환 판정]]의 (3)에 의해 $b$는 순순환이다. [[continued-fraction-algorithm|실수의 연분수 전개]]의 (7)을 $x = \sqrt{d}$, $m = a_0$에 쓰면($\sqrt{d} \notin \mathbb{Z}$이고 전개는 멈추지 않는다) $b$는 $a_0 + a_0, a_1, a_2, \dots$이고, $1$ 이상인 모든 $n$에서 $a_0 + \sqrt{d}$의 전개 과정의 $n$번째 값은 $\sqrt{d}$의 것과 같다. 곧 $b_0 = 2a_0$이고 $n \ge 1$에서 $b_n = a_n$, $r^b_n = r_n$이다.

**(2)** $k \ge 1$이라 하자. 갈루아의 순순환 판정의 (2)를 환원 이차 무리수 $a_0 + \sqrt{d}$에 쓰면 $r^b_k$는 환원이고, (1)에 의해 $r^b_k = r_k$이므로 $r_k$는 환원 이차 무리수이다. $r_k = \dfrac{P_k + \sqrt{d}}{Q_k}$이고 $P_k$, $Q_k$는 정수이며 $Q_k \ne 0$이므로, 환원 이차 무리수의 (1)의 (i)⇒(iii)을 $D = d$, $m = a_0$에 쓰면 $1 \le P_k \le a_0$이고 $a_0 + 1 - P_k \le Q_k \le a_0 + P_k$이다. $P_k \le a_0$이므로 $Q_k \ge 1$이고, $P_k \le a_0$이므로 $Q_k \le 2a_0$이다.

$Q_k = 1$인 경우를 본다. $r_k = P_k + \sqrt{d}$가 환원이므로 환원 이차 무리수의 (2)에 의해 $P_k = a_0$이고 $r_k = a_0 + \sqrt{d}$이다. $a_0 \le \sqrt{d} < a_0 + 1$에서 $2a_0 \le a_0 + \sqrt{d} < 2a_0 + 1$이므로(순서 (2)(ii)) [[floor-function|바닥 함수]]의 (1)에 의해 $\lfloor r_k \rfloor = 2a_0$이다. [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (3)에 의해 $a_k = \lfloor r_k \rfloor = 2a_0$이다.

$Q_k \ge 2$인 경우를 본다. $P_k + \sqrt{d} > 0$이고 $0 < \dfrac{1}{Q_k} \le \dfrac{1}{2}$이므로(순서 (6)(ii)와 (4)(iii))
$$
\begin{aligned}
r_k &= \frac{P_k + \sqrt{d}}{Q_k} \le \frac{a_0 + \sqrt{d}}{2} \\
&< \frac{2a_0 + 1}{2} = a_0 + \frac{1}{2} < a_0 + 1
\end{aligned}
$$
이다. 바닥 함수의 (1)(ii)에 의해 $\lfloor r_k \rfloor < a_0 + 1$이고, 정수이므로 (Z1)에 의해 $a_k = \lfloor r_k \rfloor \le a_0$이다. $a_0 \ge 1$이므로 $a_0 < 2a_0$이고, 따라서 $a_k < 2a_0$이다.

$Q_k \ge 1$이므로 두 경우가 전부이다. 어느 경우든 $a_k \le 2a_0$이다. (ii)⇒(iii)⇒(i)은 첫째 경우에서 보였다. (i)⇒(ii): $a_k = 2a_0$이면 둘째 경우가 아니므로 $Q_k = 1$이다. (iii)⇒(ii): $r_k = a_0 + \sqrt{d} = \dfrac{a_0 + \sqrt{d}}{1}$이고, 라그랑주의 연분수 정리의 (1)에 의해 $r_k = \dfrac{P + \sqrt{d}}{Q}$, $Q \ne 0$인 유리수의 쌍 $(P, Q)$는 하나뿐이므로 $Q_k = 1$이다.

**(3)** $b$는 순순환이므로 $0$부터 주기 $\ell$을 갖는 자연수 $\ell$이 있다. $k \ge 1$에서 $b_k = a_k$이므로 [[periodic-continued-fraction|주기 연분수]]의 (2)(iii)을 $N = 1$에 쓰면 $a$는 $1$부터 주기 $\ell$을 갖는다. 따라서 $a$는 주기 연분수이다. 그 가장 작은 주기를 $L$이라 하면 주기 연분수의 (3)(i)에 의해 $a$는 $1$부터 주기 $L$을 갖는다. 다시 주기 연분수의 (2)(iii)을 $a$와 $b$의 역할을 바꿔 쓰면 $b$는 $1$부터 주기 $L$을 갖고, $a_0 + \sqrt{d}$는 환원이므로 갈루아의 순순환 판정의 (3)의 더 자세한 진술에 의해 $b$는 $0$부터 주기 $L$을 갖는다.

$\sqrt{d} > a_0 \ge 1$이므로 $-\sqrt{d} < -1$이고, $\sqrt{d}$의 켤레 $-\sqrt{d}$는 $-1$보다 작아 $\sqrt{d}$는 환원이 아니다. 갈루아의 순순환 판정의 (3)에 의해 $a$는 순순환이 아니다. 곧 $0$부터는 어떤 주기도 갖지 않는다.

$k \ge 1$이라 하자. $L \mid k$이면 $k = sL$인 정수 $s$가 있고, $k \ge 1$, $L \ge 1$이므로 $s$는 자연수이며, 주기 연분수의 (2)(ii)에 의해 $b$는 $0$부터 주기 $k$를 가지므로 주기 연분수의 (4)에 의해 $r^b_k = r^b_0 = a_0 + \sqrt{d}$이다. (1)에 의해 $r_k = r^b_k = a_0 + \sqrt{d}$이다. 거꾸로 $r_k = a_0 + \sqrt{d}$이면 $r^b_k = r^b_0$이므로 주기 연분수의 (4)에 의해 $b$는 $0$부터 주기 $k$를 갖고, 주기 연분수의 (2)(iii)에 의해 $a$는 $1$부터 주기 $k$를 가지며, 주기 연분수의 (3)(ii)에 의해 $k$는 $L$의 배수이다. (2)에 의해 $r_k = a_0 + \sqrt{d}$인 것은 $a_k = 2a_0$인 것과 같다.

$L \mid L$이므로 $a_L = 2a_0$이다. $1 \le k \le L - 1$이면 $k$는 $L$의 배수가 아니므로(자연수 $s$에 대하여 $sL \ge L$이다) $a_k \ne 2a_0$이고, (2)의 $a_k \le 2a_0$과 합쳐 $a_k < 2a_0$이다. 따라서 $L$은 $a_k = 2a_0$인 가장 작은 자연수 $k$이다. $a$는 $1$부터 주기 $L$을 가지므로 주기 연분수의 (1)에 의해 $a$는 기호 $[a_0; \overline{a_1, \dots, a_L}]$의 열과 같고, $a_L = 2a_0$이다.

**(4)** (3)에서 $b$는 $0$부터 주기 $L$을 가지므로 주기 연분수의 (1)에 의해 $b$는 마디 $c_0, \dots, c_{L-1}$로 쓴 기호 $[\overline{c_0; c_1, \dots, c_{L-1}}]$의 열과 같다. 여기서 $c_0 = b_0 = 2a_0$이고 $1 \le j \le L - 1$에서 $c_j = b_j = a_j$이다. [[galois-reversal-theorem|갈루아의 뒤집기 정리]]의 (2)에 의해, $0 \le j \le L - 1$에서 $e_j = c_{L - 1 - j}$로 둔 순순환 연분수 $e = [\overline{e_0; e_1, \dots, e_{L-1}}]$의 값은 $-\dfrac{1}{(a_0 + \sqrt{d})'}$이다. [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (2)(i)에 의해 $(a_0 + \sqrt{d})' = a_0 - \sqrt{d}$이므로 이 값은 $\dfrac{1}{\sqrt{d} - a_0}$이다. 한편 연분수의 꼬리와 완전몫의 (3)에 의해 $r_1 = \dfrac{1}{r_0 - a_0} = \dfrac{1}{\sqrt{d} - a_0}$이다.

따라서 $a$의 $1$번째 꼬리 $a_1, a_2, \dots$와 $e$는 값이 둘 다 $r_1$인 무한 단순 연분수이고, [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (2)에 의해 $0$ 이상인 모든 $j$에서 $a_{1 + j} = e_j$이다. $1 \le k \le L - 1$이라 하고 $j = k - 1$로 두면 $0 \le j \le L - 2$이고, $L - 1 - j = L - k$는 $1$과 $L - 1$ 사이에 있으므로
$$
a_k = e_{k-1} = c_{L-k} = a_{L-k}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sqrt{19} = [4; \overline{2, 1, 3, 1, 2, 8}]$]
$d = 19$이면 $4 < \sqrt{19} < 5$이므로 $a_0 = 4$입니다. 라그랑주의 연분수 정리의 점화식 $a_k = \left\lfloor \dfrac{P_k + \sqrt{19}}{Q_k} \right\rfloor$, $P_{k+1} = a_k Q_k - P_k$, $Q_{k+1} = \dfrac{19 - P_{k+1}^2}{Q_k}$로 계산하면 다음과 같습니다.

| $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|---|
| $P_k$ | $0$ | $4$ | $2$ | $3$ | $3$ | $2$ | $4$ |
| $Q_k$ | $1$ | $3$ | $5$ | $2$ | $5$ | $3$ | $1$ |
| $a_k$ | $4$ | $2$ | $1$ | $3$ | $1$ | $2$ | $8$ |

$Q_6 = 1$이고 $P_6 = 4$이므로 $r_6 = 4 + \sqrt{19}$이고, $k = 1, \dots, 5$에서는 $Q_k \ne 1$입니다. 따라서 $L = 6$이고 $\sqrt{19} = [4; \overline{2, 1, 3, 1, 2, 8}]$입니다. 마지막 항은 $8 = 2a_0$이고, 앞의 다섯 항 $2, 1, 3, 1, 2$는 앞뒤로 같으며 모두 $8$보다 작습니다. $k \ge 1$에서 $1 \le P_k \le 4$이고 $1 \le Q_k \le 8$인 것도 표에서 보입니다.
:::

:::counterexample[$k = 0$에서: $\sqrt{19}$는 환원이 아니다]
(2)는 $k \ge 1$에서만 말합니다. $k = 0$이면 $r_0 = \sqrt{19}$의 켤레가 $-\sqrt{19} \approx -4.36$이어서 환원이 아닙니다. 그래서 갈루아의 순순환 판정의 (2)의 식 $a_k = \left\lfloor -\dfrac{1}{r_{k+1}'} \right\rfloor$이 $k = 0$에서 깨집니다. $r_1 = \dfrac{4 + \sqrt{19}}{3}$의 켤레는 $\dfrac{4 - \sqrt{19}}{3} \approx -0.120$이고 $-\dfrac{1}{r_1'} = \dfrac{3}{\sqrt{19} - 4} = 4 + \sqrt{19} \approx 8.36$이어서, 그 바닥은 $a_0 = 4$가 아니라 $8 = 2a_0$입니다. 첫째 완전몫에서 거슬러 올라가면 $\sqrt{19}$가 아니라 $4 + \sqrt{19}$에 닿는 것이고, 이것이 첫 항 $a_0$이 되풀이에서 빠지는 까닭입니다.
:::

## 역사와 맥락

OI Wiki의 연분수 문서는 이 정리를 갈루아의 순순환 판정의 따름정리로 두고, $\sqrt{r}$ 꼴의 이차 무리수를 "순이차근(pure quadratic surd)"이라 부르며 그 연분수의 규칙성을 이 정리로 설명한다. 펠 방정식 문서는 이 정리로 $\sqrt{D}$의 연분수의 한 주기 끝에서 펠 방정식의 해를 찾는다.

## 확인 질문

:::check[$\sqrt{10}$의 연분수와 $L$은?]
$3 < \sqrt{10} < 4$이므로 $a_0 = 3$입니다. $P_1 = 3 \cdot 1 - 0 = 3$, $Q_1 = \dfrac{10 - 9}{1} = 1$이므로 $r_1 = 3 + \sqrt{10}$이고, (2)에 의해 $a_1 = 6$입니다. $Q_1 = 1$이므로 (3)에 의해 $L \mid 1$, 곧 $L = 1$이고 $\sqrt{10} = [3; \overline{6}]$입니다. 마디가 $2a_0$ 하나뿐이어서 (4)가 말하는 항은 없습니다.
:::

:::check[$\sqrt{29}$의 마디는 (3)(4)의 꼴인가?]
그렇습니다. 점화식으로 $(P_k, Q_k)$는 $k = 1, \dots, 5$에서 $(5, 4)$, $(3, 5)$, $(2, 5)$, $(3, 4)$, $(5, 1)$이고 항은 $a_0 = 5$, $a_1, \dots, a_5 = 2, 1, 1, 2, 10$입니다. $Q_5 = 1$이고 그 앞에서는 $Q_k \ne 1$이므로 $L = 5$이고, $\sqrt{29} = [5; \overline{2, 1, 1, 2, 10}]$입니다. 마지막 항은 $10 = 2a_0$이고 앞의 네 항 $2, 1, 1, 2$는 앞뒤로 같습니다.
:::
