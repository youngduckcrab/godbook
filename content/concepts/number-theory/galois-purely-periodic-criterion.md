---
title: 갈루아의 순순환 판정
title_en: Galois's Criterion for Purely Periodic Continued Fractions
aliases: [순순환 판정, 갈루아 정리 (순순환), purely periodic criterion, Galois's theorem on purely periodic continued fractions]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 이차 무리수의 연분수 전개가 순순환인 것은 정확히 그 수가 환원 이차 무리수일 때이다. 환원 이차 무리수의 완전몫은 모두 환원이고, 각 항은 다음 완전몫의 켤레로 a_k = ⌊−1/r′_{k+1}⌋ 처럼 되찾을 수 있다. 그래서 어떤 번호부터 통하는 주기는 처음부터 통한다.
requires: [prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, floor-function, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, expansion-converges-to-number, rational-iff-terminating-expansion, quadratic-irrational, periodic-continued-fraction, lagrange-continued-fraction-theorem, reduced-quadratic-irrational, galois-reversal-theorem]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절, 纯循环连分数 소절의 둘째 定理（Galois）와 증명, continued-fraction.md:1593–1639; Pell 方程, 求解方法 절, 范数为 ±4 的情形 소절의 둘째 定理와 증명, pell-equation.md:385–413"
    checked: original
    note: "출처의 정리(1595–1596행)는 이차 무리수 x 가 순순환 연분수로 표현되는 것은 정확히 x > 1 이고 켤레 x* 가 −1 < x* < 0 일 때라고 진술한다. 이 항목의 (3)이 그 판정이고, 조건에는 환원 이차 무리수의 이름을 붙였다. 출처의 증명은 ⇒ 방향을 첫째 定理（Galois）의 '倒数负共轭'로 보이고(1599행), 이 항목도 갈루아의 뒤집기 정리 (3)으로 보인다. ⇐ 방향에서 출처는 r_k = a_k + 1/r_{k+1} 의 켤레를 취해 −1 < r*_k < 0 을 귀납으로 보이고(1601–1622행), a_k = ⌊−1/r*_{k+1}⌋ 을 얻는다(1624행). 이것이 이 항목의 (1)과 (2)이다. 1618행의 부등식 사슬은 첫 고리 −1 < −1/a_k 로 시작하는데, a_k = 1 이면 이 고리는 등식 −1 = −1/a_k 이다. 결론 −1 < r*_{k+1} 은 다음 고리가 엄격한 부등식이어서 그대로 맞고, 이 항목의 (1)은 α′ − a < −a ≤ −1 로 엄격함을 얻고, 확인 질문 '(1)에서 $a = 1$이면 $\\beta'$은 어디에 있는가?'가 이 a = 1 인 경우를 다룬다. 마지막 단계(1627–1639행)에서 출처는 r_k = r_{k+L} 이면 r_{k−1} = r_{k+L−1} 임을 보이고 '그런 k 가운데 가장 작은 것은 0 이어야 한다'고 맺는다. 이 항목의 (3)의 증명은 그런 번호의 집합이 공집합이 아니고 아래로 유계라는 것으로 정렬 원리의 가장 작은 원소를 잡아 같은 논법을 쓴다. 이름 '갈루아의 정리'는 출처의 정리 제목 定理（Galois）를 따른 것이다. 반례 '$\\dfrac{5 + \\sqrt{17}}{2}$와 $\\dfrac{1 + \\sqrt{17}}{2}$'의 γ = (1 + √17)/2 의 전개 [2; 1, 1, 3, 1, 1, 3, …] 와 그 셋째 완전몫 (3 + √17)/2 의 순순환 전개는 Pell 方程 문서의 정리(pell-equation.md:385–392)와 그 증명(394–413행)에서 D = 17 로 둔 경우와 같다: 그 정리는 ω = (1 + √D)/2 의 전개가 ⌊ω⌋ 다음에 a_1, …, a_{ℓ−1}, 2⌊ω⌋ − 1 이 되풀이하는 꼴이라고 진술하고, 증명은 ⌊ω⌋ − 1 + ω 가 이 판정의 조건을 만족해 순순환이라는 것에서 시작한다(D = 17 이면 ⌊ω⌋ = 2 이고 ⌊ω⌋ − 1 + ω = (3 + √17)/2 이다)."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 실수의 연분수 전개와 전개 과정의 값 $\xi_n$은 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것, 무한 단순 연분수와 그 값은 [[infinite-continued-fraction|무한 단순 연분수]]의 것, 완전몫 $r_n$은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 것이다. 순순환 연분수와 주기는 [[periodic-continued-fraction|주기 연분수]]의 것이고, 이차 무리수와 그 켤레 $\alpha'$은 [[quadratic-irrational|이차 무리수]]의 것, 환원 이차 무리수는 [[reduced-quadratic-irrational|환원 이차 무리수]]의 것이다.

$\alpha$를 이차 무리수라 하자. $\alpha$는 무리수이므로 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (4)에 의해 그 연분수 전개는 무한 단순 연분수이다. 그 항을 $a_0, a_1, a_2, \dots$, 완전몫을 $r_0, r_1, r_2, \dots$로 쓴다([[expansion-converges-to-number|연분수 전개의 수렴]]의 (2)에 의해 $r_n$은 $\alpha$의 전개 과정의 $n$번째 값 $\xi_n$과 같다). 다음이 성립한다.

1. (한 걸음) $\alpha$가 환원 이차 무리수이고 $a = \lfloor \alpha \rfloor$라 하자. 그러면 $a$는 자연수이고 $\alpha - a \ne 0$이며, $\beta = \dfrac{1}{\alpha - a}$는 환원 이차 무리수이고 $\beta' = \dfrac{1}{\alpha' - a}$이다. 또
   $$
   a < -\frac{1}{\beta'} < a + 1
   $$
   이고, 따라서 $a = \left\lfloor -\dfrac{1}{\beta'} \right\rfloor$이다.
2. (완전몫) $\alpha$가 환원 이차 무리수이면 $0$ 이상인 모든 $k$에서 $r_k$는 환원 이차 무리수이고
   $$
   a_k = \left\lfloor -\frac{1}{r_{k+1}'} \right\rfloor
   $$
   이다.
3. (판정) $\alpha$의 연분수 전개가 순순환인 것은 정확히 $\alpha$가 환원 이차 무리수일 때이다. 더 자세히, $\alpha$가 환원 이차 무리수이고 $n_0 \in \mathbb{Z}_{\ge 0}$, $\ell \in \mathbb{N}$에 대하여 $\alpha$의 연분수 전개가 $n_0$부터 주기 $\ell$을 가지면, $\alpha$의 연분수 전개는 $0$부터 주기 $\ell$을 갖는다.
:::

:::english
Arithmetic and order of real numbers are those of [[real-number-arithmetic]], [[real-order-axioms]] and [[order-properties-of-reals]], and the floor $\lfloor x \rfloor$ is that of [[floor-function]]. The continued fraction expansion of a real number and the values $\xi_n$ of the expansion process are those of [[continued-fraction-algorithm]], infinite simple continued fractions and their values are those of [[infinite-continued-fraction]], and the complete quotients $r_n$ are those of [[continued-fraction-tail]]. Purely periodic continued fractions and periods are those of [[periodic-continued-fraction]], quadratic irrationals and their conjugates $\alpha'$ are those of [[quadratic-irrational]], and reduced quadratic irrationals are those of [[reduced-quadratic-irrational]].

Let $\alpha$ be a quadratic irrational. Since $\alpha$ is irrational, its continued fraction expansion is an infinite simple continued fraction. Write $a_0, a_1, a_2, \dots$ for its terms and $r_0, r_1, r_2, \dots$ for its complete quotients (by (2) of [[expansion-converges-to-number]], $r_n$ equals the $n$th value $\xi_n$ of the expansion process of $\alpha$). Then:

1. (One step) Let $\alpha$ be a reduced quadratic irrational and $a = \lfloor \alpha \rfloor$. Then $a$ is a natural number, $\alpha - a \ne 0$, $\beta = \dfrac{1}{\alpha - a}$ is a reduced quadratic irrational, and $\beta' = \dfrac{1}{\alpha' - a}$. Moreover
   $$
   a < -\frac{1}{\beta'} < a + 1,
   $$
   hence $a = \left\lfloor -\dfrac{1}{\beta'} \right\rfloor$.
2. (Complete quotients) If $\alpha$ is a reduced quadratic irrational, then for every $k \ge 0$ the number $r_k$ is a reduced quadratic irrational and
   $$
   a_k = \left\lfloor -\frac{1}{r_{k+1}'} \right\rfloor.
   $$
3. (Criterion) The continued fraction expansion of $\alpha$ is purely periodic if and only if $\alpha$ is a reduced quadratic irrational. More precisely, if $\alpha$ is a reduced quadratic irrational and its expansion has period $\ell$ from $n_0$ on for some $n_0 \in \mathbb{Z}_{\ge 0}$ and $\ell \in \mathbb{N}$, then its expansion has period $\ell$ from $0$ on.
:::

## 직관

연분수 전개는 "바닥을 떼고 뒤집는다"를 되풀이합니다. 앞으로만 가는 이 과정은 정보를 잃습니다. 떼어 낸 바닥이 무엇이었는지는 다음 완전몫만 보아서는 알 수 없고, 그래서 일반적으로는 완전몫이 되풀이되기 시작한 자리보다 앞으로 거슬러 올라갈 수 없습니다. 예를 들어 $\dfrac{5 + \sqrt{17}}{2}$과 $\dfrac{1 + \sqrt{17}}{2}$은 첫 항만 다르고 둘째 완전몫부터 같습니다(아래 반례).

환원 이차 무리수에서는 켤레가 이 잃은 정보를 들고 있습니다. 다음 완전몫의 켤레 $r_{k+1}'$은 $-1$과 $0$ 사이에 있고, $-\dfrac{1}{r_{k+1}'}$의 바닥이 바로 떼어 낸 항 $a_k$입니다(2). 그래서 두 완전몫이 같으면 그 바로 앞의 항도 같고, 그 바로 앞의 완전몫도 같습니다. 이렇게 한 칸씩 거슬러 올라가면 되풀이가 처음부터 시작했다는 것이 나옵니다(3).

거꾸로, 순순환이면 환원이라는 것은 [[galois-reversal-theorem|갈루아의 뒤집기 정리]]의 (3)입니다. 주기를 뒤집은 수가 $1$보다 크다는 것이 켤레를 $-1$과 $0$ 사이에 둡니다.

## 증명

:::idea
(1)은 켤레를 분수 일차식으로 옮기는 [[quadratic-irrational|이차 무리수]]의 (5)(iii)과 부등식의 계산이다. 핵심은 $a \ge 1$과 $\alpha' < 0$에서 $\alpha' - a < -1$이 엄격하게 성립한다는 것이다. (2)는 (1)을 완전몫마다 되풀이하는 귀납이다. (3)의 ⇐는 $r_{n + \ell} = r_n$인 번호 $n$ 가운데 가장 작은 것을 잡고, $n \ge 1$이면 (2)로 한 칸 앞에서도 같은 등식이 성립해 어긋난다는 것을 보인다.
:::

:::hint
$\alpha'$은 $-1$과 $0$ 사이에 있으므로 $a - \alpha'$은 $a$와 $a + 1$ 사이에 있다. $-\dfrac{1}{\beta'}$이 바로 $a - \alpha'$이다.
:::

:::hint
$r_{n+\ell} = r_n$이면 두 수의 켤레도 같다. (2)를 $k = n - 1$과 $k = n + \ell - 1$에 쓰면 $a_{n-1} = a_{n + \ell - 1}$이 된다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)은 [[prime-number|소수]]의 진술에서 받아들인 것이고, 정수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 실수의 부등식으로 쓴다. [[order-properties-of-reals|실수의 순서의 성질]]의 번호는 "순서 (6)(ii)"처럼 짚는다.

**(1)** 환원 이차 무리수의 정의에 의해 $\alpha > 1$이고 $-1 < \alpha' < 0$이다. [[floor-function|바닥 함수]]의 (1)에 의해 $a$는 정수이고 $a \le \alpha < a + 1$이다. $1 < \alpha < a + 1$이므로 $0 < a$이고, (Z1)에 의해 $a \ge 1$, 곧 $a$는 자연수이다. $\alpha$는 무리수이므로 정수 $a$와 다르고, $\alpha - a \ne 0$이다.

$\alpha \in \mathbb{Q}(\sqrt{d})$인 제곱수가 아닌 자연수 $d$를 하나 잡는다([[quadratic-irrational|이차 무리수]]의 (3)). 그 항목의 (5)를 $u = 0$, $v = 1$, $w = 1$, $z = -a$에 쓴다. $w\alpha + z = \alpha - a \ne 0$이고 $uz - vw = -1 \ne 0$이므로 (5)(iii)에 의해 $\beta = \dfrac{0 \cdot \alpha + 1}{\alpha - a}$는 이차 무리수이고 $\beta' = \dfrac{1}{\alpha' - a}$이다.

$\beta$가 환원임을 보인다. 바닥 함수의 (5)에 의해 $\alpha \notin \mathbb{Z}$에서 $\beta = \dfrac{1}{\alpha - a} > 1$이다. 다음으로 $\alpha' < 0$이고 $a \ge 1$이므로 $\alpha' - a < -a \le -1$이다(순서 (2)(ii), (3)(iii), (1)(v)). 곧 $1 < a - \alpha'$이고(순서 (3)(iii)), 순서 (6)(ii)에 의해 $0 < \dfrac{1}{a - \alpha'} < 1$이다. 순서 (3)(iii)에 의해 $-1 < -\dfrac{1}{a - \alpha'} < 0$이고, $-\dfrac{1}{a - \alpha'} = \dfrac{1}{\alpha' - a} = \beta'$이므로 $-1 < \beta' < 0$이다. 따라서 $\beta$는 환원 이차 무리수이다.

마지막으로 $\beta' \ne 0$이므로 $-\dfrac{1}{\beta'} = -(\alpha' - a) = a - \alpha'$이다. $-1 < \alpha' < 0$이므로 순서 (3)(iii)에 의해 $0 < -\alpha' < 1$이고, 순서 (2)(ii)에 의해 $a < a - \alpha' < a + 1$이다. $a$는 정수이므로 바닥 함수의 (1)에 의해 $a = \left\lfloor -\dfrac{1}{\beta'} \right\rfloor$이다.

**(2)** $\alpha$가 환원이라 하자. $0$ 이상인 정수 $k$에 대한 명제 "$r_k$는 환원 이차 무리수이다"를 [[mathematical-induction|수학적 귀납법]]으로 보이면서, 그 과정에서 $a_k$의 식을 얻는다. [[continued-fraction-algorithm|실수의 연분수 전개]]의 정의에 의해 $\xi_0 = \alpha$이고, [[expansion-converges-to-number|연분수 전개의 수렴]]의 (2)에 의해 $r_k = \xi_k$이므로 $r_0 = \alpha$는 환원이다.

$r_k$가 환원이라 하자. [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (3)에 의해 $a_k = \lfloor r_k \rfloor$이고 $r_{k+1} = \dfrac{1}{r_k - a_k}$이다. (1)을 $r_k$에 쓰면 $r_{k+1}$은 환원 이차 무리수이고 $a_k = \left\lfloor -\dfrac{1}{r_{k+1}'} \right\rfloor$이다. 귀납법에 의해 모든 $k \ge 0$에서 $r_k$는 환원이고, 위의 식은 모든 $k \ge 0$에서 성립한다.

**(3) ⇒.** $\alpha$의 연분수 전개 $a$가 순순환이라 하자. $0$부터 주기 $\ell$을 갖는 자연수 $\ell$이 있고, [[periodic-continued-fraction|주기 연분수]]의 (1)에 의해 $a$는 자연수 $c_j = a_j$($0 \le j \le \ell - 1$)로 쓴 기호 $[\overline{c_0; c_1, \dots, c_{\ell - 1}}]$의 열과 같다. [[expansion-converges-to-number|연분수 전개의 수렴]]의 (1)에 의해 그 값은 $\alpha$이다. [[galois-reversal-theorem|갈루아의 뒤집기 정리]]의 (3)에 의해 $\alpha$는 환원 이차 무리수이다.

**(3) ⇐와 더 자세한 진술.** $\alpha$가 환원이라 하자. [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 (8)에 의해 $\alpha$의 연분수 전개는 주기적이므로, 어떤 $n_0 \in \mathbb{Z}_{\ge 0}$, $\ell \in \mathbb{N}$에 대하여 $n_0$부터 주기 $\ell$을 갖는다. 이제 $n_0$과 $\ell$이 그런 수라 하고, 0부터 주기 $\ell$을 가진다는 것을 보인다. 그러면 전개는 순순환이고, 더 자세한 진술도 함께 보인 것이 된다.
$$
S = \{\, n \in \mathbb{Z}_{\ge 0} : r_{n + \ell} = r_n \,\}
$$
로 두자. [[periodic-continued-fraction|주기 연분수]]의 (4)에 의해 $r_{n_0 + \ell} = r_{n_0}$이므로 $n_0 \in S$이고, $S$는 공집합이 아니며 $0$이 하계이다. [[well-ordering-principle|정렬 원리]]의 (3)에 의해 $S$는 가장 작은 원소 $n_1$을 갖는다.

$n_1 \ge 1$이라 가정하자. $r_{n_1 + \ell} = r_{n_1}$이므로 두 수의 켤레도 같다: $r_{n_1 + \ell}' = r_{n_1}'$. (2)를 $k = n_1 - 1$과 $k = n_1 + \ell - 1$에 쓰면
$$
\begin{aligned}
a_{n_1 - 1} &= \left\lfloor -\frac{1}{r_{n_1}'} \right\rfloor \\
&= \left\lfloor -\frac{1}{r_{n_1 + \ell}'} \right\rfloor = a_{n_1 + \ell - 1}
\end{aligned}
$$
이다. [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (3)에 의해 $0$ 이상인 모든 $n$에서 $r_n = a_n + \dfrac{1}{r_{n+1}}$이므로
$$
\begin{aligned}
r_{n_1 - 1} &= a_{n_1 - 1} + \frac{1}{r_{n_1}} \\
&= a_{n_1 + \ell - 1} + \frac{1}{r_{n_1 + \ell}} = r_{n_1 + \ell - 1}
\end{aligned}
$$
이다. 곧 $n_1 - 1 \in S$이고 $n_1 - 1 < n_1$이어서 $n_1$이 가장 작은 원소라는 것과 어긋난다. 따라서 $n_1 = 0$, 곧 $r_\ell = r_0$이고, [[periodic-continued-fraction|주기 연분수]]의 (4)에 의해 $\alpha$의 연분수 전개는 $0$부터 주기 $\ell$을 갖는다. $\blacksquare$
:::

## 예시와 반례

:::example[$\dfrac{2 + \sqrt{10}}{3} = [\overline{1; 1, 2}]$]
$\alpha = \dfrac{2 + \sqrt{10}}{3}$에서 $\sqrt{10} \approx 3.162$이므로 $\alpha \approx 1.721$, $\alpha' = \dfrac{2 - \sqrt{10}}{3} \approx -0.387$이고 $\alpha$는 환원입니다. [[reduced-quadratic-irrational|환원 이차 무리수]]의 (1)(iii)으로 보아도 $m = 3$, $P = 2$, $Q = 3$에서 $1 \le 2 \le 3$이고 $3 + 1 - 2 = 2 \le 3 \le 5$입니다.

전개를 하면 완전몫과 그 켤레는 다음과 같습니다.

| $k$ | $r_k$ | $r_k'$ | $a_k$ |
|---|---|---|---|
| $0$ | $\dfrac{2 + \sqrt{10}}{3}$ | $\approx -0.387$ | $1$ |
| $1$ | $\dfrac{1 + \sqrt{10}}{3}$ | $\approx -0.721$ | $1$ |
| $2$ | $\dfrac{2 + \sqrt{10}}{2}$ | $\approx -0.581$ | $2$ |
| $3$ | $\dfrac{2 + \sqrt{10}}{3}$ | $\approx -0.387$ | $1$ |

$r_3 = r_0$이므로 전개는 $0$부터 주기 $3$을 갖고 $\alpha = [\overline{1; 1, 2}]$입니다. (2)대로 모든 완전몫의 켤레가 $-1$과 $0$ 사이에 있고, 예를 들어 $-\dfrac{1}{r_1'} = \dfrac{3}{\sqrt{10} - 1} = \dfrac{1 + \sqrt{10}}{3} \approx 1.387$의 바닥 $1$이 $a_0$이며, $-\dfrac{1}{r_3'} = -\dfrac{1}{\alpha'} = \dfrac{2 + \sqrt{10}}{2} \approx 2.581$의 바닥 $2$가 $a_2$입니다.
:::

:::counterexample[$\dfrac{5 + \sqrt{17}}{2}$와 $\dfrac{1 + \sqrt{17}}{2}$]
$\sqrt{17} \approx 4.123$입니다. $\beta = \dfrac{5 + \sqrt{17}}{2} \approx 4.562$는 $1$보다 크지만 켤레가 $\beta' \approx 0.438 > 0$이고, $\gamma = \dfrac{1 + \sqrt{17}}{2} \approx 2.562$는 켤레가 $\gamma' \approx -1.562 < -1$입니다. 둘 다 환원이 아니고, 전개는
$$
\begin{aligned}
\beta &= [4; \overline{1, 1, 3}], \\
\gamma &= [2; \overline{1, 1, 3}]
\end{aligned}
$$
로 순순환이 아닙니다. 두 수 모두 완전몫 $r_1$, $r_2$, $r_3$이 $\dfrac{3 + \sqrt{17}}{4}$, $\dfrac{1 + \sqrt{17}}{4}$, $\dfrac{3 + \sqrt{17}}{2}$이고 $r_4 = r_1$입니다. 마지막 수 $\dfrac{3 + \sqrt{17}}{2} = [\overline{3; 1, 1}]$은 환원입니다.

(2)의 식이 여기서 깨집니다. 첫째 완전몫의 켤레는 $\dfrac{3 - \sqrt{17}}{4} \approx -0.281$이고 $-\dfrac{1}{0.281\cdots} \approx 3.562$의 바닥은 $3$인데, $\beta$의 첫 항은 $4$, $\gamma$의 첫 항은 $2$입니다. 첫째 완전몫에서 거슬러 올라가면 $3$을 되찾을 뿐이어서 두 수를 구별할 수 없습니다.
:::

## 역사와 맥락

OI Wiki의 연분수 문서는 이 판정을 갈루아(Galois)의 정리로 소개하고, 앞의 [[galois-reversal-theorem|갈루아의 뒤집기 정리]]의 관찰에서 이끌어 낸다. [[reduced-quadratic-irrational|환원 이차 무리수]]의 (2)에 의해 제곱수가 아닌 자연수 $d$에서 $\lfloor \sqrt{d} \rfloor + \sqrt{d}$는 환원이므로, 이 판정은 $\sqrt{d}$의 연분수가 첫 항 다음부터 되풀이한다는 것으로 이어진다.

## 확인 질문

:::check[환원이 아닌 $\sqrt{2}$에서 (2)의 식 $a_0 = \lfloor -1/r_1' \rfloor$은 성립하는가?]
성립하지 않습니다. $\sqrt{2} = [1; \overline{2}]$이므로 $a_0 = 1$이고 $r_1 = 1 + \sqrt{2}$입니다. $r_1' = 1 - \sqrt{2}$이므로 $-\dfrac{1}{r_1'} = \dfrac{1}{\sqrt{2} - 1} = \sqrt{2} + 1 \approx 2.414$이고 그 바닥은 $2$입니다. $\sqrt{2}$의 켤레 $-\sqrt{2}$가 $-1$보다 작아 (1)의 가정이 깨진 것입니다.
:::

:::check[(1)에서 $a = 1$이면 $\beta'$은 어디에 있는가?]
$\beta' = \dfrac{1}{\alpha' - 1}$이고 $-1 < \alpha' < 0$이므로 $-2 < \alpha' - 1 < -1$입니다. 역수를 취하면 $-1 < \beta' < -\dfrac{1}{2}$입니다. 특히 $\beta' > -1$이 엄격하게 성립하는데, 그 까닭은 $\alpha' < 0$이 엄격해서 $\alpha' - 1 < -1$도 엄격하기 때문입니다.
:::
