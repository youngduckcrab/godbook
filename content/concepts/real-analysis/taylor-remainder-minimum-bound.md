---
title: 두 가지로 누르는 테일러 나머지
title_en: Two Bounds for the Second-Order Taylor Remainder
aliases: [이차 테일러 나머지의 어림, 테일러 나머지의 최소 꼴, second-order Taylor remainder bound, "min(B₃|y|³/6, B₂y²)"]
kind: lemma
field: real-analysis
msc: ["26A24", "41A58"]
level: undergrad
summary: "실수 전체에서 세 번 미분가능한 h 가 |h″| ≤ B₂, |h‴| ≤ B₃ 를 만족하면, h(x + y) 에서 h(x) + h′(x)y + h″(x)y²/2 를 뺀 나머지의 크기는 B₃|y|³/6 과 B₂y² 가운데 작은 쪽을 넘지 않는다. 일차까지만 뺀 나머지의 크기는 B₂y²/2 이하이다. 앞의 상한은 y 가 작을 때, 뒤의 상한은 y 가 클 때 쓴다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, interval, factorial-from-zero, derivative, higher-derivative, taylor-polynomial, taylor-theorem, smooth-transition-polynomial]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, 정리 1 의 증명의 식 (2)–(4) (p.3, 145–162줄); 3. The Lindeberg–Feller CLT, 식 (6)과 그 뒤 (p.5, 229–247줄)"
    checked: original
    note: "출처는 f, f′, f″, f‴ 이 유계인 세 번 미분가능한 f 에 테일러 정리를 써서 이차까지 뺀 나머지를 (f″(C) − f″(S))X²/(2n) 꼴로 적고(식 (2)), |X| ≤ δ√n 인 곳에서는 f‴ 의 유계로 εX²/(2n) 이하, |X| > δ√n 인 곳에서는 |f″| ≤ M 으로 MX²/n 이하임을 쓴다(식 (3), (4)). 이 항목의 (3)은 두 어림을 자르는 자리 없이 최솟값 하나로 적은 것이다. B₂y² 은 식 (4)의 어림과 같은 것이고, B₃|y|³/6 은 식 (3)의 평균값 정리 대신 셋째 도함수의 라그랑주 나머지를 쓴 것이다."
  - ref: lebl-basic-analysis
    loc: "4.3절 Taylor's theorem 의 4.3.2절 Taylor's theorem: Theorem 4.3.2 (p.172)"
    checked: original
    note: "증명이 쓰는 라그랑주 꼴의 나머지항은 이 정리의 것이다. 이 사이트의 테일러 정리 항목이 그 증명을 싣는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$k$번 미분가능과 $k$계 도함수는 [[higher-derivative|고계 도함수]]의 것이고, $h^{(1)}$, $h^{(2)}$, $h^{(3)}$을 $h'$, $h''$, $h'''$으로 쓴다. 두 실수의 최소 $\min\{a, b\}$와 절댓값은 [[absolute-value]]의 것이다. $h : \mathbb{R} \to \mathbb{R}$가 두 번 미분가능하고, 실수 $B_2$가 모든 실수 $t$에서 $|h''(t)| \le B_2$를 만족한다고 하자. 실수 $x$, $y$에 대하여
$$
\begin{aligned}
R_1(x, y) &= h(x + y) - h(x) \\
&\quad - h'(x)\,y, \\
R_2(x, y) &= R_1(x, y) \\
&\quad - \frac{1}{2}h''(x)\,y^2
\end{aligned}
$$
으로 쓴다(이 항목 안에서만 쓰는 이름이다). 모든 실수 $x$, $y$에서 다음이 성립한다.

1. (일차까지 뺀 나머지) $|R_1(x, y)| \le \dfrac{B_2\,y^2}{2}$이다.
2. (이차까지 뺀 나머지, 둘째 도함수로) $|R_2(x, y)| \le B_2\,y^2$이다.
3. (이차까지 뺀 나머지, 두 가지로) 여기에 더해 $h$가 세 번 미분가능하고 실수 $B_3$이 모든 실수 $t$에서 $|h'''(t)| \le B_3$을 만족하면
   $$
   \begin{aligned}
   &|R_2(x, y)| \\
   &\quad \le \min\Bigl\{\frac{B_3\,|y|^3}{6},\ B_2\,y^2\Bigr\}
   \end{aligned}
   $$
   이다.
4. (자르는 자리를 정한 꼴) $B_2$, $B_3$이 $0$ 이상인 실수이고 $c$가 $0$ 이상인 실수이면, $|y| \le c$일 때 $\min\bigl\{\frac{B_3|y|^3}{6}, B_2y^2\bigr\} \le \dfrac{B_3\,c}{6}\,y^2$이고, $c < |y|$일 때 $\min\bigl\{\frac{B_3|y|^3}{6}, B_2y^2\bigr\} \le B_2\,y^2$이다.
:::

:::english
$k$ times differentiable functions and $k$th derivatives are those of the entry on higher derivatives, and we write $h'$, $h''$, $h'''$ for $h^{(1)}$, $h^{(2)}$, $h^{(3)}$. The minimum $\min\{a, b\}$ of two real numbers and the absolute value are those of the entry on absolute values. Let $h : \mathbb{R} \to \mathbb{R}$ be twice differentiable, and let $B_2$ be a real number with $|h''(t)| \le B_2$ for every real $t$. For real numbers $x$, $y$ write
$$
\begin{aligned}
R_1(x, y) &= h(x + y) - h(x) \\
&\quad - h'(x)\,y, \\
R_2(x, y) &= R_1(x, y) \\
&\quad - \frac{1}{2}h''(x)\,y^2
\end{aligned}
$$
(names used only in this entry). For all real numbers $x$, $y$ the following hold.

1. (Remainder after the linear part) $|R_1(x, y)| \le \dfrac{B_2\,y^2}{2}$.
2. (Remainder after the quadratic part, by the second derivative) $|R_2(x, y)| \le B_2\,y^2$.
3. (Remainder after the quadratic part, in two ways) If in addition $h$ is three times differentiable and a real number $B_3$ satisfies $|h'''(t)| \le B_3$ for every real $t$, then
   $$
   \begin{aligned}
   &|R_2(x, y)| \\
   &\quad \le \min\Bigl\{\frac{B_3\,|y|^3}{6},\ B_2\,y^2\Bigr\}.
   \end{aligned}
   $$
4. (Form with a cut-off) If $B_2$, $B_3$ are real numbers $\ge 0$ and $c$ is a real number $\ge 0$, then $\min\bigl\{\frac{B_3|y|^3}{6}, B_2y^2\bigr\} \le \dfrac{B_3\,c}{6}\,y^2$ when $|y| \le c$, and $\min\bigl\{\frac{B_3|y|^3}{6}, B_2y^2\bigr\} \le B_2\,y^2$ when $c < |y|$.
:::

## 직관

$h(x + y)$를 $x$ 근처의 이차식 $h(x) + h'(x)y + \frac{1}{2}h''(x)y^2$으로 어림할 때, $y$가 작으면 오차는 $|y|^3$ 정도로 아주 작습니다. 그런데 $y$가 크면 $|y|^3$은 $y^2$보다 훨씬 커서 이 어림은 쓸모가 줄어듭니다. 그때는 욕심을 줄여 "이차항까지 넣은 것이나 넣지 않은 것이나 차는 $y^2$ 정도"라고만 말하는 편이 낫습니다. (3)은 두 말을 한 줄에 담은 것입니다. $B_3 > 0$이면 두 상한은 $|y| = 6B_2/B_3$에서 같습니다. $|y|$가 그 이하이면 앞의 것이 뒤의 것을 넘지 않고, 그보다 크면 뒤의 것이 더 작습니다.

이것이 쓸모 있는 까닭은 확률변수의 기댓값에 있습니다. $y$ 자리에 분산이 있는 확률변수를 넣으면 $y^2$의 기댓값은 있지만 $|y|^3$의 기댓값은 없을 수 있습니다. 최솟값은 $B_2y^2$을 넘지 않으므로 기댓값이 언제나 있고, 값이 작은 곳에서는 $|y|^3$의 이득을 그대로 누립니다. (4)는 그 이득을 $|y| \le c$인 곳과 아닌 곳으로 나누어 적은 꼴입니다.

## 증명

:::idea
[[taylor-theorem|테일러 정리]]의 나머지 어림을 $n = 1$과 $n = 2$에 쓴다. (2)는 $n = 1$의 어림에 이차항의 크기 $\frac{1}{2}B_2y^2$을 더해 얻는다.
:::

:::hint
(2)에서는 셋째 도함수를 쓸 수 없습니다. $R_2$와 $R_1$의 차가 무엇인지 보세요.
:::

:::proof
$x$, $y$를 실수라 하자. $\mathbb{R}$은 구간이고([[interval]]의 (2)) $h$는 두 번 미분가능하다. [[taylor-polynomial|테일러 다항식]]의 (1)에 의해 $T_1^{x}h(x + y) = h(x) + h'(x)\,y$이고, 같은 항목의 (2)와 $2! = 2$에 의해 $T_2^{x}h(x + y) = h(x) + h'(x)\,y + \frac{1}{2}h''(x)\,y^2$이다. 따라서 $R_1(x, y) = h(x + y) - T_1^x h(x + y)$이고 $R_2(x, y) = h(x + y) - T_2^x h(x + y)$이다.

**1의 증명.** [[taylor-theorem|테일러 정리]]의 (4)를 $\mathbb{R}$ 위의 $h$와 $n = 1$, $K = B_2$, 두 점 $x$와 $x + y$에 쓰면 $|R_1(x, y)| \le B_2|y|^2/2! = B_2y^2/2$이다. $y = 0$이면 두 점이 같고 양변이 $0$이다.

**2의 증명.** $R_2(x, y) = R_1(x, y) - \frac{1}{2}h''(x)\,y^2$이므로 [[triangle-inequality|삼각부등식]]과 (1)에 의해
$$
\begin{aligned}
&|R_2(x, y)| \\
&\quad \le |R_1(x, y)| + \frac{1}{2}|h''(x)|\,y^2 \\
&\quad \le \frac{B_2\,y^2}{2} + \frac{B_2\,y^2}{2} \\
&\quad = B_2\,y^2
\end{aligned}
$$
이다.

**3의 증명.** 테일러 정리의 (4)를 $n = 2$, $K = B_3$에 쓰면 $3! = 6$이므로 $|R_2(x, y)| \le B_3|y|^3/6$이다. 이것과 (2)를 함께 쓰면 [[absolute-value]]의 (10)에 의해 $|R_2(x, y)|$는 두 수의 최소 이하이다.

**4의 증명.** 최소는 두 수 각각의 이하이다. $c < |y|$일 때의 부등식은 이것뿐이다. $|y| \le c$이면 $|y|^3 = |y|\,y^2 \le c\,y^2$이고 $0 \le B_3$이므로 최소는 $\frac{B_3|y|^3}{6} \le \frac{B_3c}{6}y^2$ 이하이다.
:::

## 예시와 반례

:::example[이차식에서는 나머지가 0 이다]
$h(t) = \alpha t^2 + \beta t + \gamma$($\alpha$, $\beta$, $\gamma$는 실수)이면 $h''(t) = 2\alpha$, $h'''(t) = 0$이므로 $B_2 = 2|\alpha|$, $B_3 = 0$으로 둘 수 있습니다. (3)은 $R_2(x, y) = 0$이라고 말하고, 직접 계산해도 그렇습니다. 이때 $R_1(x, y) = \alpha y^2$이므로 $|R_1(x, y)| = B_2y^2/2$이고, (1)에서는 모든 $x$, $y$에서 등호가 성립합니다.
:::

:::example[이음 함수에서 두 상한이 자리를 바꾸는 곳]
[[smooth-transition-polynomial|매끄러운 이음 다항식]]의 $p$에서는 $B_2 = 84/(5\sqrt{5})$, $B_3 = 105/2$로 둘 수 있습니다. $x = 0$이면 $p(0) = p'(0) = p''(0) = 0$이므로 $R_2(0, y) = p(y)$이고, (3)은
$$
p(y) \le \min\Bigl\{\frac{35|y|^3}{4},\ \frac{84\,y^2}{5\sqrt{5}}\Bigr\}
$$
이라고 말합니다. 두 상한은 $|y| = 6B_2/B_3 = 48/(25\sqrt{5})$, 약 $0.859$에서 같습니다. $y = 1/2$이면 앞의 상한은 $35/32$, 뒤의 상한은 약 $1.878$이고, $y = 2$이면 앞의 상한은 $70$, 뒤의 상한은 약 $30.05$입니다. 실제 값은 $p(1/2) = 1/2$, $p(2) = 1$이므로 두 상한 모두 넉넉합니다.
:::

:::counterexample[둘째 도함수가 유계가 아닌 h(t) = t³]
$h(t) = t^3$이면 $h''(t) = 6t$는 유계가 아니고 $h'''(t) = 6$입니다. 펼치면 $R_2(x, y) = (x + y)^3 - x^3 - 3x^2y - 3xy^2 = y^3$이므로 $|R_2(x, y)| = B_3|y|^3/6$($B_3 = 6$)이고, 셋째 도함수로 누르는 쪽은 등호로 성립합니다. 그러나 어떤 실수 $B$를 잡아도 $|y| > |B|$이고 $y \ne 0$이면 $|y|^3 > By^2$이므로, (2)와 같은 꼴의 상한은 없습니다. (2)에는 둘째 도함수가 유계라는 가정이 필요합니다.
:::

## 확인 질문

:::check[(4)에서 자르는 자리 c 를 0 으로 잡으면 무엇을 말하는가?]
$|y| \le 0$인 것은 $y = 0$일 때뿐이고, 그때 최소는 $0$입니다. $y \ne 0$이면 최소가 $B_2y^2$ 이하라고만 말합니다. 곧 (2)의 상한만 남습니다. 반대로 $c$를 크게 잡으면 $|y| \le c$인 곳이 넓어지지만 계수 $B_3c/6$도 커집니다. 알맞은 $c$는 쓰는 곳에서 정합니다.
:::

:::check[h 가 일차함수이면 (3)의 두 상한은 얼마로 잡을 수 있는가?]
$h(t) = \beta t + \gamma$이면 $h''$과 $h'''$이 모두 값이 $0$인 상수함수이므로 $B_2 = B_3 = 0$으로 잡을 수 있고, 두 상한은 모두 $0$입니다. 실제로 $R_1(x, y) = R_2(x, y) = 0$입니다. $B_2$와 $B_3$은 $|h''|$, $|h'''|$의 상한이면 되므로 더 큰 수로 잡아도 틀린 것은 아니고, 그만큼 어림이 헐거워질 뿐입니다.
:::
