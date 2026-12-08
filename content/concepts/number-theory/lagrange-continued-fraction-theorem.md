---
title: 라그랑주의 연분수 정리
title_en: Lagrange's Theorem on Continued Fractions
aliases: [라그랑주 정리 (연분수), 이차 무리수의 연분수는 주기적이다, 완전몫의 점화식, P_k와 Q_k, Lagrange's theorem on continued fractions, periodicity of continued fractions of quadratic irrationals]
kind: theorem
field: number-theory
msc: ["11A55", "11J70"]
level: undergrad
summary: 이차 무리수 α 를 Q₀ | D − P₀² 인 표준꼴 (P₀ + √D)/Q₀ 로 쓰면 그 연분수 전개의 완전몫은 모두 (P_k + √D)/Q_k 꼴이고, P_k, Q_k 는 정수이며 점화식 P_{k+1} = a_kQ_k − P_k, Q_kQ_{k+1} = D − P_{k+1}² 를 따른다. 충분히 큰 k 에서 완전몫의 켤레가 음수가 되어 0 < Q_k < 2√D, |P_k| < √D 이므로, 유한 비둘기집 원리로 두 완전몫이 같아지고 전개가 주기적이 된다. 그래서 무리수의 연분수 전개가 주기적인 것은 정확히 그 수가 이차 무리수일 때이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, division-theorem, divisibility, archimedean-property, square-root-exists, rational-and-irrational-numbers, finite-set, pigeonhole-principle, floor-function, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, expansion-converges-to-number, rational-iff-terminating-expansion, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, quadratic-irrational, quadratic-irrational-normal-form, periodic-continued-fraction, periodic-implies-quadratic-irrational]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, Theorem 5.5.5 의 (⇐) 증명 (pp.113–114)
    checked: original
    note: "Theorem 5.5.5(p.112)의 (⇐) 방향이 이 항목의 (7)이다. 출처의 증명(pp.113–114)은 aα² + bα + c = 0 에 α = (rₙpₙ₋₁ + pₙ₋₂)/(rₙqₙ₋₁ + qₙ₋₂) 를 넣어 Aₙrₙ² + Bₙrₙ + Cₙ = 0 을 얻고, |αqₙ₋₁ − pₙ₋₁| < 1/qₙ₋₁ 로 정수 Aₙ 을 어림해 세 수 (Aₙ, Bₙ, Cₙ) 가 유한 가지라는 것에서 rₙ 이 유한 가지라고 맺는다. 출처는 증명의 끝에 이 증명이 Hardy–Wright 의 Thm. 177 을 가까이 따른다고 적는다. 이 항목은 그 길 대신 (P_k, Q_k) 의 점화식과 켤레의 부호로 증명한다. 출처 원문에서 본 것: 출처는 'α = pₙ/qₙ = (rₙpₙ₋₁ + pₙ₋₂)/(rₙqₙ₋₁ + qₙ₋₂)'(p.113)로 적는다. α 는 수렴분수가 아니므로 성립하는 것은 α = (rₙpₙ₋₁ + pₙ₋₂)/(rₙqₙ₋₁ + qₙ₋₂) 이다. 'rₙ 이 유한 가지이면 rₙ = rₙ₊ₕ 인 n, h > 0 이 있다'(p.113)는 무한히 많은 번호가 유한 가지 값에 들어간다는 것에 기대며 출처는 그 근거를 따로 적지 않는다. 이 항목은 이것을 번호 M + 1 개와 값 M 개의 비둘기집 원리로 바꾼다. 세 수 (Aₙ, Bₙ, Cₙ) 가 유한 가지라는 데서 rₙ 이 유한 가지라고 맺으려면 각 이차식 Aₙt² + Bₙt + Cₙ 이 영다항식이 아니어야 하는데(Bₙ² − 4AₙCₙ = b² − 4ac ≠ 0 에서 나온다), 출처는 이것을 적지 않는다. '1/qₙ < 1/qₙ₋₁'(p.114)은 n = 1, a₁ = 1 이면 q₁ = q₀ = 1 이라 성립하지 않지만 그 뒤의 |δ| < 1 은 남는다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절, 二次无理数 소절의 定理（Lagrange）와 증명, 二次无理数的余项递推公式, continued-fraction.md:1380–1496; Pell 方程, PQa 算法 소절과 Pell 方程 소절의 예, pell-equation.md:139–163, 268–298"
    checked: original
    note: "출처는 定理（Lagrange）'二次无理数可以表示成循环连分数'(1382–1383행)를 (P_k, Q_k) 로 증명한다(1385–1470행). 이 항목의 진술 (1)–(3), (6), (7)과 증명의 큰 줄기는 출처와 같고, 점화식 P_{k+1} = a_kQ_k − P_k, Q_{k+1} = (D − P_{k+1}²)/Q_k 와 |P_k| < √D, Q_k ≤ 2√D 는 출처의 '二次无理数的余项递推公式' 상자와 그 뒤 문단(1474–1496행)에 있다. 출처의 귀납(1408–1438행)은 'r_{k+1} 도 같은 꼴이라고 하고' 계수를 비교해 P_{k+1}, Q_{k+1} 을 구한다. 이 항목은 (1)에서 P_k, Q_k 를 ℚ(√D) 의 표현의 유일성으로 먼저 정하고, (2)에서 r_{k+1} = 1/(r_k − a_k) 를 직접 계산한다. 출처는 켤레가 충분히 큰 k 에서 음수라는 것을 극한 'lim = (x* − x)/(x* − x) = 1'(1449–1455행)로 보이며, 이 항목의 (5)는 ε = |α − α′|/2 로 번호 N + 2 를 직접 정하는 부호 논법이다. 출처는 '2√D/Q_k = r_k − r_k* > 1 ⇔ 0 < Q_k ≤ 2√D'(1459–1461행)로 Q_k 를 묶고(√D 가 무리수이므로 Q_k = 2√D 인 경우는 없다), |P_k| < √D 는 D − P_k² = Q_kQ_{k−1} > 0 에서 얻는다(1465–1468행). 이 항목의 (6)은 Q_k 의 범위를 같은 r_k − r_k′ = 2√D/Q_k > 1 에서, P_k 의 범위를 r_kr_k′ < 0 에서 얻는다. 1406행은 조건 Q_k | D − P_k² 이 모든 완전몫의 분자에서 √D 의 계수를 1 로 지켜 준다고 적으며, 반례 '$Q_0$이 $D - P_0^2$을 나누지 않는 $\\dfrac{1 + \\sqrt{5}}{3}$' 이 같은 점을 보인다. 출처의 마지막 문장 '必然在无限项内重复'(1470행)는 무한히 많은 번호에 대한 비둘기집이고, 이 항목의 (7)은 번호 M + 1 개로 줄인다. 출처는 이 정리를 라그랑주(Lagrange)의 결과로 소개하고 오일러의 정리와 합쳐 이차 무리수와 주기 연분수가 같다고 적는다(1380행). 이 항목의 (8)이다. pell-equation.md 의 PQa 算法 소절(139–163행)은 같은 점화식으로 (P₀ + √D)/Q₀ 의 전개를 계산하고, Pell 方程 소절의 예(268–298행)는 (P₀, Q₀, D) = (0, 1, 14), (0, 1, 41) 에서 시작한 (P_k, Q_k, a_k) 의 표를 적는다. 예시 '$\\sqrt{6}$의 $P_k$, $Q_k$' 는 같은 방법으로 (0, 1, 6) 에서 시작한 표이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, $(-1)^k$는 [[power-of-a-real-number|실수의 거듭제곱]]의 것, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것, $b \mid c$는 [[divisibility|나눗셈]]의 것이다. 무한 단순 연분수와 그 수렴분수 $c_k = p_k/q_k$($p_k$, $q_k$는 $k \ge -1$)는 [[infinite-continued-fraction|무한 단순 연분수]]와 [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 것이고, 완전몫은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 것, 실수의 연분수 전개는 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것이다. $\mathbb{Q}(\sqrt{D})$와 켤레 $\beta'$은 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것이고, 이차 무리수는 [[quadratic-irrational|이차 무리수]]의 것, 주기와 주기적이라는 말은 [[periodic-continued-fraction|주기 연분수]]의 것이다.

**설정.** $\alpha$를 이차 무리수라 하고, [[quadratic-irrational-normal-form|이차 무리수의 표준꼴]]의 (1)에 의해 정수 $P_0$, $Q_0$과 제곱수가 아닌 자연수 $D$를
$$
\begin{gathered}
\alpha = \frac{P_0 + \sqrt{D}}{Q_0}, \\
Q_0 \ne 0, \quad Q_0 \mid D - P_0^2
\end{gathered}
$$
이 되게 잡아 고정한다. $\alpha$는 무리수이므로 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (4)에 의해 $\alpha$의 연분수 전개 $a_0, a_1, a_2, \dots$는 값이 $\alpha$인 무한 단순 연분수이다. $r_k$를 그 $k$번째 완전몫, $p_k$, $q_k$, $c_k$를 그 수렴분수의 것이라 하자. [[expansion-converges-to-number|연분수 전개의 수렴]]의 (2)에 의해 $r_k$는 전개 과정의 값 $\xi_k$와 같다. 또 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $m < \sqrt{D} < m + 1$인 자연수 $m$이 하나 있다. 이것을 $m$이라 하고 $M = (2m + 1)^2$으로 둔다.

다음이 성립한다.

1. (완전몫의 꼴) $0$ 이상인 모든 $k$에서 $r_k \in \mathbb{Q}(\sqrt{D})$이고, 유리수 $P_k$, $Q_k$로서 $Q_k \ne 0$이고
   $$
   r_k = \frac{P_k + \sqrt{D}}{Q_k}
   $$
   인 것이 정확히 한 쌍 있다. $k = 0$이면 그 쌍은 설정의 $P_0$, $Q_0$이다. 이 $P_k$, $Q_k$를 **$(P_0, Q_0, D)$에서 시작한 $\alpha$의 $P_k$, $Q_k$**라 한다.
2. (점화식) $0$ 이상인 모든 $k$에서 $a_k = \left\lfloor \dfrac{P_k + \sqrt{D}}{Q_k} \right\rfloor$이고, $D - P_{k+1}^2 \ne 0$이며
   $$
   \begin{gathered}
   P_{k+1} = a_k Q_k - P_k, \\
   Q_k Q_{k+1} = D - P_{k+1}^2
   \end{gathered}
   $$
   이다. 곧 $Q_{k+1} = \dfrac{D - P_{k+1}^2}{Q_k}$이다.
3. (정수성) $0$ 이상인 모든 $k$에서 $P_k$, $Q_k$는 정수이고 $Q_k \mid D - P_k^2$이며
   $$
   \begin{aligned}
   Q_{k+1} &= \frac{D - P_k^2}{Q_k} \\
   &\quad + a_k(P_k - P_{k+1})
   \end{aligned}
   $$
   이다(오른쪽 첫 항은 정수). $k \ge 1$이면 $\dfrac{D - P_k^2}{Q_k} = Q_{k-1}$이므로
   $$
   Q_{k+1} = Q_{k-1} + a_k(P_k - P_{k+1})
   $$
   이다.
4. (켤레) $0$ 이상인 모든 $k$에서 $r_k$는 이차 무리수이고
   $$
   \begin{gathered}
   r_k' = \frac{P_k - \sqrt{D}}{Q_k}, \\
   r_k - r_k' = \frac{2\sqrt{D}}{Q_k}, \\
   r_k r_k' = \frac{P_k^2 - D}{Q_k^2}
   \end{gathered}
   $$
   이다. $k \ge 1$이면 $q_{k-1}\alpha' - p_{k-1} \ne 0$이고
   $$
   r_k' = -\frac{q_{k-2}\alpha' - p_{k-2}}{q_{k-1}\alpha' - p_{k-1}}
   $$
   이다.
5. (켤레의 부호) $\alpha' \ne \alpha$이다. $\dfrac{1}{N} < \dfrac{|\alpha - \alpha'|}{2}$인 자연수 $N$이 있고, 그런 $N$을 하나 잡으면 $k \ge N + 2$인 모든 $k$에서 $r_k' < 0$이다.
6. (유계) $k \ge 1$이고 $r_k' < 0$이면
   $$
   \begin{gathered}
   0 < Q_k < 2\sqrt{D}, \\
   -\sqrt{D} < P_k < \sqrt{D}
   \end{gathered}
   $$
   이고, 따라서 $1 \le Q_k \le 2m + 1$, $-m \le P_k \le m$이다.
7. (라그랑주) $\alpha$의 연분수 전개는 주기적이다. 더 자세히, (5)의 $N$에 대하여 $K = N + 2$로 두면 $K \le i < j \le K + M$이고 $(P_i, Q_i) = (P_j, Q_j)$인 정수 $i$, $j$가 있으며, 그런 $i$, $j$에서 $r_i = r_j$이고 $\alpha$의 연분수 전개는 $i$부터 주기 $j - i$를 갖는다.
8. (판정) 무리수 $x$의 연분수 전개가 주기적인 것은 정확히 $x$가 이차 무리수일 때이다.
:::

:::english
Arithmetic and order of real numbers, absolute values, $(-1)^k$, the floor $\lfloor x \rfloor$, divisibility $b \mid c$, infinite simple continued fractions with their convergents $c_k = p_k/q_k$ ($p_k$, $q_k$ for $k \ge -1$, item (6) of the entry on convergents), complete quotients, the continued fraction expansion of a real number, $\mathbb{Q}(\sqrt{D})$ with conjugates $\beta'$, quadratic irrationals, and periods are as in the corresponding entries.

**Setting.** Let $\alpha$ be a quadratic irrational, and by (1) of the entry on the normal form of quadratic irrationals fix integers $P_0$, $Q_0$ and a natural number $D$ that is not a perfect square such that
$$
\begin{gathered}
\alpha = \frac{P_0 + \sqrt{D}}{Q_0}, \\
Q_0 \ne 0, \quad Q_0 \mid D - P_0^2.
\end{gathered}
$$
Since $\alpha$ is irrational, its continued fraction expansion $a_0, a_1, a_2, \dots$ is an infinite simple continued fraction with value $\alpha$. Let $r_k$ be its $k$th complete quotient and $p_k$, $q_k$, $c_k$ those of its convergents; $r_k$ equals the value $\xi_k$ of the expansion process. There is a unique natural number $m$ with $m < \sqrt{D} < m + 1$; put $M = (2m + 1)^2$.

The following hold.

1. (Form of the complete quotients) For every $k \ge 0$ we have $r_k \in \mathbb{Q}(\sqrt{D})$, and there is exactly one pair of rational numbers $P_k$, $Q_k$ with $Q_k \ne 0$ and
   $$
   r_k = \frac{P_k + \sqrt{D}}{Q_k}.
   $$
   For $k = 0$ it is the pair $P_0$, $Q_0$ of the setting. These $P_k$, $Q_k$ are called **the $P_k$, $Q_k$ of $\alpha$ starting from $(P_0, Q_0, D)$**.
2. (Recursion) For every $k \ge 0$ we have $a_k = \left\lfloor \dfrac{P_k + \sqrt{D}}{Q_k} \right\rfloor$, $D - P_{k+1}^2 \ne 0$, and
   $$
   \begin{gathered}
   P_{k+1} = a_k Q_k - P_k, \\
   Q_k Q_{k+1} = D - P_{k+1}^2,
   \end{gathered}
   $$
   that is, $Q_{k+1} = \dfrac{D - P_{k+1}^2}{Q_k}$.
3. (Integrality) For every $k \ge 0$, $P_k$ and $Q_k$ are integers, $Q_k \mid D - P_k^2$, and
   $$
   \begin{aligned}
   Q_{k+1} &= \frac{D - P_k^2}{Q_k} \\
   &\quad + a_k(P_k - P_{k+1})
   \end{aligned}
   $$
   (the first term on the right is an integer). If $k \ge 1$, then $\dfrac{D - P_k^2}{Q_k} = Q_{k-1}$, so
   $$
   Q_{k+1} = Q_{k-1} + a_k(P_k - P_{k+1}).
   $$
4. (Conjugates) For every $k \ge 0$, $r_k$ is a quadratic irrational and
   $$
   \begin{gathered}
   r_k' = \frac{P_k - \sqrt{D}}{Q_k}, \\
   r_k - r_k' = \frac{2\sqrt{D}}{Q_k}, \\
   r_k r_k' = \frac{P_k^2 - D}{Q_k^2}.
   \end{gathered}
   $$
   If $k \ge 1$, then $q_{k-1}\alpha' - p_{k-1} \ne 0$ and
   $$
   r_k' = -\frac{q_{k-2}\alpha' - p_{k-2}}{q_{k-1}\alpha' - p_{k-1}}.
   $$
5. (Sign of the conjugates) $\alpha' \ne \alpha$. There is a natural number $N$ with $\dfrac{1}{N} < \dfrac{|\alpha - \alpha'|}{2}$, and for any such $N$ we have $r_k' < 0$ for every $k \ge N + 2$.
6. (Bounds) If $k \ge 1$ and $r_k' < 0$, then
   $$
   \begin{gathered}
   0 < Q_k < 2\sqrt{D}, \\
   -\sqrt{D} < P_k < \sqrt{D},
   \end{gathered}
   $$
   and hence $1 \le Q_k \le 2m + 1$ and $-m \le P_k \le m$.
7. (Lagrange) The continued fraction expansion of $\alpha$ is periodic. More precisely, with $N$ as in (5) and $K = N + 2$, there are integers $i$, $j$ with $K \le i < j \le K + M$ and $(P_i, Q_i) = (P_j, Q_j)$; for any such $i$, $j$ we have $r_i = r_j$, and the continued fraction expansion of $\alpha$ has period $j - i$ from $i$ on.
8. (Criterion) The continued fraction expansion of an irrational number $x$ is periodic if and only if $x$ is a quadratic irrational.
:::

## 직관

연분수 전개는 "바닥을 떼고 뒤집기"를 끝없이 되풀이하는 과정입니다. 이차 무리수에서 시작하면 그 과정에서 나오는 수(완전몫)는 모두 $\dfrac{P + \sqrt{D}}{Q}$ 꼴이고, 바뀌는 것은 두 정수 $P$, $Q$뿐입니다. 뒤집을 때 분모를 유리화하면 새 분모가 $\dfrac{D - P^2}{Q}$인데, $Q$가 $D - P^2$을 나누도록 처음에 맞춰 두면 이것이 계속 정수로 남습니다(3).

이제 핵심은 $P$와 $Q$가 아무렇게나 커질 수 없다는 것입니다. 그 열쇠가 켤레입니다. 완전몫 $r_k$는 $k \ge 1$이면 늘 $1$보다 크지만, 그 켤레 $r_k'$은 처음 몇 번을 지나면 음수가 됩니다. 수렴분수 $c_k$가 $\alpha$에 바짝 다가가면 $\alpha'$에서 본 두 수렴분수 $c_{k-1}$, $c_{k-2}$는 같은 쪽에 있게 되고, (4)의 식에서 그 두 차의 비에 음의 부호가 붙기 때문입니다. 양수 $r_k$와 음수 $r_k'$의 차 $\dfrac{2\sqrt{D}}{Q_k}$는 $1$보다 크고 곱 $\dfrac{P_k^2 - D}{Q_k^2}$는 음수이므로, $Q_k$는 $0$과 $2\sqrt{D}$ 사이, $P_k$는 $-\sqrt{D}$와 $\sqrt{D}$ 사이에 갇힙니다(6).

정수 쌍 $(P_k, Q_k)$가 놓일 자리가 $M$개뿐이므로, 번호를 $M + 1$개 고르면 두 번호에서 쌍이 같습니다. 쌍이 같으면 완전몫이 같고, 완전몫이 같으면 그 뒤의 전개는 같은 순서를 되풀이합니다. 무한히 오래 기다릴 필요 없이, 켤레가 음수가 되는 번호 $K$부터 $M$걸음 안에 같은 쌍이 다시 나온다는 것이 (7)의 내용입니다.

## 증명

:::idea
(1)은 $\mathbb{Q}(\sqrt{D})$가 체라는 것과 표현의 유일성, (2)는 $r_{k+1} = \dfrac{1}{r_k - a_k}$를 직접 유리화하는 계산, (3)은 (2)에서 나오는 $k$에 대한 귀납이다. (4)는 꼬리 공식에 켤레를 씌우고 $r_k'$에 대해 푼다. (5)는 $c_j$가 $\alpha$의 $\varepsilon$-근방에 들어가면 $\alpha' - c_j$의 부호가 $\alpha' - \alpha$의 부호와 같아진다는 것, (6)은 $r_k > 1$과 $r_k' < 0$을 (4)의 차와 곱에 넣는 것, (7)은 쌍 $(P, Q)$를 $1$부터 $M$까지의 정수 하나로 적어 비둘기집 원리를 쓰는 것이다.
:::

:::hint
(3)의 귀납에서 $D - P_{k+1}^2 = D - (a_k Q_k - P_k)^2$을 펴면 $D - P_k^2$과 $Q_k$의 배수의 합이 된다.
:::

:::hint
(7)에서 쌍 $(P, Q)$($-m \le P \le m$, $1 \le Q \le 2m + 1$)를 정수 $(P + m)(2m + 1) + Q$로 적으면 이것은 $1$ 이상 $M$ 이하이고, 나눗셈 정리의 유일성에 의해 쌍이 다르면 정수도 다르다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 아래에서 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 번호는 "꼬리 (3)"처럼, [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 번호는 "ℚ(√d) (1)"처럼, [[quadratic-irrational|이차 무리수]]의 번호는 "이차 무리수 (5)"처럼 짚는다. $k$에 대한 귀납은 [[well-ordering-principle|정렬 원리]]의 (2)로 한다.

**(1)** 먼저 $k$에 대한 귀납으로 $r_k \in \mathbb{Q}(\sqrt{D})$를 보인다. $r_0 = \alpha$이고 [[quadratic-irrational-normal-form|이차 무리수의 표준꼴]]의 (3)(ii)에 의해 $\alpha \in \mathbb{Q}(\sqrt{D})$이다. $r_k \in \mathbb{Q}(\sqrt{D})$라 하자. 꼬리 (3)에 의해 $r_k$는 정수가 아니므로 $r_k - a_k \ne 0$이고 $r_{k+1} = \dfrac{1}{r_k - a_k}$이다. ℚ(√d) (1)에 의해 $\mathbb{Q}(\sqrt{D})$는 $\mathbb{Q}$를 포함하는 $\mathbb{R}$의 부분체이므로 정수 $a_k$를 빼고 $0$이 아닌 수의 역수를 취해도 그 안에 있다. 따라서 $r_{k+1} \in \mathbb{Q}(\sqrt{D})$이다.

꼬리 (1)에 의해 $r_k$는 무한 단순 연분수($k$번째 꼬리)의 값이므로 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (1)에 의해 무리수이다. ℚ(√d) (1)에 의해 $r_k = x + y\sqrt{D}$인 유리수 $x$, $y$가 하나씩 있고, $r_k \notin \mathbb{Q}$이므로 $y \ne 0$이다. $Q_k = \dfrac{1}{y}$, $P_k = \dfrac{x}{y}$로 두면 이것들은 유리수이고 $Q_k \ne 0$이며 $\dfrac{P_k + \sqrt{D}}{Q_k} = x + y\sqrt{D} = r_k$이다. 거꾸로 유리수 $P$, $Q$($Q \ne 0$)가 $r_k = \dfrac{P + \sqrt{D}}{Q} = \dfrac{P}{Q} + \dfrac{1}{Q}\sqrt{D}$를 만족하면 ℚ(√d) (1)의 유일성에 의해 $\dfrac{1}{Q} = y$, $\dfrac{P}{Q} = x$이므로 $Q = Q_k$, $P = P_k$이다. 설정의 $P_0$, $Q_0$은 정수이므로 유리수이고 $r_0 = \alpha$에 대해 이 등식을 만족하므로, 그 쌍이 $k = 0$의 쌍이다.

**(2)** 꼬리 (3)에 의해 $a_k = \lfloor r_k \rfloor$이다. $P' = a_k Q_k - P_k$로 두면 $P'$은 유리수이고
$$
\begin{aligned}
r_k - a_k &= \frac{P_k - a_k Q_k + \sqrt{D}}{Q_k} \\
&= \frac{\sqrt{D} - P'}{Q_k}
\end{aligned}
$$
이다. $D - P'^2 = 0$이면 $P'^2 = D$이므로 $P' \ge 0$이면 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $\sqrt{D} = P'$, $P' < 0$이면 같은 이유로 $\sqrt{D} = -P'$이 되어 $\sqrt{D}$가 유리수가 된다. 이것은 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)과 어긋나므로 $D - P'^2 \ne 0$이다. $(\sqrt{D} - P')(\sqrt{D} + P') = D - P'^2$이므로
$$
\begin{aligned}
r_{k+1} &= \frac{Q_k}{\sqrt{D} - P'} = \frac{Q_k(P' + \sqrt{D})}{D - P'^2} \\
&= \frac{P' + \sqrt{D}}{Q'}, \quad Q' = \frac{D - P'^2}{Q_k}
\end{aligned}
$$
이다. $Q'$은 $0$이 아닌 유리수이므로 (1)의 유일성에 의해 $P_{k+1} = P'$, $Q_{k+1} = Q'$이다. 이것이 (2)의 두 식이다.

**(3)** $k$에 대한 귀납으로 "$P_k$, $Q_k$는 정수이고 $Q_k \mid D - P_k^2$"를 보인다. $k = 0$이면 설정 그대로이다. $k$에서 성립한다고 하자. $Q_k \mid D - P_k^2$이므로 $D - P_k^2 = Q_k e$인 정수 $e$가 있고, $Q_k \ne 0$이므로 $e = \dfrac{D - P_k^2}{Q_k}$이다. $a_k$는 정수이므로 (2)에 의해 $P_{k+1} = a_k Q_k - P_k$는 정수이다. 또
$$
\begin{aligned}
D - P_{k+1}^2 &= D - (a_k Q_k - P_k)^2 \\
&= Q_k e + 2a_k P_k Q_k \\
&\quad - a_k^2 Q_k^2
\end{aligned}
$$
이므로 $D - P_{k+1}^2 = Q_k\bigl(e + a_k(2P_k - a_k Q_k)\bigr)$이다. $2P_k - a_k Q_k = P_k - P_{k+1}$이므로, (2)에 의해
$$
\begin{aligned}
Q_{k+1} &= \frac{D - P_{k+1}^2}{Q_k} \\
&= e + a_k(P_k - P_{k+1})
\end{aligned}
$$
이고 이것은 정수이다. (2)의 $D - P_{k+1}^2 = Q_{k+1} Q_k$에서 $Q_k$는 정수이므로 $Q_{k+1} \mid D - P_{k+1}^2$이다. 이것으로 귀납이 끝나고, 둘째 식도 함께 얻었다. $k \ge 1$이면 (2)를 $k - 1$에 써서 $Q_{k-1} Q_k = D - P_k^2$이므로 $Q_k \ne 0$으로 나누어 $\dfrac{D - P_k^2}{Q_k} = Q_{k-1}$이다.

**(4)** (1)에서 $r_k$는 $\mathbb{Q}(\sqrt{D})$의 원소인 무리수이므로 이차 무리수 (3)에 의해 이차 무리수이다. $r_k = \dfrac{P_k}{Q_k} + \dfrac{1}{Q_k}\sqrt{D}$이고 두 계수는 유리수이므로 켤레의 정의에 의해 $r_k' = \dfrac{P_k}{Q_k} - \dfrac{1}{Q_k}\sqrt{D} = \dfrac{P_k - \sqrt{D}}{Q_k}$이다. 차와 곱은 이 두 식에서 바로 계산된다($(P_k + \sqrt{D})(P_k - \sqrt{D}) = P_k^2 - D$).

$k \ge 1$이라 하자. 꼬리 (4)의 둘째 식에 의해
$$
\alpha = \frac{r_k p_{k-1} + p_{k-2}}{r_k q_{k-1} + q_{k-2}}
$$
이고 분모는 양수이다. $p$, $q$는 정수이고([[continued-fraction-convergents|수렴분수와 점화식]]의 (6)), [[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 (1)과 (6)에 의해 $p_{k-1} q_{k-2} - p_{k-2} q_{k-1} = (-1)^k \ne 0$이다. 이차 무리수 (5)의 (i)과 (iii)을 $r_k$와 $u = p_{k-1}$, $v = p_{k-2}$, $w = q_{k-1}$, $z = q_{k-2}$에 쓰면 $r_k' q_{k-1} + q_{k-2} \ne 0$이고
$$
\alpha' = \frac{r_k' p_{k-1} + p_{k-2}}{r_k' q_{k-1} + q_{k-2}}
$$
이다. 분모를 곱해 정리하면 $r_k'(q_{k-1}\alpha' - p_{k-1}) = p_{k-2} - q_{k-2}\alpha'$이다. 이차 무리수 (4)(i)에 의해 $\alpha'$은 무리수이고, 수렴분수와 점화식의 (6)에 의해 그 항목의 (5)가 모든 $k \ge 0$에서 성립하므로 $q_{k-1} \ge 1$이고, $q_{k-1}\alpha' - p_{k-1} = 0$이면 $\alpha' = \dfrac{p_{k-1}}{q_{k-1}}$이 유리수가 되어 어긋난다. 따라서 $q_{k-1}\alpha' - p_{k-1} \ne 0$이고 양변을 이것으로 나누면 (4)의 마지막 식이다.

**(5)** 이차 무리수 (4)(i)에 의해 $\alpha' \ne \alpha$이므로 $\varepsilon = \dfrac{|\alpha - \alpha'|}{2} > 0$이고, [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $\dfrac{1}{N} < \varepsilon$인 자연수 $N$이 있으며 $N$ 이상인 모든 자연수 $j$에서도 $\dfrac{1}{j} < \varepsilon$이다. [[expansion-converges-to-number|연분수 전개의 수렴]]의 (1)에 의해 $j \ge N$이면 $|\alpha - c_j| < \dfrac{1}{j} < \varepsilon$이다.

$j \ge N$에서 $\alpha' - c_j$의 부호를 본다. $\alpha' < \alpha$이면 $\varepsilon = \dfrac{\alpha - \alpha'}{2}$이고 $c_j > \alpha - \varepsilon = \dfrac{\alpha + \alpha'}{2} > \alpha'$이므로 $\alpha' - c_j < 0$이다. $\alpha' > \alpha$이면 $\varepsilon = \dfrac{\alpha' - \alpha}{2}$이고 $c_j < \alpha + \varepsilon = \dfrac{\alpha + \alpha'}{2} < \alpha'$이므로 $\alpha' - c_j > 0$이다. 어느 경우든 $j \ge N$인 모든 $j$에서 $\alpha' - c_j$는 $0$이 아니고 부호가 같다.

$k \ge N + 2$라 하자. 그러면 $k - 1 \ge k - 2 \ge N \ge 1$이고 $q_{k-1}$, $q_{k-2}$는 양수이며, $q_j\alpha' - p_j = q_j(\alpha' - c_j)$이므로 (4)에 의해
$$
r_k' = -\frac{q_{k-2}}{q_{k-1}} \cdot \frac{\alpha' - c_{k-2}}{\alpha' - c_{k-1}}
$$
이다. 두 분수는 모두 양수이므로 $r_k' < 0$이다.

**(6)** $k \ge 1$이므로 꼬리 (3)에 의해 $r_k > 1$이다. $r_k' < 0$이므로 $r_k - r_k' > 1$이고 $r_k r_k' < 0$이다. (4)에 의해 $\dfrac{2\sqrt{D}}{Q_k} > 1 > 0$이다. $\sqrt{D} > 0$이므로 $Q_k < 0$이면 이 분수가 음수가 되어 어긋나고, 따라서 $Q_k > 0$이며 양변에 $Q_k$를 곱해 $2\sqrt{D} > Q_k$이다. 또 (4)에 의해 $\dfrac{P_k^2 - D}{Q_k^2} < 0$이고 $Q_k^2 > 0$이므로 $P_k^2 < D$이다. $P_k \ge \sqrt{D}$이면 두 쪽이 $0$ 이상이므로 $P_k^2 \ge \sqrt{D}\sqrt{D} = D$가 되어 어긋나고, $P_k \le -\sqrt{D}$이면 $-P_k \ge \sqrt{D}$에서 같은 방법으로 $P_k^2 = (-P_k)^2 \ge D$가 되어 어긋난다. 따라서 $-\sqrt{D} < P_k < \sqrt{D}$이다.

(3)에 의해 $P_k$, $Q_k$는 정수이다. $-(m + 1) < -\sqrt{D} < P_k < \sqrt{D} < m + 1$이므로 (Z1)에 의해 $-m \le P_k \le m$이다. $0 < Q_k < 2\sqrt{D} < 2m + 2$이므로 (Z1)에 의해 $1 \le Q_k \le 2m + 1$이다.

**(7)** $K = N + 2$로 두면 (5)와 (6)에 의해 $k \ge K$인 모든 $k$에서 $-m \le P_k \le m$, $1 \le Q_k \le 2m + 1$이다($K \ge 3$). $\{1, \dots, M + 1\}$의 원소 $i$마다
$$
\begin{aligned}
f(i) &= (P_{K + i - 1} + m)(2m + 1) \\
&\quad + Q_{K + i - 1}
\end{aligned}
$$
로 두자. $0 \le P_{K+i-1} + m \le 2m$이고 $1 \le Q_{K+i-1} \le 2m + 1$이므로 $1 \le f(i) \le 2m(2m + 1) + 2m + 1 = M$이다. 따라서 $f$는 $\{1, \dots, M + 1\}$에서 $\{1, \dots, M\}$으로의 함수이다. [[finite-set|유한집합]]의 (F2)에 의해 두 집합은 원소를 각각 $M + 1$개, $M$개 가지므로, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $i_1 \ne i_2$이고 $f(i_1) = f(i_2)$인 $i_1$, $i_2$가 있다. (Z5)에 의해 $i_1 < i_2$로 잡을 수 있다. $i = K + i_1 - 1$, $j = K + i_2 - 1$로 두면 $K \le i < j \le K + M$이다.

$f(i_1) - 1 = (P_i + m)(2m + 1) + (Q_i - 1)$이고 $0 \le Q_i - 1 < 2m + 1$이며, $j$에 대해서도 같다. [[division-theorem|나눗셈 정리]]의 유일성에 의해 $P_i + m = P_j + m$, $Q_i - 1 = Q_j - 1$, 곧 $(P_i, Q_i) = (P_j, Q_j)$이다.

$(P_i, Q_i) = (P_j, Q_j)$이면 (1)에 의해 $r_i = \dfrac{P_i + \sqrt{D}}{Q_i} = \dfrac{P_j + \sqrt{D}}{Q_j} = r_j$이다. [[periodic-continued-fraction|주기 연분수]]의 (4)를 $n_0 = i$, $\ell = j - i \ge 1$에 쓰면 $\alpha$의 연분수 전개는 $i$부터 주기 $j - i$를 갖는다. 따라서 주기적이다.

**(8)** $x$가 이차 무리수이면 (7)에 의해 그 연분수 전개는 주기적이다. 거꾸로 $x$가 무리수이고 그 연분수 전개가 주기적이면 [[periodic-implies-quadratic-irrational|주기 연분수는 이차 무리수 (오일러)]]의 (3)에 의해 $x$는 이차 무리수이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sqrt{6}$의 $P_k$, $Q_k$]
$\alpha = \sqrt{6} = \dfrac{0 + \sqrt{6}}{1}$이고 $1 \mid 6 - 0$이므로 $(P_0, Q_0, D) = (0, 1, 6)$으로 둡니다. $2 < \sqrt{6} < 3$이므로 $m = 2$입니다. (2)의 점화식으로 계산하면
$$
\begin{aligned}
k = 0&: (P, Q) = (0, 1), \ a_0 = 2, \\
k = 1&: (P, Q) = (2, 2), \ a_1 = 2, \\
k = 2&: (P, Q) = (2, 1), \ a_2 = 4, \\
k = 3&: (P, Q) = (2, 2)
\end{aligned}
$$
입니다. 예를 들어 $P_1 = 2 \cdot 1 - 0 = 2$, $Q_1 = \dfrac{6 - 4}{1} = 2$, $a_1 = \left\lfloor \dfrac{2 + \sqrt{6}}{2} \right\rfloor = 2$, $P_2 = 2 \cdot 2 - 2 = 2$, $Q_2 = \dfrac{6 - 4}{2} = 1$입니다. $(P_3, Q_3) = (P_1, Q_1)$이므로 $r_3 = r_1$이고, 전개는 $1$부터 주기 $2$를 가져 $\sqrt{6} = [2; \overline{2, 4}]$입니다. $k \ge 1$에서 켤레 $r_1' = \dfrac{2 - \sqrt{6}}{2}$, $r_2' = 2 - \sqrt{6}$은 이미 음수이고, (6)대로 $1 \le Q_k \le 5$, $-2 \le P_k \le 2$입니다.
:::

:::counterexample[$-\dfrac{1 + \sqrt{7}}{3}$의 첫째 완전몫]
(6)의 가정 $r_k' < 0$은 빼면 안 됩니다. $\alpha = -\dfrac{1 + \sqrt{7}}{3} = \dfrac{1 + \sqrt{7}}{-3}$이고 $-3 \mid 7 - 1$이므로 $(P_0, Q_0, D) = (1, -3, 7)$입니다. $a_0 = \lfloor \alpha \rfloor = -2$이고 $P_1 = (-2)(-3) - 1 = 5$, $Q_1 = \dfrac{7 - 25}{-3} = 6$이어서
$$
r_1 = \frac{5 + \sqrt{7}}{6}, \quad r_1' = \frac{5 - \sqrt{7}}{6} > 0
$$
입니다. 이때 $P_1 = 5 > \sqrt{7}$이고 $Q_1 = 6 > 2\sqrt{7}$이어서 (6)의 두 부등식이 모두 깨집니다. 다음 번호에서는 $(P_2, Q_2) = (1, 1)$, $r_2' = 1 - \sqrt{7} < 0$이고, 그 뒤로는 $(P_k, Q_k)$가 $(2, 3)$, $(1, 2)$, $(1, 3)$, $(2, 1)$을 되풀이하여 $\alpha = [-2; 1, 3, \overline{1, 1, 1, 4}]$입니다.
:::

:::counterexample[$Q_0$이 $D - P_0^2$을 나누지 않는 $\dfrac{1 + \sqrt{5}}{3}$]
(3)에는 설정의 $Q_0 \mid D - P_0^2$이 필요합니다. $\dfrac{1 + \sqrt{5}}{3}$을 $(P_0, Q_0, D) = (1, 3, 5)$로 쓰면 $5 - 1 = 4$를 $3$이 나누지 않습니다. 이 쌍에서 (1), (2)의 계산을 그대로 하면 $a_0 = 1$, $P_1 = 1 \cdot 3 - 1 = 2$, $Q_1 = \dfrac{5 - 4}{3} = \dfrac{1}{3}$이어서 $Q_1$이 정수가 아닙니다. [[quadratic-irrational-normal-form|이차 무리수의 표준꼴]]의 (2)대로 분자와 분모에 $3$을 곱해 $(P_0, Q_0, D) = (3, 9, 45)$로 시작하면 $45 - 9 = 36 = 9 \cdot 4$이고, $P_1 = 6$, $Q_1 = \dfrac{45 - 36}{9} = 1$로 정수가 됩니다.
:::

## 역사와 맥락

OI Wiki의 연분수 문서는 이 정리를 라그랑주(Lagrange)의 결과로 소개하고, 모든 주기 연분수가 이차 무리수라는 오일러(Euler)의 결과와 합쳐 이차 무리수와 주기 연분수가 같은 것이라고 적는다. Stein은 이차 무리수의 연분수가 결국 되풀이된다는 증명이 뜻밖에 어렵고 흥미로운 유한성 논법을 쓴다고 적고(p.111), 자신의 증명이 Hardy와 Wright의 책의 Theorem 177을 가까이 따른다고 밝힌다(p.114).

## 확인 질문

:::check[(1)에서 $Q_k = 0$이 될 수 있는가?]
될 수 없습니다. (1)의 $Q_k$는 $r_k = x + y\sqrt{D}$의 $y$의 역수 $\dfrac{1}{y}$로 정해지고, $r_k$가 무리수이므로 $y \ne 0$입니다. 그래서 (2)에서 $Q_k$로 나누는 것도 늘 뜻이 있습니다.
:::

:::check[$D = 7$이면 (7)의 $M$은 얼마이고, $(P_k, Q_k)$가 놓일 수 있는 자리는 무엇인가?]
$2 < \sqrt{7} < 3$이므로 $m = 2$이고 $M = 5^2 = 25$입니다. (6)에 의해 $k \ge 1$이고 $r_k' < 0$이면 $-2 \le P_k \le 2$, $1 \le Q_k \le 5$이므로 쌍은 이 $5 \times 5 = 25$자리 가운데 하나입니다. 실제로 $\alpha = -\dfrac{1 + \sqrt{7}}{3}$의 반례에서는 $k \ge 3$에서 네 자리 $(2, 3)$, $(1, 2)$, $(1, 3)$, $(2, 1)$만 쓰입니다.
:::
