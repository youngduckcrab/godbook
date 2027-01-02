---
title: 가토–렐리히 정리
title_en: The Kato–Rellich Theorem
aliases: [카토–렐리히 정리, 상대적으로 유계인 작용소, 상대 한계, 자기수반작용소의 섭동, Kato-Rellich theorem, relatively bounded operator, relative bound]
kind: theorem
field: functional-analysis
msc: ["47A55", "47B25", "81Q10"]
level: grad
summary: 자기수반작용소 A에 대칭작용소 B를 더할 때, B의 크기가 1보다 작은 상수에 A의 크기를 곱한 것과 벡터의 크기의 상수배로 눌리면 합은 A의 정의역에서 자기수반이다. 심은 그대로 심이고 아래로 유계인 성질도 남으며 그 한계를 식으로 준다. 상수가 1이면 성립하지 않을 수 있다.
requires: [unbounded-self-adjoint-operators, hilbert-space, invertible-operators-and-neumann-series, self-adjoint-operator, spectrum-of-a-self-adjoint-operator]
proof: full
sources:
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "§7, 정리 7.3 과 Remark 2–4, pp. 61–62"
    checked: original
    note: "출처는 상대 유계 (7.7)과 합의 자기수반성을 적고, ‖B(A ± iκ)⁻¹‖ < 1 과 노이만 급수로 증명한다(식 (7.8)–(7.10)). 심에 관한 (2)도 정리 7.3 에 들어 있고, 두 그래프 노름이 동치라는 것으로 증명한다. 상수가 1 일 때의 예 B = −A 는 Remark 4 에 있다. (1)의 증명은 출처의 방법을 따르고, (2)와 (3)의 증명은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "17장, Example: selfadjointness for Schrödinger operators, pp. 105–106"
    checked: original
    note: "유계인 실수값 퍼텐셜을 더한 슈뢰딩거 작용소가 H² 에서 자기수반이라는 것을 수반의 정의역을 직접 구하여 증명한다. 예시 '유계인 퍼텐셜'과 같은 결과이고, 이 항목은 (5)에서 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 스칼라가 $\mathbb{C}$인 [[hilbert-space|힐베르트 공간]]이고, 작용소, 대칭, 자기수반, 심, $A \ge m$의 뜻은 [[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 것이다.

**상대 유계.** $A$는 정의역이 $D(A)$인 자기수반작용소이고 $B$는 정의역이 $D(B)$인 대칭작용소이며 $D(A) \subseteq D(B)$라 하자. 실수 $\alpha, \beta \ge 0$이 모든 $x \in D(A)$에서
$$
\lVert Bx \rVert \le \alpha\lVert Ax \rVert + \beta\lVert x \rVert
$$
를 만족하면 $B$가 $A$에 대하여 **상수 $\alpha$, $\beta$로 상대적으로 유계**(relatively bounded)라 한다. $x \in D(A)$에서 $(A + B)x = Ax + Bx$로 정한 작용소를 $A + B$로 쓴다.

$B$가 $A$에 대하여 상수 $\alpha$, $\beta$로 상대적으로 유계이고 $\alpha < 1$이면 (1)–(3)이 성립한다.

1. (**가토–렐리히 정리**) $A + B$는 정의역 $D(A)$에서 자기수반이다.
2. (심) $A$의 심은 $A + B$의 심이다.
3. (아래로 유계) 실수 $c$가 $A \ge -c$를 만족하면 $A + B \ge -c - \gamma$이다. 여기서
   $$
   \gamma = \max\Bigl\{\frac{\beta}{1 - \alpha},\ \alpha|c| + \beta\Bigr\}
   $$
   이다.
4. ($\alpha = 1$) $D(A) \ne H$이고 $B = -A$이면 $B$는 상수 $1$, $0$으로 상대적으로 유계이지만 $A + B$는 자기수반이 아니고 닫혀 있지도 않다.
5. (유계인 $B$) $B \in \mathscr{L}(H)$가 [[self-adjoint-operator|자기수반]]이면 $B$는 상수 $0$, $\lVert B \rVert_{\mathrm{op}}$로 상대적으로 유계이다. 따라서 $A + B$는 $D(A)$에서 자기수반이고, $A \ge -c$이면 $A + B \ge -c - \lVert B \rVert_{\mathrm{op}}$이다.
:::

:::english
$H$ is a Hilbert space with scalar field $\mathbb{C}$; operators, symmetric, self-adjoint, cores and $A \ge m$ are as in the entry on unbounded self-adjoint operators.

**Relative boundedness.** Let $A$ be a self-adjoint operator with domain $D(A)$ and $B$ a symmetric operator with domain $D(B)$, $D(A) \subseteq D(B)$. If real $\alpha, \beta \ge 0$ satisfy
$$
\lVert Bx \rVert \le \alpha\lVert Ax \rVert + \beta\lVert x \rVert
$$
for all $x \in D(A)$, then $B$ is **relatively bounded** with respect to $A$ **with constants $\alpha$, $\beta$**. $A + B$ is the operator with $(A + B)x = Ax + Bx$ for $x \in D(A)$.

If $B$ is relatively bounded with respect to $A$ with constants $\alpha$, $\beta$ and $\alpha < 1$, then (1)–(3) hold.

1. (**Kato–Rellich theorem**) $A + B$ is self-adjoint on the domain $D(A)$.
2. (Cores) A core of $A$ is a core of $A + B$.
3. (Bounded below) If a real $c$ satisfies $A \ge -c$, then $A + B \ge -c - \gamma$, where
   $$
   \gamma = \max\Bigl\{\frac{\beta}{1 - \alpha},\ \alpha|c| + \beta\Bigr\} .
   $$
4. ($\alpha = 1$) If $D(A) \ne H$ and $B = -A$, then $B$ is relatively bounded with constants $1$, $0$, but $A + B$ is not self-adjoint and not even closed.
5. (Bounded $B$) If $B \in \mathscr{L}(H)$ is self-adjoint, then $B$ is relatively bounded with constants $0$, $\lVert B \rVert_{\mathrm{op}}$. Hence $A + B$ is self-adjoint on $D(A)$, and $A + B \ge -c - \lVert B \rVert_{\mathrm{op}}$ if $A \ge -c$.
:::

## 직관

$-\frac{1}{2}\operatorname{lap}$이 자기수반이라는 것은 푸리에 변환으로 바로 보입니다. 퍼텐셜을 곱하는 것이 자기수반이라는 것도 쉽습니다. 어려운 것은 둘의 합입니다. 푸리에 변환에서는 퍼텐셜이 곱셈이 아니고, 원래 자리에서는 미분이 곱셈이 아니기 때문입니다.

이 정리는 둘 가운데 하나가 다른 하나보다 확실히 작으면 합을 걱정하지 않아도 된다고 말합니다. "작다"는 것은 작용소의 노름이 작다는 뜻이 아닙니다. $B$는 유계가 아니어도 되고, $A$가 크게 만드는 벡터에서는 $B$도 크게 만들어도 됩니다. 다만 그 비율이 $1$보다 작아야 합니다.

증명에서 허수 $ik$를 크게 잡는 것이 요점입니다. $k$가 크면 $\beta\lVert x \rVert$는 $\lVert (A - ik)x \rVert$에 견주어 사라지고, 남는 비율 $\alpha$가 $1$보다 작으므로 노이만 급수가 수렴합니다. 퍼텐셜이 아래로 얼마나 깊어지는지를 재는 (3)에서는 같은 계산을 실수 $-k$로 합니다.

## 증명

:::idea
$(A + B - z) = (i_H + B(A - z)^{-1})(A - z)$이다. $z = \pm ik$에서 $\lVert B(A - z)^{-1} \rVert_{\mathrm{op}} \le \alpha + \beta/k$이므로 $k$가 크면 괄호는 가역이고 $A + B - z$의 상은 $H$이다.
:::

:::hint
$\lVert A(A - ik)^{-1} \rVert_{\mathrm{op}} \le 1$이고 $\lVert (A - ik)^{-1} \rVert_{\mathrm{op}} \le 1/k$이다.
:::

:::hint
(3)에서 $k > c$이면 $A(A + k)^{-1} = i_H - k(A + k)^{-1}$의 스펙트럼은 어느 구간에 있는가?
:::

:::proof
$A + B$는 조밀한 $D(A)$에서 정의된 대칭작용소이다.

**(1).** $k > 0$이고 $z = ik$ 또는 $z = -ik$라 하자. 유계가 아닌 자기수반작용소의 (2)에 의해 $x \in D(A)$에서 $\lVert (A - z)x \rVert^2 = \lVert Ax \rVert^2 + k^2\lVert x \rVert^2$이다. 그래서 $R = (A - z)^{-1}$이라 하면 모든 $h \in H$에서 $\lVert ARh \rVert \le \lVert h \rVert$이고 $\lVert Rh \rVert \le k^{-1}\lVert h \rVert$이며
$$
\begin{aligned}
\lVert BRh \rVert &\le \alpha\lVert ARh \rVert + \beta\lVert Rh \rVert \\
&\le \Bigl(\alpha + \frac{\beta}{k}\Bigr)\lVert h \rVert
\end{aligned}
$$
이다. $k > \frac{\beta}{1 - \alpha}$로 잡으면 $\lVert BR \rVert_{\mathrm{op}} < 1$이므로 [[invertible-operators-and-neumann-series|노이만 급수]]의 (3)의 (ii)에 의해 $i_H + BR$는 가역이다. $x \in D(A)$에서
$$
(A + B - z)x = (i_H + BR)(A - z)x
$$
이고 $(A - z)$의 상은 $H$이므로 $A + B - z$의 상도 $H$이다. 판정 (3)의 (i)을 $c = k$로 쓰면 $A + B$는 자기수반이다.

**(2).** $D$가 $A$의 심이고 $x \in D(A)$, $\varepsilon > 0$이라 하자. $(x, Ax)$는 $A$를 $D$로 제한한 것의 극한쌍이므로 $\lVert x - x' \rVert < \varepsilon$이고 $\lVert A(x - x') \rVert < \varepsilon$인 $x' \in D$가 있고, 이때
$$
\begin{aligned}
&\lVert (A + B)(x - x') \rVert \\
&\quad \le (1 + \alpha)\lVert A(x - x') \rVert \\
&\qquad + \beta\lVert x - x' \rVert \\
&\quad \le (1 + \alpha + \beta)\varepsilon
\end{aligned}
$$
이다. 따라서 $A + B$를 $D$로 제한한 것의 폐포는 $A + B$를 포함하고, $A + B$는 닫혀 있으므로 둘은 같다.

**(3).** $H = \{0_H\}$이면 보일 것이 없다. $H \ne \{0_H\}$이고 $k > c + \gamma$라 하자. $\gamma \ge 0$이므로 $k > c$이고, $\operatorname{Sp}(A) \subseteq [-c, \infty)$이므로 $-k \notin \operatorname{Sp}(A)$이다. $R = (A + k)^{-1}$은 유계인 자기수반작용소이고, 유계가 아닌 자기수반작용소의 (5)의 (iv)에 의해 $\operatorname{Sp}(R)$의 원소는 $0$이거나 $E \ge -c$인 $(E + k)^{-1}$이므로 $\operatorname{Sp}(R) \subseteq [0, (k - c)^{-1}]$이다. 그러므로 $\lVert R \rVert_{\mathrm{op}} \le (k - c)^{-1}$이고, $AR = i_H - kR$의 스펙트럼은 $1$과 $1 - \frac{k}{k - c} = -\frac{c}{k - c}$ 사이(끝점을 포함한다)에 있다. [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (4)에 의해 $\lVert AR \rVert_{\mathrm{op}} \le \max\{1, \frac{|c|}{k - c}\}$이다.

$k - c > \frac{\beta}{1 - \alpha}$이므로 $\alpha + \frac{\beta}{k - c} < 1$이고, $k - c > \alpha|c| + \beta$이므로 $\frac{\alpha|c| + \beta}{k - c} < 1$이다. 따라서
$$
\begin{aligned}
\lVert BR \rVert_{\mathrm{op}} &\le \alpha\lVert AR \rVert_{\mathrm{op}} \\
&\quad + \beta\lVert R \rVert_{\mathrm{op}} \\
&\le \max\Bigl\{\alpha + \frac{\beta}{k - c}, \\
&\qquad\quad \frac{\alpha|c| + \beta}{k - c}\Bigr\} \\
&< 1
\end{aligned}
$$
이다. 그러면 $A + B + k = (i_H + BR)(A + k)$는 $D(A)$에서 $H$로 가는 전단사이고 그 역 $R(i_H + BR)^{-1}$은 유계이므로 $-k \notin \operatorname{Sp}(A + B)$이다. $k > c + \gamma$인 모든 $k$에서 그러므로 $\operatorname{Sp}(A + B) \subseteq [-c - \gamma, \infty)$이고, 유계가 아닌 자기수반작용소의 (5)의 (vi)에 의해 $A + B \ge -c - \gamma$이다.

**(4).** $\lVert Bx \rVert = \lVert Ax \rVert$이므로 상수는 $1$과 $0$이다. $A + B$는 $D(A)$에서 값이 늘 $0_H$인 작용소이다. $x$가 $H$의 아무 벡터이든 $D(A)$의 원소로 얼마든지 가깝게 어림되므로 $(x, 0_H)$은 극한쌍이다. $D(A) \ne H$이므로 $A + B$는 닫혀 있지 않고, 자기수반도 아니다.

**(5).** $\lVert Bx \rVert \le \lVert B \rVert_{\mathrm{op}}\lVert x \rVert$이고, $B$는 정의역이 $H$인 대칭작용소이다. $\alpha = 0$으로 (1)을 쓴다. $A \ge -c$이면 $\langle (A + B)x, x \rangle \ge -c\lVert x \rVert^2 - \lVert B \rVert_{\mathrm{op}}\lVert x \rVert^2$이다.
:::

## 예시와 반례

:::example[유계인 퍼텐셜]
$A_0 = -\frac{1}{2}\operatorname{lap}$을 $\mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$에서 생각하고, $V$가 상자마다 적분가능하며 $|V| \le \beta$인 실수값 함수라 합시다. (5)에 의해 $A_0 + \mathsf{M}_V$는 같은 정의역에서 자기수반이고 $-\beta$를 아래 한계로 갖습니다. 유한한 우물이나 장벽처럼 $V$가 불연속이어도 정의역은 바뀌지 않습니다.
:::

:::example[한계 γ가 그대로 나오는 경우]
$H = \mathbb{C}$이고 $A = c_*$, $B = -\alpha c_* - \beta$가 실수를 곱하는 작용소라 합시다($c_* > 0$, $0 < \alpha < 1$, $0 \le \beta \le (1 - \alpha)c_*$). $A \ge c_*$이므로 $c = -c_*$이고, $A + B = c_* - (\alpha c_* + \beta)$입니다. 이때 (3)의 $\gamma$는 둘째 값 $\alpha|c| + \beta$이고, $-c - \gamma$가 바로 $A + B$의 값이므로 더 작게 할 수 없습니다. $|c|$를 $c$로 바꾸면 틀린 식이 됩니다. $\beta = 0$이면 $\gamma$가 $0$이 되어 $A + B \ge c_*$라고 말하게 되지만 실제 값은 $(1 - \alpha)c_*$입니다.
:::

:::counterexample[조건은 필요조건이 아니다]
$D(A) \ne H$이고 $B = -3A$이면 $B$의 상수는 $3$보다 작게 할 수 없습니다. $\lVert Ax \rVert$가 $\lVert x \rVert$에 견주어 얼마든지 커질 수 있기 때문입니다. 그래도 $A + B = -2A$는 $D(A)$에서 자기수반입니다. 상수가 $1$ 이상일 때 이 정리는 아무 말도 하지 않을 뿐이고, 합이 자기수반이 아니라고 말하지는 않습니다.
:::

## 확인 질문

:::check[$B$가 모든 $\alpha > 0$에서 어떤 $\beta_\alpha$로 상대적으로 유계이면, 어떤 실수 $g$에서 $A + gB$가 자기수반인가?]
모든 실수 $g$에서 자기수반입니다. $gB$의 상수는 $|g|\alpha$, $|g|\beta_\alpha$이고, $\alpha < \frac{1}{|g|}$로 잡으면 되기 때문입니다($g = 0$이면 $A$입니다). 결합상수의 크기에 제한이 없습니다.
:::

:::check[$\lVert Bx \rVert^2 \le \alpha^2\lVert Ax \rVert^2 + \beta^2\lVert x \rVert^2$을 보였다면 이 정리를 쓸 수 있는가?]
쓸 수 있습니다. 오른쪽은 $(\alpha\lVert Ax \rVert + \beta\lVert x \rVert)^2$ 이하이므로 같은 상수로 상대적으로 유계입니다.
:::
