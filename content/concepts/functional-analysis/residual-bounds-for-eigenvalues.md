---
title: 나머지로 재는 고윳값의 오차
title_en: Residual Bounds for Eigenvalues
aliases: [나머지 어림, 사후 오차 어림, 템플 부등식, 템플–가토 부등식, 고윳값의 아래 한계, residual bound, Temple inequality, Temple-Kato inequality, a posteriori eigenvalue bound]
kind: theorem
field: functional-analysis
msc: ["47A75", "49R05", "65N25"]
level: grad
summary: 어림한 고유벡터를 작용소에 넣어 남는 나머지의 크기로 가까운 스펙트럼 점까지의 거리, 고윳값의 위와 아래 한계, 고유벡터의 오차를 잰다. 스펙트럼의 다음 점이 어디쯤인지 알면 고윳값의 오차는 나머지의 제곱으로 작아진다. 다음 점의 아래 한계를 얻는 방법도 준다.
requires: [unbounded-self-adjoint-operators, operators-from-semibounded-forms, hilbert-space, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, hermite-functions]
proof: full
sources:
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "§6, 식 (6.4), p. 52; 정리 6.1 과 보조정리 6.2, 6.4, 따름정리 6.3, pp. 53–56"
    checked: original
    note: "(3)은 출처의 템플 부등식 (6.4)이고, (4)는 정리 6.1 의 (a)와 (b), 곧 템플–가토 부등식이다. 출처는 스펙트럼이 없는 구간에서 (A − α)(A − ζ) ≥ 0 이라는 보조정리 6.2 로 증명하고, 이 항목은 그 구간의 가운뎃점까지의 거리로 증명한다. (5)의 부등식은 고윳값이 단순할 때 보조정리 6.4 의 증명 안의 (6.17)(p. 55)과 같고, 출처는 이것을 두 고유벡터의 거리 (6.9)로 바꾸어 적는다. 중복도가 있는 경우까지 적은 (5)의 증명과 (7)은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 15, Proposition 15.1 (pp.90–92)"
    checked: original
    note: "반례 '나머지가 작아도 고윳값이 없을 수 있다'는 출처의 바일 수열과 같은 발상이다. 출처는 평면파를 자르는 함수로 잘라 −∆ 의 나머지가 0 으로 가는 단위벡터의 열을 만들고, 이 반례는 넓게 늘인 가우스 함수를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 스칼라가 $\mathbb{C}$인 [[hilbert-space|힐베르트 공간]]이고 $A$는 $H$의 자기수반작용소이다. 작용소와 스펙트럼의 뜻은 [[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 것이다. $x \in D(A)$, $\lVert x \rVert = 1$이라 하고
$$
\begin{aligned}
\eta &= \langle Ax, x \rangle, \\
\varepsilon &= \lVert Ax - \eta x \rVert
\end{aligned}
$$
로 둔다. $\eta$는 실수이다. $Ax - \eta x$를 $x$의 **나머지**(residual)라 한다.

**쓸 수 있는 때.** 어림한 고유벡터 $x$가 정의역 $D(A)$에 들고 $Ax$의 노름을 계산할 수 있을 때. 고윳값의 아래 한계까지 얻으려면 찾는 점 말고 가장 가까운 스펙트럼 점이 어디 밖에 있는지 따로 알아야 한다.

**절차.** 첫째, $y \ne 0_H$인 시험벡터 $y \in D(A)$에서 $s_0 = \lVert y \rVert^2$, $s_1 = \langle Ay, y \rangle$, $s_2 = \lVert Ay \rVert^2$을 계산한다. $x = \lVert y \rVert^{-1}y$에 대하여 $\eta = s_1/s_0$이고 $\varepsilon^2 = s_2/s_0 - \eta^2$이다. 둘째, (1)로 $\eta$에서 $\varepsilon$ 안에 스펙트럼 점이 있음을 안다. 셋째, (7)이나 다른 방법으로 스펙트럼의 다음 점의 한계를 얻어 (3) 또는 (4)를 쓴다.

**안 되는 때.** $x$가 형식의 정의역에만 들고 $D(A)$에 들지 않으면 $\varepsilon$이 정해지지 않는다. (1)만으로는 $[\eta - \varepsilon, \eta + \varepsilon]$의 스펙트럼 점이 몇 번째 고윳값인지, 고윳값이기는 한지 알 수 없다. 다음 점까지의 거리가 $\varepsilon$과 비슷하면 (3)–(5)의 한계는 쓸모가 없다.

다음이 성립한다.

1. (**가까운 스펙트럼**) $\operatorname{Sp}(A) \cap [\eta - \varepsilon, \eta + \varepsilon] \ne \emptyset$이다. 더 일반으로 $E$가 아무 실수이고 $r = \lVert Ax - Ex \rVert$이면 $\operatorname{Sp}(A) \cap [E - r, E + r] \ne \emptyset$이다.
2. (가장 좋은 수) $\varepsilon^2 = \lVert Ax \rVert^2 - \eta^2$이고, 모든 실수 $E$에서 $\lVert Ax - Ex \rVert^2 = \varepsilon^2 + (\eta - E)^2$이다.
3. (**템플 부등식**, Temple's inequality) $\operatorname{Sp}(A)$에 가장 작은 원소 $\lambda_1$이 있고, 실수 $\zeta > \eta$가 $\operatorname{Sp}(A) \cap (\lambda_1, \zeta) = \emptyset$을 만족하면
   $$
   \eta - \frac{\varepsilon^2}{\zeta - \eta} \le \lambda_1 \le \eta
   $$
   이다.
4. (**템플–가토 부등식**) $\alpha < \eta < \zeta$인 실수 $\alpha$, $\zeta$에 대하여 $\varepsilon^2 < (\eta - \alpha)(\zeta - \eta)$이면 $\operatorname{Sp}(A) \cap (\alpha, \zeta) \ne \emptyset$이다. $\operatorname{Sp}(A) \cap (\alpha, \zeta) = \{\lambda\}$이면
   $$
   \eta - \frac{\varepsilon^2}{\zeta - \eta} \le \lambda \le \eta + \frac{\varepsilon^2}{\eta - \alpha}
   $$
   이다.
5. (**고유벡터의 오차**) $\lambda$가 $A$의 고윳값이고 $M = \operatorname{Ker}(A - \lambda)$이며, $\delta > 0$이 $\operatorname{Sp}(A) \cap (\eta - \delta, \eta + \delta) \subseteq \{\lambda\}$를 만족하면 $\lVert x - \operatorname{proj}_Mx \rVert \le \varepsilon/\delta$이다.
6. (나머지가 $0$일 때) $\varepsilon = 0$인 것은 정확히 $x$가 $A$의 고유벡터일 때이고, 그때 고윳값은 $\eta$이다.
7. (**둘째 점의 한계**) $w \in H$와 실수 $\zeta$가, $\langle z, w \rangle = 0$인 모든 $z \in D(A)$에서 $\langle Az, z \rangle \ge \zeta\lVert z \rVert^2$을 만족하면, $\operatorname{Sp}(A) \cap (-\infty, \zeta)$의 원소는 많아야 하나이다.
:::

:::english
$H$ is a Hilbert space with scalar field $\mathbb{C}$ and $A$ is a self-adjoint operator in $H$; operators and the spectrum are as in the entry on unbounded self-adjoint operators. Let $x \in D(A)$, $\lVert x \rVert = 1$ and put
$$
\begin{aligned}
\eta &= \langle Ax, x \rangle, \\
\varepsilon &= \lVert Ax - \eta x \rVert .
\end{aligned}
$$
$\eta$ is real. $Ax - \eta x$ is the **residual** of $x$.

**When to use it.** The approximate eigenvector $x$ lies in the domain $D(A)$ and the norm of $Ax$ can be computed. For a lower bound of the eigenvalue one must know separately beyond which point the nearest other spectral point lies.

**Procedure.** First, for a trial vector $y \in D(A)$, $y \ne 0_H$, compute $s_0 = \lVert y \rVert^2$, $s_1 = \langle Ay, y \rangle$, $s_2 = \lVert Ay \rVert^2$. For $x = \lVert y \rVert^{-1}y$ we have $\eta = s_1/s_0$ and $\varepsilon^2 = s_2/s_0 - \eta^2$. Second, (1) gives a spectral point within $\varepsilon$ of $\eta$. Third, obtain a bound for the next spectral point by (7) or in another way and use (3) or (4).

**When it fails.** If $x$ is only in the form domain and not in $D(A)$, $\varepsilon$ is not defined. (1) alone does not say which eigenvalue the spectral point in $[\eta - \varepsilon, \eta + \varepsilon]$ is, or whether it is an eigenvalue at all. If the distance to the next point is comparable to $\varepsilon$, the bounds in (3)–(5) are useless.

The following hold.

1. (**Nearby spectrum**) $\operatorname{Sp}(A) \cap [\eta - \varepsilon, \eta + \varepsilon] \ne \emptyset$. More generally, if $E$ is any real number and $r = \lVert Ax - Ex \rVert$, then $\operatorname{Sp}(A) \cap [E - r, E + r] \ne \emptyset$.
2. (The best number) $\varepsilon^2 = \lVert Ax \rVert^2 - \eta^2$, and $\lVert Ax - Ex \rVert^2 = \varepsilon^2 + (\eta - E)^2$ for every real $E$.
3. (**Temple's inequality**) If $\operatorname{Sp}(A)$ has a least element $\lambda_1$ and a real $\zeta > \eta$ satisfies $\operatorname{Sp}(A) \cap (\lambda_1, \zeta) = \emptyset$, then
   $$
   \eta - \frac{\varepsilon^2}{\zeta - \eta} \le \lambda_1 \le \eta .
   $$
4. (**Temple–Kato inequality**) Let $\alpha < \eta < \zeta$ be real. If $\varepsilon^2 < (\eta - \alpha)(\zeta - \eta)$, then $\operatorname{Sp}(A) \cap (\alpha, \zeta) \ne \emptyset$. If $\operatorname{Sp}(A) \cap (\alpha, \zeta) = \{\lambda\}$, then
   $$
   \eta - \frac{\varepsilon^2}{\zeta - \eta} \le \lambda \le \eta + \frac{\varepsilon^2}{\eta - \alpha} .
   $$
5. (**Error of the eigenvector**) If $\lambda$ is an eigenvalue of $A$, $M = \operatorname{Ker}(A - \lambda)$, and $\delta > 0$ satisfies $\operatorname{Sp}(A) \cap (\eta - \delta, \eta + \delta) \subseteq \{\lambda\}$, then $\lVert x - \operatorname{proj}_Mx \rVert \le \varepsilon/\delta$.
6. (Zero residual) $\varepsilon = 0$ exactly when $x$ is an eigenvector of $A$, and then the eigenvalue is $\eta$.
7. (**A bound for the second point**) If $w \in H$ and a real $\zeta$ satisfy $\langle Az, z \rangle \ge \zeta\lVert z \rVert^2$ for all $z \in D(A)$ with $\langle z, w \rangle = 0$, then $\operatorname{Sp}(A) \cap (-\infty, \zeta)$ has at most one element.
:::

## 직관

시험함수로 에너지를 계산하면 바닥상태의 위 한계가 나옵니다. 그 수가 참값에 얼마나 가까운지는 에너지만 보아서는 알 수 없습니다. 나머지 $Ax - \eta x$는 $x$가 고유벡터에서 얼마나 벗어났는지를 말해 주고, 참값을 모르고도 계산할 수 있습니다.

(1)은 간단한 대신 오차가 $\varepsilon$의 크기입니다. (3)과 (4)에서는 오차가 $\varepsilon^2$을 이웃한 스펙트럼까지의 거리로 나눈 것입니다. 벡터의 오차가 (5)처럼 $\varepsilon/\delta$일 때 에너지의 오차는 그 제곱의 크기이기 때문입니다. 대가로 다음 스펙트럼 점이 충분히 멀다는 것을 알아야 합니다.

(7)은 그 정보를 얻는 한 방법입니다. 한 방향을 뺀 나머지에서 에너지가 모두 $\zeta$ 이상이면 $\zeta$ 아래에는 스펙트럼이 둘 들어갈 자리가 없습니다. 이미 아는 작용소와 비교해 쓰면 됩니다.

## 증명

:::idea
구간 $(\alpha, \zeta)$에 스펙트럼이 없으면 가운뎃점 $c$에서 스펙트럼까지의 거리가 $\frac{\zeta - \alpha}{2}$ 이상이므로 $\lVert (A - c)x \rVert \ge \frac{\zeta - \alpha}{2}$이다. (2)로 이것을 풀면 $\varepsilon^2 \ge (\eta - \alpha)(\zeta - \eta)$이다. (3)과 (4)는 $\alpha$나 $\zeta$ 자리에 찾는 점을 넣은 것이다.
:::

:::hint
$\bigl(\frac{\zeta - \alpha}{2}\bigr)^2 - \bigl(\eta - \frac{\alpha + \zeta}{2}\bigr)^2 = (\eta - \alpha)(\zeta - \eta)$이다.
:::

:::hint
(7)에서 스펙트럼 점이 둘이면 거의 고유벡터인 단위벡터 둘을 잡고, 둘의 일차결합 가운데 $w$와 직교하는 것을 보라.
:::

:::proof
$H$에 단위벡터가 있으므로 $H \ne \{0_H\}$이고 유계가 아닌 자기수반작용소의 (5)를 쓸 수 있다.

**(2), (6).** $\langle Ax - \eta x, x \rangle = 0$이므로 $Ax - Ex = (Ax - \eta x) + (\eta - E)x$는 직교하는 두 벡터의 합이다. 노름의 제곱은 $\varepsilon^2 + (\eta - E)^2$이고, $E = 0$을 넣으면 첫 등식이다. $Ax = Ex$인 $E$가 있으면 두 항이 모두 $0$이므로 $\varepsilon = 0$, $E = \eta$이다. 거꾸로 $\varepsilon = 0$이면 $Ax = \eta x$이다.

**(1).** 교집합이 비었다고 하자. $\operatorname{Sp}(A)$는 공집합이 아닌 닫힌집합이므로 $E$에서 $\operatorname{Sp}(A)$까지의 거리 $d$는 $r$보다 크다. 그러면 (5)의 (v)에 의해 $r = \lVert (A - E)x \rVert \ge d > r$이 되어 모순이다.

**스펙트럼이 없는 구간.** $\alpha < \zeta$이고 $\operatorname{Sp}(A) \cap (\alpha, \zeta) = \emptyset$이라 하자. $c = \frac{\alpha + \zeta}{2}$에서 $\operatorname{Sp}(A)$까지의 거리는 $\frac{\zeta - \alpha}{2}$ 이상이므로 (5)의 (v)와 (2)에 의해
$$
\begin{aligned}
\Bigl(\frac{\zeta - \alpha}{2}\Bigr)^2 &\le \lVert (A - c)x \rVert^2 \\
&= \varepsilon^2 + (\eta - c)^2
\end{aligned}
$$
이고, 정리하면
$$
\varepsilon^2 \ge (\eta - \alpha)(\zeta - \eta)
$$
이다. 이것을 (가)라 하자.

**(3).** (5)의 (vi)에 의해 $\eta = \langle Ax, x \rangle \ge \lambda_1$이다. $\eta = \lambda_1$이면 왼쪽 부등식은 분명하다. $\lambda_1 < \eta < \zeta$이면 (가)를 $\alpha = \lambda_1$로 써서 $\eta - \lambda_1 \le \frac{\varepsilon^2}{\zeta - \eta}$이다.

**(4).** 첫 주장은 (가)의 대우이다. 둘째 주장에서 $\lambda < \eta$이면 $(\lambda, \zeta)$에 스펙트럼이 없으므로 (가)에 의해 $\varepsilon^2 \ge (\eta - \lambda)(\zeta - \eta)$이고, 오른쪽 부등식은 분명하다. $\lambda > \eta$이면 $(\alpha, \lambda)$에 스펙트럼이 없으므로 $\varepsilon^2 \ge (\eta - \alpha)(\lambda - \eta)$이고, 왼쪽 부등식은 분명하다. $\lambda = \eta$이면 둘 다 분명하다.

**(5).** $P = \operatorname{proj}_M$, $z = x - Px$라 하자. $Px \in M \subseteq D(A)$이므로 $z \in D(A) \cap M^\perp$이다. 유계가 아닌 자기수반작용소의 (8)에 의해 $A$는 $M$과 $M^\perp$로 나뉘고, $(A - \eta)z$는 $(A - \eta)x$의 $M^\perp$ 성분이므로 $\lVert (A - \eta)z \rVert \le \varepsilon$이다. $M^\perp = \{0_H\}$이면 $z = 0_H$이다. 아니면 $A_{M^\perp}$의 스펙트럼은 $\operatorname{Sp}(A)$에 포함된다. $|\lambda - \eta| < \delta$이면 $\lambda$는 $\operatorname{Sp}(A)$의 외딴 점이고, 그 항목의 (9)와 (5)의 (ii)에 의해 $\lambda \notin \operatorname{Sp}(A_{M^\perp})$이다. $|\lambda - \eta| \ge \delta$이면 $(\eta - \delta, \eta + \delta)$에 $\operatorname{Sp}(A)$의 점이 없다. 어느 경우에나 $\eta$에서 $\operatorname{Sp}(A_{M^\perp})$까지의 거리는 $\delta$ 이상이므로 $\delta\lVert z \rVert \le \lVert (A - \eta)z \rVert \le \varepsilon$이다.

**(7).** $E_1 < E_2 < \zeta$인 $E_1, E_2 \in \operatorname{Sp}(A)$가 있다고 하자. $0 < r \le 1$인 실수 $r$마다 (5)의 (iii)에 의해 $\lVert (A - E_j)x_j \rVert < r$인 단위벡터 $x_j \in D(A)$가 있다($j = 1, 2$). $E_1$, $E_2$는 실수이고 $\langle Ax_1, x_2 \rangle = \langle x_1, Ax_2 \rangle$이므로
$$
\begin{aligned}
&|(E_1 - E_2)\langle x_1, x_2 \rangle| \\
&\quad = |\langle x_1, (A - E_2)x_2 \rangle \\
&\qquad - \langle (A - E_1)x_1, x_2 \rangle| \\
&\quad \le 2r
\end{aligned}
$$
이다. 따라서 $|\langle x_1, x_2 \rangle| \le C_0r$이고 $C_0 = \frac{2}{E_2 - E_1}$이다. $|c_1|^2 + |c_2|^2 = 1$이고 $z = c_1x_1 + c_2x_2$가 $w$와 직교하는 $c_1, c_2 \in \mathbb{C}$가 있다. $2|c_1c_2| \le 1$이므로 $|\lVert z \rVert^2 - 1| \le C_0r$이다. 또 $Az = c_1E_1x_1 + c_2E_2x_2 + p$로 쓰면 $\lVert p \rVert \le 2r$이고, $\lVert z \rVert \le 2$이므로
$$
\begin{aligned}
\langle Az, z \rangle &\le |c_1|^2E_1 + |c_2|^2E_2 \\
&\quad + (|E_1| + |E_2|)C_0r + 4r \\
&\le E_2 + C_1r
\end{aligned}
$$
이다($C_1 = (|E_1| + |E_2|)C_0 + 4$). 가정에 의해 왼쪽은 $\zeta\lVert z \rVert^2 \ge \zeta - |\zeta|C_0r$ 이상이므로 $\zeta - E_2 \le (C_1 + |\zeta|C_0)r$이다. $r$을 작게 잡으면 모순이다.
:::

## 예시와 반례

:::example[사차 퍼텐셜의 바닥상태]
$\mathbf{L}^2(\mathbb{R}; \mathbb{C})$에서 $-\frac{1}{2}\mathsf{D}^2 + \frac{1}{2}x^2 + x^4$을 [[operators-from-semibounded-forms|아래로 유계인 형식이 정하는 작용소]]의 (5)의 (ii)로 정하고 $A$라 합시다. $V = \frac{1}{2}x^2 + x^4$이고 $y = J\varphi$, $\varphi(x) = e^{-x^2}$입니다.

**정의역.** $\varphi$와 그 도함수, $V\varphi$는 모두 제곱적분가능하므로, 형식의 정의역의 모든 $v$에서 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (ii)와 [[multiplication-by-unbounded-functions-in-l2|곱하는 작용소]]의 (3)의 (iii)에 의해
$$
a(v, y) = \langle v, J(-\tfrac{1}{2}\varphi'' + V\varphi) \rangle
$$
입니다. 곧 $y \in D(A)$이고 $Ay$는 $(1 - \frac{3}{2}x^2 + x^4)e^{-x^2}$이 주는 원소입니다.

**나머지.** 가우스 적분으로 $\eta = \frac{13}{16} = 0.8125$, $\varepsilon^2 = \frac{3}{32} = 0.09375$입니다. (1)만 쓰면 스펙트럼 점이 $[0.506, 1.119]$에 있다는 것뿐입니다.

**둘째 점.** $\eta_0, \eta_1, \dots$이 [[hermite-functions|에르미트 함수]]이고 $z \in D(A)$가 $J\eta_0$과 직교한다고 합시다. $b = \frac{1}{\sqrt{2}}(xz + \mathsf{D}z)$로 두면, 양 끝을 자른 $\chi(x/m)z$에서 부분적분하고 $m$을 키워 $\frac{1}{2}(\lVert \mathsf{D}z \rVert^2 + \lVert xz \rVert^2) = \lVert b \rVert^2 + \frac{1}{2}\lVert z \rVert^2$이고, 에르미트 함수의 (2)에 의해 $\langle b, J\eta_{n-1} \rangle = \sqrt{n}\,\langle z, J\eta_n \rangle$입니다. 그래서 $\lVert b \rVert^2 \ge \sum_{n \ge 1}n|\langle z, J\eta_n \rangle|^2 \ge \lVert z \rVert^2$이고
$$
\begin{aligned}
\langle Az, z \rangle &\ge \tfrac{1}{2}(\lVert \mathsf{D}z \rVert^2 + \lVert xz \rVert^2) \\
&\ge \tfrac{3}{2}\lVert z \rVert^2
\end{aligned}
$$
입니다. (7)에 의해 $\frac{3}{2}$ 아래의 스펙트럼 점은 많아야 하나이고, $\eta < \frac{3}{2}$이므로 그것은 $\lambda_1$입니다.

**결과.** (3)을 $\zeta = \frac{3}{2}$으로 쓰면
$$
\frac{119}{176} = 0.67613\ldots \le \lambda_1 \le 0.8125
$$
입니다. 큰 행렬로 계산한 값은 $0.80377$입니다. 시험함수 하나와 적분 몇 개로 참값이 들어 있는 구간을 증명한 것입니다.
:::

:::example[계산한 고유벡터를 보증하기]
$A$가 에르미트 행렬이고 컴퓨터가 단위벡터 $x$와 나머지의 크기 $\varepsilon = 10^{-6}$을 내놓았다고 합시다. 행렬의 크기만큼의 계산된 고윳값마다 (1)의 구간을 만들었더니 구간들이 서로 겹치지 않고 다른 구간들은 모두 $\eta$에서 $0.1$보다 멀다고 합시다. 그러면 구간마다 고윳값이 꼭 하나씩 있으므로 (4)에 의해 $\eta$의 오차는 약 $10^{-11}$ 이하이고 (5)에 의해 벡터의 오차는 약 $10^{-5}$ 이하입니다. 계산 과정을 믿을 필요 없이 행렬에 벡터를 한 번 곱해 보면 됩니다.
:::

:::counterexample[나머지가 작아도 고윳값이 없을 수 있다]
$\mathbf{L}^2(\mathbb{R}; \mathbb{C})$에서 $A_0 = -\frac{1}{2}\mathsf{D}^2$이고 $R > 0$일 때 $\varphi_R(x) = R^{-1/2}\varphi(x/R)$, $\varphi = \pi^{-1/4}e^{-x^2/2}$이라 합시다. $\lVert A_0J\varphi_R \rVert = R^{-2}\lVert A_0J\varphi \rVert$이므로 나머지는 $R$이 크면 얼마든지 작습니다. 그러나 $A_0$은 푸리에 변환으로 $2\pi^2\xi^2$을 곱하는 작용소여서 고윳값이 하나도 없습니다. (1)이 보장하는 것은 스펙트럼의 점이고 고윳값이 아닙니다.
:::

## 확인 질문

:::check[$\eta$ 대신 다른 실수 $E$로 나머지를 재면 (1)의 구간은 더 짧아질 수 있는가?]
없습니다. (2)에 의해 $\lVert Ax - Ex \rVert^2 = \varepsilon^2 + (\eta - E)^2 \ge \varepsilon^2$입니다. $\eta$가 반지름을 가장 작게 하는 수입니다.
:::

:::check[$\mathbb{C}^2$에서 $A$의 고윳값이 $\alpha < \zeta$일 때, 증명에서 얻은 부등식 $\varepsilon^2 \ge (\eta - \alpha)(\zeta - \eta)$는 등호인가?]
등호입니다. 고유벡터의 계수를 $\cos\theta$, $\sin\theta$라 하면 $\eta = \alpha\cos^2\theta + \zeta\sin^2\theta$, $\varepsilon^2 = (\zeta - \alpha)^2\cos^2\theta\sin^2\theta$이고, $(\eta - \alpha)(\zeta - \eta)$도 같은 값입니다. 그래서 템플 부등식의 상수는 더 좋게 할 수 없습니다.
:::
