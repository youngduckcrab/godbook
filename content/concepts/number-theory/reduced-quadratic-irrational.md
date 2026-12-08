---
title: 환원 이차 무리수
title_en: Reduced Quadratic Irrational
aliases: [환원된 이차 무리수, 환원 이차무리수, reduced quadratic irrational, reduced quadratic surd]
kind: definition
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 이차 무리수 α 가 1 보다 크고 그 켤레 α′ 이 −1 과 0 사이에 있을 때 환원 이차 무리수라 한다. α = (P + √D)/Q(P, Q 는 정수)로 쓰면 환원인 것은 정확히 0 < √D − P < Q < √D + P 일 때이고, m < √D < m + 1 인 자연수 m 으로 1 ≤ P ≤ m, m + 1 − P ≤ Q ≤ m + P 와 같다. 특히 P + √D 가 환원인 것은 정확히 P = m 일 때이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, floor-function, irrationality-of-square-root-of-nonsquare, quadratic-irrational, quadratic-irrational-normal-form]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절, 纯循环连分数 소절의 둘째 定理（Galois）, continued-fraction.md:1595–1596; 같은 소절의 推论 증명, continued-fraction.md:1652–1653; Pell 方程, 求解方法 절, Pell 方程 소절의 둘째 定理 증명, pell-equation.md:263–264; 范数为 ±4 的情形 소절의 둘째 定理 증명, pell-equation.md:395; 连分数, 循环连分数 절, 二次无理数 소절의 定理（Lagrange）증명, continued-fraction.md:1440–1470, 1496"
    checked: original
    note: "출처는 순순환 판정의 진술 '二次无理数 x 可以表示为纯循环连分数，当且仅当 x>1 且它的共轭 −1<x*<0'(continued-fraction.md:1596)에서 이 조건을 적고, 켤레를 x* 로 쓴다. '환원'(reduced)이라는 이름은 출처의 두 문서에 이 조건의 이름으로 나오지 않는다(검색어 约化, 规约, reduced, Reduced: 0건. 既约 는 기약분수의 뜻으로만 나온다). 이 항목은 조건에 이름을 붙여 정의로 두고, 켤레는 이 사이트의 α′ 로 쓴다. (2)의 한 방향 '⌊√D⌋ + √D 는 이 조건을 만족한다'는 출처의 推论 증명 첫 문장(continued-fraction.md:1653)이 ⌊√r⌋ + √r > 1, −1 < ⌊√r⌋ − √r < 0 으로 확인하는 것과 같고, 다른 방향 'P + √D 가 이 조건을 만족하면 P = ⌊√D⌋'는 출처의 Pell 方程 문서의 정리 증명(pell-equation.md:264)이 Q_k = 1 인 완전몫 P_k + √D 에서 −1 < P_k − √D < 0 으로 P_k = ⌊√D⌋ 를 얻는 단계와 같다. (1)의 정수 부등식 꼴은 이 항목이 정리한 것이다. (1)의 마지막 문장의 0 < P < √D, 0 < Q < 2√D 는 출처의 定理（Lagrange）증명(continued-fraction.md:1440–1470)이 r_k > 1 이고 켤레 r_k^* < 0 인 완전몫 (P_k + √D)/Q_k 에서 2√D/Q_k = r_k − r_k^* > 1 로 0 < Q_k ≤ 2√D 를, D − P_k² = Q_kQ_{k−1} > 0 으로 |P_k| < √D 를 얻는 것(1461, 1467행. 1496행에 다시 적는다)과 같은 발상이다. 확인 질문 '$\\dfrac{3 + \\sqrt{11}}{2}$과 $\\dfrac{3 + \\sqrt{11}}{7}$ 가운데 환원 이차 무리수는?'의 (3 + √11)/2 는 Pell 方程 문서의 정리 증명(pell-equation.md:395)이 ω = (1 + √D)/2 에서 ⌊ω⌋ − 1 + ω 가 이 조건을 만족한다고 적는 수의 D = 11 인 경우이다(⌊(1 + √11)/2⌋ = 2)."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. (K7)에 의해 정수는 실수이다. 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이고, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이며, 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 뜻이다. 이차 무리수와 그 켤레 $\alpha'$은 [[quadratic-irrational|이차 무리수]]의 것이다.

**정의.** 이차 무리수 $\alpha$가 **환원 이차 무리수**(reduced quadratic irrational)인 것은 정확히
$$
\alpha > 1, \quad -1 < \alpha' < 0
$$
일 때이다. 이때 $\alpha$가 **환원되었다**(reduced)고도 한다.

다음이 성립한다.

1. (표준꼴로 본 판정) $P$, $Q$가 정수이고 $Q \ne 0$이며 $D$가 제곱수가 아닌 자연수라 하고 $\alpha = \dfrac{P + \sqrt{D}}{Q}$로 두자($Q \mid D - P^2$은 가정하지 않는다). [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $m < \sqrt{D} < m + 1$인 자연수 $m$이 하나 있고, $m = \lfloor \sqrt{D} \rfloor$이다. $\alpha$는 이차 무리수이고, 다음 셋은 서로 같다.
   - (i) $\alpha$는 환원 이차 무리수이다.
   - (ii) $0 < \sqrt{D} - P < Q < \sqrt{D} + P$이다.
   - (iii) $1 \le P \le m$이고 $m + 1 - P \le Q \le m + P$이다.

   이때 $0 < P < \sqrt{D}$이고 $0 < Q < 2\sqrt{D}$이다.
2. (분모가 $1$인 꼴) $D$가 제곱수가 아닌 자연수이고 $m = \lfloor \sqrt{D} \rfloor$이라 하자. 정수 $P$에 대하여 $P + \sqrt{D}$가 환원 이차 무리수인 것은 정확히 $P = m$일 때이다.
:::

:::english
Arithmetic of real numbers is that of [[real-number-arithmetic]], and order is that of [[real-order-axioms]] and [[order-properties-of-reals]]. By (K7), integers are real numbers. The square root $\sqrt{a}$ is that of [[square-root-exists]], $\lfloor x \rfloor$ is that of [[floor-function]], and "perfect square" has the meaning of [[irrationality-of-square-root-of-nonsquare]]. Quadratic irrationals and their conjugates $\alpha'$ are those of [[quadratic-irrational]].

**Definition.** A quadratic irrational $\alpha$ is a **reduced quadratic irrational** exactly when
$$
\alpha > 1, \quad -1 < \alpha' < 0.
$$
We then also say that $\alpha$ is **reduced**.

The following hold.

1. (Criterion in normal form) Let $P$, $Q$ be integers with $Q \ne 0$, let $D$ be a natural number that is not a perfect square, and put $\alpha = \dfrac{P + \sqrt{D}}{Q}$ (we do not assume $Q \mid D - P^2$). By (3) of [[irrationality-of-square-root-of-nonsquare]] there is exactly one natural number $m$ with $m < \sqrt{D} < m + 1$, and $m = \lfloor \sqrt{D} \rfloor$. Then $\alpha$ is a quadratic irrational, and the following three conditions are equivalent.
   - (i) $\alpha$ is a reduced quadratic irrational.
   - (ii) $0 < \sqrt{D} - P < Q < \sqrt{D} + P$.
   - (iii) $1 \le P \le m$ and $m + 1 - P \le Q \le m + P$.

   In this case $0 < P < \sqrt{D}$ and $0 < Q < 2\sqrt{D}$.
2. (Denominator $1$) Let $D$ be a natural number that is not a perfect square and let $m = \lfloor \sqrt{D} \rfloor$. For an integer $P$, the number $P + \sqrt{D}$ is a reduced quadratic irrational if and only if $P = m$.
:::

## 직관

연분수 전개는 "바닥을 떼고 뒤집기"를 되풀이합니다. [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]에서 본 것처럼, 이차 무리수의 완전몫은 $k \ge 1$이면 늘 $1$보다 크고, 몇 걸음 지나면 그 켤레가 음수가 됩니다. 환원 이차 무리수는 이 두 조건에 "켤레가 $-1$보다 크다"를 더해 좁힌 것입니다. 이 단원의 [[galois-purely-periodic-criterion|갈루아의 순순환 판정]]은 이 조건이 정확히 연분수 전개가 처음부터 되풀이되는 수를 가려낸다는 것을 보입니다.

비유로, 수직선에서 $\alpha$는 오른쪽 문 $1$ 밖에 있고 그 짝 $\alpha'$은 $-1$과 $0$ 사이의 좁은 방 안에 있는 모습입니다. 두 조건 가운데 하나라도 어기면 환원이 아닙니다. $\alpha > 1$이 "문 밖", $-1 < \alpha' < 0$이 "방 안"에 해당합니다.

$\alpha = \dfrac{P + \sqrt{D}}{Q}$로 쓰면 켤레는 $\dfrac{P - \sqrt{D}}{Q}$이므로, 두 조건은 $P$와 $Q$의 부등식으로 바뀝니다(1). 이 부등식은 $P$와 $Q$를 유한 개의 정수로 묶어 둡니다. 분모가 $1$이면 $P$는 $\lfloor \sqrt{D} \rfloor$ 하나로 정해집니다(2).

## 증명

:::idea
$\alpha$와 $\alpha'$을 $P$, $Q$로 적으면 $\alpha - \alpha' = \dfrac{2\sqrt{D}}{Q}$이다. 환원이면 이 차가 양수이므로 $Q > 0$이고, $Q > 0$이면 세 부등식 $\alpha > 1$, $\alpha' < 0$, $\alpha' > -1$은 양변에 $Q$를 곱해 (ii)의 세 부등식으로 바뀐다. (ii)와 (iii)은 $m < \sqrt{D} < m + 1$과 정수의 성질 (Z1)로 오간다.
:::

:::hint
$Q > 0$일 때 $\alpha' > -1$은 $P - \sqrt{D} > -Q$, 곧 $Q > \sqrt{D} - P$와 같다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z7)과 (L2)는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 실수의 부등식으로 읽어도 된다. 그 항목의 번호는 "순서 (6)(iv)"처럼 짚는다.

**$m$과 $\alpha$.** $m \le \sqrt{D} < m + 1$이고 $m$은 정수이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $m = \lfloor \sqrt{D} \rfloor$이다. [[quadratic-irrational-normal-form|이차 무리수의 표준꼴]]의 (3)(ii)에 의해 $\alpha$는 이차 무리수이고 $\alpha' = \dfrac{P - \sqrt{D}}{Q}$이며, 그 항목의 (3)(iii)에 의해 $\alpha - \alpha' = \dfrac{2\sqrt{D}}{Q}$이다. [[square-root-exists|제곱근의 존재]]에 의해 $\sqrt{D} \ge 0$이고, $\sqrt{D} = 0$이면 $D = \sqrt{D}\sqrt{D} = 0$이 되어 $D$가 자연수라는 것과 어긋나므로 $\sqrt{D} > 0$이다.

**$Q > 0$일 때의 바꿔 쓰기.** $Q > 0$이라 하자. 순서 (6)(iv)에 의해 부등식의 양변에 $Q$를 곱해도 부등호가 그대로이고 그 역도 성립한다. 따라서
- $\alpha > 1$인 것은 정확히 $P + \sqrt{D} > Q$일 때이다.
- $\alpha' < 0$인 것은 정확히 $P - \sqrt{D} < 0$, 곧 순서 (3)(i)에 의해 $0 < \sqrt{D} - P$일 때이다.
- $\alpha' > -1$인 것은 정확히 $P - \sqrt{D} > -Q$일 때이고, 양변에 $Q - P + \sqrt{D}$를 더하면(순서 (2)(ii)) 정확히 $Q > \sqrt{D} - P$일 때이다.

곧 $Q > 0$이면 (i)의 세 부등식과 (ii)의 세 부등식은 하나씩 같은 말이다.

**(i)에서 (ii).** $\alpha$가 환원이라 하자. $\alpha > 1 > 0 > \alpha'$이므로 $\alpha - \alpha' > 0$, 곧 $\dfrac{2\sqrt{D}}{Q} > 0$이다. $Q < 0$이면 순서 (6)(i)에 의해 $Q^{-1} < 0$이고 $2\sqrt{D} > 0$이므로 순서 (4)(iv)에 의해 $\dfrac{2\sqrt{D}}{Q} = 2\sqrt{D}\,Q^{-1} < 0$이 되어 어긋난다. $Q \ne 0$이므로 (Z5)에 의해 $Q > 0$이고, 위의 바꿔 쓰기에 의해 (ii)가 성립한다.

**(ii)에서 (i).** (ii)를 가정하면 $0 < \sqrt{D} - P < Q$이므로 순서 (1)(v)에 의해 $Q > 0$이고, 위의 바꿔 쓰기에 의해 $\alpha$는 환원이다.

**(ii)에서 (iii).** (ii)를 가정하자. $\sqrt{D} - P < \sqrt{D} + P$에서 양변에 $P - \sqrt{D}$를 더하면 $0 < 2P$이므로 $P > 0$이고, (Z1)에 의해 $P \ge 1$이다. $0 < \sqrt{D} - P$에서 $P < \sqrt{D} < m + 1$이므로 정수 $P < m + 1$이고, (Z1)에 의해 $P + 1 \le m + 1$, (Z7)에 의해 $P \le m$이다. $Q > \sqrt{D} - P > m - P$이므로 정수 $Q > m - P$이고, (Z1)에 의해 $Q \ge m - P + 1$이다. $Q < \sqrt{D} + P < (m + 1) + P$이므로 정수 $Q < m + P + 1$이고, (Z1)과 (Z7)에 의해 $Q \le m + P$이다.

**(iii)에서 (ii).** (iii)을 가정하자. $P \le m < \sqrt{D}$이므로 $0 < \sqrt{D} - P$이다. $Q \ge m + 1 - P$이고 $m + 1 > \sqrt{D}$이므로 $Q > \sqrt{D} - P$이다. $Q \le m + P$이고 $m < \sqrt{D}$이므로 $Q < \sqrt{D} + P$이다. 이 셋이 (ii)이다.

**마지막 부등식.** (ii)가 성립하면 위에서 $P > 0$이고 $P < \sqrt{D}$이며, $0 < Q < \sqrt{D} + P < \sqrt{D} + \sqrt{D} = 2\sqrt{D}$이다.

**(2)** $Q = 1$로 두고 (1)을 쓴다. $P + \sqrt{D}$가 환원인 것은 정확히 $1 \le P \le m$이고 $m + 1 - P \le 1 \le m + P$일 때이다. 이것이 성립하면 $m + 1 - P \le 1$에서 (Z7)에 의해 $m \le P$이고, $P \le m$과 (L2)에 의해 $P = m$이다. 거꾸로 $P = m$이면 $m$은 자연수이므로 (Z1)에 의해 $1 \le m$이고, $1 \le P \le m$, $m + 1 - P = 1 \le 1$, $1 \le m \le m + m = m + P$가 모두 성립한다. 따라서 $P + \sqrt{D}$는 환원이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\dfrac{P + \sqrt{6}}{Q}$ 꼴의 환원 이차 무리수]
$D = 6$이면 $2 < \sqrt{6} < 3$이므로 $m = 2$입니다. (1)의 (iii)에 의해 $\dfrac{P + \sqrt{6}}{Q}$($P$, $Q$는 정수, $Q \ne 0$)가 환원인 것은 정확히 $1 \le P \le 2$이고 $3 - P \le Q \le 2 + P$일 때입니다. $P = 1$이면 $Q$는 $2$, $3$이고, $P = 2$이면 $Q$는 $1$, $2$, $3$, $4$입니다. 그래서 이 꼴의 환원 이차 무리수는
$$
\begin{gathered}
\frac{1 + \sqrt{6}}{2}, \quad \frac{1 + \sqrt{6}}{3}, \\
2 + \sqrt{6}, \quad \frac{2 + \sqrt{6}}{2}, \\
\frac{2 + \sqrt{6}}{3}, \quad \frac{2 + \sqrt{6}}{4}
\end{gathered}
$$
의 여섯 개뿐입니다. 하나를 정의대로 확인하면, $\sqrt{6} \approx 2.449$이므로 $\dfrac{2 + \sqrt{6}}{4} \approx 1.112 > 1$이고 그 켤레 $\dfrac{2 - \sqrt{6}}{4} \approx -0.112$는 $-1$과 $0$ 사이에 있습니다. 같은 $P = 2$에서 $Q = 5$로 하면 $\dfrac{2 + \sqrt{6}}{5} \approx 0.890 < 1$이어서 환원이 아닙니다.
:::

:::counterexample[$\sqrt{6}$과 $\dfrac{1 + \sqrt{6}}{4}$]
두 조건은 따로따로 깨질 수 있습니다. $\sqrt{6} \approx 2.449$는 $1$보다 크지만 켤레 $-\sqrt{6}$이 $-1$보다 작습니다. (1)의 (iii)으로 보면 $P = 0 < 1$입니다. 거꾸로 $\dfrac{1 + \sqrt{6}}{4} \approx 0.862$의 켤레 $\dfrac{1 - \sqrt{6}}{4} \approx -0.362$는 $-1$과 $0$ 사이에 있지만 수 자신이 $1$보다 작습니다. (iii)으로 보면 $Q = 4 > m + P = 3$입니다. 둘 다 환원이 아닙니다.
:::

## 역사와 맥락

OI Wiki의 연분수 문서는 이차 무리수 $x$의 연분수 전개가 처음부터 되풀이되는 것이 정확히 $x > 1$이고 그 켤레가 $-1$과 $0$ 사이에 있을 때라는 정리를 갈루아(Galois)의 정리로 적는다.

## 확인 질문

:::check[$\dfrac{3 + \sqrt{11}}{2}$과 $\dfrac{3 + \sqrt{11}}{7}$ 가운데 환원 이차 무리수는?]
$3 < \sqrt{11} < 4$이므로 $m = 3$이고, $P = 3$이면 (1)의 (iii)의 범위는 $1 \le Q \le 6$입니다. 따라서 $\dfrac{3 + \sqrt{11}}{2}$는 환원이고 $\dfrac{3 + \sqrt{11}}{7}$은 아닙니다. 실제로 $\sqrt{11} \approx 3.317$이므로 $\dfrac{3 + \sqrt{11}}{2} \approx 3.158$, 켤레 $\approx -0.158$이고, $\dfrac{3 + \sqrt{11}}{7} \approx 0.902 < 1$입니다.
:::

:::check[$\alpha$가 환원 이차 무리수이면 $-\dfrac{1}{\alpha'}$도 환원 이차 무리수인가?]
그렇습니다. [[quadratic-irrational|이차 무리수]]의 (4)(i)에 의해 $\alpha'$은 이차 무리수이고 그 켤레는 $\alpha$입니다. 그 항목의 (5)(iii)을 $\alpha'$과 $u = 0$, $v = -1$, $w = 1$, $z = 0$($uz - vw = 1 \ne 0$)에 쓰면 $\beta = -\dfrac{1}{\alpha'}$은 이차 무리수이고 $\beta' = -\dfrac{1}{\alpha}$입니다. $0 < -\alpha' < 1$이므로 $\beta = \dfrac{1}{-\alpha'} > 1$이고, $\alpha > 1$이므로 $0 < \dfrac{1}{\alpha} < 1$, 곧 $-1 < \beta' < 0$입니다.
:::
