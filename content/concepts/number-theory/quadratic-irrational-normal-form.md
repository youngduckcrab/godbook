---
title: 이차 무리수의 표준꼴
title_en: Normal Form of a Quadratic Irrational
aliases: [(P + √D)/Q 꼴, 이차 무리수의 꼴, normal form (P + √D)/Q, standard form of a quadratic surd]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 모든 이차 무리수는 정수 P, Q (Q ≠ 0) 와 제곱수가 아닌 자연수 D 로 (P + √D)/Q 꼴로 쓰이고, Q 가 D − P² 을 나누게 할 수 있다. 나누어떨어지지 않는 꼴은 분자와 분모에 |Q| 를 곱해 고친다. 이 꼴의 수는 언제나 이차 무리수이고 켤레는 (P − √D)/Q 이며, 합과 곱과 차는 2P/Q, (P² − D)/Q², 2√D/Q 이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, absolute-value, divisibility, square-root-exists, rational-and-irrational-numbers, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, quadratic-irrational]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절, 定理（Lagrange）의 증명, continued-fraction.md:1388–1404; 二次无理数的余项递推公式, continued-fraction.md:1474–1490; Pell 方程, PQa 算法 소절, pell-equation.md:139–153"
    checked: original
    note: "출처는 라그랑주 정리의 증명 첫머리(1388–1404행)에서 이차 무리수를 정수 P₀, Q₀, D 와 Q₀ | D − P₀² 로 (P₀ + √D)/Q₀ 꼴로 쓸 수 있다고 하고, a + b√D′ 를 p_a/q_a + (p_b/q_b)√D′ 로 쓰고 분모 q_a q_b 로 모은 뒤 분자와 분모에 q_a q_b 를 한 번 더 곱해 P = p_a q_a q_b², Q = (q_a q_b)², D = Q p_b² q_a² D′ 로 두는 방법을 적는다(b < 0 이면 P 와 Q 의 부호를 바꾼다). 이 항목의 (1)은 그 대신 이차식의 계수로 바로 (−b, 2a, b² − 4ac) 를 잡고, (2)는 이미 (P + √D)/Q 꼴인 수의 분자와 분모에 |Q| 를 곱한다. 이 증명(1388–1392행)은 D 를 정수라고만 적는다. pell-equation.md 의 PQa 算法 소절(143–153행)은 정수 P₀, Q₀, D 에 Q₀ ≠ 0, D > 0 이고 완전제곱수가 아니며 P₀² ≡ D (mod Q₀) 라는 조건을 두고 (P₀ + √D)/Q₀ 에서 점화식을 시작하며, 이 조건은 이 항목의 (1)의 조건과 같다. 1474–1490행은 이 꼴을 이차 무리수의 완전몫의 점화 공식의 출발점으로 다시 적는다."
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, Theorem 5.5.5 의 (⇐) 증명 (pp.113–114); 5.5.1 소절, Example 5.5.4 (p.112)
    checked: original
    note: "출처의 Theorem 5.5.5 의 (⇐) 증명은 이 꼴을 쓰지 않고, 완전몫 rₙ 이 만족하는 정수 계수 이차식 Aₙrₙ² + Bₙrₙ + Cₙ = 0 의 계수 (Aₙ, Bₙ, Cₙ) 가 유한 개라는 것으로 한다. 판별식이 Bₙ² − 4AₙCₙ = b² − 4ac 로 모든 n 에서 같다는 것(p.113)은 이 항목의 (3)의 꼴에서 D 가 바뀌지 않는다는 것과 같은 구실을 한다. Example 5.5.4(p.112)는 2α² − 2α − 1 = 0 을 풀어 α = (1 + √3)/2 를 얻으며, 확인 질문 '$\\alpha = \\dfrac{1 + \\sqrt{3}}{2}$를 근으로 갖는 정수 계수 이차식은?' 과 같은 수와 같은 이차식이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. (K7)에 의해 정수는 실수이다. 절댓값 $|Q|$는 [[absolute-value|절댓값]]의 것, $Q \mid N$은 [[divisibility|나누어떨어짐]]의 것이고, 거듭제곱 $t^2$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이며 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이다. 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 뜻이고, $\mathbb{Q}(\sqrt{d})$는 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것이며, 이차 무리수와 그 켤레 $\alpha'$은 [[quadratic-irrational|이차 무리수]]의 것이다.

1. (표준꼴의 존재) $\alpha$가 이차 무리수이면, 정수 $P$, $Q$와 제곱수가 아닌 자연수 $D$로서
   $$
   \begin{gathered}
   \alpha = \frac{P + \sqrt{D}}{Q}, \\
   Q \ne 0, \quad Q \mid D - P^2
   \end{gathered}
   $$
   인 것이 있다. 더 자세히, 정수 $a$, $b$, $c$가 $a \ne 0$, $a\alpha^2 + b\alpha + c = 0$을 만족하고 $\Delta = b^2 - 4ac$라 하면, $\alpha = \dfrac{-b + \sqrt{\Delta}}{2a}$일 때 $(P, Q, D) = (-b, 2a, \Delta)$가, $\alpha = \dfrac{-b - \sqrt{\Delta}}{2a}$일 때 $(P, Q, D) = (b, -2a, \Delta)$가 그런 것이고, 두 경우 모두 $D - P^2 = -4ac$이다.
2. (나누어떨어지게 고치기) $P$, $Q$가 정수이고 $Q \ne 0$이며 $D$가 제곱수가 아닌 자연수라 하자($Q \mid D - P^2$은 가정하지 않는다). $m = |Q|$로 두면 $m$은 자연수이고, $Dm^2$은 제곱수가 아닌 자연수이며 $\sqrt{Dm^2} = m\sqrt{D}$이고,
   $$
   \begin{aligned}
   \frac{P + \sqrt{D}}{Q} &= \frac{Pm + \sqrt{Dm^2}}{Qm}, \\
   Qm &\mid Dm^2 - (Pm)^2
   \end{aligned}
   $$
   이다.
3. (이 꼴의 수) $P$, $Q$가 정수이고 $Q \ne 0$이며 $D$가 제곱수가 아닌 자연수라 하고 $\alpha = \dfrac{P + \sqrt{D}}{Q}$로 두자($Q \mid D - P^2$은 가정하지 않는다).
   - (i) $D - P^2 \ne 0$이다.
   - (ii) $\alpha \in \mathbb{Q}(\sqrt{D})$이고 $\alpha$는 이차 무리수이며, 그 켤레는
     $$
     \alpha' = \frac{P - \sqrt{D}}{Q}
     $$
     이다.
   - (iii) $\alpha + \alpha' = \dfrac{2P}{Q}$, $\alpha\alpha' = \dfrac{P^2 - D}{Q^2}$, $\alpha - \alpha' = \dfrac{2\sqrt{D}}{Q}$이다.
:::

:::english
Arithmetic and order of real numbers, absolute value, divisibility, powers and square roots, perfect squares, the field $\mathbb{Q}(\sqrt{d})$, and quadratic irrationals with their conjugates $\alpha'$ are as in the corresponding entries.

1. (Existence of the normal form) If $\alpha$ is a quadratic irrational, then there are integers $P$, $Q$ and a natural number $D$ that is not a perfect square such that
   $$
   \begin{gathered}
   \alpha = \frac{P + \sqrt{D}}{Q}, \\
   Q \ne 0, \quad Q \mid D - P^2.
   \end{gathered}
   $$
   More precisely, if integers $a$, $b$, $c$ satisfy $a \ne 0$ and $a\alpha^2 + b\alpha + c = 0$ and $\Delta = b^2 - 4ac$, then $(P, Q, D) = (-b, 2a, \Delta)$ works when $\alpha = \dfrac{-b + \sqrt{\Delta}}{2a}$, and $(P, Q, D) = (b, -2a, \Delta)$ works when $\alpha = \dfrac{-b - \sqrt{\Delta}}{2a}$; in both cases $D - P^2 = -4ac$.
2. (Making the division exact) Let $P$, $Q$ be integers with $Q \ne 0$ and let $D$ be a natural number that is not a perfect square (we do not assume $Q \mid D - P^2$). Put $m = |Q|$. Then $m$ is a natural number, $Dm^2$ is a natural number that is not a perfect square, $\sqrt{Dm^2} = m\sqrt{D}$, and
   $$
   \begin{aligned}
   \frac{P + \sqrt{D}}{Q} &= \frac{Pm + \sqrt{Dm^2}}{Qm}, \\
   Qm &\mid Dm^2 - (Pm)^2.
   \end{aligned}
   $$
3. (Numbers of this form) Let $P$, $Q$ be integers with $Q \ne 0$, let $D$ be a natural number that is not a perfect square, and put $\alpha = \dfrac{P + \sqrt{D}}{Q}$ (we do not assume $Q \mid D - P^2$).
   - (i) $D - P^2 \ne 0$.
   - (ii) $\alpha \in \mathbb{Q}(\sqrt{D})$, $\alpha$ is a quadratic irrational, and its conjugate is
     $$
     \alpha' = \frac{P - \sqrt{D}}{Q}.
     $$
   - (iii) $\alpha + \alpha' = \dfrac{2P}{Q}$, $\alpha\alpha' = \dfrac{P^2 - D}{Q^2}$, and $\alpha - \alpha' = \dfrac{2\sqrt{D}}{Q}$.
:::

## 직관

이차 무리수는 $x + y\sqrt{d}$($x$, $y$는 유리수) 꼴로 쓰이지만, 연분수를 계산할 때는 분모를 하나로 모은 $\dfrac{P + \sqrt{D}}{Q}$ 꼴이 편합니다. $\sqrt{D}$ 앞의 계수가 $1$이어서, 이 꼴의 수에서 정수를 빼고 역수를 취해도 다시 같은 $D$의 같은 꼴이 나오기 때문입니다. 근의 공식 $\dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$가 이미 이 꼴입니다(1).

조건 $Q \mid D - P^2$은 그 되풀이에서 분모가 정수로 남게 해 주는 장치입니다. 역수를 취할 때 분모를 유리화하면 $\dfrac{Q}{P + \sqrt{D}} = \dfrac{Q(-P + \sqrt{D})}{D - P^2}$이 되는데, $Q$가 $D - P^2$을 나누면 새 분모 $\dfrac{D - P^2}{Q}$가 정수입니다. 나누어떨어지지 않는 꼴은 분자와 분모에 $|Q|$를 곱하기만 하면 고칠 수 있습니다(2). 대신 $D$가 $D|Q|^2$으로 커집니다.

(3)은 거꾸로 이 꼴의 수가 늘 이차 무리수이고, 켤레는 $\sqrt{D}$ 앞의 부호만 바꾼 것이라는 사실입니다. 합 $\dfrac{2P}{Q}$와 곱 $\dfrac{P^2 - D}{Q^2}$은 근과 계수의 관계이고, 차 $\dfrac{2\sqrt{D}}{Q}$의 부호는 $Q$의 부호와 같습니다.

## 증명

:::idea
(1)은 [[quadratic-irrational|이차 무리수]]의 (2)가 준 근의 공식을 읽는 것이고, $D - P^2 = b^2 - 4ac - b^2 = -4ac$가 $\pm 2a$의 배수이다. (2)는 분자와 분모에 $m = |Q|$를 곱하면 $Qm = \pm m^2$이 $m^2(D - P^2)$을 나눈다는 것이다. (3)은 $\alpha = \dfrac{P}{Q} + \dfrac{1}{Q}\sqrt{D}$로 쓰고 켤레의 정의를 쓴다.
:::

:::hint
(2)에서 $Q$는 $m$이거나 $-m$이다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)은 [[prime-number|소수]]의 진술에서, (Z5)는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 식의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 (K1)–(K12)로 하고, 실수의 순서의 성질의 번호는 "순서 (10)"처럼, 실수 속의 ℚ(√d)의 번호는 "ℚ(√d) (6)"처럼, 이차 무리수 항목의 번호는 "이차 무리수 (2)"처럼 짚는다.

**(1)** 이차 무리수 (2)에 의해 $\Delta$는 제곱수가 아닌 자연수이고 $\alpha = \dfrac{-b + \sqrt{\Delta}}{2a}$이거나 $\alpha = \dfrac{-b - \sqrt{\Delta}}{2a}$이다.

앞의 경우 $(P, Q, D) = (-b, 2a, \Delta)$로 두면 $P$, $Q$는 정수, $Q = 2a \ne 0$이고 $\alpha = \dfrac{P + \sqrt{D}}{Q}$이다. $D - P^2 = b^2 - 4ac - (-b)^2 = -4ac = (2a)(-2c)$이고 $-2c$는 정수이므로 $Q \mid D - P^2$이다.

뒤의 경우 $\dfrac{-b - \sqrt{\Delta}}{2a} = \dfrac{b + \sqrt{\Delta}}{-2a}$(분자와 분모에 $-1$을 곱했다)이므로 $(P, Q, D) = (b, -2a, \Delta)$로 두면 $Q = -2a \ne 0$이고 $\alpha = \dfrac{P + \sqrt{D}}{Q}$이다. $D - P^2 = b^2 - 4ac - b^2 = -4ac = (-2a)(2c)$이므로 $Q \mid D - P^2$이다.

**(2)** $Q \ne 0$이므로 [[absolute-value|절댓값]]의 (2)에 의해 $m = |Q| > 0$이고, 같은 항목의 (1)에 의해 $m$은 $Q$이거나 $-Q$여서 정수이다. 순서 (10)과 (Z1)에 의해 $m \ge 1$, 곧 $m$은 자연수이다. ℚ(√d) (6)을 $d = D$, $k = m$에 쓰면 $m^2 D = Dm^2$은 제곱수가 아니고 $\sqrt{Dm^2} = m\sqrt{D}$이다. $Dm^2$은 자연수의 곱이므로 자연수이다(순서 (4)의 (iv)와 순서 (10)).

$m \ne 0$이므로 분자와 분모에 $m$을 곱해
$$
\begin{aligned}
\frac{P + \sqrt{D}}{Q} &= \frac{Pm + m\sqrt{D}}{Qm} \\
&= \frac{Pm + \sqrt{Dm^2}}{Qm}
\end{aligned}
$$
이다. 또 $Dm^2 - (Pm)^2 = m^2(D - P^2)$이다. $Q = m$이면 $Qm = m^2$이어서 $Dm^2 - (Pm)^2 = (Qm)(D - P^2)$이고, $Q = -m$이면 $Qm = -m^2$이어서 $Dm^2 - (Pm)^2 = (Qm)(-(D - P^2))$이다. 어느 쪽이든 $D - P^2$과 $-(D - P^2)$은 정수이므로 $Qm \mid Dm^2 - (Pm)^2$이다.

**(3)** (i) $D - P^2 = 0$이면 $D = P^2$이고 $P$는 정수이므로 $D$가 제곱수가 되어 가정에 어긋난다.

(ii) $\alpha = \dfrac{P}{Q} + \dfrac{1}{Q}\sqrt{D}$이고 $\dfrac{P}{Q}$, $\dfrac{1}{Q}$은 유리수이므로 ℚ(√d) (1)에 의해 $\alpha \in \mathbb{Q}(\sqrt{D})$이다. $\sqrt{D}$의 계수 $\dfrac{1}{Q}$은 $0$이 아니므로(그 곱 $Q \cdot \dfrac{1}{Q} = 1 \ne 0$) ℚ(√d) (4)(i)에 의해 $\alpha$는 무리수이고, 따라서 $\alpha \notin \mathbb{Q}$이다. 이차 무리수 (3)에 의해 $\alpha$는 이차 무리수이다. 이차 무리수의 켤레의 정의에 의해 $\alpha'$은 $\mathbb{Q}(\sqrt{D})$에서의 켤레 $\dfrac{P}{Q} - \dfrac{1}{Q}\sqrt{D} = \dfrac{P - \sqrt{D}}{Q}$이다.

(iii) 같은 분모 $Q$의 합과 차로 $\alpha + \alpha' = \dfrac{2P}{Q}$, $\alpha - \alpha' = \dfrac{2\sqrt{D}}{Q}$이다. [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $\sqrt{D}\sqrt{D} = D$이므로
$$
\begin{aligned}
\alpha\alpha' &= \frac{(P + \sqrt{D})(P - \sqrt{D})}{QQ} \\
&= \frac{P^2 - D}{Q^2}
\end{aligned}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[$5t^2 - 2t - 1 = 0$의 두 근]
$a = 5$, $b = -2$, $c = -1$이면 $\Delta = 4 + 20 = 24$이고, $16 < 24 < 25$이므로 $24$는 제곱수가 아닙니다. 두 근은 $\dfrac{2 \pm \sqrt{24}}{10}$입니다.

- $\alpha = \dfrac{2 + \sqrt{24}}{10}$에 (1)을 쓰면 $(P, Q, D) = (2, 10, 24)$이고 $D - P^2 = 20 = 10 \cdot 2$로 나누어떨어집니다. $-4ac = 20$과 같습니다.
- 다른 근 $\dfrac{2 - \sqrt{24}}{10} = \dfrac{-2 + \sqrt{24}}{-10}$에는 $(P, Q, D) = (-2, -10, 24)$이고 $D - P^2 = 20 = (-10)(-2)$입니다.

$\sqrt{24} = 2\sqrt{6}$이므로 $\alpha = \dfrac{1 + \sqrt{6}}{5}$이기도 하고, 이 꼴 $(P, Q, D) = (1, 5, 6)$에서도 $D - P^2 = 5 = 5 \cdot 1$이 나누어떨어집니다. 그래서 표준꼴은 하나로 정해지지 않습니다. (3)에 의해 $\alpha' = \dfrac{1 - \sqrt{6}}{5}$이고, $\alpha + \alpha' = \dfrac{2}{5}$, $\alpha\alpha' = \dfrac{1 - 6}{25} = -\dfrac{1}{5}$은 근과 계수의 관계 $-\dfrac{b}{a}$, $\dfrac{c}{a}$와 맞습니다.
:::

:::counterexample[$\dfrac{\sqrt{2}}{3}$의 처음 꼴]
$\dfrac{\sqrt{2}}{3} = \dfrac{0 + \sqrt{2}}{3}$은 $(P, Q, D) = (0, 3, 2)$인 꼴이지만 $D - P^2 = 2$를 $3$이 나누지 않습니다. 이 꼴은 (3)의 꼴이기는 하지만 $Q \mid D - P^2$은 맞지 않으므로, 이차 무리수를 아무렇게나 $\dfrac{P + \sqrt{D}}{Q}$로 쓰면 조건이 저절로 맞는 것은 아닙니다. (2)를 $m = 3$으로 쓰면
$$
\frac{\sqrt{2}}{3} = \frac{0 + \sqrt{18}}{9}, \quad 18 - 0 = 9 \cdot 2
$$
로 고쳐집니다. 이 수는 $9t^2 - 2 = 0$의 근이기도 해서 (1)로는 $\Delta = 72$에서 $\dfrac{0 + \sqrt{72}}{18}$($72 = 18 \cdot 4$)을 얻습니다.
:::

## 확인 질문

:::check[$\alpha = \dfrac{3 + \sqrt{7}}{2}$의 켤레와 $\alpha + \alpha'$, $\alpha\alpha'$은?]
(3)에 의해 $\alpha' = \dfrac{3 - \sqrt{7}}{2}$이고 $\alpha + \alpha' = \dfrac{6}{2} = 3$, $\alpha\alpha' = \dfrac{9 - 7}{4} = \dfrac{1}{2}$입니다. 이 꼴은 $D - P^2 = 7 - 9 = -2$를 $Q = 2$가 나누므로 이미 표준꼴의 조건을 만족합니다.
:::

:::check[$\alpha = \dfrac{1 + \sqrt{3}}{2}$를 근으로 갖는 정수 계수 이차식은?]
(3)(iii)에 의해 $\alpha + \alpha' = 1$, $\alpha\alpha' = \dfrac{1 - 3}{4} = -\dfrac{1}{2}$이므로 모든 실수 $t$에서 $(t - \alpha)(t - \alpha') = t^2 - t - \dfrac{1}{2}$이고, $2$를 곱한 $2t^2 - 2t - 1 = 0$의 근이 $\alpha$와 $\alpha'$입니다. 거꾸로 이 식의 판별식은 $4 + 8 = 12$이고 근은 $\dfrac{2 \pm \sqrt{12}}{4} = \dfrac{1 \pm \sqrt{3}}{2}$입니다.
:::
