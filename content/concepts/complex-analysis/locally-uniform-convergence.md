---
title: 국소적으로 고른 수렴
title_en: Locally Uniform Convergence
aliases: [콤팩트 집합 위의 고른 수렴, uniform convergence on compact subsets, compact convergence]
kind: definition
field: complex-analysis
msc: ["30", "40A30"]
level: undergrad
summary: "복소평면의 열린집합 위의 복소함수열이 정의역의 점마다 그 점을 중심으로 하는 어떤 열린 공 위에서 고르게 수렴하는 것이다. 모든 콤팩트 부분집합 위에서 고르게 수렴하는 것과 같은 말이고, 고른 수렴보다 약하고 점별 수렴보다 강하며, 연속함수열의 극한을 연속으로 만든다."
requires: [complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, compact-space, pointwise-convergence, uniform-convergence, uniform-convergence-and-complex-valued-integrals, continuous-map, open-ball-is-open, compact-subsets-of-complex-plane, subspace-and-continuity, uniform-limit-of-continuous-maps, complex-triangle-inequality, power-of-a-real-number, geometric-sequence-limit, real-power, principal-logarithm]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.4.2 소절 Convergence of sequences of holomorphic functions, Definition 3.4.4 와 그 뒤 문단, p.84; 6.1.3 소절 Exercise 6.1.10, p.153; B.1.1 소절 Exercise B.1.1, p.267"
    checked: original
    note: "출처 Definition 3.4.4 는 열린집합 U 위의 함수열이 모든 콤팩트 K ⊂ U 로 제한해 고르게 수렴할 때 'converges uniformly on compact subsets' 라고 정의한다. 이 항목은 점마다 열린 공이 있다는 꼴로 정의하고, 출처의 정의와 같은 말이라는 것을 (2)에서 증명한다. 출처는 정의 뒤의 문단에서 고른 극한이 연속이라는 정리와 닫힌 원판 근방으로 (3)의 결론을 말한다. 출처의 U, Δ_r(p) 는 여기의 G, B(p, r) 이다. 반례 '점별 수렴하지만 국소적으로 고르게 수렴하지 않는 열'의 함수는 출처 Exercise 6.1.10 의 nx/(1 + (nx)²)([−1, 1] 위에서 점별로 0 으로 가지만 고르게 수렴하지 않음을 보이라)에서 x 대신 |z| 를 넣은 것이다. 출처 Exercise B.1.1 은 [0, 1] 위의 x^n 이 점별 수렴하지만 고르게 수렴하지 않음을 묻고, (5)의 z^n 과 같은 식이다."
  - ref: garcia-prime-number-theorem-capstone
    loc: "3절 식 (3.1) 뒤의 문단, p.6"
    checked: original
    note: "용어의 근거이다. 출처는 정의 없이 급수가 'converges locally uniformly on Re s > 1' 이라고 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$는 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱 $z^n$은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, $\mathbb{C}$의 부분집합에는 부분공간 거리와 그 거리위상을 준다. 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이고, 콤팩트 부분집합은 [[compact-space]]의 것이다. 사상의 열, 점별 수렴, "$A$ 위에서"는 [[pointwise-convergence|사상의 열과 점별 수렴]], 고른 수렴은 [[uniform-convergence|고른 수렴]]의 것이고, 함수항 급수와 부분합 사상은 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합, $(f_n)$은 $G$에서 $\mathbb{C}$로의 사상의 열, $f : G \to \mathbb{C}$는 함수이다.

**국소적으로 고른 수렴.** $(f_n)$이 $f$로 **국소적으로 고르게 수렴한다**(converges locally uniformly)는 것은 정확히, $G$의 모든 점 $a$에 대하여 $B(a, r) \subseteq G$이고 $(f_n)$이 $B(a, r)$ 위에서 $f|_{B(a, r)}$로 고르게 수렴하는 실수 $r > 0$이 있을 때이다.

**함수항 급수.** $(f_n)$의 함수항 급수가 $f$로 **국소적으로 고르게 수렴한다**는 것은 정확히 부분합 사상의 열이 $f$로 국소적으로 고르게 수렴할 때이다. 0부터 번호가 붙은 사상의 열 $(f_n)_{n \ge 0}$에서도 그 부분합 사상의 열로 같이 정한다.

다음이 성립한다.

1. (세 가지 수렴) $(f_n)$이 $f$로 고르게 수렴하면 $f$로 국소적으로 고르게 수렴하고, 국소적으로 고르게 수렴하면 $f$로 점별 수렴한다. 따라서 $(f_n)$이 $f$로도 함수 $g : G \to \mathbb{C}$로도 국소적으로 고르게 수렴하면 $f = g$이다.
2. (콤팩트 집합으로 판정) $(f_n)$이 $f$로 국소적으로 고르게 수렴하는 것은 정확히 $\mathbb{C}$의 콤팩트 부분집합이면서 $G$의 부분집합인 모든 $K$ 위에서 $(f_n)$이 $f|_K$로 고르게 수렴할 때이다.
3. (연속) 모든 $f_n$이 연속이고 $(f_n)$이 $f$로 국소적으로 고르게 수렴하면 $f$는 연속이다.
4. (제한) $U \subseteq G$가 열린집합이고 $(f_n)$이 $f$로 국소적으로 고르게 수렴하면, $(f_n|_U)$는 $f|_U$로 국소적으로 고르게 수렴한다.
5. (예: $B(0, 1)$ 위의 $z^n$) $G = B(0, 1)$이고 $n$번째 사상이 $z$를 $z^n$으로 보내는 열은 값이 $0$인 상수함수로 국소적으로 고르게 수렴하지만, $B(0, 1)$에서 $\mathbb{C}$로의 어떤 함수로도 고르게 수렴하지 않는다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the function $\iota$ those of the entry on the field of complex numbers, moduli those of the entry on the modulus, and powers $z^n$ those of the entry on powers of a complex number. The metric and topology of $\mathbb{C}$ and open balls $B(a, r)$ are those of the entry on the metric of the complex plane, and subsets of $\mathbb{C}$ carry the subspace metric and its metric topology. Open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$, and compact subsets are those of the entry on compact spaces. Sequences of maps, pointwise convergence and "on $A$" are those of the entry on pointwise convergence, uniform convergence is that of the entry on uniform convergence, and series of functions and partial sum maps are those of the entry on uniform convergence and complex-valued integrals. Continuity is that of the entry on continuous maps between topological spaces.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $(f_n)$ is a sequence of maps from $G$ to $\mathbb{C}$, and $f : G \to \mathbb{C}$ is a function.

**Locally uniform convergence.** $(f_n)$ **converges locally uniformly** to $f$ exactly when for every point $a$ of $G$ there is a real $r > 0$ such that $B(a, r) \subseteq G$ and $(f_n)$ converges uniformly on $B(a, r)$ to $f|_{B(a, r)}$.

**Series of functions.** The series of functions of $(f_n)$ **converges locally uniformly** to $f$ exactly when the sequence of partial sum maps converges locally uniformly to $f$. For a sequence of maps $(f_n)_{n \ge 0}$ indexed from $0$ the same is defined with its sequence of partial sum maps.

The following hold.

1. (Three kinds of convergence) If $(f_n)$ converges uniformly to $f$, then it converges locally uniformly to $f$, and if it converges locally uniformly to $f$, then it converges pointwise to $f$. Hence if $(f_n)$ converges locally uniformly both to $f$ and to a function $g : G \to \mathbb{C}$, then $f = g$.
2. (Test by compact sets) $(f_n)$ converges locally uniformly to $f$ exactly when $(f_n)$ converges uniformly to $f|_K$ on every $K$ that is a compact subset of $\mathbb{C}$ and a subset of $G$.
3. (Continuity) If all $f_n$ are continuous and $(f_n)$ converges locally uniformly to $f$, then $f$ is continuous.
4. (Restriction) If $U \subseteq G$ is an open set and $(f_n)$ converges locally uniformly to $f$, then $(f_n|_U)$ converges locally uniformly to $f|_U$.
5. (Example: $z^n$ on $B(0, 1)$) For $G = B(0, 1)$, the sequence whose $n$th map sends $z$ to $z^n$ converges locally uniformly to the constant function with value $0$, but it does not converge uniformly to any function from $B(0, 1)$ to $\mathbb{C}$.
:::

## 직관

고른 수렴은 정의역 전체에서 번호 $N$ 하나가 통하기를 요구합니다. 그런데 정칙함수의 열은 정의역의 가장자리로 갈수록 느리게 수렴하는 일이 많습니다. $B(0, 1)$ 위의 $z^n$이 그렇습니다. $|z| \le 1/2$에서는 금방 $0$에 가까워지지만, $|z|$가 $1$에 가까운 점에서는 한참 기다려야 합니다.

연속이나 미분가능은 한 점 가까이에서만 따지는 성질이므로, 정의역 전체에서 통하는 $N$은 필요 없습니다. 점마다 그 둘레의 작은 원판 하나에서 통하는 $N$이면 됩니다. 국소적으로 고른 수렴이 바로 그것입니다. 원판이 가장자리로 갈수록 작아져도 되고, 원판마다 $N$이 달라도 됩니다.

(2)는 "점마다 원판 하나"와 "콤팩트 집합마다 $N$ 하나"가 같은 조건이라고 말합니다. 콤팩트 집합은 원판 유한 개로 덮이고, 유한 개의 $N$ 가운데 가장 큰 것을 잡으면 되기 때문입니다.

## 증명

"고른 (n)"은 [[uniform-convergence|고른 수렴]], "점별 (n)"은 [[pointwise-convergence|사상의 열과 점별 수렴]], "콤팩트 (n)"은 [[compact-space]]의 번호입니다.

:::idea
(2)에서는 $(f_n)$이 고르게 수렴하는 부분집합 전체를 모은다. 이 집합족은 두 집합의 합집합에 닫혀 있으므로, 콤팩트 집합을 유한 개의 원판으로 덮으면 그 합집합도 여기에 든다.
:::

:::hint
$(f_n)$이 $S$ 위에서 $f|_S$로 고르게 수렴하는 $G$의 부분집합 $S$ 전체의 집합족은 [[compact-space]]의 (1)의 가정을 만족합니다.
:::

:::proof
**1의 증명.** $(f_n)$이 $f$로 고르게 수렴한다고 하자. $a \in G$이면 $G$가 열린집합이므로 $B(a, r) \subseteq G$인 $r > 0$이 있고, 고른 (6)에 의해 $(f_n)$은 $B(a, r)$ 위에서 $f|_{B(a, r)}$로 고르게 수렴한다. 따라서 $(f_n)$은 $f$로 국소적으로 고르게 수렴한다. 다음으로 $(f_n)$이 $f$로 국소적으로 고르게 수렴한다고 하자. $a \in G$이고 $r$이 정의의 것이면 $a \in B(a, r)$이고, 고른 (1)에 의해 $(f_n)$은 $B(a, r)$ 위에서 점별 수렴하므로 $(f_n(a))$는 $f(a)$로 수렴한다. $a$는 아무 점이었으므로 $(f_n)$은 $f$로 점별 수렴한다. 마지막 문장은 점별 (3)에서 나온다.

**2의 증명.** $(f_n)$이 $f$로 국소적으로 고르게 수렴한다고 하고, $K \subseteq G$를 $\mathbb{C}$의 콤팩트 부분집합이라 하자. $(f_n)$이 $S$ 위에서 $f|_S$로 고르게 수렴하는 $G$의 부분집합 $S$ 전체의 집합족을 $\mathcal{K}$라 하자. $\emptyset \in \mathcal{K}$이고(점이 없으므로 조건이 공허하게 참이다), 고른 (7)에 의해 $S$, $T \in \mathcal{K}$이면 $S \cup T \in \mathcal{K}$이다. 따라서 $\mathcal{K}$는 콤팩트 (1)의 가정을 만족한다. $\mathcal{K}$의 원소 가운데 $(\mathbb{C}, d)$의 열린집합인 것 전체의 집합족을 $\mathcal{V}$라 하자. $a \in K$이면 $a \in G$이므로 정의의 $r$이 있고, $B(a, r)$는 [[open-ball-is-open|열린 공은 열린집합]]의 (1)에 의해 열린집합이므로 $B(a, r) \in \mathcal{V}$이다. 따라서 $K \subseteq \bigcup \mathcal{V}$이다. 콤팩트 (3)에 의해 $K \subseteq \bigcup \mathcal{F}$인 $\mathcal{V}$의 유한 부분족 $\mathcal{F}$가 있고, 콤팩트 (1)의 (i)에 의해 $\bigcup \mathcal{F} \in \mathcal{K}$이다. 고른 (6)에 의해 $(f_n)$은 $\bigcup \mathcal{F}$의 부분집합 $K$ 위에서 $f|_K$로 고르게 수렴한다.

거꾸로 $G$의 부분집합인 모든 콤팩트 집합 위에서 고르게 수렴한다고 하자. $a \in G$이면 $B(a, 2r) \subseteq G$인 $r > 0$이 있다. $K = \{z \in \mathbb{C} : |z - a| \le r\}$는 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)에 의해 $\mathbb{C}$의 콤팩트 부분집합이고, $r < 2r$이므로 $B(a, r) \subseteq K \subseteq B(a, 2r) \subseteq G$이다. 가정에 의해 $(f_n)$은 $K$ 위에서 고르게 수렴하고, 고른 (6)에 의해 $B(a, r)$ 위에서 $f|_{B(a, r)}$로 고르게 수렴한다.

**3의 증명.** $a \in G$이고 $r$이 정의의 것이라 하자. $B = B(a, r)$로 두면 모든 $n$에서 $f_n|_B$는 [[subspace-and-continuity|부분공간과 연속]]의 (2)에 의해 연속이고, $(f_n|_B)$는 $f|_B$로 고르게 수렴한다. [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한]]의 (2)에 의해 $f|_B$는 연속이다. $B$는 $\mathbb{C}$의 열린집합이므로 $B = B \cap G$는 $G$에서 열린집합이고, [[subspace-and-continuity|부분공간과 연속]]의 (4)에 의해 $f$는 $a$에서 연속이다.

**4의 증명.** $a \in U$라 하자. $f$의 정의의 $r_1 > 0$과, $B(a, r_2) \subseteq U$인 $r_2 > 0$이 있다. $r = \min\{r_1, r_2\}$로 두면 $B(a, r) \subseteq U$이고 $B(a, r) \subseteq B(a, r_1)$이므로, 고른 (6)에 의해 $(f_n)$은 $B(a, r)$ 위에서 $f|_{B(a, r)}$로 고르게 수렴한다. $B(a, r)$ 위에서 $f_n|_U$와 $f_n$의 값은 같고 $f|_U$와 $f$의 값도 같다.

**5의 증명.** $a \in B(0, 1)$이라 하고 $r = (1 - |a|)/2$, $q = (1 + |a|)/2$로 두자. $0 \le |a| < 1$이므로 $r > 0$이고 $0 < q < 1$이다. $z \in B(a, r)$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 $|z| \le |a| + |z - a| < |a| + r = q$이다. 따라서 $B(a, r) \subseteq B(0, 1)$이고, [[power-of-a-complex-number]]의 (4)와 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 모든 자연수 $n$에서 $|z^n - 0| = |z|^n \le q^n$이다. [[geometric-sequence-limit]]의 (1)에 의해 $(q^n)$은 $0$으로 수렴하므로 고른 (4)에 의해 이 열은 $B(a, r)$ 위에서 값이 $0$인 상수함수로 고르게 수렴한다.

이제 이 열이 어떤 $h : B(0, 1) \to \mathbb{C}$로 고르게 수렴한다고 하자. 앞에서 보인 것과 (1)에 의해 $h$의 값은 모두 $0$이다. $\varepsilon = 1/2$에 대한 자연수 $N$을 잡으면 $B(0, 1)$의 모든 $z$에서 $|z^N| < 1/2$이다. $t = 2^{-1/N}$으로 두면 [[real-power]]의 (6)의 (i)에 의해 $0 < t < 2^0 = 1$이고, (4)의 (iii)과 (1)에 의해 $t^N = 2^{-1} = 1/2$이다. $z = \iota(t)$는 [[modulus-of-complex-number]]의 (5)에 의해 $B(0, 1)$의 원소이고 $|z^N| = t^N = 1/2$이므로 모순이다. $\blacksquare$
:::

## 예시와 반례

:::example[$1/(z + n)$]
$G = \mathbb{C} - \{\iota(t) : t \le 0\}$, 곧 $0$과 음의 실수를 뺀 평면 $\Omega$를 봅시다([[principal-logarithm|주 로그]]의 (1)에 의해 열린집합이고, $-n \notin \Omega$입니다). $n$번째 함수를 $f_n(z) = 1/(z + n)$으로 정합니다. $a \in \Omega$이고 $B(a, r) \subseteq \Omega$라 합시다. $n > |a| + r$이면 $B(a, r)$의 모든 $z$에서 $|z + n| \ge n - |z| \ge n - |a| - r$이므로 $|f_n(z)| \le 1/(n - |a| - r)$입니다. 오른쪽은 $z$와 상관없고 $n$이 커지면 $0$으로 갑니다. 그래서 $(f_n)$은 값이 $0$인 함수로 국소적으로 고르게 수렴합니다. 그러나 고르게 수렴하지는 않습니다. $n$마다 $z = -n + i$는 $\Omega$의 점이고 $f_n(z) = 1/i = -i$여서 $|f_n(z)| = 1$이기 때문입니다.
:::

:::counterexample[점별 수렴하지만 국소적으로 고르게 수렴하지 않는 열]
$G = \mathbb{C}$에서 $f_n(z) = n|z| / (1 + n^2|z|^2)$로 정한 (실수값을 $\iota$로 옮긴) 함수의 열을 봅시다. $f_n(0) = 0$이고, $z \ne 0$이면 $0 \le f_n(z) \le 1/(n|z|)$이므로 값이 $0$인 함수로 점별 수렴합니다. 그런데 $r > 0$이 얼마나 작아도, $n > 1/r$이면 $z = 1/n$은 $B(0, r)$의 점이고 $f_n(z) = 1/2$입니다. 그래서 $0$의 어떤 원판 위에서도 고르게 수렴하지 않고, 이 열은 국소적으로 고르게 수렴하지 않습니다. 극한이 연속이어도 이런 일이 생깁니다.
:::

## 확인 질문

:::check[$\mathbb{C}$ 위의 $f_n(z) = z/n$은 국소적으로 고르게 수렴하는가? 고르게 수렴하는가?]
값이 $0$인 함수로 국소적으로 고르게 수렴합니다. $B(a, 1)$ 위에서 $|z/n| \le (|a| + 1)/n$이기 때문입니다. 고르게 수렴하지는 않습니다. $n$마다 $z = n$에서 $f_n(z) = 1$이므로, 모든 점에서 $|f_n(z)| < 1$이 되는 $n$이 없습니다.
:::

:::check[$(f_n)$이 $B(a, r)$마다 고르게 수렴한다는 것을 유한 개의 $B(a, r)$에서만 확인하면 $G$ 전체에서 국소적으로 고르게 수렴한다고 할 수 있는가?]
그 유한 개의 열린 공의 합집합이 $G$이면 그렇습니다. $G$의 점 $b$가 확인한 공 $B$에 들면 $B(b, s) \subseteq B$인 $s > 0$이 있고, $B(b, s)$ 위에서도 고르게 수렴합니다([[uniform-convergence|고른 수렴]]의 (6)). 이때는 [[uniform-convergence|고른 수렴]]의 (7)에 의해 $G$ 전체에서 고르게 수렴하기까지 합니다. 합집합이 $G$가 아니면 빠진 점에서는 아무것도 확인하지 않은 것입니다.
:::
