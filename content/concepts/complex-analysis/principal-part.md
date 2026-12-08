---
title: 주요부
title_en: Principal Part
aliases: [로랑 전개의 주요부, principal part of a Laurent expansion]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "고립 특이점 a 에서 f 의 로랑 전개의 음의 거듭제곱 부분이 나타내는 함수 P 를 f 의 a 에서의 주요부라 한다. P 는 a 를 뺀 평면 전체에서 정칙이고, f − P 는 a 를 제거가능 특이점으로 가지며, a 를 지나지 않는 닫힌 경로열 위의 P 의 적분은 (z − a)⁻¹ 의 계수 d₁ 과 (z − a)⁻¹ 의 적분의 곱이다. 주요부는 a 근처의 f 만으로 정해진다."
requires: [isolated-singularity, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, adding-or-removing-an-element, complex-plane-as-metric-space, open-set-in-metric-space, annulus, complex-derivative, complex-derivative-rules, complex-series, complex-power-series, uniform-convergence-and-complex-valued-integrals, path-in-the-complex-plane, path-integral, primitive-and-path-integral, length-of-path-and-ml-inequality, compact-subsets-of-complex-plane, definition-of-pi, laurent-series, convergence-of-laurent-series, laurent-expansion, laurent-expansion-on-punctured-disk, complex-exponential-function, factorial-from-zero, riemann-removable-singularity-theorem, pole-and-its-order, open-ball-is-open, laurent-series-examples, integrals-over-circles]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.2절 Isolated singularities, 5.2.2 소절, Definition 5.2.6 과 그 뒤 문단 (p.128); Exercise 5.2.14, 5.2.15 (p.128); 5.3절 Residue theorem, 절 첫 문단 (p.131), Exercise 5.3.8 (p.135)"
    checked: original
    note: "출처 Definition 5.2.6(p.128)은 고립 특이점에서 로랑 급수의 음의 부분 Σ_{n=−∞}^{−1} c_n (z − p)^n 을 주요부(principal part)라 한다. 이 사이트는 로랑 급수를 두 수열로 쓰므로 음의 거듭제곱 부분 Σ_{k≥1} d_k (z − a)^{−k} 가 ℂ − {a} 위에 나타내는 함수를 주요부로 정의한다. 출처는 정의 뒤 문단에서 'Suppose P(z) is the principal part of f(z) at an isolated singularity. It is sometimes useful to consider f(z) − P(z), which then has a removable singularity, as it is defined by a power series'라고 적는다. 이 항목 (3)이 그 문장이고, 증명도 같은 길(빼고 남는 것이 멱급수 부분)이다. 그 앞 문단은 e^{1/z} 의 주요부가 무한하다(infinite)고 적는다. Exercise 5.2.14(극과 진성 특이점의 합은 진성)와 5.2.15 a)(두 진성 특이점의 합이 제거가능인 예를 찾기)는 주요부의 합을 따지는 문제로 (6)의 선형성과 같은 계산을 쓴다. 5.2.15 b)는 곱에 관한 것이다. 5.3절 첫 문단(p.131)은 (z − p)^n 가운데 Δ_r(p) ∖ {p} 에서 원시함수가 없는 것은 (z − p)^{−1} 뿐이어서 원 위의 적분에 그 항만 남는다고 적는다. (4)에서 주요부의 적분에 d_1 의 항만 남는 것과 같은 관찰이다. Exercise 5.3.8(p.135)은 1 에서 단순극을 갖는 함수의 멱급수 계수의 극한을 묻고 힌트로 극을 빼 보라(subtracting the pole away)고 한다. (3)처럼 주요부를 빼서 메워지는 함수를 얻는 쓰임이다."
  - ref: beck-first-course-complex-analysis
    loc: "Classification of Singularities 절, Proposition singlaurent 와 증명, source/sec_classificationsingul.ptx:453–552"
    checked: original
    note: "출처는 이 절에서 로랑 급수의 음의 지수를 가진 항(negative exponents)으로 특이점을 나누고(453–487줄), 증명에서 제거가능이면 채운 함수의 멱급수가 로랑 급수와 같다는 것을 로랑 급수의 유일성(laurentunique)으로 보인다(488–506줄). 이 항목 (3)의 '음의 거듭제곱 부분을 빼면 멱급수 부분만 남는다'는 같은 관찰을 거꾸로 쓴 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
고립 특이점, 제거가능 특이점, 채운 함수, 국소성은 [[isolated-singularity|고립 특이점]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]]의 것이다. 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것, 정칙함수는 [[complex-derivative|복소 미분]], 함수의 제한 $f|_A$는 [[adding-or-removing-an-element]]의 것이다. 함수항 급수의 고른 수렴은 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]], 경로열과 그 상은 [[path-in-the-complex-plane|경로]], "상 위에서 연속"과 경로열의 경로 적분은 [[path-integral|경로 적분]]의 것이다. 로랑 급수, 그 멱급수 부분과 음의 거듭제곱 부분, 수렴과 합은 [[laurent-series|로랑 급수]]의 것이고, 한 점에서의 로랑 계수와 로랑 전개는 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이며, $f : G - \{a\} \to \mathbb{C}$는 정칙함수이고 그 $a$에서의 로랑 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이다.

**주요부.** [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (2)에 의해 $f$의 $a$에서의 로랑 전개의 음의 거듭제곱 부분은 $\mathbb{C} - \{a\}$의 모든 점에서 수렴한다. $z$에서의 값이
$$
P(z) = \sum_{k=1}^{\infty} d_k (z - a)^{-k}
$$
인 함수 $P : \mathbb{C} - \{a\} \to \mathbb{C}$를 $f$의 **$a$에서의 주요부**(principal part)라 한다. 로랑 계수는 $f$와 $a$만으로 정해지므로 주요부도 그렇다. 주요부에는 기호를 두지 않고, 글자 $P$는 이 항목 안의 이름이다. $z$에서의 값이 $f(z) - P(z)$인 함수 $G - \{a\} \to \mathbb{C}$를 $f - P$로 쓴다.

다음이 성립한다.

1. (정칙과 고른 수렴) $P$는 정칙함수이다. 모든 양의 실수 $\rho$에서 실수 항 $|d_k|\,(\rho^{-1})^k$($k \ge 1$)의 급수는 수렴하고, $k$번째 항이 "$z$에서의 값이 $d_k (z - a)^{-k}$인 함수 $\mathbb{C} - \{a\} \to \mathbb{C}$"인 함수의 열의 함수항 급수는 $\{z \in \mathbb{C} : \rho \le |z - a|\}$ 위에서 $P$로 고르게 수렴한다.
2. (주요부의 로랑 계수) $P$를 $G = \mathbb{C}$에서 $a$를 뺀 집합 위의 정칙함수로 볼 때, $P$의 $a$에서의 로랑 계수는 $0$ 이상인 모든 정수 $k$에서 $0$, 모든 자연수 $k$에서 $d_k$이다. 따라서 $P$의 $a$에서의 주요부는 $P$ 자신이다.
3. (**주요부를 빼면 제거가능**) $f - P$는 정칙함수이고 $a$를 제거가능 특이점으로 갖는다. $f - P$를 $a$에서 채운 함수를 $F$라 하면, $B(a, R) \subseteq G$인 모든 양의 실수 $R$과 $B(a, R)$의 모든 점 $z$에서 중심이 $a$이고 계수가 $(c_k)_{k \ge 0}$인 복소 멱급수가 $z$에서 수렴하고
   $$
   F(z) = \sum_{k=0}^{\infty} c_k (z - a)^k
   $$
   이다. 특히 $F(a) = c_0$이다. 또 $f - P$의 $a$에서의 로랑 계수는 $0$ 이상인 모든 정수 $k$에서 $c_k$, 모든 자연수 $k$에서 $0$이다.
4. (**닫힌 경로열 위의 적분**) $\Gamma$가 닫힌 경로열이고 그 상이 $a$를 원소로 갖지 않으면, $P$와 $z$에서의 값이 $(z - a)^{-1}$인 함수 $\mathbb{C} - \{a\} \to \mathbb{C}$는 $\Gamma$의 각 경로의 상 위에서 연속이고
   $$
   \int_\Gamma P = d_1 \int_\Gamma (z - a)^{-1}\,dz
   $$
   이다.
5. (국소성)
   - (i) $G'$이 열린집합이고 $a \in G' \subseteq G$이면, $f|_{G' - \{a\}}$의 $a$에서의 주요부는 $P$이다.
   - (ii) $G'$이 열린집합이고 $a \in G'$이며 $g : G' - \{a\} \to \mathbb{C}$가 정칙함수라 하자. 어떤 실수 $r > 0$에서 $B(a, r) \subseteq G \cap G'$이고 $0 < |z - a| < r$인 모든 복소수 $z$에서 $f(z) = g(z)$이면, $g$의 $a$에서의 로랑 계수는 $f$의 것과 같고, $g$의 $a$에서의 주요부는 $P$이다.
6. (선형성) $g : G - \{a\} \to \mathbb{C}$도 정칙함수이고 그 $a$에서의 주요부가 $Q$이며(이 번호 안의 이름) $\lambda$가 복소수이면, $z$에서의 값이 $\lambda f(z) + g(z)$인 함수 $G - \{a\} \to \mathbb{C}$의 $a$에서의 주요부는 $z$에서의 값이 $\lambda P(z) + Q(z)$인 함수 $\mathbb{C} - \{a\} \to \mathbb{C}$이다.
:::

:::english
Isolated singularities, removable singularities, filled functions and locality are those of the entry on isolated singularities. Laurent series, their power-series and negative-power parts, convergence and sums are those of the entry on Laurent series, and Laurent coefficients and Laurent expansions at a point are those of the entry on Laurent expansions on a punctured disk.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $a \in G$, and $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function whose Laurent coefficients at $a$ are $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$.

**Principal part.** By (2) of the entry on Laurent expansions on a punctured disk, the negative-power part of the Laurent expansion of $f$ at $a$ converges at every point of $\mathbb{C} - \{a\}$. The function $P : \mathbb{C} - \{a\} \to \mathbb{C}$ with value
$$
P(z) = \sum_{k=1}^{\infty} d_k (z - a)^{-k}
$$
at $z$ is called the **principal part** of $f$ at $a$. Since the Laurent coefficients are determined by $f$ and $a$ alone, so is the principal part. We give the principal part no symbol; the letter $P$ is a name used inside this entry. We write $f - P$ for the function $G - \{a\} \to \mathbb{C}$ with value $f(z) - P(z)$ at $z$.

The following hold.

1. (Holomorphy and uniform convergence) $P$ is holomorphic. For every positive real $\rho$, the series of real terms $|d_k|\,(\rho^{-1})^k$ ($k \ge 1$) converges, and the series of functions whose $k$th term is "the function $\mathbb{C} - \{a\} \to \mathbb{C}$ with value $d_k (z - a)^{-k}$ at $z$" converges uniformly to $P$ on $\{z \in \mathbb{C} : \rho \le |z - a|\}$.
2. (Laurent coefficients of the principal part) Regarding $P$ as a holomorphic function on $\mathbb{C}$ minus $a$ (with $G = \mathbb{C}$), its Laurent coefficients at $a$ are $0$ for all integers $k \ge 0$ and $d_k$ for all natural numbers $k$. Hence the principal part of $P$ at $a$ is $P$ itself.
3. (**Subtracting the principal part gives a removable singularity**) $f - P$ is holomorphic and has $a$ as a removable singularity. If $F$ is the filled function of $f - P$ at $a$, then for every positive real $R$ with $B(a, R) \subseteq G$ and every point $z$ of $B(a, R)$, the complex power series with center $a$ and coefficients $(c_k)_{k \ge 0}$ converges at $z$ and
   $$
   F(z) = \sum_{k=0}^{\infty} c_k (z - a)^k.
   $$
   In particular $F(a) = c_0$. Moreover the Laurent coefficients of $f - P$ at $a$ are $c_k$ for all integers $k \ge 0$ and $0$ for all natural numbers $k$.
4. (**Integrals over closed chains**) If $\Gamma$ is a closed chain of paths whose image does not contain $a$, then $P$ and the function $\mathbb{C} - \{a\} \to \mathbb{C}$ with value $(z - a)^{-1}$ at $z$ are continuous on the image of each path of $\Gamma$, and
   $$
   \int_\Gamma P = d_1 \int_\Gamma (z - a)^{-1}\,dz.
   $$
5. (Locality)
   - (i) If $G'$ is an open set with $a \in G' \subseteq G$, then the principal part of $f|_{G' - \{a\}}$ at $a$ is $P$.
   - (ii) Let $G'$ be an open set with $a \in G'$ and $g : G' - \{a\} \to \mathbb{C}$ a holomorphic function. If for some real $r > 0$ we have $B(a, r) \subseteq G \cap G'$ and $f(z) = g(z)$ for all complex $z$ with $0 < |z - a| < r$, then the Laurent coefficients of $g$ at $a$ are those of $f$, and the principal part of $g$ at $a$ is $P$.
6. (Linearity) If $g : G - \{a\} \to \mathbb{C}$ is also holomorphic with principal part $Q$ at $a$ (a name inside this item) and $\lambda$ is a complex number, then the principal part at $a$ of the function $G - \{a\} \to \mathbb{C}$ with value $\lambda f(z) + g(z)$ at $z$ is the function $\mathbb{C} - \{a\} \to \mathbb{C}$ with value $\lambda P(z) + Q(z)$ at $z$.
:::

## 직관

[[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]는 $a$ 둘레의 구멍 뚫린 원판에서 $f$를 두 급수의 합으로 씁니다. $(z - a)$의 $0$ 이상의 거듭제곱으로 된 멱급수 부분은 $a$에서도 뜻이 있는 정칙함수를 나타내고, 음의 거듭제곱 부분이 $a$에서의 "특이한 몫"을 모두 떠맡습니다. 그 음의 거듭제곱 부분이 나타내는 함수가 주요부입니다.

(3)은 이것을 그대로 말합니다. $f$에서 주요부를 빼면 멱급수 부분만 남으므로 $a$의 구멍은 값 $c_0$으로 메워집니다. 주요부는 $a$를 뺀 평면 전체에서 정칙이므로, 특이점이 유한 개인 함수에서 각 점의 주요부를 하나씩 빼면 특이점을 하나씩 없앨 수 있습니다. 다음 단원의 유수 정리가 이 방법을 씁니다.

(4)는 주요부의 적분에서 살아남는 것이 $(z - a)^{-1}$의 항 하나뿐이라는 것입니다. $k \ge 2$이면 $(z - a)^{-k}$는 $a$를 뺀 평면에서 원시함수 $(z - a)^{-k+1}/(-k + 1)$을 가지므로 닫힌 경로열 위의 적분이 $0$이고, (1)의 고른 수렴으로 급수와 적분의 순서를 바꿀 수 있습니다.

주요부는 $f$의 정의역 $G$ 전체가 아니라 $a$ 근처의 $f$만으로 정해집니다((5)). $f$에 $a$ 밖에서 다른 특이점이 있어도 주요부는 그것을 모릅니다(아래 반례).

## 증명

:::idea
(1)과 (2)는 2단원의 로랑 전개와 그 유일성에서 바로 나옵니다. (3)은 $a$ 둘레의 원판에서 $f$가 멱급수 부분과 주요부의 합이라는 것에서, (4)는 상이 $a$에서 떨어져 있어 고른 수렴이 쓰인다는 것과 $k \ge 2$인 항에 원시함수가 있다는 것에서 나옵니다.
:::

:::hint
(4)에서 $\Gamma$의 상은 공집합이 아닌 콤팩트 집합이므로 $|z - a|$가 그 위에서 최솟값 $\rho$를 갖고, $a$가 상에 없으므로 $\rho > 0$입니다. 그러면 상 전체가 $\{\rho \le |z - a|\}$에 들어갑니다.
:::

:::proof
**(1)의 증명.** [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (2)가 바로 이것입니다. 그 항목의 $h$가 $P$입니다.

**(2)의 증명.** 중심이 $a$이고 계수가 모두 $0$인 $(c'_k)_{k \ge 0}$과 $(d_k)_{k \ge 1}$인 로랑 급수를 생각합니다. $z \ne a$이면 멱급수 부분의 항은 모두 $0$이므로 그 급수는 수렴하고 합이 $0$이며([[complex-series|복소 급수]]의 (3)), 음의 거듭제곱 부분은 $P$의 정의에 의해 수렴하고 합이 $P(z)$입니다. 따라서 이 로랑 급수는 $\mathbb{C} - \{a\}$의 모든 점에서 수렴하고 합이 $P(z)$입니다. $P$는 (1)에 의해 정칙함수이고 $B(a, 1) \subseteq \mathbb{C}$이므로, 구멍 뚫린 원판 위의 로랑 전개의 (6)을 $G = \mathbb{C}$, $f = P$, $R = 1$로 쓰면 이 계수가 $P$의 $a$에서의 로랑 계수입니다. 그 음의 거듭제곱 부분의 계수가 $(d_k)_{k \ge 1}$이므로 $P$의 $a$에서의 주요부는 $P$입니다.

**(3)의 증명.** $G - \{a\}$는 열린집합이고([[isolated-singularity|고립 특이점]]의 (1)) $\mathbb{C} - \{a\}$의 부분집합이므로 $P|_{G - \{a\}}$는 정칙이고([[complex-derivative|복소 미분]]의 (4)의 (i)), $f - P$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 정칙함수입니다.

$R$을 $B(a, R) \subseteq G$인 양의 실수라 하고 $U_R = B(a, R) - \{a\}$로 둡니다. [[annulus|원환 영역]]의 (3)에 의해 $U_R = \operatorname{ann}(a; 0, R)$입니다. 구멍 뚫린 원판 위의 로랑 전개의 (2)에 의해 $f$의 $a$에서의 로랑 전개는 $U_R$ 위에서 $f$로 수렴하므로, [[convergence-of-laurent-series|로랑 급수의 수렴]]의 (3)을 $R_1 = 0$, $R_2 = R$로 쓰면 $z$에서의 값이 멱급수 부분의 합인 함수 $g : B(a, R) \to \mathbb{C}$는 정칙함수이고, $U_R$의 모든 점 $z$에서
$$
f(z) = g(z) + P(z)
$$
입니다. 곧 $0 < |z - a| < R$이면 $(f - P)(z) = g(z)$입니다. 고립 특이점의 (4)의 (i)에 의해 $a$는 $g|_{U_R}$의 제거가능 특이점이고, $f - P$와 $g|_{U_R}$은 $B(a, R)$에서 $a$를 뺀 곳에서 같으므로 고립 특이점의 (5)의 (iii)($k = 0$, $G' = B(a, R)$, $r = R$)에 의해 $a$는 $f - P$의 제거가능 특이점입니다.

$F$를 $f - P$를 $a$에서 채운 함수라 합시다. $g$는 $a$에서 연속이므로([[complex-derivative|복소 미분]]의 (3)) 고립 특이점의 (3)의 (ii)에 의해 $F(a) = \lim_{z \to a} (f - P)(z) = \lim_{z \to a} g(z) = g(a)$이고, 중심에서의 복소 멱급수의 합은 $c_0$이므로([[complex-power-series|복소 멱급수]]의 (2)) $F(a) = c_0$입니다. $z \in U_R$이면 $F(z) = (f - P)(z) = g(z)$이므로 $B(a, R)$의 모든 점에서 $F(z) = g(z) = \sum_{k=0}^{\infty} c_k (z - a)^k$입니다.

마지막 문장. 구멍 뚫린 원판 위의 로랑 전개의 (1)의 마지막 문장을 $\mathbb{C}$와 그 열린 부분집합 $G$에 쓰면 $P|_{G - \{a\}}$의 $a$에서의 로랑 계수는 $P$의 것, 곧 (2)에 의해 $0$과 $(d_k)_{k \ge 1}$입니다. $f - P$는 $f$에 $P|_{G - \{a\}}$의 $-1$배를 더한 것이므로 구멍 뚫린 원판 위의 로랑 전개의 (7)에 의해 그 로랑 계수는 $(c_k + (-1) \cdot 0)_{k \ge 0} = (c_k)_{k \ge 0}$과 $(d_k + (-1) d_k)_{k \ge 1} = (0)_{k \ge 1}$입니다.

**(4)의 증명.** $\Gamma = (\gamma_1, \dots, \gamma_n)$이라 하고 $\gamma_j$의 상을 $K_j$, $\Gamma$의 상을 $K$라 합시다. [[path-in-the-complex-plane|경로]]의 (1)에 의해 $K$는 $\mathbb{C}$의 공집합이 아닌 콤팩트 부분집합입니다. $z$에서의 값이 $z - a$인 함수 $\mathbb{C} \to \mathbb{C}$는 정칙이라([[complex-derivative|복소 미분]]의 (5)) 연속이므로(같은 항목의 (3)), [[compact-subsets-of-complex-plane|복소평면의 콤팩트 부분집합]]의 (4)의 (ii)에 의해 $K$의 모든 $z$에서 $|c' - a| \le |z - a|$인 $c' \in K$가 있습니다. $\rho = |c' - a|$로 두면 $a \notin K$이므로 $c' \ne a$이고 $\rho > 0$이며, $K \subseteq E = \{z \in \mathbb{C} : \rho \le |z - a|\}$입니다.

자연수 $k$마다 $z$에서의 값이 $d_k (z - a)^{-k}$인 함수 $\mathbb{C} - \{a\} \to \mathbb{C}$를 $p_k$라 합시다. [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (i)과 복소 미분의 법칙의 (1)에 의해 $p_k$는 정칙이라 연속이고, $P$도 (1)에 의해 연속이므로 둘 다 각 $K_j$ 위에서 연속입니다([[path-integral|경로 적분]]의 "상 위에서 연속"). $z$에서의 값이 $(z - a)^{-1}$인 함수도 같습니다. (1)에 의해 $(p_k)$의 함수항 급수는 $E$ 위에서 $P$로 고르게 수렴하므로, 부분합 사상을 $K_j \subseteq E$로 제한한 열도 $P|_{K_j}$로 고르게 수렴합니다. 따라서 [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 (4)의 (i)에 의해 각 $j$에서 $k$번째 항이 $\int_{\gamma_j} p_k$인 급수는 수렴하고
$$
\sum_{k=1}^{\infty} \int_{\gamma_j} p_k = \int_{\gamma_j} P
$$
입니다. $j$에 대해 더하면, 수렴하는 급수의 합은 수렴하고 합이 합들의 합이므로([[complex-series|복소 급수]]의 (5)를 $j$에 대한 귀납으로) $k$번째 항이 $\int_\Gamma p_k = \sum_{j=1}^{n} \int_{\gamma_j} p_k$인 급수는 수렴하고 합이 $\int_\Gamma P$입니다.

한편 경로 적분의 (1)에 의해 $\int_\Gamma p_k = d_k \int_\Gamma (z - a)^{-k}\,dz$이고, $k \ge 2$이면 원시함수와 경로 적분의 (4)의 (iii)에 의해 $\int_\Gamma (z - a)^{-k}\,dz = 0$입니다($\Gamma$의 상은 $\mathbb{C} - \{a\}$의 부분집합). 따라서 $k \ge 2$인 항은 모두 $0$이고, 복소 급수의 (4)($K = 1$)와 (3)에 의해
$$
\begin{aligned}
\int_\Gamma P &= \sum_{k=1}^{\infty} \int_\Gamma p_k = \int_\Gamma p_1 \\
&= d_1 \int_\Gamma (z - a)^{-1}\,dz
\end{aligned}
$$
입니다.

**(5)의 증명.** (i) 구멍 뚫린 원판 위의 로랑 전개의 (1)의 마지막 문장에 의해 $f|_{G' - \{a\}}$의 $a$에서의 로랑 계수는 $f$의 것과 같으므로 주요부도 같습니다.

(ii) $B = B(a, r)$로 두면 $B$는 열린집합이고([[open-ball-is-open|열린 공은 열린집합]]의 (1)) $a \in B \subseteq G \cap G'$입니다. 가정에 의해 $f|_{B - \{a\}} = g|_{B - \{a\}}$입니다. (i)과 같은 이유로 $f|_{B - \{a\}}$의 $a$에서의 로랑 계수는 $f$의 것과, $g|_{B - \{a\}}$의 것은 $g$의 것과 같으므로 $f$와 $g$의 $a$에서의 로랑 계수가 같고, 주요부도 같습니다.

**(6)의 증명.** $g$의 $a$에서의 로랑 계수를 $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$이라 하면 구멍 뚫린 원판 위의 로랑 전개의 (7)에 의해 $\lambda f + g$의 $a$에서의 로랑 계수는 $(\lambda c_k + c'_k)_{k \ge 0}$, $(\lambda d_k + d'_k)_{k \ge 1}$입니다. $z \ne a$에서 복소 급수의 (5)에 의해
$$
\begin{aligned}
&\sum_{k=1}^{\infty} (\lambda d_k + d'_k)(z - a)^{-k} \\
&\quad = \lambda P(z) + Q(z)
\end{aligned}
$$
이므로 $\lambda f + g$의 $a$에서의 주요부는 $z$에서의 값이 $\lambda P(z) + Q(z)$인 함수입니다.
:::

## 예시와 반례

:::example[$\exp(z)/z^2$의 주요부]
$G = \mathbb{C}$, $a = 0$으로 두고 $z \ne 0$에서 $f(z) = \exp(z)/z^2$으로 정합시다. 먼저 $\exp|_{\mathbb{C} - \{0\}}$의 $0$에서의 로랑 계수를 구합니다. [[complex-exponential-function|복소 지수함수]]의 정의에 의해 중심이 $0$이고 계수가 $c_k = (k!)^{-1}$인 복소 멱급수는 모든 복소수 $z$에서 수렴하고 합이 $\exp(z)$이므로([[factorial-from-zero]]의 $0! = 1$), 계수가 $(1/k!)_{k \ge 0}$과 모두 $0$인 $(d_k)_{k \ge 1}$인 로랑 급수는 $\mathbb{C} - \{0\}$ 위에서 $\exp$로 수렴하고([[laurent-series|로랑 급수]]의 (2)), [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (6)에 의해 이것이 그 로랑 계수입니다.

$f$는 $\exp|_{\mathbb{C} - \{0\}}$에 $z^{-2}$를 곱한 것이므로, 같은 항목의 (4)의 (ii)를 $n = 2$로 쓰면 $f$의 $0$에서의 로랑 계수는
$$
\begin{aligned}
c'_k &= \frac{1}{(k + 2)!} \quad (k \ge 0), \\
d'_1 &= \frac{1}{1!} = 1, \quad d'_2 = \frac{1}{0!} = 1, \\
d'_k &= 0 \quad (k \ge 3)
\end{aligned}
$$
입니다. 따라서 주요부는 $k \ge 3$인 항이 모두 $0$인 급수가 나타내는 함수이고, [[complex-series|복소 급수]]의 (4)와 (3)에 의해 $z \ne 0$에서
$$
P(z) = \frac{1}{z} + \frac{1}{z^2}
$$
입니다. (3)에 의해 $f - P$, 곧 $z \ne 0$에서의 값이
$$
\frac{\exp(z)}{z^2} - \frac{1}{z} - \frac{1}{z^2} = \frac{\exp(z) - 1 - z}{z^2}
$$
인 함수는 $0$을 제거가능 특이점으로 갖고, 채운 함수의 $0$에서의 값은 $c'_0 = 1/2! = 1/2$입니다. 이것은 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 예시에서 극한으로 구한 값과 같습니다.
:::

:::counterexample[주요부를 빼도 다른 점의 특이점은 남는다]
$z$에서의 값이 $1/(z(z - 1))$인 함수 $f : \mathbb{C} - \{0, 1\} \to \mathbb{C}$를 $G = \mathbb{C} - \{1\}$, $a = 0$으로 봅시다. [[laurent-series-examples|로랑 전개의 예]]의 (1)의 (i)에 의해 $f$의 $0$에서의 로랑 계수는 $d_1 = -1$, $k \ge 2$에서 $d_k = 0$이므로, 복소 급수의 (4)와 (3)에 의해 $0$에서의 주요부는 $z \ne 0$에서 $P(z) = -1/z$인 함수입니다. $z \ne 0, 1$에서
$$
\begin{aligned}
f(z) - P(z) &= \frac{1}{z(z - 1)} + \frac{1}{z} \\
&= \frac{1}{z - 1}
\end{aligned}
$$
이므로 $f - P$는 (3)대로 $0$에서 값 $-1$로 메워지지만, 점 $1$에서는 여전히 정의되지 않습니다. $f - P$의 정의역 $\mathbb{C} - \{0, 1\}$을 $\mathbb{C} - \{0\}$에서 $1$을 뺀 집합으로 보면, 그 위에서 $f - P$의 값은 $1/(z - 1)$이므로 $1$은 $f - P$의 단순극입니다([[pole-and-its-order|극과 극의 위수]]의 (1)에서 $g$를 값이 늘 $1$인 함수로). 주요부는 $a = 0$ 근처의 $f$만 보고 정해지므로 다른 점의 특이점을 없애 주지 않습니다.

적분에서도 차이가 보입니다. 반지름 $2$인 원 경로 $\gamma_{0,2}$의 상은 $0$을 원소로 갖지 않으므로 (4)와 [[integrals-over-circles|원 위의 적분]]의 (1)에 의해 $\int_{\gamma_{0,2}} P = d_1 \cdot 2\pi i = -2\pi i$이지만, 로랑 전개의 예의 (1)의 (iv)에 의해 $\int_{\gamma_{0,2}} f = 0$입니다. 반지름 $2$인 원은 점 $1$도 둘러싸기 때문입니다.
:::

## 확인 질문

:::check[$G$ 위의 정칙함수 $H$를 $G - \{a\}$로 제한한 함수의 $a$에서의 주요부는 무엇인가?]
값이 늘 $0$인 함수 $\mathbb{C} - \{a\} \to \mathbb{C}$입니다. [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (5)에 의해 모든 $d_k$가 $0$이고, 모든 항이 $0$인 급수의 합은 $0$이기 때문입니다([[complex-series|복소 급수]]의 (3)).
:::

:::check[$f$의 $a$에서의 주요부가 $P$이면, $P$를 $G - \{a\}$로 제한한 함수의 $a$에서의 주요부는 무엇인가?]
$P$ 자신입니다. (2)에 의해 $P$의 $a$에서의 주요부는 $P$이고, (5)의 (i)을 $\mathbb{C}$와 그 열린 부분집합 $G$에 쓰면 제한한 함수의 주요부도 $P$입니다.
:::
