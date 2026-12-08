---
title: 이차 무리수
title_en: Quadratic Irrational
aliases: [이차 무리수의 켤레, 판별식, quadratic irrational number, conjugate of a quadratic irrational, quadratic surd]
kind: definition
field: number-theory
msc: ["11A55", "11R11"]
level: undergrad
summary: 무리수이면서 최고차계수가 0 이 아닌 정수 계수 이차식의 근인 실수를 이차 무리수라 한다. 계수는 유리수여도 같고, 판별식 b² − 4ac 는 제곱수가 아닌 자연수이며, 이차 무리수는 정확히 어떤 ℚ(√d) 의 유리수가 아닌 원소이다. 이차 무리수 α 의 켤레 α′ 은 d 에 따르지 않고 같은 이차식의 다른 근이며, 유리수 계수 분수 일차식으로 옮긴 수의 켤레는 켤레를 옮긴 것이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, square-root-exists, rational-and-irrational-numbers, rational-numbers-field, field, subfield, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, Definition 5.5.1 (p.111)
    checked: original
    note: "출처는 quadratic irrational 을 무리수이고 유리수 계수 이차다항식을 만족하는 실수로 정의한다. 이 항목의 정의는 계수를 정수로 두고, (1)에서 유리수 계수로 정의해도 같다는 것을 보인다. 출처는 정의 바로 뒤에서 (1 + √5)/2 를 예로 들고, 켤레와 판별식은 이 정의에서 다루지 않는다. 판별식 b² − 4ac 는 출처 Theorem 5.5.5 의 증명(p.113)이 Bₙ² − 4AₙCₙ = b² − 4ac 로 쓴다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절의 二次无理数 소절, continued-fraction.md:1341–1349"
    checked: original
    note: "출처는 (실)이차 무리수를 정수 계수 이차방정식의 무리수 해라 하고, 그것이 유리수 a, b 와 제곱인수가 없는 자연수 D 로 a + b√D 꼴로 쓰이며 그 켤레가 a − b√D 라고 증명 없이 적는다. 이 항목의 정의는 출처의 정의와 같고, (3)이 그 꼴의 한 방향과 거꾸로 방향을, (4)가 켤레를 진술한다. 이 항목은 D 에 제곱인수가 없다는 가정을 두지 않고, 켤레가 d 를 어떻게 잡든 같다는 것을 실수 속의 ℚ(√d) 의 (5)로 보인다."
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Quadratic extensions of ℚ 소절, 정의 'Quadratic extension of ℚ', source/s_ring_integers.ptx:8–22, d_quad_conjugate_norm :79–90"
    checked: original
    note: "출처는 제곱인수가 없는 정수 d 에 대하여 ℚ(√d) 를 q₁ + q₂√d 꼴의 복소수 전체로 정의하고 그 원소의 켤레를 q₁ − q₂√d 로 정의한다. 이 항목의 (3)과 켤레의 정의는 그것을 ℚ(√d) 의 유리수가 아닌 원소에 쓴 것이다. 출처는 이 원소들을 '이차 무리수'라 부르지 않는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. (K7)에 의해 정수는 실수이다. 유리수, 무리수, $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이며, 거듭제곱 $t^2$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것으로 $t^2 = tt$이다. 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 뜻이고, 제곱수가 아닌 자연수 $d$에 대한 $\mathbb{Q}(\sqrt{d})$와 그 원소의 켤레, 노름 $N_d$는 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것이다.

**정의.** 실수 $\alpha$가 **이차 무리수**(quadratic irrational)인 것은 정확히 $\alpha$가 무리수이고
$$
a\alpha^2 + b\alpha + c = 0, \quad a \ne 0
$$
인 정수 $a$, $b$, $c$가 있을 때이다.

다음이 성립한다.

1. (유리수 계수) 실수 $\alpha$가 이차 무리수인 것은 정확히 $\alpha$가 무리수이고 $a\alpha^2 + b\alpha + c = 0$, $a \ne 0$인 유리수 $a$, $b$, $c$가 있을 때이다.
2. (판별식) $\alpha$가 이차 무리수이고 정수 $a$, $b$, $c$가 $a \ne 0$, $a\alpha^2 + b\alpha + c = 0$을 만족한다고 하자. $\Delta = b^2 - 4ac$로 두면 $\Delta$는 제곱수가 아닌 자연수이고, $(2a\alpha + b)^2 = \Delta$이며,
   $$
   \begin{gathered}
   \alpha = \frac{-b + \sqrt{\Delta}}{2a} \quad \text{이거나} \\
   \alpha = \frac{-b - \sqrt{\Delta}}{2a}
   \end{gathered}
   $$
   이다. 특히 $\alpha \in \mathbb{Q}(\sqrt{\Delta})$이다.
3. ($\mathbb{Q}(\sqrt{d})$로의 판정) 실수 $\alpha$가 이차 무리수인 것은 정확히 $\alpha \in \mathbb{Q}(\sqrt{d})$이고 $\alpha \notin \mathbb{Q}$인 제곱수가 아닌 자연수 $d$가 있을 때이다.

**켤레.** $\alpha$가 이차 무리수이면 (3)에 의해 $\alpha \in \mathbb{Q}(\sqrt{d})$인 제곱수가 아닌 자연수 $d$가 있고, [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (5)에 의해 $\mathbb{Q}(\sqrt{d})$의 원소로 본 $\alpha$의 켤레는 그런 $d$를 어떻게 잡든 같다. 이 수를 이차 무리수 $\alpha$의 **켤레**(conjugate)라 하고 $\alpha'$으로 쓴다. 곧 $\alpha'$은 $\alpha$를 품는 아무 $\mathbb{Q}(\sqrt{d})$에서 정한 켤레이다.

4. (켤레) $\alpha$가 이차 무리수라 하자.
   - (i) $\alpha \in \mathbb{Q}(\sqrt{d})$인 제곱수가 아닌 모든 자연수 $d$에 대하여 $\alpha' \in \mathbb{Q}(\sqrt{d})$이다. $\alpha'$도 이차 무리수이고, $\alpha' \ne \alpha$이며, $\alpha'$의 켤레는 $\alpha$이다. $\alpha + \alpha'$과 $\alpha\alpha'$은 유리수이다.
   - (ii) 유리수 $a$, $b$, $c$가 $a \ne 0$이고 $a\alpha^2 + b\alpha + c = 0$을 만족하면, 모든 실수 $t$에 대하여 $at^2 + bt + c = a(t - \alpha)(t - \alpha')$이다. 따라서 $at^2 + bt + c = 0$인 실수 $t$는 정확히 $\alpha$와 $\alpha'$ 둘이다.
5. (분수 일차식으로 옮기기) $\alpha$가 이차 무리수이고 $d$가 $\alpha \in \mathbb{Q}(\sqrt{d})$인 제곱수가 아닌 자연수라 하자. 유리수 $u$, $v$, $w$, $z$가 $w\alpha + z \ne 0$을 만족한다고 하고
   $$
   \beta = \frac{u\alpha + v}{w\alpha + z}
   $$
   로 두자.
   - (i) $\beta \in \mathbb{Q}(\sqrt{d})$이고 $w\alpha' + z \ne 0$이며, $\mathbb{Q}(\sqrt{d})$의 원소로 본 $\beta$의 켤레는 $\dfrac{u\alpha' + v}{w\alpha' + z}$이다.
   - (ii) $\beta$가 유리수인 것은 정확히 $uz - vw = 0$일 때이다.
   - (iii) $uz - vw \ne 0$이면 $\beta$는 이차 무리수이고
     $$
     \beta' = \frac{u\alpha' + v}{w\alpha' + z}
     $$
     이다.
:::

:::english
Arithmetic and order of real numbers, rational and irrational numbers, square roots, powers, perfect squares, and for a natural number $d$ that is not a perfect square the field $\mathbb{Q}(\sqrt{d})$ with the conjugate and the norm $N_d$ of its elements are as in the corresponding entries.

**Definition.** A real number $\alpha$ is a **quadratic irrational** if and only if $\alpha$ is irrational and there are integers $a$, $b$, $c$ with
$$
a\alpha^2 + b\alpha + c = 0, \quad a \ne 0.
$$

The following hold.

1. (Rational coefficients) A real number $\alpha$ is a quadratic irrational if and only if $\alpha$ is irrational and there are rational numbers $a$, $b$, $c$ with $a\alpha^2 + b\alpha + c = 0$ and $a \ne 0$.
2. (Discriminant) Let $\alpha$ be a quadratic irrational and let integers $a$, $b$, $c$ satisfy $a \ne 0$ and $a\alpha^2 + b\alpha + c = 0$. Put $\Delta = b^2 - 4ac$. Then $\Delta$ is a natural number that is not a perfect square, $(2a\alpha + b)^2 = \Delta$, and
   $$
   \begin{gathered}
   \alpha = \frac{-b + \sqrt{\Delta}}{2a} \quad \text{or} \\
   \alpha = \frac{-b - \sqrt{\Delta}}{2a}.
   \end{gathered}
   $$
   In particular $\alpha \in \mathbb{Q}(\sqrt{\Delta})$.
3. (Criterion via $\mathbb{Q}(\sqrt{d})$) A real number $\alpha$ is a quadratic irrational if and only if there is a natural number $d$, not a perfect square, with $\alpha \in \mathbb{Q}(\sqrt{d})$ and $\alpha \notin \mathbb{Q}$.

**Conjugate.** If $\alpha$ is a quadratic irrational, then by (3) there is a natural number $d$, not a perfect square, with $\alpha \in \mathbb{Q}(\sqrt{d})$, and by (5) of the entry on $\mathbb{Q}(\sqrt{d})$ inside the reals the conjugate of $\alpha$ as an element of $\mathbb{Q}(\sqrt{d})$ does not depend on the choice of such $d$. This number is called the **conjugate** of the quadratic irrational $\alpha$ and is written $\alpha'$. Thus $\alpha'$ is the conjugate taken in any $\mathbb{Q}(\sqrt{d})$ containing $\alpha$.

4. (Conjugate) Let $\alpha$ be a quadratic irrational.
   - (i) For every natural number $d$, not a perfect square, with $\alpha \in \mathbb{Q}(\sqrt{d})$ we have $\alpha' \in \mathbb{Q}(\sqrt{d})$. The number $\alpha'$ is also a quadratic irrational, $\alpha' \ne \alpha$, and the conjugate of $\alpha'$ is $\alpha$. The numbers $\alpha + \alpha'$ and $\alpha\alpha'$ are rational.
   - (ii) If rational numbers $a$, $b$, $c$ satisfy $a \ne 0$ and $a\alpha^2 + b\alpha + c = 0$, then $at^2 + bt + c = a(t - \alpha)(t - \alpha')$ for every real $t$. Hence the real numbers $t$ with $at^2 + bt + c = 0$ are exactly $\alpha$ and $\alpha'$.
5. (Transport by a linear fractional expression) Let $\alpha$ be a quadratic irrational and $d$ a natural number, not a perfect square, with $\alpha \in \mathbb{Q}(\sqrt{d})$. Let rational numbers $u$, $v$, $w$, $z$ satisfy $w\alpha + z \ne 0$, and put
   $$
   \beta = \frac{u\alpha + v}{w\alpha + z}.
   $$
   - (i) $\beta \in \mathbb{Q}(\sqrt{d})$, $w\alpha' + z \ne 0$, and the conjugate of $\beta$ as an element of $\mathbb{Q}(\sqrt{d})$ is $\dfrac{u\alpha' + v}{w\alpha' + z}$.
   - (ii) $\beta$ is rational if and only if $uz - vw = 0$.
   - (iii) If $uz - vw \ne 0$, then $\beta$ is a quadratic irrational and
     $$
     \beta' = \frac{u\alpha' + v}{w\alpha' + z}.
     $$
:::

## 직관

유리수는 정수 계수 일차식 $ax + b = 0$($a \ne 0$)의 근입니다. 그다음으로 단순한 수는 이차식의 근인데, 그 가운데 유리수가 아닌 것을 이차 무리수라 부릅니다. $\sqrt{2}$, $\dfrac{1 + \sqrt{5}}{2}$, $3 - \dfrac{\sqrt{7}}{4}$가 그런 수입니다. (2)는 근의 공식을 정수 계수에서 다시 쓴 것이고, 근이 무리수이면 판별식 $b^2 - 4ac$가 제곱수가 아니어야 한다는 것을 덧붙입니다.

켤레는 쌍둥이에 견줄 수 있습니다. 부모에 해당하는 것은 $\alpha$를 근으로 갖는 유리수 계수 이차식이고, 쌍둥이는 그 식의 두 실근입니다. (4)(ii)는 $\alpha$를 근으로 갖는 이차식을 어떻게 골라도 다른 근이 늘 같은 $\alpha'$이라는 것, 곧 부모를 바꿔도 쌍둥이 짝이 바뀌지 않는다는 것을 말합니다. $\alpha = x + y\sqrt{d}$로 쓰면 그 짝은 $\sqrt{d}$의 부호만 바꾼 $x - y\sqrt{d}$입니다.

(5)는 뒤에서 연분수를 다룰 때 쓰는 계산 도구입니다. 연분수의 꼬리 공식은 값과 완전몫 사이를 $\dfrac{u\alpha + v}{w\alpha + z}$ 꼴의 식으로 잇는데, 이런 식으로 옮긴 수의 켤레는 $\alpha$ 자리에 $\alpha'$을 넣어 얻습니다. 켤레가 덧셈, 곱셈, 나눗셈을 지키는 사상이기 때문입니다.

## 증명

:::idea
(2)는 $4a$를 곱해 완전제곱식 $(2a\alpha + b)^2 = \Delta$를 만드는 근의 공식의 유도이다. (3)은 (2)와 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (4)(ii)이고, 켤레에 관한 (4), (5)는 그 항목의 켤레가 $\mathbb{Q}$를 고정하는 환 동형사상이라는 것으로 계산한다.
:::

:::hint
(2)에서 $\Delta$가 제곱수 $m^2$이면 $(2a\alpha + b - m)(2a\alpha + b + m) = 0$이 되어 $\alpha$가 유리수가 된다.
:::

:::hint
(5)(ii)의 한 방향은 $\beta = r$을 $u\alpha + v = r(w\alpha + z)$로 옮겨 $\alpha$의 계수와 상수항을 따로 $0$으로 만드는 것이다. $\alpha$가 무리수이므로 $\alpha$의 계수가 $0$이 아니면 $\alpha$가 유리수가 된다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[field|가역원과 체]]의 (4)에 의해 $\mathbb{R}$는 체이므로 식의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 (K1)–(K12)로 하고, 실수의 순서의 성질의 번호는 "순서 (5)의 (iii)"처럼 짚는다. 실수 속의 ℚ(√d)의 번호는 "ℚ(√d) (4)(ii)"처럼 짚는다. [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 체 $\mathbb{R}$의 부분체이고 $\mathbb{Z} \subseteq \mathbb{Q}$이므로 유리수끼리의 합, 차, 곱과 $0$이 아닌 유리수의 역수는 유리수이고([[subfield|부분체]]의 (1)), 정수는 유리수이다. 또 다음을 쓴다.

- (가) 실수 $\gamma$가 무리수이고 유리수 $r$, $s$가 $r\gamma = s$를 만족하면 $r = 0$이고 $s = 0$이다. $r \ne 0$이면 $\gamma = s/r$가 유리수가 되어 어긋나므로 $r = 0$이고, 그러면 $s = 0 \cdot \gamma = 0$((K9))이기 때문이다.

**(1)** 정수는 유리수이므로, 정수 $a$, $b$, $c$가 있으면 그것이 그대로 유리수 $a$, $b$, $c$이다. 거꾸로 유리수 $a$, $b$, $c$가 $a \ne 0$, $a\alpha^2 + b\alpha + c = 0$을 만족한다고 하자. 유리수의 정의에 의해 $a = a_1/a_2$, $b = b_1/b_2$, $c = c_1/c_2$인 정수 $a_1$, $a_2$, $b_1$, $b_2$, $c_1$, $c_2$($a_2$, $b_2$, $c_2$는 $0$이 아니다)가 있다. $m = a_2b_2c_2$로 두면 (K12)의 (vi)에 의해 $m \ne 0$이고, $ma = a_1b_2c_2$, $mb = a_2b_1c_2$, $mc = a_2b_2c_1$은 정수이며, $a \ne 0$, $m \ne 0$이므로 (K12)의 (vi)에 의해 $ma \ne 0$이다. 주어진 식에 $m$을 곱하면 (K3), (K9)에 의해 $(ma)\alpha^2 + (mb)\alpha + mc = m \cdot 0 = 0$이므로 $\alpha$는 이차 무리수이다.

**(2)** 주어진 식에 $4a$를 곱하면 $4a^2\alpha^2 + 4ab\alpha + 4ac = 0$이다. 한편 전개하면 $(2a\alpha + b)^2 = 4a^2\alpha^2 + 4ab\alpha + b^2$이므로, 두 식을 빼서 $(2a\alpha + b)^2 = b^2 - 4ac = \Delta$를 얻는다. $\Delta$는 정수이다. $s = 2a\alpha + b$로 두자.

$\Delta = s^2 \ge 0$이다(순서 (5)의 (iii)). $\Delta = 0$이면 $ss = 0$이므로 (K10)에 의해 $s = 0$, 곧 $\alpha = \dfrac{-b}{2a}$($2a \ne 0$)가 유리수가 되어 어긋난다. 따라서 $0 < \Delta$이고, 정수이므로 (Z1)에 의해 $\Delta \ge 1$, 곧 $\Delta$는 자연수이다.

$\Delta$가 제곱수, 곧 $\Delta = m^2$인 정수 $m$이 있다고 하자. 그러면 $(s - m)(s + m) = s^2 - m^2 = 0$이므로 (K10)에 의해 $s = m$이거나 $s = -m$이고, $\alpha = \dfrac{m - b}{2a}$이거나 $\alpha = \dfrac{-m - b}{2a}$가 되어 $\alpha$가 유리수이다. 어긋나므로 $\Delta$는 제곱수가 아니다.

[[square-root-exists|제곱근의 존재]]의 (1)에 의해 $\sqrt{\Delta}\sqrt{\Delta} = \Delta$이므로 $(s - \sqrt{\Delta})(s + \sqrt{\Delta}) = s^2 - \Delta = 0$이고, (K10)에 의해 $s = \sqrt{\Delta}$이거나 $s = -\sqrt{\Delta}$이다. $\alpha = \dfrac{s - b}{2a}$이므로 앞의 경우 $\alpha = \dfrac{-b + \sqrt{\Delta}}{2a}$, 뒤의 경우 $\alpha = \dfrac{-b - \sqrt{\Delta}}{2a}$이다. 어느 쪽이든 $\alpha = \dfrac{-b}{2a} + e\sqrt{\Delta}$이고 $e$는 유리수 $\dfrac{1}{2a}$이거나 $-\dfrac{1}{2a}$이므로, ℚ(√d) (1)(의 $d = \Delta$)에 의해 $\alpha \in \mathbb{Q}(\sqrt{\Delta})$이다.

**(3)** $\alpha$가 이차 무리수이면 정의의 정수 $a$, $b$, $c$에 (2)를 써서, 제곱수가 아닌 자연수 $d = \Delta$에 대하여 $\alpha \in \mathbb{Q}(\sqrt{d})$를 얻는다. $\alpha$는 무리수이므로 $\alpha \notin \mathbb{Q}$이다.

거꾸로 제곱수가 아닌 자연수 $d$에 대하여 $\alpha \in \mathbb{Q}(\sqrt{d})$이고 $\alpha \notin \mathbb{Q}$라 하자. $\alpha$는 유리수가 아닌 실수이므로 무리수이다. $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)라 하면 ℚ(√d) (4)(ii)의 첫 등식에 $t = \alpha$를 넣어 $\alpha^2 - 2x\alpha + N_d(\alpha) = (\alpha - \alpha)(\alpha - \alpha') = 0$이다. 계수 $1$, $-2x$, $N_d(\alpha)$는 유리수이고(ℚ(√d) (3)(i)) $1 \ne 0$이므로, (1)에 의해 $\alpha$는 이차 무리수이다.

**켤레가 잘 정의되는 까닭.** 진술의 켤레의 정의 문단에 적은 대로이다. $\alpha \in \mathbb{Q}(\sqrt{d}) \cap \mathbb{Q}(\sqrt{e})$이면 ℚ(√d) (5)에 의해 두 체에서 구한 켤레가 같다.

**(4)** (i) $\alpha \in \mathbb{Q}(\sqrt{d})$라 하고 $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)로 쓰자. 켤레의 정의에 의해 $\alpha'$은 $\mathbb{Q}(\sqrt{d})$에서의 켤레 $x - y\sqrt{d}$이고, ℚ(√d) (2)(i)에 의해 $\alpha' \in \mathbb{Q}(\sqrt{d})$이다. $\alpha$가 무리수이므로 ℚ(√d) (4)(i)에 의해 $y \ne 0$이고 $\alpha' \ne \alpha$이다. $\alpha' = x + (-y)\sqrt{d}$이고 $-y \ne 0$이므로 같은 곳에 의해 $\alpha'$은 무리수이고, (3)에 의해 이차 무리수이다. $\alpha' \in \mathbb{Q}(\sqrt{d})$이므로 이차 무리수 $\alpha'$의 켤레는 $\mathbb{Q}(\sqrt{d})$에서 구한 $\alpha'$의 켤레이고, ℚ(√d) (2)(i)에 의해 그것은 $\alpha$이다. ℚ(√d) (2)(ii)와 (3)(i)에 의해 $\alpha + \alpha' = 2x$와 $\alpha\alpha' = N_d(\alpha)$는 유리수이다.

(ii) (3)에 의해 $\alpha \in \mathbb{Q}(\sqrt{d})$인 제곱수가 아닌 자연수 $d$가 있다. $\alpha$는 무리수이고 $a$, $b$, $c$는 $a \ne 0$인 유리수이므로, ℚ(√d) (4)(iii)에 의해 모든 실수 $t$에서 $at^2 + bt + c = a(t - \alpha)(t - \alpha')$이고, $at^2 + bt + c = 0$인 실수 $t$는 정확히 $\alpha$와 $\alpha'$이다. 여기의 $\alpha'$은 $\mathbb{Q}(\sqrt{d})$에서의 켤레이고, 켤레의 정의에 의해 이차 무리수 $\alpha$의 켤레이다.

**(5)** ℚ(√d) (2)(i)에 의해 $\mathbb{Q}(\sqrt{d})$의 원소에 그 켤레를 대응시키는 함수 $\sigma$는 $\mathbb{Q}$의 원소를 고정하는 환 동형사상이고, 켤레의 정의에 의해 $\sigma(\alpha) = \alpha'$이다.

(i) ℚ(√d) (1)에 의해 $\mathbb{Q}(\sqrt{d})$는 $\mathbb{Q}$를 포함하는 $\mathbb{R}$의 부분체이므로 $u\alpha + v$, $w\alpha + z \in \mathbb{Q}(\sqrt{d})$이고, $w\alpha + z \ne 0$이므로 [[subfield|부분체]]의 (1)에 의해 $(w\alpha + z)^{-1} \in \mathbb{Q}(\sqrt{d})$, 따라서 $\beta \in \mathbb{Q}(\sqrt{d})$이다. $\sigma$가 덧셈과 곱셈을 지키고 유리수를 고정하므로 $\sigma(w\alpha + z) = w\alpha' + z$이고, ℚ(√d) (2)(iii)에 의해 이것은 $0$이 아니다. $\beta(w\alpha + z) = u\alpha + v$에 $\sigma$를 쓰면 $\sigma(\beta)(w\alpha' + z) = u\alpha' + v$이므로 $\sigma(\beta) = \dfrac{u\alpha' + v}{w\alpha' + z}$이다.

(ii) $uz - vw = 0$이라 하자. $w \ne 0$이면
$$
\begin{aligned}
w(u\alpha + v) &= uw\alpha + vw \\
&= uw\alpha + uz \\
&= u(w\alpha + z)
\end{aligned}
$$
이므로 양변을 $w(w\alpha + z) \ne 0$으로 나누어 $\beta = \dfrac{u}{w}$, 유리수이다. $w = 0$이면 $w\alpha + z = z \ne 0$이고 $uz = vw = 0$에서 (K10)에 의해 $u = 0$이므로 $\beta = \dfrac{v}{z}$, 유리수이다.

거꾸로 $\beta = r$이 유리수라 하자. $u\alpha + v = r(w\alpha + z)$이므로 $(u - rw)\alpha = rz - v$이고, $u - rw$, $rz - v$는 유리수이므로 (가)에 의해 $u = rw$, $v = rz$이다. 따라서 $uz - vw = rwz - rzw = 0$이다.

(iii) $uz - vw \ne 0$이면 (ii)에 의해 $\beta \notin \mathbb{Q}$이고, (i)에 의해 $\beta \in \mathbb{Q}(\sqrt{d})$이므로 (3)에 의해 $\beta$는 이차 무리수이다. 켤레의 정의에 의해 $\beta'$은 $\mathbb{Q}(\sqrt{d})$에서의 켤레 $\sigma(\beta)$이고, (i)에 의해 $\beta' = \dfrac{u\alpha' + v}{w\alpha' + z}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$2t^2 - 6t + 3 = 0$의 근]
$a = 2$, $b = -6$, $c = 3$이면 $\Delta = 36 - 24 = 12$이고, $12$는 $9 < 12 < 16$이어서 제곱수가 아닙니다. (2)에 의해 근은 $\dfrac{6 \pm \sqrt{12}}{4}$ 가운데 있습니다. [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (6)에 의해 $\sqrt{12} = \sqrt{2^2 \cdot 3} = 2\sqrt{3}$이므로, 두 수는
$$
\alpha = \frac{3 + \sqrt{3}}{2}, \quad \frac{3 - \sqrt{3}}{2}
$$
입니다. 실제로 $2\alpha^2 = 2 \cdot \dfrac{12 + 6\sqrt{3}}{4} = 6 + 3\sqrt{3}$이고 $6\alpha = 9 + 3\sqrt{3}$이므로 $2\alpha^2 - 6\alpha + 3 = 0$입니다. $\alpha = \tfrac{3}{2} + \tfrac{1}{2}\sqrt{3}$에서 $\sqrt{3}$의 계수가 $0$이 아니므로 $\alpha$는 무리수이고, 따라서 이차 무리수입니다.

$\alpha$는 $\mathbb{Q}(\sqrt{3})$에도, 같은 체인 $\mathbb{Q}(\sqrt{12})$에도 들어 있습니다. 앞에서는 $\alpha = \tfrac{3}{2} + \tfrac{1}{2}\sqrt{3}$, 뒤에서는 $\alpha = \tfrac{3}{2} + \tfrac{1}{4}\sqrt{12}$이고, 두 곳에서 구한 켤레는 $\tfrac{3}{2} - \tfrac{1}{2}\sqrt{3}$과 $\tfrac{3}{2} - \tfrac{1}{4}\sqrt{12}$로 같은 수입니다. 이것이 $\alpha' = \dfrac{3 - \sqrt{3}}{2}$이고, (4)(ii)대로 같은 이차식의 다른 근입니다.
:::

:::counterexample[계수가 모두 $0$인 식]
정의에서 $a \ne 0$을 빼면 $a = b = c = 0$으로 둘 수 있고, 그러면 모든 실수 $\alpha$가 $0 \cdot \alpha^2 + 0 \cdot \alpha + 0 = 0$을 만족합니다. 그러면 모든 무리수가 "이차 무리수"가 되어 이름이 아무것도 가려내지 못합니다. $a = 0$이고 $b \ne 0$이면 $\alpha = -\dfrac{c}{b}$가 유리수가 되므로, $a = 0$을 허락해서 새로 들어오는 무리수는 모두 이 퇴화한 식 때문입니다.
:::

:::counterexample[$2t^2 - 3t + 1 = 0$의 판별식]
$a = 2$, $b = -3$, $c = 1$이면 $\Delta = 9 - 8 = 1 = 1^2$은 제곱수이고, 근은 $\dfrac{3 \pm 1}{4}$, 곧 $1$과 $\dfrac{1}{2}$로 둘 다 유리수입니다. (2)가 "$\Delta$는 제곱수가 아니다"라고 말할 수 있는 것은 $\alpha$가 무리수라는 가정이 있기 때문이고, 근이 유리수이면 판별식은 이처럼 제곱수일 수 있습니다.
:::

## 확인 질문

:::check[$\beta = \dfrac{1 + \sqrt{2}}{3 - \sqrt{2}}$는 이차 무리수인가? 그렇다면 켤레는?]
$\alpha = \sqrt{2}$는 이차 무리수이고($\alpha^2 - 2 = 0$), $\beta = \dfrac{1 \cdot \alpha + 1}{(-1)\alpha + 3}$입니다. $u = 1$, $v = 1$, $w = -1$, $z = 3$이면 $uz - vw = 3 + 1 = 4 \ne 0$이므로 (5)(iii)에 의해 $\beta$는 이차 무리수이고
$$
\begin{aligned}
\beta' &= \frac{1 - \sqrt{2}}{3 + \sqrt{2}} = \frac{(1 - \sqrt{2})(3 - \sqrt{2})}{7} \\
&= \frac{5 - 4\sqrt{2}}{7}
\end{aligned}
$$
입니다. 같은 방법으로 $\beta = \dfrac{(1 + \sqrt{2})(3 + \sqrt{2})}{7} = \dfrac{5 + 4\sqrt{2}}{7}$이어서, $\beta'$은 $\sqrt{2}$의 부호만 바꾼 수입니다.
:::

:::check[$\sqrt{3}\sqrt{12}$와 $\sqrt{3} + \sqrt{12}$는 이차 무리수인가?]
[[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{3}\sqrt{12} = \sqrt{36} = 6$은 유리수이므로 이차 무리수가 아닙니다. 반면 $\sqrt{12} = 2\sqrt{3}$이므로 $\sqrt{3} + \sqrt{12} = 3\sqrt{3}$은 $\mathbb{Q}(\sqrt{3})$의 원소이고 $\sqrt{3}$의 계수 $3$이 $0$이 아니어서 유리수가 아니므로, (3)에 의해 이차 무리수입니다. 이차 무리수끼리의 곱은 이차 무리수가 아닐 수 있습니다.
:::
