---
title: 원환 영역의 코시 적분 공식
title_en: Cauchy Integral Formula on Annuli
aliases: [원환의 코시 적분 공식, Cauchy integral formula for an annulus]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "원환 영역 위의 정칙함수의 값을 두 원 위의 적분의 차로 나타내는 공식을 증명한다. 두 원 사이의 점에서는 함숫값이 되고, 안쪽 원의 안쪽이나 바깥 원의 바깥쪽에 있는 원환 영역의 점에서는 0 이 된다. 차분몫을 채운 함수가 모레라 정리로 정칙이 된다는 것과 원환 영역의 코시 정리로 증명하며, 중심을 뺀 원판 위의 정칙함수에 대한 같은 꼴도 진술한다."
requires: [annulus, cauchy-theorem-for-star-shaped-sets, cauchy-theorem-on-annulus, complex-derivative, complex-derivative-rules, complex-plane-as-metric-space, continuity-of-complex-operations, definition-of-pi, integrals-over-circles, limit-of-complex-function, morera-theorem, open-set-in-metric-space, open-sets-of-a-metric-space, path-in-the-complex-plane, path-integral]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Laurent series, Theorem 4.4.2 의 증명 (p.105); 4.1절 연습문제 4.1.6, 4.1.8 (p.96); 4.2절 Homology versions of Cauchy, Theorem 4.2.2 와 그 증명, Exercise 4.2.1 (pp.97–98)"
    checked: original
    note: "출처는 Theorem 4.4.2 의 증명(p.105)에서 r₁ < s₁ < |z − p| < s₂ < r₂ 인 점 z 에 대해 순환 Γ = ∂Δ_{s₂}(p) − ∂Δ_{s₁}(p) 를 두고, 구멍 안의 점과 바깥의 점에서 n(Γ; q) = 0 이라는 것을 보인 뒤 호몰로지판 코시 적분 공식(Theorem 4.2.2)으로 f(z) = (2πi)⁻¹∫_{∂Δ_{s₂}(p)} f(ζ)/(ζ − z) dζ − (2πi)⁻¹∫_{∂Δ_{s₁}(p)} f(ζ)/(ζ − z) dζ 를 얻는다. 이것이 이 항목의 (1)이다. 출처의 연습문제 4.1.8(p.96)은 같은 순환 Γ 에 대해 감는 수가 구멍 안에서 0, 두 원 사이에서 1, 바깥 원 밖에서 0 임을 보이라고 한다. 이 항목의 (2)는 감는 수 대신 두 원 위의 적분이 같다는 것으로 같은 0 을 얻는다. 이 항목은 감는 수를 쓰지 않고, 차분몫을 채운 함수에 모레라 정리와 원환 영역의 코시 정리를 쓴다. 출처 Theorem 4.2.2 의 증명(p.97)도 ζ ≠ z 에서 (f(ζ) − f(z))/(ζ − z), ζ = z 에서 f′(ζ) 인 함수 g(ζ, z) 를 쓰고, Exercise 4.2.1(p.97)은 그것이 연속이고 z 에 대해 정칙임을 보이게 한다. 차분몫을 채운 함수를 쓴다는 점에서 이 항목의 증명과 같은 발상이다(출처는 그 뒤 리우빌 정리를 쓴다). 예시 '상수함수 1 로 본 세 경우'의 I_f(w) 는 f = 1 이므로 순환 ∂Δ_{r₂}(0) − ∂Δ_{r₁}(0) 의 w 에 대한 감는 수이고, 세 값 1, 0, 0 은 출처 Exercise 4.1.8(p.96)의 결론과 같다. 그 계산에 쓰는 원 하나 위의 값(안이면 2πi, 밖이면 0)은 출처 Exercise 4.1.6(p.96)과 같은 내용이다."
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, Theorem holomorphiclaurent 의 증명, source/sec_LaurentSeries.ptx:219–237; Cauchy's Integral Formula 절의 Theorem cauchyformula, source/sec_CIF.ptx:257–272"
    checked: original
    note: "출처는 Theorem holomorphiclaurent 의 증명 첫머리(sec_LaurentSeries.ptx:219–237)에서 R₁ < r₁ < |z − z₀| < r₂ < R₂ 인 z 에 대해 f(z) 를 큰 원 위의 적분에서 작은 원 위의 적분을 뺀 것의 (2πi)⁻¹ 배로 쓴다. 출처는 이 식을 그림 laurentfig 의 닫힌 경로 γ(바깥 원, 반지름 방향의 선분을 두 방향으로, 안쪽 원을 반대 방향으로)에 Cauchy's Integral Formula(cauchyformula, sec_CIF.ptx:257 — 양의 방향의 단순 닫힌 경로 γ ∼_G 0 의 안쪽 점에서의 공식)를 쓰고 γ 위의 적분을 두 원 위의 적분의 차로 써서 얻는다. 이 항목의 (1)과 같은 식이고, 이 항목은 그 자리에 차분몫을 채운 함수와 원환 영역의 코시 정리를 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 출처 메모의 틀린 부정 주장 1건, 경계 경우에서 거짓인 설명 문장, 근거 번호 인용을 고침"
added: 2026-12-08
---

:::statement
원환 영역 $\operatorname{ann}(a; R_1, R_2)$는 [[annulus|원환 영역]], 원 경로 $\gamma_{a,r}$와 경로의 상은 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]], 정칙함수는 [[complex-derivative|복소 미분]], 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. $\pi$는 [[definition-of-pi|원주율]]의 것이다.

$a$를 복소수, $R_1$, $R_2$를 $0 \le R_1 < R_2$인 실수, $U = \operatorname{ann}(a; R_1, R_2)$라 하고 $f : U \to \mathbb{C}$가 정칙함수라 하자. $r_1$, $r_2$가 $R_1 < r_1 < r_2 < R_2$인 실수이고 $w \in U$가 $|w - a| \ne r_1$, $|w - a| \ne r_2$인 점이면, 두 원 경로의 상은 $U - \{w\}$의 부분집합이고 $z$에서의 값이 $f(z)/(z - w)$인 함수는 그 위에서 연속이다(아래 증명). 이때
$$
\begin{aligned}
I_f(w) = \frac{1}{2\pi i} \Biggl( &\int_{\gamma_{a,r_2}} \frac{f(z)}{z - w}\,dz \\
&- \int_{\gamma_{a,r_1}} \frac{f(z)}{z - w}\,dz \Biggr)
\end{aligned}
$$
로 둔다. $I_f(w)$는 $r_1$, $r_2$에 따라 정해지는 수이고, 이 기호는 이 항목 안에서만 쓴다.

1. (**원환 영역의 코시 적분 공식**) $r_1 < |w - a| < r_2$이면 $I_f(w) = f(w)$이다. 곧
   $$
   \begin{aligned}
   &f(w) \\
   &\quad = \frac{1}{2\pi i} \Biggl( \int_{\gamma_{a,r_2}} \frac{f(z)}{z - w}\,dz \\
   &\qquad - \int_{\gamma_{a,r_1}} \frac{f(z)}{z - w}\,dz \Biggr)
   \end{aligned}
   $$
   이다.
2. (두 원 사이에 있지 않은 점) $w \in U$이고 $|w - a| < r_1$이거나 $r_2 < |w - a|$이면 $I_f(w) = 0$이다.
3. (중심을 뺀 원판) $G$가 열린집합이고 $a \in G$이며, 양의 실수 $R$에서 $B(a, R) \subseteq G$이고, $f : G - \{a\} \to \mathbb{C}$가 정칙함수라 하자. $0 < r_1 < r_2 < R$이고 $r_1 < |w - a| < r_2$이면 (1)의 공식이 성립한다.
:::

:::english
Let $a$ be a complex number, $R_1$, $R_2$ real numbers with $0 \le R_1 < R_2$, $U = \operatorname{ann}(a; R_1, R_2)$, and $f : U \to \mathbb{C}$ holomorphic. If $r_1$, $r_2$ are real numbers with $R_1 < r_1 < r_2 < R_2$ and $w \in U$ satisfies $|w - a| \ne r_1$, $|w - a| \ne r_2$, then the images of both circle paths lie in $U - \{w\}$, and the function with value $f(z)/(z - w)$ at $z$ is continuous there. Put
$$
\begin{aligned}
I_f(w) = \frac{1}{2\pi i} \Biggl( &\int_{\gamma_{a,r_2}} \frac{f(z)}{z - w}\,dz \\
&- \int_{\gamma_{a,r_1}} \frac{f(z)}{z - w}\,dz \Biggr).
\end{aligned}
$$
The number $I_f(w)$ depends on $r_1$, $r_2$; this notation is used only in this entry.

1. (**Cauchy integral formula on an annulus**) If $r_1 < |w - a| < r_2$, then $I_f(w) = f(w)$.
2. (Points not between the circles) If $w \in U$ and $|w - a| < r_1$ or $r_2 < |w - a|$, then $I_f(w) = 0$.
3. (Punctured disc) Let $G$ be open, $a \in G$, $R$ a positive real number with $B(a, R) \subseteq G$, and $f : G - \{a\} \to \mathbb{C}$ holomorphic. If $0 < r_1 < r_2 < R$ and $r_1 < |w - a| < r_2$, then the formula of (1) holds.
:::

## 직관

원판의 코시 적분 공식은 원 하나 위의 적분으로 그 안의 점에서의 값을 줍니다. 원환 영역에는 구멍이 있어 원 하나로는 모자랍니다. 바깥 원에서 안쪽 원을 빼면, 두 원 사이의 띠의 "둘레 전체"를 도는 셈이 되어 원판의 경우와 같은 공식이 나옵니다.

증명은 원판의 경우와 같이 차분몫 $(f(z) - f(w))/(z - w)$를 $w$에서 $f'(w)$로 채운 함수 $\varphi$를 씁니다. $\varphi$는 원환 영역 전체에서 정칙이므로 [[cauchy-theorem-on-annulus|원환 영역의 코시 정리]]에 의해 두 원 위의 적분이 같습니다. 원판의 경우에는 이 자리에서 적분이 $0$이었지만, 여기서는 두 적분이 같다는 것만 압니다. 그래서 $f(w)/(z - w)$ 부분의 두 적분의 차가 남고, 그 차는 $w$가 두 원 사이에 있으면 $2\pi i - 0$, 안쪽 원의 안쪽에 있으면 $2\pi i - 2\pi i$, 바깥 원의 바깥쪽에 있으면 $0 - 0$입니다.

## 증명

:::idea
$\varphi(z) = (f(z) - f(w))/(z - w)$($z \ne w$), $\varphi(w) = f'(w)$로 둔 함수는 모레라 정리의 (3)에 의해 $U$ 위의 정칙함수이다. 원환 영역의 코시 정리로 $\int_{\gamma_{a,r_1}} \varphi = \int_{\gamma_{a,r_2}} \varphi$이고, 두 원 위에서 $\varphi = f/(z - w) - f(w)/(z - w)$이므로 $1/(z - w)$의 원 위의 적분만 계산하면 된다.
:::

:::hint
$\int_{\gamma_{a,r}} 1/(z - w)\,dz$는 $|w - a| < r$이면 $2\pi i$, $|w - a| > r$이면 $0$이다. $w$가 두 원 사이, 안쪽 원의 안쪽, 바깥 원의 바깥쪽에 있는 세 경우에 두 원에서의 값을 적어 보라.
:::

:::proof
아래에서 [[complex-derivative|복소 미분]]을 "미분", [[complex-derivative-rules|복소 미분의 법칙]]을 "법칙", [[path-integral|경로 적분]]을 "적분", [[integrals-over-circles|원 경로 위의 적분]]을 "원 적분", [[annulus|원환 영역]]을 "원환"으로 줄여 쓴다. $K_1$, $K_2$를 $\gamma_{a,r_1}$, $\gamma_{a,r_2}$의 상이라 하자.

**진술 앞 문단의 확인.** 원환 (4)에 의해 $K_1$, $K_2 \subseteq U$이다. $K_k$의 점 $z$는 $|z - a| = r_k \ne |w - a|$이므로 $z \ne w$이다. 따라서 $K_1$, $K_2 \subseteq U - \{w\}$이다. 원환 (2)에 의해 $U$는 열린집합이고, [[open-set-in-metric-space]]의 (5)와 [[open-sets-of-a-metric-space|거리공간의 열린집합]]의 (3)에 의해 $U - \{w\}$도 열린집합이다. 미분 (3)에 의해 $f$는 연속이다. $z$에서의 값이 $f(z)/(z - w)$인 함수 $k_1$과 $1/(z - w)$인 함수 $k_2 : U - \{w\} \to \mathbb{C}$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3), (4)의 (i)에 의해 연속이므로 $K_1$, $K_2$ 위에서 연속이다.

**채운 차분몫.** 함수 $\varphi : U \to \mathbb{C}$를 $z \ne w$이면 $\varphi(z) = (f(z) - f(w))/(z - w)$, $\varphi(w) = f'(w)$로 정한다. 미분 (2)의 (ii)에 의해 $\varphi$는 $w$에서 연속이다. $U - \{w\}$ 위에서 $z - w$의 함수는 미분 (5)에 의해 정칙이고 값이 $0$이 아니므로 법칙 (3)의 (iii)에 의해 그 역수도 정칙이며, $f(z) - f(w)$의 함수는 미분 (4)의 (i), (5)와 법칙 (1)에 의해 정칙이다. 법칙 (2)에 의해 그 곱인 $\varphi|_{U - \{w\}}$는 정칙함수이므로, 미분 (4)의 (i)에 의해 $\varphi$는 $U - \{w\}$에서 정칙이고 미분 (3)에 의해 그 점들에서 연속이다. [[limit-of-complex-function|복소함수의 극한]]의 (11)의 (iii)에 의해 $\varphi$는 연속이다. [[morera-theorem|모레라 정리]]의 (3)을 열린집합 $U$와 $q = w$에 쓰면 $\varphi$는 정칙함수이다.

**두 원 위의 적분.** [[cauchy-theorem-on-annulus|원환 영역의 코시 정리]]의 (1)에 의해 $\int_{\gamma_{a,r_1}} \varphi = \int_{\gamma_{a,r_2}} \varphi$이다. $K_k$의 점 $z$에서는 $z \ne w$이므로 $\varphi(z) = k_1(z) - f(w) k_2(z)$이고, 적분 (1)에 의해 $k = 1, 2$에서
$$
\int_{\gamma_{a,r_k}} \varphi = \int_{\gamma_{a,r_k}} k_1 - f(w) \int_{\gamma_{a,r_k}} k_2
$$
이다. 두 식을 빼면
$$
\begin{aligned}
&\int_{\gamma_{a,r_2}} k_1 - \int_{\gamma_{a,r_1}} k_1 \\
&\quad = f(w) \Bigl( \int_{\gamma_{a,r_2}} k_2 - \int_{\gamma_{a,r_1}} k_2 \Bigr)
\end{aligned}
$$
이고, 왼쪽은 $2\pi i\, I_f(w)$이다. 원 적분 (3), (4)에 의해 $\int_{\gamma_{a,r_k}} k_2$는 $|w - a| < r_k$이면 $2\pi i$, $|w - a| > r_k$이면 $0$이다.

**1의 증명.** $r_1 < |w - a| < r_2$이면 오른쪽 괄호는 $2\pi i - 0 = 2\pi i$이므로 $2\pi i\, I_f(w) = 2\pi i\, f(w)$이다. [[definition-of-pi|원주율]]의 (4)에 의해 $0 < \pi$이므로 $2\pi i \ne 0$이고, 양변에 $(2\pi i)^{-1}$을 곱하면 $I_f(w) = f(w)$이다.

**2의 증명.** $|w - a| < r_1$이면 $|w - a| < r_2$이기도 하므로 괄호는 $2\pi i - 2\pi i = 0$이다. $r_2 < |w - a|$이면 $r_1 < |w - a|$이기도 하므로 괄호는 $0 - 0 = 0$이다. 어느 경우든 $2\pi i\, I_f(w) = 0$이므로 $I_f(w) = 0$이다.

**3의 증명.** 원환 (3)에 의해 $U = \operatorname{ann}(a; 0, R) = B(a, R) - \{a\}$이고 $U \subseteq G - \{a\}$이다. 원환 (2)에 의해 $U$는 열린집합이므로 미분 (4)의 (i)에 의해 $g = f|_U$는 정칙함수이다. $0 < r_1 < |w - a| < r_2 < R$이므로 $w \in U$이고, (1)을 $g$와 $R_1 = 0$, $R_2 = R$에 쓰면 $g$에 대한 공식을 얻는다. $g(w) = f(w)$이고, 두 원 경로의 상의 점 $z$에서 $g(z)/(z - w) = f(z)/(z - w)$이므로 적분 (1)에 의해 두 적분은 $f$에 대한 것과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[상수함수 1 로 본 세 경우]
$U = \operatorname{ann}(0; 1, 3)$ 위의 상수함수 $f(z) = 1$과 $r_1 = 3/2$, $r_2 = 5/2$를 봅시다. $w = 2$이면 $3/2 < |w| < 5/2$이고, 원 경로 위의 적분의 (3), (4)에 의해 $I_f(2) = (2\pi i)^{-1}(2\pi i - 0) = 1 = f(2)$입니다. $w = 6/5$이면 $w \in U$이고 $|w| < 3/2$이며 $I_f(6/5) = (2\pi i)^{-1}(2\pi i - 2\pi i) = 0$입니다. $w = 14/5$이면 $w \in U$이고 $5/2 < |w|$이며 $I_f(14/5) = (2\pi i)^{-1}(0 - 0) = 0$입니다.
:::

:::counterexample[바깥 원 하나만으로는 값이 나오지 않는다]
$U = \operatorname{ann}(0; 1, 3)$ 위의 $f(z) = 1/z$, $w = 2$, 바깥 원 $\gamma_{0,5/2}$를 봅시다. $z \ne 0$, $z \ne 2$에서
$$
\frac{f(z)}{z - w} = \frac{1}{z(z - 2)} = \frac{1}{2}\Bigl(\frac{1}{z - 2} - \frac{1}{z}\Bigr)
$$
이므로 [[path-integral|경로 적분]]의 (1)과 원 경로 위의 적분의 (3)에 의해 $\int_{\gamma_{0,5/2}} f(z)/(z - 2)\,dz = \frac{1}{2}(2\pi i - 2\pi i) = 0$입니다. $f(2) = 1/2$이므로 원판의 코시 적분 공식처럼 바깥 원 하나만 쓰면 틀립니다. 안쪽 원 $\gamma_{0,3/2}$에서는 $2$가 원의 바깥쪽에 있으므로 같은 계산으로 $\int_{\gamma_{0,3/2}} f(z)/(z - 2)\,dz = \frac{1}{2}(0 - 2\pi i) = -\pi i$이고, $I_f(2) = (2\pi i)^{-1}(0 - (-\pi i)) = 1/2$로 (1)과 맞습니다.
:::

## 확인 질문

:::check[R₁ = 0 이고 f 가 중심 a 에서도 정칙인 함수의 제한이면, (1)의 안쪽 원 위의 적분은 무엇인가?]
$f$가 $B(a, R_2)$ 위의 정칙함수 $F$의 제한이라 합시다. $r_1 < |w - a|$이므로 $\rho = |w - a|$로 두면 $z$에서의 값이 $F(z)/(z - w)$인 함수는 $B(a, \rho)$ 위의 정칙함수이고, $\gamma_{a,r_1}$의 상은 $B(a, \rho)$ 안에 있습니다. [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)에 의해 안쪽 원 위의 적분은 $0$이고, (1)은 원판의 코시 적분 공식으로 돌아갑니다.
:::

:::check[w 가 r₁ 과 r₂ 가운데 하나와 같은 거리에 있으면 왜 I_f(w) 를 정하지 않는가?]
그때 $w$는 그 원 경로의 상 위에 있어 $f(z)/(z - w)$가 상의 한 점 $w$에서 정의되지 않습니다. 그 원 위의 경로 적분은 상 위에서 연속인 함수에 대해서만 정의되어 있습니다.
:::
