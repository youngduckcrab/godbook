---
title: 길이와 넓이의 어림
title_en: Length–Area Estimate
aliases: [길이–넓이 어림, 길이와 넓이의 원리, 짧은 단면 보조정리, length-area estimate, length-area principle, length-area trick, short crosscut lemma]
kind: lemma
field: complex-analysis
msc: ["30C35", "30C20"]
level: undergrad
summary: 띠에서 유계인 집합으로 가는 단사인 정칙함수는 어떤 세로 선분을 짧은 곡선으로 옮긴다. 상의 넓이가 정해져 있어 모든 세로 선분의 상이 길 수는 없기 때문이다. 상의 길이가 유한한 세로 선분에서는 함수가 양 끝에서 극한을 갖는다. 이 어림을 원판의 경계점 가까이로 옮기는 쌍정칙 함수도 정한다.
requires: [elementary-biholomorphic-maps, cayley-transform, biholomorphic-function, injective-surjective-bijective, complex-derivative, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, unit-circle-parametrization, definition-of-pi, riemann-integral, area-of-a-holomorphic-image, plane-and-complex-plane, jordan-measurable-set, integral-over-a-jordan-measurable-set, riemann-integral-on-a-box-in-low-dimensions, fubini-theorem-on-a-rectangle, continuity-of-parameter-integral, holomorphic-derivatives-and-cauchy-estimates, continuity-of-complex-operations, compact-subsets-of-complex-plane, monotonicity-of-the-integral, linearity-of-the-integral, additivity-of-the-integral, extreme-value-theorem-for-compact-spaces, closed-subset-of-compact, closed-interval-is-compact, cantor-intersection-theorem, primitive-and-path-integral, fundamental-theorem-for-complex-valued-functions, properties-of-integral-of-complex-valued-function, oriented-integral, limits-of-monotone-functions, cauchy-criterion-for-limits-of-functions, one-sided-limit, addition-law-of-complex-exponential]
proof: full
sources:
  - ref: mcnicholl-effective-caratheodory
    loc: "4. Proof of the main theorem, Theorem 4.1 의 증명 가운데 'Length-Area Trick', p.7–8"
    checked: original
    note: "출처는 단순 닫힌 곡선의 안쪽에서 단위 원판으로 가는 등각사상 φ 에 대하여, 곡선의 점을 중심으로 하고 반지름이 r 와 R 사이인 원의 호마다 |φ′| 의 적분이 m 이상이면 m² ≤ (2π)²/(log R − log r) 라는 것을 슈바르츠 부등식과 넓이의 적분으로 보인다. 이 항목의 (1)은 같은 발상을 원판 쪽에서 쓴다. 반지름의 로그가 이 항목의 띠의 가로 좌표에 해당한다. 출처는 부등식이 어긋나는 반지름이 하나 있다는 것까지 쓰고, 이 항목은 모든 η 에 통하는 가로 좌표 전체의 집합과 그 가장 작은 수를 정하며 상수가 다르다. 출처는 상의 넓이가 |φ′|² 의 적분이라는 것을 'Lusin Area Integral' 이라는 이름으로 Greene–Krantz 의 책에서 인용한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
띠 $\operatorname{Strip}(0, \pi) = \{z \in \mathbb{C} : 0 < \operatorname{Im} z < \pi\}$는 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]], 단위 원판 $\mathbb{D}$와 쌍정칙 함수는 [[biholomorphic-function|쌍정칙 함수]], 단사는 [[injective-surjective-bijective|단사, 전사, 전단사]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]]의 것이다. 복소수와 $i$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 닫힌 공 $C(b, R)$과 열린 공 $B(b, R)$은 [[complex-plane-as-metric-space|복소평면의 거리]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]], 원주율은 [[definition-of-pi|원주율]], 실함수의 적분은 [[riemann-integral|리만 적분]], $\operatorname{Cay}(z) = (z - i)/(z + i)$는 [[cayley-transform|케일리 변환]]의 것이다.

(1)과 (2)에서 $h : \operatorname{Strip}(0, \pi) \to \mathbb{C}$는 단사인 정칙함수이다. 실수 $u$와 $0 < \eta < \pi/2$인 실수 $\eta$에 대하여
$$
\ell_\eta(u) = \int_\eta^{\pi - \eta} |h'(u + i\theta)|\,d\theta
$$
로 둔다. 이 이름은 이 항목과 이것을 인용하는 곳에서만 쓴다.

1. (**짧은 세로 선분**) $b$가 복소수이고 $R > 0$이며 $h$의 값이 모두 $C(b, R)$에 든다고 하자. $a < a'$인 실수 $a$, $a'$에 대하여, $0 < \eta < \pi/2$인 모든 $\eta$에서
   $$
   \ell_\eta(u) \le \frac{\pi R}{\sqrt{a' - a}}
   $$
   인 $u \in [a, a']$이 있다. 이런 $u$ 전체의 집합은 공집합이 아닌 $\mathbb{R}$의 콤팩트 부분집합이고, 따라서 그 가운데 가장 작은 수가 있다.
2. (**양 끝의 극한**) $u$와 $M$이 실수이고 $0 < \eta < \pi/2$인 모든 $\eta$에서 $\ell_\eta(u) \le M$이라 하자. 그러면 다음을 만족하는 복소수 $p$와 $q$가 하나씩 있다. 모든 실수 $\varepsilon > 0$에 대하여 $0 < \delta < \pi$인 실수 $\delta$가 있어, $0 < \theta < \delta$인 모든 실수 $\theta$에서
   $$
   \begin{gathered}
   |h(u + i\theta) - p| < \varepsilon, \\
   |h(u + i(\pi - \theta)) - q| < \varepsilon
   \end{gathered}
   $$
   이다. $p$를 $u$에서의 **아래쪽 끝 극한**, $q$를 **위쪽 끝 극한**이라 한다. 집합
   $$
   \{h(u + i\theta) : 0 < \theta < \pi\} \cup \{p, q\}
   $$
   의 어느 두 점 사이의 거리도 $M$ 이하이다.
3. (**원판의 경계점 가까이로 옮기기**) $\zeta \in \mathbb{T}$라 하고, $s \in \operatorname{Strip}(0, \pi)$에서의 값이
   $$
   \begin{aligned}
   E_\zeta(s) &= -\zeta\operatorname{Cay}(\exp(s)) \\
   &= \zeta\,\frac{i - \exp(s)}{i + \exp(s)}
   \end{aligned}
   $$
   인 함수를 $E_\zeta$로 쓴다. 이 이름도 이 항목과 이것을 인용하는 곳에서만 쓴다.
   - (i) $E_\zeta$는 $\operatorname{Strip}(0, \pi)$에서 $\mathbb{D}$로의 쌍정칙 함수를 주고 $E_\zeta(\pi i/2) = 0$이다.
   - (ii) $u = \operatorname{Re} s$로 두면
     $$
     \begin{aligned}
     \frac{2\exp(u)}{1 + \exp(u)} &\le |E_\zeta(s) - \zeta| \\
     &< 2\exp(u)
     \end{aligned}
     $$
     이다. 따라서 $u_0$이 실수이고 $z \in \mathbb{D}$가 $|z - \zeta| < \dfrac{2\exp(u_0)}{1 + \exp(u_0)}$을 만족하면 $z = E_\zeta(s)$인 $s \in \operatorname{Strip}(0, \pi)$에서 $\operatorname{Re} s < u_0$이다.
   - (iii) 모든 실수 $u$에서 $\zeta_- = -\zeta\operatorname{Cay}(\exp(u))$와 $\zeta_+ = -\zeta\operatorname{Cay}(-\exp(u))$는 $\mathbb{T}$의 점이다. 모든 실수 $\varepsilon > 0$에 대하여 $0 < \delta < \pi$인 실수 $\delta$가 있어, $0 < \theta < \delta$이면 $|E_\zeta(u + i\theta) - \zeta_-| < \varepsilon$이고 $|E_\zeta(u + i(\pi - \theta)) - \zeta_+| < \varepsilon$이다.
:::

:::english
In (1) and (2) let $h : \operatorname{Strip}(0, \pi) \to \mathbb{C}$ be an injective holomorphic function, where $\operatorname{Strip}(0, \pi) = \{z : 0 < \operatorname{Im} z < \pi\}$. For real $u$ and $0 < \eta < \pi/2$ put $\ell_\eta(u) = \int_\eta^{\pi - \eta} |h'(u + i\theta)|\,d\theta$.

1. (Short vertical segments) Suppose all values of $h$ lie in $C(b, R)$, where $b \in \mathbb{C}$ and $R > 0$, and let $a < a'$ be real. There is $u \in [a, a']$ with $\ell_\eta(u) \le \pi R/\sqrt{a' - a}$ for every $\eta$ with $0 < \eta < \pi/2$. The set of all such $u$ is a nonempty compact subset of $\mathbb{R}$, so it has a least element.
2. (Limits at the two ends) Let $u$, $M$ be real numbers with $\ell_\eta(u) \le M$ for every $\eta$ with $0 < \eta < \pi/2$. Then there are unique complex numbers $p$, $q$ such that for every $\varepsilon > 0$ there is $\delta$ with $0 < \delta < \pi$ such that $|h(u + i\theta) - p| < \varepsilon$ and $|h(u + i(\pi - \theta)) - q| < \varepsilon$ whenever $0 < \theta < \delta$. We call $p$ the lower end limit and $q$ the upper end limit at $u$. Any two points of $\{h(u + i\theta) : 0 < \theta < \pi\} \cup \{p, q\}$ are at distance at most $M$.
3. (Moving to a boundary point of the disc) Let $\zeta \in \mathbb{T}$ and $E_\zeta(s) = -\zeta\operatorname{Cay}(\exp(s)) = \zeta\,\dfrac{i - \exp(s)}{i + \exp(s)}$ for $s \in \operatorname{Strip}(0, \pi)$.
   - (i) $E_\zeta$ is a biholomorphic function from $\operatorname{Strip}(0, \pi)$ to $\mathbb{D}$, and $E_\zeta(\pi i/2) = 0$.
   - (ii) With $u = \operatorname{Re} s$ we have $\dfrac{2\exp(u)}{1 + \exp(u)} \le |E_\zeta(s) - \zeta| < 2\exp(u)$. Hence if $u_0$ is real and $z \in \mathbb{D}$ satisfies $|z - \zeta| < \dfrac{2\exp(u_0)}{1 + \exp(u_0)}$, then $\operatorname{Re} s < u_0$ for the point $s$ of the strip with $z = E_\zeta(s)$.
   - (iii) For every real $u$ the numbers $\zeta_- = -\zeta\operatorname{Cay}(\exp(u))$ and $\zeta_+ = -\zeta\operatorname{Cay}(-\exp(u))$ lie in $\mathbb{T}$, and for every $\varepsilon > 0$ there is $\delta$ with $0 < \delta < \pi$ such that $|E_\zeta(u + i\theta) - \zeta_-| < \varepsilon$ and $|E_\zeta(u + i(\pi - \theta)) - \zeta_+| < \varepsilon$ whenever $0 < \theta < \delta$.
:::

## 직관

띠를 가로로 길게 잘라 낸 직사각형을 $h$로 옮기면, 아무리 길게 잘라도 상은 반지름이 $R$인 원판 안에 겹치지 않고 들어갑니다. 그래서 상의 넓이는 $\pi R^2$을 넘지 못합니다. 만일 직사각형의 세로 선분이 모두 긴 곡선으로 옮겨진다면 상의 넓이도 직사각형의 가로 길이만큼 커져야 합니다. 그러니 가로로 충분히 긴 직사각형에는 짧은 곡선으로 옮겨지는 세로 선분이 있어야 합니다. "길이가 길면 넓이도 크다"를 식으로 쓰는 데에는 $2xy \le x^2 + y^2$ 하나면 됩니다.

세로 선분은 띠의 양쪽 가장자리에 닿지 않습니다. 함수 $h$는 가장자리에서 정의되어 있지 않으므로 양 끝에서 무슨 일이 일어나는지는 따로 물어야 합니다. (2)는 상의 길이가 유한하면 끝이 한 점으로 모인다고 말합니다.

(3)의 $E_\zeta$는 띠를 원판으로 옮기면서 왼쪽 먼 곳을 $\zeta$ 가까이로 보냅니다. 실수부가 $u$인 세로 선분은 $\zeta$ 둘레를 가로지르는 원호가 되고, $u$가 작아질수록 $\zeta$에 가까워집니다. 그래서 (1)은 원판에서 유계인 집합으로 가는 단사 정칙함수가 $\zeta$ 둘레의 어떤 원호를 짧은 곡선으로 옮긴다는 말이 됩니다.

## 증명

:::idea
$\ell_\eta(u)^2$을 $u$에 대해 적분하면 넓이로 눌립니다. $\eta$를 하나 정하면 부등식을 만족하는 $u$ 전체는 공집합이 아닌 콤팩트 집합이고, $\eta$를 줄이면 이 집합이 줄어듭니다. 칸토어 교집합 정리가 모든 $\eta$에 통하는 $u$를 줍니다. $u$를 $\eta$마다 고르지 않습니다.
:::

:::hint
$\ell_\eta(u)^2 \le \pi\int_\eta^{\pi - \eta} |h'(u + i\theta)|^2\,d\theta$를 보일 수 있습니까?
:::

:::hint
오른쪽을 $u$에 대해 $a$에서 $a'$까지 적분한 것은 어떤 집합의 넓이입니까?
:::

:::hint
$\eta$를 $\eta'$으로 줄이면 $\ell_\eta(u)$는 어떻게 변합니까? 모든 $\eta$에서 부등식이 성립하는 $u$ 하나를 어떻게 얻습니까?
:::

:::proof
복소수 $u + i\theta$는 순서쌍 $(u, \theta)$이다. $h'$은 연속이므로([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)) $(u, \theta)$에서의 값이 $|h'(u + i\theta)|$인 함수와 그 제곱은 띠에 포함되는 닫힌 직사각형 위에서 연속이다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3), [[complex-plane-as-metric-space|복소평면의 거리]]의 (2)).

**(1).** $m = \pi R/\sqrt{a' - a}$라 하자.

**넓이로 누르기.** $0 < \eta < \pi/2$라 하고 $c = \pi - 2\eta$,
$$
\begin{aligned}
S_\eta &= \{u + i\theta : a \le u \le a', \\
&\qquad\quad \eta \le \theta \le \pi - \eta\}, \\
I_\eta(u) &= \int_\eta^{\pi - \eta} |h'(u + i\theta)|^2\,d\theta
\end{aligned}
$$
로 두자. $S_\eta$는 띠에 포함되고 닫혀 있고 유계이므로 [[compact-subsets-of-complex-plane|콤팩트]]이다. $\varpi^{-1}(S_\eta)$는 $\mathbb{R}^2$의 비퇴화 닫힌 상자이므로([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (1), [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (2)의 (i)) 조르당 가측이고([[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)) $S_\eta$의 넓이가 있다. [[area-of-a-holomorphic-image|단사인 정칙함수의 상의 넓이]]의 (2)에 의해 $h(S_\eta)$의 넓이가 있고
$$
\mathsf{a}(h(S_\eta)) = \int_{\varpi^{-1}(S_\eta)} |h'(\varpi(x))|^2\,dx
$$
이다. 오른쪽은 상자 위의 적분이고([[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (2)), 직사각형 $[a, a'] \times [\eta, \pi - \eta]$ 위의 적분과 같으며([[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (2)의 (iv)), [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)에 의해 $\int_a^{a'} I_\eta(u)\,du$이다. $h(S_\eta) \subseteq C(b, R)$이므로 단사인 정칙함수의 상의 넓이의 (1)의 (i)과 (ii)에 의해
$$
\int_a^{a'} I_\eta(u)\,du \le \pi R^2
$$
이다.

**길이와 넓이의 부등식.** $u \in [a, a']$이고 $\ell = \ell_\eta(u)$라 하자. $\eta \le \theta \le \pi - \eta$인 모든 $\theta$에서
$$
\begin{aligned}
&2 \cdot \frac{\ell}{c}\,|h'(u + i\theta)| \\
&\quad \le \frac{\ell^2}{c^2} + |h'(u + i\theta)|^2
\end{aligned}
$$
이다. 두 변을 $\theta$에 대해 적분하면([[monotonicity-of-the-integral|적분의 단조성]]의 (3), [[linearity-of-the-integral|적분의 선형성]]의 (4)) $2\ell^2/c \le \ell^2/c + I_\eta(u)$이므로
$$
\ell_\eta(u)^2 \le c\,I_\eta(u) \le \pi I_\eta(u)
$$
이다.

**한 $\eta$에서.** $\ell_\eta$는 $[a, a']$에서 연속이다([[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (4)). $K_\eta = \{u \in [a, a'] : \ell_\eta(u) \le m\}$으로 두자. $K_\eta = \emptyset$이라 하면 $[a, a']$의 모든 $u$에서 $\ell_\eta(u)^2 > m^2$이고, $\ell_\eta^2$은 최솟값 $m_1$을 가지므로([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (3)) $m_1 > m^2$이다. 그러면
$$
\begin{aligned}
\pi^2 R^2 &= m^2(a' - a) < m_1(a' - a) \\
&\le \int_a^{a'} \ell_\eta(u)^2\,du \\
&\le \pi\int_a^{a'} I_\eta(u)\,du \le \pi^2 R^2
\end{aligned}
$$
이 되어 모순이다. 따라서 $K_\eta$는 공집합이 아니다. $\ell_\eta$가 연속이므로 $K_\eta$는 $[a, a']$의 닫힌집합이고, $[a, a']$이 [[closed-interval-is-compact|콤팩트]]이므로 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)).

**모든 $\eta$에서.** $0 < \eta' \le \eta < \pi/2$이면 $|h'|$이 $0$ 이상이므로 $\ell_\eta(u) \le \ell_{\eta'}(u)$이고([[additivity-of-the-integral|적분의 구간 덧셈]]의 (1), 적분의 단조성의 (4)), 따라서 $K_{\eta'} \subseteq K_\eta$이다. 자연수 $n$에 대하여 $\eta_n = \pi/(2(n + 1))$로 두면 $0 < \eta_n < \pi/2$이고, $(K_{\eta_n})$은 공집합이 아닌 콤팩트 집합의 감소하는 수열이다. [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (3)에 의해 그 교집합 $K$는 공집합이 아니다. $0 < \eta < \pi/2$이면 $\eta_n \le \eta$인 $n$이 있으므로 $K \subseteq K_{\eta_n} \subseteq K_\eta$이다. 따라서 $K$는 진술의 조건을 만족하는 $u \in [a, a']$ 전체의 집합이다. $K$는 닫힌집합의 교집합이므로 $[a, a']$의 닫힌집합이고, 콤팩트이다. $u$에서의 값이 $u$인 함수가 $K$에서 최솟값을 가지므로(콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값의 (2)) $K$에는 가장 작은 수가 있다.

**(2).** $0 < \theta < \pi$인 $\theta$에서 $g(\theta) = h(u + i\theta)$로 두자. [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)에 의해 $g$는 연속미분가능하고 $g'(\theta) = i\,h'(u + i\theta)$이다. $0 < \alpha < \beta < \pi$이면 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)과 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3)에 의해
$$
|g(\beta) - g(\alpha)| \le \int_\alpha^\beta |h'(u + it)|\,dt
$$
이다. $0 < \eta < \pi/2$, $\eta \le \alpha$, $\beta \le \pi - \eta$인 $\eta$를 잡으면 오른쪽은 $\ell_\eta(u) \le M$ 이하이다. 따라서 $g$의 어느 두 값 사이의 거리도 $M$ 이하이다.

$0 < \theta < \pi$에서 $\sigma(\theta) = \int_{\pi/2}^\theta |h'(u + it)|\,dt$로 두자([[oriented-integral|방향 있는 적분]]). $\sigma$는 단조증가이고, 같은 까닭으로 $|\sigma(\theta)| \le M$이며, $0 < \alpha < \beta < \pi$이면
$$
|g(\beta) - g(\alpha)| \le \sigma(\beta) - \sigma(\alpha)
$$
이다. $\sigma$는 유계이므로 $0$에서 오른쪽에서, $\pi$에서 왼쪽에서 수렴한다([[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (1)의 (i), (2)의 (i)). [[cauchy-criterion-for-limits-of-functions|함수의 극한에 대한 코시 판정법]]의 (2)에 의해 $\sigma$는 $0^+$와 $\pi^-$에서 코시 조건을 만족하고, 위의 부등식에 의해 $\operatorname{Re} g$와 $\operatorname{Im} g$도 그렇다. 같은 판정법에 의해 두 함수는 $0^+$와 $\pi^-$에서 수렴한다. 두 극한을 실수부와 허수부로 하는 복소수를 각각 $p$, $q$라 하면 진술의 부등식이 성립한다. 유일한 것은 한쪽 극한의 유일성에서 나온다([[one-sided-limit|한쪽 극한]]의 (3)).

끝으로 $x$, $y$가 $\{g(\theta) : 0 < \theta < \pi\} \cup \{p, q\}$의 두 점이라 하자. 모든 $\varepsilon > 0$에 대하여 $|x - g(\alpha)| < \varepsilon$이고 $|y - g(\beta)| < \varepsilon$인 $\alpha$, $\beta \in (0, \pi)$가 있으므로 $|x - y| < M + 2\varepsilon$이다. 따라서 $|x - y| \le M$이다.

**(3).** (i) $\exp$는 $\operatorname{Strip}(0, \pi)$에서 상반평면으로의 쌍정칙 함수를 주고([[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (2)), $\operatorname{Cay}$는 상반평면에서 $\mathbb{D}$로의 쌍정칙 함수를 준다([[cayley-transform|케일리 변환]]의 (3)). $|{-\zeta}| = 1$이므로 $-\zeta$를 곱하는 함수는 $\mathbb{D}$에서 $\mathbb{D}$로의 쌍정칙 함수이다. 합성도 쌍정칙 함수이다([[biholomorphic-function|쌍정칙 함수]]의 (2)). $\exp(\pi i/2) = i$이고 $\operatorname{Cay}(i) = 0$이므로 $E_\zeta(\pi i/2) = 0$이다.

(ii) $w = \exp(s)$, $t = \exp(u)$로 두면 $|w| = t$이고([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)) $\operatorname{Im} w > 0$이다.
$$
\begin{aligned}
E_\zeta(s) - \zeta &= \zeta\,\frac{(i - w) - (i + w)}{i + w} \\
&= \frac{-2\zeta w}{w + i}
\end{aligned}
$$
이므로 $|E_\zeta(s) - \zeta| = 2t/|w + i|$이다. $|w + i| \le 1 + t$이고, $|w + i|^2 = t^2 + 2\operatorname{Im} w + 1 > 1$이므로 부등식이 성립한다. 뒤의 문장: $x > 0$에서 $2x/(1 + x) = 2 - 2/(1 + x)$는 순증가이다. $\operatorname{Re} s \ge u_0$이면 $|E_\zeta(s) - \zeta| \ge 2\exp(u_0)/(1 + \exp(u_0))$이므로 가정과 어긋난다.

(iii) $\exp(u)$와 $-\exp(u)$는 실수이므로 $\operatorname{Cay}$의 두 값의 절댓값은 $1$이다(케일리 변환의 (2)). $-\zeta\operatorname{Cay}(\exp(s))$는 $\exp(s) \ne -i$인 $s$ 전체의 집합에서 연속이고, $u$와 $u + i\pi$에서 $\exp$의 값은 $\exp(u)$와 $-\exp(u)$이므로 이 두 점은 그 집합에 든다. 두 점에서의 연속이 결론이다.
:::

## 예시와 반례

:::example[$h = E_1$일 때의 길이]
$h = E_1$이면 값이 $C(0, 1)$에 들고 $|h'(u + i\theta)| = \dfrac{2t}{1 + 2t\sin\theta + t^2}$입니다($t = \exp(u)$). $u = 0$이면 상은 $\{yi : -1 < y < 1\}$이고, 양 끝의 극한은 $i$와 $-i$입니다. 길이를 적분하면 $\int_0^\pi \dfrac{d\theta}{1 + \sin\theta} = 2$이고 두 끝점 사이의 거리와 같습니다. 일반적으로 $\sin\theta \ge 0$이므로 $\ell_\eta(u) \le \dfrac{2\pi t}{1 + t^2} < 2\pi\exp(u)$이고, $u$가 작아지면 (1)이 말하는 것보다 훨씬 빨리 짧아집니다. (1)의 상한은 모든 $h$에 한꺼번에 통하는 값입니다.
:::

:::counterexample[단사가 아닌 유계 함수]
$h(s) = \exp(is)$는 띠에서 정칙이고 $|h(u + i\theta)| = \exp(-\theta) < 1$이므로 값이 $C(0, 1)$에 듭니다. 그러나 $h(s + 2\pi) = h(s)$이므로 단사가 아닙니다. 모든 $u$에서 $\ell_\eta(u) = \exp(-\eta) - \exp(-(\pi - \eta))$이고, $\eta$를 $0$에 가깝게 잡으면 $1 - \exp(-\pi) > 0.95$에 얼마든지 가까워집니다. $a = 0$, $a' = 16$이면 (1)의 상한은 $\pi/4 < 0.8$이므로 (1)의 결론을 만족하는 $u$가 없습니다. 이 함수의 상은 넓이가 정해진 원환인데, 띠가 그것을 끝없이 거듭 덮기 때문입니다.
:::

:::counterexample[유계가 아닌 단사 함수]
$h(s) = \exp(s)$는 띠에서 단사이고 $\ell_\eta(u) = (\pi - 2\eta)\exp(u)$입니다. $R > 0$이 무엇이든 $\exp(a) > R$인 $a$와 $a' = a + 1$을 잡으면 $[a, a']$의 모든 $u$에서 $\pi\exp(u) > \pi R$이므로, 작은 $\eta$에서 $\ell_\eta(u) \le \pi R$이 성립하지 않습니다. 값이 어떤 원판 안에 든다는 가정이 필요합니다.
:::

## 확인 질문

:::check[$\eta$마다 부등식을 만족하는 $u$가 있다는 것만으로는 왜 모자라는가?]
(2)를 쓰려면 $u$ 하나를 정해 두고 $\eta$를 $0$에 가깝게 보내야 합니다. $\eta$마다 다른 $u$가 나오면 어느 세로 선분의 상도 길이가 유한하다고 말할 수 없습니다. 칸토어 교집합 정리가 모든 $\eta$에 통하는 $u$를 주고, 가장 작은 것으로 정하면 $u$를 고르는 규칙도 생깁니다.
:::

:::check[(2)에서 $p = q$일 수 있는가?]
있습니다. $h(s) = \exp(2s)$는 띠에서 단사입니다. $\exp(2s) = \exp(2s')$이면 $s - s'$이 $\pi i$의 정수배인데, 띠의 두 점의 허수부의 차는 절댓값이 $\pi$보다 작기 때문입니다. $u$를 정하면 $\theta$가 $0$으로 갈 때와 $\pi$로 갈 때 $h(u + i\theta)$는 모두 $\exp(2u)$로 갑니다. 이때 상은 원에서 한 점을 뺀 것이고 길이는 $2\pi\exp(2u)$입니다.
:::
