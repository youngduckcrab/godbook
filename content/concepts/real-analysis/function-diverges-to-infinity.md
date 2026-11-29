---
title: 무한대로 발산하는 함수
title_en: Function Diverging to Infinity
aliases: [함수의 무한대로의 발산, ∞로 발산하는 함수, 극한의 자리, diverges to infinity, infinite limit of a function]
kind: definition
field: real-analysis
msc: ["26A03"]
level: undergrad
summary: 점, 왼쪽·오른쪽, ∞, −∞ 의 다섯 가지 극한의 자리를 한 말로 묶고, 모든 실수 M 에 대하여 그 자리 가까이에서 f(x) 가 M 보다 크면 f 가 그 자리에서 ∞ 로 발산한다고 한다. 수열판과의 일치, 비교, 합과 곱, 역수, 수열로 보기와 자리에서의 수렴의 사칙연산·부등식·조임을 함께 진술한다.
requires: [open-sentence, natural-numbers-are-infinite, prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, upper-bound-and-supremum, power-of-a-real-number, sequence, limit-of-sequence, sequence-diverges-to-infinity, real-valued-function, cluster-point, limit-of-a-function, one-sided-limit, limits-of-functions-and-inequalities, limit-laws-for-functions, limit-at-infinity, limit-laws-at-infinity]
sources:
  - ref: lebl-basic-analysis
    loc: 3.5.2절 Infinite limit, Definition 3.5.6, Example 3.5.7 (p.146–147); 3.5.4절 Exercise 3.5.4, 3.5.5, 3.5.6, 3.5.7, 3.5.8 (p.148)
    checked: original
    note: "출처의 Definition 3.5.6(p.146–147)은 ∞ 가 S 의 집적점일 때 모든 N ∈ ℝ 에 M 이 있어 x ∈ S, x ≥ M 이면 f(x) > N 인 것을 'f(x) 가 x → ∞ 에서 ∞ 로 발산한다'고 하고 lim f(x) := ∞ 로 쓰며, x → −∞, x → c 와 −∞ 로의 발산의 정의는 Exercise 3.5.5 로 둔다. 이 항목은 그 다섯 경우를 '극한의 자리'와 '자리 가까이에서'라는 말로 한 번에 정의하고, 'lim f(x) = ∞' 를 쓰지 않는다. 출처는 같은 문단에서 'converges to infinity' 라는 말이 쓰이기도 한다고 적는다. (5)의 '∞ 로 발산하면 수렴하지 않는다'는 Exercise 3.5.4(f : ℝ → ℝ, x → ∞)이고, (6)의 수열판과의 일치는 수렴에 대한 Exercise 3.5.7 을 ∞ 로의 발산에 옮긴 것이다. (7)은 Exercise 3.5.8(수열판 판정의 '필요하고 충분하다')의 한 방향이다. 출처의 그 연습문제의 다른 방향은 이 항목이 싣지 않는다. 예시 '$x^3 - x$의 $\\infty$에서의 발산'은 Exercise 3.5.6(최고차계수가 1 인 다항식, n 이 홀수이면 x → ∞ 에서 ∞)의 n = 3 경우와 같은 발상이다."
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 Infinite Limits, Definition 2.1.8, Example 2.1.12, 그 뒤 문단, Example 2.1.13, 2.1.14 (trench_real_analysis.tex:3488–3625); 연습문제 2.1.19–2.1.24, 2.1.27–2.1.30 (tex:4100–4263)"
    checked: original
    note: "출처의 Definition 2.1.8(tex:3524)은 f 가 구간 (a, x₀) 에서 정의되고 모든 실수 M 에 δ > 0 이 있어 x₀ − δ < x < x₀ 이면 f(x) > M 일 때 f(x) 가 x₀ 의 왼쪽에서 ∞ 로 간다고 하고 lim_{x→x₀−} f(x) = ∞ 또는 f(x₀−) = ∞ 로 쓰며, 다른 경우의 정의는 Exercise 2.1.19, 2.1.21 로 두고(tex:3538–3539), x → ±∞ 에서의 정의는 Exercise 2.1.23 이 묻는다. 이 항목은 정의역을 구간으로 요구하지 않고 '자리'의 조건(집적점, 위로 유계가 아님)만 요구한다. 반례 '$x^{-1}$의 $0$에서의 두 한쪽'은 Example 2.1.12(tex:3537)의 1/x 의 0− 에서 −∞, 0+ 에서 ∞ 와 같은 함수이고, 소절 첫머리(tex:3490–3505)가 1/x 는 0 의 오른쪽에서 한없이 커지고 왼쪽에서 한없이 작아져 0 에서 극한이 없다고 적는 것과 같은 결론이다. Exercise 2.1.22 (a)(1/x³ 의 0 에서의 극한)와 Exercise 2.1.27(확장 실수의 극한이 있는 것은 두 한쪽 극한이 있고 같을 때)도 같은 발상이다. 출처는 Example 2.1.12 뒤 둘째 문단(tex:3575–3586)에서 Theorem 2.1.4 의 합·곱·몫이 L₁, L₂ 가운데 무한대가 있어도 우변이 부정형이 아니면 성립한다고 적고 증명을 Exercise 2.1.28–2.1.30 으로 둔다. 이 항목은 ∞ 를 수로 쓰지 않으므로 그것을 (9)와 (10)으로 경우마다 나누어 가정을 적었다. 예시 '$x^3 - x$의 $\\infty$에서의 발산'은 Exercise 2.1.24 (c)(x^{2k+1} 의 ∞ 에서의 극한)와 같은 대상의 꼴이고, Example 2.1.14(e^{2x} − e^x = e^{2x}(1 − e^{−x}))처럼 인수로 나누어 곱의 꼴로 바꾸는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 지휘자 확인에서 '충분히 작은 x' 의 정의 중복을 고쳤고, 수열 판정의 역방향 대신 코시 판정법으로 증명했다"
added: 2026-11-29
---

:::statement
실함수, 상수함수, 항등함수 $i_S$, 제한, 함수의 합·곱·상수배·절댓값·역수는 [[real-valued-function]]의 것이고, 위로 유계·아래로 유계는 [[upper-bound-and-supremum]]의 것이다. 집적점은 [[cluster-point]], 수렴과 "$c$ 가까이에서 성립한다"는 [[limit-of-a-function]], 집합 $S_{<c}$, $S_{>c}$, 왼쪽·오른쪽에서 수렴한다는 것과 "$c$의 왼쪽(오른쪽) 가까이에서 성립한다"는 [[one-sided-limit|한쪽 극한]], $\infty$·$-\infty$에서 수렴한다는 것과 "충분히 큰 $x$에서 성립한다"는 [[limit-at-infinity|무한대에서의 극한]], "충분히 작은 $x$에서 성립한다"는 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 것이다. 수열이 $\infty$, $-\infty$로 발산한다는 것은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 것이다. $S$를 $\mathbb{R}$의 부분집합, $f : S \to \mathbb{R}$를 $S$ 위의 실함수라 하자.

**극한의 자리.** 다음 다섯 가지를 $S$의 **극한의 자리**(place of a limit)라 하고, 줄여서 자리라 한다.

- (가) $S$의 집적점인 실수 $c$.
- (나) $c$가 $S_{<c}$의 집적점인 실수 $c$에 대하여, 기호 $c^-$.
- (다) $c$가 $S_{>c}$의 집적점인 실수 $c$에 대하여, 기호 $c^+$.
- (라) $S$가 위로 유계가 아닐 때, 기호 $\infty$.
- (마) $S$가 아래로 유계가 아닐 때, 기호 $-\infty$.

$c^-$, $c^+$, $\infty$, $-\infty$는 실수가 아니라 기호이다.

**자리 가까이에서, 자리에서 수렴한다.** $\alpha$를 $S$의 자리, $P(x)$를 $S$의 원소 $x$에 관한 열린 문장, $L$을 실수라 하자. "$P(x)$가 **$\alpha$ 가까이에서 성립한다**"와 "$f$가 **$\alpha$에서 $L$로 수렴한다**"는 다음 뜻이다.

| 자리 $\alpha$ | $P(x)$가 $\alpha$ 가까이에서 성립한다 | $f$가 $\alpha$에서 $L$로 수렴한다 |
|---|---|---|
| (가) $c$ | $c$ 가까이에서 성립한다 | $c$에서 $L$로 수렴한다 |
| (나) $c^-$ | $c$의 왼쪽 가까이에서 성립한다 | $c$에서 왼쪽에서 $L$로 수렴한다 |
| (다) $c^+$ | $c$의 오른쪽 가까이에서 성립한다 | $c$에서 오른쪽에서 $L$로 수렴한다 |
| (라) $\infty$ | 충분히 큰 $x$에서 성립한다 | $\infty$에서 $L$로 수렴한다 |
| (마) $-\infty$ | 충분히 작은 $x$에서 성립한다 | $-\infty$에서 $L$로 수렴한다 |

$f$가 $\alpha$에서 **수렴한다**는 것은 정확히 어떤 실수로 수렴할 때이다.

**$\alpha$로 가는 수열.** 수열 $(x_n)$의 모든 항이 $S$에 속한다고 하자. $(x_n)$이 **$\alpha$로 간다**는 것은 정확히 다음일 때이다. (가) 모든 $n$에서 $x_n \ne c$이고 $(x_n)$이 $c$로 수렴한다. (나) 모든 $n$에서 $x_n < c$이고 $(x_n)$이 $c$로 수렴한다. (다) 모든 $n$에서 $c < x_n$이고 $(x_n)$이 $c$로 수렴한다. (라) $(x_n)$이 $\infty$로 발산한다. (마) $(x_n)$이 $-\infty$로 발산한다.

**무한대로의 발산.** $\alpha$를 $S$의 자리라 하자. $f$가 **$\alpha$에서 $\infty$로 발산한다**(diverges to infinity at $\alpha$)는 것은 정확히, 모든 실수 $M$에 대하여 "$M < f(x)$"가 $\alpha$ 가까이에서 성립할 때이다. $f$가 **$\alpha$에서 $-\infty$로 발산한다**는 것은 정확히, 모든 실수 $M$에 대하여 "$f(x) < M$"이 $\alpha$ 가까이에서 성립할 때이다. 이것을 "$x$가 $\alpha$로 갈 때 $f(x)$는 $\infty$($-\infty$)로 발산한다"고도 말한다. 여기서 $\infty$, $-\infty$는 이 말의 일부이고, 극한의 기호 $\lim$은 수렴할 때의 실수에만 쓰므로 이때 쓰지 않는다.

다음이 성립한다. 아래에서 $\alpha$는 $S$의 자리이고 $g : S \to \mathbb{R}$도 실함수이다.

1. (자리의 성질) $P(x)$, $Q(x)$를 $S$의 원소 $x$에 관한 열린 문장, $L$을 실수라 하자.
   - (i) $P(x)$와 $Q(x)$가 각각 $\alpha$ 가까이에서 성립하면 "$P(x)$이고 $Q(x)$"도 $\alpha$ 가까이에서 성립한다.
   - (ii) $P(x)$가 $\alpha$ 가까이에서 성립하면, $\alpha$는 집합 $\{x \in S : P(x)\}$의 자리이기도 하다. 특히 $P(x)$가 참인 $x \in S$가 있다.
   - (iii) $S$의 모든 원소 $x$에서 $P(x)$가 참이면 $P(x)$는 $\alpha$ 가까이에서 성립한다.
   - (iv) $f$가 $\alpha$에서 $L$로 수렴하는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 "$|f(x) - L| < \varepsilon$"이 $\alpha$ 가까이에서 성립할 때이다.
   - (v) (유일성) $f$가 $\alpha$에서 $L$로 수렴하고 실수 $L'$으로도 수렴하면 $L = L'$이다.
   - (vi) (부분집합) $A \subseteq S$이고 $\alpha$가 $A$의 자리이면, $P(x)$가 $\alpha$ 가까이에서 성립할 때 $A$의 원소 $x$에 관한 열린 문장 $P(x)$도 $\alpha$ 가까이에서 성립한다. 따라서 $f$가 $\alpha$에서 $L$로 수렴하면 $f|_A$도 그렇고, $f$가 $\alpha$에서 $\infty$($-\infty$)로 발산하면 $f|_A$도 그렇다.
   - (vii) (더 큰 집합) $S \subseteq T \subseteq \mathbb{R}$이면 $\alpha$는 $T$의 자리이기도 하다.
   - (viii) (수열) 수열 $(x_n)$이 $\alpha$로 가고 $P(x)$가 $\alpha$ 가까이에서 성립하면, 자연수 $N$이 있어 $N$ 이상인 모든 자연수 $n$에서 $P(x_n)$이 참이다.
2. (펼친 꼴) $f$가 $\alpha$에서 $\infty$로 발산하는 것은 정확히, 모든 실수 $M$에 대하여 다음을 만족하는 것이 있을 때이다. (가) 양의 실수 $\delta$가 있어 $x \in S$, $x \ne c$, $|x - c| < \delta$이면 $M < f(x)$이다. (나) 양의 실수 $\delta$가 있어 $x \in S$, $c - \delta < x < c$이면 $M < f(x)$이다. (다) 양의 실수 $\delta$가 있어 $x \in S$, $c < x < c + \delta$이면 $M < f(x)$이다. (라) 실수 $K$가 있어 $x \in S$, $K < x$이면 $M < f(x)$이다. (마) 실수 $K$가 있어 $x \in S$, $x < K$이면 $M < f(x)$이다. $-\infty$로의 발산은 "$M < f(x)$"를 "$f(x) < M$"으로 바꾼 것이다.
3. (부호 바꾸기) $f$가 $\alpha$에서 $-\infty$로 발산하는 것은 정확히 $-f$가 $\alpha$에서 $\infty$로 발산할 때이다.
4. (등호를 허락한 꼴) $f$가 $\alpha$에서 $\infty$로 발산하는 것은 정확히 모든 실수 $M$에 대하여 "$M \le f(x)$"가 $\alpha$ 가까이에서 성립할 때이다. $-\infty$도 같은 꼴로 "$f(x) \le M$"이다.
5. (수렴과의 관계) $f$가 $\alpha$에서 $\infty$로 발산하면 $f$는 $\alpha$에서 수렴하지 않는다. $-\infty$도 그렇다. $\infty$로 발산하면서 $-\infty$로도 발산하는 함수는 없다.
6. (수열판과의 일치) $\mathbb{N}$은 위로 유계가 아니므로 $\infty$는 $\mathbb{N}$의 자리이다.
   - (i) $h : \mathbb{N} \to \mathbb{R}$가 $\infty$에서 $\infty$로 발산하는 것은 정확히 $n$번째 항이 $h(n)$인 수열이 [[sequence-diverges-to-infinity]]의 뜻으로 $\infty$로 발산할 때이다. $-\infty$도 그렇다.
   - (ii) $\mathbb{N} \subseteq S$이고 $f$가 $\infty$에서 $\infty$로 발산하면 $n$번째 항이 $f(n)$인 수열은 $\infty$로 발산한다.
7. (수열로 보기) $f$가 $\alpha$에서 $\infty$로 발산하고 수열 $(x_n)$이 $\alpha$로 가면, 수열 $(f(x_n))$은 $\infty$로 발산한다. $f$가 $\alpha$에서 $L$로 수렴하고 $(x_n)$이 $\alpha$로 가면 $(f(x_n))$은 $L$로 수렴한다.
8. (비교) "$f(x) \le g(x)$"가 $\alpha$ 가까이에서 성립한다고 하자. $f$가 $\alpha$에서 $\infty$로 발산하면 $g$도 그렇고, $g$가 $\alpha$에서 $-\infty$로 발산하면 $f$도 그렇다.
9. (합, 상수배, 곱) $f$가 $\alpha$에서 $\infty$로 발산한다고 하자.
   - (i) 실수 $b$가 있어 "$b \le g(x)$"가 $\alpha$ 가까이에서 성립하면 $f + g$는 $\alpha$에서 $\infty$로 발산한다. $g$가 $\alpha$에서 수렴하거나 $\infty$로 발산하면 그런 $b$가 있다.
   - (ii) 실수 $k$가 $0 < k$이면 $kf$는 $\alpha$에서 $\infty$로 발산하고, $k < 0$이면 $-\infty$로 발산한다.
   - (iii) 양의 실수 $d$가 있어 "$d \le g(x)$"가 $\alpha$ 가까이에서 성립하면 $fg$는 $\alpha$에서 $\infty$로 발산한다. $g$가 $\alpha$에서 양의 실수로 수렴하거나 $\infty$로 발산하면 그런 $d$가 있다.
10. (역수) $Z = \{x \in S : f(x) \ne 0\}$으로 두고 $1/f : Z \to \mathbb{R}$는 [[real-valued-function]]의 (5)의 것이다.
    - (i) $f$가 $\alpha$에서 $\infty$($-\infty$)로 발산하면 "$0 < f(x)$"("$f(x) < 0$")가 $\alpha$ 가까이에서 성립하고, $\alpha$는 $Z$의 자리이며, $1/f$는 $\alpha$에서 $0$으로 수렴한다.
    - (ii) $f$가 $\alpha$에서 $0$으로 수렴하고 "$0 < f(x)$"("$f(x) < 0$")가 $\alpha$ 가까이에서 성립하면, $\alpha$는 $Z$의 자리이고 $1/f$는 $\alpha$에서 $\infty$($-\infty$)로 발산한다.
    - (iii) $S$의 모든 원소 $x$에서 $f(x) \ne 0$이면 $Z = S$이고, $|f|$가 $\alpha$에서 $\infty$로 발산하는 것은 정확히 $1/f$가 $\alpha$에서 $0$으로 수렴할 때이다. $S$의 모든 원소에서 $0 < f(x)$이면 $f$가 $\alpha$에서 $\infty$로 발산하는 것은 정확히 $1/f$가 $0$으로 수렴할 때이고, 모든 원소에서 $f(x) < 0$이면 $f$가 $\alpha$에서 $-\infty$로 발산하는 것은 정확히 $1/f$가 $0$으로 수렴할 때이다.
11. (항등함수와 $x^{-1}$)
    - (i) $S$가 위로 유계가 아니면 $i_S$는 $\infty$에서 $\infty$로 발산하고, $S$가 아래로 유계가 아니면 $i_S$는 $-\infty$에서 $-\infty$로 발산한다.
    - (ii) $T = S_{>0}$이고 $0$이 $T$의 집적점이면, $x^{-1}$로 정한 함수 $T \to \mathbb{R}$는 $0^+$에서 $\infty$로 발산한다. $T = S_{<0}$이고 $0$이 $T$의 집적점이면, $x^{-1}$로 정한 함수 $T \to \mathbb{R}$는 $0^-$에서 $-\infty$로 발산한다.
12. (자리에서의 수렴: 상수, 사칙연산, 부등식, 조임) $k$, $a$, $b$를 실수, $h : S \to \mathbb{R}$를 실함수라 하자. (ii)–(vi)에서는 $f$, $g$가 $\alpha$에서 각각 $L_1$, $L_2$로 수렴한다고 한다.
    - (i) $S$ 위의 값이 $k$인 상수함수는 $\alpha$에서 $k$로 수렴한다.
    - (ii) $f + g$, $f - g$, $fg$, $kf$, $|f|$는 $\alpha$에서 각각 $L_1 + L_2$, $L_1 - L_2$, $L_1 L_2$, $k L_1$, $|L_1|$로 수렴한다.
    - (iii) "$|f(x)| < |L_1| + 1$"이 $\alpha$ 가까이에서 성립한다.
    - (iv) $L_2 \ne 0$이라 하고 $Z = \{x \in S : g(x) \ne 0\}$으로 두자. 그러면 "$g(x) \ne 0$"이 $\alpha$ 가까이에서 성립하고, $\alpha$는 $Z$의 자리이며, $1/g : Z \to \mathbb{R}$와 $f/g : Z \to \mathbb{R}$는 $\alpha$에서 각각 $L_2^{-1}$, $L_1/L_2$로 수렴한다.
    - (v) $a < L_1$이면 "$a < f(x)$"가, $L_1 < b$이면 "$f(x) < b$"가 $\alpha$ 가까이에서 성립한다.
    - (vi) "$f(x) \le g(x)$"가 $\alpha$ 가까이에서 성립하면 $L_1 \le L_2$이다. "$a \le f(x)$"가 $\alpha$ 가까이에서 성립하면 $a \le L_1$이고, "$f(x) \le b$"가 $\alpha$ 가까이에서 성립하면 $L_1 \le b$이다.
    - (vii) (조임) "$f(x) \le h(x) \le g(x)$"가 $\alpha$ 가까이에서 성립하고 $L_1 = L_2$이면, $h$는 $\alpha$에서 $L_1$로 수렴한다.
:::

:::english
Real-valued functions, constant functions, identity functions $i_S$, restrictions and sums, products, constant multiples, absolute values and reciprocals of functions are as in the entry on real-valued functions; bounded above and bounded below are as in the entry on upper bounds. Cluster points, convergence and "holds near $c$", the sets $S_{<c}$, $S_{>c}$, one-sided convergence and "holds near $c$ on the left (right)", convergence at $\infty$, $-\infty$ and "holds for all sufficiently large $x$", "holds for all sufficiently small $x$", and divergence of sequences to $\infty$, $-\infty$ are as in their entries. Let $S$ be a subset of $\mathbb{R}$ and $f : S \to \mathbb{R}$ a real-valued function on $S$.

**Places of limits.** The following five are called **places of a limit** of $S$, or places for short.

- (a) A real number $c$ that is a cluster point of $S$.
- (b) For a real number $c$ that is a cluster point of $S_{<c}$, the symbol $c^-$.
- (c) For a real number $c$ that is a cluster point of $S_{>c}$, the symbol $c^+$.
- (d) When $S$ is not bounded above, the symbol $\infty$.
- (e) When $S$ is not bounded below, the symbol $-\infty$.

$c^-$, $c^+$, $\infty$, $-\infty$ are symbols, not real numbers.

**Near a place, convergence at a place.** Let $\alpha$ be a place of $S$, $P(x)$ an open sentence about elements $x$ of $S$, and $L$ a real number. "$P(x)$ **holds near $\alpha$**" and "$f$ **converges to $L$ at $\alpha$**" mean the following.

| place $\alpha$ | $P(x)$ holds near $\alpha$ | $f$ converges to $L$ at $\alpha$ |
|---|---|---|
| (a) $c$ | holds near $c$ | converges to $L$ at $c$ |
| (b) $c^-$ | holds near $c$ on the left | converges to $L$ from the left at $c$ |
| (c) $c^+$ | holds near $c$ on the right | converges to $L$ from the right at $c$ |
| (d) $\infty$ | holds for all sufficiently large $x$ | converges to $L$ at $\infty$ |
| (e) $-\infty$ | holds for all sufficiently small $x$ | converges to $L$ at $-\infty$ |

$f$ **converges** at $\alpha$ exactly when it converges to some real number.

**Sequences going to $\alpha$.** Suppose every term of a sequence $(x_n)$ lies in $S$. $(x_n)$ **goes to $\alpha$** exactly in the following cases. (a) $x_n \ne c$ for all $n$ and $(x_n)$ converges to $c$. (b) $x_n < c$ for all $n$ and $(x_n)$ converges to $c$. (c) $c < x_n$ for all $n$ and $(x_n)$ converges to $c$. (d) $(x_n)$ diverges to $\infty$. (e) $(x_n)$ diverges to $-\infty$.

**Divergence to infinity.** Let $\alpha$ be a place of $S$. $f$ **diverges to infinity at $\alpha$** exactly when for every real number $M$, "$M < f(x)$" holds near $\alpha$. $f$ **diverges to $-\infty$ at $\alpha$** exactly when for every real number $M$, "$f(x) < M$" holds near $\alpha$. We also say "$f(x)$ diverges to $\infty$ ($-\infty$) as $x$ goes to $\alpha$". Here $\infty$, $-\infty$ are parts of the phrase, and since the limit symbol $\lim$ is used only for the real number of a convergent limit, it is not used here.

The following hold. Below, $\alpha$ is a place of $S$ and $g : S \to \mathbb{R}$ is also a real-valued function.

1. (Properties of places) Let $P(x)$, $Q(x)$ be open sentences about elements $x$ of $S$ and $L$ a real number.
   - (i) If $P(x)$ and $Q(x)$ each hold near $\alpha$, then "$P(x)$ and $Q(x)$" holds near $\alpha$.
   - (ii) If $P(x)$ holds near $\alpha$, then $\alpha$ is also a place of the set $\{x \in S : P(x)\}$. In particular, there is $x \in S$ for which $P(x)$ is true.
   - (iii) If $P(x)$ is true for every element $x$ of $S$, then $P(x)$ holds near $\alpha$.
   - (iv) $f$ converges to $L$ at $\alpha$ exactly when for every positive real $\varepsilon$, "$|f(x) - L| < \varepsilon$" holds near $\alpha$.
   - (v) (Uniqueness) If $f$ converges to $L$ and also to a real number $L'$ at $\alpha$, then $L = L'$.
   - (vi) (Subsets) If $A \subseteq S$ and $\alpha$ is a place of $A$, then whenever $P(x)$ holds near $\alpha$, the open sentence $P(x)$ about elements $x$ of $A$ also holds near $\alpha$. Hence if $f$ converges to $L$ at $\alpha$, so does $f|_A$, and if $f$ diverges to $\infty$ ($-\infty$) at $\alpha$, so does $f|_A$.
   - (vii) (Larger sets) If $S \subseteq T \subseteq \mathbb{R}$, then $\alpha$ is also a place of $T$.
   - (viii) (Sequences) If a sequence $(x_n)$ goes to $\alpha$ and $P(x)$ holds near $\alpha$, then there is a natural number $N$ such that $P(x_n)$ is true for every natural number $n \ge N$.
2. (Unfolded form) $f$ diverges to $\infty$ at $\alpha$ exactly when for every real number $M$ there is the following. (a) A positive real $\delta$ such that $M < f(x)$ whenever $x \in S$, $x \ne c$, $|x - c| < \delta$. (b) A positive real $\delta$ such that $M < f(x)$ whenever $x \in S$, $c - \delta < x < c$. (c) A positive real $\delta$ such that $M < f(x)$ whenever $x \in S$, $c < x < c + \delta$. (d) A real $K$ such that $M < f(x)$ whenever $x \in S$, $K < x$. (e) A real $K$ such that $M < f(x)$ whenever $x \in S$, $x < K$. Divergence to $-\infty$ is obtained by replacing "$M < f(x)$" by "$f(x) < M$".
3. (Changing sign) $f$ diverges to $-\infty$ at $\alpha$ exactly when $-f$ diverges to $\infty$ at $\alpha$.
4. (Form with equality allowed) $f$ diverges to $\infty$ at $\alpha$ exactly when for every real $M$, "$M \le f(x)$" holds near $\alpha$. The same holds for $-\infty$ with "$f(x) \le M$".
5. (Relation to convergence) If $f$ diverges to $\infty$ at $\alpha$, then $f$ does not converge at $\alpha$. The same holds for $-\infty$. No function diverges both to $\infty$ and to $-\infty$.
6. (Agreement with sequences) Since $\mathbb{N}$ is not bounded above, $\infty$ is a place of $\mathbb{N}$.
   - (i) $h : \mathbb{N} \to \mathbb{R}$ diverges to $\infty$ at $\infty$ exactly when the sequence whose $n$th term is $h(n)$ diverges to $\infty$ in the sense of sequences. The same holds for $-\infty$.
   - (ii) If $\mathbb{N} \subseteq S$ and $f$ diverges to $\infty$ at $\infty$, then the sequence whose $n$th term is $f(n)$ diverges to $\infty$.
7. (Sequences) If $f$ diverges to $\infty$ at $\alpha$ and a sequence $(x_n)$ goes to $\alpha$, then the sequence $(f(x_n))$ diverges to $\infty$. If $f$ converges to $L$ at $\alpha$ and $(x_n)$ goes to $\alpha$, then $(f(x_n))$ converges to $L$.
8. (Comparison) Suppose "$f(x) \le g(x)$" holds near $\alpha$. If $f$ diverges to $\infty$ at $\alpha$, then so does $g$; if $g$ diverges to $-\infty$ at $\alpha$, then so does $f$.
9. (Sums, constant multiples, products) Suppose $f$ diverges to $\infty$ at $\alpha$.
   - (i) If there is a real number $b$ such that "$b \le g(x)$" holds near $\alpha$, then $f + g$ diverges to $\infty$ at $\alpha$. Such $b$ exists if $g$ converges at $\alpha$ or diverges to $\infty$ there.
   - (ii) For a real number $k$, if $0 < k$ then $kf$ diverges to $\infty$ at $\alpha$, and if $k < 0$ it diverges to $-\infty$.
   - (iii) If there is a positive real $d$ such that "$d \le g(x)$" holds near $\alpha$, then $fg$ diverges to $\infty$ at $\alpha$. Such $d$ exists if $g$ converges to a positive real number at $\alpha$ or diverges to $\infty$ there.
10. (Reciprocals) Let $Z = \{x \in S : f(x) \ne 0\}$ and let $1/f : Z \to \mathbb{R}$ be as in the entry on real-valued functions.
    - (i) If $f$ diverges to $\infty$ ($-\infty$) at $\alpha$, then "$0 < f(x)$" ("$f(x) < 0$") holds near $\alpha$, $\alpha$ is a place of $Z$, and $1/f$ converges to $0$ at $\alpha$.
    - (ii) If $f$ converges to $0$ at $\alpha$ and "$0 < f(x)$" ("$f(x) < 0$") holds near $\alpha$, then $\alpha$ is a place of $Z$ and $1/f$ diverges to $\infty$ ($-\infty$) at $\alpha$.
    - (iii) If $f(x) \ne 0$ for every element $x$ of $S$, then $Z = S$, and $|f|$ diverges to $\infty$ at $\alpha$ exactly when $1/f$ converges to $0$ at $\alpha$. If $0 < f(x)$ for every element of $S$, then $f$ diverges to $\infty$ at $\alpha$ exactly when $1/f$ converges to $0$; if $f(x) < 0$ for every element, then $f$ diverges to $-\infty$ at $\alpha$ exactly when $1/f$ converges to $0$.
11. (The identity and $x^{-1}$)
    - (i) If $S$ is not bounded above, then $i_S$ diverges to $\infty$ at $\infty$; if $S$ is not bounded below, then $i_S$ diverges to $-\infty$ at $-\infty$.
    - (ii) If $T = S_{>0}$ and $0$ is a cluster point of $T$, then the function $T \to \mathbb{R}$ given by $x^{-1}$ diverges to $\infty$ at $0^+$. If $T = S_{<0}$ and $0$ is a cluster point of $T$, then the function $T \to \mathbb{R}$ given by $x^{-1}$ diverges to $-\infty$ at $0^-$.
12. (Convergence at a place: constants, arithmetic, inequalities, squeeze) Let $k$, $a$, $b$ be real numbers and $h : S \to \mathbb{R}$ a real-valued function. In (ii)–(vi), suppose $f$, $g$ converge to $L_1$, $L_2$ at $\alpha$.
    - (i) The constant function on $S$ with value $k$ converges to $k$ at $\alpha$.
    - (ii) $f + g$, $f - g$, $fg$, $kf$, $|f|$ converge at $\alpha$ to $L_1 + L_2$, $L_1 - L_2$, $L_1 L_2$, $k L_1$, $|L_1|$, respectively.
    - (iii) "$|f(x)| < |L_1| + 1$" holds near $\alpha$.
    - (iv) Suppose $L_2 \ne 0$ and let $Z = \{x \in S : g(x) \ne 0\}$. Then "$g(x) \ne 0$" holds near $\alpha$, $\alpha$ is a place of $Z$, and $1/g : Z \to \mathbb{R}$ and $f/g : Z \to \mathbb{R}$ converge at $\alpha$ to $L_2^{-1}$ and $L_1/L_2$, respectively.
    - (v) If $a < L_1$, then "$a < f(x)$" holds near $\alpha$; if $L_1 < b$, then "$f(x) < b$" holds near $\alpha$.
    - (vi) If "$f(x) \le g(x)$" holds near $\alpha$, then $L_1 \le L_2$. If "$a \le f(x)$" holds near $\alpha$, then $a \le L_1$; if "$f(x) \le b$" holds near $\alpha$, then $L_1 \le b$.
    - (vii) (Squeeze) If "$f(x) \le h(x) \le g(x)$" holds near $\alpha$ and $L_1 = L_2$, then $h$ converges to $L_1$ at $\alpha$.
:::

## 직관

[[sequence-diverges-to-infinity|무한대로 발산하는 수열]]은 "어떤 높이에 선을 그어도, 어느 번호부터는 모든 항이 그 선 위에 있다"는 것이었습니다. 함수에서는 "어느 번호부터" 대신 "$x$가 어디로 가는가"를 정해야 합니다. $x$가 점 $c$로 갈 수도, $c$의 왼쪽에서만 갈 수도, 한없이 커지거나 작아질 수도 있습니다. 이 항목은 그 다섯 가지를 **자리**라 부르고, 각각에 대해 앞 항목들이 정한 "가까이에서 성립한다"를 표 하나로 모읍니다. 그러면 "∞로 발산한다"는 다섯 번 정의하지 않고 "모든 $M$에 대하여 '$M < f(x)$'가 $\alpha$ 가까이에서 성립한다"는 한 문장으로 정의됩니다.

증명도 다섯 번 쓰지 않습니다. 비교, 합, 곱, 역수의 증명에서 자리에 관해 쓰이는 것은 (1)의 성질들, 특히 "가까이에서 성립하는 두 조건은 함께 가까이에서 성립한다"와 "가까이에서 성립하는 조건을 만족하는 점이 있다"이기 때문입니다. 이 두 성질은 $-\infty$를 빼면 자리마다 앞 항목에 진술되어 있고, $-\infty$의 경우는 이 항목이 보입니다.

$\infty$로 발산하는 함수는 (5)에 의해 그 자리에서 수렴하지 않습니다. 그래서 "$\infty$로 발산한다"는 수렴하지 않는 여러 모습 가운데 하나에 붙인 이름이고, $\lim$ 기호로 쓰지 않습니다. 반례 '$x^{-1}$의 $0$에서의 두 한쪽'처럼, 한쪽 자리에서는 발산하는 방향이 정해져도 두 쪽을 함께 보면 어느 쪽으로도 발산하지 않을 수 있습니다.

## 성질의 증명

:::proof
(K…)는 [[real-number-arithmetic]]의 진술이고, "순서 성질 (n)"은 [[order-properties-of-reals]]의 번호, "절댓값 (n)"은 [[absolute-value]]의 번호이다. 이 증명에서 "함수의 극한 (n)"은 [[limit-of-a-function]], "한쪽 극한 (n)"은 [[one-sided-limit]], "무한대 극한 (n)"은 [[limit-at-infinity]], "수열판 (n)"은 [[sequence-diverges-to-infinity]]의 번호이다. 한쪽 극한의 (1)–(7)은 왼쪽에 대한 것이고 오른쪽은 그 항목의 (8)로 같은 것이 성립하므로, (다)는 그 (8)로 읽는다.

**1의 증명.** 자리마다 확인한다.

- (i) (가)는 함수의 극한 (2)의 (i), (나)는 한쪽 극한 (4)의 (i), (다)는 그 (8), (라)는 무한대 극한 (2)의 (i)이다. (마): 실수 $K_1$, $K_2$가 있어 $x < K_1$이면 $P(x)$, $x < K_2$이면 $Q(x)$라 하자. $K = \min\{K_1, K_2\}$로 두면 절댓값 (10)에 의해 $K \le K_1$, $K \le K_2$이므로 $x < K$이면 순서 성질 (1)의 (v)에 의해 $x < K_1$, $x < K_2$이고 $P(x)$, $Q(x)$가 둘 다 참이다.
- (ii) $A = \{x \in S : P(x)\}$로 둔다. (가) 함수의 극한 (2)의 (ii)에 의해 $c$는 $A$의 집적점이다. (나) 한쪽 극한 (4)의 (ii)에 의해 $c$는 $\{x \in S_{<c} : P(x)\} = A_{<c}$의 집적점이다. (다) 그 (8). (라) 무한대 극한 (2)의 (ii)에 의해 $A$는 위로 유계가 아니다. (마) $x < K$이면 $P(x)$인 $K$를 잡는다. 실수 $M$을 잡고 $M' = \min\{M, K\}$로 두면, $S$가 아래로 유계가 아니므로 $M'$은 $S$의 하계가 아니고 $x < M'$인 $x \in S$가 있다. 이 $x$는 $x < K$이므로 $A$의 원소이고 $x < M$이다. 따라서 $M$은 $A$의 하계가 아니고, $A$는 아래로 유계가 아니다. 어느 경우든 $\alpha$는 $A$의 자리이고, (가)–(다)에서는 집적점의 정의, (라)·(마)에서는 위의 논증에 의해 $A$는 공집합이 아니다.
- (iii) (가)는 함수의 극한 (2)의 (iii), (라)는 무한대 극한 (2)의 (v)이다. (나), (다)는 $\delta_0 = 1$, (마)는 아무 실수 $K$로 정의를 만족한다.
- (iv) (가)는 [[limit-of-a-function]]의 진술("$c$ 가까이에서"로 쓴 꼴), (나)는 한쪽 극한 (1), (다)는 그 (8), (라)는 무한대 극한의 진술("충분히 큰 $x$에서"로 쓴 꼴)이고, (마)는 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 진술("충분히 작은 $x$에서"의 정의 뒤 문장)이다.
- (v) (가) 함수의 극한 (3), (나)·(다) 한쪽 극한 (3)과 (8), (라) 무한대 극한 (4), (마) 무한대 극한 (9)의 (iii).
- (vi) 다섯 경우 모두 정의의 $\delta_0$이나 $K$를 그대로 쓰면 된다. $A$의 원소는 $S$의 원소이기 때문이다. 수렴과 발산의 문장은 이것과 (iv), 발산의 정의에서 나온다.
- (vii) (가) [[cluster-point]]의 (4). (나) $S_{<c} \subseteq T_{<c}$이므로 같은 (4). (다) 같다. (라) $T$의 상계는 $S$의 상계이므로 $T$는 위로 유계가 아니다. (마) 같은 까닭으로 아래로 유계가 아니다.
- (viii) (가) $P(x)$가 성립하는 $\delta_0$을 잡는다. $(x_n)$이 $c$로 수렴하므로 [[limit-of-sequence]]의 정의에 의해 $n \ge N$이면 $|x_n - c| < \delta_0$인 자연수 $N$이 있고, $x_n \ne c$이므로 $P(x_n)$이다. (나) $n \ge N$이면 $|x_n - c| < \delta_0$이고, 절댓값 (8)에 의해 $c - \delta_0 < x_n$이며 $x_n < c$이므로 $P(x_n)$이다. (다) 같은 꼴. (라) $K < x$이면 $P(x)$인 $K$를 잡으면, 수열판의 정의에 의해 $n \ge N$이면 $K < x_n$인 $N$이 있다. (마) 같은 꼴로 $x_n < K$.

**2의 증명.** 발산의 정의에 자리 가까이의 뜻(표)을 넣은 것이다. (가)는 함수의 극한의 "$c$ 가까이에서"의 정의, (나)·(다)는 한쪽 극한의 "왼쪽·오른쪽 가까이에서"의 정의, (라)는 무한대 극한의 "충분히 큰 $x$에서"의 정의, (마)는 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 "충분히 작은 $x$에서"의 정의이다.

**3의 증명.** 실수 $M$에 대하여 순서 성질 (3)의 (iii)과 (K9)에 의해 "$f(x) < -M$"인 것은 정확히 "$M < -f(x)$"일 때이다. $f$가 $-\infty$로 발산하면 실수 $M$마다 정의를 $-M$에 써서 "$M < (-f)(x)$"가 $\alpha$ 가까이에서 성립하고, 거꾸로도 같다.

**4의 증명.** $M < f(x)$이면 $M \le f(x)$이다. 거꾸로 조건이 성립하면, 실수 $M$에 대하여 "$M + 1 \le f(x)$"가 $\alpha$ 가까이에서 성립하고 순서 성질 (5)의 (ii), (2)의 (ii), (1)의 (v)에 의해 $M < M + 1 \le f(x)$이다. $-\infty$는 "$f(x) \le M - 1$"과 $M - 1 < M$으로 같다.

**5의 증명.** $f$가 $\alpha$에서 $\infty$로 발산하고 실수 $L$로 수렴한다고 하자. (1)의 (iv)를 $\varepsilon = 1$에 써서 "$|f(x) - L| < 1$"이, 발산의 정의를 $M = L + 1$에 써서 "$L + 1 < f(x)$"가 $\alpha$ 가까이에서 성립한다. (1)의 (i), (ii)에 의해 둘이 함께 참인 $x \in S$가 있다. 절댓값 (8)에 의해 $f(x) < L + 1$이고 $L + 1 < f(x)$이므로 순서 성질 (1)의 (i)에 어긋난다. $-\infty$로 발산하면서 $L$로 수렴하면, 같은 꼴로 "$|f(x) - L| < 1$"과 "$f(x) < L - 1$"을 함께 만족하는 $x$가 있고, 절댓값 (8)의 $L - 1 < f(x)$와 어긋난다. 끝 문장: 두 쪽으로 발산하면 "$0 < f(x)$"와 "$f(x) < 0$"이 $\alpha$ 가까이에서 함께 성립하고 (1)의 (i), (ii)로 둘을 만족하는 $x$가 있어 어긋난다.

**6의 증명.** [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\mathbb{N}$은 위로 유계가 아니다. (i) $h$가 $\infty$에서 $\infty$로 발산한다고 하고 실수 $M$을 잡는다. (2)의 (라)의 $K$를 잡고 아르키메데스 성질의 (1)로 $K < N$인 자연수 $N$을 잡으면, $n \ge N$인 자연수 $n$에서 $K < n$이므로 $M < h(n)$이다. 거꾸로 수열이 $\infty$로 발산하면, 실수 $M$에 대하여 $n \ge N$이면 $M < h(n)$인 자연수 $N$이 있다. $K = N - 1$로 두면, 자연수 $n$이 $K < n$이면 [[prime-number]]의 (Z1)과 순서 성질 (10)에 의해 $N \le n$이고 $M < h(n)$이다. $-\infty$는 (3)과 수열판 (1)로 옮긴다. (ii) (1)의 (vi)으로 $f|_{\mathbb{N}}$이 $\infty$에서 $\infty$로 발산하고, (i)에 의해 수열 $(f(n))$이 $\infty$로 발산한다.

**7의 증명.** 실수 $M$을 잡으면 "$M < f(x)$"가 $\alpha$ 가까이에서 성립하고, (1)의 (viii)에 의해 $n \ge N$이면 $M < f(x_n)$인 $N$이 있다. 수렴의 경우는 양의 실수 $\varepsilon$에 대하여 (1)의 (iv)와 (viii)로 $n \ge N$이면 $|f(x_n) - L| < \varepsilon$이다.

**8의 증명.** 실수 $M$에 대하여 "$M < f(x)$"와 "$f(x) \le g(x)$"가 $\alpha$ 가까이에서 성립하므로 (1)의 (i)과 순서 성질 (1)의 (v)에 의해 "$M < g(x)$"가 $\alpha$ 가까이에서 성립한다. 뒤 문장은 "$f(x) \le g(x) < M$"으로 같다.

**9의 증명.** (i) 실수 $M$에 대하여 "$M - b < f(x)$"와 "$b \le g(x)$"가 $\alpha$ 가까이에서 성립하므로, (1)의 (i)과 순서 성질 (2)의 (iv), (K2), (K5), (K4)에 의해 "$M < f(x) + g(x)$"가 $\alpha$ 가까이에서 성립한다. $g$가 $L$로 수렴하면 (1)의 (iv)를 $\varepsilon = 1$에 써서 절댓값 (8)에 의해 "$L - 1 < g(x)$"가 성립하므로 $b = L - 1$이고, $g$가 $\infty$로 발산하면 $M = 0$에 써서 $b = 0$이다.
(ii) $0 < k$이면 순서 성질 (6)의 (i)에 의해 $0 < k^{-1}$이고, "$M k^{-1} < f(x)$"가 $\alpha$ 가까이에서 성립하므로 순서 성질 (4)의 (i)과 (K1), (K2), (K8)의 (iii), (K4)에 의해 "$M < k f(x)$"가 성립한다. $k < 0$이면 $0 < -k$이므로 $(-k)f$가 $\infty$로 발산하고, (K9)에 의해 $(-k)f = -(kf)$이므로 (3)에 의해 $kf$는 $-\infty$로 발산한다.
(iii) 실수 $M$에 대하여 $M' = \max\{M, 0\}$로 두면 절댓값 (10)에 의해 $M \le M'$, $0 \le M'$이다. 순서 성질 (6)의 (i)과 (4)의 (iv)에 의해 $0 \le M' d^{-1}$이다. "$M' d^{-1} < f(x)$"와 "$d \le g(x)$"가 $\alpha$ 가까이에서 성립하므로 (1)의 (i)에 의해 둘이 함께 성립한다. 그런 $x$에서 $0 \le M' d^{-1} < f(x)$이므로 $0 < f(x)$이고, 순서 성질 (4)의 (i)에 의해 $M' < d\,f(x)$, (4)의 (iii)에 의해 $d\,f(x) \le g(x) f(x)$이므로 (K1)과 순서 성질 (1)의 (v)에 의해 $M < f(x) g(x)$이다. $g$가 양의 실수 $L$로 수렴하면 (1)의 (iv)를 $\varepsilon = L 2^{-1}$(순서 성질 (8)에 의해 양수)에 써서 절댓값 (8)로 "$L - L2^{-1} < g(x)$"가 성립하고, (K3), (K7), (K8)의 (iii)에 의해 $L - L 2^{-1} = L 2^{-1}$이므로 $d = L 2^{-1}$이다. $g$가 $\infty$로 발산하면 $M = 1$에 써서 $d = 1$이다.

**10의 증명.** (i) $\infty$의 경우. 정의를 $M = 0$에 쓰면 "$0 < f(x)$"가 $\alpha$ 가까이에서 성립한다. (1)의 (ii)에 의해 $\alpha$는 $\{x \in S : 0 < f(x)\}$의 자리이고, 이 집합은 $Z$의 부분집합이므로 (1)의 (vii)에 의해 $\alpha$는 $Z$의 자리이다. 양의 실수 $\varepsilon$을 잡는다. 순서 성질 (6)의 (i)에 의해 $0 < \varepsilon^{-1}$이고, "$\varepsilon^{-1} < f(x)$"가 $\alpha$ 가까이에서 성립하므로 (1)의 (vi)에 의해 $Z$의 원소에 대해서도 그렇다. 그런 $x$에서 $0 < \varepsilon^{-1} < f(x)$이므로 순서 성질 (6)의 (ii)에 의해 $0 < f(x)^{-1} < (\varepsilon^{-1})^{-1} = \varepsilon$이고($(\varepsilon^{-1})^{-1} = \varepsilon$은 $\varepsilon^{-1}\varepsilon = 1$과 (K8)의 (iii)), 절댓값 (1)에 의해 $|f(x)^{-1} - 0| < \varepsilon$이다. (1)의 (iv)에 의해 $1/f$는 $\alpha$에서 $0$으로 수렴한다. $-\infty$의 경우는 (3)에 의해 $-f$가 $\infty$로 발산하므로, 방금 보인 것을 $-f$에 쓰고 $(-f)(x)^{-1} = -(f(x)^{-1})$((K12)의 (iii)과 (K8)의 (iii))과 절댓값 (3)을 쓴다.
(ii) "$0 < f(x)$"의 경우. 위와 같이 $\alpha$는 $Z$의 자리이다. 실수 $M$을 잡고 $M' = \max\{M, 1\}$로 두면 $M \le M'$이고 $0 < 1 \le M'$이므로 $0 < M'^{-1}$이다. "$|f(x) - 0| < M'^{-1}$"과 "$0 < f(x)$"가 $\alpha$ 가까이에서 성립하므로, 그런 $x$에서 절댓값 (1)에 의해 $0 < f(x) < M'^{-1}$이고 순서 성질 (6)의 (ii)에 의해 $M' < f(x)^{-1}$, 곧 $M < f(x)^{-1}$이다. (1)의 (vi)으로 $Z$에서 읽으면 $1/f$는 $\alpha$에서 $\infty$로 발산한다. "$f(x) < 0$"의 경우는 $-f$에 이것을 쓰고 (3)으로 옮긴다.
(iii) 절댓값 (2)에 의해 $|f(x)| \ne 0$이고 $0 < |f(x)|$이며 절댓값 (9)에 의해 $|f(x)^{-1}| = |f(x)|^{-1}$이다. $|f|$가 $\infty$로 발산하면 (i)을 $|f|$에 써서 $1/|f|$가 $0$으로 수렴하고, $|f(x)^{-1} - 0| = \bigl|\,|f(x)|^{-1} - 0\,\bigr|$이므로 (1)의 (iv)에 의해 $1/f$도 $0$으로 수렴한다. 거꾸로 $1/f$가 $0$으로 수렴하면 같은 등식으로 $1/|f|$가 $0$으로 수렴하고, (ii)를 $1/|f|$(모든 점에서 양수)에 써서 그 역수 $|f|$가 $\infty$로 발산한다((K8)의 (iii)에 의해 $(|f(x)|^{-1})^{-1} = |f(x)|$). 둘째·셋째 문장은 절댓값 (1)에 의해 $|f| = f$, $|f| = -f$이므로 첫 문장과 (3)에서 나온다.

**11의 증명.** (i) 실수 $M$에 대하여 $K = M$으로 두면 $x \in S$, $M < x$이면 $M < i_S(x)$이다. $-\infty$도 같다. (ii) $T = S_{>0}$의 모든 원소는 양수이므로 $T_{>0} = T$이고 $0$은 $T_{>0}$의 집적점, 곧 $0^+$는 $T$의 자리이다. 한쪽 극한 (5)의 (i)과 (8)에 의해 $i_T$는 $0$에서 오른쪽에서 $0$으로 수렴하고, (1)의 (iii)에 의해 "$0 < i_T(x)$"가 $0^+$ 가까이에서 성립한다. (10)의 (ii)에 의해 $1/i_T$, 곧 $x^{-1}$로 정한 함수는 $0^+$에서 $\infty$로 발산한다. $S_{<0}$은 같은 꼴로 "$i_T(x) < 0$"과 (10)의 (ii)를 쓴다.

**12의 증명.** (i) 양의 실수 $\varepsilon$에 대하여 $S$의 모든 원소에서 $|k - k| = 0 < \varepsilon$이므로(절댓값 (2), (K12)의 (v)) (1)의 (iii), (iv)에 의해 상수함수는 $\alpha$에서 $k$로 수렴한다. (ii)–(vii)은 자리마다 해당 항목의 번호이다.

- (가) [[limit-laws-for-functions|함수의 극한의 성질]]의 (3)–(7)이 (ii)이고, 그 (1)이 (iii), (2)와 (8)이 (iv)이다(그 (8)이 $c$가 $Z$의 집적점이라는 것을 준다). [[limits-of-functions-and-inequalities|함수의 극한과 부등식]]의 (1)이 (v), (2)와 (3)이 (vi), (4)가 (vii)이다.
- (나) [[one-sided-limit|한쪽 극한]]의 (5)의 (ii)–(vii)이 차례로 (ii)–(vii)이다. 그 (5)의 (iv)의 "$c$는 $Z_{<c}$의 집적점"이 $c^-$가 $Z$의 자리라는 것이다.
- (다) 같은 항목의 (8)로 (나)를 오른쪽에 쓴 것이다.
- (라) [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)의 (i)–(iii)이 (ii)–(iv)이고(그 (2)의 (iii)의 "$Z$는 위로 유계가 아니다"가 $\infty$가 $Z$의 자리라는 것), (3)의 (i)–(iii)이 (v)–(vii)이다.
- (마) 같은 항목의 (5)의 (iii)으로 (라)를 $-\infty$에 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[$x^3 - x$의 $\infty$에서의 발산]
$f(x) = x^3 - x$로 정한 $f : \mathbb{R} \to \mathbb{R}$를 생각합니다. (K3), (K12)와 [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $x^3 - x = x(x^2 - 1)$입니다. (11)의 (i)에 의해 $i_{\mathbb{R}}$은 $\infty$에서 $\infty$로 발산합니다. $2 < x$이면 거듭제곱의 (6)의 (ii)에 의해 $4 = 2^2 < x^2$이므로 $3 < x^2 - 1$이고, 따라서 "$1 \le x^2 - 1$"이 충분히 큰 $x$에서 성립합니다. (9)의 (iii)을 $d = 1$로 쓰면 $f$는 $\infty$에서 $\infty$로 발산합니다. $-2 \le x \le 2$에서는 $f(-1) = f(0) = f(1) = 0$처럼 값이 오르내리지만, 발산은 충분히 큰 $x$에 관한 말이므로 상관이 없습니다.
:::

:::counterexample[$x^{-1}$의 $0$에서의 두 한쪽]
$S = \{x \in \mathbb{R} : x \ne 0\}$ 위에서 $f(x) = x^{-1}$로 둡니다. $0$은 $S_{>0}$과 $S_{<0}$의 집적점입니다([[cluster-point]]의 (5)를 $(0, 1)$, $(-1, 0)$에 쓰고, 그 (4)). 실수 $M$에 대하여 (11)의 (ii)와 (2)의 (다)에 의해 양의 실수 $\delta$가 있어 $x \in S_{>0}$, $0 < x < \delta$이면 $M < x^{-1}$입니다. $x \in S$이고 $0 < x < \delta$이면 $x \in S_{>0}$이므로, (2)의 (다)에 의해 $f$는 $0^+$에서 $\infty$로 발산합니다. 같은 꼴로 $f$는 $0^-$에서 $-\infty$로 발산합니다. 그러나 $f$는 자리 $0$에서 $\infty$로 발산하지 않습니다. 발산한다면 "$0 < f(x)$"가 $0$ 가까이에서 성립해 어떤 $\delta_0 > 0$에 대하여 $0 < |x| < \delta_0$이면 $0 < x^{-1}$이어야 하는데, $x = -\delta_0 2^{-1}$이면 $x^{-1} < 0$입니다([[order-properties-of-reals]]의 (6)의 (i)). 같은 까닭으로 ($x = \delta_0 2^{-1}$) $-\infty$로도 발산하지 않습니다. 한쪽에서 정해진 발산의 방향이 서로 다르면 두 쪽을 함께 보는 자리에서는 어느 쪽으로도 발산하지 않습니다.
:::

## 확인 질문

:::check[$S = \{x \in \mathbb{R} : 0 < x\}$ 위에서 $f(x) = x^{-1} + x$로 정한 함수는 $0^+$에서 어떻게 되는가?]
$\infty$로 발산합니다. (11)의 (ii)에 의해 $x^{-1}$은 $0^+$에서 $\infty$로 발산하고($S_{>0} = S$), $S$의 모든 원소에서 $0 < x$이므로 (1)의 (iii)에 의해 "$0 \le x$"가 $0^+$ 가까이에서 성립합니다. (9)의 (i)을 $b = 0$으로 쓰면 됩니다.
:::

:::check[$f$가 $\alpha$에서 $\infty$로 발산하고 $g$가 $\alpha$에서 $3$으로 수렴하면 $fg$와 $f - g$는 어떻게 되는가?]
둘 다 $\infty$로 발산합니다. $3$은 양의 실수이므로 (9)의 (iii)에 의해 $fg$가 그렇습니다. 또 [[absolute-value|절댓값]]의 (3)과 [[real-number-arithmetic]]의 (K12)에 의해 $|(-g)(x) - (-3)| = |g(x) - 3|$이므로 (1)의 (iv)에 의해 $-g$는 $\alpha$에서 $-3$으로 수렴하고, (9)의 (i)에 의해 $f + (-g) = f - g$가 $\infty$로 발산합니다.
:::
