---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[1/n 꼴의 수들의 완비화]
$X = \left\{\dfrac{1}{n} : n \in \mathbb{N}\right\}$에 $\mathbb{R}$의 보통 거리의 부분공간 거리를 주자. $Y = X \cup \{0\}$에도 보통 거리의 부분공간 거리를 주고, $e : X \to Y$를 $e(x) = x$인 함수라 하자.

1. $(Y, e)$가 $X$의 완비화임을 보여라.
2. $f\!\left(\dfrac{1}{n}\right) = n$으로 정한 함수 $f : X \to \mathbb{R}$는 연속이지만, $F \circ e = f$인 연속함수 $F : Y \to \mathbb{R}$는 없음을 보여라. [[extension-to-the-completion]]의 (3)과 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** 보통 거리를 준 $\mathbb{R}$은 완비이고([[complete-metric-space]]의 (2)) $X$에서 $\mathbb{R}$로의 포함함수는 거리를 보존한다. 따라서 [[metric-completion]]의 (5)에 의해 $\overline{X} = Y$임을 보이면 된다. 폐포는 $\mathbb{R}$에서의 폐포이고, [[closure-in-a-metric-space|거리공간의 폐포에 관한 항목]]의 (1)로 판정한다.

$X \subseteq \overline{X}$이다. $r > 0$이면 $\dfrac{1}{n} < r$인 자연수 $n$이 있으므로([[archimedean-property]]의 (3)) $0 \in \overline{X}$이다. 이제 $y \notin Y$라 하고, $X$와 만나지 않는 $y$ 둘레의 열린 공을 찾는다.

- $y < 0$이면 반지름 $-y$인 공의 점은 모두 음수이므로 $X$와 만나지 않는다.
- $y > 1$이면 반지름 $y - 1$인 공의 점은 모두 $1$보다 크므로 $X$와 만나지 않는다.
- $0 < y < 1$이면 $\dfrac{1}{y} > 1$이고 $\dfrac{1}{y}$은 자연수가 아니다. 아르키메데스 성질의 (4)에 의해 $n < \dfrac{1}{y} < n + 1$인 자연수 $n$이 있고, $\dfrac{1}{n+1} < y < \dfrac{1}{n}$이다. $r = \min\left\{y - \dfrac{1}{n+1},\ \dfrac{1}{n} - y\right\}$로 두면 $B(y, r)$의 점은 모두 $\dfrac{1}{n+1}$과 $\dfrac{1}{n}$ 사이에 있으므로 $X$와 만나지 않는다.

$y = 1$은 $X$의 원소이다. 따라서 $\overline{X} = Y$이다.

**2.** $n$이 자연수일 때 $\dfrac{1}{n}$에서 $X$의 다른 점까지의 거리는 $\dfrac{1}{n} - \dfrac{1}{n+1}$ 이상이다. 그래서 반지름이 이 수인 $X$의 열린 공은 $\left\{\dfrac{1}{n}\right\}$이고, $X$의 모든 부분집합은 열린집합이다. 따라서 $f$는 연속이다.

연속함수 $F : Y \to \mathbb{R}$가 $F \circ e = f$를 만족한다고 하자. $n$번째 항이 $\dfrac{1}{n}$인 수열은 $Y$에서 $0$으로 수렴하므로 [[continuity-preserves-convergence|연속함수와 수열의 수렴에 관한 정리]]의 (2)에 의해 $n$번째 항이 $F\!\left(\dfrac{1}{n}\right) = n$인 수열은 $F(0)$으로 수렴한다. 그런데 이 수열은 유계가 아니므로 수렴하지 않는다. 모순이다.

연장의 정리는 $f$가 립시츠일 것을 가정한다. 이 $f$는 립시츠가 아니다. $\left|f\!\left(\dfrac{1}{n}\right) - f\!\left(\dfrac{1}{n+1}\right)\right| = 1$인데 두 점의 거리 $\dfrac{1}{n(n+1)}$은 얼마든지 작아지기 때문이다.
:::

:::exercise[완비화의 지름]
$X$를 공집합이 아닌 거리공간, $(Y, e)$를 $X$의 완비화라 하자.

1. $X$가 유계인 것은 정확히 $Y$가 유계일 때임을 보여라.
2. $X$가 유계이면 $\operatorname{diam} Y = \operatorname{diam} X$임을 보여라.
:::

:::solution
$e$는 거리를 보존하므로 두 점 사이의 거리의 집합이 같다. 곧 [[diameter]]의 기호로 $D(e(X)) = D(X)$이다. 같은 항목의 (1)에 의해 $X$가 유계인 것은 정확히 $e(X)$가 $Y$에서 유계일 때이고, 그때 상한을 견주면 $\operatorname{diam} e(X) = \operatorname{diam} X$이다. 또 $e(X)$는 $Y$에서 조밀하므로 $\overline{e(X)} = Y$이다.

**1.** $Y$가 유계이면 그 공집합이 아닌 부분집합 $e(X)$도 유계이고(지름의 (4)), 따라서 $X$도 유계이다. 거꾸로 $X$가 유계이면 $e(X)$가 유계이고, 지름의 (6)에 의해 그 폐포 $Y$도 유계이다.

**2.** 지름의 (6)에 의해
$$
\begin{aligned}
\operatorname{diam} Y &= \operatorname{diam} \overline{e(X)} \\
&= \operatorname{diam} e(X) = \operatorname{diam} X
\end{aligned}
$$
이다.
:::

:::exercise[두 단계로 하는 완비화]
$X$, $W$를 거리공간이라 하고, $u : X \to W$가 거리를 보존하며 $u(X)$가 $W$에서 조밀하다고 하자. $(Z, g)$를 $W$의 완비화라 하자.

1. $(Z, g \circ u)$가 $X$의 완비화임을 보여라.
2. $\mathbb{Q}$에 $p$진 거리를 주고, 분모가 $p$의 거듭제곱인 유리수 전체의 집합을 $D = \left\{\dfrac{a}{p^k} : a \in \mathbb{Z},\ k \ge 0\right\}$이라 하자. $D$는 $\mathbb{Q}$에서 조밀함을 보이고, $(L, j)$가 $(\mathbb{Q}, |\cdot|_p)$의 완비화이면 $(L, j|_D)$는 거리공간 $D$의 완비화임을 보여라.
:::

:::solution
**1.** $Z$는 완비이고, [[metric-completion]]의 (1)의 (ii)에 의해 $g \circ u$는 거리를 보존한다. 조밀한 것은 같은 항목의 (2)로 확인한다. $z \in Z$이고 $r > 0$이라 하자. $g(W)$가 $Z$에서 조밀하므로 $d_Z(g(w), z) < \dfrac{r}{2}$인 $w \in W$가 있고, $u(X)$가 $W$에서 조밀하므로 $d_W(u(x), w) < \dfrac{r}{2}$인 $x \in X$가 있다. $g$는 거리를 보존하므로
$$
\begin{aligned}
&d_Z(g(u(x)), z) \\
&\ \le d_Z(g(u(x)), g(w)) + d_Z(g(w), z) \\
&\ = d_W(u(x), w) + d_Z(g(w), z) < r
\end{aligned}
$$
이다. 따라서 세 조건이 모두 성립한다.

**2.** 포함함수 $D \to \mathbb{Q}$는 거리를 보존한다. $q$가 유리수이고 $r > 0$이라 하자. $p^{-n} < r$인 자연수 $n$을 잡는다. [[exponent-of-a-prime-in-a-rational-number]]의 (2)에 의해 $p \nmid b$인 정수 $b$와 정수 $a$, $k \ge 0$이 있어 $q = \dfrac{a}{p^k b}$이다($q = 0$이면 $a = 0$, $b = 1$, $k = 0$이다). $\gcd(b, p^{n+k}) = 1$이므로 [[inverse-modulo-n]]의 (1)에 의해 $bc \equiv 1 \pmod{p^{n+k}}$인 정수 $c$가 있다. $\dfrac{ac}{p^k} \in D$이고
$$
q - \frac{ac}{p^k} = \frac{a(1 - bc)}{p^k b}
$$
이므로, $|a|_p \le 1$, $|b|_p = 1$, $|1 - bc|_p \le p^{-(n+k)}$에서
$$
\left|q - \frac{ac}{p^k}\right|_p \le p^k \cdot p^{-(n+k)} = p^{-n} < r
$$
이다. 따라서 $D$는 $\mathbb{Q}$에서 조밀하다.

[[completion-of-a-field-with-absolute-value]]의 (1)에 의해 $(L, j)$는 거리공간 $\mathbb{Q}$의 완비화이므로, 1을 $X = D$, $W = \mathbb{Q}$와 포함함수 $u$에 쓰면 $(L, j|_D)$는 $D$의 완비화이다.

$D$는 체가 아니다. 예를 들어 $1 + p \in D$의 역수는 $D$에 없다. 그래도 거리공간으로서의 완비화는 체 $L$이다.
:::

:::exercise[값이 1에서 0으로 바뀌는 함수의 연장]
$p$를 소수, $(L, j)$를 $(\mathbb{Q}, |\cdot|_p)$의 완비화라 하자. 유리수 $q$에 대하여, $|q|_p \le 1$이면 $g(q) = 1$, $|q|_p > 1$이면 $g(q) = 0$으로 정한 함수 $g : \mathbb{Q} \to \mathbb{R}$를 생각한다.

1. $\mathbb{Q}$에 $p$진 거리, $\mathbb{R}$에 보통 거리를 주면 $g$는 $\dfrac{1}{p}$-립시츠임을 보여라.
2. $G \circ j = g$인 연속함수 $G : L \to \mathbb{R}$를 구하여라. 이런 $G$는 하나뿐인가?
3. 보통 거리에서 같은 식으로, $|q|_\infty \le 1$이면 $1$, $|q|_\infty > 1$이면 $0$으로 정한 함수 $\mathbb{Q} \to \mathbb{R}$는 립시츠인가?
:::

:::solution
**1.** $q$, $q'$이 유리수라 하자. $g(q) = g(q')$이면 부등식은 분명하다. $g(q) \ne g(q')$이면 $|q|_p \le 1 < |q'|_p$라 해도 된다. [[p-adic-absolute-value]]의 (2)의 (iii)에 의해 $|q'|_p \ge p$이고, 두 값이 다르므로 [[non-archimedean-absolute-value]]의 (2)의 (i)에 의해 $|q - q'|_p = |q'|_p \ge p$이다. 따라서
$$
|g(q) - g(q')| = 1 \le \frac{1}{p}\,|q - q'|_p
$$
이다.

**2.** $y \in L$에 대하여, $|y|_L \le 1$이면 $G(y) = 1$, $|y|_L > 1$이면 $G(y) = 0$으로 정한다. 모든 유리수 $q$에서 $|j(q)|_L = |q|_p$이므로 $G \circ j = g$이다. [[completion-of-a-field-with-absolute-value]]의 (4)에 의해 $|\cdot|_L$은 비아르키메데스 절댓값이고 그 값의 집합은 $|\cdot|_p$의 값의 집합과 같다. 그래서 $|y|_L > 1$이면 $|y|_L \ge p$이고, 1의 논법이 $L$에서 그대로 통하여 $G$는 $\dfrac{1}{p}$-립시츠이다. 립시츠 사상은 연속이다([[lipschitz-map]]의 (3)).

이런 $G$는 하나뿐이다. $j(\mathbb{Q})$가 $L$에서 조밀하므로 [[extension-to-the-completion]]의 (1)에 의해 $j$와 합성한 것이 같은 두 연속함수는 같다.

**3.** 립시츠가 아니다. 자연수 $n$에 대하여 $1$과 $1 + \dfrac{1}{n}$에서의 값의 차는 $1$인데 두 점의 거리는 $\dfrac{1}{n}$이다. $K$가 립시츠 상수이면 모든 $n$에서 $1 \le \dfrac{K}{n}$, 곧 $n \le K$이어야 하므로 [[archimedean-property]]의 (1)과 어긋난다. $p$진 거리에서는 절댓값이 $1$ 이하인 수와 $1$보다 큰 수가 서로 $p$ 이상 떨어져 있어 이런 일이 없다.
:::

:::exercise[ℚ(√2) 의 두 절댓값과 완비화]
$K = \mathbb{Q}(\sqrt{2}) \subseteq \mathbb{R}$라 하고, $\alpha = x + y\sqrt{2}$($x$, $y$는 유리수)의 켤레를 $\alpha' = x - y\sqrt{2}$로 쓰자. $\mathbb{R}$에는 보통 절댓값을 준다. $K$ 위에 $|\alpha|_{\mathrm a} = |\alpha|$, $|\alpha|_{\mathrm b} = |\alpha'|$으로 두 절댓값을 정한다.

1. $j_{\mathrm a}(\alpha) = \alpha$, $j_{\mathrm b}(\alpha) = \alpha'$으로 정한 $j_{\mathrm a}, j_{\mathrm b} : K \to \mathbb{R}$에 대하여, $(\mathbb{R}, j_{\mathrm a})$는 $(K, |\cdot|_{\mathrm a})$의 완비화이고 $(\mathbb{R}, j_{\mathrm b})$는 $(K, |\cdot|_{\mathrm b})$의 완비화임을 보여라.
2. $F \circ j_{\mathrm a} = j_{\mathrm b}$인 연속함수 $F : \mathbb{R} \to \mathbb{R}$는 없음을 보여라. 이것이 [[completion-of-a-field-with-absolute-value]]의 (3)의 (ii)와 어긋나지 않는 까닭은 무엇인가?
3. $n$번째 항이 $(\sqrt{2} - 1)^n$인 $K$의 수열은 $|\cdot|_{\mathrm a}$로는 코시 수열이고 $|\cdot|_{\mathrm b}$로는 코시 수열이 아님을 보여라.
:::

:::solution
**1.** [[quadratic-field-in-reals|실수 속의 이차 수체]]의 (2)의 (i)에 의해 켤레를 대응시키는 함수는 $K$에서 $K$로의 환 동형사상이고 유리수를 고정한다. 따라서 $j_{\mathrm a}$와 $j_{\mathrm b}$는 $1$을 $1$로 보내는 환 준동형이고, [[absolute-value-on-a-field]]의 (5)에 의해 $|\cdot|_{\mathrm a}$와 $|\cdot|_{\mathrm b}$는 $K$ 위의 절댓값이다. 정의에 의해 $|j_{\mathrm a}(\alpha)| = |\alpha|_{\mathrm a}$, $|j_{\mathrm b}(\alpha)| = |\alpha|_{\mathrm b}$이다. $\mathbb{R}$은 완비이다. 두 상 $j_{\mathrm a}(K)$와 $j_{\mathrm b}(K)$는 모두 $\mathbb{Q}$를 포함하고 $\mathbb{Q}$는 $\mathbb{R}$에서 조밀하므로([[dense-subsets-of-the-reals]]의 (2)) 두 상도 조밀하다. 체의 완비화의 세 조건이 모두 성립한다.

**2.** 그런 $F$가 있다고 하자. 모든 유리수 $q$에서 $F(q) = F(j_{\mathrm a}(q)) = j_{\mathrm b}(q) = q$이다. $F$와 $\mathbb{R}$의 항등함수는 연속이고 $\mathbb{Q}$에서 같다. $\mathbb{R}$은 포함함수와 함께 $\mathbb{Q}$의 완비화이므로([[metric-completion]]의 (4)) [[extension-to-the-completion]]의 (1)에 의해 $F$는 항등함수이다. 그런데 $F(\sqrt{2}) = j_{\mathrm b}(\sqrt{2}) = -\sqrt{2} \ne \sqrt{2}$이다. 모순이다.

(3)의 (ii)는 **같은** 절댓값이 주어진 체의 두 완비화를 견준다. $(\mathbb{R}, j_{\mathrm a})$와 $(\mathbb{R}, j_{\mathrm b})$는 체 $K$는 같지만 서로 다른 절댓값에 대한 완비화이므로 그 정리의 가정에 맞지 않는다. 완비화를 말할 때는 체 $L$뿐 아니라 $j$와 절댓값을 함께 말해야 한다.

**3.** $\beta = \sqrt{2} - 1$로 두면 $0 < \beta < 1$이고, $|\beta^n|_{\mathrm a} = \beta^n$은 $0$으로 수렴한다. 따라서 이 수열은 $|\cdot|_{\mathrm a}$로 $0$에 수렴하고 코시 수열이다. 한편 $|\beta|_{\mathrm b} = |-\sqrt{2} - 1| = 1 + \sqrt{2} > 1$이므로 $|\beta^n|_{\mathrm b} = (1 + \sqrt{2})^n$은 유계가 아니다([[geometric-sequence-limit]]의 (3)). [[continuity-of-field-operations]]의 (6)의 (i)에 의해 코시 수열의 절댓값은 유계이므로, 이 수열은 $|\cdot|_{\mathrm b}$로 코시 수열이 아니다.
:::

:::exercise[2 의 거듭제곱으로 만든 5진 코시 수열]
자연수 $n$에 대하여 $a_n = 2^{5^n}$으로 두자. 곧 $a_1 = 2^5 = 32$이고 $a_{n+1} = a_n^5$이다.

1. 모든 자연수 $n$에서 $|a_n^2 + 1|_5 \le 5^{-(n+1)}$임을 보여라.
2. $(a_n)$은 $5$진 거리의 코시 수열이지만 어떤 유리수로도 $5$진으로 수렴하지 않음을 보여라. 이것은 $\mathbb{Q}$가 $|\cdot|_5$로 완비가 아니라는 다른 증명이다.
3. $(L, j)$가 $(\mathbb{Q}, |\cdot|_5)$의 완비화이면 $y^2 = -1$인 $y \in L$이 있음을 보여라.
:::

:::solution
**1.** $n$에 대한 귀납으로 보인다. $n = 1$이면 $a_1^2 + 1 = 1025 = 5^2 \cdot 41$이므로 $|a_1^2 + 1|_5 = 5^{-2}$이다. $n$에서 성립한다고 하고 $u = a_n^2$으로 두자. $u$는 정수이고 [[p-adic-absolute-value]]의 (3)의 (ii)에 의해 $5^{n+1} \mid u + 1$이며, 특히 $u \equiv -1 \pmod 5$이다. $a_{n+1}^2 = u^5$이고
$$
\begin{aligned}
&u^5 + 1 \\
&\ = (u + 1)(u^4 - u^3 + u^2 - u + 1)
\end{aligned}
$$
이다. $u \equiv -1 \pmod 5$이므로 둘째 인수는 $1 + 1 + 1 + 1 + 1 = 5 \equiv 0 \pmod 5$이다([[congruence-arithmetic|합동식의 계산]]의 (1), (4), (5)). 따라서
$$
|a_{n+1}^2 + 1|_5 \le \frac{1}{5}\,|a_n^2 + 1|_5 \le 5^{-(n+2)}
$$
이다.

**2.** $a_{n+1} - a_n = a_n(a_n^4 - 1) = a_n(a_n^2 - 1)(a_n^2 + 1)$이고 앞의 두 인수는 정수이므로 1에 의해
$$
|a_{n+1} - a_n|_5 \le |a_n^2 + 1|_5 \le 5^{-(n+1)}
$$
이다. 오른쪽은 $0$으로 수렴하므로 이웃한 두 항의 거리도 $0$으로 수렴한다. $5$진 거리는 초거리이므로 [[cauchy-sequences-in-ultrametric-space]]의 (1)에 의해 $(a_n)$은 코시 수열이다.

$(a_n)$이 유리수 $r$로 $5$진으로 수렴한다고 하자. [[continuity-of-field-operations]]의 (2)에 의해 $n$번째 항이 $a_n^2$인 수열은 $r^2$으로 수렴한다. 한편 1과 같은 항목의 (1)에 의해 이 수열은 $-1$로 수렴한다. 극한은 하나뿐이므로 $r^2 = -1$이다. 유리수의 제곱은 $0$ 이상이므로 모순이다.

**3.** $j$는 거리를 보존하므로 $n$번째 항이 $j(a_n)$인 수열은 $L$의 코시 수열이고([[metric-completion]]의 (1)의 (iii)), $L$이 완비이므로 어떤 $y \in L$로 수렴한다. 절댓값과 극한의 (2)에 의해 $n$번째 항이 $j(a_n)^2 = j(a_n^2)$인 수열은 $y^2$으로 수렴한다. 또 $|j(a_n^2) - j(-1)|_L = |a_n^2 + 1|_5$는 $0$으로 수렴하므로 이 수열은 $j(-1) = -1$로도 수렴한다. 따라서 $y^2 = -1$이다.
:::
