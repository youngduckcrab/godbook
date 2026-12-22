---
title: 뉴먼의 경로
title_en: Newman's Contour
aliases: [뉴먼의 경로열, Newman contour, 뉴먼의 윤곽선]
kind: lemma
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "원 |z| = R 의 오른쪽 반원을 −iR 에서 iR 까지 돌고, 왼쪽으로 δ 만큼 나간 세 선분을 따라 −iR 로 돌아오는 닫힌 경로열을 정한다. 닫힌 오른쪽 반평면을 품는 열린집합 U 에 대하여, δ 가 충분히 작으면 이 경로열이 U 안의 별 모양 열린집합에 들고 0 을 지나지 않으며, 그 위에서 1/z 의 적분이 2πi 임을 증명한다."
requires: [circular-arc-path, path-in-the-complex-plane, path-integral, length-of-path-and-ml-inequality, primitive-and-path-integral, principal-logarithm, star-shaped-open-set, lebesgue-number-lemma, compact-subsets-of-complex-plane, continuity-of-complex-operations, complex-plane-as-metric-space, open-set-in-metric-space, complex-derivative-rules, addition-law-of-complex-exponential, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, natural-logarithm, integral-of-complex-valued-function, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, absolute-value]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "10절 Newman's Tauberian Theorem, Step 3 과 Figure 3 (p.17), Step 6a (pp.18–19)와 Figure 4 (p.19)"
    checked: original
    note: "출처의 경로 C_R 은 원 |z| = R 과 수직선 Re z = −δ_R 로 만든 것이어서, 원호가 허수축을 지나 왼쪽으로 조금 더 간 뒤 수직선과 만난다. 이 항목은 원호를 ±iR 에서 끝내고 수평 선분 둘과 수직 선분 하나로 잇는다. 그러면 원호의 각이 δ 에 따라 변하지 않는다. 출처는 δ_R 이 있다는 것을 선분 [−iR, iR] 이 콤팩트여서 유한 개의 열린 원판으로 덮인다는 것으로 설명하고(Figure 3), 이 항목은 르베그 수 보조정리를 쓴다. (4)의 두 반원은 출처가 Step 6a 에서 g_T 의 적분을 옮긴 원 전체이다. 출처는 Step 4 에서 C_R 에 코시 적분 공식을 쓰고, 이 항목은 그 자리에 쓸 1/z 의 적분을 (4)에서 직접 계산한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
선분 경로 $\sigma_{z,w}$, 경로열과 닫힌 경로열과 그 상은 [[path-in-the-complex-plane|경로]], 원호 경로 $\gamma_{a,r}^{[\alpha,\beta]}$는 [[circular-arc-path|원호 경로]], 경로열의 경로 적분은 [[path-integral|경로 적분]], 경로의 길이 $\ell$은 [[length-of-path-and-ml-inequality|경로의 길이와 적분의 어림]]의 것이다. "$0$에 대해 별 모양"은 [[star-shaped-open-set|별 모양 열린집합]], 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다($d$는 [[complex-plane-as-metric-space|복소평면의 거리]]). 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. $\min$은 [[absolute-value]]의 것이다.

아래에서 $R$, $\delta$, $\eta$는 양의 실수이다.

**뉴먼의 경로열.**
$$
\begin{aligned}
\mathcal{C}_R^{+} &= \gamma_{0,R}^{[-\pi/2,\,\pi/2]}, \\
\mathcal{C}_R^{-} &= \gamma_{0,R}^{[\pi/2,\,3\pi/2]}, \\
\mathcal{S}_{R,\delta} &= \bigl(\sigma_{iR,\,-\delta+iR},\ \sigma_{-\delta+iR,\,-\delta-iR}, \\
&\qquad \sigma_{-\delta-iR,\,-iR}\bigr)
\end{aligned}
$$
로 두고, $\mathcal{C}_R^{+}$ 다음에 $\mathcal{S}_{R,\delta}$의 세 선분 경로를 차례로 놓은 것을 $\mathcal{N}_{R,\delta}$라 하고 **뉴먼의 경로열**이라 부른다. 또
$$
\begin{aligned}
D_{R,\eta} = \{z \in \mathbb{C} :\ &|z| < R + 1, \\
&-\eta < \operatorname{Re} z\}
\end{aligned}
$$
로 둔다. 이 이름과 기호들은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

다음이 성립한다.

1. (**경로와 상**) $\mathcal{C}_R^{+}$는 $-iR$에서 $iR$로, $\mathcal{S}_{R,\delta}$는 $iR$에서 $-iR$로, $\mathcal{C}_R^{-}$는 $iR$에서 $-iR$로 간다. 따라서 $\mathcal{N}_{R,\delta}$와 $(\mathcal{C}_R^{+}, \mathcal{C}_R^{-})$는 닫힌 경로열이다. 상의 점 $z$에 대하여 다음이 성립한다.
   - (i) $\mathcal{C}_R^{+}$의 상에서는 $|z| = R$이고 $\operatorname{Re} z \ge 0$이며, $\mathcal{C}_R^{-}$의 상에서는 $|z| = R$이고 $\operatorname{Re} z \le 0$이다.
   - (ii) $\mathcal{S}_{R,\delta}$의 상에서는 $-\delta \le \operatorname{Re} z \le 0$, $z \ne 0$, $|z| \le R + \delta$이다.
   - (iii) $\ell(\mathcal{C}_R^{+}) = \ell(\mathcal{C}_R^{-}) = \pi R$이다.
2. (**별 모양 열린집합 $D_{R,\eta}$**) $D_{R,\eta}$는 $0$에 대해 별 모양인 열린집합이다. $\delta < \min\{\eta, 1\}$이면 $\mathcal{N}_{R,\delta}$의 상은 $D_{R,\eta} - \{0\}$의 부분집합이다.
3. (**반평면을 품는 열린집합 안에 넣기**) $U \subseteq \mathbb{C}$가 열린집합이고 $\operatorname{Re} z \ge 0$인 모든 복소수 $z$가 $U$의 원소이면, 모든 양의 실수 $R$에 대하여 $D_{R,\eta} \subseteq U$인 양의 실수 $\eta$가 있다.
4. (**$1/z$의 적분**)
   $$
   \begin{gathered}
   \int_{\mathcal{C}_R^{+}} \frac{1}{z}\,dz = \int_{\mathcal{C}_R^{-}} \frac{1}{z}\,dz = \pi i, \\
   \int_{\mathcal{S}_{R,\delta}} \frac{1}{z}\,dz = \pi i, \\
   \int_{\mathcal{N}_{R,\delta}} \frac{1}{z}\,dz = 2\pi i, \\
   \int_{(\mathcal{C}_R^{+},\,\mathcal{C}_R^{-})} \frac{1}{z}\,dz = 2\pi i
   \end{gathered}
   $$
   이다.
:::

:::english
Segment paths $\sigma_{z,w}$, path chains, closed path chains and their images are those of the entry on paths; circular arc paths $\gamma_{a,r}^{[\alpha,\beta]}$ are those of the entry on circular arc paths; path integrals over path chains are those of the entry on path integrals; and the length $\ell$ of a path is that of the entry on the length of a path and the ML inequality. "Star-shaped with respect to $0$" is that of the entry on star-shaped open sets, and open sets are those in $(\mathbb{C}, d)$ in the sense of the entry on open sets in a metric space, where $d$ is the metric of the entry on the complex plane as a metric space. Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$ and the convention for writing real numbers in place of complex numbers are those of the entry on the field of complex numbers; absolute values are those of the entry on the modulus of a complex number; $\pi$ is that of the entry on the definition of pi; and $\min$ is that of the entry on absolute values.

Below, $R$, $\delta$ and $\eta$ are positive real numbers.

**Newman's path chain.** Put
$$
\begin{aligned}
\mathcal{C}_R^{+} &= \gamma_{0,R}^{[-\pi/2,\,\pi/2]}, \\
\mathcal{C}_R^{-} &= \gamma_{0,R}^{[\pi/2,\,3\pi/2]}, \\
\mathcal{S}_{R,\delta} &= \bigl(\sigma_{iR,\,-\delta+iR},\ \sigma_{-\delta+iR,\,-\delta-iR}, \\
&\qquad \sigma_{-\delta-iR,\,-iR}\bigr),
\end{aligned}
$$
and let $\mathcal{N}_{R,\delta}$, called **Newman's path chain**, consist of $\mathcal{C}_R^{+}$ followed by the three segment paths of $\mathcal{S}_{R,\delta}$ in order. Also put
$$
\begin{aligned}
D_{R,\eta} = \{z \in \mathbb{C} :\ &|z| < R + 1, \\
&-\eta < \operatorname{Re} z\}
\end{aligned}.
$$
These names and symbols are used in this entry and in the entries that cite it.

The following hold.

1. (**Paths and images**) $\mathcal{C}_R^{+}$ goes from $-iR$ to $iR$, $\mathcal{S}_{R,\delta}$ goes from $iR$ to $-iR$, and $\mathcal{C}_R^{-}$ goes from $iR$ to $-iR$. Hence $\mathcal{N}_{R,\delta}$ and $(\mathcal{C}_R^{+}, \mathcal{C}_R^{-})$ are closed path chains. The following hold for points $z$ of the images.
   - (i) On the image of $\mathcal{C}_R^{+}$, $|z| = R$ and $\operatorname{Re} z \ge 0$; on the image of $\mathcal{C}_R^{-}$, $|z| = R$ and $\operatorname{Re} z \le 0$.
   - (ii) On the image of $\mathcal{S}_{R,\delta}$, $-\delta \le \operatorname{Re} z \le 0$, $z \ne 0$ and $|z| \le R + \delta$.
   - (iii) $\ell(\mathcal{C}_R^{+}) = \ell(\mathcal{C}_R^{-}) = \pi R$.
2. (**The star-shaped open set $D_{R,\eta}$**) $D_{R,\eta}$ is an open set that is star-shaped with respect to $0$. If $\delta < \min\{\eta, 1\}$, then the image of $\mathcal{N}_{R,\delta}$ is a subset of $D_{R,\eta} - \{0\}$.
3. (**Fitting inside an open set containing the half-plane**) If $U \subseteq \mathbb{C}$ is an open set and every complex number $z$ with $\operatorname{Re} z \ge 0$ is an element of $U$, then for every positive real number $R$ there is a positive real number $\eta$ with $D_{R,\eta} \subseteq U$.
4. (**The integral of $1/z$**)
   $$
   \begin{gathered}
   \int_{\mathcal{C}_R^{+}} \frac{1}{z}\,dz = \int_{\mathcal{C}_R^{-}} \frac{1}{z}\,dz = \pi i, \\
   \int_{\mathcal{S}_{R,\delta}} \frac{1}{z}\,dz = \pi i, \\
   \int_{\mathcal{N}_{R,\delta}} \frac{1}{z}\,dz = 2\pi i, \\
   \int_{(\mathcal{C}_R^{+},\,\mathcal{C}_R^{-})} \frac{1}{z}\,dz = 2\pi i.
   \end{gathered}
   $$
:::

## 직관

$\mathcal{N}_{R,\delta}$는 원 $|z| = R$의 오른쪽 반원을 아래에서 위로 돈 뒤, $iR$에서 왼쪽으로 $\delta$만큼 나가고, 수직으로 내려오고, 다시 오른쪽으로 $\delta$만큼 들어와 $-iR$로 돌아옵니다. $0$은 이 길이 둘러싼 자리에 있고 길 위에는 없습니다. 왼쪽으로 조금 나가는 까닭이 그것입니다. 허수축을 따라 곧장 내려오면 $0$을 지나게 되어 $1/z$을 적분할 수 없습니다.

왼쪽으로 얼마나 나갈 수 있는지는 $U$가 정합니다. $U$는 허수축을 품는 열린집합이므로 허수축의 각 점 둘레에 여유가 있지만, 그 여유의 크기는 점마다 다를 수 있고 멀리 갈수록 $0$에 가까워질 수도 있습니다. $R$을 먼저 정해 두면 볼 부분이 콤팩트 집합이 되어 하나의 $\eta$로 충분합니다. 그래서 $\eta$와 $\delta$는 $R$을 정한 뒤에 정합니다.

(4)는 "$0$을 한 번 돈다"는 말을 적분으로 적은 것입니다. 오른쪽 반원, 왼쪽 반원, 세 선분이 저마다 $\pi i$를 주므로, 오른쪽 반원을 돈 뒤 어느 쪽 길로 돌아와도 $2\pi i$가 됩니다. 세 선분의 값은 $\delta$에도 $R$에도 상관없습니다.

(2)에서 $\delta < 1$은 왼쪽 두 모서리가 $|z| < R + 1$ 안에 들게 하는 데, $\delta < \eta$는 $-\eta < \operatorname{Re} z$를 지키는 데 쓰입니다.

## 증명

:::idea
(3)은 콤팩트 집합 $\{|z| \le R + 1,\ \operatorname{Re} z \ge 0\}$에 르베그 수 보조정리를 쓴다. (4)의 원호는 정의대로 계산하고, 세 선분에서는 $-z$가 주 로그의 정의역에 들므로 $\operatorname{Log}(-z)$가 $1/z$의 원시함수이다.
:::

:::hint
$D_{R,\eta}$의 점 $z$의 실수부가 음수이면, 같은 높이의 허수축 위의 점 $i\operatorname{Im} z$까지의 거리는 $|\operatorname{Re} z| < \eta$이다.
:::

:::proof
**1의 증명.** [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(i\pi/2) = i$이고 $\exp(3\pi i/2) = -i$이며, 여기에 $\exp(z + 2\pi i) = \exp(z)$(그 항목의 (2))를 쓰면 $\exp(-i\pi/2) = -i$이다. [[circular-arc-path|원호 경로]]의 (1)에 의해 $\mathcal{C}_R^{+}$의 시작점은 $-iR$, 끝점은 $iR$이고, $\mathcal{C}_R^{-}$의 시작점은 $iR$, 끝점은 $-iR$이다. $\sigma_{z,w}$는 $z$에서 $w$로 가므로([[path-in-the-complex-plane|경로]]의 (2)) $\mathcal{S}_{R,\delta}$는 이웃한 끝점과 시작점이 맞는 경로열이고 $iR$에서 $-iR$로 간다. 따라서 $\mathcal{N}_{R,\delta}$와 $(\mathcal{C}_R^{+}, \mathcal{C}_R^{-})$는 시작점과 끝점이 모두 $-iR$인 닫힌 경로열이다.

*(i).* 원호 경로의 (1)에 의해 두 상에서 $|z| = R$이다. $z = R\exp(it)$이면 $\operatorname{Re} z = R\cos t$이다([[cosine-and-sine|코사인과 사인]]의 정의). $|t| < \pi/2$이면 [[definition-of-pi|원주율]]의 (2)의 (iii)에 의해 $\cos t > 0$이고, $t = \pm\pi/2$이면 $z = \pm iR$이어서 $\operatorname{Re} z = 0$이다. $\pi/2 \le t \le 3\pi/2$이면 $s = t - \pi$는 $|s| \le \pi/2$를 만족하고 삼각함수의 주기성의 (2)에 의해 $\cos t = -\cos s \le 0$이다.

*(ii).* $0 \le t \le 1$인 $t$에서 세 선분 경로의 값은 차례로
$$
\begin{gathered}
-\delta t + iR, \\
-\delta + iR(1 - 2t), \\
-\delta(1 - t) - iR
\end{gathered}
$$
이다. 어느 것이나 실수부가 $-\delta$ 이상 $0$ 이하이고 허수부의 절댓값이 $R$ 이하이므로 [[modulus-of-complex-number]]의 (6)에 의해 $|z| \le \delta + R$이다. 첫째와 셋째는 허수부가 $\pm R \ne 0$이고 둘째는 실수부가 $-\delta \ne 0$이므로 $z \ne 0$이다.

*(iii).* 원호 경로의 (3)에 의해 두 길이는 모두 $R \cdot \pi$이다.

**2의 증명.** *열린집합.* $z \in D_{R,\eta}$라 하고 $\varepsilon$을 $R + 1 - |z|$와 $\operatorname{Re} z + \eta$ 가운데 크지 않은 것, 곧 두 수의 최소라 하자. $\varepsilon > 0$이다. $|u - z| < \varepsilon$이면 삼각부등식([[complex-triangle-inequality]]의 (2))에 의해 $|u| \le |z| + |u - z| < R + 1$이고, $|\operatorname{Re} u - \operatorname{Re} z| \le |u - z|$이므로 $\operatorname{Re} u > \operatorname{Re} z - \varepsilon \ge -\eta$이다. 따라서 $B(z, \varepsilon) \subseteq D_{R,\eta}$이다.

*별 모양.* $0 \in D_{R,\eta}$이다. $z \in D_{R,\eta}$이고 $0 \le t \le 1$이면 $|tz| = t|z| \le |z| < R + 1$이다. $\operatorname{Re}(tz) = t\operatorname{Re} z$는 $\operatorname{Re} z \ge 0$이면 $0$ 이상이고, $\operatorname{Re} z < 0$이면 $\operatorname{Re} z$ 이상이므로, 두 경우 모두 $-\eta$보다 크다. 따라서 $0 + t(z - 0) = tz \in D_{R,\eta}$이다.

*상.* $\delta < \min\{\eta, 1\}$이라 하자. $\mathcal{C}_R^{+}$의 상의 점은 (1)의 (i)에 의해 $|z| = R < R + 1$, $\operatorname{Re} z \ge 0 > -\eta$이고 $z \ne 0$이다. $\mathcal{S}_{R,\delta}$의 상의 점은 (1)의 (ii)에 의해 $|z| \le R + \delta < R + 1$, $\operatorname{Re} z \ge -\delta > -\eta$이고 $z \ne 0$이다.

**3의 증명.** $K = \{z \in \mathbb{C} : |z| \le R + 1,\ \operatorname{Re} z \ge 0\}$로 두자. $K$는 유계이다. $K$는 닫힌집합이다: $z \notin K$이면 $|z| > R + 1$이거나 $\operatorname{Re} z < 0$이고, 각각 $\varepsilon = |z| - (R + 1)$, $\varepsilon = |\operatorname{Re} z|$로 두면 $|u - z| < \varepsilon$인 $u$는 $|u| \ge |z| - |u - z| > R + 1$이거나 $\operatorname{Re} u \le \operatorname{Re} z + |u - z| < 0$이어서 $K$에 들지 않는다([[open-set-in-metric-space]]의 (3)). [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 $K$는 콤팩트 부분집합이다. 가정에 의해 $K \subseteq U$이므로 집합족 $\{U\}$에 [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)을 쓰면, $K$의 모든 점 $w$에서 $B(w, \eta) \subseteq U$인 양의 실수 $\eta$가 있다.

$z \in D_{R,\eta}$라 하자. $\operatorname{Re} z \ge 0$이면 가정에 의해 $z \in U$이다. $\operatorname{Re} z < 0$이면 $w = i\operatorname{Im} z$로 둔다. $\operatorname{Re} w = 0$이고 $|w| = |\operatorname{Im} z| \le |z| < R + 1$이므로 $w \in K$이다. $z - w = \operatorname{Re} z$이므로 $|z - w| = |\operatorname{Re} z| < \eta$이고, $z \in B(w, \eta) \subseteq U$이다.

**4의 증명.** *원호.* 원호 경로의 (1)에 의해 $\gamma(t) = R\exp(it)$이면 $\gamma'(t) = iR\exp(it)$이므로 $\gamma(t)^{-1}\gamma'(t) = i$이다. 경로 적분의 정의와 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (5)에 의해 $1/z$의 $\mathcal{C}_R^{+}$와 $\mathcal{C}_R^{-}$ 위의 적분은 모두 $i$에 각의 구간의 길이 $\pi$를 곱한 $\pi i$이다.

*세 선분.* [[principal-logarithm|주 로그]]의 $\Omega$와 $\operatorname{Log}$를 쓴다. $V = \{z \in \mathbb{C} : -z \in \Omega\}$는 $z$에서의 값이 $-z$인 연속함수 $\mathbb{C} \to \mathbb{C}$에 의한 열린집합 $\Omega$의 역상이므로 열린집합이다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3), 주 로그의 (1)의 (ii)). $z \in V$에서의 값이 $H(z) = \operatorname{Log}(-z)$인 함수 $H : V \to \mathbb{C}$는 주 로그의 (2)와 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 정칙함수이고
$$
H'(z) = \frac{1}{-z} \cdot (-1) = \frac{1}{z}
$$
이다. 곧 $H$는 $V$ 위의 $1/z$의 복소 원시함수이다. $\mathcal{S}_{R,\delta}$의 상의 점 $z$는 (1)의 (ii)의 계산에 의해 $\operatorname{Im}(-z)$가 $R$이나 $-R$이어서 $0$이 아니거나 $\operatorname{Re}(-z) = \delta > 0$이므로, 주 로그의 (1)의 (i)에 의해 $-z \in \Omega$, 곧 $z \in V$이다. [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (2)의 (ii)에 의해
$$
\begin{aligned}
\int_{\mathcal{S}_{R,\delta}} \frac{1}{z}\,dz &= H(-iR) - H(iR) \\
&= \operatorname{Log}(iR) - \operatorname{Log}(-iR)
\end{aligned}
$$
이다. $\exp(\pm i\pi/2) = \pm i$와 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $\exp(\ln R \pm i\pi/2) = R \cdot (\pm i)$이고($\ln$은 [[natural-logarithm|자연로그]]) 허수부 $\pm\pi/2$는 $-\pi$와 $\pi$ 사이에 있으므로, 주 로그의 (4)에 의해 $\operatorname{Log}(\pm iR) = \ln R \pm i\pi/2$이다(부호는 같은 쪽끼리). 따라서 적분은 $i\pi/2 + i\pi/2 = \pi i$이다.

*닫힌 경로열.* 경로열의 적분은 각 경로의 적분의 합이므로([[path-integral|경로 적분]]의 정의와 (6)) $\mathcal{N}_{R,\delta}$와 $(\mathcal{C}_R^{+}, \mathcal{C}_R^{-})$ 위의 적분은 모두 $\pi i + \pi i = 2\pi i$이다. $\blacksquare$
:::

## 예시와 반례

:::example[점 하나를 뺀 평면]
$U = \mathbb{C} - \{-1\}$은 열린집합이고 $\operatorname{Re} z \ge 0$인 $z$를 모두 품습니다. $\eta = 1$이면 $D_{R,1}$의 점은 $\operatorname{Re} z > -1$을 만족하므로 모든 $R$에서 $D_{R,1} \subseteq U$입니다. $R = 3$이고 $\delta = 1/2$이면 $\mathcal{N}_{3,1/2}$은 $-3i$에서 오른쪽 반원을 따라 $3i$로, 거기서 $-1/2 + 3i$, $-1/2 - 3i$를 거쳐 $-3i$로 돌아오고, $-1$은 이 길의 왼쪽 밖에 있습니다.
:::

:::counterexample[모든 R 에 함께 쓸 수 있는 η 가 없는 U]
자연수 $n$마다 $p_n = -1/n + ni$로 두고 $U = \mathbb{C} - \{p_n : n \in \mathbb{N}\}$이라 합시다. $|p_n| \ge n$이므로 점 $z$에서 거리가 $1$보다 작은 $p_n$은 $n < |z| + 1$인 것뿐이라 유한 개이고, 따라서 $U$는 열린집합입니다. $\operatorname{Re} p_n < 0$이므로 $U$는 $\operatorname{Re} z \ge 0$인 $z$를 모두 품습니다. 그러나 양의 실수 $\eta$를 하나 정해 두면, $1/n < \eta$인 자연수 $n$과 $R = n + 1$에 대하여 $|p_n| \le n + 1/n < R + 1$이고 $-\eta < \operatorname{Re} p_n$이므로 $p_n \in D_{R,\eta}$이고 $D_{R,\eta} \not\subseteq U$입니다. (3)의 $\eta$는 $R$마다 따로 정해야 합니다.
:::

## 확인 질문

:::check[(2)에서 $\delta < 1$ 대신 $\delta < \eta$만 가정하면 어디가 깨질 수 있는가?]
$\eta > 1$이면 $\delta \ge 1$일 수 있습니다. 모서리 $-\delta + iR$의 절댓값은 $\sqrt{\delta^2 + R^2}$이고, 예컨대 $R = 1$, $\delta = 2$이면 $\sqrt{5} > 2 = R + 1$이므로 모서리가 $D_{R,\eta}$ 밖으로 나갑니다.
:::

:::check[$\delta = 0$으로 두면 왜 안 되는가?]
가운데 선분이 $iR$에서 $-iR$로 곧장 내려오면서 $0$을 지나기 때문입니다. 그러면 $1/z$이 상 위의 점 $0$에서 정해지지 않아 (4)의 적분을 쓸 수 없습니다.
:::
