---
title: 조화함수의 안쪽 어림
title_en: Interior Estimates for Harmonic Functions
aliases: [조화함수의 도함수 어림, 조화함수의 𝐋² 극한, interior derivative estimates, Liouville's theorem in Rⁿ]
kind: theorem
field: partial-differential-equations
msc: ["31B05", "35B45", "35B53"]
level: undergrad
summary: "조화함수의 한 점에서의 값과 편도함수를 그 점을 중심으로 하는 공 위의 𝐋² 노름으로 누른다. 그래서 조화함수가 주는 원소들은 𝐋² 의 닫힌 부분공간을 이루고, 𝐋² 에서 수렴하면 모든 편도함수가 콤팩트 집합마다 고르게 수렴한다. ℝⁿ 전체에서 유계인 조화함수가 상수라는 리우빌의 정리도 나온다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, open-ball, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, mollification-in-l2, harmonic-function-in-rn, weyl-lemma, uniform-convergence, change-of-variables-on-open-sets, cauchy-schwarz-inequality, zero-derivative-on-connected-open-set, fourier-series-and-dirichlet-problem]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 A review on the Laplace equation, Corollary 1.12 (p.14), Theorem 1.18 (p.18)"
    checked: original
    note: "Corollary 1.12 의 식 (1.16)은 단위공에서 유계인 약한 뜻의 조화함수의 k 번까지의 편도함수를 반지름이 1/2 인 공에서 최댓값으로 누르는 어림이다. 이 항목의 (1)은 최댓값 대신 𝐋² 노름으로 누르고 (4)가 (1.16)에 해당한다. Theorem 1.18 은 ℝⁿ 전체에서 유계인 조화함수가 상수라는 것이고, 출처는 편도함수에 공 위의 평균값 성질과 발산 정리를 써서 증명한다. 이 항목은 무게 ϱ_r 를 미분해 얻은 어림 (1)로 둘을 함께 증명한다."
  - ref: dionne-partial-differential-equations
    loc: "Liouville's Theorem, laplace.tex:349–409"
    checked: original
    note: "ℝⁿ 전체에서 유계인 조화함수가 상수라는 (5)의 정리이다. 출처는 두 점을 중심으로 하고 반지름이 같은 공 위의 평균을 견주어, 두 공의 대칭차의 부피가 공의 부피에 비하여 작아진다는 것으로 증명한다. 이 항목은 유계일 때의 일계 편도함수의 어림 (4)를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 유계가 아니어도 된다. $B(x, r)$와 $C(x, r)$는 [[open-ball|열린 공과 닫힌 공]]이다. $\mathcal{R}^2(\Omega)$와 $\lVert h \rVert_\Omega$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], 무게 $\varrho_1$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. 조화함수는 [[weyl-lemma|바일의 보조정리]]의 (4)에 의해 매끄럽다.

$k$가 $0$ 이상인 정수이고 $j_1, \dots, j_k \in \{1, \dots, n\}$일 때 잇달아 편미분하는 것을 $\partial_\tau = \partial_{j_1}\cdots\partial_{j_k}$로 줄여 쓰고 $|\tau| = k$라 한다. $k = 0$이면 $\partial_\tau g = g$이다. $C_\tau = \lVert \partial_\tau\varrho_1 \rVert_{\mathbb{R}^n}$으로 둔다. 이 수는 $n$과 $\tau$로만 정해진다.

1. (안쪽 어림) $x \in \mathbb{R}^n$, $r > 0$이고 $h \in \mathcal{R}^2(B(x, r))$가 조화함수이면, 모든 $\tau$에서
   $$
   |\partial_\tau h(x)| \le \frac{C_\tau}{r^{n/2 + |\tau|}}\,\lVert h \rVert_{B(x, r)}
   $$
   이다. 특히 $n$만으로 정해지는 실수 $C$가 있어
   $$
   \begin{aligned}
   &|h(x)| + r\lVert \operatorname{grad} h(x) \rVert \\
   &\quad \le C\,r^{-n/2}\,\lVert h \rVert_{B(x, r)}
   \end{aligned}
   $$
   이다.
2. (콤팩트 집합 위에서) $K \subseteq \Omega$가 콤팩트이고 $d$는 $K$의 모든 점 $x$에서 $B(x, d) \subseteq \Omega$인 양수라 하자. $h \in \mathcal{R}^2(\Omega)$가 조화함수이면 $K$의 모든 점 $x$와 모든 $\tau$에서
   $$
   |\partial_\tau h(x)| \le \frac{C_\tau}{d^{n/2 + |\tau|}}\,\lVert h \rVert_\Omega
   $$
   이다.
3. ($\mathbf{L}^2$에서의 극한) $\Omega$ 위의 조화함수 $h \in \mathcal{R}^2(\Omega)$가 주는 원소 $J_\Omega h$ 전체의 집합은 $\mathbf{L}^2(\Omega)$의 닫힌 부분공간이다. $(h_m)$이 그런 조화함수의 열이고 $(J_\Omega h_m)$이 $\mathbf{L}^2(\Omega)$에서 $u$로 수렴하면, $u = J_\Omega h$인 조화함수 $h \in \mathcal{R}^2(\Omega)$가 정확히 하나 있고, 모든 $\tau$와 $\Omega$에 포함되는 모든 콤팩트 집합 위에서 $(\partial_\tau h_m)$은 $\partial_\tau h$로 [[uniform-convergence|고르게 수렴한다]].
4. (유계인 조화함수) $h$가 $B(x, r)$ 위의 조화함수이고 실수 $\beta$가 $|h| \le \beta$를 만족하면 모든 $\tau$에서
   $$
   |\partial_\tau h(x)| \le \frac{2^{n/2}C_\tau\,\beta}{r^{|\tau|}}
   $$
   이다.
5. (리우빌의 정리) $\mathbb{R}^n$ 전체에서 유계인 조화함수는 상수함수이다.
:::

:::english
Let $n$ be a natural number and let $\Omega \subseteq \mathbb{R}^n$ be open, not necessarily bounded. Harmonic functions are smooth by part (4) of Weyl's lemma. For an integer $k \ge 0$ and $j_1, \dots, j_k \in \{1, \dots, n\}$ write $\partial_\tau = \partial_{j_1}\cdots\partial_{j_k}$ and $|\tau| = k$; for $k = 0$ put $\partial_\tau g = g$. Put $C_\tau = \lVert \partial_\tau\varrho_1 \rVert_{\mathbb{R}^n}$, a number determined by $n$ and $\tau$.

1. (Interior estimate) If $x \in \mathbb{R}^n$, $r > 0$ and $h \in \mathcal{R}^2(B(x, r))$ is harmonic, then for every $\tau$
   $$
   |\partial_\tau h(x)| \le \frac{C_\tau}{r^{n/2 + |\tau|}}\,\lVert h \rVert_{B(x, r)}.
   $$
   In particular there is a real number $C$ depending only on $n$ with
   $$
   \begin{aligned}
   &|h(x)| + r\lVert \operatorname{grad} h(x) \rVert \\
   &\quad \le C\,r^{-n/2}\,\lVert h \rVert_{B(x, r)}.
   \end{aligned}
   $$
2. (On a compact set) Let $K \subseteq \Omega$ be compact and let $d > 0$ satisfy $B(x, d) \subseteq \Omega$ for every $x \in K$. If $h \in \mathcal{R}^2(\Omega)$ is harmonic, then for every $x \in K$ and every $\tau$
   $$
   |\partial_\tau h(x)| \le \frac{C_\tau}{d^{n/2 + |\tau|}}\,\lVert h \rVert_\Omega.
   $$
3. (Limits in $\mathbf{L}^2$) The set of all elements $J_\Omega h$ given by harmonic functions $h \in \mathcal{R}^2(\Omega)$ on $\Omega$ is a closed subspace of $\mathbf{L}^2(\Omega)$. If $(h_m)$ is a sequence of such functions and $(J_\Omega h_m)$ converges to $u$ in $\mathbf{L}^2(\Omega)$, then there is exactly one harmonic $h \in \mathcal{R}^2(\Omega)$ with $u = J_\Omega h$, and for every $\tau$ and every compact set contained in $\Omega$ the sequence $(\partial_\tau h_m)$ converges uniformly to $\partial_\tau h$ on that set.
4. (Bounded harmonic functions) If $h$ is harmonic on $B(x, r)$ and $|h| \le \beta$, then for every $\tau$
   $$
   |\partial_\tau h(x)| \le \frac{2^{n/2}C_\tau\,\beta}{r^{|\tau|}}.
   $$
5. (Liouville's theorem) A bounded harmonic function on all of $\mathbb{R}^n$ is constant.
:::

## 직관

조화함수의 한 점에서의 값은 둘레의 평균입니다. 평균은 적분이므로 크기의 제곱의 적분만 알아도 눌립니다. 더 놀라운 것은 편도함수도 그렇다는 점입니다. 평균을 $x$로 미분하면 미분이 매끄러운 무게로 넘어가기 때문입니다. 반지름이 $r$인 무게는 $r$만큼의 길이에 걸쳐 변하므로 한 번 미분할 때마다 $r^{-1}$이 하나씩 붙습니다. 큰 공에서 누를 수 있으면 미분은 그만큼 작아지고, 공을 끝없이 키울 수 있으면 미분이 $0$이 됩니다. 이것이 리우빌의 정리입니다.

보통의 매끄러운 함수는 $\mathbf{L}^2$에서 서로 가까워도 점에서의 값이나 도함수는 멀 수 있습니다. (3)은 조화함수에서는 안쪽의 콤팩트 집합 위에서 그런 일이 없다는 말입니다.

## 증명

:::idea
$h$를 무게 $\varrho_s$로 한 평균으로 적고, 편미분을 무게로 넘긴 뒤 코시–슈바르츠 부등식을 씁니다. 무게의 노름이 $s$에 따라 어떻게 변하는지는 변수를 늘려 셈합니다.
:::

:::hint
$\partial_\tau\varrho_s(z) = s^{-n-|\tau|}(\partial_\tau\varrho_1)(z/s)$입니다. 이 함수의 제곱을 적분하면 $s$의 몇 제곱이 나오나요?
:::

:::proof
**1의 증명.** $D = B(x, r)$, $u = J_Dh$라 하고 $0 < s < r$인 $s$를 잡자. $h$는 바일의 보조정리의 (4)에 의해 $D_{[s]}$의 모든 점 $y$에서 $h(y) = u^{[s]}(y)$를 만족한다. $x \in D_{[s]}$이고 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (1)에 의해 $D_{[s]}$는 열린집합이며
$$
\partial_\tau h(x) = \langle u, J_D((\partial_\tau\varrho_s)(x - \cdot)) \rangle
$$
이다. $\varrho_s(z) = s^{-n}\varrho_1(z/s)$이므로 $\partial_\tau\varrho_s(z) = s^{-n-|\tau|}(\partial_\tau\varrho_1)(z/s)$이다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의해
$$
\begin{aligned}
&\int_D (\partial_\tau\varrho_s)(x - y)^2\,dy \\
&\quad \le s^{-2n-2|\tau|}\int_{\mathbb{R}^n} (\partial_\tau\varrho_1)(z/s)^2\,dz \\
&\quad = s^{-n-2|\tau|}C_\tau^2
\end{aligned}
$$
이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에서 $|\partial_\tau h(x)| \le C_\tau s^{-n/2-|\tau|}\lVert h \rVert_D$이고, 이것이 $0 < s < r$인 모든 $s$에서 성립하므로 첫 식을 얻는다. $\lVert \operatorname{grad} h(x) \rVert \le \sum_j |\partial_jh(x)|$이므로 $C = \lVert \varrho_1 \rVert_{\mathbb{R}^n} + \sum_j \lVert \partial_j\varrho_1 \rVert_{\mathbb{R}^n}$으로 두면 둘째 식이 성립한다.

**2의 증명.** $x \in K$이면 $h$를 $B(x, d)$로 제한한 함수는 조화함수이고, [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (6)의 (i)에 의해 그 노름은 $\lVert h \rVert_\Omega$ 이하이다. (1)을 $r = d$로 쓴다.

**3의 증명.** $H$를 그런 원소 전체의 집합이라 하자. 바일의 보조정리의 (3)의 (i)과 (iii)에 의해 $H$는 정확히
$$
\begin{aligned}
\{u \in \mathbf{L}^2(\Omega) :\ &\text{모든 } \varphi \in C_c^\infty(\Omega)\text{에서} \\
&\langle u, J_\Omega(\operatorname{lap}\varphi) \rangle = 0\}
\end{aligned}
$$
이다. $\varphi$마다 $u$에서의 값이 $\langle u, J_\Omega(\operatorname{lap}\varphi) \rangle$인 함수는 선형이고 연속이므로 $H$는 닫힌 부분공간이다.

$(J_\Omega h_m)$이 $u$로 수렴하면 $u \in H$이므로 $u = J_\Omega h$인 조화함수 $h \in \mathcal{R}^2(\Omega)$가 있고, 그 항목의 (3)의 (i)에 의해 하나뿐이다. $K \subseteq \Omega$가 콤팩트이면 𝐋² 의 원소를 매끄럽게 하기의 (1)에 의해 $K \subseteq \Omega_{[d]}$인 양수 $d$가 있다. $h_m - h$는 $\mathcal{R}^2(\Omega)$에 드는 조화함수이므로 (2)에 의해 $K$의 모든 점 $x$에서
$$
\begin{aligned}
&|\partial_\tau h_m(x) - \partial_\tau h(x)| \\
&\quad \le \frac{C_\tau}{d^{n/2 + |\tau|}}\,\lVert J_\Omega h_m - u \rVert
\end{aligned}
$$
이다. 오른쪽은 $x$에 따르지 않고 $0$으로 수렴하므로 고른 수렴의 (4)에 의해 결론을 얻는다.

**4의 증명.** $B(x, r)$는 모든 변의 길이가 $2r$인 닫힌 상자에 포함된다. 열린집합에서 제곱적분가능한 함수의 (4)의 (i)에 의해 $h \in \mathcal{R}^2(B(x, r))$이고 $\lVert h \rVert_{B(x,r)} \le \beta(2r)^{n/2}$이다. 이것을 (1)에 넣는다.

**5의 증명.** $\mathbb{R}^n$의 모든 점에서 $|h| \le \beta$라 하자. $x \in \mathbb{R}^n$이고 $j \in \{1, \dots, n\}$이면 (4)에 의해 모든 양수 $r$에서 $|\partial_jh(x)| \le 2^{n/2}\lVert \partial_j\varrho_1 \rVert_{\mathbb{R}^n}\beta/r$이므로 $\partial_jh(x) = 0$이다. $\mathbb{R}^n$은 연결이므로 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 $h$는 상수함수이다.
:::

## 예시와 반례

:::example[반지름의 지수는 더 줄일 수 없다]
$B(0, r)$에서 $h(x) = x_1$로 둡니다. $\lVert h \rVert_{B(0,r)}^2 = r^{n+2}\lVert h \rVert_{B(0,1)}^2$이고 $\partial_1h(0) = 1$이므로
$$
\begin{gathered}
\partial_1h(0) = c\,r^{-n/2-1}\,\lVert h \rVert_{B(0,r)}, \\
c = \lVert h \rVert_{B(0,1)}^{-1}
\end{gathered}
$$
입니다. (1)의 오른쪽과 $r$의 지수가 같습니다.
:::

:::counterexample[원판 전체에서는 고르게 수렴하지 않는다]
$n = 2$, $\Omega = B(0, 1)$이고 $h_m$은 [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 조화다항식 $\operatorname{hc}_m$, 곧 점 $(\rho\cos t, \rho\sin t)$에서의 값이 $\rho^m\cos mt$인 함수라 합니다.
$$
\lVert h_m \rVert_\Omega^2 = \pi\int_0^1 \rho^{2m+1}\,d\rho = \frac{\pi}{2m + 2}
$$
이므로 $(J_\Omega h_m)$은 $0$으로 수렴합니다. 그러나 $0 < \rho < 1$이면 $h_m((\rho, 0)) = \rho^m$이고, $m$을 고정하고 $\rho$를 $1$에 가깝게 하면 이 값이 $1$에 가까워지므로 $\Omega$ 전체에서는 $0$으로 고르게 수렴하지 않습니다. (3)이 콤팩트 집합마다의 수렴만 말하는 까닭입니다.
:::

:::counterexample[유계가 아니면 상수가 아닐 수 있다]
$h(x) = x_1$은 $\mathbb{R}^n$ 위의 조화함수이고 상수함수가 아닙니다. (5)에서 유계라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[조화함수 h 가 ℝⁿ 전체에서 제곱적분가능하면 h 는 무엇인가?]
$0$입니다. 모든 $x$와 모든 양수 $r$에서 (1)에 의해 $|h(x)| \le C_\tau r^{-n/2}\lVert h \rVert_{\mathbb{R}^n}$이고($|\tau| = 0$) $r$를 키우면 오른쪽이 $0$에 가까워집니다.
:::

:::check[조화함수가 아닌 매끄러운 함수에서 (1)이 성립하지 않는 것을 어떻게 볼 수 있는가?]
$\varphi_\varepsilon(y) = \varrho_1(y/\varepsilon)$은 $\varepsilon \to 0$일 때 $\lVert \varphi_\varepsilon \rVert_{\mathbb{R}^n} = \varepsilon^{n/2}\lVert \varrho_1 \rVert_{\mathbb{R}^n} \to 0$이지만 $\varphi_\varepsilon(0) = \varrho_1(0) > 0$은 그대로입니다. 그래서 $|\varphi(0)| \le C\lVert \varphi \rVert_{B(0,1)}$인 $C$를 매끄러운 함수 모두에 통하게 잡을 수 없습니다.
:::
