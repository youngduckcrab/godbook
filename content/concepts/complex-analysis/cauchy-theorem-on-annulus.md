---
title: 원환 영역의 코시 정리
title_en: Cauchy's Theorem on Annuli
aliases: [원환의 코시 정리, 두 원 위의 적분이 같다, Cauchy's theorem for an annulus, Cauchy theorem on an annulus]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "원환 영역 위의 정칙함수를 그 안의 중심이 같은 원을 따라 적분한 값은 반지름에 상관없이 같다는 것을 증명한다. 두 원 사이의 띠를 가는 부채꼴 조각으로 잘라 조각마다 원판의 코시 정리를 쓰고, 조각들의 적분을 더해 가운데 선분들을 지우는 방법이다. 중심을 뺀 원판 위의 정칙함수와 바깥쪽에 끝이 없는 집합 위의 정칙함수에 대한 같은 꼴도 함께 진술한다."
requires: [annulus, archimedean-property, cauchy-theorem-for-star-shaped-sets, complex-derivative, complex-derivative-rules, complex-finite-sum, complex-plane-as-metric-space, definition-of-pi, integrals-over-circles, modulus-of-complex-number, open-ball-is-open, open-set-in-metric-space, path-in-the-complex-plane, path-integral, splitting-integrals-over-circles, subspace-and-continuity, unit-circle-parametrization]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.1절 Line integrals, Example 3.1.4 (pp.53–54); 3.2절 Starter versions of Cauchy, Theorem 3.2.15 와 그 증명 (pp.69–70), Exercise 3.2.22 (p.70); 4.4절 Laurent series, Theorem 4.4.2 (p.104) 와 그 증명 (p.105–106)"
    checked: original
    note: "출처 Theorem 4.4.2(p.104)는 원환 ann(p; r₁, r₂) 위의 정칙함수의 로랑 계수를 c_n = (2πi)⁻¹∫_γ f(z)/(z − p)^{n+1} dz 로 주고, γ 는 r₁ < s < r₂ 인 반지름 s 의 원 어느 것이어도 된다고 적는다. n = −1 이면 이 공식의 오른쪽이 (2πi)⁻¹∫_γ f 이므로, 이것이 s 에 무관하다는 것이 이 항목의 (1)과 같은 내용이다. 출처는 증명의 끝(p.106)에서 순환 ∂Δ_s(p) − ∂Δ_{s₁}(p) 가 원환에서 0 과 호몰로지라는 것과 호몰로지판 코시 정리(Theorem 4.2.3)로 두 원 위의 f(z)/(z − p)^{n+1} 의 적분이 같다는 것을 얻는다. 이 항목은 감는 수와 호몰로지를 쓰지 않고, 띠를 부채꼴 조각으로 잘라 조각마다 원판의 코시 정리를 쓴다. 출처 Theorem 3.2.15(원판의 코시 적분 공식)의 증명(pp.69–70)은 큰 원 γ 와 그 안의 작은 원 α 사이를 두 선분으로 잘라 닫힌 경로 c₁, c₂ 를 만들고(c₁ + c₂ = γ − α), 각각이 별 모양 영역 안에 있다는 것과 별 모양 영역의 코시 정리(Theorem 3.2.13)로 γ 와 α 위의 적분이 같다는 것을 얻는다. Exercise 3.2.22(p.70)는 그 자르기를 명시하게 한다. 이 항목의 증명은 두 원 사이를 조각으로 잘라 조각마다 코시 정리를 쓴다는 점에서 이것과 같은 발상이다. 예시 '중심을 빼면 정칙인 함수의 거듭제곱'의 계산은 출처 Example 3.1.4(pp.53–54, 중심 0 인 원 위의 zⁿ 의 적분이 n = −1 이면 2πi, 아니면 0)와 같고, 출처도 그 끝(p.54)에서 값이 r 에 따르지 않는다고 적는다."
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, Theorem holomorphiclaurent 와 그 뒤 문단, source/sec_LaurentSeries.ptx:195–218, 그 증명, 219–311"
    checked: original
    note: "출처 Theorem holomorphiclaurent(sec_LaurentSeries.ptx:195–213)의 계수 공식은 R₁ < r < R₂ 인 원 C[z₀, r] 위의 적분이다. 출처는 정리 뒤 문단(214–218)과 증명의 끝(299–303)에서 Cauchy's Theorem(cauchythm, 호모토피판)으로 원을 A 안에서 호모토픽인 경로로 바꿀 수 있다고 적고, 증명에서는 두 원 γ₁, γ₂ 를 반지름 r 인 원으로 바꾼다. 이것이 이 항목의 (1)에 해당하는 단계이다. 이 항목은 호모토피를 쓰지 않는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 출처 메모의 틀린 부정 주장 1건, 경계 경우에서 거짓인 설명 문장, 근거 번호 인용을 고침"
added: 2026-12-08
---

:::statement
원환 영역 $\operatorname{ann}(a; R_1, R_2)$는 [[annulus|원환 영역]]의 것이고, 원 경로 $\gamma_{a,r}$와 경로의 상은 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]]의 것이다. 정칙함수와 "열린집합에서 정칙"은 [[complex-derivative|복소 미분]]의 것이다. 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 원환 영역 위의 정칙함수는 연속이고 원 경로의 상은 원환 영역 안에 있으므로(아래 증명), 아래의 경로 적분은 모두 정해진다.

1. (**원환 영역의 코시 정리**) $a$를 복소수, $R_1$, $R_2$를 $0 \le R_1 < R_2$인 실수라 하고, $f : \operatorname{ann}(a; R_1, R_2) \to \mathbb{C}$가 정칙함수라 하자. 그러면 $R_1 < r < R_2$이고 $R_1 < r' < R_2$인 모든 실수 $r$, $r'$에서
   $$
   \int_{\gamma_{a,r}} f = \int_{\gamma_{a,r'}} f
   $$
   이다. 곧 $R_1 < r < R_2$에서 $\int_{\gamma_{a,r}} f$는 $r$에 상관없이 같은 값이다.
2. (중심을 뺀 원판) $G$가 열린집합이고 $a \in G$이며, 양의 실수 $R$에서 $B(a, R) \subseteq G$이고, $f : G - \{a\} \to \mathbb{C}$가 정칙함수라 하자. 그러면 $0 < r < R$이고 $0 < r' < R$인 모든 실수 $r$, $r'$에서 $\int_{\gamma_{a,r}} f = \int_{\gamma_{a,r'}} f$이다.
3. (바깥쪽에 끝이 없는 집합) $R_1$이 $0 \le R_1$인 실수이고 $V = \{z \in \mathbb{C} : R_1 < |z - a|\}$이며 $f : V \to \mathbb{C}$가 정칙함수라 하자. 그러면 $R_1 < r$이고 $R_1 < r'$인 모든 실수 $r$, $r'$에서 $\int_{\gamma_{a,r}} f = \int_{\gamma_{a,r'}} f$이다. 특히 $R_1 = 0$이면 $V = \mathbb{C} - \{a\}$이고 모든 양의 실수 $r$, $r'$에서 그렇다.
:::

:::english
1. (**Cauchy's theorem on an annulus**) Let $a$ be a complex number, $R_1$, $R_2$ real numbers with $0 \le R_1 < R_2$, and $f : \operatorname{ann}(a; R_1, R_2) \to \mathbb{C}$ holomorphic. Then for all real numbers $r$, $r'$ with $R_1 < r < R_2$ and $R_1 < r' < R_2$,
   $$
   \int_{\gamma_{a,r}} f = \int_{\gamma_{a,r'}} f.
   $$
   That is, for $R_1 < r < R_2$ the value $\int_{\gamma_{a,r}} f$ does not depend on $r$.
2. (Punctured disc) Let $G$ be open, $a \in G$, $R$ a positive real number with $B(a, R) \subseteq G$, and $f : G - \{a\} \to \mathbb{C}$ holomorphic. Then $\int_{\gamma_{a,r}} f = \int_{\gamma_{a,r'}} f$ for all real numbers $r$, $r'$ with $0 < r < R$ and $0 < r' < R$.
3. (The set unbounded outward) Let $R_1$ be a real number with $0 \le R_1$, $V = \{z \in \mathbb{C} : R_1 < |z - a|\}$, and $f : V \to \mathbb{C}$ holomorphic. Then $\int_{\gamma_{a,r}} f = \int_{\gamma_{a,r'}} f$ for all real numbers $r$, $r'$ with $R_1 < r$ and $R_1 < r'$. In particular, if $R_1 = 0$, then $V = \mathbb{C} - \{a\}$ and this holds for all positive real $r$, $r'$.
:::

## 직관

원판 위의 정칙함수는 원판 안의 모든 닫힌 경로열을 따라 적분하면 $0$입니다. 원환 영역에서는 그렇지 않습니다. $1/(z - a)$는 원환 영역 위에서 정칙이지만 그 안의 원 위의 적분은 $2\pi i$입니다. 이 정리가 말하는 것은 $0$이 아니라 "반지름을 바꾸어도 값이 같다"는 것입니다.

증명의 생각은 [[splitting-integrals-over-circles|원 위의 적분 쪼개기]]의 (4)에 있습니다. 두 원 사이의 띠를 가는 부채꼴 조각들로 자르면, 각 조각의 둘레는 원환 영역 안의 한 원판에 들어갑니다. 원판 위에서는 앞 강의의 코시 정리로 둘레 위의 적분이 $0$이고, 조각들의 둘레 위의 적분을 모두 더하면 가운데 선분들이 지워져 바깥 원 위의 적분에서 안쪽 원 위의 적분을 뺀 것이 남습니다. 그래서 그 차가 $0$입니다.

조각이 원판에 들어가려면 조각이 가늘어야 합니다. 조각의 점은 띠의 가운데 원 위의 한 점 $c$에서 띠의 두께의 절반에 조각의 각의 폭에서 오는 몫을 더한 거리 안에 있고, $c$를 중심으로 원환 영역 안에 드는 가장 큰 원판의 반지름은 띠의 두께의 절반보다 큽니다(두 원이 원환 영역의 경계에 닿지 않기 때문입니다). 각의 폭을 충분히 작게 하면 앞의 거리가 뒤의 반지름보다 작아집니다.

## 증명

:::idea
$r_1 < r_2$로 두고 띠 $r_1 \le |z - a| \le r_2$를 $N$개의 부채꼴 조각으로 자른다. 조각마다 원환 영역 안의 원판 하나에 들어가므로 원판의 코시 정리로 둘레 위의 적분이 $0$이고, 이것들을 모두 더한 것은 [[splitting-integrals-over-circles|원 위의 적분 쪼개기]]의 (4)의 (iii)에 의해 두 원 위의 적분의 차이다. (2)와 (3)은 $f$를 원환 영역으로 제한해 (1)을 쓴다.
:::

:::hint
$m = (r_1 + r_2)/2$, $\rho = \min(R_2 - m,\ m - R_1)$로 두면 $\rho > (r_2 - r_1)/2$이다. $m\pi/N < \rho - (r_2 - r_1)/2$인 자연수 $N$을 잡아 원 위의 적분 쪼개기의 (5)를 각의 폭 $2\pi/N$으로 써 보라.
:::

:::proof
아래에서 [[complex-derivative|복소 미분]]을 "미분", [[path-integral|경로 적분]]을 "경로 적분", [[splitting-integrals-over-circles|원 위의 적분 쪼개기]]를 "쪼개기", [[annulus|원환 영역]]을 "원환"으로 줄여 쓴다.

**1의 증명.** $U = \operatorname{ann}(a; R_1, R_2)$로 둔다. 미분 (3)에 의해 $f$는 연속이다. $r = r'$이면 할 것이 없다. $r$과 $r'$ 가운데 작은 것을 $r_1$, 큰 것을 $r_2$라 하면 $R_1 < r_1 < r_2 < R_2$이고, $\int_{\gamma_{a,r_1}} f = \int_{\gamma_{a,r_2}} f$를 보이면 된다. $0 \le R_1 < r_1$이므로 $0 < r_1$이다. 원환 (4)에 의해 두 원 경로의 상은 $U$의 부분집합이다.

$A = \{z \in \mathbb{C} : r_1 \le |z - a| \le r_2\}$로 두면 원환 (5)에 의해 $A \subseteq U$이고, $f$가 연속이므로 [[subspace-and-continuity]]의 (2)에 의해 제한 $f|_A$는 연속이다. 곧 $f$는 $A$ 위에서 연속이다.

$m = (r_1 + r_2)/2$, $\rho = \min(R_2 - m,\ m - R_1)$로 두자. $R_2 - m > r_2 - m = (r_2 - r_1)/2$이고 $m - R_1 > m - r_1 = (r_2 - r_1)/2$이므로 $\varepsilon = \rho - (r_2 - r_1)/2$는 양수이다. $0 < m$이므로 [[archimedean-property|아르키메데스 성질]]의 (3)을 양수 $\varepsilon / (m\pi)$에 쓰면 $1/N < \varepsilon/(m\pi)$, 곧 $m\pi/N < \varepsilon$인 자연수 $N$이 있다([[definition-of-pi|원주율]]의 (4)에 의해 $0 < \pi$).

쪼개기 (2)에 의해 $\theta_j = 2\pi j / N$($0 \le j \le N$)은 $0 = \theta_0 < \theta_1 < \dots < \theta_N = 2\pi$를 만족하고 $\theta_j - \theta_{j-1} = 2\pi/N$이다. $1 \le j \le N$인 $j$마다 $\Xi_j = \Xi_{a;r_1,r_2}^{[\theta_{j-1},\theta_j]}$, $\varphi_j = (\theta_{j-1} + \theta_j)/2$, $c_j = a + m\exp(i\varphi_j)$, $B_j = B(c_j, \rho)$로 두자.

$B_j \subseteq U$이다. [[unit-circle-parametrization|단위원의 매개화]]의 (2)와 [[modulus-of-complex-number]]의 (3), (5)에 의해 $|c_j - a| = m|\exp(i\varphi_j)| = m$이므로 $\rho \le R_2 - |c_j - a|$이고 $\rho \le |c_j - a| - R_1$이다. 원환 (1)에 의해 $B_j \subseteq U$이다.

$\Xi_j$의 상은 $B_j$의 부분집합이다. 쪼개기 (5)를 $\alpha = \theta_{j-1}$, $\beta = \theta_j$로 쓰면 $\Xi_j$의 상의 모든 점 $z$에서
$$
\begin{aligned}
|z - c_j| &\le \frac{r_2 - r_1}{2} + \frac{m\pi}{N} \\
&< \frac{r_2 - r_1}{2} + \varepsilon = \rho
\end{aligned}
$$
이다. [[complex-plane-as-metric-space|복소평면의 거리]]의 (3)에 의해 $z \in B_j$이다.

$\int_{\Xi_j} f = 0$이다. [[open-ball-is-open|열린 공은 열린집합]]의 (1)에 의해 $B_j$는 열린집합이고 $B_j \subseteq U$이므로, 미분 (4)의 (i)에 의해 제한 $f|_{B_j} : B_j \to \mathbb{C}$는 정칙함수이다. 쪼개기 (4)의 (i)에 의해 $\Xi_j$는 닫힌 경로열이고 그 상은 $B_j$의 부분집합이므로, [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)에 의해 $\int_{\Xi_j} f|_{B_j} = 0$이다. $f$와 $f|_{B_j}$는 $\Xi_j$의 상의 모든 점에서 같은 값을 가지므로 경로 적분 (1)에 의해 $\int_{\Xi_j} f = \int_{\Xi_j} f|_{B_j} = 0$이다.

마지막으로 쪼개기 (4)의 (iii)을 $S = U$로 쓰면($A \subseteq U$이고 $f$는 $A$ 위에서 연속)
$$
\begin{aligned}
&\int_{\gamma_{a,r_2}} f - \int_{\gamma_{a,r_1}} f \\
&\quad = \sum_{j=1}^{N} \int_{\Xi_j} f = \sum_{j=1}^{N} 0 = 0
\end{aligned}
$$
이다. 마지막 등식은 [[complex-finite-sum]]의 (10)에서 $\sum_{j=1}^{N} 0 = N \cdot 0 = 0$이다.

**2의 증명.** 원환 (3)에 의해 $U = \operatorname{ann}(a; 0, R) = B(a, R) - \{a\}$이고, $B(a, R) \subseteq G$이므로 $U \subseteq G - \{a\}$이다. 원환 (2)에 의해 $U$는 열린집합이므로, 미분 (4)의 (i)에 의해 제한 $g = f|_U : U \to \mathbb{C}$는 정칙함수이다. (1)을 $g$와 $R_1 = 0$, $R_2 = R$에 쓰면 $\int_{\gamma_{a,r}} g = \int_{\gamma_{a,r'}} g$이다. 원환 (4)에 의해 두 원 경로의 상은 $U$의 부분집합이고 그 위에서 $g$와 $f$의 값이 같으므로, 경로 적분 (1)에 의해 $\int_{\gamma_{a,r}} f = \int_{\gamma_{a,r'}} f$이다.

**3의 증명.** $R_2$를 $r$과 $r'$ 가운데 큰 것에 $1$을 더한 실수로 두면 $R_1 < r < R_2$, $R_1 < r' < R_2$이다. 원환 (7)의 (i)에 의해 $U = \operatorname{ann}(a; R_1, R_2) \subseteq V$이고, 원환 (2)에 의해 $U$는 열린집합이다. 2의 증명과 같이 제한 $f|_U$에 (1)을 쓰고 경로 적분 (1)로 옮기면 된다. $R_1 = 0$이면 원환 (7)의 (iii)에 의해 $V = \mathbb{C} - \{a\}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[중심을 빼면 정칙인 함수의 거듭제곱]
정수 $k$에 대하여 $z$에서의 값이 $(z - a)^k$인 함수 $f : \mathbb{C} - \{a\} \to \mathbb{C}$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)와 (5)(값이 $z - a$인 다항함수와 거듭제곱의 합성)에 의해 정칙함수이므로, (3)을 $R_1 = 0$으로 쓰면 $\int_{\gamma_{a,r}} f$는 $r$에 상관없습니다. 실제로 [[integrals-over-circles|원 경로 위의 적분]]의 (1)에 의해 그 값은 $k = -1$이면 모든 $r$에서 $2\pi i$이고, 그 밖에는 모든 $r$에서 $0$입니다. $k = -1$이면 값이 $0$이 아니므로, 원판의 코시 정리처럼 "닫힌 경로 위의 적분은 $0$"이라는 결론은 원환 영역에서 성립하지 않습니다.
:::

:::counterexample[두 원 사이에 정칙이 아닌 점이 있으면]
$z$에서의 값이 $(z - 3/2)^{-1}$인 함수 $f : \mathbb{C} - \{3/2\} \to \mathbb{C}$는 앞의 예와 같은 까닭으로 정칙함수입니다. 원 경로 위의 적분의 (3)과 (4)에 의해 $\int_{\gamma_{0,1}} f = 0$이고 $\int_{\gamma_{0,2}} f = 2\pi i$이므로 두 값이 다릅니다. 이것은 (1)에 어긋나지 않습니다. $3/2$는 $\operatorname{ann}(0; R_1, R_2)$에 $R_1 < 1$, $2 < R_2$이면 들어가므로, 두 원을 함께 품는 원환 영역 전체에서 $f$가 정칙인 경우가 아닙니다.
:::

## 확인 질문

:::check[(1)에서 원의 중심을 원환 영역의 중심이 아닌 점으로 바꾸어도 되는가?]
진술은 중심이 $a$인 원에 대한 것입니다. 중심이 다른 원은 원환 영역 안에 들더라도 이 정리로 비교할 수 없습니다. 예컨대 $\operatorname{ann}(0; 1, 4)$ 안의 원 $\gamma_{5/2,1/2}$ 위의 $1/z$의 적분은, $0$이 그 원의 바깥쪽에 있으므로 원 경로 위의 적분의 (4)에 의해 $0$이고, $\gamma_{0,2}$ 위의 적분 $2\pi i$와 다릅니다.
:::

:::check[(2)에서 r 과 r′ 가 R 보다 작아야 하는 까닭은?]
증명은 $f$를 $B(a, R) - \{a\}$로 제한해 (1)을 씁니다. $r \ge R$이면 원 $\gamma_{a,r}$의 상이 $B(a, R) \subseteq G$ 밖으로 나가 $f$가 정의되지 않을 수 있습니다.
:::
