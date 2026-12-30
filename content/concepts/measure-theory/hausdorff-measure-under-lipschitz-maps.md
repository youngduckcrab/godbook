---
title: 립시츠·횔더 사상과 하우스도르프 측도
title_en: Hausdorff Measure under Lipschitz and Hölder Maps
aliases: [립시츠 사상과 하우스도르프 차원, 닮음과 하우스도르프 측도, Lipschitz maps and Hausdorff dimension, scaling property of Hausdorff measure]
kind: theorem
field: measure-theory
msc: ["28A78"]
level: undergrad
summary: "두 점의 거리를 상수배와 거듭제곱으로 누르는 사상은 하우스도르프 측도와 차원도 그만큼 누른다. 립시츠 사상은 차원을 키우지 않고, 거리를 위아래로 상수배 안에 묶는 사상은 차원을 지키며, 닮음은 s차원 측도를 닮음비의 s제곱 배로 바꾼다."
requires: [injective-surjective-bijective, inverse-function, image-and-preimage, absolute-value, real-power, square-root-exists, metric-space, metric-space-examples, diameter, lipschitz-map, euclidean-metric-on-rn, rn-identifications-and-concatenation, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals, hausdorff-measure, hausdorff-dimension, null-set-of-reals, cantor-set-is-null]
proof: full
sources:
  - ref: semmes-hausdorff-measure
    loc: "17절 (17.1)–(17.4) (p.17), 19절 (19.1)–(19.3) (p.18), 40절 (40.1), (40.6)–(40.8) (p.36–37)"
    checked: original
    note: "출처 17절은 k-립시츠 사상에서 (17.2)로 지름을 누르고 (17.3), (17.4)를 얻는다. 40절은 (40.1)로 정한 차수가 a 인 립시츠 사상에서 (40.6)–(40.8)을 적는다. (1)은 (40.6)–(40.8)과 같은 부등식이고, 출처의 지수 aα 와 α 를 s 와 s/α 로 바꾸어 적었다. (2)는 (17.4)와 그 아래 문장이다. (3)은 (19.2), (19.3)의 두 상수를 따로 둔 것이다."
  - ref: nechba-hausdorff-measure-introduction
    loc: "3.2절 Proposition 3 (p.17), Proposition 5 (p.19), Proposition 6 (p.20); 3.4절 Proposition 8 ii) (p.22–23)"
    checked: original
    note: "Proposition 6 은 립시츠 사상에서의 부등식, Proposition 5 는 닮음에서의 등식, Proposition 3 은 평행이동과 양의 배율이다. (4)는 Proposition 5 와 Proposition 8 ii), (5)의 (i)과 (ii)는 Proposition 3 의 내용이다. 이 항목은 닮음을 집합 E 위에서만 정해진 사상으로 두고, (4)를 (3)에서 얻는다."
  - ref: michelucci-hausdorff-examples
    loc: "Lemma 2.5 (p.4), 2절의 마지막 문단 (p.6)"
    checked: original
    note: "양수배와 등거리 변환에서 하우스도르프 차원이 변하지 않는다고 증명 없이 적는다. (5)의 (ii)와 (4)의 차원에 관한 부분이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간과 부분공간 거리는 [[metric-space]], [[metric-space-examples]]의 것이고, 상 $f(E)$는 [[image-and-preimage|상과 역상]]의 것이다. 립시츠 사상은 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 것이고, 양수의 실수 거듭제곱은 [[real-power]]의 것이다. $s$-지름값 $\operatorname{dm}_s$, $\mathscr{H}^s_\delta$, 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이고 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이다. $[0, \infty]$의 곱셈은 [[extended-nonnegative-reals]]의 것이다. 아래에서 $(X, d_X)$, $(Y, d_Y)$는 거리공간이고, $E \subseteq X$이며, $f : E \to Y$는 함수이다. $s$는 $0$ 이상인 실수이고 $\delta$, $L$, $\alpha$, $c$, $r$은 양의 실수이다.

1. (횔더 부등식을 만족하는 사상) $E$의 서로 다른 모든 두 점 $x$, $y$에서
   $$
   d_Y(f(x), f(y)) \le L\, d_X(x, y)^{\alpha}
   $$
   라 하자. 그러면
   - (i) $U$가 $E$의 부분집합이고 유계이면 $f(U)$는 유계이고 $\operatorname{dm}_{s/\alpha}(f(U)) \le L^{s/\alpha} \operatorname{dm}_s(U)$이다. $U \ne \emptyset$이고 $\operatorname{diam} U \le \delta$이면 $\operatorname{diam} f(U) \le L\delta^{\alpha}$이다.
   - (ii) $\eta = L\delta^{\alpha}$이면 $\mathscr{H}^{s/\alpha}_\eta(f(E)) \le L^{s/\alpha} \mathscr{H}^s_\delta(E)$이고
     $$
     \mathscr{H}^{s/\alpha}(f(E)) \le L^{s/\alpha} \mathscr{H}^s(E)
     $$
     이다.
   - (iii) $\dim_{\mathrm H} f(E) \le \dfrac{1}{\alpha} \dim_{\mathrm H} E$이다.
2. (립시츠 사상) 모든 $x, y \in E$에서 $d_Y(f(x), f(y)) \le L\, d_X(x, y)$이면
   $$
   \mathscr{H}^s(f(E)) \le L^s \mathscr{H}^s(E)
   $$
   이고 $\dim_{\mathrm H} f(E) \le \dim_{\mathrm H} E$이다.
3. (거리를 위아래로 묶는 사상) 모든 $x, y \in E$에서 $c\, d_X(x, y) \le d_Y(f(x), f(y)) \le L\, d_X(x, y)$이면
   $$
   \begin{aligned}
   c^s \mathscr{H}^s(E) &\le \mathscr{H}^s(f(E)) \\
   &\le L^s \mathscr{H}^s(E)
   \end{aligned}
   $$
   이고 $\dim_{\mathrm H} f(E) = \dim_{\mathrm H} E$이다.
4. (닮음) 모든 $x, y \in E$에서 $d_Y(f(x), f(y)) = r\, d_X(x, y)$이면 $\mathscr{H}^s(f(E)) = r^s \mathscr{H}^s(E)$이고 $\dim_{\mathrm H} f(E) = \dim_{\mathrm H} E$이다. 특히 $r = 1$, 곧 $f$가 거리를 보존하면 $\mathscr{H}^s(f(E)) = \mathscr{H}^s(E)$이다.
5. ($\mathbb{R}$, $\mathbb{R}^n$에서의 예) $n$은 자연수이고, $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다.
   - (i) (평행이동) $E \subseteq \mathbb{R}^n$이고 $a \in \mathbb{R}^n$이면 $\{x + a : x \in E\}$의 $\mathscr{H}^s$와 $\dim_{\mathrm H}$는 $E$의 것과 같다.
   - (ii) (스칼라배) $E \subseteq \mathbb{R}^n$이고 $\lambda$가 $0$이 아닌 실수이면 $\mathscr{H}^s(\{\lambda x : x \in E\}) = |\lambda|^s \mathscr{H}^s(E)$이고 두 집합의 $\dim_{\mathrm H}$는 같다.
   - (iii) ($\mathbb{R}$과 $\mathbb{R}^1$, $\mathbb{R} \times \mathbb{R}$와 $\mathbb{R}^2$) [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]]의 (2)의 $te_1$과 (3)의 $\varphi$에 대하여, $E \subseteq \mathbb{R}$이면 $\{te_1 : t \in E\} \subseteq \mathbb{R}^1$의 $\mathscr{H}^s$와 $\dim_{\mathrm H}$는 $E$의 것과 같고, 유클리드 거리 $d_E$를 준 $\mathbb{R} \times \mathbb{R}$의 부분집합 $G$에 대하여 $\varphi(G) \subseteq \mathbb{R}^2$의 $\mathscr{H}^s$와 $\dim_{\mathrm H}$는 $G$의 것과 같다.

립시츠 상수가 $0$인 사상에는 (2)를 $0$보다 큰 아무 $L$로 쓰면 된다([[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (1)).
:::

:::english
Metric spaces and subspace metrics are as in the entries on metric spaces and their examples, and the image $f(E)$ is as in the entry on images and preimages. Lipschitz maps are as in the entry on Lipschitz maps between metric spaces, and real powers of positive numbers are as in the entry on real powers. The $s$-diameter value $\operatorname{dm}_s$, $\mathscr{H}^s_\delta$ and the Hausdorff measure $\mathscr{H}^s$ are as in the entry on Hausdorff measure, and the Hausdorff dimension $\dim_{\mathrm H}$ is as in its own entry. Multiplication in $[0, \infty]$ is as in the entry on extended nonnegative real numbers. Below, $(X, d_X)$ and $(Y, d_Y)$ are metric spaces, $E \subseteq X$, and $f : E \to Y$ is a function. The number $s$ is real and $\ge 0$, and $\delta$, $L$, $\alpha$, $c$, $r$ are positive real numbers.

1. (Maps satisfying a Hölder inequality) Suppose that
   $$
   d_Y(f(x), f(y)) \le L\, d_X(x, y)^{\alpha}
   $$
   for all distinct points $x$, $y$ of $E$. Then:
   - (i) If $U$ is a bounded subset of $E$, then $f(U)$ is bounded and $\operatorname{dm}_{s/\alpha}(f(U)) \le L^{s/\alpha} \operatorname{dm}_s(U)$. If $U \ne \emptyset$ and $\operatorname{diam} U \le \delta$, then $\operatorname{diam} f(U) \le L\delta^{\alpha}$.
   - (ii) With $\eta = L\delta^{\alpha}$ we have $\mathscr{H}^{s/\alpha}_\eta(f(E)) \le L^{s/\alpha} \mathscr{H}^s_\delta(E)$, and
     $$
     \mathscr{H}^{s/\alpha}(f(E)) \le L^{s/\alpha} \mathscr{H}^s(E).
     $$
   - (iii) $\dim_{\mathrm H} f(E) \le \dfrac{1}{\alpha} \dim_{\mathrm H} E$.
2. (Lipschitz maps) If $d_Y(f(x), f(y)) \le L\, d_X(x, y)$ for all $x, y \in E$, then
   $$
   \mathscr{H}^s(f(E)) \le L^s \mathscr{H}^s(E)
   $$
   and $\dim_{\mathrm H} f(E) \le \dim_{\mathrm H} E$.
3. (Maps bounding distances from both sides) If $c\, d_X(x, y) \le d_Y(f(x), f(y)) \le L\, d_X(x, y)$ for all $x, y \in E$, then
   $$
   \begin{aligned}
   c^s \mathscr{H}^s(E) &\le \mathscr{H}^s(f(E)) \\
   &\le L^s \mathscr{H}^s(E)
   \end{aligned}
   $$
   and $\dim_{\mathrm H} f(E) = \dim_{\mathrm H} E$.
4. (Similarities) If $d_Y(f(x), f(y)) = r\, d_X(x, y)$ for all $x, y \in E$, then $\mathscr{H}^s(f(E)) = r^s \mathscr{H}^s(E)$ and $\dim_{\mathrm H} f(E) = \dim_{\mathrm H} E$. In particular, if $r = 1$, that is, if $f$ preserves distances, then $\mathscr{H}^s(f(E)) = \mathscr{H}^s(E)$.
5. (Examples in $\mathbb{R}$ and $\mathbb{R}^n$) Let $n$ be a natural number, and give $\mathbb{R}$ the standard metric and $\mathbb{R}^n$ the Euclidean metric.
   - (i) (Translations) If $E \subseteq \mathbb{R}^n$ and $a \in \mathbb{R}^n$, then $\{x + a : x \in E\}$ has the same $\mathscr{H}^s$ and $\dim_{\mathrm H}$ as $E$.
   - (ii) (Scalar multiples) If $E \subseteq \mathbb{R}^n$ and $\lambda$ is a nonzero real number, then $\mathscr{H}^s(\{\lambda x : x \in E\}) = |\lambda|^s \mathscr{H}^s(E)$, and the two sets have the same $\dim_{\mathrm H}$.
   - (iii) ($\mathbb{R}$ and $\mathbb{R}^1$, $\mathbb{R} \times \mathbb{R}$ and $\mathbb{R}^2$) Let $te_1$ and $\varphi$ be as in (2) and (3) of the entry on identifications with $\mathbb{R}^1$ and $\mathbb{R}^2$. If $E \subseteq \mathbb{R}$, then $\{te_1 : t \in E\} \subseteq \mathbb{R}^1$ has the same $\mathscr{H}^s$ and $\dim_{\mathrm H}$ as $E$; and for a subset $G$ of $\mathbb{R} \times \mathbb{R}$ with the Euclidean metric $d_E$, the set $\varphi(G) \subseteq \mathbb{R}^2$ has the same $\mathscr{H}^s$ and $\dim_{\mathrm H}$ as $G$.

For a map with Lipschitz constant $0$, apply (2) with any $L$ greater than $0$ (part (1) of the entry on Lipschitz maps).
:::

## 직관

덮개는 사상을 타고 옮겨집니다. $E$를 덮는 집합들을 $f$로 보내면 $f(E)$를 덮는 집합들이 됩니다. $f$가 거리를 많아야 $L$배로 늘리면 덮는 집합의 지름도 많아야 $L$배가 되고, 지름의 $s$제곱은 많아야 $L^s$배가 됩니다. 모두 더하고 하한을 잡아도 이 배수는 그대로 남습니다. 이것이 (2)의 전부입니다.

횔더 부등식 $d(f(x), f(y)) \le L\,d(x, y)^\alpha$에서 $\alpha < 1$이면 가까운 두 점이 꽤 멀리 벌어질 수 있습니다. 지름 $\delta$가 $L\delta^\alpha$로 바뀌므로, 원래 지수 $s$로 재던 것은 옮긴 뒤 지수 $s/\alpha$로 재야 같은 크기가 됩니다. 그래서 차원이 많아야 $1/\alpha$배로 커질 수 있습니다.

거꾸로도 거리를 묶을 수 있으면 역함수에 같은 말을 써서 차원이 같아집니다. 특히 닮음은 차원을 바꾸지 않고, $s$차원 측도를 닮음비의 $s$제곱 배로 바꿉니다. 길이는 $r$배, 넓이는 $r^2$배가 되는 것과 같은 규칙입니다.

## 증명

:::idea
$E$의 부분집합들로 된 $E$의 $\delta$-덮개열을 $f$로 옮긴다. 나머지는 (1)을 $\alpha = 1$로 쓰거나 역함수에 쓴 것이다.
:::

:::hint
$X$의 집합으로 덮으면 $f$가 정해지지 않은 점이 섞인다. [[hausdorff-measure]]의 (6)의 (i)에 의해 $E$의 부분집합으로만 덮어도 된다.
:::

:::hint
(3)의 가정에서 $f$는 단사이고, $f(E)$에서 $E$로의 역함수는 거리를 많아야 $1/c$배로 늘린다.
:::

:::proof
"측도 (n)"은 [[hausdorff-measure]]의 번호, "차원 (n)"은 [[hausdorff-dimension]]의 번호, "거듭제곱 (n)"은 [[real-power]]의 번호이다. $E$의 $\mathscr{H}^s$는 $E$를 거리공간 $E$의 부분집합으로 보아 정하나 $X$의 부분집합으로 보아 정하나 같다(측도 (6)의 (ii)).

**(1).** (i) $U = \emptyset$이면 $f(U) = \emptyset$이고 양쪽이 $0$이다. $U$가 한 점 집합이면 $f(U)$도 한 점 집합이므로 유계이고 지름이 $0$이다. $s = 0$이면 부등식은 $1 \le L^0 \cdot 1$이고, $0 < s$이면 양쪽이 $0$이다. $U$에 서로 다른 두 점이 있다고 하고 $u = \operatorname{diam} U$로 두면 $0 < u$이다. $x, y \in U$가 서로 다르면 $d_X(x, y) \le u$이므로 거듭제곱 (6)의 (ii)에 의해 $d_Y(f(x), f(y)) \le Lu^{\alpha}$이고, $x = y$이면 왼쪽이 $0$이다. [[diameter]]의 (1)과 (2)의 (iii)에 의해 $f(U)$는 유계이고 $\operatorname{diam} f(U) \le Lu^{\alpha}$이다. 측도 (1)의 (iii)과 거듭제곱 (4)에 의해
$$
\begin{aligned}
&\operatorname{dm}_{s/\alpha}(f(U)) \le (Lu^{\alpha})^{s/\alpha} \\
&\quad = L^{s/\alpha} u^{s} = L^{s/\alpha} \operatorname{dm}_s(U)
\end{aligned}
$$
이다($s = 0$이면 $u^0 = 1 = \operatorname{dm}_0(U)$이다). 또 $u \le \delta$이면 $Lu^{\alpha} \le L\delta^{\alpha}$이고, 한 점 집합일 때는 $0 \le L\delta^{\alpha}$이다.

(ii) $(U_i)$가 모든 항이 $E$의 부분집합인 $E$의 $\delta$-덮개열이면, (i)에 의해 $i$번째 항이 $f(U_i)$인 집합열은 $f(E)$의 $\eta$-덮개열이다. [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 (5)에 의해
$$
\begin{aligned}
\mathscr{H}^{s/\alpha}_\eta(f(E)) &\le \sum_{i=1}^{\infty} \operatorname{dm}_{s/\alpha}(f(U_i)) \\
&\le L^{s/\alpha} \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i)
\end{aligned}
$$
이다. 측도 (6)의 (i)에 의해 이런 덮개열만으로 하한을 잡아도 $\mathscr{H}^s_\delta(E)$이고, $0 < L^{s/\alpha}$이므로 첫째 부등식이 성립한다. 그 오른쪽은 $L^{s/\alpha}\mathscr{H}^s(E)$ 이하이다. 모든 양의 실수 $\eta$는 $\delta = (\eta/L)^{1/\alpha}$로 두면 $L\delta^{\alpha}$와 같으므로, $\eta$에 대한 상한을 잡으면 둘째 부등식이 성립한다.

(iii) $\dim_{\mathrm H} E = \infty$이면 오른쪽이 $\infty$이다. $\dim_{\mathrm H} E < s$인 실수 $s$에서는 차원 (1)에 의해 $\mathscr{H}^s(E) = 0$이고, (ii)에 의해 $\mathscr{H}^{s/\alpha}(f(E)) = 0$이므로 $\dim_{\mathrm H} f(E) \le s/\alpha$이다. $\dim_{\mathrm H} E$보다 큰 모든 실수 $s$에서 성립하므로 결론이 나온다.

**(2).** $x \ne y$이면 $d_X(x, y)^1 = d_X(x, y)$이므로 (1)을 $\alpha = 1$로 쓴 것이다.

**(3).** 오른쪽 부등식은 (2)이다. $f(x) = f(y)$이면 $c\, d_X(x, y) \le 0$이므로 $x = y$이고, $f$는 단사이다. $g : f(E) \to E$를 $f$의 역함수라 하면 모든 $u, v \in f(E)$에서 $d_X(g(u), g(v)) \le \frac{1}{c}\, d_Y(u, v)$이므로, (2)에 의해 $\mathscr{H}^s(E) \le c^{-s} \mathscr{H}^s(f(E))$이고 $\dim_{\mathrm H} E \le \dim_{\mathrm H} f(E)$이다. 양쪽에 $c^s$를 곱하면 왼쪽 부등식이 된다.

**(4).** (3)을 $c = L = r$로 쓴다.

**(5).** (i)과 (ii)는 [[euclidean-metric-on-rn]]의 (2)에 의해 각각 $r = 1$, $r = |\lambda|$인 (4)이다. (iii)은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]]의 (2)와 (3)에 의해 두 사상이 거리를 보존하므로 $r = 1$인 (4)이다.
:::

## 예시와 반례

:::example[칸토어의 삼분 집합의 왼쪽 조각]
[[cantor-set-is-null|칸토어의 삼분 집합]] $C$를 $\frac13$로 줄인 집합 $\{x/3 : x \in C\}$는 $\mathbb{R}$에서 비가 $\frac13$인 닮음의 상이므로, (4)에 의해 차원이 $C$와 같고 $\mathscr{H}^s$의 값은 $3^{-s}\mathscr{H}^s(C)$입니다. $s = \frac{\ln 2}{\ln 3}$이면 $3^{-s} = \frac12$이므로 이 조각의 값은 $C$의 값의 절반입니다.
:::

:::example[제곱근 함수와 횔더 부등식]
$E = [0, 1]$이고 $f(x) = \sqrt{x}$라 합시다. $0 \le y < x \le 1$이면 $(\sqrt{x} - \sqrt{y})^2 \le (\sqrt{x} - \sqrt{y})(\sqrt{x} + \sqrt{y}) = x - y$이므로 $|f(x) - f(y)| \le |x - y|^{1/2}$이고, (1)을 $L = 1$, $\alpha = \frac12$로 쓸 수 있습니다. (iii)은 $\dim_{\mathrm H} f(E) \le 2 \dim_{\mathrm H} E$라고만 말합니다. 그런데 $f(E) = [0, 1] = E$이므로 차원은 그대로입니다. (1)이 주는 것은 위에서 누르는 부등식이고, 등호가 아닐 수 있습니다.
:::

:::counterexample[립시츠 사상이 차원을 지킨다는 추측]
(2)의 부등식은 등호가 아닐 수 있습니다. $f : \mathbb{N} \to \mathbb{R}$가 상수함수이면 $\mathscr{H}^0(\mathbb{N}) = \infty$이지만 $\mathscr{H}^0(f(\mathbb{N})) = 1$입니다. 차원이 줄어드는 예는 이산 거리에서 나옵니다. 가산집합은 영집합인데 $\mathbb{R}$은 영집합이 아니므로([[null-set-of-reals|ℝ 의 영집합]]의 (3)과 (7)) $\mathbb{R}$은 가산이 아닙니다. 그래서 $\mathbb{R}$에 이산 거리를 주면 $0$ 이상인 모든 $s$에서 $\mathscr{H}^s(\mathbb{R}) = \infty$이고([[hausdorff-measure]]의 (8)) 차원이 $\infty$인데, 이것을 한 점으로 보내는 상수함수의 상은 차원이 $0$입니다. (3)처럼 아래쪽에서도 거리를 묶어야 차원이 지켜집니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2$의 집합 $E$가 $\mathscr{H}^{3/2}(E) = 1$이면 $E$를 $4$배로 늘린 집합의 $\mathscr{H}^{3/2}$는 얼마인가?]
$4^{3/2} = 8$입니다((5)의 (ii)). 차원은 $\frac32$로 그대로입니다. 길이라면 $4$배, 넓이라면 $16$배가 되었을 것이고, $\frac32$차원 측도는 그 사이인 $8$배가 됩니다.
:::

:::check[(1)의 증명에서 $E$의 부분집합으로 된 덮개열만 쓴 까닭은 무엇인가?]
$f$는 $E$ 위에서만 정해져 있고 부등식도 $E$의 점에서만 성립합니다. $X$의 집합 $U_i$가 $E$ 밖의 점을 가지면 $f(U_i)$라는 말이 뜻을 잃습니다. $U_i \cap E$로 바꾸어도 여전히 $E$를 덮고 지름값이 커지지 않으므로 잃는 것이 없습니다.
:::
