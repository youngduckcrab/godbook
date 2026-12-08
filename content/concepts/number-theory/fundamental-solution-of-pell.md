---
title: 펠 방정식의 기본해
title_en: Fundamental Solution of Pell's Equation
aliases: [기본해, 펠 방정식의 최소해, fundamental solution, fundamental solution of Pell's equation, least positive solution of Pell's equation]
kind: theorem
field: number-theory
msc: ["11D09"]
level: undergrad
summary: 펠 방정식 x² − dy² = 1 의 양의 해 가운데 x 가 가장 작은 것을 펠 방정식의 기본해라 한다. 기본해는 하나뿐이고, 양의 해끼리는 x 의 크기, y 의 크기, x + y√d 의 크기가 같은 순서이므로 기본해는 y 가 가장 작은 양의 해이자 x + y√d 가 가장 작은 양의 해이다. 기본해 (x₁, y₁) 로 만든 ε = x₁ + y₁√d 는 1 보다 큰, 노름이 1 인 ℤ[√d] 의 가역원 가운데 가장 작고, ε′ = ε⁻¹ 은 0 과 1 사이에 있다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, real-quadratic-integers, pell-equation, existence-of-pell-solutions]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "Pell 方程, 解的结构 절의 Pell 方程 소절, pell-equation.md:44–48; 负 Pell 方程 소절의 定理의 증명, pell-equation.md:346; 각주 fundamental-solution, pell-equation.md:752"
    checked: original
    note: "출처 48행은 자명하지 않은 해가 있으면 제1사분면의 해 가운데 x + y√D 가 가장 작은 해 (x₁, y₁) 이 있고, 그것이 제1사분면(좌표축 제외)에서 두 좌표가 모두 가장 작은 정수점이라 적으며 이를 펠 방정식의 기본해(基本解)라 부른다. 이 항목은 기본해를 x 가 가장 작은 양의 해로 정의하고, 세 가지 '가장 작다'가 같다는 것을 (2)로 증명한다. 46행은 쌍곡선의 각 가지 위에서 아래에서 위로 갈수록 x + y√D 의 값이 엄격하게 커진다고 적는다. 각주(752행)는 펠 방정식의 기본해가 실이차 정수환의 기본 단위(基本单位数)와 정의가 다르다고 적는다: 정수환에 따라 기본 단위의 x, y 가 반정수일 수 있고, 기본 단위는 넷이지만 기본해는 x, y 가 양수인 하나뿐이다. 이 항목의 ε 는 노름이 1 인 가역원 가운데 가장 작은 것이고, 반례 'd = 2: 노름이 −1 인 더 작은 가역원' 이 노름이 −1 인 가역원과의 차이를 보인다. 그 반례의 1 + √2 에 해당하는 (1, 1) 은 출처 346행이 x² − 2y² = −1 의 해로 드는 것과 같다. 예시 'd = 6 의 기본해를 y 로 찾기'가 y 가 가장 작은 양의 해를 찾는 것은 48행이 기본해를 '두 좌표가 모두 가장 작은 정수점'이라고도 적는 것과 같은 발상이다."
  - ref: greicius-elementary-number-theory
    loc: "Unit groups of quadratic extensions, th_quad_rings_units, source/s_quad_ring_units.ptx:61–83; d_fund_unit, 84–91; cor_quad_ring_units 앞 문단과 cor_quad_ring_units, 178–217; eg_quad_ring_units_2, 48–60"
    checked: original
    note: "출처 th_quad_rings_units (2)는 제곱인수 없는 양의 정수 d ≠ 1 과 K = ℚ(√d) 에 대하여 𝒪_K^* ∩ (1, ∞) 에 가장 작은 원소 ε_d 가 있다고 진술하고, d_fund_unit 은 𝒪_K^* = {±εⁿ} 인 ε 를 기본 단위(fundamental unit)라 부른다. 출처의 𝒪_K 는 d ≡ 1 (mod 4) 이면 반정수 계수를 포함하고, ε_d 는 노름이 −1 인 가역원도 포함해 가장 작은 것이다. cor_quad_ring_units(180–217행)는 𝒪_K^* ∩ (1, ∞) 의 두 원소의 크기를 첫째 계수 q₁ 로 비교할 수 있다고 진술하며, 바로 앞 178행은 같은 비교를 둘째 계수 q₂ 로 한다고 적는다. 이 항목의 (2)는 노름이 1 인 가역원에 대하여 둘 다를 진술한다(근거는 √d 를 붙인 정수환과 노름의 (5)). 출처의 예 eg_quad_ring_units_2(48–60행)는 ℤ[√2] 의 가역원 전체가 무한집합임을 보이라는 물음이고, 반례 'd = 2: 노름이 −1 인 더 작은 가역원' 과 같은 환을 다룬다. 예시 'd = 6 의 기본해를 y 로 찾기'는 178행이 둘째 계수 q₂ 로 크기를 비교할 수 있다고 적는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 역수 $\alpha^{-1}$은 실수의 역수이다. 켤레 $\alpha'$과 노름 $N_d(\alpha)$는 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것이고, $\mathbb{Z}[\sqrt{d}]$와 그 가역원은 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 것이다. 펠 방정식, 그 해와 양의 해, 자명한 해는 [[pell-equation|펠 방정식]]의 것이다.

**정의.** $d$가 제곱수가 아닌 자연수라 하자. 펠 방정식 $x^2 - dy^2 = 1$의 양의 해 $(x_1, y_1)$이 **펠 방정식의 기본해**(fundamental solution of Pell's equation)인 것은 정확히 펠 방정식의 모든 양의 해 $(x, y)$에 대하여 $x_1 \le x$일 때이다.

다음이 성립한다. 아래에서 $d$는 제곱수가 아닌 자연수이다.

1. (존재와 유일성) 펠 방정식의 기본해는 있고 하나뿐이다. 기본해 $(x_1, y_1)$은 $x_1 \ge 2$, $y_1 \ge 1$을 만족한다.
2. (세 가지 최소) $(x, y)$와 $(\tilde{x}, \tilde{y})$가 펠 방정식의 양의 해이면
   - (i) $x < \tilde{x}$인 것은 정확히 $y < \tilde{y}$일 때이고, 또 정확히 $x + y\sqrt{d} < \tilde{x} + \tilde{y}\sqrt{d}$일 때이다.
   - (ii) $x = \tilde{x}$인 것은 정확히 $y = \tilde{y}$일 때이고, 또 정확히 $x + y\sqrt{d} = \tilde{x} + \tilde{y}\sqrt{d}$일 때이다. 이때 두 해는 같다.

   따라서 펠 방정식의 양의 해 $(x_1, y_1)$에 대하여 다음 셋은 서로 같다: $(x_1, y_1)$이 기본해이다; 모든 양의 해 $(x, y)$에서 $y_1 \le y$이다; 모든 양의 해 $(x, y)$에서 $x_1 + y_1\sqrt{d} \le x + y\sqrt{d}$이다. 또 기본해가 아닌 양의 해 $(x, y)$는 $x_1 < x$, $y_1 < y$, $x_1 + y_1\sqrt{d} < x + y\sqrt{d}$를 모두 만족한다.
3. (가장 작은 가역원) 기본해 $(x_1, y_1)$로 $\varepsilon = x_1 + y_1\sqrt{d}$라 하자. $\varepsilon$은 노름이 $1$인 $\mathbb{Z}[\sqrt{d}]$의 가역원이고 $\varepsilon > 1$이다. $u$가 노름이 $1$인 $\mathbb{Z}[\sqrt{d}]$의 가역원이고 $u > 1$이면 $\varepsilon \le u$이다.
4. (켤레) $\varepsilon' = x_1 - y_1\sqrt{d}$는 $\varepsilon^{-1}$과 같고 $0 < \varepsilon' < 1$이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic and order of real numbers, and $\alpha^{-1}$ is the reciprocal of a real number. The conjugate $\alpha'$ and the norm $N_d(\alpha)$ are as in the entry on $\mathbb{Q}(\sqrt{d})$ inside the reals, and $\mathbb{Z}[\sqrt{d}]$ and its units are as in the entry on $\mathbb{Z}[\sqrt{d}]$ and the norm. Pell's equation, its solutions and positive solutions, and the trivial solutions are as in the entry on Pell's equation.

**Definition.** Let $d$ be a natural number that is not a perfect square. A positive solution $(x_1, y_1)$ of Pell's equation $x^2 - dy^2 = 1$ is the **fundamental solution of Pell's equation** exactly when $x_1 \le x$ for every positive solution $(x, y)$ of Pell's equation.

The following hold. Below, $d$ is a natural number that is not a perfect square.

1. (Existence and uniqueness) The fundamental solution of Pell's equation exists and is unique. The fundamental solution $(x_1, y_1)$ satisfies $x_1 \ge 2$ and $y_1 \ge 1$.
2. (Three minima) If $(x, y)$ and $(\tilde{x}, \tilde{y})$ are positive solutions of Pell's equation, then
   - (i) $x < \tilde{x}$ exactly when $y < \tilde{y}$, and also exactly when $x + y\sqrt{d} < \tilde{x} + \tilde{y}\sqrt{d}$.
   - (ii) $x = \tilde{x}$ exactly when $y = \tilde{y}$, and also exactly when $x + y\sqrt{d} = \tilde{x} + \tilde{y}\sqrt{d}$. In that case the two solutions are equal.

   Hence for a positive solution $(x_1, y_1)$ of Pell's equation the following three are equivalent: $(x_1, y_1)$ is the fundamental solution; $y_1 \le y$ for every positive solution $(x, y)$; $x_1 + y_1\sqrt{d} \le x + y\sqrt{d}$ for every positive solution $(x, y)$. Moreover, every positive solution $(x, y)$ other than the fundamental solution satisfies $x_1 < x$, $y_1 < y$ and $x_1 + y_1\sqrt{d} < x + y\sqrt{d}$.
3. (Least unit) For the fundamental solution $(x_1, y_1)$, let $\varepsilon = x_1 + y_1\sqrt{d}$. Then $\varepsilon$ is a unit of $\mathbb{Z}[\sqrt{d}]$ of norm $1$ and $\varepsilon > 1$. If $u$ is a unit of $\mathbb{Z}[\sqrt{d}]$ of norm $1$ with $u > 1$, then $\varepsilon \le u$.
4. (Conjugate) $\varepsilon' = x_1 - y_1\sqrt{d}$ equals $\varepsilon^{-1}$, and $0 < \varepsilon' < 1$.
:::

## 직관

[[existence-of-pell-solutions|펠 방정식에 자명하지 않은 해가 있다]]에 의해 펠 방정식에는 양의 해가 있으므로, 그 가운데 "가장 작은 것"을 골라 이름을 붙일 수 있습니다. 문제는 "가장 작다"를 무엇으로 재느냐입니다. $x$로 잴 수도, $y$로 잴 수도, 수 $x + y\sqrt{d}$로 잴 수도 있습니다.

양의 해 $(x, y)$에서는 $x^2 = 1 + dy^2$이므로 $y$가 커지면 $x$도 커지고, 두 좌표가 함께 커지면 $x + y\sqrt{d}$도 커집니다. 그래서 세 잣대가 매기는 순서가 같고((2)), 어느 것으로 재도 같은 해가 가장 작습니다. 이 항목은 정의를 $x$로 하지만, 실제로 기본해를 찾을 때는 $y = 1, 2, 3, \dots$을 차례로 넣어 $1 + dy^2$이 처음으로 제곱수가 되는 곳을 찾을 수 있습니다(아래 예). 양의 해에서는 $x^2 = 1 + dy^2 > y^2$이어서 $y < x$이므로, $x$로 찾을 때보다 넣어 보는 수가 적습니다.

수 $\varepsilon = x_1 + y_1\sqrt{d}$로 보면 기본해는 $1$보다 큰, 노름이 $1$인 가역원 가운데 가장 작은 것입니다((3)). "노름이 $1$인"이 빠지면 이 말은 틀릴 수 있습니다. 노름이 $-1$인 가역원이 더 작을 수 있기 때문입니다(아래 반례).

## 증명

:::idea
양의 해는 1 보다 큰 가역원이고, 1 보다 큰 가역원끼리는 x 의 순서, y 의 순서, 값의 순서가 같다(√d 를 붙인 정수환의 (5)). 존재는 x 좌표의 집합에 정렬 원리를 쓴다.
:::

:::hint
양의 해의 $x$ 좌표 전체의 집합 $A \subseteq \mathbb{N}$은 공집합이 아니다. 그 최소 원소 $x_1$에 짝이 되는 $y$가 하나뿐이라는 것은 (2)에서 나온다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합·차·곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같고, 그 번호는 "순서 (6)의 (ii)"처럼 짚는다. [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 번호는 "ℤ[√d] (5)"처럼, [[pell-equation|펠 방정식]]의 번호는 "펠 (1)"처럼 짚는다. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $d \ge 2$이다. $x^2 = xx$는 [[power-of-a-real-number|실수의 거듭제곱]]의 (1)이다.

**양의 해와 가역원.** $(x, y)$가 펠 방정식의 양의 해이면 펠 (1)에 의해 $x + y\sqrt{d}$는 노름이 $1$인 $\mathbb{Z}[\sqrt{d}]$의 가역원이고, 펠 (5)에 의해 $x + y\sqrt{d} > 1$이다.

**(2)** $u = x + y\sqrt{d}$, $\tilde{u} = \tilde{x} + \tilde{y}\sqrt{d}$로 두면 앞 문단에 의해 둘 다 $1$보다 큰 가역원이다. ℤ[√d] (5)를 $u_1 = u$, $u_2 = \tilde{u}$에 쓰면 (i)과 (ii)의 세 조건이 서로 같다. (ii)의 경우 $x = \tilde{x}$이고 $y = \tilde{y}$이므로 두 해는 같다.

"따라서" 이하: $(x_1, y_1)$과 양의 해 $(x, y)$에 대하여 (i)과 (ii)를 함께 쓰면, $x_1 < x$ 또는 $x_1 = x$인 것은 정확히 $y_1 < y$ 또는 $y_1 = y$일 때이고, 또 정확히 $x_1 + y_1\sqrt{d} < x + y\sqrt{d}$ 또는 등호일 때이다. 곧 $x_1 \le x$, $y_1 \le y$, $x_1 + y_1\sqrt{d} \le x + y\sqrt{d}$는 서로 같다. 이것이 모든 양의 해 $(x, y)$에 대하여 성립하므로 세 조건은 서로 같다. $(x_1, y_1)$이 기본해이고 $(x, y)$가 그와 다른 양의 해이면 (ii)에 의해 $x_1 \ne x$이고, $x_1 \le x$이므로 $x_1 < x$이며, (i)에 의해 나머지 두 부등식도 엄격하다.

**(1)** 펠 방정식의 양의 해 $(x, y)$의 첫 좌표 $x$ 전체의 집합을 $A$라 하자. 곧 $A = \{x \in \mathbb{N} : x^2 - dy^2 = 1$이고 $y \ge 1$인 정수 $y$가 있다$\}$이다. [[existence-of-pell-solutions|펠 방정식에 자명하지 않은 해가 있다]]의 (3)에 의해 양의 해가 있으므로 $A$는 공집합이 아니다. 정렬 원리의 (2)에 의해 $A$는 최소 원소 $x_1$을 갖는다. $x_1 \in A$이므로 $(x_1, y_1)$이 양의 해인 정수 $y_1$이 있고, (2)(ii)에 의해 그런 $y_1$은 하나뿐이다. 양의 해 $(x, y)$마다 $x \in A$이므로 $x_1 \le x$이고, 따라서 $(x_1, y_1)$은 기본해이다.

기본해가 둘 $(x_1, y_1)$, $(\hat{x}_1, \hat{y}_1)$이면 정의에 의해 $x_1 \le \hat{x}_1$이고 $\hat{x}_1 \le x_1$이므로 (L2)에 의해 $x_1 = \hat{x}_1$이고, (2)(ii)에 의해 두 해는 같다.

양의 해이므로 $x_1 \ge 1$, $y_1 \ge 1$이다. $x_1 = 1$이라면 $1 - dy_1y_1 = 1$에서 $dy_1y_1 = 0$인데, $y_1 \ne 0$이므로 순서 (5)의 (i)에 의해 $0 < y_1y_1$이고, $0 < 2 \le d$이므로 순서 (4)의 (i)에 의해 $0 = 0 \cdot d < y_1y_1d$이어서 모순이다. 따라서 $x_1 \ne 1$, 곧 $1 < x_1$이고 (Z1)에 의해 $x_1 \ge 2$이다.

**(3)** 첫 문단에 의해 $\varepsilon$은 노름이 $1$인 가역원이고 $\varepsilon > 1$이다. $u$가 노름이 $1$인 가역원이고 $u > 1$이라 하자. $\mathbb{Z}[\sqrt{d}]$의 정의에 의해 $u = x + y\sqrt{d}$인 정수 $x$, $y$가 있고, ℤ[√d] (4)(ii)에 의해 $x \ge 1$, $y \ge 1$이다. 펠 (1)에 의해 $x^2 - dy^2 = N_d(u) = 1$이므로 $(x, y)$는 펠 방정식의 양의 해이다. 기본해의 정의에 의해 $x_1 \le x$이고, (2)의 "따라서" 이하에 의해 $\varepsilon \le u$이다.

**(4)** ℤ[√d] (1)(iii)에 의해 $\varepsilon' = x_1 - y_1\sqrt{d}$이다. ℤ[√d] (3)에 의해 $\varepsilon^{-1} = N_d(\varepsilon)\varepsilon' = \varepsilon'$이다. $0 < 1 < \varepsilon$이므로 순서 (6)의 (ii)에 의해 $0 < \varepsilon^{-1} < 1^{-1} = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 6 의 기본해를 y 로 찾기]
(2)에 의해 기본해는 $y$가 가장 작은 양의 해이므로 $y = 1, 2, \dots$를 차례로 넣어 $x^2 = 1 + 6y^2$이 되는 자연수 $x$를 찾으면 됩니다.

- $y = 1$: $1 + 6 = 7$이고 $2^2 = 4 < 7 < 9 = 3^2$이므로 제곱수가 아닙니다.
- $y = 2$: $1 + 24 = 25 = 5^2$입니다.

따라서 $d = 6$에 대한 펠 방정식의 기본해는 $(5, 2)$이고 $\varepsilon = 5 + 2\sqrt{6}$입니다. (4)에 의해 $\varepsilon' = 5 - 2\sqrt{6} = 1/(5 + 2\sqrt{6})$이고, $(5 - 2\sqrt{6})(5 + 2\sqrt{6}) = 25 - 24 = 1$입니다. $2 < \sqrt{6} < 5/2$이므로 $0 < 5 - 2\sqrt{6} < 1$입니다.
:::

:::counterexample[d = 2: 노름이 −1 인 더 작은 가역원]
$d = 2$이면 $y = 1$에서 $1 + 2 = 3$은 제곱수가 아니고 $y = 2$에서 $1 + 8 = 9 = 3^2$이므로, (2)에 의해 기본해는 $(3, 2)$이고 $\varepsilon = 3 + 2\sqrt{2}$입니다.

그런데 $1 + \sqrt{2}$는 $N_2(1 + \sqrt{2}) = 1 - 2 = -1$이므로 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 (3)에 의해 $\mathbb{Z}[\sqrt{2}]$의 가역원이고, $1 < 1 + \sqrt{2} < 3 + 2\sqrt{2}$입니다. 그러므로 (3)에서 "노름이 $1$인"을 빼고 "$1$보다 큰 가역원 가운데 $\varepsilon$이 가장 작다"고 할 수는 없습니다. 실제로 $(1 + \sqrt{2})^2 = 3 + 2\sqrt{2} = \varepsilon$입니다.
:::

## 확인 질문

:::check[d = 15 의 기본해는?]
$y = 1$에서 $1 + 15 = 16 = 4^2$이므로 $y$가 가장 작은 양의 해는 $(4, 1)$이고, (2)에 의해 기본해는 $(4, 1)$입니다. $y_1 = 1$이면 $y$로는 더 작을 수 없으므로 첫 시도에서 끝납니다.
:::

:::check[x 가 가장 작은 양의 해와 y 가 가장 작은 양의 해가 서로 다를 수 있는가?]
없습니다. (2)에 의해 양의 해끼리는 $x_1 \le x$인 것과 $y_1 \le y$인 것이 같으므로, $x$가 가장 작은 양의 해는 $y$도 가장 작습니다. 그리고 (2)(ii)에 의해 $y$가 같은 두 양의 해는 같은 해이므로 $y$가 가장 작은 양의 해는 하나뿐입니다.
:::
